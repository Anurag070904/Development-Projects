import { Property, User } from "./types";

export const MOCK_USER_SEEKER: User = {
  id: "u1",
  name: "Anurag",
  email: "anurag@staynest.com",
  avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200",
  role: "seeker",
  verified: true
};

export const MOCK_OWNER: User = {
  id: "o1",
  name: "Rajesh Khanna",
  email: "rajesh@staynest.com",
  avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200",
  role: "owner",
  verified: true
};

export const MOCK_PROPERTIES: Property[] = [
  {
    id: "p1",
    title: "The Lumina Heights",
    description: "An ultra-modern luxury penthouse interior at dusk, featuring floor-to-ceiling windows overlooking a brightly lit metropolitan skyline.",
    price: 45000,
    location: "Greater Kailash, New Delhi",
    thumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600607687940-c52af096999a?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Apartment",
    rating: 4.9,
    amenities: ["wifi", "ac", "parking", "security"],
    ownerId: "o1",
    featured: true,
    coordinates: { lat: 28.5482, lng: 77.2326 }
  },
  {
    id: "p2",
    title: "Neon Studio 402",
    description: "A chic and compact urban studio apartment designed with a dark, moody interior palette and vibrant neon accents.",
    price: 28000,
    location: "Saket, New Delhi",
    thumbnail: "https://images.unsplash.com/photo-1554995207-c18c20360a59?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1554995207-c18c20360a59?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1522444195033-f119cb497717?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Flat",
    rating: 4.8,
    amenities: ["wifi", "ac"],
    ownerId: "o2",
    coordinates: { lat: 28.5244, lng: 77.2105 }
  },
  {
    id: "p3",
    title: "North Star Residency",
    description: "Modern and clean shared dormitory room with minimalist furniture.",
    price: 8500,
    location: "Faculty of Arts, North Campus",
    thumbnail: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "PG",
    rating: 4.6,
    amenities: ["wifi", "meals", "laundry"],
    ownerId: "o3",
    coordinates: { lat: 28.6913, lng: 77.2100 }
  },
  {
    id: "p4",
    title: "Skyline Luxury PG",
    description: "Premium shared living space with dark textures and electric blue LED accents.",
    price: 18500,
    location: "Hauz Khas, Delhi",
    thumbnail: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "PG",
    rating: 4.5,
    amenities: ["wifi", "ac", "security"],
    ownerId: "o1",
    coordinates: { lat: 28.5494, lng: 77.1919 }
  },
  {
    id: "p5",
    title: "The Brutalist Villa",
    description: "A raw concrete architectural masterpiece featuring minimalist interiors and a private plunge pool.",
    price: 125000,
    location: "Vasant Vihar, New Delhi",
    thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600607687940-c52af096999a?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Villa",
    rating: 4.95,
    amenities: ["pool", "parking", "security", "ac", "wifi"],
    ownerId: "o1",
    featured: true,
    coordinates: { lat: 28.5601, lng: 77.1610 }
  },
  {
    id: "p6",
    title: "Minimalist Zen Loft",
    description: "Serene living space with blonde wood accents, paper lanterns, and floor-to-ceiling glass walls.",
    price: 55000,
    location: "DLF Phase 5, Gurgaon",
    thumbnail: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Apartment",
    rating: 4.7,
    amenities: ["wifi", "gym", "ac"],
    ownerId: "o4",
    coordinates: { lat: 28.4595, lng: 77.0266 }
  },
  {
    id: "p7",
    title: "The Heritage Suite",
    description: "Authentic Mughal-inspired architecture with modern amenities, overlooking the historic Hauz Khas fort.",
    price: 72000,
    location: "Hauz Khas Village, Delhi",
    thumbnail: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Apartment",
    rating: 4.85,
    amenities: ["wifi", "view", "meals"],
    ownerId: "o1",
    coordinates: { lat: 28.5535, lng: 77.1944 }
  },
  {
    id: "p8",
    title: "Cyberpunk Co-living",
    description: "High-tech dormitory with gaming pods, neon lights, and VR stations in a prime corporate hub. Experience the future of urban stay.",
    price: 12000,
    location: "Sector 62, Noida",
    thumbnail: "https://images.unsplash.com/photo-1510333300229-1975b7429ed3?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1510333300229-1975b7429ed3?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1629079448225-2c9322b399a1?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "PG",
    rating: 4.4,
    amenities: ["wifi", "laundry", "ac", "gaming"],
    ownerId: "o5",
    coordinates: { lat: 28.6273, lng: 77.3725 }
  }
];

export const CATEGORIES = ['Flat', 'PG', 'Apartment', 'Villa', 'Resort', 'House'];
