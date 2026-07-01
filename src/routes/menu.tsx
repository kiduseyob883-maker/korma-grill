import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { WhatsappFab } from "@/components/site/WhatsappFab";
import { Reveal } from "@/components/site/Reveal";
import { MENU } from "@/lib/menu";
import { IMG } from "@/lib/site";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Korma Grill | BBQ, Steak, Chicken, Lamb & More" },
      { name: "description", content: "Explore Korma Grill's full menu — starters, BBQ, chicken, beef, lamb, seafood, burgers, desserts and freshly brewed Ethiopian coffee." },
      { property: "og:title", content: "Menu — Korma Grill" },
      { property: "og:description", content: "Full demo menu with signature dishes, chef's specials, and pricing." },
      { property: "og:url", content: "/menu" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState(MENU[0].id);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Header */}
      <section className="relative isolate overflow-hidden pt-40 pb-16">
        <div className="absolute inset-0 -z-10">
          <img src={IMG.ribs} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/85 to-background" />
        </div>
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <p className="font-script text-3xl text-gold">Our menu</p>
            <h1 className="mt-2 font-display text-5xl leading-tight md:text-7xl">
              Every plate, <span className="italic text-gold">forged in fire</span>.
            </h1>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
              A carefully composed selection of grill-house classics, wood-fired specials, and comforting sides. Prices in Ethiopian Birr (ETB).
            </p>
          </Reveal>
        </div>
      </section>

      {/* Sticky category bar */}
      <div className="sticky top-[68px] z-30 -mt-2 border-y border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-3 md:px-8">
          {MENU.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              onClick={() => setActive(c.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
                active === c.id
                  ? "border-gold bg-gold text-charcoal"
                  : "border-border text-cream/80 hover:border-gold hover:text-gold"
              }`}
            >
              {c.name}
            </a>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
        {MENU.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-40 py-12">
            <Reveal>
              <div className="flex flex-col items-start justify-between gap-2 border-b border-gold/25 pb-6 md:flex-row md:items-end">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.32em] text-gold">{cat.name}</p>
                  <h2 className="mt-2 font-display text-3xl md:text-4xl">{cat.blurb}</h2>
                </div>
                <span className="font-script text-2xl text-gold/70">— {cat.name}</span>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-x-14 gap-y-8 md:grid-cols-2">
              {cat.items.map((item, i) => (
                <Reveal key={item.name} delay={i * 60}>
                  <div className="group flex gap-5">
                    {item.image ? (
                      <div className="hidden shrink-0 overflow-hidden rounded-lg sm:block">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="h-24 w-24 object-cover transition duration-[1200ms] group-hover:scale-110"
                        />
                      </div>
                    ) : (
                      <div className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/30 sm:flex">
                        <span className="font-script text-3xl text-gold/60">K</span>
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-lg text-cream">{item.name}</h3>
                        <span className="hidden flex-1 border-b border-dashed border-border sm:block" />
                        <span className="whitespace-nowrap font-display text-lg text-gold">{item.price}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                      {item.tag && (
                        <span className="mt-2 inline-block rounded-full border border-gold/50 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.22em] text-gold">
                          {item.tag}
                        </span>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Footer />
      <WhatsappFab />
    </div>
  );
}