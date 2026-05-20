export interface MenuItem {
  id: string;
  name: string;
  category: 'coffee' | 'beverages' | 'breakfast' | 'mains' | 'desserts' | 'bites';
  description: string;
  price: number;
  isVeg: boolean;
  isChefSpecial?: boolean;
  spicyLevel?: number; // 0 to 3
  image: string;
  allergens?: string[];
  calories?: number;
}

export interface Testimonial {
  id: string;
  rating: number; // strictly rating-based as requested
  text: string;
  author: string;
  authorSubtitle: string; // e.g., "Local Guide", "Akota Resident"
  date: string;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  tableArea: 'indoor' | 'outdoor-terrace' | 'window-side';
  specialRequests?: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  category: 'ambience' | 'dishes' | 'barista';
}
