export interface BookingItem {
  id: string;
  name: string;
  title: string;
  rating?: string;
  date: string;
  time?: string;
  price: string;
  service?: string;
  image: string;
  status: "upcoming" | "completed" | "cancelled";
  showActions?: boolean;
}
