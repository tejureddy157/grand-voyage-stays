// Tiny client-side booking store (localStorage) for demo / admin panel.
export type Booking = {
  id: string;
  roomId: string;
  roomName: string;
  guestName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  total: number;
  createdAt: string;
  status: "Confirmed" | "Pending" | "Cancelled";
};

const KEY = "auria_bookings_v1";

export const loadBookings = (): Booking[] => {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
};

export const saveBooking = (b: Booking) => {
  const all = loadBookings();
  all.unshift(b);
  localStorage.setItem(KEY, JSON.stringify(all));
};

export const updateStatus = (id: string, status: Booking["status"]) => {
  const all = loadBookings().map((b) => (b.id === id ? { ...b, status } : b));
  localStorage.setItem(KEY, JSON.stringify(all));
};

export const removeBooking = (id: string) => {
  const all = loadBookings().filter((b) => b.id !== id);
  localStorage.setItem(KEY, JSON.stringify(all));
};

export const nights = (a: string, b: string) => {
  if (!a || !b) return 0;
  const ms = new Date(b).getTime() - new Date(a).getTime();
  return Math.max(0, Math.round(ms / 86400000));
};
