import React from "react";
import { Text, TextProps, TextStyle } from "react-native";
import { moderateScale } from "react-native-size-matters";

interface TypographyProps extends TextProps {
  variant?: "regular" | "medium" | "semibold" | "bold";
  size?: number;
  color?: string;
  className?: string;
  style?: TextStyle;
}

const Typography: React.FC<TypographyProps> = ({
  variant = "regular",
  size = 14,
  color,
  className = "",
  style,
  children,
  ...props
}) => {
  const fontMap = {
    regular: "font-inter",
    medium: "font-inter-medium",
    semibold: "font-inter-semibold",
    bold: "font-inter-bold",
  };

  return (
    <Text
      className={`${fontMap[variant]} ${className}`}
      style={[
        {
          fontSize: moderateScale(size),
          color: color,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

export default Typography;
