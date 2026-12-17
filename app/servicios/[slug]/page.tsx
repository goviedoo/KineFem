import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { SERVICES, getService } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return { title: "Tratamiento no encontrado" };
  return {
    title: s.title,
    description: s.intro,
    alternates: { canonical: `/servicios/${s.slug}` },
    openGraph: { title: `${s.title} · KineFem Chile`, description: s.intro, images: [{ url: s.image }] },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const bookingUrl = `/agendamiento?servicio=${encodeURIComponent(s.title)}`;
  const waUrl = `https://wa.me/${siteConfig.phone.replace("+", "")}?text=${encodeURIComponent(
    `Hola, KineFem. Quisiera solicitar una hora de ${s.title}.`
  )}`;
  const related = s.related.map(getService).filter((x): x is NonNullable<typeof x> => !!x);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalTherapy",
    name: s.title,
    description: s.intro,
    url: `${siteConfig.url}/servicios/${s.slug}`,
    image: `${siteConfig.url}${s.image}`,
    provider: { "@type": "MedicalBusiness", name: siteConfig.name, telephone: siteConfig.phone, address: `${siteConfig.address}, ${siteConfig.commune}` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="sec first">
        <div className="wrap">
          <div className="pn l hp">
            <div>
              <span className="kicker">{s.category}</span>
              <h1>
                {s.h1Lead} <em>{s.h1Em}</em>
              </h1>
              <p className="lead">{s.intro}</p>
              <div className="hero-actions">
                <Link className="btn" href={bookingUrl}>
                  Agendar este tratamiento
                  <Icon name="calendar" />
                </Link>
                <a className="btn ghost" href={waUrl} target="_blank" rel="noopener noreferrer">
                  Consultar por WhatsApp
                  <Icon name="whatsapp" />
                </a>
              </div>
            </div>
            <img src={s.image} alt={s.imageAlt} width={860} height={573} fetchPriority="high" />
          </div>
        </div>
      </section>

      {/* ¿Qué es? */}
      <section className="sec">
        <div className="wrap">
          <div className="pn l">
            <div className="head">
              <h2>
                {s.whatTitleLead} <em>{s.whatTitleEm}</em>
              </h2>
            </div>
            <div className="two" style={{ alignItems: "start", gap: 48 }}>
              <div>
                {s.whatIs.map((p, i) => (
                  <p key={i} style={{ marginBottom: i === s.whatIs.length - 1 ? 0 : 14 }}>
                    {p}
                  </p>
                ))}
              </div>
              <div className="icard" style={{ background: "var(--lila-1)", boxShadow: "none", border: "1px solid var(--line)" }}>
                <span className="ib">
                  <Icon name="calendar" />
                </span>
                <h3>Agenda tu evaluación</h3>
                <p style={{ marginBottom: 12 }}>
                  Sesiones de 60 minutos en consulta en Providencia, a domicilio (según comuna) u online por videollamada.
                </p>
                <ul className="checks" style={{ marginBottom: 16 }}>
                  <li>
                    <Icon name="check" />
                    <span>Evaluación individual y conversación inicial.</span>
                  </li>
                  <li>
                    <Icon name="check" />
                    <span>Plan adaptado a tus objetivos y etapa.</span>
                  </li>
                  <li>
                    <Icon name="check" />
                    <span>Reembolso en todas las isapres según tu plan.</span>
                  </li>
                </ul>
                <Link className="btn" href={bookingUrl}>
                  Reservar hora
                  <Icon name="arrow" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cuándo consultar */}
      <section className="sec">
        <div className="wrap">
          <div className="two">
            <div className="listp">
              <span className="kicker">Cuándo consultar</span>
              <h2>
                {s.whenTitleLead} <em>{s.whenTitleEm}</em>
              </h2>
              <ul className="checks" style={{ marginTop: 18 }}>
                {s.whenItems.map((item) => (
                  <li key={item}>
                    <Icon name="check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="hero-actions" style={{ marginTop: 22 }}>
                <Link className="btn" href={bookingUrl}>
                  Reservar una evaluación
                  <Icon name="calendar" />
                </Link>
              </div>
            </div>
            <img className="ph" src={s.whenImage} alt={s.whenImageAlt} loading="lazy" width={720} height={540} />
          </div>
        </div>
      </section>

      {/* Cómo es la atención */}
      <section className="sec">
        <div className="wrap">
          <div className="pn v how two" style={{ gap: 48 }}>
            <div>
              <span className="kicker">Cómo es la atención</span>
              <h2>
                {s.howTitleLead} <em>{s.howTitleEm}</em>
              </h2>
              <p style={{ marginTop: 14 }}>{s.howIntro}</p>
            </div>
            <div>
              <ul className="checks">
                {s.howPoints.map((p) => (
                  <li key={p}>
                    <Icon name="check" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: 16, color: "#efe6fa", fontSize: 15 }}>
                <strong style={{ color: "#fff", fontWeight: 500 }}>{s.howSubtitle}.</strong> {s.howText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes + CTA */}
      <section className="sec">
        <div className="wrap open faqgrid">
          <div>
            <div className="head">
              <span className="kicker">Preguntas frecuentes</span>
              <h2>
                Dudas sobre <em>{s.title.toLowerCase()}</em>
              </h2>
            </div>
            <div className="faq">
              {s.faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>
                    <h3 className="q">{f.q}</h3>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
              <details>
                <summary>
                  <h3 className="q">¿Cómo agendo una hora?</h3>
                </summary>
                <p>
                  Puedes reservar online en la sección{" "}
                  <Link href={bookingUrl} style={{ color: "var(--violet)", textDecoration: "underline" }}>
                    Agendar hora
                  </Link>{" "}
                  (el tratamiento queda preseleccionado) o escribirnos por WhatsApp al {siteConfig.phoneDisplay}. Atendemos en consulta en
                  Providencia, a domicilio en varias comunas y online.
                </p>
              </details>
            </div>
          </div>
          <aside className="cta-card">
            <h2>
              ¿Agendamos <em>tu evaluación?</em>
            </h2>
            <p>Elige el día y la hora que te acomoden. Te confirmamos por WhatsApp o correo.</p>
            <div className="hero-actions">
              <Link className="btn w" href={bookingUrl}>
                Agendar hora online
                <Icon name="calendar" />
              </Link>
              <a className="btn w-outline" href={waUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp
                <Icon name="whatsapp" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Relacionados */}
      {related.length > 0 && (
        <section className="sec last">
          <div className="wrap open rel">
            <h2>Otros tratamientos que podrían interesarte</h2>
            <div className="tcards">
              {related.map((r) => (
                <Link className="tcard" href={`/servicios/${r.slug}`} key={r.slug}>
                  <img src={r.cardImage} alt="" loading="lazy" width={96} height={96} />
                  <span className="nm">{r.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
