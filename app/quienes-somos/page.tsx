import type { Metadata } from "next";
import Link from "next/link";
import { BookBar } from "@/components/BookBar";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Nuestro equipo",
  description:
    "KineFem Chile es dirigido por Catherine Mickman, kinesióloga, junto a un equipo dedicado a la salud de la mujer y la familia en Providencia, a domicilio y online.",
  alternates: { canonical: "/quienes-somos" },
};

const VALUES = [
  {
    icon: "heart" as const,
    title: "Escuchar primero",
    text: "Cada atención comienza por una conversación sobre tus síntomas, antecedentes y objetivos. No hay dos historias iguales.",
  },
  {
    icon: "shield" as const,
    title: "Consentimiento y respeto",
    text: "Cualquier evaluación física o exploración se explica antes y solo se realiza con tu consentimiento. Puedes preguntar, pedir una pausa o rechazarla.",
  },
  {
    icon: "users" as const,
    title: "Acompañamiento cercano",
    text: "Trabajamos contigo y, si lo deseas, con tu familia o cuidadores, para que el cuidado continúe en casa.",
  },
];

export default function QuienesSomosPage() {
  return (
    <>
      <section className="sec first">
        <div className="wrap">
          <div className="pn l hp">
            <div>
              <span className="kicker">Quiénes somos</span>
              <h1>
                Nuestro <em>equipo</em>
              </h1>
              <p className="lead">
                Catherine Mickman, kinesióloga, dirige KineFem Chile junto a un equipo dedicado a la salud de la mujer y la familia, con atención
                cercana y basada en la evaluación de cada persona.
              </p>
              <div className="hero-actions">
                <Link className="btn" href="/agendamiento">
                  Agendar hora online
                  <Icon name="calendar" />
                </Link>
                <Link className="btn ghost" href="/servicios">
                  Ver tratamientos
                  <Icon name="arrow" />
                </Link>
              </div>
            </div>
            <img
              src="/images/site/sala-kinesiologia.webp"
              alt="Sala de kinesiología de KineFem Chile en Providencia"
              width={860}
              height={573}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="team">
            <article className="person">
              <img
                src="/images/site/catherine-retrato.webp"
                alt="Catherine Mickman, kinesióloga, directora y fundadora de KineFem Chile"
                loading="lazy"
                width={600}
                height={480}
              />
              <div>
                <span className="kicker">Fundadora y directora</span>
                <h2>Catherine Mickman</h2>
                <p className="role">Kinesióloga · Directora y fundadora de KineFem Chile</p>
                <p>
                  Catherine fundó KineFem Chile con el propósito de acompañar a las mujeres en las distintas etapas de su vida: embarazo,
                  postparto, salud pélvica y rehabilitación. Su mirada integra la evidencia kinésica con una atención respetuosa, cercana y
                  centrada en cada persona.
                </p>
                <p>
                  Dirige un equipo que trabaja de forma coordinada en consulta en Providencia, a domicilio y online, desde la infancia hasta la
                  adultez mayor. Cada plan parte por escuchar y evaluar, y se adapta a los objetivos de quien consulta.
                </p>
                <p style={{ margin: "18px 0 0" }}>
                  <Link className="link" href="/agendamiento">
                    Reserva una evaluación con nuestro equipo
                    <Icon name="arrow" />
                  </Link>
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head c">
            <span className="kicker">Cómo trabajamos</span>
            <h2>
              Una atención <em>pensada para ti</em>
            </h2>
          </div>
          <div className="icards">
            {VALUES.map((v) => (
              <article className="icard" key={v.title}>
                <span className="ib">
                  <Icon name={v.icon} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="pn v kf-split">
            <div>
              <span className="kicker">Nuestro enfoque</span>
              <h2>
                Salud de la mujer y la familia, <em>en cada etapa</em>
              </h2>
              <p>
                Acompañamos procesos de embarazo, postparto y salud pélvica, además de rehabilitación física, respiratoria, del adulto mayor,
                estimulación temprana, cuidados dermatofuncionales y bienestar.
              </p>
              <p>
                Creemos que la información clara y la educación son parte del tratamiento: entender qué ocurre y por qué permite tomar decisiones y
                sostener los avances en el tiempo.
              </p>
            </div>
            <ul className="checks">
              <li>
                <Icon name="check" />
                <span>Atención individual, sin rutinas estándar.</span>
              </li>
              <li>
                <Icon name="check" />
                <span>Explicamos cada paso y pedimos tu consentimiento.</span>
              </li>
              <li>
                <Icon name="check" />
                <span>Modalidades presencial, a domicilio y online.</span>
              </li>
              <li>
                <Icon name="check" />
                <span>Trabajamos con todas las isapres para tu reembolso.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec last">
        <div className="wrap">
          <BookBar
            titleLead="Conversemos sobre"
            titleEm="lo que necesitas"
            text="Escríbenos por WhatsApp o reserva tu hora online. Te orientamos para elegir el tratamiento y la modalidad más adecuados para tu caso."
          />
        </div>
      </section>
    </>
  );
}
