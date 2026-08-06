import React from "react";
import { View, ScrollView, StatusBar, TouchableOpacity } from "react-native";
import {
  MessageSquare,
  Phone,
  Mail,
  ExternalLink,
  LifeBuoy
} from "lucide-react-native";
import { useRouter } from "expo-router";
import ScreenHeader from "@/common/components/ScreenHeader";
import SearchInput from "@/common/components/SearchInput";
import Typography from "@/common/components/Typography";
import FAQItem from "@/features/help/components/FAQItem";
import ContactCard from "@/features/help/components/ContactCard";

const FAQ_ITEMS = [
  { question: "How do I cancel my booking?", answer: "Go to My Bookings, select the appointment and click Cancel." },
  { question: "Can I change my service specialist?", answer: "Yes, you can select a different specialist during the booking flow." },
  { question: "How do I add a promo code?", answer: "You can add your promo code on the payment summary screen." },
  { question: "Is my payment information secure?", answer: "Yes, we use bank-level SSL encryption for all transactions." },
];

const Help = () => {
  const router = useRouter();

  return (
    <View className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="dark-content" backgroundColor="#F7F4F2" />

      {/* Header */}
      <ScreenHeader
        title="Help & Support"
        onBack={() => router.back()}
        rightIcon={LifeBuoy}
        onRightPress={() => { }}
      />

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Search Bar */}
        <View className="px-4 py-2 mt-4 mb-2">
          <SearchInput
            placeholder="Search for help topics..."
          />
        </View>

        {/* Contact Options */}
        <View className="px-6 mt-2">
          <Typography
            variant="semibold"
            size={15}
            color="#2D2D2D"
            className="mb-4"
          >
            Contact Us
          </Typography>
          <View className="flex-row gap-3">
            <ContactCard icon={MessageSquare} label="Live Chat" />
            <ContactCard icon={Phone} label="Call Us" />
            <ContactCard icon={Mail} label="Email" />
          </View>
        </View>

        {/* FAQs */}
        <View className="px-6 mt-6">
          <Typography
            variant="semibold"
            size={15}
            color="#2D2D2D"
            className="mb-2"
          >
            Frequently Asked Questions
          </Typography>
          <View className="bg-white rounded-2xl border border-[#E5DCD5] px-5 mt-2">
            {FAQ_ITEMS.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                isLast={index === FAQ_ITEMS.length - 1}
              />
            ))}
          </View>
        </View>

        {/* Community Banner */}
        <View className="px-6 mt-10 mb-12">
          <View className="bg-[#2D2D2D] p-8 rounded-3xl items-center relative overflow-hidden">
            {/* Decorative element */}
            <View className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full" />

            <Typography variant="bold" size={20} color="#FFFFFF" className="text-center">Join our community</Typography>
            <Typography size={13} color="#BBAEA5" className="text-center mt-3 leading-5">
              Follow us on social media for the latest updates and beauty tips!
            </Typography>
            <TouchableOpacity
              activeOpacity={0.9}
              className="mt-6 flex-row items-center bg-[#BBAEA5] px-8 py-3.5 rounded-full"
            >
              <Typography color="#FFFFFF" variant="bold" size={14}>Follow Us</Typography>
              <ExternalLink size={16} color="#FFFFFF" strokeWidth={2.5} className="ml-2" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Help;
