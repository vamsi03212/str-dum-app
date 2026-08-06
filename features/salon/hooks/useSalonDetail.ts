import { useState } from "react";
import { SalonDetail } from "../types";

export const useSalonDetail = (id: string) => {
  const [salon] = useState<SalonDetail>({
    id: "1",
    name: "Broadway Beauty Bar",
    address: "266 N. Railroad Street Hamburg, NY...",
    rating: "4.9",
    reviews: "1280",
    hours: "10am - 10pm",
    priceRange: "$10 - $220",
    images: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522337621169-4236b6048527?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595475243692-3b38744a8b03?q=80&w=1000&auto=format&fit=crop"
    ],
    services: [
      {
        id: "1",
        name: "Deep Cleansing Facial",
        rating: "4.5",
        reviews: "1K",
        duration: "60 min",
        price: "89",
        image: "https://images.unsplash.com/photo-1570172619666-11110242238a?q=80&w=600&auto=format&fit=crop"
      },
      {
        id: "2",
        name: "Anti-Aging Treatment",
        rating: "4.5",
        reviews: "1.3K",
        duration: "50 min",
        price: "70",
        image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=600&auto=format&fit=crop"
      },
      {
        id: "3",
        name: "Soothing Spa Nails",
        rating: "4.7",
        reviews: "800",
        duration: "45 min",
        price: "45",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop"
      },
      {
        id: "4",
        name: "Radiant Fusion Hair",
        rating: "4.8",
        reviews: "2K",
        duration: "90 min",
        price: "120",
        image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop"
      }
    ]
  });

  return { salon };
};
