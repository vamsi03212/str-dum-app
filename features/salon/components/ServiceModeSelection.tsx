import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Store, Home } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface ServiceModeSelectionProps {
  mode: "AT_SALON" | "AT_HOME";
  setMode: (mode: "AT_SALON" | "AT_HOME") => void;
}

const ServiceModeSelection: React.FC<ServiceModeSelectionProps> = ({ mode, setMode }) => {
  return (
    <View className="mt-8 px-4">
      <Typography variant="semibold" size={17} className="mb-4">Where would you like your service?</Typography>
      <View className="flex-row gap-4">
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setMode("AT_SALON")}
          className={`flex-1 py-5 rounded-3xl border items-center flex-row justify-center gap-3 ${mode === "AT_SALON" ? "bg-primary border-primary" : "bg-white border-[#E5DCD5]"}`}
        >
          <Store size={20} color={mode === "AT_SALON" ? "#FFFFFF" : "#6B6B6B"} />
          <Typography variant="bold" size={14} color={mode === "AT_SALON" ? "#FFFFFF" : "#0B0B0B"}>At Salon</Typography>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setMode("AT_HOME")}
          className={`flex-1 py-5 rounded-3xl border items-center flex-row justify-center gap-3 ${mode === "AT_HOME" ? "bg-primary border-primary" : "bg-white border-[#E5DCD5]"}`}
        >
          <Home size={20} color={mode === "AT_HOME" ? "#FFFFFF" : "#6B6B6B"} />
          <Typography variant="bold" size={14} color={mode === "AT_HOME" ? "#FFFFFF" : "#0B0B0B"}>At Home</Typography>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ServiceModeSelection;
