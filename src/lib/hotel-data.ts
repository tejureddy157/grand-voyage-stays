import deluxe from "@/assets/room-deluxe.jpg";
import executive from "@/assets/room-executive.jpg";
import suite from "@/assets/room-suite.jpg";
import villa from "@/assets/room-villa.jpg";

export type Room = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  size: string;
  beds: string;
  guests: number;
  image: string;
  amenities: string[];
};

export const rooms: Room[] = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    tagline: "City skyline · King bed",
    description:
      "An intimate sanctuary with floor-to-ceiling windows framing the skyline, plush king bed, and a marble en-suite finished in champagne gold.",
    price: 320,
    rating: 4.8,
    reviews: 1248,
    size: "48 m²",
    beds: "1 King",
    guests: 2,
    image: deluxe,
    amenities: ["King bed", "City view", "Marble bath", "Nespresso", "Smart TV", "Mini bar"],
  },
  {
    id: "executive",
    name: "Executive Room",
    tagline: "Ocean view · Lounge access",
    description:
      "Refined living with a chesterfield lounge, oceanfront panorama, and complimentary access to our 38th-floor Executive Club.",
    price: 480,
    rating: 4.9,
    reviews: 982,
    size: "62 m²",
    beds: "1 King",
    guests: 2,
    image: executive,
    amenities: ["Lounge access", "Ocean view", "Workspace", "Pillow menu", "Butler", "Mini bar"],
  },
  {
    id: "suite",
    name: "Presidential Suite",
    tagline: "Chandelier · Skyline",
    description:
      "A two-room suite with a crystal chandelier, formal dining for six, and a private terrace overlooking the city's brightest constellations.",
    price: 950,
    rating: 5.0,
    reviews: 412,
    size: "120 m²",
    beds: "1 King + Sofa",
    guests: 4,
    image: suite,
    amenities: ["Private terrace", "Dining for 6", "Chauffeur", "Pillow menu", "Butler", "Jacuzzi"],
  },
  {
    id: "villa",
    name: "Oceanfront Villa",
    tagline: "Private pool · Sunset",
    description:
      "A standalone villa cradled by tropical gardens with a private infinity plunge pool, outdoor rain shower, and uninterrupted sunset.",
    price: 1450,
    rating: 4.9,
    reviews: 326,
    size: "210 m²",
    beds: "2 King",
    guests: 6,
    image: villa,
    amenities: ["Plunge pool", "Garden", "Outdoor shower", "Private chef", "Butler", "Beach access"],
  },
];

export const getRoom = (id: string) => rooms.find((r) => r.id === id);
