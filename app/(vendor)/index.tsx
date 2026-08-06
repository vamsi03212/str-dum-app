import React from "react";
import { View, ScrollView } from "react-native";
import Typography from "@/common/components/Typography";
import { Store, TrendingUp, Users, Calendar } from "lucide-react-native";

export default function VendorDashboard() {
  return (
    <View className="flex-1 bg-[#F7F4F2]">
      <ScrollView className="flex-1 px-6 pt-16">
        <View className="flex-row justify-between items-center mb-8">
          <View>
            <Typography variant="bold" size={24}>Salon Dashboard</Typography>
            <Typography size={14} color="#6B6B6B">Welcome back, Glamour Hub</Typography>
          </View>
          <View className="w-12 h-12 rounded-full bg-white items-center justify-center border border-[#E5E5E5]">
             <Store size={24} color="#1A1A1A" />
          </View>
        </View>

        {/* Stats Grid */}
        <View className="flex-row flex-wrap gap-4 mb-8">
          <View className="bg-white p-4 rounded-3xl border border-[#E5E5E5] w-[47%]">
            <TrendingUp size={20} color="#4CAF50" />
            <Typography variant="bold" size={20} className="mt-2">$2,450</Typography>
            <Typography size={12} color="#6B6B6B">Weekly Revenue</Typography>
          </View>
          <View className="bg-white p-4 rounded-3xl border border-[#E5E5E5] w-[47%]">
            <Users size={20} color="#2196F3" />
            <Typography variant="bold" size={20} className="mt-2">18</Typography>
            <Typography size={12} color="#6B6B6B">Active Clients</Typography>
          </View>
        </View>

        {/* Recent Appointments */}
        <Typography variant="semibold" size={18} className="mb-4">Today's Appointments</Typography>
        <View className="gap-4">
          {[1, 2, 3].map((item) => (
            <View key={item} className="bg-white p-4 rounded-[24px] border border-[#E5E5E5] flex-row items-center">
              <View className="w-12 h-12 rounded-full bg-[#F7F4F2] items-center justify-center mr-4">
                <Calendar size={24} color="#1A1A1A" />
              </View>
              <View className="flex-1">
                <Typography variant="bold" size={16}>Hair Styling & Wash</Typography>
                <Typography size={13} color="#6B6B6B">Client: Sarah Johnson • 2:00 PM</Typography>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
