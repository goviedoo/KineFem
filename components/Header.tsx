"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { NAV_LINKS } from "@/lib/site-config";
import { Icon } from "./Icon";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => {
    if (detailsRef.current) detailsRef.current.open = false;
  };

  return (
    <header className="hd">
      <div className="wrap hd-in">
        <Link className="logo" href="/" aria-label="KineFem Chile, ir al inicio">
          <span className="sr">KineFem Chile</span>
        </Link>
        <nav className="nav" aria-label="Principal">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(pathname, l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link className="pill" href="/agendamiento" aria-current={isActive(pathname, "/agendamiento") ? "page" : undefined}>
          Agendar hora
          <Icon name="calendar" />
        </Link>
        <details className="mnav" ref={detailsRef}>
          <summary>Menú</summary>
          <div>
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={closeMenu} aria-current={isActive(pathname, l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
            <Link href="/agendamiento" onClick={closeMenu} aria-current={isActive(pathname, "/agendamiento") ? "page" : undefined}>
              Agendar hora
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
