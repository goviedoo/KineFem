"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  { href: "/admin/agendamientos", label: "Agendamientos" },
  { href: "/admin/contactos", label: "Contactos" },
  { href: "/admin/cambiar-password", label: "Cambiar contraseña" },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  async function logout() {
    await fetch("/admin/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <div className="brand">
          <img src="/images/site/logo-blanco.webp" alt="KineFem Chile" />
          <small>Panel de gestión</small>
        </div>
        <nav aria-label="Panel administrador">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          <Link href="/" target="_blank" rel="noopener noreferrer">
            Ver sitio público ↗
          </Link>
        </nav>
        <div className="out">
          <button type="button" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </aside>
      <div className="adm-main">
        <div style={{ maxWidth: 1120, marginInline: "auto" }}>{children}</div>
      </div>
    </div>
  );
}
