import React from "react";
import { View } from "react-native";
import Typography from "@/common/components/Typography";

interface PaymentSummaryProps {
  price: number;
  tax: number;
  discount: number;
  total: number;
}

const PaymentSummary: React.FC<PaymentSummaryProps> = ({ price, tax, discount, total }) => {
  return (
    <View className="px-4 py-4">
      <View className="bg-white p-5 rounded-3xl border border-[#E5DCD5]">
        <Typography variant="bold" size={17} className="mb-4">Order Summary</Typography>
        
        <View className="gap-3">
          <View className="flex-row justify-between">
            <Typography size={14} color="#6B6B6B">Service Price</Typography>
            <Typography variant="semibold" size={14}>${price.toFixed(2)}</Typography>
          </View>
          <View className="flex-row justify-between">
            <Typography size={14} color="#6B6B6B">Tax & Fees</Typography>
            <Typography variant="semibold" size={14}>${tax.toFixed(2)}</Typography>
          </View>
          {discount > 0 && (
            <View className="flex-row justify-between">
              <Typography size={14} color="#6B6B6B">Discount</Typography>
              <Typography variant="semibold" size={14} color="#4ADE80">-${discount.toFixed(2)}</Typography>
            </View>
          )}
        </View>

        <View className="mt-4 pt-4 border-t border-[#F7F4F2] flex-row justify-between items-center">
          <Typography variant="bold" size={16}>Total Pay</Typography>
          <Typography variant="bold" size={20} color="#0B0B0B">${total.toFixed(2)}</Typography>
        </View>
      </View>
    </View>
  );
};

export default PaymentSummary;
