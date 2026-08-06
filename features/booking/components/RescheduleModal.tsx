import React, { useState } from "react";
import {
  View,
  Modal,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from "react-native";
import { X, Calendar as CalendarIcon, Clock } from "lucide-react-native";
import Typography from "@/common/components/Typography";

const { height } = Dimensions.get("window");

interface RescheduleModalProps {
  isVisible: boolean;
  onClose: () => void;
  onConfirm: (date: string, time: string) => void;
  currentBooking: any;
}

const RescheduleModal: React.FC<RescheduleModalProps> = ({
  isVisible,
  onClose,
  onConfirm,
  currentBooking,
}) => {
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedTime, setSelectedTime] = useState("");

  const dates = [
    { day: "Tue", date: "23", month: "Apr" },
    { day: "Wed", date: "24", month: "Apr" },
    { day: "Thu", date: "25", month: "Apr" },
    { day: "Fri", date: "26", month: "Apr" },
    { day: "Sat", date: "27", month: "Apr" },
    { day: "Sun", date: "28", month: "Apr" },
    { day: "Mon", date: "29", month: "Apr" },
  ];

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", 
    "01:00 PM", "02:00 PM", "03:00 PM", 
    "04:00 PM", "05:00 PM", "06:00 PM"
  ];

  const handleConfirm = () => {
    if (selectedTime) {
      const dateStr = `${dates[selectedDate].day}, ${dates[selectedDate].month} ${dates[selectedDate].date}`;
      onConfirm(dateStr, selectedTime);
    }
  };

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity 
          style={styles.flex1} 
          activeOpacity={1} 
          onPress={onClose} 
        />
        <View className="bg-white rounded-t-[40px] px-6 pt-8 pb-10 shadow-2xl">
          {/* Header */}
          <View className="flex-row justify-between items-center mb-8">
            <Typography variant="bold" size={20}>Reschedule Appointment</Typography>
            <TouchableOpacity onPress={onClose} className="p-2">
              <X size={24} color="#1A1A1A" />
            </TouchableOpacity>
          </View>

          {/* Date Selection */}
          <View className="mb-8">
            <View className="flex-row items-center mb-4">
              <CalendarIcon size={18} color="#A88B7E" className="mr-2" />
              <Typography variant="semibold" size={16}>Select Date</Typography>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {dates.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelectedDate(index)}
                  className={`items-center justify-center w-16 h-20 rounded-2xl mr-3 ${
                    selectedDate === index ? "bg-[#A88B7E]" : "bg-gray-50"
                  }`}
                >
                  <Typography 
                    size={12} 
                    color={selectedDate === index ? "#FFF" : "#6B6B6B"}
                  >
                    {item.day}
                  </Typography>
                  <Typography 
                    variant="bold" 
                    size={18} 
                    color={selectedDate === index ? "#FFF" : "#1A1A1A"}
                  >
                    {item.date}
                  </Typography>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Time Selection */}
          <View className="mb-10">
            <View className="flex-row items-center mb-4">
              <Clock size={18} color="#A88B7E" className="mr-2" />
              <Typography variant="semibold" size={16}>Select Time Slot</Typography>
            </View>
            <View className="flex-row flex-wrap gap-3">
              {timeSlots.map((time) => (
                <TouchableOpacity
                  key={time}
                  onPress={() => setSelectedTime(time)}
                  className={`px-4 py-3 rounded-xl border ${
                    selectedTime === time 
                      ? "bg-[#A88B7E] border-[#A88B7E]" 
                      : "bg-white border-gray-100"
                  }`}
                >
                  <Typography 
                    variant="medium" 
                    size={14} 
                    color={selectedTime === time ? "#FFF" : "#1A1A1A"}
                  >
                    {time}
                  </Typography>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Action Button */}
          <TouchableOpacity
            className={`py-4 rounded-2xl items-center ${
              selectedTime ? "bg-[#1A1A1A]" : "bg-gray-200"
            }`}
            onPress={handleConfirm}
            disabled={!selectedTime}
          >
            <Typography variant="semibold" size={16} color="#FFF">
              Confirm Reschedule
            </Typography>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  flex1: {
    flex: 1,
  },
});

export default RescheduleModal;
