import React from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import { 
  ArrowLeft, 
  Star, 
  CheckCircle2,
  Calendar
} from "lucide-react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import Typography from "@/common/components/Typography";
import { SafeAreaView } from "react-native-safe-area-context";
import { useBookingStore } from "@/features/booking/hooks/useBookingStore";

const SERVICES = [
  { id: "1", name: "Women's Haircut", price: "49", duration: "45 mins" },
  { id: "2", name: "Styling", price: "35", duration: "30 mins" },
];

const DATES = [
  { id: "1", label: "Today", value: "today" },
  { id: "2", label: "Tomorrow", value: "tomorrow" },
  { id: "3", label: "Thu 25", value: "thu25" },
  { id: "4", label: "Fri 26", value: "fri26" },
  { id: "5", label: "Sat 27", value: "sat27" },
];

const TIMES = ["10:00", "11:30", "14:00", "15:30", "18:00"];

const BookingScreen = () => {
  const router = useRouter();
  const { 
    selectedService, 
    setSelectedService, 
    selectedDate, 
    setSelectedDate, 
    selectedTime, 
    setSelectedTime 
  } = useBookingStore();

  return (
    <View className="flex-1 bg-white">
      <SafeAreaView edges={["top"]} className="bg-white">
        <View className="flex-row items-center px-4 py-4">
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color="#0B0B0B" />
          </TouchableOpacity>
          <Typography variant="semibold" size={18} className="flex-1 text-center mr-6">
            Book Appointment
          </Typography>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Provider Summary */}
        <View className="flex-row items-center px-4 py-6 border-b border-[#F0F0F0]">
          <View className="w-20 h-20 rounded-full overflow-hidden border-2 border-white">
            <Image 
              source={{ uri: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=400&auto=format&fit=crop" }} 
              style={{ width: "100%", height: "100%" }} 
            />
          </View>
          <View className="ml-4">
            <Typography variant="semibold" size={18}>Sandy Müller</Typography>
            <Typography color="#6B6B6B" size={13} className="mt-0.5">
              Hairstylist · Zurich
            </Typography>
            <View className="flex-row items-center mt-1.5">
              <Star size={14} color="#FFD700" fill="#FFD700" />
              <Typography variant="semibold" size={12} className="ml-1">4.9</Typography>
              <Typography color="#6B6B6B" size={12} className="ml-1">
                (128 reviews)
              </Typography>
            </View>
          </View>
        </View>

        {/* Select Service */}
        <View className="mt-6 px-4">
          <Typography variant="semibold" size={16} className="mb-4">Select Service</Typography>
          <View className="gap-3">
            {SERVICES.map((service) => (
              <TouchableOpacity 
                key={service.id}
                onPress={() => setSelectedService(service.id)}
                className={`p-4 rounded-2xl border ${
                  selectedService === service.id 
                  ? "bg-[#F9F5F2] border-[#E5DCD5]" 
                  : "bg-white border-[#F0F0F0]"
                }`}
              >
                <View className="flex-row justify-between items-center">
                  <View>
                    <Typography variant="semibold" size={14}>{service.name}</Typography>
                    <Typography size={12} color="#6B6B6B" className="mt-1">{service.duration}</Typography>
                  </View>
                  <View className="flex-row items-center">
                    <Typography variant="semibold" size={14} className="mr-3">CHF {service.price}</Typography>
                    {selectedService === service.id ? (
                      <CheckCircle2 size={20} color="#BFA695" />
                    ) : (
                      <View className="w-5 h-5 rounded-full border border-[#D9D9D9]" />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Select Date & Time */}
        <View className="mt-8 px-4">
          <Typography variant="semibold" size={16} className="mb-4">Select Date & Time</Typography>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            className="mb-6"
          >
            <View className="flex-row gap-2">
              {DATES.map((date) => (
                <TouchableOpacity 
                  key={date.id}
                  onPress={() => setSelectedDate(date.id)}
                  className={`px-5 py-3 rounded-full border ${
                    selectedDate === date.id 
                    ? "bg-[#F9F5F2] border-[#E5DCD5]" 
                    : "bg-white border-[#F0F0F0]"
                  }`}
                >
                  <Typography 
                    size={13} 
                    variant={selectedDate === date.id ? "semibold" : "regular"}
                    color={selectedDate === date.id ? "#0B0B0B" : "#6B6B6B"}
                  >
                    {date.label}
                  </Typography>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <View className="flex-row flex-wrap gap-2 mb-8">
            {TIMES.map((time) => (
              <TouchableOpacity 
                key={time}
                onPress={() => setSelectedTime(time)}
                className={`w-[18%] aspect-square items-center justify-center rounded-2xl border ${
                  selectedTime === time 
                  ? "bg-[#F9F5F2] border-[#E5DCD5]" 
                  : "bg-white border-[#F0F0F0]"
                }`}
                style={{ width: '23%' }} // Adjusting width for 4 items per row comfortably
              >
                <View className="items-center">
                  <Typography 
                    size={13} 
                    variant={selectedTime === time ? "semibold" : "regular"}
                  >
                    {time}
                  </Typography>
                  {selectedTime === time && (
                    <View className="mt-1">
                      <CheckCircle2 size={14} color="#BFA695" />
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action */}
      <View className="p-6 bg-white border-t border-[#F0F0F0]">
        <TouchableOpacity 
          className="bg-[#2D2D2D] w-full py-4 rounded-2xl items-center"
          onPress={() => router.push("/(root)/payment-screen")}
        >
          <Typography color="#FFFFFF" variant="semibold" size={16}>Continue</Typography>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BookingScreen;
