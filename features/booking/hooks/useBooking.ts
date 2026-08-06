import { useState } from "react";
import { BookingItem } from "../types";

const INITIAL_BOOKINGS: BookingItem[] = [
  {
    id: "1",
    name: "Sandy Müller",
    title: "Hairstylist · Zurich",
    rating: "4.9",
    date: "23 Apr 2026",
    time: "10:00 - 11:30",
    price: "49",
    service: "Women's Haircut",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80",
    status: "upcoming",
    showActions: true
  },
  {
    id: "2",
    name: "Lumière Studio",
    title: "Premium Salon · Zurich",
    rating: "4.8",
    date: "27 Apr 2026",
    time: "15:00 - 15:45",
    price: "59",
    service: "Gel Manicure",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80",
    status: "upcoming"
  },
  {
    id: "3",
    name: "Velvet & Co.",
    title: "Beauty Spa · Zurich",
    rating: "4.7",
    date: "06 May 2026",
    time: "10:00 - 10:30",
    price: "35",
    service: "Eyebrow Threading",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
    status: "upcoming"
  },
  {
    id: "4",
    name: "Luna Hair Studio",
    title: "Hair & Care · Zurich",
    rating: "4.9",
    date: "15 Apr 2026",
    time: "12:00 - 12:45",
    price: "45",
    service: "Blow Dry",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80",
    status: "completed"
  },
  {
    id: "5",
    name: "The Bare Room",
    title: "Skin Clinic · Zurich",
    rating: "5.0",
    date: "12 Apr 2026",
    time: "14:00 - 15:00",
    price: "120",
    service: "HydraFacial",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80",
    status: "completed"
  },
  {
    id: "6",
    name: "Atelier Roux",
    title: "Bridal & Makeup · Zurich",
    rating: "5.0",
    date: "10 Apr 2026",
    time: "09:00 - 10:30",
    price: "250",
    service: "Bridal Trial",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80",
    status: "cancelled"
  },
  {
    id: "7",
    name: "Moss & Bloom",
    title: "Wellness · Zurich",
    rating: "4.6",
    date: "08 Apr 2026",
    time: "16:00 - 17:00",
    price: "90",
    service: "Deep Tissue",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80",
    status: "cancelled"
  }
];

export const useBooking = () => {
  const [activeTab, setActiveTab] = useState<string>("Upcoming");
  const [bookings, setBookings] = useState<BookingItem[]>(INITIAL_BOOKINGS);

  const handleCancel = (id: string) => {
    setBookings(prev => prev.map(booking => 
      booking.id === id ? { ...booking, status: "cancelled" } : booking
    ));
  };

  const filteredBookings = bookings.filter(b => 
    b.status.toLowerCase() === activeTab.toLowerCase()
  );

  return {
    activeTab,
    setActiveTab,
    filteredBookings,
    handleCancel
  };
};
