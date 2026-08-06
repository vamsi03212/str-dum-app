import { BookingDetailsData } from "../types";

const MOCK_DB: Record<string, any> = {
  "1": {
    name: "Lumière Studio",
    status: "upcoming",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    service: "Full Balayage & Blow Dry",
    price: "150",
  },
  "6": {
    name: "Atelier Roux",
    status: "cancelled",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
    service: "Bridal Trial & HD Makeup",
    price: "250",
  },
  "default": {
    name: "Lumière Studio",
    status: "upcoming",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    service: "Full Balayage & Blow Dry",
    price: "150",
  }
};

export const useBookingDetails = (id: string) => {
  const data = MOCK_DB[id] || MOCK_DB["default"];

  const mockDetails: BookingDetailsData = {
    id: id || "1",
    name: data.name,
    title: "Premium Salon · Zurich",
    rating: "4.9",
    date: "23 Apr 2026",
    time: "10:00 - 11:30",
    price: data.price,
    service: data.service,
    image: data.image,
    status: data.status,
    address: "Bahnhofstrasse 45, 8001 Zurich, Switzerland",
    specialist: {
      name: "Elena Rodriguez",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
      role: "Senior Colorist",
    },
    paymentInfo: {
      subtotal: (parseFloat(data.price) * 0.9).toFixed(2),
      tax: (parseFloat(data.price) * 0.1).toFixed(2),
      total: data.price,
      method: "Apple Pay (•••• 4242)",
    },
    qrCode: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=STRYK-BOOKING-12345",
  };

  return {
    details: mockDetails,
    isLoading: false,
  };
};
