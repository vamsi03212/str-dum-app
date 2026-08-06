import React from "react";
import { View, TouchableOpacity } from "react-native";
import {
  Calendar,
  Tag,
  Info,
  CreditCard,
  Bell,
  MessageCircle,
} from "lucide-react-native";
import Typography from "@/common/components/Typography";
import { NotificationItemData } from "../types";

interface NotificationItemProps {
  item: NotificationItemData;
  onPress?: () => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ item, onPress }) => {
  const getIcon = () => {
    switch (item.type) {
      case "booking":   return <Calendar size={18} color="#BBAEA5" strokeWidth={2} />;
      case "promo":     return <Tag size={18} color="#BBAEA5" strokeWidth={2} />;
      case "payment":   return <CreditCard size={18} color="#BBAEA5" strokeWidth={2} />;
      case "reminder":  return <Bell size={18} color="#BBAEA5" strokeWidth={2} />;
      case "chat":      return <MessageCircle size={18} color="#BBAEA5" strokeWidth={2} />;
      default:          return <Info size={18} color="#BBAEA5" strokeWidth={2} />;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className={`flex-row p-4 mb-3 rounded-2xl border bg-white ${
        item.isUnread
          ? "border-[#BBAEA5]"
          : "border-border-color"
      }`}
    >
      <View className="w-12 h-12 rounded-full bg-[#F7F4F2] items-center justify-center border border-[#E5DCD5]">
        {getIcon()}
      </View>
      <View className="flex-1 ml-4 justify-center">
        <View className="flex-row justify-between items-start">
          <Typography variant="bold" size={15} color="#2D2D2D">
            {item.title}
          </Typography>
          <Typography size={11} color="#BBAEA5" variant="bold">
            {item.time}
          </Typography>
        </View>
        <Typography
          size={13}
          color="#6B6B6B"
          variant="medium"
          className="mt-1"
          numberOfLines={2}
        >
          {item.message}
        </Typography>
      </View>
      {item.isUnread && (
        <View className="w-2.5 h-2.5 rounded-full bg-[#BBAEA5] absolute top-4 right-4 border border-white" />
      )}
    </TouchableOpacity>
  );
};

export default NotificationItem;
