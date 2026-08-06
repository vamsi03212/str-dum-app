import React, { useState } from "react";
import { View, ScrollView, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import { CreditCard, Smartphone, Wallet, ShieldCheck } from "lucide-react-native";
import Typography from "@/common/components/Typography";

// Components
import ScreenHeader from "@/common/components/ScreenHeader";
import PaymentSummary from "@/features/salon/components/PaymentSummary";
import PaymentMethodSelection from "@/features/salon/components/PaymentMethodSelection";
import PromoCodeInput from "@/features/salon/components/PromoCodeInput";
import BookingBottomAction from "@/features/salon/components/BookingBottomAction";

const PAYMENT_METHODS = [
  { id: "apple", name: "Apple Pay", icon: Smartphone, color: "#000000" },
  { id: "google", name: "Google Pay", icon: Smartphone, color: "#4285F4" },
  { id: "paypal", name: "PayPal", icon: Wallet, color: "#003087" },
  { id: "card", name: "Credit / Debit Card", icon: CreditCard, color: "#6B6B6B" },
];

const SalonPayment = () => {
  const router = useRouter();
  const [selectedMethod, setSelectedMethod] = useState("apple");
  const [promoCode, setPromoCode] = useState("");

  const handlePayment = () => {
    router.push("/(root)/salon-confirmation");
  };

  return (
    <View className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="dark-content" backgroundColor="#F7F4F2" />

      <ScreenHeader
        onBack={() => router.back()}
        title="Payment Details"
      />

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <PaymentSummary
          price={120.00}
          tax={12.00}
          discount={0}
          total={132.00}
        />

        <PromoCodeInput
          value={promoCode}
          onChange={setPromoCode}
          onApply={() => { }}
        />

        <PaymentMethodSelection
          methods={PAYMENT_METHODS}
          selectedId={selectedMethod}
          onSelect={setSelectedMethod}
        />

        <View className="px-4 mt-4 mb-10">
          <View className="bg-white p-5 rounded-3xl border border-[#E5DCD5] flex-row items-center gap-4">
            <View className="w-10 h-10 bg-[#F7F4F2] rounded-full items-center justify-center">
              <ShieldCheck size={20} color="#BBAEA5" />
            </View>
            <View className="flex-1">
              <Typography variant="semibold" size={14}>Secure Payment</Typography>
              <Typography size={12} color="#6B6B6B">Your payment data is encrypted and secure.</Typography>
            </View>
          </View>
        </View>
      </ScrollView>

      <BookingBottomAction
        onConfirm={handlePayment}
        title="Pay & Confirm"
      />
    </View>
  );
};

export default SalonPayment;
