import { Tabs } from "expo-router";
import { Store, Calendar, User, Settings } from "lucide-react-native";
import { Platform } from "react-native";

export default function VendorLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#1A1A1A",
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
          title: "My Salon",
          tabBarIcon: ({ color }) => <Store size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="appointments"
        options={{
          title: "Appointments",
          tabBarIcon: ({ color }) => <Calendar size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="team"
        options={{
          title: "Team",
          tabBarIcon: ({ color }) => <User size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color }) => <Settings size={22} color={color} />,
        }}
      />
    </Tabs>
  );
}
