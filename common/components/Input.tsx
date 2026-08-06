import React from "react";
import { View, TextInput, TextInputProps, Platform, InputAccessoryView, Button, Keyboard } from "react-native";
import { moderateScale } from "react-native-size-matters";
import * as LucideIcons from "lucide-react-native";

interface InputProps extends TextInputProps {
  icon?: keyof typeof LucideIcons;
  containerClassName?: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({
  icon,
  containerClassName = "",
  error,
  ...props
}) => {
  const IconComponent = icon ? (LucideIcons[icon] as React.ElementType) : null;

  return (
    <View className="w-full">
      <View
        className={`flex-row items-center bg-white border border-border-color rounded-xl px-3 ${containerClassName}`}
      >

        {IconComponent && (
          <IconComponent size={18} color="#6B6B6B" className="mr-2" />
        )}
        <TextInput
          className="flex-1 font-inter text-text-primary"
          placeholderTextColor="#6B6B6B"
          style={{ 
            fontSize: moderateScale(14), 
            paddingVertical: 0,
            height: "100%",
            textAlignVertical: "center"
          }}
          inputAccessoryViewID="inputDone"
          {...props}
        />
        {Platform.OS === "ios" && (
          <InputAccessoryView nativeID="inputDone">
            <View className="w-full h-11 flex-row justify-end items-center bg-[#F8F8F8] px-5 border-t border-[#EEE]">
              <Button
                onPress={() => Keyboard.dismiss()}
                title="Done"
              />
            </View>
          </InputAccessoryView>
        )}

      </View>
      {error && (
        <View className="mt-1 ml-1">
          {/* We could use Typography here, but keeping it simple for now */}
          <TextInput editable={false} className="text-red-500 font-inter text-xs" value={error} />
        </View>
      )}
    </View>
  );
};

export default Input;
