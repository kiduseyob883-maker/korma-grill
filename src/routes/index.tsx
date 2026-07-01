import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Clock, Star, ChevronRight, Flame } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { WhatsappFab } from "@/components/site/WhatsappFab";
import { Reveal } from "@/components/site/Reveal";
import { SITE, IMG, whatsappUrl } from "@/lib/site";
import { MENU } from "@/lib/menu";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <SignatureDishes />
      <ChefSpecial />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsappFab />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={IMG.hero}
          alt="Grilled ribs over open flame"
          className="h-full w-full object-cover slow-zoom"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 gradient-overlay" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-6 px-6 pt-32 pb-24 md:px-8">
        <Reveal>
          <p className="font-script text-3xl text-gold md:text-4xl">A carnivore's sanctuary</p>
        </Reveal>
        <Reveal delay={140}>
          <h1 className="font-display text-5xl leading-[1.02] text-cream sm:text-6xl md:text-7xl lg:text-8xl">
            Fire-Kissed <span className="italic text-gold">Perfection</span>,<br className="hidden sm:block" />
            Served in Addis.
          </h1>
        </Reveal>
        <Reveal delay={280}>
          <p className="max-w-xl text-base text-cream/85 md:text-lg">
            Handcrafted grills, slow-smoked ribs, and a warm patio under the Ethiopian sky. Since our first flame, Korma Grill has been a place where meat is respected and guests become regulars.
          </p>
        </Reveal>
        <Reveal delay={420}>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:brightness-110"
            >
              View Menu
              <ChevronRight size={16} className="transition group-hover:translate-x-0.5" />
            </Link>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.2em] text-gold transition hover:bg-gold hover:text-charcoal"
            >
              Reserve via WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={600}>
          <div className="mt-14 grid max-w-3xl grid-cols-2 gap-6 border-t border-gold/25 pt-8 md:grid-cols-4">
            {[
              { k: "18h", v: "Smoked Ribs" },
              { k: "28d", v: "Aged Beef" },
              { k: "4.7★", v: "Guest Rating" },
              { k: "12+", v: "Signature Cuts" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-3xl text-gold">{s.k}</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-cream/70">{s.v}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
        <div className="flex flex-col items-center gap-2 text-cream/60">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="h-10 w-px bg-gold/60" />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:items-center md:px-8">
        <Reveal>
          <div className="relative">
            <img
              src={IMG.venue3}
              alt="Korma Grill interior"
              className="aspect-[4/5] w-full rounded-lg object-cover"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-4 hidden rounded-lg border border-gold/40 bg-charcoal p-5 shadow-2xl md:block">
              <div className="font-script text-3xl text-gold">Since day one</div>
              <div className="text-xs uppercase tracking-[0.22em] text-cream/70">Fire · Craft · Family</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold">About Korma Grill</p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              A grill house shaped by <span className="italic text-gold">patience</span> and <span className="italic text-gold">flame</span>.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Korma Grill was born from a simple belief — that great meat needs only fire, salt, and time. We source local, dry-age carefully, and let charcoal do what marinades can't.
              </p>
              <p>
                Whether you settle into our leafy patio or the arched dining room, expect warm hospitality, dishes cooked slowly, and flavor you'll remember on the walk home.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { icon: <Flame size={18} />, title: "Wood Charcoal", note: "Real fire, real depth." },
                { icon: <Star size={18} />, title: "Local Sourcing", note: "From nearby farms." },
                { icon: <Clock size={18} />, title: "Low & Slow", note: "Up to 18 hours." },
              ].map((v) => (
                <div key={v.title} className="rounded-lg border border-border bg-card p-4">
                  <div className="text-gold">{v.icon}</div>
                  <div className="mt-2 font-display text-sm text-cream">{v.title}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{v.note}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const SIGNATURES = [
  { name: "Signature Beef Ribs", note: "18h smoked, house glaze", price: "ETB 1,650", img: IMG.ribs },
  { name: "Herb-Roasted Chicken", note: "Lemon, thyme, char", price: "ETB 640", img: IMG.chicken },
  { name: "Grilled Lamb Chops", note: "Rosemary, garlic, mint", price: "ETB 1,480", img: IMG.lamb },
  { name: "Ribeye 300g", note: "28-day aged, herb butter", price: "ETB 1,780", img: IMG.steak },
  { name: "Whole Sea Bass", note: "Lemon, capers, herb oil", price: "ETB 1,240", img: IMG.seafood },
  { name: "Korma Classic Burger", note: "Grass-fed, brioche, house sauce", price: "ETB 620", img: IMG.burger },
];

function SignatureDishes() {
  return (
    <section className="border-t border-border/60 bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Signature Dishes</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">The Plates We're Known For</h2>
            <p className="mt-4 text-base text-muted-foreground">
              Six dishes that keep guests coming back. Each cut is seasoned simply and cooked with care.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURES.map((d, i) => (
            <Reveal key={d.name} delay={i * 90}>
              <article className="group overflow-hidden rounded-lg border border-border bg-card transition hover:border-gold/60">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-[1200ms] group-hover:scale-105"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display text-xl text-cream">{d.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{d.note}</p>
                  </div>
                  <div className="whitespace-nowrap font-display text-lg text-gold">{d.price}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 rounded-full border border-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.2em] text-gold transition hover:bg-gold hover:text-charcoal"
          >
            Explore the full menu <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ChefSpecial() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-5 md:items-center md:px-8">
        <Reveal className="md:col-span-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <img src={IMG.chef} alt="Head chef at the grill" loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
          </div>
        </Reveal>
        <Reveal delay={140} className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Chef's Specials</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            Nightly plates, <span className="italic text-gold">handpicked</span> by the chef.
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted-foreground">
            A rotating selection built around what's freshest that week. Three offerings, one story — cooked with restraint and a healthy respect for fire.
          </p>

          <div className="mt-8 divide-y divide-border/70 border-y border-border/70">
            {[
              { name: "Weekend Smoked Brisket", note: "12-hour hickory smoked, sourdough toast", price: "ETB 1,280" },
              { name: "Chef's Combo Platter", note: "Ribs, chicken, kebab, chimichurri", price: "ETB 2,400" },
              { name: "Cast-Iron Ribeye", note: "28-day aged, marrow, herb butter", price: "ETB 1,780" },
            ].map((s) => (
              <div key={s.name} className="flex items-center justify-between gap-6 py-5">
                <div className="min-w-0">
                  <h3 className="font-display text-xl text-cream">{s.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.note}</p>
                </div>
                <div className="whitespace-nowrap font-display text-xl text-gold">{s.price}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery() {
  const shots = [
    { src: IMG.venue1, className: "md:row-span-2 aspect-[4/5] md:aspect-auto" },
    { src: IMG.dessert, className: "aspect-square" },
    { src: IMG.venue2, className: "aspect-square" },
    { src: IMG.rice, className: "aspect-square" },
    { src: IMG.venue4, className: "aspect-square" },
    { src: IMG.venue3, className: "md:col-span-2 aspect-[16/9]" },
  ];
  return (
    <section id="gallery" className="border-t border-border/60 bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Gallery</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">Inside Korma</h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              Warm interiors, a leafy patio, and plates that always show up hot. A quick look at the life of the restaurant.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {shots.map((s, i) => (
            <Reveal key={i} delay={i * 70} className={s.className}>
              <div className={`h-full w-full overflow-hidden rounded-lg`}>
                <img
                  src={s.src}
                  alt="Korma Grill"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-[1200ms] hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const REVIEWS = [
  {
    quote:
      "One of my favorite meals in Addis and the price is fair too. I've followed them since their old location — the meat is unbelievably tender.",
    author: "Thomas T.",
    role: "Local Guide",
  },
  {
    quote:
      "Beef ribs so soft they fell off the bone. Staff were kind, service warm, and the room felt calm. I'll be back.",
    author: "Awro Z.",
    role: "Diner",
  },
  {
    quote:
      "The best grill restaurant in Addis-Ababa with fair prices and lovely service. Highly recommend the combo grill.",
    author: "Hodzic S.",
    role: "Local Guide",
  },
  {
    quote:
      "If you appreciate meat and find yourself in Ethiopia, you must check out this grill. The mashed potatoes were delicious, the vegetables smoky.",
    author: "Jacobine A.",
    role: "Local Guide",
  },
];

function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Guest Stories</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Words from Our Regulars</h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.author} delay={i * 90}>
              <figure className="rounded-lg border border-border bg-card p-8">
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <blockquote className="mt-5 font-display text-xl leading-snug text-cream">"{r.quote}"</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="text-cream">{r.author}</span>
                  <span className="ml-2 text-muted-foreground">· {r.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<null | "sent">(null);
  return (
    <section id="contact" className="border-t border-border/60 bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:px-8">
        <Reveal>
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Visit</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Find your seat at Korma.</h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              We're happy to hold a table for you. Message us on WhatsApp or send a note — we usually reply within the hour.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 text-gold" size={18} />
                <div>
                  <div className="text-sm text-cream">Address</div>
                  <div className="text-sm text-muted-foreground">{SITE.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-1 text-gold" size={18} />
                <div>
                  <div className="text-sm text-cream">Phone / WhatsApp</div>
                  <a href={whatsappUrl()} className="text-sm text-muted-foreground hover:text-gold">{SITE.phone}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="mt-1 text-gold" size={18} />
                <div>
                  <div className="text-sm text-cream">Opening Hours</div>
                  <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                    {SITE.hours.map((h) => (
                      <li key={h.label}>
                        <span className="text-cream/85">{h.label}</span> · {h.value}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-lg border border-border">
              <iframe
                title="Korma Grill location"
                src="https://www.google.com/maps?q=Bole,+Addis+Ababa,+Ethiopia&output=embed"
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale [filter:grayscale(0.6)_brightness(0.85)]"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStatus("sent");
            }}
            className="rounded-lg border border-border bg-card p-8"
          >
            <h3 className="font-display text-2xl">Send a message</h3>
            <p className="mt-1 text-sm text-muted-foreground">For reservations, private events, or a quick hello.</p>

            <div className="mt-6 space-y-4">
              <Field label="Full name">
                <input required className="input" placeholder="Your name" />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Email">
                  <input type="email" required className="input" placeholder="you@example.com" />
                </Field>
                <Field label="Phone">
                  <input className="input" placeholder="+251…" />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Date">
                  <input type="date" className="input" />
                </Field>
                <Field label="Guests">
                  <input type="number" min={1} defaultValue={2} className="input" />
                </Field>
              </div>
              <Field label="Message">
                <textarea rows={4} className="input" placeholder="Anything we should know?" />
              </Field>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:brightness-110"
            >
              Send message
            </button>
            {status === "sent" && (
              <p className="mt-4 text-center text-sm text-gold">Thanks! This is a demo form — we'll be in touch.</p>
            )}

            <style>{`
              .input {
                width: 100%;
                background: color-mix(in oklab, var(--background) 60%, transparent);
                border: 1px solid var(--border);
                color: var(--foreground);
                border-radius: 0.5rem;
                padding: 0.75rem 0.9rem;
                font-size: 0.9rem;
                outline: none;
                transition: border-color 0.2s;
              }
              .input:focus { border-color: var(--gold); }
            `}</style>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] uppercase tracking-[0.22em] text-cream/70">{label}</span>
      {children}
    </label>
  );
}

// Ensure tree-shake keeps MENU import for type check even if unused in home:
void MENU;
