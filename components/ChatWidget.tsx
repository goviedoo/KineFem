"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { WHATSAPP_URL } from "@/lib/site-config";

type Message = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "¿Qué es el piso pélvico?",
  "¿Atienden a domicilio?",
  "¿Cómo agendo una hora?",
  "Tengo escapes de orina, ¿pueden ayudarme?",
];

const WELCOME =
  "¡Hola! 💜 Soy el asistente virtual de **KineFem Chile**. Puedo orientarte sobre piso pélvico, embarazo, postparto, rehabilitación, modalidades de atención y cómo agendar una hora. ¿En qué te puedo ayudar?";

const ERROR_REPLY =
  "No pude responder en este momento. Intenta nuevamente en unos segundos o escríbenos por WhatsApp al **+56 9 3370 9683**.";

/** Convierte **negritas** en <strong> dentro de una línea. */
function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

/** Renderiza la respuesta del asistente: negritas, listas y párrafos cortos. */
function renderAssistantContent(content: string): ReactNode[] {
  const lines = content.split("\n");
  const nodes: ReactNode[] = [];
  let key = 0;
  for (const raw of lines) {
    const line = raw.trim();
    if (line === "") continue;
    const bullet = line.match(/^[-*•]\s+(.+)$/);
    if (bullet) {
      nodes.push(
        <div key={key++} className="li">
          <span className="mk" aria-hidden="true">
            •
          </span>
          <span>{renderInline(bullet[1])}</span>
        </div>
      );
      continue;
    }
    const numbered = line.match(/^(\d+)[.)]\s+(.+)$/);
    if (numbered) {
      nodes.push(
        <div key={key++} className="li">
          <span className="mk" aria-hidden="true">
            {numbered[1]}.
          </span>
          <span>{renderInline(numbered[2])}</span>
        </div>
      );
      continue;
    }
    const heading = line.match(/^#{1,4}\s+(.+)$/);
    if (heading) {
      nodes.push(
        <p key={key++}>
          <strong>{renderInline(heading[1])}</strong>
        </p>
      );
      continue;
    }
    nodes.push(<p key={key++}>{renderInline(line)}</p>);
  }
  return nodes;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<Message[]>([]);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleSend = useCallback(async (rawText: string) => {
    const text = rawText.trim().slice(0, 500);
    if (!text) return;
    const history = messagesRef.current.slice(-10);
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setInput("");
    setIsTyping(true);
    try {
      const res = await fetch("/api/chat-kinefem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });
      const data = (await res.json().catch(() => ({}))) as { answer?: string; error?: string };
      if (!res.ok || !data.answer) throw new Error(data.error || "API error");
      setMessages((prev) => [...prev, { role: "assistant", content: data.answer as string }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: ERROR_REPLY }]);
    } finally {
      setIsTyping(false);
    }
  }, []);

  // Permite abrir el chat (y opcionalmente enviar una pregunta) desde cualquier botón del sitio:
  // window.dispatchEvent(new CustomEvent("kf-open-chat", { detail: { question: "..." } }))
  useEffect(() => {
    const onOpen = (ev: Event) => {
      setIsOpen(true);
      const detail = (ev as CustomEvent<{ question?: string }>).detail;
      if (detail?.question) void handleSend(detail.question);
    };
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("kf-open-chat", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("kf-open-chat", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, [handleSend]);

  return (
    <>
      {isOpen && (
        <section className="kf-chat-panel" role="dialog" aria-modal="false" aria-label="Asistente virtual de KineFem Chile">
          <div className="kf-chat-head">
            <div className="who">
              <span className="av" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 20s-7-4.3-7-9.5A3.9 3.9 0 0 1 12 7.8a3.9 3.9 0 0 1 7 2.7C19 15.7 12 20 12 20Z" />
                  <path d="M8.8 12h1.6l1 1.8 1.3-3 1 1.2h1.5" />
                </svg>
              </span>
              <div>
                <strong>Asistente KineFem</strong>
                <small>
                  <i aria-hidden="true" /> Orientación en línea · kinesiología femenina
                </small>
              </div>
            </div>
            <button type="button" className="kf-chat-close" onClick={() => setIsOpen(false)} aria-label="Cerrar chat">
              ✕
            </button>
          </div>

          <div className="kf-chat-body" ref={scrollRef} aria-live="polite">
            {messages.length === 0 ? (
              <>
                <div className="kf-chat-welcome">{renderAssistantContent(WELCOME)}</div>
                <div className="kf-chat-sugs">
                  <p>Preguntas frecuentes</p>
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => void handleSend(s)} disabled={isTyping}>
                      {s}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              messages.map((m, i) => (
                <div key={i} className={`kf-chat-row ${m.role}`}>
                  <div className="kf-chat-bubble">
                    {m.role === "assistant" ? renderAssistantContent(m.content) : <p>{m.content}</p>}
                  </div>
                </div>
              ))
            )}
            {isTyping && (
              <div className="kf-chat-row assistant">
                <div className="kf-chat-bubble" aria-label="El asistente está escribiendo">
                  <span className="kf-chat-typing" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="kf-chat-foot">
            <form
              className="kf-chat-form"
              onSubmit={(e) => {
                e.preventDefault();
                void handleSend(input);
              }}
            >
              <label htmlFor="kf-chat-input" className="sr">
                Escribe tu consulta
              </label>
              <input
                id="kf-chat-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe tu consulta…"
                maxLength={500}
                autoComplete="off"
                disabled={isTyping}
              />
              <button type="submit" disabled={!input.trim() || isTyping} aria-label="Enviar mensaje">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.5 3.5L3.5 10l6.6 2.8 2.8 6.6ZM10.1 12.8l10.4-9.3" />
                </svg>
              </button>
            </form>
            <p className="kf-chat-disc">
              Orientación general: no es diagnóstico ni reemplaza una evaluación profesional. No compartas datos clínicos sensibles.{" "}
              <a href="/privacidad">Privacidad</a> ·{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </p>
          </div>
        </section>
      )}

      <button
        type="button"
        className={`kf-chat-fab${isOpen ? " open" : ""}`}
        tabIndex={isOpen ? -1 : undefined}
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Cerrar asistente virtual" : "Abrir asistente virtual de KineFem"}
        aria-expanded={isOpen}
        title="Asistente virtual KineFem"
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Mismo robot asistente utilizado por el chatbot de DataLexia. */}
            <circle cx="12" cy="2.4" r="1.05" fill="#fff" stroke="none" />
            <path d="M12 3.6v1.7" />
            <rect x="4.2" y="5.3" width="15.6" height="12.4" rx="3.4" />
            <path d="M2.1 10.2v3.4M21.9 10.2v3.4" />
            <circle cx="9.1" cy="10.9" r="1.12" fill="#fff" stroke="none" />
            <circle cx="14.9" cy="10.9" r="1.12" fill="#fff" stroke="none" />
            <path d="M9.4 14.4h5.2" />
            <path d="M9.6 17.7v1.1M14.4 17.7v1.1" />
          </svg>
        )}
      </button>
    </>
  );
}
