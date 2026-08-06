import React from "react";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Redirect } from "expo-router";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import FreelancerDashboard from "@/features/freelancing/components/FreelancerDashboard";

const Home = () => {
  const user = useAuthStore((state) => state.user);
  const isFreelancer = user?.role === "FREELANCER";

  if (isFreelancer) {
    return (
      <SafeAreaView className="flex-1 bg-[#F7F4F2]" edges={["top"]}>
        <StatusBar barStyle="dark-content" backgroundColor="#F7F4F2" />
        <FreelancerDashboard />
      </SafeAreaView>
    );
  }

  return <Redirect href="/explore" />;
};

export default Home;
