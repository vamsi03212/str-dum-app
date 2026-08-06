import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { CreditCard, Lock, X } from 'lucide-react-native';
import ModalUI from '@/common/components/ModalUI';
import Typography from '@/common/components/Typography';

interface Props {
  open: boolean;
  amount: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const DummyPaymentSheet = ({ open, amount, onClose, onSuccess }: Props) => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [isPaying, setIsPaying] = useState(false);

  const formatCard = (val: string) =>
    val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  };

  const handlePay = () => {
    setIsPaying(true);
    // Dummy: simulate 1.5s payment processing then succeed
    setTimeout(() => {
      setIsPaying(false);
      setCardNumber('');
      setExpiry('');
      setCvv('');
      onSuccess();
    }, 1500);
  };

  const isValid = cardNumber.replace(/\s/g, '').length === 16 && expiry.length === 5 && cvv.length >= 3;

  return (
    <ModalUI open={open} onClose={onClose} isBottomSheet padding={0}>
      <View className="bg-white rounded-t-3xl pt-6 px-6 pb-10">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <View className="flex-row items-center gap-2">
            <Lock size={16} color="#0B0B0B" />
            <Typography variant="bold" size={18} className="text-black ml-2">Secure Payment</Typography>
          </View>
          <TouchableOpacity onPress={onClose} className="p-2 bg-gray-100 rounded-full">
            <X size={20} color="#6B6B6B" />
          </TouchableOpacity>
        </View>

        {/* Amount */}
        <View className="bg-[#F7F4F2] rounded-2xl px-4 py-3 mb-6 flex-row justify-between items-center">
          <Typography variant="medium" size={14} className="text-[#6B6B6B]">Amount due</Typography>
          <Typography variant="bold" size={18} className="text-black">{amount}</Typography>
        </View>

        {/* Card Number */}
        <Typography variant="semibold" size={13} className="text-black mb-2">Card number</Typography>
        <View className="flex-row items-center border border-[#E5E5E5] rounded-2xl px-4 mb-4 h-14">
          <CreditCard size={18} color="#BBAEA5" />
          <TextInput
            className="flex-1 ml-3 text-black"
            placeholder="1234 5678 9012 3456"
            placeholderTextColor="#BBAEA5"
            keyboardType="numeric"
            value={cardNumber}
            onChangeText={(v) => setCardNumber(formatCard(v))}
            maxLength={19}
          />
        </View>

        {/* Expiry + CVV */}
        <View className="flex-row gap-4 mb-8">
          <View className="flex-1">
            <Typography variant="semibold" size={13} className="text-black mb-2">Expiry</Typography>
            <TextInput
              className="border border-[#E5E5E5] rounded-2xl px-4 h-14 text-black"
              placeholder="MM/YY"
              placeholderTextColor="#BBAEA5"
              keyboardType="numeric"
              value={expiry}
              onChangeText={(v) => setExpiry(formatExpiry(v))}
              maxLength={5}
            />
          </View>
          <View className="flex-1">
            <Typography variant="semibold" size={13} className="text-black mb-2">CVV</Typography>
            <TextInput
              className="border border-[#E5E5E5] rounded-2xl px-4 h-14 text-black"
              placeholder="123"
              placeholderTextColor="#BBAEA5"
              keyboardType="numeric"
              secureTextEntry
              value={cvv}
              onChangeText={(v) => setCvv(v.replace(/\D/g, '').slice(0, 4))}
              maxLength={4}
            />
          </View>
        </View>

        {/* Pay Button */}
        <TouchableOpacity
          onPress={handlePay}
          disabled={!isValid || isPaying}
          className={`rounded-2xl h-14 items-center justify-center ${isValid && !isPaying ? 'bg-[#0B0B0B]' : 'bg-gray-300'}`}
          activeOpacity={0.85}
        >
          {isPaying ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Typography variant="semibold" size={16} color="#FFFFFF">
              Pay {amount}
            </Typography>
          )}
        </TouchableOpacity>

        <View className="flex-row items-center justify-center mt-4 gap-1">
          <Lock size={11} color="#BBAEA5" />
          <Typography variant="regular" size={11} className="text-[#BBAEA5] ml-1">
            256-bit encrypted · Secured by Stryk
          </Typography>
        </View>
      </View>
    </ModalUI>
  );
};
