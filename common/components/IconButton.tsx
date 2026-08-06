import React from "react";
import { TouchableOpacity, TouchableOpacityProps, ViewStyle } from "react-native";
import * as LucideIcons from "lucide-react-native";

interface IconButtonProps extends TouchableOpacityProps {
  icon: keyof typeof LucideIcons;
  size?: number;
  color?: string;
  containerStyle?: ViewStyle;
  className?: string;
}

const IconButton: React.FC<IconButtonProps> = ({
  icon,
  size = 20,
  color = "#0B0B0B",
  containerStyle,
  className = "",
  ...props
}) => {
  const IconComponent = LucideIcons[icon] as React.ElementType;

  if (!IconComponent) return null;

  return (
    <TouchableOpacity
      className={`justify-center items-center ${className}`}
      style={containerStyle}
      {...props}
    >
      <IconComponent size={size} color={color} />
    </TouchableOpacity>
  );
};

export default IconButton;
