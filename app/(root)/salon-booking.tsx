import React from "react";
import { View, ScrollView, StatusBar } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useSalonBooking } from "@/features/salon/hooks/useSalonBooking";

// Components
import ScreenHeader from "@/common/components/ScreenHeader";
import SalonSummary from "@/features/salon/components/SalonSummary";
import ServiceModeSelection from "@/features/salon/components/ServiceModeSelection";
import IdentityVerification from "@/features/salon/components/IdentityVerification";
import DatePicker from "@/features/salon/components/DatePicker";
import SpecialistSelection from "@/features/salon/components/SpecialistSelection";
import TimeSlotSelection from "@/features/salon/components/TimeSlotSelection";
import BookingBottomAction from "@/features/salon/components/BookingBottomAction";

const DATES = [
  { day: "Mon", date: "22" },
  { day: "Tue", date: "23" },
  { day: "Wed", date: "24" },
  { day: "Thu", date: "25" },
  { day: "Fri", date: "26" },
  { day: "Sat", date: "27" },
  { day: "Sun", date: "28" },
];

const SPECIALISTS = [
  { id: "1", name: "Jessica", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop" },
  { id: "2", name: "Robert", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop" },
  { id: "3", name: "Emma", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop" },
  { id: "4", name: "Alex", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop" },
];

const TIME_SLOTS = {
  morning: ["08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "11:30 AM"],
  afternoon: ["12:30 PM", "01:30 PM", "02:30 PM", "03:30 PM", "04:30 PM"],
  evening: ["06:00 PM", "07:00 PM", "07:30 PM", "08:00 PM", "09:00 PM"],
};

const SalonBooking = () => {
  const router = useRouter();
  const { services, salonName: salonNameParam } = useLocalSearchParams();
  const {
    selectedServicesList,
    totalPrice,
    selectedDate,
    setSelectedDate,
    selectedSpecialist,
    setSelectedSpecialist,
    selectedTime,
    setSelectedTime,
    serviceMode,
    setServiceMode,
    image,
    setImage,
    takePhoto,
    handleConfirm,
    salonName
  } = useSalonBooking(services, salonNameParam);

  return (
    <View className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="dark-content" backgroundColor="#F7F4F2" />
      
      <ScreenHeader 
        onBack={() => router.back()} 
        title="Book Appointment" 
      />

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <SalonSummary 
          salonName={salonName || "Broadway Beauty Bar"}
          selectedServices={selectedServicesList}
          totalPrice={totalPrice}
        />

        <ServiceModeSelection 
          mode={serviceMode}
          setMode={(mode) => setServiceMode(mode)}
        />

        {serviceMode === "AT_HOME" && (
          <IdentityVerification 
            image={image}
            setImage={setImage}
            onTakePhoto={takePhoto}
          />
        )}

        <DatePicker 
          dates={DATES}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          monthYear="October 2026"
        />

        <SpecialistSelection 
          specialists={SPECIALISTS}
          selectedId={selectedSpecialist}
          onSelect={setSelectedSpecialist}
        />

        <TimeSlotSelection 
          slots={TIME_SLOTS}
          selectedTime={selectedTime}
          onSelectTime={setSelectedTime}
        />
      </ScrollView>

      <BookingBottomAction 
        onConfirm={handleConfirm}
        title="Confirm Appointment"
      />
    </View>
  );
};

export default SalonBooking;
