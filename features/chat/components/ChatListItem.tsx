import React from "react";
import { View, TouchableOpacity } from "react-native";
import Typography from "@/common/components/Typography";

interface ChatListItemProps {
  id: string;
  name: string;
  role: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  initials: string;
  color: string;
  isLast?: boolean;
}

const ChatListItem: React.FC<ChatListItemProps> = ({
  name,
  role,
  lastMessage,
  time,
  unreadCount,
  initials,
  color,
  isLast = false,
}) => {
  return (
    <TouchableOpacity 
      activeOpacity={0.7}
      className={`flex-row items-center py-4 ${!isLast ? "border-b border-[#E5DCD5]" : ""}`}
    >
      <View className="relative">
        <View 
          className="w-14 h-14 rounded-full items-center justify-center border-2 border-white shadow-sm"
          style={{ backgroundColor: color }}
        >
          <Typography variant="bold" size={16} color="#FFF">{initials}</Typography>
        </View>
        <View className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#F7F4F2]" />
      </View>

      <View className="flex-1 ml-4">
        <View className="flex-row justify-between items-center mb-1">
          <Typography variant="bold" size={16} color="#2D2D2D">{name}</Typography>
          <Typography size={11} color="#BBAEA5" variant="medium">{time}</Typography>
        </View>
        
        <Typography size={12} color="#BBAEA5" variant="bold" className="uppercase tracking-wider mb-1">{role}</Typography>
        
        <View className="flex-row justify-between items-center">
          <Typography 
            size={13} 
            color="#6B6B6B" 
            numberOfLines={1} 
            className="flex-1 mr-4"
          >
            {lastMessage}
          </Typography>
          {unreadCount ? (
            <View className="bg-[#2D2D2D] w-5 h-5 rounded-full items-center justify-center">
              <Typography size={10} color="#FFF" variant="bold">{unreadCount}</Typography>
            </View>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ChatListItem;
