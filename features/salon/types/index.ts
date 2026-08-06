export interface SalonService {
  id: string;
  name: string;
  rating: string;
  reviews: string;
  duration: string;
  price: string;
  image: string;
}

export interface SalonDetail {
  id: string;
  name: string;
  address: string;
  rating: string;
  reviews: string;
  hours: string;
  priceRange: string;
  images: string[];
  services: SalonService[];
}
