import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { ChevronRight, ChevronDown } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface FAQItemProps {
  question: string;
  answer: string;
  isLast?: boolean;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isLast }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <View className={`${!isLast ? "border-b border-[#E5DCD5]" : ""}`}>
      <TouchableOpacity 
        activeOpacity={0.7}
        onPress={() => setExpanded(!expanded)}
        className="flex-row items-center justify-between py-4"
      >
        <View className="flex-1 pr-4">
          <Typography variant="bold" size={15} color="#2D2D2D">
            {question}
          </Typography>
        </View>
        {expanded ? (
          <ChevronDown size={18} color="#BBAEA5" strokeWidth={2} />
        ) : (
          <ChevronRight size={18} color="#BBAEA5" strokeWidth={2} />
        )}
      </TouchableOpacity>
      
      {expanded && (
        <View className="pb-4 pr-2">
          <Typography variant="regular" size={14} color="#555555" className="leading-5">
            {answer}
          </Typography>
        </View>
      )}
    </View>
  );
};

export default FAQItem;
