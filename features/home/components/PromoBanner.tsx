import Typography from "@/common/components/Typography";
import React from "react";
import { Image, TouchableOpacity, View } from "react-native";

interface PromoBannerProps {
  title: string;
  subtitle: string;
  image: string;
  bgColor: string;
}

const PromoBanner: React.FC<PromoBannerProps> = ({
  title,
  subtitle,
  image,
  bgColor,
}) => {
  return (
    <View className="px-4 py-2">
      <View
        className="h-36 rounded-xl overflow-hidden flex-row"
        style={{ backgroundColor: bgColor }}
      >
        {/* Left Side: Content */}
        <View className="flex-1 justify-center pl-6 pr-2">
          <Typography variant="medium" size={18} className="text-white ">
            {title}
          </Typography>
          <Typography size={12} className="text-white/90 mt-1 mb-2">
            {subtitle}
          </Typography>

          <TouchableOpacity
            className="bg-[#F7F4F2] px-3 py-1.5 rounded-md self-start"
            activeOpacity={0.8}
          >
            <Typography variant="semibold" size={13} className="text-text-primary">
              Explore
            </Typography>
          </TouchableOpacity>
        </View>

        {/* Right Side: Image with curved overlap effect */}
        <View className="w-[45%] h-full relative">
          <View
            className="absolute -left-10 top-0 bottom-0 w-20 z-10"
            style={{
              backgroundColor: bgColor,
              borderTopRightRadius: 100,
              borderBottomRightRadius: 100,
              transform: [{ scaleY: 1.5 }]
            }}
          />
          <Image
            source={{ uri: image }}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>
      </View>
    </View>
  );
};

export default PromoBanner;
