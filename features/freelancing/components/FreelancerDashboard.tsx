import React, { useState } from "react";
import { View, ScrollView, TouchableOpacity, Switch } from "react-native";
import Typography from "@/common/components/Typography";
import { Wallet, TrendingUp, Users, Settings, Plus, LayoutGrid, Bell, CreditCard, ChevronRight } from "lucide-react-native";
import FreelancerOrderCard from "./FreelancerOrderCard";
import FreelancerBottomSheet from "./FreelancerBottomSheet";
import { FreelancerOrder } from "../types";

const MOCK_ORDERS: FreelancerOrder[] = [
  {
    id: "1",
    customerName: "Alice Johnson",
    serviceName: "Bridal Makeup",
    date: "25 Apr 2026",
    time: "10:00 AM",
    price: "150",
    status: "PENDING",
    address: "123 Main St, New York",
    customerPhone: "+1 234 567 890"
  },
  {
    id: "2",
    customerName: "Bob Smith",
    serviceName: "Men's Haircut",
    date: "24 Apr 2026",
    time: "02:00 PM",
    price: "45",
    status: "ACCEPTED",
    address: "456 Park Ave, New York"
  }
];

const FreelancerDashboard = () => {
  const [selectedOrder, setSelectedOrder] = useState<FreelancerOrder | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  const handleOrderPress = (order: FreelancerOrder) => {
    setSelectedOrder(order);
    setModalOpen(true);
  };

  return (
    <View className="flex-1 bg-[#F7F4F2] mt-3">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Header Section */}
        {/* <View className="px-6 pt-4 pb-6 flex-row justify-between items-center">
          <View>
            <Typography variant="bold" size={26} color="#1A1A1A">Studio Studio</Typography>
            <Typography size={14} color="#6B6B6B">Welcome back, Professional</Typography>
          </View>
          <View className="flex-row gap-2">
            <TouchableOpacity className="w-10 h-10 rounded-full bg-white border border-border-color items-center justify-center">
              <Bell size={20} color="#1A1A1A" />
            </TouchableOpacity>
          </View>
        </View> */}

        {/* Status Toggle Card */}
        <View className="mx-3 mb-6 bg-white p-4 rounded-2xl border border-border-color flex-row justify-between items-center">
          <View className="flex-row items-center gap-3">
            <View className={`w-3 h-3 rounded-full ${isOnline ? "bg-green-500" : "bg-gray-300"}`} />
            <View>
              <Typography variant="bold" size={16}>{isOnline ? "Online" : "Offline"}</Typography>
              <Typography size={12} color="#6B6B6B">Visible to new clients</Typography>
            </View>
          </View>
          <Switch
            value={isOnline}
            onValueChange={setIsOnline}
            trackColor={{ false: "#D1D1D1", true: "#BBAEA5" }}
            thumbColor="#FFF"
          />
        </View>

        {/* Balance Card */}
        <View className="mx-6 mb-8 bg-[#2D2D2D] p-6 rounded-3xl overflow-hidden">
          <View className="flex-row justify-between items-start mb-8">
            <View>
              <Typography color="#A88B7E" variant="semibold" size={14}>Total Revenue</Typography>
              <Typography color="#FFF" variant="bold" size={36} className="mt-1">$4,820.50</Typography>
            </View>
            <TouchableOpacity className="bg-white/10 px-3 py-1.5 rounded-full">
              <Typography color="#FFF" size={12} variant="semibold">Payout</Typography>
            </TouchableOpacity>
          </View>

          <View className="flex-row items-center gap-4">
            <View className="flex-1 bg-white/5 p-3 rounded-xl">
              <Typography color="#A88B7E" size={12}>Pending</Typography>
              <Typography color="#FFF" variant="bold" size={16} className="mt-0.5">$340</Typography>
            </View>
            <View className="flex-1 bg-white/5 p-3 rounded-xl">
              <Typography color="#A88B7E" size={12}>Completed</Typography>
              <Typography color="#FFF" variant="bold" size={16} className="mt-0.5">24</Typography>
            </View>
          </View>
        </View>

        {/* Quick Stats Grid */}
        <View className="px-6 mb-8">
          <View className="flex-row gap-3">
            <View className="flex-1 bg-white p-4 rounded-2xl border border-border-color">
              <View className="w-10 h-10 rounded-xl bg-primary/10 items-center justify-center mb-3">
                <Users size={20} color="#BBAEA5" />
              </View>
              <Typography variant="bold" size={18}>12</Typography>
              <Typography size={12} color="#6B6B6B">Active Clients</Typography>
            </View>

            <View className="flex-1 bg-white p-4 rounded-2xl border border-border-color">
              <View className="w-10 h-10 rounded-xl bg-green-50 items-center justify-center mb-3">
                <TrendingUp size={20} color="#10B981" />
              </View>
              <Typography variant="bold" size={18}>92%</Typography>
              <Typography size={12} color="#6B6B6B">Rating</Typography>
            </View>
          </View>
        </View>

        {/* Recent Orders Section */}
        <View className="px-6 pb-20">
          <View className="flex-row justify-between items-center mb-5">
            <Typography variant="bold" size={20}>Recent Requests</Typography>
            <TouchableOpacity className="flex-row items-center">
              <Typography color="#BBAEA5" size={14} variant="bold">View All</Typography>
              <ChevronRight size={16} color="#BBAEA5" />
            </TouchableOpacity>
          </View>

          {MOCK_ORDERS.map(order => (
            <FreelancerOrderCard
              key={order.id}
              order={order}
              onPress={() => handleOrderPress(order)}
            />
          ))}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        className="absolute bottom-8 right-6 w-16 h-16 rounded-full bg-[#1A1A1A] items-center justify-center"
      >
        <Plus size={28} color="#FFF" />
      </TouchableOpacity>

      <FreelancerBottomSheet
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        order={selectedOrder}
      />
    </View>
  );
};

export default FreelancerDashboard;
