import React from "react";
import { View, ScrollView, TouchableOpacity, StatusBar, Switch } from "react-native";
import { 
  ArrowLeft, 
  User, 
  Bell, 
  Shield, 
  Globe, 
  Moon,
  ChevronRight,
  Info,
  CircleHelp
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Typography from "@/common/components/Typography";

const SettingsItem = ({ 
  icon: Icon, 
  title, 
  value, 
  isSwitch, 
  onPress 
}: { 
  icon: any, 
  title: string, 
  value?: string, 
  isSwitch?: boolean,
  onPress?: () => void 
}) => (
  <TouchableOpacity 
    onPress={onPress}
    disabled={isSwitch}
    className="flex-row items-center py-3.5 border-b border-border-color"
  >
    <View className="w-9 h-9 rounded-md bg-secondary/5 items-center justify-center">
      <Icon size={18} color="#BBAEA5" />
    </View>
    <Typography variant="semibold" size={15} className="ml-4 flex-1">{title}</Typography>
    {isSwitch ? (
      <Switch 
        trackColor={{ false: "#ECE7E1", true: "#BBAEA5" }}
        thumbColor="#FFFFFF"
      />
    ) : (
      <View className="flex-row items-center">
        {value && <Typography size={13} color="#6B6B6B" className="mr-2">{value}</Typography>}
        <ChevronRight size={18} color="#BBAEA5" />
      </View>
    )}
  </TouchableOpacity>
);

const Settings = () => {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />
      
      <SafeAreaView edges={["top"]} className="bg-white">
        <View className="flex-row items-center px-4 py-4">
          <TouchableOpacity 
            onPress={() => router.navigate("/explore")}
            className="w-10 h-10 items-center justify-center rounded-full border border-border-color"
          >
            <ArrowLeft size={20} color="#0B0B0B" />
          </TouchableOpacity>
          <Typography variant="semibold" size={18} className="flex-1 text-center mr-10">
            Settings
          </Typography>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-4">
        <View className="mt-4">
          <Typography variant="semibold" size={15} color="#2D2D2D" className="mb-4">Account</Typography>
          <SettingsItem icon={User} title="Edit Profile" onPress={() => router.push("/profile")} />
          <SettingsItem icon={Shield} title="Security & Password" />
          <SettingsItem icon={Globe} title="Language" value="English" />
        </View>

        <View className="mt-8">
          <Typography variant="semibold" size={15} color="#2D2D2D" className="mb-4">Preferences</Typography>
          <SettingsItem icon={Bell} title="Push Notifications" isSwitch={true} />
          <SettingsItem icon={Moon} title="Dark Mode" isSwitch={true} />
        </View>

        <View className="mt-8 mb-10">
          <Typography variant="semibold" size={15} color="#2D2D2D" className="mb-4">Support</Typography>
          <SettingsItem icon={CircleHelp} title="Help Center" onPress={() => router.push("/(root)/help")} />
          <SettingsItem icon={Info} title="Terms & Privacy" />
        </View>
      </ScrollView>
    </View>
  );
};

export default Settings;
