import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import hero from "@/assets/hero-resort.jpg";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Auria Hotels" },
      { name: "description", content: "Reach Auria's concierge team — open 24/7, in 9 languages." },
    ],
  }),
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="relative h-[45vh] min-h-[340px] w-full overflow-hidden">
        <img src={hero} alt="" className="h-full w-full object-cover animate-ken-burns" />
        <div className="absolute inset-0 cinematic-overlay" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-14">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Concierge</p>
          <h1 className="mt-3 font-display text-5xl md:text-7xl">Speak with us.</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          {[
            { icon: MapPin, k: "Visit", v: "12 Marine Boulevard\nDubai Marina, UAE" },
            { icon: Phone, k: "Call", v: "+971 4 555 0199\n24 hours · 9 languages" },
            { icon: Mail, k: "Write", v: "stay@auria-hotels.com\nconcierge@auria-hotels.com" },
            { icon: Clock, k: "Reservations", v: "Open 24/7\nResponse within 30 minutes" },
          ].map((c) => (
            <div key={c.k} className="glass flex gap-5 rounded-2xl p-6">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-gold text-ink">
                <c.icon size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gold">{c.k}</p>
                <p className="mt-1 whitespace-pre-line text-foreground/85">{c.v}</p>
              </div>
            </div>
          ))}

          <div className="overflow-hidden rounded-2xl border border-gold/20">
            <iframe
              title="Map"
              src="https://www.google.com/maps?q=Dubai+Marina&output=embed"
              className="h-72 w-full grayscale-[20%] contrast-110"
              loading="lazy"
            />
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="rounded-2xl border border-gold/15 bg-card/60 p-8 md:p-10"
        >
          <h2 className="font-display text-3xl">Send a private note</h2>
          <p className="mt-2 text-muted-foreground">Our concierge will reply within the hour.</p>

          {sent ? (
            <div className="mt-8 rounded-xl border border-gold/30 bg-gold/10 p-6 text-center">
              <p className="font-display text-2xl text-gold">Thank you.</p>
              <p className="mt-2 text-sm text-muted-foreground">We have received your message.</p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="First name" />
                <Input label="Last name" />
                <Input label="Email" type="email" />
                <Input label="Phone" />
              </div>
              <Input label="Subject" />
              <div>
                <Lbl>Message</Lbl>
                <textarea rows={5} required className="auria-input2" />
              </div>
              <button type="submit" className="w-full rounded-full bg-gradient-gold py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-gold">
                Send message
              </button>
            </div>
          )}
        </form>
      </section>

      <style>{`
        .auria-input2{ width:100%; background: var(--input); border:1px solid var(--border); border-radius: 12px; padding: 12px 14px; color: var(--foreground); font-size: 0.9rem; outline:none; transition: border-color .2s; }
        .auria-input2:focus{ border-color: var(--gold); }
      `}</style>
    </>
  );
}

function Lbl({ children }: { children: React.ReactNode }) {
  return <div className="mb-1.5 text-[10px] uppercase tracking-[0.2em] text-gold/90">{children}</div>;
}
function Input({ label, type="text" }: { label: string; type?: string }) {
  return (
    <div>
      <Lbl>{label}</Lbl>
      <input type={type} required className="auria-input2" />
    </div>
  );
}
