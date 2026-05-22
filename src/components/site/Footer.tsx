import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-gold/20 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-gold text-ink font-display text-xl font-bold">
              A
            </span>
            <span className="font-display text-2xl tracking-widest">AURIA<span className="text-gold">.</span></span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            A collection of curated luxury hotels and private residences across the world's most coveted destinations.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-gold transition hover:bg-gold hover:text-ink"
                aria-label="social"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-gold">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li><Link to="/rooms" className="hover:text-gold">Rooms & Suites</Link></li>
            <li><Link to="/destinations" className="hover:text-gold">Destinations</Link></li>
            <li><Link to="/gallery" className="hover:text-gold">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            <li><Link to="/admin" className="hover:text-gold">Admin Panel</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-gold">Contact</h4>
          <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 text-gold" /> 12 Marine Boulevard, Dubai Marina</li>
            <li className="flex gap-3"><Phone size={16} className="mt-0.5 text-gold" /> +971 4 555 0199</li>
            <li className="flex gap-3"><Mail size={16} className="mt-0.5 text-gold" /> stay@auria-hotels.com</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-gold">Newsletter</h4>
          <p className="mt-5 text-sm text-muted-foreground">
            Be the first to receive private rates and seasonal collections.
          </p>
          <form className="mt-5 flex glass rounded-full p-1.5" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-muted-foreground"
            />
            <button className="rounded-full bg-gradient-gold px-5 py-2 text-xs font-semibold uppercase tracking-widest text-ink">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gold/10 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Auria Hotels & Resorts. Crafted with golden precision.
      </div>

      <a
        href="https://wa.me/971455501990"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[oklch(0.7_0.18_150)] text-white shadow-luxe transition hover:scale-110"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
          <path d="M19.05 4.91A10 10 0 0 0 4.1 18.13L3 22l3.96-1.04a10 10 0 0 0 4.95 1.27h.01A10 10 0 0 0 22 12.07a9.94 9.94 0 0 0-2.95-7.16Zm-7.13 15.36h-.01a8.3 8.3 0 0 1-4.22-1.16l-.3-.18-2.35.62.63-2.3-.2-.31a8.32 8.32 0 1 1 6.45 3.33Zm4.55-6.23c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.56.13-.17.25-.65.81-.8.98-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.37-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.13-.56-1.36-.77-1.86-.2-.49-.41-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.02 0 1.19.87 2.34.99 2.5.13.17 1.72 2.62 4.17 3.68.58.25 1.03.4 1.39.51.58.18 1.12.16 1.54.1.47-.07 1.47-.6 1.67-1.18.2-.59.2-1.09.14-1.18-.06-.1-.23-.16-.48-.29Z"/>
        </svg>
      </a>
    </footer>
  );
}
