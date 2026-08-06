export interface ShopOwner {
  name: string;
  role: 'VENDOR' | 'FREELANCER' | 'ADMIN';
}

export interface ShopCategory {
  id: string;
  name: string;
}

export interface ShopService {
  id: string;
  name: string;
  originalPrice: string | number;
  discountPrice: string | number | null;
  duration: string;
  images: string[];
}

export interface ShopAvailability {
  id: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  isOpen: boolean;
}

export interface Professional {
  id: string;
  name: string;
  category: 'SALON' | 'FREELANCER';
  description: string | null;
  images: string[];
  location: string;
  latitude: number | null;
  longitude: number | null;
  rating: number;
  totalReviews: number;
  distance?: number | null;
  isHomeServiceAvailable: boolean;
  owner: ShopOwner;
  categories: ShopCategory[];
  services: ShopService[];
  availabilities: ShopAvailability[];
  phone: string | null;
  whatsapp: string | null;
  timezone: string;
  createdAt: string;
  updatedAt: string;
}
