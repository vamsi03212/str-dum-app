import { Tabs } from "expo-router";
import { LayoutDashboard, Calendar, User, MessageCircle } from "lucide-react-native";
import { Platform } from "react-native";

export default function FreelancerLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#8B7361",
        tabBarInactiveTintColor: "#6B6B6B",
        tabBarLabelStyle: {
          fontFamily: "Poppins-Medium",
          fontSize: 11,
          paddingBottom: 5,
        },
        tabBarStyle: {
          backgroundColor: "#F7F4F2",
          borderTopWidth: 1,
          borderTopColor: "#E5E5E5",
          height: Platform.OS === "ios" ? 80 : 70,
          paddingTop: 10,
          paddingBottom: Platform.OS === "ios" ? 20 : 5,
          elevation: 0,
          shadowOpacity: 0,
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color }) => <LayoutDashboard size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: "Bookings",
          tabBarIcon: ({ color }) => <Calendar size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: "Messages",
          tabBarIcon: ({ color }) => <MessageCircle size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <User size={22} color={color} />,
        }}
      />
    </Tabs>
  );
}
