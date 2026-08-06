import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Modal,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Animated,
  Text,
} from "react-native";
import {
  X,
  Check,
  Star,
  Scissors,
  Sparkles,
  Hand,
  Smile,
  Zap,
  Palette,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react-native";

const { height } = Dimensions.get("window");

interface FilterModalProps {
  isVisible: boolean;
  onClose: () => void;
  onApply?: (filters: { category: string; sort: string; rating: string; priceRange: string }) => void;
}

const CATEGORIES = [
  { label: "Hair", icon: Scissors },
  { label: "Nails", icon: Hand },
  { label: "Skin", icon: Sparkles },
  { label: "Facial", icon: Smile },
  { label: "Massage", icon: Zap },
  { label: "Makeup", icon: Palette },
];

const SORT_BY = ["Recommended", "Most Popular", "Nearest", "Top Rated"];

const RATINGS = [
  { label: "5.0", stars: 5 },
  { label: "4.0+", stars: 4 },
  { label: "3.0+", stars: 3 },
  { label: "All", stars: 0 },
];

const PRICE_RANGES = ["$1 - $20", "$20 - $50", "$50 - $100", "$100+"];

// ─── Section Title ────────────────────────────────────────────────────────────
const SectionLabel = ({ children }: { children: string }) => (
  <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 14, gap: 8 }}>
    <View style={{ width: 3, height: 16, backgroundColor: "#BBAEA5", borderRadius: 2 }} />
    <Text
      style={{
        fontFamily: "Poppins-SemiBold",
        fontSize: 11,
        color: "#BBAEA5",
        letterSpacing: 2,
        textTransform: "uppercase",
      }}
    >
      {children}
    </Text>
  </View>
);

// ─── Category Chip ────────────────────────────────────────────────────────────
const CategoryChip = ({
  item,
  isActive,
  onPress,
}: {
  item: (typeof CATEGORIES)[0];
  isActive: boolean;
  onPress: () => void;
}) => {
  const Icon = item.icon;
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={{
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "30%",
        paddingVertical: 14,
        borderRadius: 18,
        borderWidth: 1.5,
        borderColor: isActive ? "#BBAEA5" : "#E5E5E5",
        backgroundColor: isActive ? "#BBAEA5" : "#FFFFFF",
        gap: 6,
        shadowColor: isActive ? "#BBAEA5" : "transparent",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: isActive ? 4 : 0,
      }}
    >
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 12,
          backgroundColor: isActive ? "rgba(255,255,255,0.25)" : "#F7F4F2",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={16} color={isActive ? "#FFFFFF" : "#BBAEA5"} strokeWidth={1.8} />
      </View>
      <Text
        style={{
          fontFamily: "Poppins-SemiBold",
          fontSize: 12,
          color: isActive ? "#FFFFFF" : "#6B6B6B",
        }}
      >
        {item.label}
      </Text>
    </TouchableOpacity>
  );
};

// ─── Sort Pill ────────────────────────────────────────────────────────────────
const SortPill = ({
  label,
  isActive,
  onPress,
}: {
  label: string;
  isActive: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.8}
    style={{
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 50,
      borderWidth: 1.5,
      borderColor: isActive ? "#BBAEA5" : "#E5E5E5",
      backgroundColor: isActive ? "#BBAEA5" : "#FFFFFF",
    }}
  >
    <Text
      style={{
        fontFamily: "Poppins-SemiBold",
        fontSize: 13,
        color: isActive ? "#FFFFFF" : "#6B6B6B",
      }}
    >
      {label}
    </Text>
  </TouchableOpacity>
);

// ─── Rating Row ───────────────────────────────────────────────────────────────
const RatingRow = ({
  item,
  isActive,
  onPress,
}: {
  item: (typeof RATINGS)[0];
  isActive: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.8}
    style={{
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 12,
      borderRadius: 14,
      borderWidth: 1.5,
      borderColor: isActive ? "#BBAEA5" : "#E5E5E5",
      backgroundColor: isActive ? "#FDF9F7" : "#FFFFFF",
      gap: 4,
    }}
  >
    {item.stars > 0 ? (
      <View style={{ flexDirection: "row", gap: 1 }}>
        {Array.from({ length: item.stars }).map((_, i) => (
          <Star key={i} size={10} color="#BBAEA5" fill={isActive ? "#BBAEA5" : "#DBD4CE"} />
        ))}
      </View>
    ) : null}
    <Text
      style={{
        fontFamily: "Poppins-SemiBold",
        fontSize: 13,
        color: isActive ? "#BBAEA5" : "#6B6B6B",
      }}
    >
      {item.label}
    </Text>
  </TouchableOpacity>
);

// ─── Price Chip ───────────────────────────────────────────────────────────────
const PriceChip = ({
  label,
  isActive,
  onPress,
}: {
  label: string;
  isActive: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.8}
    style={{
      flex: 1,
      alignItems: "center",
      paddingVertical: 14,
      borderRadius: 18,
      borderWidth: 1.5,
      borderColor: isActive ? "#BBAEA5" : "#E5E5E5",
      backgroundColor: isActive ? "#BBAEA5" : "#FFFFFF",
    }}
  >
    <Text
      style={{
        fontFamily: "Poppins-SemiBold",
        fontSize: 12,
        color: isActive ? "#FFFFFF" : "#6B6B6B",
      }}
    >
      {label}
    </Text>
  </TouchableOpacity>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const FilterModal: React.FC<FilterModalProps> = ({ isVisible, onClose, onApply }) => {
  const [selectedCategory, setSelectedCategory] = useState("Hair");
  const [selectedSort, setSelectedSort] = useState("Recommended");
  const [selectedRating, setSelectedRating] = useState("4.0+");
  const [selectedPrice, setSelectedPrice] = useState("$20 - $50");

  const slideAnim = useRef(new Animated.Value(height)).current;

  useEffect(() => {
    if (isVisible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        damping: 20,
        stiffness: 120,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 260,
        useNativeDriver: true,
      }).start();
    }
  }, [isVisible]);

  const handleReset = () => {
    setSelectedCategory("Hair");
    setSelectedSort("Recommended");
    setSelectedRating("4.0+");
    setSelectedPrice("$20 - $50");
  };

  const handleApply = () => {
    onApply?.({ category: selectedCategory, sort: selectedSort, rating: selectedRating, priceRange: selectedPrice });
    onClose();
  };

  const activeCount = [
    selectedCategory !== "Hair",
    selectedSort !== "Recommended",
    selectedRating !== "4.0+",
    selectedPrice !== "$20 - $50",
  ].filter(Boolean).length;

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(11,11,11,0.55)" }}>
        {/* Backdrop tap */}
        <TouchableOpacity
          activeOpacity={1}
          onPress={onClose}
          style={{ position: "absolute", inset: 0, top: 0, left: 0, right: 0, bottom: 0 }}
        />

        <Animated.View
          style={{
            transform: [{ translateY: slideAnim }],
            backgroundColor: "#F7F4F2",
            borderTopLeftRadius: 36,
            borderTopRightRadius: 36,
            maxHeight: height * 0.88,
            paddingBottom: 0,
            // subtle top shadow
            shadowColor: "#0B0B0B",
            shadowOffset: { width: 0, height: -6 },
            shadowOpacity: 0.08,
            shadowRadius: 20,
            elevation: 12,
          }}
        >
          {/* Handle */}
          <View style={{ alignItems: "center", paddingTop: 14, paddingBottom: 4 }}>
            <View
              style={{
                width: 40,
                height: 4,
                borderRadius: 2,
                backgroundColor: "#DBD4CE",
              }}
            />
          </View>

          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: 24,
              paddingTop: 14,
              paddingBottom: 20,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  backgroundColor: "#ECE7E1",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <SlidersHorizontal size={17} color="#BBAEA5" strokeWidth={2} />
              </View>
              <View>
                <Text
                  style={{
                    fontFamily: "Poppins-Bold",
                    fontSize: 22,
                    color: "#0B0B0B",
                    letterSpacing: -0.5,
                    lineHeight: 26,
                  }}
                >
                  Filters
                </Text>
                {activeCount > 0 && (
                  <Text
                    style={{
                      fontFamily: "Poppins-Regular",
                      fontSize: 12,
                      color: "#BBAEA5",
                    }}
                  >
                    {activeCount} active filter{activeCount > 1 ? "s" : ""}
                  </Text>
                )}
              </View>
            </View>

            <TouchableOpacity
              onPress={onClose}
              activeOpacity={0.8}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: "#FFFFFF",
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 1,
                borderColor: "#E5E5E5",
              }}
            >
              <X size={18} color="#0B0B0B" strokeWidth={2} />
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={{ height: 1, backgroundColor: "#ECE7E1", marginHorizontal: 24, marginBottom: 24 }} />

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
          >
            {/* Sort By */}
            <View style={{ marginBottom: 28 }}>
              <SectionLabel>Sort By</SectionLabel>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={{ flexDirection: "row", gap: 8 }}>
                  {SORT_BY.map((item) => (
                    <SortPill
                      key={item}
                      label={item}
                      isActive={selectedSort === item}
                      onPress={() => setSelectedSort(item)}
                    />
                  ))}
                </View>
              </ScrollView>
            </View>

            {/* Service Category */}
            <View style={{ marginBottom: 28 }}>
              <SectionLabel>Service Category</SectionLabel>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
                {CATEGORIES.map((item) => (
                  <CategoryChip
                    key={item.label}
                    item={item}
                    isActive={selectedCategory === item.label}
                    onPress={() => setSelectedCategory(item.label)}
                  />
                ))}
              </View>
            </View>

            {/* Rating */}
            <View style={{ marginBottom: 28 }}>
              <SectionLabel>Minimum Rating</SectionLabel>
              <View style={{ flexDirection: "row", gap: 8 }}>
                {RATINGS.map((item) => (
                  <RatingRow
                    key={item.label}
                    item={item}
                    isActive={selectedRating === item.label}
                    onPress={() => setSelectedRating(item.label)}
                  />
                ))}
              </View>
            </View>

            {/* Price Range */}
            <View style={{ marginBottom: 8 }}>
              <SectionLabel>Price Range</SectionLabel>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
                {PRICE_RANGES.map((item) => (
                  <PriceChip
                    key={item}
                    label={item}
                    isActive={selectedPrice === item}
                    onPress={() => setSelectedPrice(item)}
                  />
                ))}
              </View>
            </View>
          </ScrollView>

          {/* Bottom CTA */}
          <View
            style={{
              flexDirection: "row",
              gap: 12,
              paddingHorizontal: 24,
              paddingTop: 16,
              paddingBottom: 36,
              backgroundColor: "#F7F4F2",
              borderTopWidth: 1,
              borderTopColor: "#ECE7E1",
            }}
          >
            {/* Reset */}
            <TouchableOpacity
              onPress={handleReset}
              activeOpacity={0.8}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 15,
                paddingHorizontal: 20,
                borderRadius: 16,
                backgroundColor: "#FFFFFF",
                borderWidth: 1.5,
                borderColor: "#E5E5E5",
                gap: 6,
              }}
            >
              <RotateCcw size={15} color="#6B6B6B" strokeWidth={2} />
              <Text style={{ fontFamily: "Poppins-SemiBold", fontSize: 14, color: "#6B6B6B" }}>
                Reset
              </Text>
            </TouchableOpacity>

            {/* Apply */}
            <TouchableOpacity
              onPress={handleApply}
              activeOpacity={0.85}
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 15,
                borderRadius: 16,
                backgroundColor: "#BBAEA5",
                gap: 8,
                shadowColor: "#BBAEA5",
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.25,
                shadowRadius: 12,
                elevation: 6,
              }}
            >
              <Text style={{ fontFamily: "Poppins-SemiBold", fontSize: 15, color: "#FFFFFF" }}>
                Show Results
              </Text>
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: "#FFFFFF",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Check size={13} color="#BBAEA5" strokeWidth={2.8} />
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default FilterModal;