import { Share } from "react-native";

export const useShare = () => {
  const onShare = async (title: string, message: string) => {
    try {
      const result = await Share.share({
        message,
        title,
      });
      return result;
    } catch (error: any) {
      console.error("Error sharing:", error.message);
      return null;
    }
  };

  return { onShare };
};
