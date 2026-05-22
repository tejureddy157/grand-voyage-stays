import { createFileRoute, Link } from "@tanstack/react-router";
import dubai from "@/assets/dest-dubai.jpg";
import maldives from "@/assets/dest-maldives.jpg";
import udaipur from "@/assets/dest-udaipur.jpg";
import santorini from "@/assets/dest-santorini.jpg";
import { MapPin, Star } from "lucide-react";

export const Route = createFileRoute("/destinations")({
  component: DestinationsPage,
  head: () => ({
    meta: [
      { title: "Destinations — Auria Hotels" },
      { name: "description", content: "Auria properties across Dubai, Maldives, Udaipur and Santorini." },
    ],
  }),
});

const dests = [
  { name: "Dubai Marina", country: "United Arab Emirates", img: dubai, blurb: "Glittering towers, golden dunes and harbour-side dining at the heart of the city." },
  { name: "Maldives", country: "Indian Ocean", img: maldives, blurb: "Overwater villas suspended over a private turquoise lagoon, far from anywhere." },
  { name: "Udaipur", country: "India", img: udaipur, blurb: "A floating palace on a mirror lake — heritage, hand-poured rituals, royal silence." },
  { name: "Santorini", country: "Greece", img: santorini, blurb: "Caldera sunsets, cliffside suites and the slow Aegean blue you remember from dreams." },
];

function DestinationsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-32 pb-20">
      <p className="text-xs uppercase tracking-[0.35em] text-gold">Destinations</p>
      <h1 className="mt-3 font-display text-5xl md:text-7xl">Cities & shores worth crossing oceans for.</h1>

      <div className="mt-14 space-y-12">
        {dests.map((d, i) => (
          <article key={d.name} className={`grid gap-8 md:grid-cols-2 md:items-center ${i%2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div className="hover-zoom relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/15">
              <img src={d.img} alt={d.name} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
                <MapPin size={12} /> {d.country}
              </p>
              <h2 className="mt-2 font-display text-4xl md:text-5xl">{d.name}</h2>
              <p className="mt-4 text-muted-foreground">{d.blurb}</p>
              <div className="mt-5 flex items-center gap-5 text-sm">
                <span className="flex items-center gap-1.5"><Star size={14} className="fill-gold text-gold" /> 4.9 guest rating</span>
                <span className="text-muted-foreground">3 Auria properties</span>
              </div>
              <Link to="/rooms" className="mt-6 inline-block rounded-full bg-gradient-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-gold">
                View stays
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
