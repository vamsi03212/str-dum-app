import React from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import Typography from "@/common/components/Typography";
import SalonServiceCard from "./SalonServiceCard";
import SalonSpecialistCard from "./SalonSpecialistCard";
import SalonProductCard from "./SalonProductCard";
import { SalonService } from "../types";

interface SalonTabsContentProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabs: string[];
  services: SalonService[];
  selectedServices: string[];
  toggleService: (id: string) => void;
  specialists: any[];
  portfolioImages: string[];
  products: any[];
}

const SalonTabsContent: React.FC<SalonTabsContentProps> = ({
  activeTab,
  setActiveTab,
  tabs,
  services,
  selectedServices,
  toggleService,
  specialists,
  portfolioImages,
  products
}) => {
  const renderTabContent = () => {
    switch (activeTab) {
      case "Services":
        return (
          <View className="flex-row flex-wrap justify-between px-4 py-6">
            {services.map((service) => (
              <SalonServiceCard
                key={service.id}
                {...service}
                isSelected={selectedServices.includes(service.id)}
                onPress={() => toggleService(service.id)}
              />
            ))}
          </View>
        );
      case "Package":
        return (
          <View className="px-4 py-6">
            <View className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E5DCD5] mb-4">
              <Typography variant="semibold" size={16}>Wedding Glow Package</Typography>
              <Typography size={12} color="#6B6B6B" className="mt-1">Facial + Hair Styling + Makeup</Typography>
              <View className="flex-row justify-between items-center mt-3">
                <Typography variant="bold" size={18}>$199</Typography>
                <TouchableOpacity className="bg-primary px-4 py-2 rounded-xl">
                  <Typography color="#FFFFFF" size={12} variant="semibold">Select</Typography>
                </TouchableOpacity>
              </View>
            </View>
            <View className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E5DCD5]">
              <Typography variant="semibold" size={16}>Party Ready Bundle</Typography>
              <Typography size={12} color="#6B6B6B" className="mt-1">Hair Cut + Blowout + Mani-Pedi</Typography>
              <View className="flex-row justify-between items-center mt-3">
                <Typography variant="bold" size={18}>$129</Typography>
                <TouchableOpacity className="bg-primary px-4 py-2 rounded-xl">
                  <Typography color="#FFFFFF" size={12} variant="semibold">Select</Typography>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        );
      case "Specialist":
        return (
          <View className="flex-row flex-wrap justify-between px-4 py-6">
            {specialists.map((spec, i) => (
              <SalonSpecialistCard key={i} {...spec} />
            ))}
          </View>
        );
      case "Images":
        return (
          <View className="flex-row flex-wrap px-4 py-6 gap-[2%]">
            {portfolioImages.map((img, i) => (
              <Image
                key={i}
                source={{ uri: img }}
                style={{ width: "32%", height: 110, borderRadius: 12 }}
                contentFit="cover"
              />
            ))}
          </View>
        );
      case "Shop":
        return (
          <View className="flex-row flex-wrap justify-between px-4 py-6">
            {products.map((prod, i) => (
              <SalonProductCard key={i} {...prod} />
            ))}
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        className="border-b border-[#E5DCD5]"
      >
        <View className="flex-row gap-6">
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              className={`py-3 ${activeTab === tab ? 'border-b-2 border-primary' : ''}`}
            >
              <Typography
                variant="semibold"
                size={15}
                color={activeTab === tab ? '#2D2D2D' : '#6B6B6B'}
              >
                {tab}
              </Typography>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <View style={{ minHeight: 400 }}>
        {renderTabContent()}
      </View>
    </>
  );
};

export default SalonTabsContent;
