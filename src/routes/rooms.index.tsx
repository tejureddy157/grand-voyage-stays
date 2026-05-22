import { createFileRoute, Link } from "@tanstack/react-router";
import { rooms } from "@/lib/hotel-data";
import { BookingBar } from "@/components/site/BookingBar";
import { Star, Users, Maximize, BedDouble } from "lucide-react";
import lobby from "@/assets/gallery-lobby.jpg";

export const Route = createFileRoute("/rooms/")({
  component: RoomsPage,
  head: () => ({
    meta: [
      { title: "Rooms & Suites — Auria Hotels" },
      { name: "description", content: "Browse Auria's collection of deluxe rooms, executive suites and private villas." },
      { property: "og:title", content: "Rooms & Suites — Auria Hotels" },
    ],
  }),
});

function RoomsPage() {
  return (
    <>
      <section className="relative h-[55vh] min-h-[420px] w-full overflow-hidden">
        <img src={lobby} alt="" className="h-full w-full object-cover animate-ken-burns" />
        <div className="absolute inset-0 cinematic-overlay" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-16">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">The Collection</p>
          <h1 className="mt-3 font-display text-5xl md:text-7xl">Rooms & Suites</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Choose your residence — from skyline studios to ocean villas.
          </p>
        </div>
      </section>

      <section className="mx-auto -mt-12 max-w-7xl px-6">
        <BookingBar />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="space-y-10">
          {rooms.map((r, i) => (
            <article key={r.id} className={`grid items-center gap-8 rounded-3xl border border-gold/15 bg-card/60 p-4 md:grid-cols-2 md:p-6 ${i%2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="hover-zoom relative aspect-[5/4] overflow-hidden rounded-2xl">
                <img src={r.image} alt={r.name} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-xs flex items-center gap-1">
                  <Star size={12} className="fill-gold text-gold" /> {r.rating} <span className="text-muted-foreground">({r.reviews})</span>
                </span>
              </div>
              <div className="px-2 md:px-6">
                <p className="text-xs uppercase tracking-[0.25em] text-gold">{r.tagline}</p>
                <h2 className="mt-2 font-display text-4xl">{r.name}</h2>
                <p className="mt-4 text-muted-foreground">{r.description}</p>
                <div className="mt-6 grid grid-cols-3 gap-4 border-y border-gold/15 py-4 text-sm">
                  <Stat icon={<Maximize size={14} />} label={r.size} />
                  <Stat icon={<BedDouble size={14} />} label={r.beds} />
                  <Stat icon={<Users size={14} />} label={`${r.guests} guests`} />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {r.amenities.slice(0, 5).map((a) => (
                    <span key={a} className="rounded-full border border-gold/25 px-3 py-1 text-xs text-muted-foreground">{a}</span>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">From</div>
                    <div className="font-display text-3xl text-gold">${r.price}<span className="text-sm text-muted-foreground"> / night</span></div>
                  </div>
                  <div className="flex gap-3">
                    <Link to="/rooms/$roomId" params={{ roomId: r.id }} className="rounded-full border border-gold/40 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-foreground hover:bg-gold/10">
                      Details
                    </Link>
                    <Link to="/book/$roomId" params={{ roomId: r.id }} className="rounded-full bg-gradient-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-gold">
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function Stat({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <span className="text-gold">{icon}</span> {label}
    </div>
  );
}
