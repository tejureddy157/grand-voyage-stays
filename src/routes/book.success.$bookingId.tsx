import { createFileRoute, Link } from "@tanstack/react-router";
import { loadBookings } from "@/lib/booking-store";
import { useEffect, useState } from "react";
import { CheckCircle2, Calendar, Users, Mail, Sparkles } from "lucide-react";
import hero from "@/assets/hero-resort.jpg";
import type { Booking } from "@/lib/booking-store";

export const Route = createFileRoute("/book/success/$bookingId")({
  component: SuccessPage,
  head: () => ({ meta: [{ title: "Booking Confirmed — Auria" }] }),
});

function SuccessPage() {
  const { bookingId } = Route.useParams();
  const [b, setB] = useState<Booking | undefined>();
  useEffect(() => {
    setB(loadBookings().find((x) => x.id === bookingId));
  }, [bookingId]);

  return (
    <section className="relative min-h-screen pt-28">
      <div className="absolute inset-0 -z-10">
        <img src={hero} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/85" />
      </div>

      <div className="mx-auto max-w-3xl px-6 py-16 text-center animate-fade-up">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-gold shadow-gold">
          <CheckCircle2 size={40} className="text-ink" />
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.35em] text-gold">Reservation confirmed</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">Welcome home, {b?.guestName?.split(" ")[0] || "guest"}.</h1>
        <p className="mt-4 text-muted-foreground">
          A confirmation has been sent to {b?.email || "your inbox"}. Your butler will reach out 48 hours before arrival.
        </p>

        {b && (
          <div className="mx-auto mt-10 max-w-xl glass rounded-2xl p-8 text-left shadow-luxe">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.25em] text-gold">Booking ID</span>
              <span className="font-mono text-sm">{b.id}</span>
            </div>
            <div className="my-5 gold-divider" />
            <h2 className="font-display text-2xl">{b.roomName}</h2>
            <div className="mt-5 grid grid-cols-2 gap-5 text-sm">
              <Info icon={<Calendar size={14} />} k="Check-in" v={b.checkIn} />
              <Info icon={<Calendar size={14} />} k="Check-out" v={b.checkOut} />
              <Info icon={<Users size={14} />} k="Guests" v={`${b.guests}`} />
              <Info icon={<Sparkles size={14} />} k="Nights" v={`${b.nights}`} />
            </div>
            <div className="my-5 gold-divider" />
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Total paid</span>
              <span className="font-display text-3xl text-gradient-gold">${b.total}</span>
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-full border border-gold/40 px-6 py-3 text-xs uppercase tracking-[0.2em]">
            Return home
          </Link>
          <a href="mailto:concierge@auria-hotels.com" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
            <Mail size={14} /> Contact concierge
          </a>
        </div>
      </div>
    </section>
  );
}

function Info({ icon, k, v }: { icon: React.ReactNode; k: string; v: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold/90">{icon}{k}</div>
      <div className="mt-1">{v}</div>
    </div>
  );
}
