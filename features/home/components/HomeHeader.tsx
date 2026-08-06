import React, { useState } from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import { useNavigation, useRouter } from "expo-router";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import IconButton from "@/common/components/IconButton";
import Typography from "@/common/components/Typography";
import ServiceSwitchModal from "./ServiceSwitchModal";

const HomeHeader = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const router = useRouter();
  const [isSwitchOpen, setIsSwitchOpen] = useState(false);

  return (
    <View className="px-4 py-2 bg-[#F7F4F2]">
      <View className="flex-row justify-between items-center">
        <IconButton
          icon="Menu"
          onPress={() => navigation.openDrawer()}
          size={24}
        />

        <View className="items-center">
          <Image
            source={require("@/assets/logos/stryk-logo-transparent.svg")}
            style={{ width: 110, height: 26 }}
            contentFit="contain"
          />
          <Typography
            variant="regular"
            size={8}
            className="tracking-[3px] text-[#6B6B6B] uppercase mt-0.5"
          >
            Beauty Everywhere
          </Typography>
        </View>

        <View className="relative">
          <IconButton
            icon="Bell"
            onPress={() => router.push("/(root)/notifications")}
            size={24}
          />
          <View className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#8B7361] rounded-full border border-[#F7F4F2]" />
        </View>
      </View>
    </View>
  );
};

export default HomeHeader;

