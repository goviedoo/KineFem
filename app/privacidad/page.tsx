import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Política de privacidad de KineFem Chile: qué datos usamos para responder consultas y coordinar atención, y cómo ejercer tus derechos.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <>
      <section className="sec first">
        <div className="wrap">
          <div className="pn v hp c">
            <span className="kicker">Información legal</span>
            <h1>
              Política de <em>privacidad</em>
            </h1>
            <p className="lead">
              Cuidamos la información que compartes con nosotros. Aquí explicamos, de forma simple, qué datos recibimos, para qué los usamos y
              cómo puedes contactarnos.
            </p>
          </div>
        </div>
      </section>

      <section className="sec last">
        <div className="wrap">
          <div className="pn l">
            <div className="art" style={{ maxWidth: 780, marginInline: "auto" }}>
              <h2 style={{ marginTop: 0 }}>Responsable del tratamiento</h2>
              <p>
                KineFem Chile, con domicilio en {siteConfig.address}, {siteConfig.commune}, Santiago, es responsable de los datos personales que
                recibimos a través de este sitio web. Puedes contactarnos en{" "}
                <a href={`mailto:${siteConfig.email}`} style={{ textDecoration: "underline" }}>
                  {siteConfig.email}
                </a>{" "}
                o por WhatsApp al {siteConfig.phoneDisplay}.
              </p>

              <h2>Qué datos recibimos y para qué los usamos</h2>
              <p>
                KineFem Chile utiliza el nombre, correo y datos de contacto que entregas para responder consultas y coordinar atención. Evita enviar
                información clínica sensible por formularios públicos.
              </p>
              <ul>
                <li>
                  <strong>Formulario de contacto:</strong> nombre, correo, teléfono (opcional) y mensaje, para responder tu consulta.
                </li>
                <li>
                  <strong>Agenda de horas:</strong> nombre, correo, teléfono, tratamiento de interés, modalidad, comuna (si es a domicilio) y mensaje
                  de coordinación, para solicitar y confirmar tu hora, crear el evento en la agenda del equipo y enviarte el correo de confirmación.
                </li>
                <li>
                  <strong>Asistente virtual:</strong> los mensajes que escribes en el chat se procesan para entregar orientación general. No incluyas
                  diagnósticos, exámenes ni antecedentes de salud sensibles. No uses el chat para urgencias.
                </li>
                <li>
                  <strong>Boletín:</strong> tu correo electrónico, solo si autorizas recibir novedades y consejos. Puedes darte de baja cuando quieras.
                </li>
              </ul>

              <h2>Base de uso y conservación</h2>
              <p>
                Usamos tus datos con tu consentimiento, que otorgas al marcar la casilla correspondiente en cada formulario, y para ejecutar las
                gestiones que solicitas (coordinar y confirmar tu atención). Conservamos la información el tiempo necesario para esos fines y para
                cumplir obligaciones legales.
              </p>

              <h2>Servicios de terceros</h2>
              <p>
                Para operar el sitio y la agenda utilizamos proveedores tecnológicos que pueden tratar datos por cuenta nuestra: servicios de correo
                electrónico para enviar confirmaciones, Google Calendar para bloquear la agenda del equipo y un proveedor de modelo de lenguaje para el
                asistente virtual. No vendemos ni cedemos tus datos a terceros con fines publicitarios.
              </p>

              <h2>Tus derechos</h2>
              <p>
                Puedes solicitar acceso, rectificación, actualización o eliminación de tus datos, así como revocar tu consentimiento, escribiendo a{" "}
                <a href={`mailto:${siteConfig.email}`} style={{ textDecoration: "underline" }}>
                  {siteConfig.email}
                </a>
                . También puedes solicitar la baja del boletín respondiendo a cualquiera de nuestros correos.
              </p>

              <h2>Cookies y tecnologías similares</h2>
              <p>
                Este sitio utiliza cookies estrictamente necesarias para mantener la sesión del panel administrativo. No utilizamos cookies de
                publicidad ni de seguimiento.
              </p>

              <h2>Cambios en esta política</h2>
              <p>
                Podemos actualizar esta política para reflejar cambios en nuestros servicios o en la normativa aplicable. La versión vigente estará
                siempre publicada en esta página.
              </p>

              <h2>Urgencias</h2>
              <p>
                Ninguno de los canales de este sitio (formularios, chat o agenda) atiende urgencias. Ante dificultad para respirar, dolor intenso en el
                pecho, sangrado abundante, desmayo, convulsiones o una crisis emocional, acude al servicio de urgencia más cercano o llama al 131
                (SAMU) o al 4141 (Línea de Prevención del Suicidio).
              </p>

              <p className="src">
                <Link className="link" href="/">
                  Volver al inicio
                </Link>{" "}
                · <Link className="link" href="/contacto">Contacto</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
