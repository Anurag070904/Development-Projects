export type UserRole = 'seeker' | 'owner';

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  thumbnail: string;
  category: 'PG' | 'Flat' | 'Apartment' | 'Villa' | 'Resort' | 'House';
  rating: number;
  amenities: string[];
  ownerId: string;
  images?: string[];
  featured?: boolean;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface SavedSearch {
  id: string;
  name: string;
  query: string;
  filters: {
    category: string;
    maxPrice: number;
    minAmenities: number;
  };
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  image?: string;
  senderName: string;
  senderAvatar: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  verified: boolean;
}
