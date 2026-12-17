import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { BLOG_POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Noticias y consejos de salud",
  description:
    "Artículos de KineFem Chile sobre salud pélvica, embarazo, postparto, rehabilitación, personas mayores y bienestar. Información general revisada por kinesiólogas.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <>
      <section className="sec first">
        <div className="wrap">
          <div className="pn v hp c">
            <span className="kicker">Noticias</span>
            <h1>
              Lo último de <em>KineFem</em>
            </h1>
            <p className="lead">
              Consejos, respuestas a dudas frecuentes y novedades sobre salud pélvica, embarazo, postparto, rehabilitación y bienestar. Contenido
              informativo que no reemplaza una evaluación profesional.
            </p>
          </div>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <Link className="pn w feat" href={`/blog/${featured.slug}`}>
            <img src={featured.image} alt={featured.imageAlt} width={440} height={242} fetchPriority="high" />
            <div>
              <span className="kicker">
                {featured.category} · {featured.dateLabel}
              </span>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <span className="link">
                Leer artículo
                <Icon name="arrow" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="sec">
        <div className="wrap open">
          <div className="head">
            <h2>
              Artículos y <em>consejos</em>
            </h2>
          </div>
          <div className="pcards">
            {rest.map((p) => (
              <Link className="pcard" href={`/blog/${p.slug}`} key={p.slug}>
                <img src={p.image} alt={p.imageAlt} loading="lazy" width={640} height={427} />
                <span>
                  <span className="meta" style={{ display: "block", fontSize: 13.5, color: "var(--text)", marginBottom: 4 }}>
                    {p.category} · {p.dateLabel} · {p.readMin} min de lectura
                  </span>
                  {p.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec last">
        <div className="wrap">
          <div className="soft">
            <div>
              <h2>
                ¿Te quedan dudas sobre <em>tu caso?</em>
              </h2>
              <p>Una evaluación kinésica individual es la mejor forma de orientar tu tratamiento. Agenda online o escríbenos por WhatsApp.</p>
            </div>
            <div className="hero-actions">
              <Link className="btn" href="/agendamiento">
                Agendar hora online
                <Icon name="calendar" />
              </Link>
              <Link className="btn ghost" href="/contacto">
                Contacto
                <Icon name="mail" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
