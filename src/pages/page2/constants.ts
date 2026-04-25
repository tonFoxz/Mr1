import { Hotel } from "./types";

export const HOTELS: Hotel[] = [
  {
    id: "1",
    name: "Mandala Sky Luxury Villas",
    rating: 5,
    location: "Uluwatu, Bali • Cliff-top view",
    description: "",
    amenities: ["Free Wi-Fi", "Pool", "Breakfast"],
    originalPrice: 1200,
    discountedPrice: 480,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800",
    isFlashDeal: true,
    flashDiscount: "60% OFF",
    label: "Top Choice"
  },
  {
    id: "2",
    name: "Emerald Jungle Retreat",
    rating: 4,
    location: "Ubud, Bali • Private Sanctuary",
    description: "",
    amenities: ["Pool", "Spa", "Private Terrace"],
    originalPrice: 450,
    discountedPrice: 247,
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800",
    isFlashDeal: true,
    flashDiscount: "45% OFF"
  },
  {
    id: "3",
    name: "Seminyak Shores Club",
    rating: 5,
    location: "Seminyak, Bali • Beachfront Bliss",
    description: "",
    amenities: ["Beach Access", "Pool", "Bar"],
    originalPrice: 680,
    discountedPrice: 442,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800",
    isFlashDeal: true,
    flashDiscount: "35% OFF"
  },
  {
    id: "4",
    name: "The Azure Serenity Resort",
    rating: 5,
    location: "Ubud, Bali • 2.5 km from center",
    description: "Only 2 rooms left at this price!",
    amenities: ["Free Wi-Fi", "Pool", "Breakfast"],
    originalPrice: 620,
    discountedPrice: 372,
    image: "https://images.unsplash.com/photo-1551632786-de41ec16ec73?auto=format&fit=crop&q=80&w=800",
    isFlashDeal: true,
    flashDiscount: "40% OFF"
  }
];
