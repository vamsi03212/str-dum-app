import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import CustomDrawer from "@/common/components/CustomDrawer";

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{ headerShown: false }}
        drawerContent={(props) => <CustomDrawer {...props} />}
      >
        <Drawer.Screen
          name="index"
          options={{
            drawerItemStyle: { display: 'none' },
          }}
        />
        <Drawer.Screen
          name="explore"
          options={{
            drawerItemStyle: { display: 'none' },
            title: "Explore",
          }}
        />
        <Drawer.Screen
          name="my-bookings"
          options={{
            drawerItemStyle: { display: 'none' },
            title: "My Bookings",
          }}
        />
        <Drawer.Screen
          name="profile"
          options={{
            drawerItemStyle: { display: 'none' },
            title: "Profile",
          }}
        />
        <Drawer.Screen
          name="favorites"
          options={{
            drawerItemStyle: { display: 'none' },
            title: "Favorites",
          }}
        />
        <Drawer.Screen
          name="notifications"
          options={{
            drawerItemStyle: { display: 'none' },
            title: "Notifications",
          }}
        />
        <Drawer.Screen
          name="help"
          options={{
            drawerItemStyle: { display: 'none' },
            title: "Help & Support",
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
