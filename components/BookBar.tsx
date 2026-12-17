import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/site-config";
import { Icon } from "./Icon";

type BookBarProps = {
  titleLead?: string;
  titleEm?: string;
  text?: string;
  /** Texto prellenado de WhatsApp (opcional). */
  whatsappUrl?: string;
};

export function BookBar({
  titleLead = "¿Coordinamos",
  titleEm = "tu hora?",
  text = "Reserva online en menos de un minuto o escríbenos por WhatsApp y te ayudamos a elegir el tratamiento y la modalidad que mejor te acomodan.",
  whatsappUrl = WHATSAPP_URL,
}: BookBarProps) {
  return (
    <aside className="bookbar" aria-label="Agendar una hora">
      <div>
        <h2>
          {titleLead} <em>{titleEm}</em>
        </h2>
        <p>{text}</p>
      </div>
      <div className="actions">
        <Link className="btn w" href="/agendamiento">
          Agendar hora online
          <Icon name="calendar" />
        </Link>
        <a className="btn w-outline" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          Escribir por WhatsApp
          <Icon name="whatsapp" />
        </a>
      </div>
    </aside>
  );
}
