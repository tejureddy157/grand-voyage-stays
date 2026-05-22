import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getRoom, rooms } from "@/lib/hotel-data";
import { Star, Users, Maximize, BedDouble, Check, MapPin } from "lucide-react";

export const Route = createFileRoute("/rooms/$roomId")({
  component: RoomDetail,
  loader: ({ params }) => {
    const room = getRoom(params.roomId);
    if (!room) throw notFound();
    return { room };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.room.name ?? "Room"} — Auria Hotels` },
      { name: "description", content: loaderData?.room.description ?? "" },
      { property: "og:title", content: `${loaderData?.room.name} — Auria Hotels` },
      { property: "og:image", content: loaderData?.room.image },
    ],
  }),
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center text-center">
      <div>
        <h1 className="font-display text-4xl">Room not found</h1>
        <Link to="/rooms" className="mt-4 inline-block text-gold">← Back to rooms</Link>
      </div>
    </div>
  ),
});

function RoomDetail() {
  const { room } = Route.useLoaderData();
  const others = rooms.filter((r) => r.id !== room.id).slice(0, 3);

  return (
    <>
      <section className="relative h-[80vh] min-h-[520px] w-full overflow-hidden">
        <img src={room.image} alt={room.name} className="h-full w-full object-cover animate-ken-burns" />
        <div className="absolute inset-0 cinematic-overlay" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-14">
          <Link to="/rooms" className="text-xs uppercase tracking-[0.25em] text-gold">← All Rooms</Link>
          <p className="mt-6 text-xs uppercase tracking-[0.35em] text-gold">{room.tagline}</p>
          <h1 className="mt-3 font-display text-5xl md:text-7xl">{room.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-6 text-sm text-foreground/80">
            <span className="flex items-center gap-2"><Star size={14} className="fill-gold text-gold" /> {room.rating} ({room.reviews} reviews)</span>
            <span className="flex items-center gap-2"><MapPin size={14} className="text-gold" /> Dubai Marina, UAE</span>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="grid grid-cols-3 gap-3">
            {[room.image, ...rooms.filter(r=>r.id!==room.id).slice(0,2).map(r=>r.image)].map((src, i) => (
              <div key={i} className={`hover-zoom relative overflow-hidden rounded-2xl ${i===0 ? "col-span-3 aspect-[16/9]" : "aspect-square"}`}>
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h2 className="font-display text-3xl">The residence</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{room.description}</p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Every Auria residence is finished with bespoke joinery, hand-loomed textiles and curated artwork from regional artists. Your stay includes 24-hour butler service, daily turndown with our signature gold-leaf chocolates, and complimentary access to the Aurum Spa.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 rounded-2xl border border-gold/15 bg-card p-6">
            <Stat big icon={<Maximize size={18} />} k={room.size} v="Living area" />
            <Stat big icon={<BedDouble size={18} />} k={room.beds} v="Sleeping" />
            <Stat big icon={<Users size={18} />} k={`${room.guests}`} v="Guests" />
          </div>

          <div className="mt-10">
            <h2 className="font-display text-3xl">In your residence</h2>
            <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
              {room.amenities.map((a: string) => (
                <li key={a} className="flex items-center gap-3 rounded-xl glass px-4 py-3 text-sm">
                  <Check size={16} className="text-gold" /> {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 h-fit">
          <div className="glass rounded-2xl p-6 shadow-luxe">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">From</div>
                <div className="font-display text-4xl text-gradient-gold">${room.price}</div>
                <div className="text-xs text-muted-foreground">per night, incl. taxes</div>
              </div>
              <div className="flex items-center gap-1 rounded-full glass-light px-3 py-1 text-xs">
                <Star size={12} className="fill-gold text-gold" /> {room.rating}
              </div>
            </div>
            <Link
              to="/book/$roomId"
              params={{ roomId: room.id }}
              className="mt-6 block rounded-full bg-gradient-gold py-3.5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-gold"
            >
              Reserve this residence
            </Link>
            <div className="mt-5 space-y-2 border-t border-gold/15 pt-5 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Check size={14} className="text-gold" /> Free cancellation up to 48h</div>
              <div className="flex items-center gap-2"><Check size={14} className="text-gold" /> Best rate guaranteed</div>
              <div className="flex items-center gap-2"><Check size={14} className="text-gold" /> Pay at hotel option</div>
            </div>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <h2 className="font-display text-3xl">You may also love</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {others.map((r) => (
            <Link key={r.id} to="/rooms/$roomId" params={{ roomId: r.id }} className="hover-zoom group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-gold/15">
              <img src={r.image} alt={r.name} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-2xl">{r.name}</h3>
                <p className="text-sm text-gold">from ${r.price}/night</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function Stat({ icon, k, v, big }: { icon: React.ReactNode; k: string; v: string; big?: boolean }) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-gold">{icon}</div>
      <div className={`font-display ${big ? "text-xl" : "text-base"}`}>{k}</div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{v}</div>
    </div>
  );
}
