import { Instagram, Facebook } from "lucide-react";
import { SITE, IMG } from "@/lib/site";

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M19.6 6.3a5.4 5.4 0 01-3.9-1.7v9.6a6 6 0 11-6-6c.3 0 .6 0 .9.1v3a3 3 0 103 3V2h3a5.4 5.4 0 003 3.3v1z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-charcoal">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={IMG.logo} alt="Korma Grill" className="h-12 w-12 rounded-full ring-1 ring-gold/40" />
            <div>
              <div className="font-display text-2xl text-cream">{SITE.name}</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Est. Addis Ababa</div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            A carnivore's sanctuary where fire, patience, and craft turn simple cuts into unforgettable meals. Come hungry. Leave a regular.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream">Visit</h4>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{SITE.address}</p>
          <p className="mt-2 text-sm text-muted-foreground">{SITE.phone}</p>
          <p className="mt-2 text-sm text-muted-foreground">{SITE.email}</p>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream">Hours</h4>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            {SITE.hours.map((h) => (
              <li key={h.label} className="flex justify-between gap-4">
                <span className="text-cream/80">{h.label}</span>
                <span>{h.value}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-3">
            <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full border border-border p-2.5 text-cream/80 hover:border-gold hover:text-gold">
              <Instagram size={18} />
            </a>
            <a href={SITE.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-full border border-border p-2.5 text-cream/80 hover:border-gold hover:text-gold">
              <Facebook size={18} />
            </a>
            <a href={SITE.socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" className="rounded-full border border-border p-2.5 text-cream/80 hover:border-gold hover:text-gold">
              <TikTokIcon />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold/70">Demo Website</p>
        </div>
      </div>
    </footer>
  );
}