import nodemailer from "nodemailer";
import { formatDateEs } from "./scheduling";

const BRAND_HEADER = "background:linear-gradient(135deg,#53219d 0%,#38136e 100%);color:#ffffff;padding:26px 24px;text-align:center";
const BRAND_FOOTER = "font-size:12px;color:#6b627a;margin-top:24px;border-top:1px solid #e6dcf5;padding-top:16px;line-height:1.6";

function esc(s: string): string {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function notifyAddress(): string {
  return (process.env.APPOINTMENT_NOTIFY_EMAIL || "giannioviedoo@gmail.com").trim();
}

function getTransport() {
  if (process.env.EXTERNAL_SERVICES_DISABLED === "1") {
    console.log("[email] deshabilitado (EXTERNAL_SERVICES_DISABLED=1) — email en modo log");
    return null;
  }
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    console.warn("SMTP no configurado — email en modo log");
    return null;
  }
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

function fromAddress(): string {
  return process.env.SMTP_FROM || `KineFem Chile <${process.env.SMTP_USER}>`;
}

export type AppointmentEmailInput = {
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  modality: string;
  comuna?: string | null;
  message?: string | null;
  eventLink?: string | null;
  /** true = el equipo confirmó la hora; false = solicitud recibida, sujeta a confirmación. */
  confirmed?: boolean;
};

function modalityNote(appt: AppointmentEmailInput): string {
  if (appt.modality === "Presencial en Providencia") {
    return "Te esperamos en Av. Nueva Providencia 2250, Providencia (a pasos del metro Los Leones). Llega 5 a 10 minutos antes.";
  }
  if (appt.modality === "Online") {
    return "Te enviaremos el enlace de videollamada antes de tu sesión. Procura tener un espacio tranquilo y conexión estable.";
  }
  return `Atención a domicilio${appt.comuna ? ` en ${esc(appt.comuna)}` : ""}: te contactaremos para confirmar la dirección y la disponibilidad del traslado.`;
}

export function buildAppointmentEmailHtml(appt: AppointmentEmailInput): string {
  const confirmed = !!appt.confirmed;
  const title = confirmed ? "Tu hora está confirmada" : "Recibimos tu solicitud de hora";
  const intro = confirmed
    ? `Hola <strong>${esc(appt.name)}</strong>, tu hora en KineFem Chile quedó confirmada.`
    : `Hola <strong>${esc(appt.name)}</strong>, recibimos tu solicitud de hora. Nuestro equipo te contactará por WhatsApp o correo para confirmar la disponibilidad.`;
  const row = (label: string, value: string) =>
    `<tr><td style="padding:9px 12px;background:#f9f5fd;font-weight:600;width:130px;border-bottom:1px solid #e6dcf5">${label}</td><td style="padding:9px 12px;border-bottom:1px solid #e6dcf5">${value}</td></tr>`;
  return `
  <div style="font-family:Manrope,'Segoe UI',Arial,sans-serif;max-width:620px;margin:auto;border:1px solid #e6dcf5;border-radius:18px;overflow:hidden;background:#ffffff">
    <div style="${BRAND_HEADER}">
      <p style="margin:0 0 4px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#7fe3ec">KineFem Chile</p>
      <h1 style="margin:0;font-size:22px;font-weight:600;color:#ffffff">${title}</h1>
    </div>
    <div style="padding:26px 24px;color:#4a4258;font-size:15px;line-height:1.65">
      <p style="margin:0 0 14px">${intro}</p>
      <table style="width:100%;border-collapse:collapse;margin:0 0 16px;font-size:14.5px">
        ${row("Fecha", esc(formatDateEs(appt.date)))}
        ${row("Hora", `${esc(appt.time)} hrs (hora de Chile)`)}
        ${row("Tratamiento", esc(appt.service))}
        ${row("Modalidad", `${esc(appt.modality)}${appt.comuna ? ` · ${esc(appt.comuna)}` : ""}`)}
      </table>
      <p style="margin:0 0 12px">${modalityNote(appt)}</p>
      ${
        appt.eventLink
          ? `<p style="margin:18px 0"><a href="${esc(appt.eventLink)}" style="background:#53219d;color:#ffffff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:600;display:inline-block">Ver en Google Calendar</a></p>`
          : ""
      }
      <p style="margin:0 0 12px;font-size:14px">Si necesitas reprogramar o cancelar, escríbenos por WhatsApp al <a href="https://wa.me/56933709683" style="color:#53219d">+56 9 3370 9683</a> con al menos 24 horas de anticipación.</p>
      <p style="${BRAND_FOOTER}">KineFem Chile · Av. Nueva Providencia 2250, Providencia, Santiago · giannioviedoo@gmail.com<br/>Este correo se envía por tu solicitud de hora en nuestro sitio web. No compartas información clínica sensible por correo.</p>
    </div>
  </div>`;
}

export function buildAppointmentEmailText(appt: AppointmentEmailInput): string {
  const confirmed = !!appt.confirmed;
  return [
    confirmed ? "Tu hora en KineFem Chile está confirmada." : "Recibimos tu solicitud de hora en KineFem Chile. Te contactaremos para confirmar la disponibilidad.",
    "",
    `Fecha: ${formatDateEs(appt.date)}`,
    `Hora: ${appt.time} hrs (hora de Chile)`,
    `Tratamiento: ${appt.service}`,
    `Modalidad: ${appt.modality}${appt.comuna ? ` · ${appt.comuna}` : ""}`,
    "",
    modalityNote(appt).replace(/<[^>]+>/g, ""),
    appt.eventLink ? `Ver en Google Calendar: ${appt.eventLink}` : "",
    "",
    "Para reprogramar o cancelar: WhatsApp +56 9 3370 9683 (aviso con 24 h de anticipación).",
    "KineFem Chile · Av. Nueva Providencia 2250, Providencia · giannioviedoo@gmail.com",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function sendAppointmentEmail(appt: AppointmentEmailInput): Promise<boolean> {
  const transport = getTransport();
  const confirmed = !!appt.confirmed;
  const subject = confirmed
    ? `Hora confirmada — ${appt.service} — ${formatDateEs(appt.date)} ${appt.time} hrs`
    : `Solicitud de hora recibida — ${appt.service} — ${formatDateEs(appt.date)} ${appt.time} hrs`;
  const html = buildAppointmentEmailHtml(appt);
  const text = buildAppointmentEmailText(appt);

  if (!transport) {
    // Mock sin PII: solo dominio + servicio + fecha.
    console.log("EMAIL MOCK (agendamiento):", { toDomain: appt.email.split("@")[1] ?? "?", service: appt.service, date: appt.date, confirmed });
    return true;
  }
  await transport.sendMail({ from: fromAddress(), to: appt.email, subject, html, text });
  // Copia interna al equipo KineFem (no bloquea si falla).
  try {
    await transport.sendMail({
      from: fromAddress(),
      to: notifyAddress(),
      replyTo: appt.email,
      subject: `[Web] ${confirmed ? "Hora confirmada" : "Nueva solicitud de hora"} — ${appt.name} — ${appt.date} ${appt.time}`,
      html: `<div style="font-family:Manrope,Arial,sans-serif;color:#29223a;font-size:14px;line-height:1.6">
        <p><strong>${confirmed ? "Hora confirmada" : "Nueva solicitud de hora"}</strong> desde el sitio web.</p>
        <table style="border-collapse:collapse">
          <tr><td style="padding:4px 10px 4px 0"><strong>Paciente</strong></td><td>${esc(appt.name)}</td></tr>
          <tr><td style="padding:4px 10px 4px 0"><strong>Email</strong></td><td>${esc(appt.email)}</td></tr>
          <tr><td style="padding:4px 10px 4px 0"><strong>Teléfono</strong></td><td>${esc(appt.phone)}</td></tr>
          <tr><td style="padding:4px 10px 4px 0"><strong>Fecha y hora</strong></td><td>${esc(appt.date)} ${esc(appt.time)} hrs</td></tr>
          <tr><td style="padding:4px 10px 4px 0"><strong>Tratamiento</strong></td><td>${esc(appt.service)}</td></tr>
          <tr><td style="padding:4px 10px 4px 0"><strong>Modalidad</strong></td><td>${esc(appt.modality)}${appt.comuna ? ` · ${esc(appt.comuna)}` : ""}</td></tr>
          ${appt.message ? `<tr><td style="padding:4px 10px 4px 0"><strong>Mensaje</strong></td><td>${esc(appt.message)}</td></tr>` : ""}
        </table>
        <p>Evento en Calendar: ${appt.eventLink ? `<a href="${esc(appt.eventLink)}">ver evento</a>` : "sin enlace (revisar agenda)"}</p>
      </div>`,
    });
  } catch (e) {
    console.error("Copia interna de agendamiento falló:", (e as Error)?.message?.slice(0, 200));
  }
  return true;
}

export type ContactEmailInput = {
  name: string;
  email: string;
  phone?: string | null;
  message: string;
};

export async function sendContactEmail(contact: ContactEmailInput): Promise<boolean> {
  const transport = getTransport();
  if (!transport) {
    console.log("EMAIL MOCK (contacto):", { fromDomain: contact.email.split("@")[1] ?? "?" });
    return true;
  }
  try {
    await transport.sendMail({
      from: fromAddress(),
      to: notifyAddress(),
      replyTo: contact.email,
      subject: `[Web] Nueva consulta de ${contact.name}`,
      html: `<div style="font-family:Manrope,Arial,sans-serif;color:#29223a;font-size:14px;line-height:1.6">
        <p><strong>Nueva consulta desde el formulario de contacto</strong></p>
        <p><strong>Nombre:</strong> ${esc(contact.name)}<br/><strong>Email:</strong> ${esc(contact.email)}${contact.phone ? `<br/><strong>Teléfono:</strong> ${esc(contact.phone)}` : ""}</p>
        <p style="white-space:pre-wrap;background:#f9f5fd;border-radius:12px;padding:14px 16px">${esc(contact.message)}</p>
        <p style="font-size:12px;color:#6b627a">Responde directamente a este correo para contactar a la persona.</p>
      </div>`,
      text: `Nueva consulta de ${contact.name} (${contact.email}${contact.phone ? `, ${contact.phone}` : ""}):\n\n${contact.message}`,
    });
    return true;
  } catch (e) {
    console.error("sendContactEmail failed:", (e as Error)?.message?.slice(0, 200));
    return false;
  }
}

/** Correo de bienvenida al boletín (sin diagnóstico ni antecedentes de salud). */
export async function sendNewsletterWelcome(email: string): Promise<boolean> {
  const transport = getTransport();
  if (!transport) {
    console.log("EMAIL MOCK (boletín):", { toDomain: email.split("@")[1] ?? "?" });
    return true;
  }
  try {
    await transport.sendMail({
      from: fromAddress(),
      to: email,
      subject: "Bienvenida al boletín de KineFem Chile",
      html: `<div style="font-family:Manrope,'Segoe UI',Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e6dcf5;border-radius:18px;overflow:hidden">
        <div style="${BRAND_HEADER}"><p style="margin:0 0 4px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#7fe3ec">KineFem Chile</p><h1 style="margin:0;font-size:21px;color:#ffffff">Gracias por suscribirte</h1></div>
        <div style="padding:24px;color:#4a4258;font-size:15px;line-height:1.65">
          <p style="margin:0 0 12px">Ya estás en nuestra lista para recibir consejos de salud, novedades y actividades de KineFem Chile.</p>
          <p style="margin:0 0 12px">Puedes darte de baja cuando quieras respondiendo a este correo. No enviamos diagnósticos ni pedimos antecedentes de salud.</p>
          <p style="${BRAND_FOOTER}">KineFem Chile · Av. Nueva Providencia 2250, Providencia · giannioviedoo@gmail.com</p>
        </div>
      </div>`,
      text: "Gracias por suscribirte al boletín de KineFem Chile. Puedes darte de baja cuando quieras respondiendo a este correo.",
    });
    return true;
  } catch (e) {
    console.error("sendNewsletterWelcome failed:", (e as Error)?.message?.slice(0, 200));
    return false;
  }
}
