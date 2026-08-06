import React from "react";
import { View } from "react-native";
import Typography from "@/common/components/Typography";
import ChatListItem from "./ChatListItem";

const CHATS = [
  {
    id: "1",
    name: "Jessica Alba",
    role: "Hair Specialist",
    lastMessage: "Your appointment is confirmed for tomorrow at 10 AM. See you soon!",
    time: "10:32 AM",
    unreadCount: 2,
    initials: "JA",
    color: "#D4C9C1",
  },
  {
    id: "2",
    name: "Marcus Lee",
    role: "Nail Technician",
    lastMessage: "I've added the gel extension service for your next visit. Let me know if you need anything else.",
    time: "Yesterday",
    initials: "ML",
    color: "#B8C5D6",
  },
  {
    id: "3",
    name: "Priya Sharma",
    role: "Skincare Expert",
    lastMessage: "The hydrafacial takes about 60 mins. We can start with that and then do the peel.",
    time: "Mon",
    unreadCount: 1,
    initials: "PS",
    color: "#C5D6B8",
  },
  {
    id: "4",
    name: "Broadway Beauty Bar",
    role: "Official Support",
    lastMessage: "Thank you for your 5-star review! 🌟 We're so glad you liked the service.",
    time: "Sun",
    initials: "BB",
    color: "#D6D1C1",
  },
  {
    id: "5",
    name: "Zara Khan",
    role: "Makeup Artist",
    lastMessage: "See you at 2 PM on Saturday! ✨ I'll have the palette ready for you.",
    time: "Sat",
    initials: "ZK",
    color: "#D6B8C5",
  },
];

const ChatList = () => {
  return (
    <View className="px-6 mt-6">
      <View className="flex-row justify-between items-center mb-2">
        <Typography variant="bold" size={12} color="#BBAEA5" className="uppercase tracking-[2px]">All Conversations</Typography>
        <Typography variant="bold" size={12} color="#BBAEA5">{CHATS.length}</Typography>
      </View>

      {CHATS.map((chat, index) => (
        <ChatListItem
          key={chat.id}
          {...chat}
          isLast={index === CHATS.length - 1}
        />
      ))}
    </View>
  );
};

export default ChatList;
