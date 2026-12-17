"use client";

import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";
import { ChatWidget } from "./ChatWidget";

/** Header, footer, WhatsApp y chatbot públicos. Se ocultan en el panel /admin. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  return (
    <>
      {!isAdmin && (
        <>
          <a className="skip-link" href="#contenido">
            Saltar al contenido principal
          </a>
          <Header />
        </>
      )}
      <main id="contenido">{children}</main>
      {!isAdmin && (
        <>
          <Footer />
          <WhatsAppFab />
          <ChatWidget />
        </>
      )}
    </>
  );
}
