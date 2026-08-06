import React, { useState, useCallback } from "react";
import { View, StatusBar } from "react-native";

// Components
import SuccessAnimation from "@/features/salon/components/SuccessAnimation";
import ConfirmationHero from "@/features/salon/components/ConfirmationHero";
import ConfirmationDetails from "@/features/salon/components/ConfirmationDetails";

const SalonConfirmation = () => {
  const [phase, setPhase] = useState<1 | 2>(1);

  const handleTransition = useCallback(() => {
    setTimeout(() => {
      setPhase(2);
    }, 2600);
  }, []);

  return (
    <View className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="dark-content" backgroundColor="#F7F4F2" />
      
      {phase === 1 ? (
        <View className="flex-1 items-center justify-center">
          {/* Ambient blobs */}
          <View pointerEvents="none" className="absolute inset-0">
            <View className="absolute -top-[60px] -right-[40px] w-[220px] h-[220px] bg-stone-400 rounded-full opacity-[0.07]" />
            <View className="absolute bottom-[100px] -left-[60px] w-[260px] h-[260px] bg-stone-400 rounded-full opacity-[0.05]" />
          </View>

          <SuccessAnimation onComplete={handleTransition} />
          <ConfirmationHero />
        </View>
      ) : (
        <ConfirmationDetails />
      )}
    </View>
  );
};

export default SalonConfirmation;