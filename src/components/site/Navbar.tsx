import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { SITE, IMG, whatsappUrl } from "@/lib/site";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "About", to: "/#about" },
  { label: "Gallery", to: "/#gallery" },
  { label: "Contact", to: "/#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src={IMG.logo} alt="Korma Grill" className="h-11 w-11 rounded-full object-cover ring-1 ring-gold/40" />
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold tracking-wide text-cream">{SITE.name}</div>
            <div className="text-[10px] uppercase tracking-[0.28em] text-gold">Grill · BBQ</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.to}
              className="text-sm uppercase tracking-[0.18em] text-cream/85 transition hover:text-gold"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full border border-gold px-5 py-2.5 text-xs uppercase tracking-[0.22em] text-gold transition hover:bg-gold hover:text-charcoal md:inline-block"
        >
          Reserve
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          className="rounded-md p-2 text-cream md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-lg md:hidden">
          <div className="flex flex-col gap-1 px-5 py-4">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm uppercase tracking-[0.2em] text-cream/90 hover:bg-secondary hover:text-gold"
              >
                {n.label}
              </a>
            ))}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-full bg-gold px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.22em] text-charcoal"
            >
              Reserve via WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}