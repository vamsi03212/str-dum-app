import React, { useState, useRef } from "react";
import {
  View,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { useOnboardingStore } from "@/features/onboarding/store/useOnboardingStore";
import OnboardingStep from "@/features/onboarding/components/OnboardingStep";
import Typography from "@/common/components/Typography";
import { ArrowRight } from "lucide-react-native";

const { width } = Dimensions.get("window");

const DATA = [{ id: "1" }, { id: "2" }, { id: "3" }];

const FOOTER_HEIGHT = 130;

const OnboardingScreen = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const { completeOnboarding } = useOnboardingStore();

  const finish = () => {
    completeOnboarding();
  };

  const handleNext = () => {
    if (activeIndex < DATA.length - 1) {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
    } else {
      finish();
    }
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index ?? 0);
    }
  }).current;

  return (
    <View style={styles.container}>
      {/* Skip button — top right, always visible */}
      {activeIndex < DATA.length - 1 && (
        <TouchableOpacity style={styles.skipBtn} onPress={finish} activeOpacity={0.7}>
          <Typography size={14} variant="medium" color="#8B7361">
            Skip
          </Typography>
        </TouchableOpacity>
      )}

      <FlatList
        ref={flatListRef}
        data={DATA}
        renderItem={({ index }) => (
          <OnboardingStep
            stepIndex={index}
            footerHeight={FOOTER_HEIGHT}
            logo={require("@/assets/logos/stryk-logo-transparent.svg")}
          />
        )}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        keyExtractor={(item) => item.id}
        scrollEventThrottle={16}
      />

      {/* Footer */}
      <View style={styles.footer}>
        {/* Pagination Dots */}
        <View style={styles.dotsRow}>
          {DATA.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                activeIndex === index ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        {/* Get Started Button */}
        <TouchableOpacity
          onPress={handleNext}
          activeOpacity={0.85}
          style={styles.button}
        >
          <Typography variant="semibold" size={17} color="#FFFFFF" style={{ marginRight: 8 }}>
            Get Started
          </Typography>
          <ArrowRight color="#FFFFFF" size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F4F2",
  },
  skipBtn: {
    position: "absolute",
    top: 56,
    right: 24,
    zIndex: 100,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  footer: {
    height: FOOTER_HEIGHT,
    backgroundColor: "#F7F4F2",
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 10,
    justifyContent: "flex-end",
  },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  dotActive: {
    width: 20,
    backgroundColor: "#8B7361",
  },
  dotInactive: {
    width: 8,
    backgroundColor: "#DBD4CE",
  },
  button: {
    backgroundColor: "#8B7361",
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});
