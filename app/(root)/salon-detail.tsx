import React, { useState } from "react";
import { View, ScrollView, StatusBar } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useSalonDetail } from "@/features/salon/hooks/useSalonDetail";
import { useShare } from "@/common/hooks/useShare";

// Components
import SalonHeader from "@/features/salon/components/SalonHeader";
import SalonInfo from "@/features/salon/components/SalonInfo";
import SalonTabsContent from "@/features/salon/components/SalonTabsContent";
import SalonBottomAction from "@/features/salon/components/SalonBottomAction";

const TABS = ["Services", "Specialist", "Images"];

const PORTFOLIO_IMAGES = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595475243692-3b38744a8b03?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522337621169-4236b6048527?q=80&w=400&auto=format&fit=crop"
];

const SPECIALISTS = [
  { name: "Jessica Alba", role: "Master Stylist", rating: "4.9", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop" },
  { name: "Robert Fox", role: "Skin Expert", rating: "4.8", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop" },
  { name: "Emma Wilson", role: "Nail Artist", rating: "4.9", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop" }
];

const PRODUCTS = [
  { name: "Hair Growth Oil", price: "24", image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=400&auto=format&fit=crop" },
  { name: "Organic Shampoo", price: "18", image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=400&auto=format&fit=crop" },
  { name: "Face Serum", price: "32", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400&auto=format&fit=crop" },
  { name: "Hair Mask", price: "22", image: "https://images.unsplash.com/photo-1552046122-03184de85e08?q=80&w=400&auto=format&fit=crop" }
];

const SalonDetail = () => {
  const router = useRouter();
  const { serviceId } = useLocalSearchParams();
  const { salon } = useSalonDetail("1");
  const { onShare } = useShare();
  
  const [activeTab, setActiveTab] = useState("Services");
  const [selectedServices, setSelectedServices] = useState<string[]>(
    serviceId ? [serviceId as string] : []
  );

  const toggleService = (id: string) => {
    setSelectedServices(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleShare = () => {
    onShare(
      salon.name,
      `Check out ${salon.name} on Stryk! \n📍 ${salon.address} \n\nDownload the app to book your appointment.`
    );
  };

  const handleBooking = () => {
    const selectedData = salon.services.filter(s => selectedServices.includes(s.id));
    router.push({
      pathname: "/(root)/salon-booking",
      params: {
        services: JSON.stringify(selectedData),
        salonName: salon.name
      }
    });
  };

  return (
    <View className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="light-content" transparent />

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <SalonHeader 
          images={salon.images}
          onBack={() => router.back()}
          onShare={handleShare}
          onHeart={() => {}}
        />

        <SalonInfo 
          name={salon.name}
          address={salon.address}
          rating={salon.rating}
          reviews={salon.reviews}
          hours={salon.hours}
          priceRange={salon.priceRange}
        />

        <SalonTabsContent 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          tabs={TABS}
          services={salon.services}
          selectedServices={selectedServices}
          toggleService={toggleService}
          specialists={SPECIALISTS}
          portfolioImages={PORTFOLIO_IMAGES}
          products={PRODUCTS}
        />
      </ScrollView>

      <SalonBottomAction 
        selectedCount={selectedServices.length}
        onBook={handleBooking}
      />
    </View>
  );
};

export default SalonDetail;
