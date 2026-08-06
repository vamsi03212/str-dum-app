import React, { useState, useEffect, useRef } from "react";
import { View, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import { Image } from "expo-image";
import { ArrowLeft, Share2, Heart } from "lucide-react-native";

interface SalonHeaderProps {
  images: string[];
  onBack: () => void;
  onShare: () => void;
  onHeart: () => void;
}

const { width } = Dimensions.get("window");

const SalonHeader: React.FC<SalonHeaderProps> = ({ images, onBack, onShare, onHeart }) => {
  const scrollRef = useRef<ScrollView>(null);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      const nextIndex = (imageIndex + 1) % images.length;
      setImageIndex(nextIndex);
      scrollRef.current?.scrollTo({
        x: nextIndex * width,
        animated: true,
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [imageIndex, images.length]);

  return (
    <View className="relative">
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const newIndex = Math.round(e.nativeEvent.contentOffset.x / width);
          setImageIndex(newIndex);
        }}
      >
        {images.map((img, i) => (
          <Image
            key={i}
            source={{ uri: img }}
            style={{ width, height: 300 }}
            contentFit="cover"
          />
        ))}
      </ScrollView>

      <View className="absolute top-12 left-4 right-4 flex-row justify-between items-center">
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 bg-white rounded-full items-center justify-center"
        >
          <ArrowLeft size={20} color="#0B0B0B" />
        </TouchableOpacity>

        <View className="flex-row gap-2">
          <TouchableOpacity 
            onPress={onShare}
            className="w-10 h-10 bg-white rounded-full items-center justify-center"
          >
            <Share2 size={20} color="#0B0B0B" />
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={onHeart}
            className="w-10 h-10 bg-white rounded-full items-center justify-center"
          >
            <Heart size={20} color="#0B0B0B" />
          </TouchableOpacity>
        </View>
      </View>

      <View className="absolute bottom-4 left-0 right-0 flex-row justify-center gap-1.5">
        {images.map((_, i) => (
          <View
            key={i}
            className={`w-2 h-2 rounded-md ${i === imageIndex ? 'bg-white' : 'bg-white/50'}`}
          />
        ))}
      </View>
    </View>
  );
};

export default SalonHeader;
