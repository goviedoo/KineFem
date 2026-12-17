// Se ejecuta una vez al arrancar el servidor (antes de cargar rutas).
// El runner de Hostinger entrega un stdin roto: el getter perezoso de
// process.stdin lanza "open EEXIST" y la enumeración de node:process (runtime
// de Prisma) puede caerse. Ningún código de producción lee stdin.
export async function register() {
  try {
    void process.stdin;
  } catch {
    try {
      Object.defineProperty(process, "stdin", {
        value: {
          isTTY: false,
          readable: false,
          on(this: unknown) {
            return this;
          },
          once(this: unknown) {
            return this;
          },
          off(this: unknown) {
            return this;
          },
          removeListener(this: unknown) {
            return this;
          },
          resume(this: unknown) {
            return this;
          },
          pause(this: unknown) {
            return this;
          },
          setEncoding(this: unknown) {
            return this;
          },
          read() {
            return null;
          },
        },
        writable: true,
        configurable: true,
      });
      console.log("[instrumentation] stdin stub instalado");
    } catch {
      // sin permiso para redefinir: se deja el getter original
    }
  }
}
