/**
 * Cliente LLM agnÃ³stico â€” API compatible con OpenAI (`/chat/completions`).
 *
 * Sirve para cualquier proveedor OpenAI-compatible cambiando solo variables de entorno:
 *   - Google AI Studio: https://generativelanguage.googleapis.com/v1beta/openai  (modelo: gemini-2.5-flash)
 *   - Groq:             https://api.groq.com/openai/v1                            (modelo: llama-3.3-70b-versatile)
 *   - OpenRouter:       https://openrouter.ai/api/v1
 *   - OpenCode Console: https://opencode.ai/inference/openai/v1
 *   - DeepSeek:         https://api.deepseek.com/v1
 *
 * Variables:
 *   LLM_BASE_URL           (opcional, default Google AI Studio)
 *   LLM_API_KEY            (requerida para usar el LLM; sin ella se usa el fallback local)
 *   LLM_MODEL              (opcional, default gemini-2.5-flash)
 *   LLM_TIMEOUT_MS         (opcional, default 25000)
 *   LLM_MAX_OUTPUT_TOKENS  (opcional, default 700)
 */

export type ChatRole = "system" | "user" | "assistant";
export type ChatMessage = { role: ChatRole; content: string };

const DEFAULT_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai";
const DEFAULT_MODEL = "gemini-flash-lite-latest";
const DEFAULT_TIMEOUT_MS = 25_000;
const DEFAULT_MAX_OUTPUT_TOKENS = 700;

/** Errores HTTP que vale la pena reintentar una vez (rate limit / caÃ­das transitorias). */
const RETRYABLE_STATUS = new Set([408, 409, 425, 429, 500, 502, 503, 504]);

export class LlmError extends Error {
  readonly status: number;
  readonly retryable: boolean;

  constructor(message: string, status = 0) {
    super(message);
    this.name = "LlmError";
    this.status = status;
    this.retryable = RETRYABLE_STATUS.has(status);
  }
}

function baseUrl(): string {
  return (process.env.LLM_BASE_URL || DEFAULT_BASE_URL).trim().replace(/\/+$/, "");
}

function apiKey(): string {
  return (process.env.LLM_API_KEY || "").trim();
}

function numberFromEnv(name: string, fallback: number, min = 0): number {
  const parsed = Number(process.env[name]);
  return Number.isFinite(parsed) && parsed >= min ? parsed : fallback;
}

export function llmModel(): string {
  return (process.env.LLM_MODEL || DEFAULT_MODEL).trim();
}

export function llmIsConfigured(): boolean {
  return apiKey().length > 0;
}

function timeoutMs(): number {
  return numberFromEnv("LLM_TIMEOUT_MS", DEFAULT_TIMEOUT_MS, 1_000);
}

function maxOutputTokens(): number {
  return numberFromEnv("LLM_MAX_OUTPUT_TOKENS", DEFAULT_MAX_OUTPUT_TOKENS, 32);
}

function requestHeaders(): Record<string, string> {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey()}`,
    // AtribuciÃ³n opcional en Groq/OpenRouter; ignorada por el resto.
    "X-Title": "KineFem Chile Asistente",
  };
}

/** Extrae un mensaje de error legible del cuerpo de respuesta del proveedor. */
async function describeError(res: Response): Promise<string> {
  let raw = "";
  try {
    raw = await res.text();
  } catch {
    return `HTTP ${res.status}`;
  }
  if (!raw) return `HTTP ${res.status}`;
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const err = parsed?.error as Record<string, unknown> | string | undefined;
    const message =
      (typeof err === "object" && err !== null ? (err.message as string) : undefined) ||
      (typeof err === "string" ? err : undefined) ||
      (parsed?.message as string) ||
      raw;
    return `HTTP ${res.status}: ${String(message).slice(0, 300)}`;
  } catch {
    return `HTTP ${res.status}: ${raw.slice(0, 300)}`;
  }
}

function toLlmError(err: unknown): LlmError {
  if (err instanceof LlmError) return err;
  if (err instanceof Error) {
    if (err.name === "TimeoutError" || err.name === "AbortError") {
      return new LlmError(`Timeout tras ${timeoutMs()} ms`, 0);
    }
    return new LlmError(err.message, 0);
  }
  return new LlmError("Error desconocido al llamar al LLM", 0);
}

type ChatOptions = {
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
  /** Reintentos adicionales ante 429/5xx. Default 1. */
  retries?: number;
};

export type ChatResult = {
  content: string;
  model: string;
  latencyMs: number;
  usage: unknown;
};

async function chatOnce({ messages, temperature, maxTokens }: ChatOptions): Promise<ChatResult> {
  if (!llmIsConfigured()) {
    throw new LlmError("LLM no configurado (falta LLM_API_KEY)", 0);
  }

  const started = Date.now();
  const res = await fetch(`${baseUrl()}/chat/completions`, {
    method: "POST",
    headers: requestHeaders(),
    body: JSON.stringify({
      model: llmModel(),
      messages,
      temperature: temperature ?? 0.3,
      max_tokens: maxTokens ?? maxOutputTokens(),
      stream: false,
    }),
    signal: AbortSignal.timeout(timeoutMs()),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new LlmError(await describeError(res), res.status);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: unknown } }>;
    usage?: unknown;
  };
  const content = data?.choices?.[0]?.message?.content;
  const text = typeof content === "string" ? content.trim() : "";

  if (!text) {
    throw new LlmError("El proveedor devolviÃ³ una respuesta vacÃ­a", 0);
  }

  return { content: text, model: llmModel(), latencyMs: Date.now() - started, usage: data?.usage ?? null };
}

/**
 * EnvÃ­a una conversaciÃ³n al proveedor configurado y devuelve el texto generado.
 * Reintenta una vez (por defecto) ante 429/5xx con una espera corta.
 */
export async function llmChat(options: ChatOptions): Promise<ChatResult> {
  const retries = Math.max(0, options.retries ?? 1);
  let lastError: LlmError | null = null;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await chatOnce(options);
    } catch (err) {
      lastError = toLlmError(err);
      const canRetry = lastError.retryable && attempt < retries;
      console.error(
        `[llm] intento ${attempt + 1}/${retries + 1} fallÃ³ (status=${lastError.status}): ${lastError.message}${canRetry ? " â€” reintentando" : ""}`
      );
      if (!canRetry) break;
      await new Promise((resolve) => setTimeout(resolve, 700));
    }
  }

  throw lastError ?? new LlmError("Error desconocido al llamar al LLM", 0);
}

export type LlmHealth = {
  configured: boolean;
  reachable: boolean;
  model: string;
  latencyMs: number;
  modelAvailable?: boolean;
  models?: string[];
  status?: number;
  error?: string;
};

function normalizeModelId(id: string): string {
  return id.replace(/^models\//, "");
}

/**
 * VerificaciÃ³n rÃ¡pida del estado del proveedor: consulta `/models`.
 * No consume tokens de generaciÃ³n.
 */
export async function llmHealth(): Promise<LlmHealth> {
  if (!llmIsConfigured()) {
    return {
      configured: false,
      reachable: false,
      model: llmModel(),
      latencyMs: 0,
      error: "LLM_API_KEY no configurada",
    };
  }

  const started = Date.now();
  try {
    const res = await fetch(`${baseUrl()}/models`, {
      method: "GET",
      headers: requestHeaders(),
      signal: AbortSignal.timeout(8_000),
      cache: "no-store",
    });

    if (!res.ok) {
      const err = new LlmError(await describeError(res), res.status);
      return {
        configured: true,
        reachable: false,
        model: llmModel(),
        latencyMs: Date.now() - started,
        status: err.status,
        error: err.message,
      };
    }

    const data = (await res.json()) as { data?: Array<{ id?: unknown }> };
    const models = Array.isArray(data?.data)
      ? data.data.map((m) => normalizeModelId(String(m?.id ?? ""))).filter(Boolean)
      : [];

    return {
      configured: true,
      reachable: true,
      model: llmModel(),
      latencyMs: Date.now() - started,
      modelAvailable: models.length === 0 ? true : models.includes(llmModel()),
      models: models.slice(0, 25),
    };
  } catch (err) {
    const llmErr = toLlmError(err);
    return {
      configured: true,
      reachable: false,
      model: llmModel(),
      latencyMs: Date.now() - started,
      status: llmErr.status,
      error: llmErr.message,
    };
  }
}
