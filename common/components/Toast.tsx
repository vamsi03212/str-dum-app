import { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, TouchableOpacity } from "react-native";
import { useToastStore } from "../hooks/useToastStore";
import Typography from "./Typography";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react-native";

const Toast = () => {
  const { visible, message, type, title, hide } = useToastStore();
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: -100,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  if (!visible && opacity._value === 0) return null;

  const getIcon = () => {
    switch (type) {
      case "success": return <CheckCircle2 size={20} color="#10B981" />;
      case "error": return <AlertCircle size={20} color="#EF4444" />;
      default: return <Info size={20} color="#3B82F6" />;
    }
  };

  const getBorderColor = () => {
    switch (type) {
      case "success": return "border-[#10B981]";
      case "error": return "border-[#EF4444]";
      default: return "border-[#3B82F6]";
    }
  };

  return (
    <Animated.View 
      style={[
        styles.container, 
        { opacity, transform: [{ translateY }] }
      ]}
      className={`absolute top-12 left-4 right-4 bg-white p-4 rounded-md border-l-4 ${getBorderColor()} z-[9999] flex-row items-center`}
    >
      <View className="mr-3">
        {getIcon()}
      </View>
      <View className="flex-1">
        <Typography variant="semibold" size={14}>{title}</Typography>
        <Typography size={12} color="#6B6B6B" className="mt-0.5">{message}</Typography>
      </View>
      <TouchableOpacity onPress={hide} className="ml-2">
        <X size={18} color="#9BA4B4" />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    // No shadows as per project rules
  },
});

export default Toast;
