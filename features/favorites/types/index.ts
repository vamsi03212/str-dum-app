export interface FavoriteItem {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  distance: string;
  openNow: boolean;
  nextSlot: string;
  image: string;
  tags: string[];
  priceRange: string;
  rawShop?: any;
}
