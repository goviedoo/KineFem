import type { Metadata } from "next";
import Link from "next/link";
import { BookBar } from "@/components/BookBar";
import { Icon } from "@/components/Icon";
import { siteConfig, WHATSAPP_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Modalidades de atención: presencial, a domicilio y online",
  description:
    "KineFem Chile atiende en consulta en Av. Nueva Providencia 2250, a domicilio en Providencia, Ñuñoa, Las Condes y otras comunas de Santiago y la V Región, y online por videollamada.",
  alternates: { canonical: "/modalidades-de-atencion" },
};

const COMUNAS = [
  "Providencia",
  "Ñuñoa",
  "Las Condes",
  "Lo Barnechea",
  "Macul",
  "Santiago",
  "Peñalolén",
  "Otras comunas de Santiago",
  "V Región",
];

const ISAPRES = [
  { src: "/images/isapres/banmedica.webp", alt: "Isapre Banmédica" },
  { src: "/images/isapres/colmena.webp", alt: "Isapre Colmena" },
  { src: "/images/isapres/consalud.webp", alt: "Isapre Consalud" },
  { src: "/images/isapres/cruzblanca.webp", alt: "Isapre Cruz Blanca" },
  { src: "/images/isapres/esencial.webp", alt: "Isapre Esencial" },
  { src: "/images/isapres/nuevamasvida.webp", alt: "Isapre Nueva Masvida" },
  { src: "/images/isapres/vidatres.webp", alt: "Isapre Vida Tres" },
];

const FAQS = [
  {
    q: "¿En qué comunas atienden a domicilio?",
    a: "Atendemos a domicilio en Providencia, Ñuñoa, Las Condes, Lo Barnechea, Macul, Santiago, Peñalolén y otras comunas cercanas, además de la V Región. La disponibilidad depende de la comuna y de la agenda del equipo; al reservar indica tu comuna y te confirmamos.",
  },
  {
    q: "¿Cómo funciona la rehabilitación online?",
    a: "La sesión se realiza por videollamada. Antes te enviamos el enlace de conexión y trabajamos con ejercicios guiados, educación y seguimiento. Necesitas un espacio tranquilo, ropa cómoda, conexión estable y, si tienes, elementos simples como una silla o una esterilla. La kinesióloga te indicará si por tu motivo de consulta es preferible la atención presencial.",
  },
  {
    q: "¿Puedo pedir reembolso en mi isapre?",
    a: "Sí. KineFem Chile trabaja con todas las isapres: puedes solicitar el reembolso según la cobertura de tu plan (Banmédica, Colmena, Consalud, Cruz Blanca, Esencial, Nueva Masvida, Vida Tres, entre otras). Emitimos la documentación necesaria para tu trámite; el porcentaje de reembolso depende de tu plan.",
  },
  {
    q: "¿Todos los tratamientos están disponibles a domicilio?",
    a: "La modalidad domiciliaria y la online son alternativas que se evalúan según el motivo de consulta, tu comuna y la disponibilidad del equipo. Al agendar o escribirnos por WhatsApp te orientamos sobre la modalidad más adecuada para tu caso.",
  },
];

export default function ModalidadesPage() {
  return (
    <>
      <section className="sec first">
        <div className="wrap">
          <div className="pn l hp">
            <div>
              <span className="kicker">Dónde atendemos</span>
              <h1>
                Modalidades de <em>atención</em>
              </h1>
              <p className="lead">
                Te atendemos en consulta en Providencia, a domicilio en varias comunas de Santiago y la V Región, o online por videollamada.
                Tú eliges la modalidad que mejor se adapte a tu etapa y rutina.
              </p>
              <div className="hero-actions">
                <Link className="btn" href="/agendamiento">
                  Agendar hora online
                  <Icon name="calendar" />
                </Link>
                <a className="btn ghost" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Escribir por WhatsApp
                  <Icon name="whatsapp" />
                </a>
              </div>
            </div>
            <img
              src="/images/site/domicilio-embarazo.webp"
              alt="Kinesióloga atendiendo a una embarazada en su domicilio"
              width={860}
              height={573}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="icards">
            <article className="icard">
              <span className="ib">
                <Icon name="pin" />
              </span>
              <span className="tag">Presencial</span>
              <h3>Consulta en Providencia</h3>
              <p>
                <strong className="big">{siteConfig.address}, {siteConfig.commune}</strong>
                <br />
                A pasos del metro Los Leones. Espacio privado y cómodo para la evaluación y el tratamiento.
              </p>
              <p style={{ marginTop: 12 }}>
                <a className="link" href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
                  Ver ubicación
                  <Icon name="arrow" />
                </a>
              </p>
            </article>
            <article className="icard">
              <span className="ib">
                <Icon name="home" />
              </span>
              <span className="tag">A domicilio</span>
              <h3>Vamos a tu casa</h3>
              <p>
                <strong className="big">Varias comunas de Santiago</strong>
                <br />
                Ideal en embarazo, postparto, para personas mayores o cuando trasladarse resulta difícil.
              </p>
              <p style={{ marginTop: 12 }}>
                <Link className="link" href="/agendamiento">
                  Reservar a domicilio
                  <Icon name="arrow" />
                </Link>
              </p>
            </article>
            <article className="icard">
              <span className="ib">
                <Icon name="video" />
              </span>
              <span className="tag">Online</span>
              <h3>Rehabilitación por videollamada</h3>
              <p>
                <strong className="big">Desde donde estés</strong>
                <br />
                Ejercicios guiados, educación y seguimiento. Te enviamos el enlace antes de cada sesión.
              </p>
              <p style={{ marginTop: 12 }}>
                <Link className="link" href="/agendamiento">
                  Reservar online
                  <Icon name="arrow" />
                </Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="pn v" style={{ display: "grid", gap: 26 }}>
            <div className="head" style={{ margin: 0, maxWidth: 720 }}>
              <span className="kicker">Cobertura a domicilio</span>
              <h2>
                ¿Te atendemos <em>en tu comuna?</em>
              </h2>
              <p>
                La atención domiciliaria se coordina según tu comuna y la agenda del equipo. Estas son las zonas donde atendemos habitualmente:
              </p>
            </div>
            <ul className="pills">
              {COMUNAS.map((c, i) => (
                <li key={c} className={i === 0 ? "hl" : undefined}>
                  {c}
                </li>
              ))}
            </ul>
            <p style={{ margin: 0, color: "#efe6fa", fontSize: 15.5 }}>
              ¿No ves tu comuna en la lista? Escríbenos por WhatsApp al {siteConfig.phoneDisplay} y revisamos la disponibilidad para tu caso.
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap open">
          <div className="head c">
            <h2>
              Trabajamos con <em>todas las isapres</em>
            </h2>
            <p>Puedes pedir el reembolso de tus atenciones según la cobertura de tu plan.</p>
          </div>
          <div className="isapres">
            {ISAPRES.map((i) => (
              <img key={i.alt} src={i.src} alt={i.alt} loading="lazy" height={28} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap open faqgrid">
          <div>
            <div className="head">
              <span className="kicker">Preguntas frecuentes</span>
              <h2>
                Dudas sobre <em>las modalidades</em>
              </h2>
            </div>
            <div className="faq">
              {FAQS.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>
                    <h3 className="q">{f.q}</h3>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="soft" style={{ flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
            <div>
              <h2>
                ¿Te atendemos <em>en tu comuna?</em>
              </h2>
              <p>Cuéntanos dónde estás y qué necesitas. Te orientamos sobre la modalidad más adecuada y la disponibilidad.</p>
            </div>
            <div className="hero-actions">
              <Link className="btn" href="/agendamiento">
                Agendar hora online
                <Icon name="calendar" />
              </Link>
              <a className="btn ghost" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                WhatsApp
                <Icon name="whatsapp" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="sec last">
        <div className="wrap">
          <BookBar
            titleLead="Elige la modalidad que"
            titleEm="te acomode"
            text="Puedes seleccionar consulta en Providencia, atención a domicilio (indicando tu comuna) u online al momento de reservar tu hora."
          />
        </div>
      </section>
    </>
  );
}
