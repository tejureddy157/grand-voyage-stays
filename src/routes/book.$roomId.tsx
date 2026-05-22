import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { getRoom } from "@/lib/hotel-data";
import { nights, saveBooking } from "@/lib/booking-store";
import { useMemo, useState } from "react";
import { CreditCard, Lock, Check, Calendar, Users } from "lucide-react";

export const Route = createFileRoute("/book/$roomId")({
  component: BookPage,
  loader: ({ params }) => {
    const room = getRoom(params.roomId);
    if (!room) throw notFound();
    return { room };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `Reserve ${loaderData?.room.name} — Auria` }],
  }),
});

function BookPage() {
  const { room } = Route.useLoaderData();
  const navigate = useNavigate();
  const today = new Date().toISOString().slice(0, 10);
  const tmrw = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tmrw);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [card, setCard] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");

  const n = useMemo(() => Math.max(1, nights(checkIn, checkOut)), [checkIn, checkOut]);
  const subtotal = room.price * n;
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + taxes;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = "AUR-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    saveBooking({
      id, roomId: room.id, roomName: room.name, guestName: name, email, phone,
      checkIn, checkOut, guests, nights: n, total, createdAt: new Date().toISOString(),
      status: "Confirmed",
    });
    navigate({ to: "/book/success/$bookingId", params: { bookingId: id } });
  };

  return (
    <section className="mx-auto max-w-7xl px-6 pt-32 pb-24">
      <Link to="/rooms/$roomId" params={{ roomId: room.id }} className="text-xs uppercase tracking-[0.25em] text-gold">
        ← Back to {room.name}
      </Link>
      <h1 className="mt-4 font-display text-5xl md:text-6xl">Reserve your stay</h1>
      <p className="mt-2 text-muted-foreground">Secure your residence at {room.name}.</p>

      <form onSubmit={submit} className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-8">
          <Card title="Your stay">
            <div className="grid gap-4 md:grid-cols-3">
              <FieldDate label="Check-in" icon={<Calendar size={14} />} value={checkIn} min={today} onChange={setCheckIn} />
              <FieldDate label="Check-out" icon={<Calendar size={14} />} value={checkOut} min={checkIn} onChange={setCheckOut} />
              <div>
                <Lbl icon={<Users size={14} />}>Guests</Lbl>
                <select value={guests} onChange={(e)=>setGuests(+e.target.value)} className="auria-input">
                  {[1,2,3,4,5,6].map(n=> <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>
          </Card>

          <Card title="Guest details">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full name" value={name} onChange={setName} required />
              <Field label="Email" type="email" value={email} onChange={setEmail} required />
              <Field label="Phone" value={phone} onChange={setPhone} required />
              <Field label="Special requests (optional)" value="" onChange={()=>{}} />
            </div>
          </Card>

          <Card title="Payment">
            <div className="mb-4 flex items-center gap-2 rounded-full glass-light px-4 py-2 text-xs text-muted-foreground w-fit">
              <Lock size={12} className="text-gold" /> 256-bit encrypted · this is a demo, no real charge
            </div>
            <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
              <div className="md:col-span-3">
                <Field label="Cardholder name" value={name} onChange={setName} />
              </div>
              <div>
                <Lbl icon={<CreditCard size={14} />}>Card number</Lbl>
                <input
                  required
                  value={card}
                  onChange={(e)=>setCard(e.target.value)}
                  placeholder="4242 4242 4242 4242"
                  className="auria-input"
                />
              </div>
              <div>
                <Lbl>Expiry</Lbl>
                <input required value={exp} onChange={(e)=>setExp(e.target.value)} placeholder="MM/YY" className="auria-input" />
              </div>
              <div>
                <Lbl>CVC</Lbl>
                <input required value={cvc} onChange={(e)=>setCvc(e.target.value)} placeholder="123" className="auria-input" />
              </div>
            </div>
          </Card>
        </div>

        <aside className="lg:sticky lg:top-28 h-fit">
          <div className="overflow-hidden rounded-2xl border border-gold/20 bg-card">
            <div className="hover-zoom relative aspect-[16/10]">
              <img src={room.image} alt={room.name} className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.25em] text-gold">{room.tagline}</p>
              <h2 className="mt-1 font-display text-2xl">{room.name}</h2>
              <div className="my-5 gold-divider" />
              <Row label={`$${room.price} × ${n} night${n>1?"s":""}`} value={`$${subtotal}`} />
              <Row label="Taxes & fees" value={`$${taxes}`} />
              <Row label="Service" value="Included" />
              <div className="my-5 gold-divider" />
              <Row big label="Total" value={`$${total}`} />
              <button type="submit" className="mt-6 w-full rounded-full bg-gradient-gold py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-gold transition hover:scale-[1.02]">
                Confirm & Pay
              </button>
              <div className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-2"><Check size={12} className="text-gold" /> Free cancellation until 48h prior</div>
                <div className="flex items-center gap-2"><Check size={12} className="text-gold" /> Best rate guaranteed</div>
              </div>
            </div>
          </div>
        </aside>
      </form>

      <style>{`
        .auria-input{ width:100%; background: var(--input); border:1px solid var(--border); border-radius: 12px; padding: 12px 14px; color: var(--foreground); font-size: 0.9rem; outline: none; transition: border-color .2s; }
        .auria-input:focus{ border-color: var(--gold); }
        .auria-input::-webkit-calendar-picker-indicator{ filter: invert(0.8) sepia(1) saturate(5) hue-rotate(5deg); }
        .auria-input option{ background: var(--card); }
      `}</style>
    </section>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gold/15 bg-card/60 p-6 md:p-8">
      <h3 className="font-display text-2xl">{title}</h3>
      <div className="mt-5">{children}</div>
    </div>
  );
}
function Lbl({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return <div className="mb-1.5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold/90">{icon}{children}</div>;
}
function Field({ label, value, onChange, type="text", required }: { label:string; value:string; onChange:(v:string)=>void; type?:string; required?:boolean }) {
  return (
    <div>
      <Lbl>{label}</Lbl>
      <input required={required} type={type} value={value} onChange={(e)=>onChange(e.target.value)} className="auria-input" />
    </div>
  );
}
function FieldDate({ label, icon, value, min, onChange }: { label:string; icon:React.ReactNode; value:string; min?:string; onChange:(v:string)=>void }) {
  return (
    <div>
      <Lbl icon={icon}>{label}</Lbl>
      <input type="date" value={value} min={min} onChange={(e)=>onChange(e.target.value)} className="auria-input" />
    </div>
  );
}
function Row({ label, value, big }: { label:string; value:string; big?:boolean }) {
  return (
    <div className={`flex items-center justify-between py-1 ${big ? "font-display text-2xl text-gold" : "text-sm text-muted-foreground"}`}>
      <span>{label}</span>
      <span className={big ? "" : "text-foreground"}>{value}</span>
    </div>
  );
}
