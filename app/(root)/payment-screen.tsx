import React from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import { 
  ArrowLeft, 
  Star, 
  CreditCard,
  Lock,
  Check
} from "lucide-react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Typography from "@/common/components/Typography";
import { SafeAreaView } from "react-native-safe-area-context";
import { useBookingStore } from "@/features/booking/hooks/useBookingStore";
import Input from "@/common/components/Input";

const paymentSchema = z.object({
  cardNumber: z.string().min(16, "Invalid card number"),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Invalid expiry"),
  cvv: z.string().min(3, "Invalid CVV"),
  saveCard: z.boolean().optional(),
});

type PaymentForm = z.infer<typeof paymentSchema>;

const PaymentScreen = () => {
  const router = useRouter();
  const { selectedService } = useBookingStore();

  const { control, handleSubmit, formState: { errors } } = useForm<PaymentForm>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      saveCard: true
    }
  });

  const onSubmit = (data: PaymentForm) => {
    console.log(data);
    router.push("/(root)/confirmation-screen");
  };

  return (
    <View className="flex-1 bg-white">
      <SafeAreaView edges={["top"]} className="bg-white">
        <View className="flex-row items-center px-4 py-4">
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color="#0B0B0B" />
          </TouchableOpacity>
          <Typography variant="semibold" size={18} className="flex-1 text-center mr-6">
            Review and Pay
          </Typography>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Summary Card */}
        <View className="mx-4 mt-4 bg-[#F9F5F2] rounded-3xl border border-[#E5DCD5] overflow-hidden">
          <View className="p-4 flex-row items-center border-b border-[#E5DCD5]">
            <View className="w-16 h-16 rounded-full overflow-hidden border border-white">
              <Image 
                source={{ uri: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=400&auto=format&fit=crop" }} 
                style={{ width: "100%", height: "100%" }} 
              />
            </View>
            <View className="ml-3 flex-1">
              <Typography variant="semibold" size={16}>Sandy Müller</Typography>
              <Typography color="#6B6B6B" size={12}>Hairstylist · Zurich</Typography>
              <View className="flex-row items-center mt-1">
                <Star size={12} color="#FFD700" fill="#FFD700" />
                <Typography variant="semibold" size={11} className="ml-1">4.9</Typography>
                <Typography color="#6B6B6B" size={11} className="ml-1">(128 reviews)</Typography>
              </View>
            </View>
          </View>

          <View className="p-4 gap-3">
            <View className="flex-row justify-between items-center">
              <View>
                <Typography variant="semibold" size={14}>Women's Haircut</Typography>
                <Typography size={12} color="#6B6B6B">45 mins</Typography>
              </View>
              <Typography variant="semibold" size={14}>CHF 49</Typography>
            </View>

            <View className="h-[1px] bg-[#E5DCD5]" />

            <View className="flex-row justify-between items-center">
              <Typography size={14} color="#6B6B6B">Subtotal</Typography>
              <Typography variant="semibold" size={14}>CHF 49</Typography>
            </View>

            <View className="flex-row justify-between items-center">
              <Typography variant="semibold" size={16}>Total</Typography>
              <Typography variant="semibold" size={18}>CHF 49</Typography>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <View className="mt-8 px-4">
          <Typography variant="semibold" size={16} className="mb-4">Payment Method</Typography>
          
          <View className="bg-white rounded-3xl border border-[#F0F0F0] p-4">
            <View className="flex-row justify-between items-center mb-4">
              <View className="flex-row items-center bg-[#F9F5F2] px-3 py-2 rounded-xl">
                <CreditCard size={18} color="#A88B7E" />
                <Typography variant="medium" size={14} className="ml-2">Card</Typography>
              </View>
              <View className="flex-row gap-1">
                <View className="w-8 h-5 bg-[#F0F0F0] rounded" />
                <View className="w-8 h-5 bg-[#F0F0F0] rounded" />
              </View>
            </View>

            <View className="gap-4">
              <Controller
                control={control}
                name="cardNumber"
                render={({ field: { onChange, value } }) => (
                  <Input 
                    placeholder="Card number"
                    keyboardType="numeric"
                    maxLength={16}
                    value={value}
                    onChangeText={onChange}
                    error={errors.cardNumber?.message}
                    containerClassName="h-12"
                  />
                )}
              />
              
              <View className="flex-row gap-4">
                <View className="flex-1">
                  <Controller
                    control={control}
                    name="expiry"
                    render={({ field: { onChange, value } }) => (
                      <Input 
                        placeholder="MM/YY"
                        keyboardType="numeric"
                        maxLength={5}
                        value={value}
                        onChangeText={(text) => {
                          if (text.length === 2 && value?.length === 1) text += "/";
                          onChange(text);
                        }}
                        error={errors.expiry?.message}
                        containerClassName="h-12"
                      />
                    )}
                  />
                </View>
                <View className="flex-1">
                  <Controller
                    control={control}
                    name="cvv"
                    render={({ field: { onChange, value } }) => (
                      <Input 
                        placeholder="CVV"
                        keyboardType="numeric"
                        maxLength={3}
                        secureTextEntry
                        value={value}
                        onChangeText={onChange}
                        error={errors.cvv?.message}
                        containerClassName="h-12"
                      />
                    )}
                  />
                </View>
              </View>

              <Controller
                control={control}
                name="saveCard"
                render={({ field: { onChange, value } }) => (
                  <TouchableOpacity 
                    onPress={() => onChange(!value)}
                    className="flex-row items-center mt-2"
                  >
                    <View className={`w-5 h-5 rounded border ${value ? "bg-[#BFA695] border-[#BFA695]" : "border-[#D9D9D9]"} items-center justify-center mr-2`}>
                      {value && <Check size={14} color="white" />}
                    </View>
                    <Typography size={13} color="#6B6B6B">Securely save card</Typography>
                  </TouchableOpacity>
                )}
              />
            </View>
          </View>
        </View>

        {/* Footer info */}
        <View className="mt-8 px-4 items-center gap-4 mb-32">
          <TouchableOpacity 
            onPress={handleSubmit(onSubmit)}
            className="bg-[#2D2D2D] w-full py-4 rounded-2xl items-center"
          >
            <Typography color="#FFFFFF" variant="semibold" size={16}>Confirm & Pay</Typography>
          </TouchableOpacity>
          <View className="flex-row items-center">
            <Lock size={14} color="#6B6B6B" />
            <Typography size={12} color="#6B6B6B" className="ml-2">Payment is encrypted and secure</Typography>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default PaymentScreen;
