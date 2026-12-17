import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="sec first last">
      <div className="wrap">
        <div className="pn v hp c" style={{ textAlign: "center" }}>
          <span className="kicker">Error 404</span>
          <h1>
            No encontramos <em>esta página</em>
          </h1>
          <p className="lead" style={{ marginInline: "auto" }}>
            Puede que el enlace haya cambiado o que la página ya no exista. Revisa nuestros tratamientos o escríbenos y te orientamos.
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link className="btn w" href="/">
              Volver al inicio
              <Icon name="arrow" />
            </Link>
            <Link className="btn w-outline" href="/servicios">
              Ver tratamientos
            </Link>
            <Link className="btn w-outline" href="/agendamiento">
              Agendar hora
              <Icon name="calendar" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
