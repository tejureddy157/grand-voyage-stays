import { createFileRoute } from "@tanstack/react-router";
import lobby from "@/assets/gallery-lobby.jpg";
import bath from "@/assets/gallery-bath.jpg";
import breakfast from "@/assets/gallery-breakfast.jpg";
import gym from "@/assets/gallery-gym.jpg";
import spa from "@/assets/amenity-spa.jpg";
import pool from "@/assets/amenity-pool.jpg";
import restaurant from "@/assets/amenity-restaurant.jpg";
import bar from "@/assets/amenity-bar.jpg";
import suite from "@/assets/room-suite.jpg";
import villa from "@/assets/room-villa.jpg";
import deluxe from "@/assets/room-deluxe.jpg";
import executive from "@/assets/room-executive.jpg";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({
    meta: [
      { title: "Gallery — Auria Hotels" },
      { name: "description", content: "A visual portrait of Auria — interiors, suites, pools and signature dining." },
      { property: "og:title", content: "Gallery — Auria Hotels" },
    ],
  }),
});

const tiles = [
  { src: lobby, alt: "Grand lobby" },
  { src: pool, alt: "Infinity pool" },
  { src: suite, alt: "Suite living room" },
  { src: spa, alt: "Spa candles" },
  { src: villa, alt: "Villa with plunge pool" },
  { src: restaurant, alt: "Fine dining" },
  { src: bath, alt: "Marble bathroom" },
  { src: bar, alt: "Sky bar" },
  { src: breakfast, alt: "Breakfast in bed" },
  { src: deluxe, alt: "Deluxe room" },
  { src: gym, alt: "Skyline gym" },
  { src: executive, alt: "Executive room" },
];

function GalleryPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-32 pb-20">
      <p className="text-xs uppercase tracking-[0.35em] text-gold">The Gallery</p>
      <h1 className="mt-3 font-display text-5xl md:text-7xl">A house of quiet luxury</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        A visual letter from our properties — interiors, ocean views and the rituals between.
      </p>

      <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
        {tiles.map((t, i) => (
          <div key={i} className="hover-zoom relative overflow-hidden rounded-2xl border border-gold/15">
            <img src={t.src} alt={t.alt} loading="lazy" className="w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-gold">{t.alt}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
