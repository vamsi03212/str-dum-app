import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Check } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface PaymentMethod {
  id: string;
  name: string;
  icon: any;
  color: string;
}

interface PaymentMethodSelectionProps {
  methods: PaymentMethod[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const PaymentMethodSelection: React.FC<PaymentMethodSelectionProps> = ({ methods, selectedId, onSelect }) => {
  return (
    <View className="px-4 py-4">
      <Typography variant="semibold" size={17} className="mb-4">Select Payment Method</Typography>
      <View className="gap-3">
        {methods.map((method) => {
          const Icon = method.icon;
          const isSelected = selectedId === method.id;
          
          return (
            <TouchableOpacity
              key={method.id}
              activeOpacity={0.7}
              onPress={() => onSelect(method.id)}
              className="flex-row items-center p-4 rounded-3xl border border-[#E5DCD5] bg-white mb-3"
            >
              <View className="w-12 h-12 rounded-2xl bg-[#F7F4F2] items-center justify-center">
                <Icon size={24} color={method.color} />
              </View>
              <Typography variant={isSelected ? "bold" : "semibold"} size={15} className="ml-4 flex-1">
                {method.name}
              </Typography>
              <View className={`w-6 h-6 rounded-full border items-center justify-center ${
                isSelected ? "bg-primary border-primary" : "border-[#E5DCD5]"
              }`}>
                {isSelected && <Check size={14} color="#FFF" />}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default PaymentMethodSelection;
