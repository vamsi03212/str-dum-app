import React, { useState } from "react";
import { View, FlatList, StatusBar } from "react-native";
import { SlidersHorizontal, Search } from "lucide-react-native";
import { useRouter } from "expo-router";
import ScreenHeader from "@/common/components/ScreenHeader";
import SearchInput from "@/common/components/SearchInput";
import SalonCard from "@/features/favorites/components/SalonCard";
import StatsPill from "@/features/favorites/components/StatsPill";
import FilterModal from "@/features/home/components/FilterModal";

const MOCK_SALONS = [
  {
    id: "1",
    name: "Glow Bar",
    category: "Skin Care • Massage",
    rating: 4.6,
    reviews: 312,
    distance: "1.5 km",
    openNow: true,
    nextSlot: "10:30 AM",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=600&auto=format&fit=crop",
    tags: ["Skincare", "Massage"],
    priceRange: "$20 - $50",
  },
  {
    id: "2",
    name: "The Loft Beauty",
    category: "Hair • Nails",
    rating: 4.7,
    reviews: 154,
    distance: "1.2 km",
    openNow: true,
    nextSlot: "12:00 PM",
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=600&auto=format&fit=crop",
    tags: ["Hair", "Nails"],
    priceRange: "$50 - $100",
  },
  {
    id: "3",
    name: "Aura Wellness",
    category: "Yoga • Spa",
    rating: 4.9,
    reviews: 89,
    distance: "2.5 km",
    openNow: false,
    nextSlot: "Tomorrow",
    image: "https://images.unsplash.com/photo-1544161515-4ae6b91839d9?q=80&w=600&auto=format&fit=crop",
    tags: ["Spa", "Wellness"],
    priceRange: "$100+",
  },
  {
    id: "4",
    name: "Lumière Studio",
    category: "Nails • Makeup",
    rating: 4.8,
    reviews: 210,
    distance: "0.8 km",
    openNow: true,
    nextSlot: "11:15 AM",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80",
    tags: ["Nails", "Makeup"],
    priceRange: "$20 - $50",
  },
  {
    id: "5",
    name: "Velvet & Co.",
    category: "Spa • Facial",
    rating: 4.7,
    reviews: 145,
    distance: "3.2 km",
    openNow: true,
    nextSlot: "14:00 PM",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
    tags: ["Spa", "Facial"],
    priceRange: "$50 - $100",
  }
];

const AllSalonsScreen = () => {
  const router = useRouter();
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSalons = MOCK_SALONS.filter(salon => 
    salon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    salon.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#F7F4F2" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F4F2" />

      <ScreenHeader
        title="Explore Salons"
        onBack={() => router.back()}
        rightIcon={Search}
        onRightPress={() => { }}
      />

      <FlatList
        data={filteredSalons}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View className="px-4 py-2 mt-2">
              <SearchInput 
                placeholder="Search salons, services..." 
                value={searchQuery}
                onChangeText={setSearchQuery}
                onFilterPress={() => setIsFilterVisible(true)} 
              />
            </View>
            <StatsPill count={filteredSalons.length} />
          </>
        }
        renderItem={({ item }) => (
          <SalonCard
            item={item as any}
            onUnfavorite={() => {}}
            onPress={() => router.push({ pathname: "/salon-detail", params: { id: item.id } })}
          />
        )}
        contentContainerStyle={{
          paddingBottom: 32,
        }}
      />

      <FilterModal 
        isVisible={isFilterVisible} 
        onClose={() => setIsFilterVisible(false)} 
      />
    </View>
  );
};

export default AllSalonsScreen;
