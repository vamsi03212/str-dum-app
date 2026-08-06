import React, { useCallback } from "react";
import { View, ScrollView, StatusBar, TouchableOpacity, BackHandler } from "react-native";
import {
  Phone,
  Mail,
  ExternalLink,
  LifeBuoy
} from "lucide-react-native";
import { useRouter, useFocusEffect } from "expo-router";
import ScreenHeader from "@/common/components/ScreenHeader";
import SearchInput from "@/common/components/SearchInput";
import Typography from "@/common/components/Typography";
import FAQItem from "@/features/help/components/FAQItem";
import ContactCard from "@/features/help/components/ContactCard";

const FAQ_ITEMS = [
  {
    question: "Do I need an account to book?",
    answer: "Not always. Some bookings can be made without creating a full account."
  },
  {
    question: "Can I book at-home services?",
    answer: "Yes. Selected professionals offer mobile services directly to your location."
  },
  {
    question: "What kind of services can I book on Stryk?",
    answer: "Stryk includes beauty, grooming, wellness, barbering, self-care, and at-home personal care services for different lifestyles and needs."
  },
  {
    question: "Do all providers book directly on Stryk?",
    answer: "Not yet. Some providers currently use external booking systems."
  },
  {
    question: "How do payments work?",
    answer: "Depending on the provider, payments may happen online, through Stryk, or directly with the provider."
  },
  {
    question: "Can I book for someone else?",
    answer: "Yes. You can make bookings for children, family members, partners, or friends."
  },
  {
    question: "Can I choose preferences such as language or accessibility?",
    answer: "Yes. Depending on the provider, users may be able to filter by language, accessibility preferences, at-home options, and other service preferences."
  },
];

const Help = () => {
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (router.canGoBack()) {
          router.back();
        } else {
          router.navigate('/explore/discovery');
        }
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [])
  );

  return (
    <View className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="dark-content" backgroundColor="#F7F4F2" />

      {/* Header */}
      <ScreenHeader
        title="Help & Support"
        onBack={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.navigate('/explore/discovery');
          }
        }}
      />

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Search Bar */}
        {/* <View className="px-4 py-2 mt-4 mb-2">
          <SearchInput
            placeholder="Search for help topics..."
          />
        </View> */}

        {/* Contact Options */}
        <View className="px-6 mt-4">
          <Typography
            variant="semibold"
            size={15}
            color="#2D2D2D"
            className="mb-4"
          >
            Contact Us
          </Typography>
          <View className="flex-row gap-3">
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
          <View className="bg-white rounded-2xl border border-border-color px-5 mt-2">
            {FAQ_ITEMS.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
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
