import React, { useRef, useState, useEffect } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet, Keyboard, Platform, InputAccessoryView, Button } from "react-native";
import { moderateScale } from "react-native-size-matters";
import Typography from "./Typography";

interface OtpInputProps {
  code: string;
  setCode: (code: string) => void;
  maximumLength?: number;
  editable?: boolean;
}

const OtpInput: React.FC<OtpInputProps> = ({ 
  code, 
  setCode, 
  maximumLength = 6,
  editable = true
}) => {
  const inputRef = useRef<TextInput>(null);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const boxArray = new Array(maximumLength).fill(0);

  useEffect(() => {
    // Auto-focus on mount
    if (editable) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, []);

  const handlePress = () => {
    if (editable) {
      inputRef.current?.focus();
    }
  };

  const boxDigit = (_: any, index: number) => {
    const emptyInput = "";
    const digit = code[index] || emptyInput;

    const isCurrentDigit = index === code.length;
    const isLastDigit = index === maximumLength - 1;
    const isCodeFull = code.length === maximumLength;

    // A box is "focused" if it's the next one to be filled, 
    // or if the code is full and it's the last box.
    const isBoxActive = isInputFocused && (isCurrentDigit || (isLastDigit && isCodeFull));

    return (
      <View 
        key={index} 
        className={`w-11 h-14 bg-white rounded-2xl items-center justify-center border-2 ${
          isBoxActive && editable 
            ? "border-[#BBAEA5]" 
            : digit 
              ? "border-[#BBAEA5]/30" 
              : "border-[#E5E5E5]"
        } ${!editable ? "opacity-50" : ""}`}
      >
        <Typography variant="bold" size={22} color={digit ? "#0B0B0B" : "#BBAEA5"}>
          {digit}
        </Typography>
        {isBoxActive && !isCodeFull && (
          <View className="absolute bottom-3 w-4 h-0.5 bg-[#BBAEA5] rounded-full" />
        )}
      </View>
    );
  };

  return (
    <View className="items-center justify-center w-full">
      <TouchableOpacity 
        className="flex-row justify-between w-full px-2" 
        activeOpacity={1} 
        onPress={handlePress}
        disabled={!editable}
      >
        {boxArray.map(boxDigit)}
      </TouchableOpacity>
      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={(text) => {
          // Only allow numbers
          const numericValue = text.replace(/[^0-9]/g, "");
          setCode(numericValue);
        }}
        maxLength={maximumLength}
        keyboardType="number-pad"
        editable={editable}
        onFocus={() => setIsInputFocused(true)}
        onBlur={() => setIsInputFocused(false)}
        style={styles.hiddenInput}
        inputAccessoryViewID="otpDone"
      />
      {Platform.OS === "ios" && (
        <InputAccessoryView nativeID="otpDone">
          <View style={styles.accessory}>
            <Button
              onPress={() => Keyboard.dismiss()}
              title="Done"
              color="#BBAEA5"
            />
          </View>
        </InputAccessoryView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  hiddenInput: {
    position: "absolute",
    width: 1,
    height: 1,
    opacity: 0,
  },
  accessory: {
    width: "100%",
    height: 45,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: "#EEE",
  },
});

export default OtpInput;
