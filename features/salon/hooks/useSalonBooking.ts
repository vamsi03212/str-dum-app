import { useState } from "react";
import { useToastStore } from "@/common/hooks/useToastStore";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { SalonService } from "../types";

export const useSalonBooking = (services: string | string[] | undefined, salonName: string | string[] | undefined) => {
  const router = useRouter();
  const selectedServicesList: SalonService[] = services ? JSON.parse(services as string) : [];
  const totalPrice = selectedServicesList.reduce((acc, curr) => acc + parseInt(curr.price), 0);

  const [selectedDate, setSelectedDate] = useState("22");
  const [selectedSpecialist, setSelectedSpecialist] = useState("1");
  const [selectedTime, setSelectedTime] = useState("10:00 AM");
  const [serviceMode, setServiceMode] = useState<"AT_SALON" | "AT_HOME">("AT_SALON");
  const [image, setImage] = useState<string | null>(null);

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== "granted") {
      useToastStore.getState().show({
        type: "error",
        title: "Permission Denied",
        message: "Camera access is needed to verify your identity.",
      });
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      useToastStore.getState().show({
        type: "success",
        title: "Photo Captured",
        message: "Your identity has been verified.",
      });
    }
  };

  const handleConfirm = () => {
    if (serviceMode === "AT_HOME" && !image) {
      useToastStore.getState().show({
        type: "info",
        title: "Security Verification Required",
        message: "Please take a photo of yourself to proceed.",
      });
      return;
    }
    router.push("/(root)/salon-payment");
  };

  return {
    selectedServicesList,
    totalPrice,
    selectedDate,
    setSelectedDate,
    selectedSpecialist,
    setSelectedSpecialist,
    selectedTime,
    setSelectedTime,
    serviceMode,
    setServiceMode,
    image,
    setImage,
    takePhoto,
    handleConfirm,
    salonName: salonName || "Broadway Beauty Bar"
  };
};
