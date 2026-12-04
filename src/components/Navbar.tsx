import { useEffect, useRef, useState } from "react";
import { IoMdClose, IoMdMenu } from "react-icons/io";
import { buildWhatsAppUrl } from "../lib/quote";
import SocialMedia from "./SocialMedia";

// Anchors are written as absolute paths so they also work from /servicios/*.
// `hash` is the in-page target the scroll spy observes on the homepage.
type NavigationLink = {
  label: string;
  href: string;
  hash?: string;
};

const navigationLinks: readonly NavigationLink[] = [
  { label: "Servicios", href: "/servicios/" },
  { label: "Mixes", href: "/#mixing", hash: "#mixing" },
  { label: "Precios", href: "/#services", hash: "#services" },
  { label: "Equipos", href: "/#equipment", hash: "#equipment" },
  { label: "Bio", href: "/#bio", hash: "#bio" },
  { label: "Contacto", href: "/#contact", hash: "#contact" },
];

const whatsappUrl = buildWhatsAppUrl(
  "Hola, vengo de la web. Quiero cotizar un evento.",
);

const mobileMenuId = "mobile-navigation";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentRoute, setCurrentRoute] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      menuButtonRef.current?.focus();
      setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  // Outside the homepage there are no sections to spy on: the current item is
  // the section the URL belongs to.
  useEffect(() => {
    const path = window.location.pathname;
    if (path !== "/") {
      if (path.startsWith("/servicios")) setCurrentRoute("Servicios");
      return;
    }

    if (!("IntersectionObserver" in window)) return;

    const sections = navigationLinks
      .filter((link): link is NavigationLink & { hash: string } =>
        Boolean(link.hash),
      )
      .map((link) => document.querySelector(link.hash))
      .filter((section): section is Element => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        const current = visible[0];
        if (!current) return;

        const hash = `#${current.target.id}`;
        const link = navigationLinks.find((item) => item.hash === hash);
        if (link) setCurrentRoute(link.label);
      },
      { rootMargin: "-72px 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const selectRoute = (label: string) => {
    setCurrentRoute(label);
    setMenuOpen(false);
  };

  const linkClassName = (label: string, mobile = false) => {
    const active = currentRoute === label;
    const base = mobile
      ? "relative flex min-h-11 items-center rounded-control px-3 text-sm font-bold transition-colors"
      : "relative inline-flex min-h-11 items-center rounded-control px-2 py-2 text-xs font-bold uppercase tracking-wide transition-colors";

    return `${base} ${
      active
        ? "text-accent after:absolute after:inset-x-2 after:-bottom-0.5 after:h-px after:bg-accent"
        : "text-muted hover:text-paper"
    }`;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-6 xl:px-8">
        <a
          href="/"
          onClick={() => selectRoute("")}
          className="min-h-11 whitespace-nowrap py-3 text-sm font-black tracking-[0.14em] text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label="Dyr Producciones, ir al inicio"
        >
          DYR <span className="text-accent">PRODUCCIONES</span>
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={
                    currentRoute === link.label ? "location" : undefined
                  }
                  onClick={() => selectRoute(link.label)}
                  className={linkClassName(link.label)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="header"
            className="inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-xs font-black uppercase tracking-wide text-ink transition-colors duration-snap hover:bg-accent-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          >
            Cotiza por WhatsApp
          </a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls={mobileMenuId}
          onClick={() => setMenuOpen((open) => !open)}
          className="grid size-11 place-items-center rounded-control text-2xl text-paper transition-colors hover:bg-paper/5 hover:text-accent-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
        >
          {menuOpen ? (
            <IoMdClose aria-hidden="true" />
          ) : (
            <IoMdMenu aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id={mobileMenuId}
        hidden={!menuOpen}
        className="border-t border-line bg-ink px-4 pb-5 pt-3 shadow-2xl lg:hidden"
      >
        <nav aria-label="Navegación móvil">
          <ul className="grid gap-1">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={
                    currentRoute === link.label ? "location" : undefined
                  }
                  onClick={() => selectRoute(link.label)}
                  className={linkClassName(link.label, true)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-4 border-t border-line pt-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="mobile-menu"
            className="flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-xs font-black uppercase tracking-wide text-ink"
          >
            Cotiza por WhatsApp
          </a>
        </div>
        <div className="mt-4 border-t border-line pt-3">
          <SocialMedia namesRequired />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
