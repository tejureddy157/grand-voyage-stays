import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { loadBookings, removeBooking, updateStatus, type Booking } from "@/lib/booking-store";
import { rooms } from "@/lib/hotel-data";
import { LayoutDashboard, BookOpen, BedDouble, Users, Search, Trash2, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
  head: () => ({ meta: [{ title: "Admin — Auria" }] }),
});

function AdminPage() {
  const [tab, setTab] = useState<"overview" | "bookings" | "rooms">("overview");
  const [list, setList] = useState<Booking[]>([]);
  const [query, setQuery] = useState("");

  const refresh = () => setList(loadBookings());
  useEffect(refresh, []);

  const filtered = list.filter((b) =>
    [b.id, b.guestName, b.email, b.roomName].some((s) => s?.toLowerCase().includes(query.toLowerCase()))
  );

  const revenue = list.filter(b=>b.status==="Confirmed").reduce((s,b)=>s+b.total,0);
  const guests = list.reduce((s,b)=>s+b.guests,0);

  return (
    <div className="grid min-h-screen lg:grid-cols-[260px_1fr] bg-ink">
      <aside className="border-r border-gold/15 bg-card/60 p-6 lg:sticky lg:top-0 lg:h-screen">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-gold text-ink font-display font-bold">A</span>
          <span className="font-display text-xl tracking-widest">AURIA<span className="text-gold">.</span></span>
        </Link>
        <p className="mt-1 text-xs uppercase tracking-[0.25em] text-gold">Admin</p>

        <nav className="mt-8 space-y-1">
          {[
            ["overview", "Overview", LayoutDashboard],
            ["bookings", "Bookings", BookOpen],
            ["rooms", "Rooms", BedDouble],
          ].map(([k, label, Icon]) => (
            <button
              key={k as string}
              onClick={() => setTab(k as typeof tab)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm uppercase tracking-widest transition ${
                tab === k ? "bg-gradient-gold text-ink font-semibold" : "text-muted-foreground hover:text-gold"
              }`}
            >
              {/* @ts-expect-error icon */}
              <Icon size={16} /> {label as string}
            </button>
          ))}
        </nav>

        <Link to="/" className="mt-10 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-gold">
          ← Back to site
        </Link>
      </aside>

      <main className="p-6 md:p-10">
        {tab === "overview" && (
          <>
            <Header title="Dashboard" sub="A live look at your collection." />
            <div className="grid gap-5 md:grid-cols-4">
              <Kpi label="Total bookings" value={String(list.length)} />
              <Kpi label="Revenue (confirmed)" value={`$${revenue.toLocaleString()}`} />
              <Kpi label="Total guests" value={String(guests)} />
              <Kpi label="Properties" value={String(rooms.length)} />
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
              <div className="rounded-2xl border border-gold/15 bg-card/60 p-6">
                <h3 className="font-display text-2xl">Recent bookings</h3>
                <div className="mt-4 divide-y divide-gold/10">
                  {list.slice(0, 6).map((b) => (
                    <div key={b.id} className="flex items-center justify-between py-3 text-sm">
                      <div>
                        <div className="font-medium">{b.guestName || "Guest"}</div>
                        <div className="text-xs text-muted-foreground">{b.roomName} · {b.checkIn} → {b.checkOut}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-gold font-display text-lg">${b.total}</div>
                        <span className={`text-[10px] uppercase tracking-widest ${b.status==="Confirmed"?"text-gold":"text-muted-foreground"}`}>{b.status}</span>
                      </div>
                    </div>
                  ))}
                  {list.length === 0 && (
                    <p className="py-8 text-center text-sm text-muted-foreground">No bookings yet — create one from the site.</p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-gold/15 bg-card/60 p-6">
                <h3 className="font-display text-2xl">Occupancy</h3>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">This month</p>
                <div className="mt-5 space-y-4">
                  {rooms.map((r) => {
                    const pct = Math.min(95, 35 + r.reviews % 60);
                    return (
                      <div key={r.id}>
                        <div className="flex items-center justify-between text-sm"><span>{r.name}</span><span className="text-gold">{pct}%</span></div>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-input">
                          <div className="h-full bg-gradient-gold" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {tab === "bookings" && (
          <>
            <Header title="Bookings" sub="Manage every reservation in one place." />
            <div className="mb-5 flex items-center gap-3">
              <div className="flex flex-1 items-center gap-2 rounded-full border border-gold/20 bg-card px-4 py-2.5">
                <Search size={14} className="text-gold" />
                <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search by guest, room or booking ID"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
              </div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">{filtered.length} results</span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gold/15 bg-card/60">
              <table className="w-full text-sm">
                <thead className="bg-card text-left text-xs uppercase tracking-widest text-gold">
                  <tr>
                    {["ID","Guest","Room","Dates","Total","Status",""].map(h => <th key={h} className="px-5 py-4 font-normal">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b) => (
                    <tr key={b.id} className="border-t border-gold/10 hover:bg-white/[0.02]">
                      <td className="px-5 py-4 font-mono text-xs">{b.id}</td>
                      <td className="px-5 py-4">
                        <div>{b.guestName || "—"}</div>
                        <div className="text-xs text-muted-foreground">{b.email}</div>
                      </td>
                      <td className="px-5 py-4">{b.roomName}</td>
                      <td className="px-5 py-4 text-xs text-muted-foreground">{b.checkIn} → {b.checkOut}<br /><span className="text-foreground">{b.nights} nights · {b.guests} guests</span></td>
                      <td className="px-5 py-4 font-display text-gold">${b.total}</td>
                      <td className="px-5 py-4">
                        <select
                          value={b.status}
                          onChange={(e)=>{ updateStatus(b.id, e.target.value as Booking["status"]); refresh(); }}
                          className="rounded-full border border-gold/30 bg-transparent px-3 py-1 text-xs"
                        >
                          <option>Confirmed</option>
                          <option>Pending</option>
                          <option>Cancelled</option>
                        </select>
                      </td>
                      <td className="px-5 py-4">
                        <button onClick={()=>{ removeBooking(b.id); refresh(); }} className="text-muted-foreground hover:text-destructive">
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan={7} className="px-5 py-12 text-center text-muted-foreground">No bookings match.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === "rooms" && (
          <>
            <Header title="Rooms" sub="Inventory across the Auria collection." />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {rooms.map((r) => (
                <div key={r.id} className="overflow-hidden rounded-2xl border border-gold/15 bg-card/60">
                  <div className="hover-zoom relative aspect-[16/10]">
                    <img src={r.image} alt={r.name} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-display text-2xl">{r.name}</h3>
                        <p className="text-xs uppercase tracking-widest text-gold">{r.tagline}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-display text-xl text-gold">${r.price}</div>
                        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">per night</div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Users size={12} className="text-gold" /> {r.guests}</span>
                      <span>{r.size}</span>
                      <span>{r.reviews} reviews</span>
                    </div>
                    <Link to="/rooms/$roomId" params={{ roomId: r.id }} className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-widest text-gold">
                      View on site <ArrowUpRight size={12} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function Header({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-8">
      <h1 className="font-display text-4xl">{title}</h1>
      <p className="text-muted-foreground">{sub}</p>
    </div>
  );
}
function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-gold/15 bg-card/60 p-6">
      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-3xl text-gradient-gold">{value}</div>
    </div>
  );
}
