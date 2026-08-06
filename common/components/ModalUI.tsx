import React, { ReactNode } from "react";
import { Modal, Pressable, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ModalUIProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  bgColor?: string;
  padding?: number;
  isBottomSheet?: boolean;
  height?: number;
  maxHeight?: number;
}

export interface BaseModalProps {
  open: boolean;
  onClose: () => void;
}

const ModalUI: React.FC<ModalUIProps> = ({
  open,
  onClose,
  children,
  bgColor = "#FFFFFF",
  padding = 24,
  isBottomSheet = false,
  height,
  maxHeight,
}) => {
  const insets = useSafeAreaInsets();
  const overlayStyle: ViewStyle = isBottomSheet
    ? { justifyContent: "flex-end", alignItems: "center" }
    : { justifyContent: "center", alignItems: "center" };

  const containerStyle: ViewStyle = {
    backgroundColor: bgColor,
    padding,
    ...(height ? { height } : {}),
    ...(maxHeight ? { maxHeight } : {}),
  };

  return (
    <Modal
      animationType={isBottomSheet ? "slide" : "fade"}
      transparent
      visible={open}
      onRequestClose={onClose}
      statusBarTranslucent={false}
    >
      <View className="flex-1 bg-black/50" style={overlayStyle}>
        {/* Background press to close */}
        <Pressable
          onPress={onClose}
          className="absolute inset-0"
        />
        {/* Modal content - No Shadows, Custom Radius */}
        <View 
          className={`overflow-hidden ${
            isBottomSheet 
              ? "w-full rounded-t-3xl" 
              : "w-[85%] rounded-xl"
          }`}
          style={{
            ...containerStyle,
            ...(isBottomSheet ? { paddingBottom: Math.max(insets.bottom, 12) } : {})
          }}
        >
          {children}
        </View>
      </View>
    </Modal>
  );
};

export default ModalUI;
