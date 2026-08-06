import React from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Check } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface Specialist {
  id: string;
  name: string;
  image: string;
}

interface SpecialistSelectionProps {
  specialists: Specialist[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const SpecialistSelection: React.FC<SpecialistSelectionProps> = ({ specialists, selectedId, onSelect }) => {
  return (
    <View className="mt-8">
      <Typography variant="semibold" size={17} className="px-4 mb-4">Select Specialist</Typography>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        <View className="flex-row gap-5">
          {specialists.map((spec) => (
            <TouchableOpacity 
              key={spec.id}
              onPress={() => onSelect(spec.id)}
              className="items-center"
            >
              <View className={`p-1.5 rounded-3xl border-2 ${
                selectedId === spec.id ? "border-primary bg-primary/5" : "border-transparent"
              }`}>
                <Image 
                  source={{ uri: spec.image }}
                  style={{ width: 75, height: 75, borderRadius: 20 }}
                  contentFit="cover"
                />
                {selectedId === spec.id && (
                  <View className="absolute -top-1 -right-1 bg-primary rounded-full w-6 h-6 items-center justify-center border-2 border-white">
                    <Check size={14} color="#FFFFFF" />
                  </View>
                )}
              </View>
              <Typography 
                variant={selectedId === spec.id ? "bold" : "medium"} 
                size={13} 
                className="mt-2"
                color={selectedId === spec.id ? "#0B0B0B" : "#6B6B6B"}
              >
                {spec.name}
              </Typography>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default SpecialistSelection;
