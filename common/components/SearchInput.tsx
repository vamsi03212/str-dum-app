import { Search, SlidersHorizontal } from "lucide-react-native";
import React from "react";
import { TextInput, TextInputProps, View, TouchableOpacity } from "react-native";
import { moderateScale } from "react-native-size-matters";

interface SearchInputProps extends TextInputProps {
  onFilterPress?: () => void;
  containerClassName?: string;
  verticalPadding?: number;
  horizontalPadding?: number;
}

const SearchInput: React.FC<SearchInputProps> = ({
  onFilterPress,
  containerClassName = "",
  verticalPadding = 10,
  horizontalPadding = 20,
  ...props
}) => {
  return (
    <View
      className={`flex-row items-center bg-white border border-[#E5DCD5] rounded-full ${containerClassName}`}
      style={{ paddingHorizontal: horizontalPadding }}
    >
      <Search size={20} color="#6B6B6B" strokeWidth={1.5} />
      <TextInput
        className="flex-1 ml-3 font-inter text-[#0B0B0B]"
        placeholderTextColor="#999"
        style={{
          fontSize: moderateScale(14),
          paddingVertical: verticalPadding,
          textAlignVertical: "center",
        }}
        {...props}
      />
      {onFilterPress && (
        <TouchableOpacity 
          onPress={onFilterPress}
          activeOpacity={0.7}
          className="ml-2"
        >
          <SlidersHorizontal size={20} color="#6B6B6B" strokeWidth={1.5} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SearchInput;
