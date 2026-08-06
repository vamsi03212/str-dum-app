import React from "react";
import { View, TouchableOpacity } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Typography from "@/common/components/Typography";

interface ScreenHeaderProps {
  onBack: () => void;
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  rightIcon?: any;
  onRightPress?: () => void;
  useSafeArea?: boolean;
  centerTitle?: boolean;
}

const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  onBack,
  title,
  subtitle,
  showBackButton = true,
  rightIcon: RightIcon,
  onRightPress,
  useSafeArea = true,
  centerTitle = true
}) => {
  const Container = useSafeArea ? SafeAreaView : View;

  return (
    <Container edges={["top"]} className="bg-[#F7F4F2] border-b border-[#E5DCD5]">
      <View className="flex-row items-center px-4 py-3">
        {showBackButton && (
          <TouchableOpacity
            onPress={onBack}
            className="w-10 h-10 items-center justify-center rounded-full bg-[#ECE7E1] mr-4"
          >
            <ArrowLeft size={18} color="#0B0B0B" strokeWidth={1.8} />
          </TouchableOpacity>
        )}
        <View className={`flex-1 ${centerTitle ? "items-center" : ""}`}>
          <Typography
            variant="bold"
            size={subtitle ? 18 : 20}
            className="text-[#0B0B0B] leading-tight"
            numberOfLines={1}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="medium" size={12} className="text-[#6B6B6B] mt-0.5">
              {subtitle}
            </Typography>
          )}
        </View>
        {RightIcon && typeof RightIcon !== 'function' ? (
          <TouchableOpacity
            onPress={onRightPress}
            className="w-10 h-10 items-center justify-center rounded-full bg-[#ECE7E1] ml-4"
          >
            <RightIcon size={18} color="#0B0B0B" strokeWidth={1.8} />
          </TouchableOpacity>
        ) : (RightIcon && typeof RightIcon === 'function' && RightIcon() !== null) ? (
          <TouchableOpacity
            onPress={onRightPress}
            className="w-10 h-10 items-center justify-center rounded-full bg-[#ECE7E1] ml-4"
          >
            <RightIcon size={18} color="#0B0B0B" strokeWidth={1.8} />
          </TouchableOpacity>
        ) : (showBackButton || centerTitle) ? (
          <View className="w-10 h-10 ml-4" />
        ) : null}
      </View>
    </Container>
  );
};

export default ScreenHeader;
