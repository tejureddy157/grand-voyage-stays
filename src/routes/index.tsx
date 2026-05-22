import { createFileRoute, Link } from "@tanstack/react-router";
import { BookingBar } from "@/components/site/BookingBar";
import { rooms } from "@/lib/hotel-data";
import hero from "@/assets/hero-resort.jpg";
import spa from "@/assets/amenity-spa.jpg";
import pool from "@/assets/amenity-pool.jpg";
import restaurant from "@/assets/amenity-restaurant.jpg";
import bar from "@/assets/amenity-bar.jpg";
import dubai from "@/assets/dest-dubai.jpg";
import maldives from "@/assets/dest-maldives.jpg";
import udaipur from "@/assets/dest-udaipur.jpg";
import santorini from "@/assets/dest-santorini.jpg";
import lobby from "@/assets/gallery-lobby.jpg";
import bath from "@/assets/gallery-bath.jpg";
import breakfast from "@/assets/gallery-breakfast.jpg";
import gym from "@/assets/gallery-gym.jpg";
import {
  Sparkles, Waves, UtensilsCrossed, Dumbbell, Wine, Wifi, Car, Star, MapPin, ArrowRight, Quote,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Auria — Luxury Hotels & Private Residences" },
      { name: "description", content: "Discover Auria's collection of curated luxury hotels, resorts and private villas. Book your next escape." },
      { property: "og:title", content: "Auria — Luxury Hotels & Private Residences" },
      { property: "og:description", content: "A collection of curated luxury hotels and private residences." },
    ],
  }),
});

function Home() {
  return (
    <>
      <Hero />
      <FeaturedRooms />
      <Amenities />
      <Destinations />
      <Testimonials />
      <Gallery />
      <Offers />
      <CtaBand />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img src={hero} alt="Luxury resort at twilight" className="h-full w-full object-cover animate-ken-burns" />
        <div className="absolute inset-0 cinematic-overlay" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-12 pt-32 md:justify-center md:pt-24">
        <div className="max-w-3xl animate-fade-up">
          <p className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-gold">
            <span className="h-px w-10 bg-gold" /> Auria Collection · Est. 1962
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] md:text-7xl lg:text-[5.5rem]">
            Where every <em className="text-gradient-gold not-italic">sunrise</em>
            <br /> feels reserved for you.
          </h1>
          <p className="mt-6 max-w-xl text-base text-foreground/80 md:text-lg">
            Discover a private world of 42 hand-picked hotels and villas across the most extraordinary corners of the planet.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/rooms" className="rounded-full bg-gradient-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-gold transition hover:scale-105">
              Explore Suites
            </Link>
            <Link to="/destinations" className="rounded-full border border-gold/40 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition hover:bg-gold/10">
              Discover Destinations
            </Link>
          </div>
        </div>

        <div className="mt-10 md:mt-16 animate-fade-up [animation-delay:200ms]">
          <BookingBar />
        </div>

        <div className="mt-10 hidden grid-cols-4 gap-8 border-t border-gold/15 pt-8 md:grid">
          {[
            ["42", "Properties"], ["18", "Countries"], ["4.9★", "Guest rating"], ["1962", "Heritage"],
          ].map(([k,v]) => (
            <div key={v}>
              <div className="font-display text-3xl text-gold">{k}</div>
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-gold">
        <span className="h-px w-8 bg-gold" /> {kicker}
      </p>
      <h2 className="mt-4 font-display text-4xl md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function FeaturedRooms() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading
          kicker="Rooms & Suites"
          title={<>A residence for <em className="text-gradient-gold not-italic">every mood.</em></>}
          sub="From skyline-facing king rooms to private oceanfront villas — each space is curated by our in-house design atelier."
        />
        <Link to="/rooms" className="hidden shrink-0 items-center gap-2 text-sm uppercase tracking-[0.2em] text-gold hover:gap-3 transition-all md:inline-flex">
          View all <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {rooms.map((r) => (
          <Link
            key={r.id}
            to="/rooms/$roomId"
            params={{ roomId: r.id }}
            className="group relative overflow-hidden rounded-2xl border border-gold/15 bg-card transition hover:border-gold/40 hover:shadow-luxe"
          >
            <div className="hover-zoom relative aspect-[4/5] overflow-hidden">
              <img src={r.image} alt={r.name} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full glass px-3 py-1 text-xs">
                <Star size={12} className="fill-gold text-gold" /> {r.rating}
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-xs uppercase tracking-[0.25em] text-gold">{r.tagline}</p>
                <h3 className="mt-1 font-display text-2xl">{r.name}</h3>
              </div>
            </div>
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">From</div>
                <div className="font-display text-xl text-gold">${r.price}<span className="text-xs text-muted-foreground"> / night</span></div>
              </div>
              <span className="rounded-full border border-gold/30 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-gold group-hover:bg-gold group-hover:text-ink transition">
                Book
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Amenities() {
  const tiles = [
    { name: "Aurum Spa", desc: "Hammam, plunge pools and signature gold-leaf rituals.", img: spa, icon: Sparkles, big: true },
    { name: "Infinity Pool", desc: "Sunset over the horizon, sun loungers and pool service.", img: pool, icon: Waves },
    { name: "Restaurants", desc: "Three signature dining rooms by Michelin-listed chefs.", img: restaurant, icon: UtensilsCrossed },
    { name: "Sky Bar", desc: "Cocktails 38 floors above the city.", img: bar, icon: Wine, big: true },
  ];
  return (
    <section className="bg-card/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="Amenities"
          title={<>Crafted for the <em className="text-gradient-gold not-italic">finer rituals.</em></>}
          sub="Wellness, culinary excellence and 24-hour personal concierge — every detail composed for you."
        />

        <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-4 lg:auto-rows-[260px]">
          {tiles.map((t, i) => (
            <div
              key={t.name}
              className={`group relative hover-zoom overflow-hidden rounded-2xl border border-gold/15 ${
                t.big ? "md:col-span-2 md:row-span-2" : ""
              } ${i === 0 ? "lg:row-span-2" : ""}`}
            >
              <img src={t.img} alt={t.name} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <t.icon className="text-gold" size={22} />
                <h3 className="mt-2 font-display text-2xl">{t.name}</h3>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            [Dumbbell, "24/7 Fitness"],
            [Wifi, "Gigabit Wi-Fi"],
            [Car, "Valet & Chauffeur"],
            [Sparkles, "Butler service"],
          ].map(([Icon, label]) => (
            <div key={label as string} className="glass flex items-center gap-3 rounded-2xl px-5 py-4">
              {/* @ts-expect-error icon */}
              <Icon size={20} className="text-gold" />
              <span className="text-sm uppercase tracking-widest">{label as string}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Destinations() {
  const dests = [
    { name: "Dubai Marina", country: "UAE", img: dubai, count: 4 },
    { name: "Maldives", country: "Indian Ocean", img: maldives, count: 3 },
    { name: "Udaipur", country: "India", img: udaipur, count: 2 },
    { name: "Santorini", country: "Greece", img: santorini, count: 3 },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        kicker="Destinations"
        title={<>Cities & shores worth <em className="text-gradient-gold not-italic">crossing oceans for.</em></>}
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {dests.map((d) => (
          <Link
            key={d.name}
            to="/destinations"
            className="group relative hover-zoom block overflow-hidden rounded-2xl border border-gold/15 aspect-[4/5]"
          >
            <img src={d.img} alt={d.name} loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
                <MapPin size={12} /> {d.country}
              </p>
              <h3 className="mt-1 font-display text-3xl">{d.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d.count} properties</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Aarav & Meera", trip: "Presidential Suite · Udaipur", text: "An anniversary we will measure all others against. The lake, the chandeliers, the staff that knew our coffee order by morning two.", avatar: "https://i.pravatar.cc/80?img=12" },
    { name: "Sophia Laurent", trip: "Oceanfront Villa · Maldives", text: "I have stayed at every major brand. Auria is in a quiet category of one — they obsess over the things you didn't know you wanted.", avatar: "https://i.pravatar.cc/80?img=47" },
    { name: "James Whitford", trip: "Executive Room · Dubai Marina", text: "The lounge access alone would have been worth it. The butler service made me feel like I had a second home in the sky.", avatar: "https://i.pravatar.cc/80?img=33" },
  ];
  return (
    <section className="bg-card/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="Guest Letters"
          title={<>Words from those who have <em className="text-gradient-gold not-italic">come home to us.</em></>}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <article key={r.name} className="glass relative rounded-2xl p-8 transition hover:-translate-y-1">
              <Quote className="absolute right-6 top-6 text-gold/30" size={36} />
              <div className="flex gap-1 text-gold">{Array.from({length:5}).map((_,i)=> <Star key={i} size={14} className="fill-gold" />)}</div>
              <p className="mt-5 text-foreground/85 leading-relaxed">"{r.text}"</p>
              <div className="mt-6 flex items-center gap-3 border-t border-gold/15 pt-5">
                <img src={r.avatar} alt={r.name} className="h-11 w-11 rounded-full ring-2 ring-gold/40" />
                <div>
                  <div className="font-display text-lg">{r.name}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{r.trip}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const tiles = [
    { src: lobby, alt: "Grand lobby", span: "row-span-2" },
    { src: bath, alt: "Marble bathroom", span: "" },
    { src: breakfast, alt: "Breakfast in bed", span: "" },
    { src: gym, alt: "Fitness floor", span: "" },
    { src: pool, alt: "Infinity pool", span: "" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        kicker="The Gallery"
        title={<>A house of <em className="text-gradient-gold not-italic">quiet luxury.</em></>}
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[220px]">
        {tiles.map((t, i) => (
          <div key={i} className={`hover-zoom relative overflow-hidden rounded-2xl ${t.span}`}>
            <img src={t.src} alt={t.alt} loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 transition group-hover:opacity-100" />
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link to="/gallery" className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-gold">
          Explore the full gallery <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

function Offers() {
  const offers = [
    { tag: "Suite", title: "Stay 3, Pay 2", desc: "Three nights in a Presidential Suite, the third with our compliments.", price: "From $1,900", img: udaipur },
    { tag: "Spa", title: "Aurum Wellness Retreat", desc: "A 5-day reset including daily rituals, breakfast and private yoga.", price: "From $2,400", img: spa },
    { tag: "Romance", title: "Honeymoon by the Sea", desc: "Overwater villa, sunset cruise, private chef dinner.", price: "From $5,200", img: maldives },
  ];
  return (
    <section className="bg-card/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="Seasonal Offers"
          title={<>Private rates, <em className="text-gradient-gold not-italic">quietly extended.</em></>}
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {offers.map((o) => (
            <article key={o.title} className="group relative overflow-hidden rounded-2xl border border-gold/15 bg-card">
              <div className="hover-zoom relative aspect-[16/10] overflow-hidden">
                <img src={o.img} alt={o.title} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[10px] uppercase tracking-widest text-ink font-semibold">
                  {o.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl">{o.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{o.desc}</p>
                <div className="mt-5 flex items-center justify-between border-t border-gold/15 pt-4">
                  <span className="text-gold font-display text-xl">{o.price}</span>
                  <Link to="/rooms" className="text-xs uppercase tracking-[0.2em] text-foreground hover:text-gold">
                    Reserve →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={hero} alt="" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-ink/80" />
      </div>
      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">Auria Private Circle</p>
        <h2 className="mt-4 font-display text-4xl md:text-6xl">
          Join the world's most <em className="text-gradient-gold not-italic">discreetly indulgent</em> travel club.
        </h2>
        <p className="mt-5 text-muted-foreground">
          Members enjoy guaranteed upgrades, private rates and access to one-of-a-kind experiences.
        </p>
        <div className="mx-auto mt-8 flex max-w-md glass rounded-full p-1.5">
          <input className="flex-1 bg-transparent px-5 py-2 text-sm outline-none placeholder:text-muted-foreground" placeholder="your@email.com" />
          <button className="rounded-full bg-gradient-gold px-6 py-2 text-xs font-semibold uppercase tracking-widest text-ink">Request Invite</button>
        </div>
      </div>
    </section>
  );
}
