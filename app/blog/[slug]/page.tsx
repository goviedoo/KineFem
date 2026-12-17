import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { BLOG_POSTS, getPost } from "@/lib/blog";
import { siteConfig, WHATSAPP_URL } from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return { title: "Artículo no encontrado" };
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      type: "article",
      title: `${p.title} · KineFem Chile`,
      description: p.excerpt,
      publishedTime: p.date,
      images: [{ url: p.image, alt: p.imageAlt }],
    },
  };
}

/** Convierte **negritas** en <strong>. */
function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? <strong key={i}>{part.slice(2, -2)}</strong> : <span key={i}>{part}</span>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 3);
  const fallbackRelated = BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category).slice(0, 1);
  const relatedPosts = related.length >= 2 ? related : [...related, ...fallbackRelated];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: `${siteConfig.url}${post.image}`,
    articleSection: post.category,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name, logo: { "@type": "ImageObject", url: `${siteConfig.url}/images/site/icono.png` } },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="sec first">
        <div className="wrap">
          <div className="pn l hp arthead">
            <div>
              <span className="kicker">
                {post.category} · {post.dateLabel} · {post.readMin} min de lectura
              </span>
              <h1>{post.title}</h1>
              <p className="lead">{post.excerpt}</p>
            </div>
            <img src={post.image} alt={post.imageAlt} width={860} height={573} fetchPriority="high" />
          </div>
        </div>
      </section>

      <article className="sec">
        <div className="wrap">
          <div className="art">
            {post.sections.slice(0, 1).map((s, i) => (
              <div key={i}>
                {s.h2 ? <h2>{s.h2}</h2> : null}
                {s.paragraphs?.map((p, j) => <p key={j}>{renderInline(p)}</p>)}
                {s.list ? (
                  <ul>
                    {s.list.map((li, j) => (
                      <li key={j}>{renderInline(li)}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}

            <hr style={{ border: 0, borderTop: "1px solid var(--line)", margin: "34px 0 0" }} />

            {post.sections.slice(1).map((s, i) => (
              <div key={i}>
                {s.h2 ? <h2>{s.h2}</h2> : null}
                {s.paragraphs?.map((p, j) => <p key={j}>{renderInline(p)}</p>)}
                {s.list ? (
                  <ul>
                    {s.list.map((li, j) => (
                      <li key={j}>{renderInline(li)}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}

            {post.note ? (
              <p className="note" style={{ marginTop: 28 }}>
                <strong>Importante:</strong> {post.note}
              </p>
            ) : null}

            <div className="soft" style={{ flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
              <div>
                <h2>
                  ¿Necesitas orientación <em>para tu caso?</em>
                </h2>
                <p>Reserva una evaluación kinésica individual o escríbenos por WhatsApp para resolver tus dudas.</p>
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
            </div>

            <p className="src">
              <Link className="link" href="/blog">
                <Icon name="arrow" style={{ transform: "rotate(180deg)" }} />
                Volver a todas las noticias
              </Link>
            </p>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="sec last">
          <div className="wrap open">
            <h2 style={{ marginBottom: 18 }}>También te puede interesar</h2>
            <div className="tcards">
              {relatedPosts.map((p) => (
                <Link className="tcard" href={`/blog/${p.slug}`} key={p.slug}>
                  <img src={p.image} alt="" loading="lazy" width={96} height={96} />
                  <span>
                    <span className="meta">
                      {p.category} · {p.dateLabel}
                    </span>
                    <span className="nm">{p.title}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
