import React, { FC, ReactNode } from "react";
import { ActivityIndicator, View } from "react-native";
import Typography from "./Typography";

interface DataWrapperProps {
  loading: boolean;
  error: string | null;
  children: ReactNode;
  emptyMessage?: string;
  isEmpty?: boolean;
}

const DataWrapper: FC<DataWrapperProps> = ({
  loading,
  error,
  children,
  emptyMessage = "No data found.",
  isEmpty = false,
}) => {
  if (loading) {
    return (
      <View className="flex-1 justify-center items-center py-3">
        <ActivityIndicator size="large" color="#BBAEA5" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center px-3 py-3">
        <Typography variant="medium" className="text-red-500 text-center">
          {error}
        </Typography>
      </View>
    );
  }

  if (isEmpty) {
    return (
      <View className="flex-1 justify-center items-center px-3 py-3">
        <Typography 
          variant="regular" 
          size={14} 
          className="text-text-secondary text-center"
        >
          {emptyMessage}
        </Typography>
      </View>
    );
  }

  return <>{children}</>;
};

export default DataWrapper;
