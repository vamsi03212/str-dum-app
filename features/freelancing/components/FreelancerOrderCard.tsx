import React from "react";
import { View, TouchableOpacity } from "react-native";
import Typography from "@/common/components/Typography";
import { Clock, MapPin, Calendar, CheckCircle2, XCircle, AlertCircle, ChevronRight } from "lucide-react-native";
import { FreelancerOrder } from "../types";

interface Props {
  order: FreelancerOrder;
  onPress?: () => void;
}

const FreelancerOrderCard = ({ order, onPress }: Props) => {
  const getStatusColors = () => {
    switch (order.status) {
      case "COMPLETED": return { bg: "#ECFDF5", text: "#10B981", icon: "#10B981" };
      case "ACCEPTED": return { bg: "#EFF6FF", text: "#3B82F6", icon: "#3B82F6" };
      case "CANCELLED": return { bg: "#FEF2F2", text: "#EF4444", icon: "#EF4444" };
      default: return { bg: "#FFFBEB", text: "#F59E0B", icon: "#F59E0B" };
    }
  };

  const statusColors = getStatusColors();

  return (
    <TouchableOpacity 
      onPress={onPress}
      className="bg-white p-5 rounded-2xl border border-border-color mb-4"
      activeOpacity={0.8}
    >
      <View className="flex-row justify-between items-center mb-4">
        <View className="flex-row items-center gap-3">
          <View className="w-12 h-12 rounded-full bg-secondary/10 items-center justify-center">
            <Typography variant="bold" size={18} color="#BBAEA5">{order.customerName.charAt(0)}</Typography>
          </View>
          <View>
            <Typography variant="bold" size={16}>{order.customerName}</Typography>
            <Typography size={13} color="#6B6B6B">{order.serviceName}</Typography>
          </View>
        </View>
        <View style={{ backgroundColor: statusColors.bg }} className="px-3 py-1.5 rounded-full flex-row items-center gap-1.5">
          <Typography size={11} variant="bold" style={{ color: statusColors.text }}>
            {order.status}
          </Typography>
        </View>
      </View>

      <View className="flex-row items-center justify-between bg-gray-50/50 p-3 rounded-xl">
        <View className="flex-row items-center gap-4">
          <View className="flex-row items-center gap-1.5">
            <Calendar size={14} color="#6B6B6B" />
            <Typography size={12} color="#6B6B6B">{order.date}</Typography>
          </View>
          <View className="flex-row items-center gap-1.5">
            <Clock size={14} color="#6B6B6B" />
            <Typography size={12} color="#6B6B6B">{order.time}</Typography>
          </View>
        </View>
        <Typography variant="bold" size={18} color="#1A1A1A">${order.price}</Typography>
      </View>

      <View className="flex-row items-center justify-between mt-4">
        <View className="flex-row items-center gap-1.5 flex-1 mr-4">
          <MapPin size={14} color="#BBAEA5" />
          <Typography size={12} color="#6B6B6B" numberOfLines={1}>
            {order.address || "At Salon Location"}
          </Typography>
        </View>
        <ChevronRight size={18} color="#D1D1D1" />
      </View>
    </TouchableOpacity>
  );
};

export default FreelancerOrderCard;
