import { Calendar, Users, BedDouble, Search } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export function BookingBar({ compact = false }: { compact?: boolean }) {
  const navigate = useNavigate();
  const today = new Date().toISOString().slice(0, 10);
  const tmrw = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tmrw);
  const [guests, setGuests] = useState(2);
  const [type, setType] = useState("any");

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/rooms", search: { checkIn, checkOut, guests, type } as never });
  };

  return (
    <form
      onSubmit={search}
      className={`glass rounded-2xl p-3 md:p-4 shadow-luxe ${compact ? "" : "md:rounded-full"}`}
    >
      <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_1fr_1fr_1fr_auto] md:items-stretch md:gap-1">
        <Field icon={<Calendar size={16} />} label="Check-in">
          <input type="date" value={checkIn} min={today} onChange={(e) => setCheckIn(e.target.value)} className="input-base" />
        </Field>
        <Divider />
        <Field icon={<Calendar size={16} />} label="Check-out">
          <input type="date" value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)} className="input-base" />
        </Field>
        <Divider />
        <Field icon={<Users size={16} />} label="Guests">
          <select value={guests} onChange={(e) => setGuests(+e.target.value)} className="input-base">
            {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n>1?"Guests":"Guest"}</option>)}
          </select>
        </Field>
        <Divider />
        <Field icon={<BedDouble size={16} />} label="Room">
          <select value={type} onChange={(e) => setType(e.target.value)} className="input-base">
            <option value="any">Any</option>
            <option value="deluxe">Deluxe</option>
            <option value="executive">Executive</option>
            <option value="suite">Suite</option>
            <option value="villa">Villa</option>
          </select>
        </Field>
        <button
          type="submit"
          className="mt-1 md:mt-0 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-gold transition hover:scale-[1.03]"
        >
          <Search size={16} /> Check Availability
        </button>
      </div>
      <style>{`
        .input-base { width: 100%; background: transparent; border: none; outline: none; color: var(--foreground); font-size: 0.875rem; padding: 0; }
        .input-base::-webkit-calendar-picker-indicator { filter: invert(0.8) sepia(1) saturate(5) hue-rotate(5deg); }
        select.input-base option { background: var(--card); color: var(--foreground); }
      `}</style>
    </form>
  );
}

function Field({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1 rounded-xl px-4 py-2.5 hover:bg-white/5 transition">
      <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold/90">
        {icon} {label}
      </span>
      {children}
    </label>
  );
}
function Divider() {
  return <span className="hidden md:block self-center h-8 w-px bg-gold/20" />;
}
