import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { ShieldCheck, Camera, Info } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface IdentityVerificationProps {
  image: string | null;
  setImage: (image: string | null) => void;
  onTakePhoto: () => void;
}

const IdentityVerification: React.FC<IdentityVerificationProps> = ({ image, setImage, onTakePhoto }) => {
  return (
    <View className="mt-8 px-4">
      <View className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex-row items-start mb-6">
        <ShieldCheck size={18} color="#2563EB" className="mt-0.5" />
        <View className="ml-3 flex-1">
          <Typography variant="semibold" size={14} color="#1E40AF">Safety & Security</Typography>
          <Typography size={12} color="#1E40AF" className="mt-1 leading-5">
            To ensure a safe environment for both you and our freelance specialists, we require a clear photo of the customer for identity verification.
          </Typography>
        </View>
      </View>

      <View className="flex-row items-center justify-between mb-4">
        <Typography variant="semibold" size={17}>Security Verification</Typography>
        <View className="bg-primary/20 px-2 py-1 rounded-full">
          <Typography size={10} color="#BBAEA5" variant="semibold">MANDATORY</Typography>
        </View>
      </View>

      <Typography size={13} color="#6B6B6B" className="mb-4">
        Please take a clear photo of yourself. This will only be shared with the specialist assigned to your booking.
      </Typography>

      <TouchableOpacity 
        activeOpacity={0.8}
        className="w-full h-56 bg-white rounded-2xl border-2 border-dashed border-[#E5DCD5] items-center justify-center overflow-hidden"
        onPress={onTakePhoto}
      >
        {image ? (
          <View className="w-full h-full">
            <Image source={{ uri: image }} style={{ width: "100%", height: "100%" }} contentFit="cover" />
            <View className="absolute bottom-4 left-4 right-4 bg-black/60 py-3 rounded-xl items-center">
              <Typography color="#FFFFFF" size={12} variant="medium">Identity Verified ✓</Typography>
            </View>
            <TouchableOpacity 
              className="absolute top-2 right-2 bg-white p-2 rounded-full border border-[#E5DCD5]"
              onPress={() => setImage(null)}
            >
              <Camera size={16} color="#0B0B0B" />
            </TouchableOpacity>
          </View>
        ) : (
          <View className="items-center px-8">
            <View className="w-16 h-16 bg-[#F7F4F2] rounded-full items-center justify-center mb-4 border border-[#E5DCD5]">
              <Camera size={28} color="#BBAEA5" />
            </View>
            <Typography size={14} color="#0B0B0B" variant="semibold">Open Camera</Typography>
            <Typography size={12} color="#6B6B6B" className="mt-1 text-center">
              Tap to verify your identity for safety
            </Typography>
          </View>
        )}
      </TouchableOpacity>

      <View className="flex-row items-center mt-4 bg-white p-3 rounded-xl border border-[#E5DCD5]">
        <Info size={14} color="#6B6B6B" />
        <Typography size={11} color="#6B6B6B" className="ml-2 flex-1">
          Your photo is encrypted and stored securely.
        </Typography>
      </View>
    </View>
  );
};

export default IdentityVerification;
