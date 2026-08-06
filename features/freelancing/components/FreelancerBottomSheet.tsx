import React from "react";
import { View, TouchableOpacity } from "react-native";
import ModalUI from "@/common/components/ModalUI";
import Typography from "@/common/components/Typography";
import { X, Phone, MapPin, Calendar, Clock, Check, Trash2 } from "lucide-react-native";
import { FreelancerOrder } from "../types";

interface Props {
  open: boolean;
  onClose: () => void;
  order: FreelancerOrder | null;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
}

const FreelancerBottomSheet = ({ open, onClose, order, onAccept, onReject }: Props) => {
  if (!order) return null;

  return (
    <ModalUI open={open} onClose={onClose} isBottomSheet padding={0}>
      <View className="px-6 py-6">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <Typography variant="bold" size={20}>Order Details</Typography>
          <TouchableOpacity onPress={onClose} className="p-2">
            <X size={20} color="#1A1A1A" />
          </TouchableOpacity>
        </View>

        {/* Customer Info */}
        <View className="flex-row items-center gap-4 mb-6">
          <View className="w-16 h-16 rounded-full bg-secondary/20 items-center justify-center">
            <Typography variant="bold" size={24}>{order.customerName.charAt(0)}</Typography>
          </View>
          <View className="flex-1">
            <Typography variant="bold" size={18}>{order.customerName}</Typography>
            <View className="flex-row items-center gap-2 mt-1">
              <Phone size={14} color="#BBAEA5" />
              <Typography size={14} color="#6B6B6B">{order.customerPhone || "Not provided"}</Typography>
            </View>
          </View>
        </View>

        {/* Service Details */}
        <View className="bg-secondary/5 rounded-md p-4 gap-4 mb-8">
          <View className="flex-row justify-between items-center">
            <Typography size={14} color="#6B6B6B">Service</Typography>
            <Typography variant="semibold" size={14}>{order.serviceName}</Typography>
          </View>
          <View className="flex-row justify-between items-center">
            <Typography size={14} color="#6B6B6B">Date & Time</Typography>
            <View className="items-end">
              <Typography variant="semibold" size={14}>{order.date}</Typography>
              <Typography size={12} color="#6B6B6B">{order.time}</Typography>
            </View>
          </View>
          <View className="flex-row justify-between items-center">
            <Typography size={14} color="#6B6B6B">Location</Typography>
            <Typography variant="semibold" size={14} className="text-right flex-1 ml-4" numberOfLines={1}>
              {order.address || "At Salon"}
            </Typography>
          </View>
          <View className="h-[1px] bg-border-color" />
          <View className="flex-row justify-between items-center">
            <Typography variant="bold" size={16}>Total Payout</Typography>
            <Typography variant="bold" size={20}>${order.price}</Typography>
          </View>
        </View>

        {/* Actions */}
        {order.status === "PENDING" ? (
          <View className="flex-row gap-3">
            <TouchableOpacity 
              onPress={() => onReject?.(order.id)}
              className="flex-1 flex-row items-center justify-center py-4 bg-gray-100 rounded-md"
            >
              <Trash2 size={18} color="#EF4444" />
              <Typography variant="semibold" size={16} color="#EF4444" className="ml-2">Reject</Typography>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => onAccept?.(order.id)}
              className="flex-2 flex-row items-center justify-center py-4 bg-primary rounded-md"
            >
              <Check size={18} color="#FFF" />
              <Typography variant="semibold" size={16} color="#FFF" className="ml-2">Accept Order</Typography>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity 
            onPress={onClose}
            className="w-full py-4 bg-[#1A1A1A] rounded-md items-center"
          >
            <Typography variant="semibold" size={16} color="#FFF">Close</Typography>
          </TouchableOpacity>
        )}
      </View>
    </ModalUI>
  );
};

export default FreelancerBottomSheet;
