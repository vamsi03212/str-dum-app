import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Store, Home as HomeIcon, Check } from "lucide-react-native";
import ModalUI from "@/common/components/ModalUI";
import Typography from "@/common/components/Typography";
import { useHomeStore } from "../hooks/useHomeStore";

interface ServiceSwitchModalProps {
  open: boolean;
  onClose: () => void;
}

const ServiceSwitchModal: React.FC<ServiceSwitchModalProps> = ({ open, onClose }) => {
  const { serviceType, setServiceType } = useHomeStore();
  
  const currentType = serviceType || "at-salon";

  const handleSelect = (type: "at-salon" | "at-home") => {
    setServiceType(type);
    onClose();
  };

  return (
    <ModalUI open={open} onClose={onClose} isBottomSheet>
      <View className="mb-6">
        <Typography variant="bold" size={20} className="text-text-primary">
          Service Location
        </Typography>
        <Typography size={14} className="text-text-secondary mt-1">
          Choose where you'd like to receive your service
        </Typography>
      </View>

      <View className="gap-3">
        <TouchableOpacity 
          onPress={() => handleSelect("at-salon")}
          className={`flex-row items-center p-4 rounded-2xl border ${
            currentType === "at-salon" 
              ? "bg-[#F9F5F2] border-[#A88B7E]" 
              : "bg-white border-border-color"
          }`}
          activeOpacity={0.7}
        >
          <View className={`w-12 h-12 rounded-full items-center justify-center ${
            currentType === "at-salon" ? "bg-white" : "bg-secondary"
          }`}>
            <Store size={22} color={currentType === "at-salon" ? "#A88B7E" : "#6B6B6B"} />
          </View>
          <View className="flex-1 ml-4">
            <Typography variant="semibold" size={16} color={currentType === "at-salon" ? "#0B0B0B" : "#6B6B6B"}>
              At Salon
            </Typography>
            <Typography size={12} color="#6B6B6B">
              Visit a professional studio or salon
            </Typography>
          </View>
          {currentType === "at-salon" && <Check size={20} color="#A88B7E" />}
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => handleSelect("at-home")}
          className={`flex-row items-center p-4 rounded-2xl border ${
            currentType === "at-home" 
              ? "bg-[#F9F5F2] border-[#A88B7E]" 
              : "bg-white border-border-color"
          }`}
          activeOpacity={0.7}
        >
          <View className={`w-12 h-12 rounded-full items-center justify-center ${
            currentType === "at-home" ? "bg-white" : "bg-secondary"
          }`}>
            <HomeIcon size={22} color={currentType === "at-home" ? "#A88B7E" : "#6B6B6B"} />
          </View>
          <View className="flex-1 ml-4">
            <Typography variant="semibold" size={16} color={currentType === "at-home" ? "#0B0B0B" : "#6B6B6B"}>
              At Home
            </Typography>
            <Typography size={12} color="#6B6B6B">
              Professional comes to your location
            </Typography>
          </View>
          {currentType === "at-home" && <Check size={20} color="#A88B7E" />}
        </TouchableOpacity>
      </View>
    </ModalUI>
  );
};

export default ServiceSwitchModal;
