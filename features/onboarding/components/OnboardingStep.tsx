import React from "react";
import {
  View,
  Dimensions,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Image } from "expo-image";
import Typography from "@/common/components/Typography";
import { moderateScale, verticalScale } from "react-native-size-matters";
import {
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  Calendar,
  Clock,
  CheckCircle,
  Heart,
  MoreHorizontal,
  Home,
  Scissors,
} from "lucide-react-native";

const { width, height } = Dimensions.get("window");

const COLORS = {
  bg: "#F7F4F2",
  primary: "#8B7361",
  accent: "#DBD4CE",
  text: "#1A1A1A",
  textSub: "#6B6B6B",
  border: "#E5E5E5",
  white: "#FFFFFF",
  card: "#FFFFFF",
};

interface OnboardingStepProps {
  stepIndex: number;
  logo: any;
}

// ── Screen 1 ────────────────────────────────────────────────────────────────
const Screen1 = ({ logo }: { logo: any }) => (
  <View style={[styles.slide, { backgroundColor: COLORS.bg }]}>
    {/* Logo */}
    <Header logo={logo} />

    {/* Title */}
    <View style={styles.titleBlock}>
      <Typography
        variant="bold"
        size={30}
        style={styles.title}
      >
        Book trusted{"\n"}beauty professionals{"\n"}wherever you are
      </Typography>

      {/* Decorative star divider */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Typography size={13} color={COLORS.primary} style={{ marginHorizontal: 10 }}>✦</Typography>
        <View style={styles.dividerLine} />
      </View>
    </View>

    {/* Full-bleed Image with badge overlay */}
    <View style={styles.heroImageContainer}>
      {/* Top-to-bg fade */}
      <View style={styles.heroFadeTop} pointerEvents="none" />

      <Image
        source={require("@/assets/images/onboarding/onboarding_1.png")}
        style={styles.heroImage}
        contentFit="cover"
        contentPosition="top"
      />

      {/* Badge — overlaid at top of image */}
      <View style={styles.heroBadge}>
        <View style={styles.badgeIconCircle}>
          <Home size={14} color={COLORS.primary} />
        </View>
        <Typography size={13} variant="medium" color={COLORS.text} style={{ marginLeft: 8 }}>
          At home or salon
        </Typography>
      </View>
    </View>
  </View>
);

// ── Screen 2 ────────────────────────────────────────────────────────────────
const Screen2 = ({ logo }: { logo: any }) => (
  <View style={[styles.slide, { backgroundColor: COLORS.bg }]}>
    <Header logo={logo} />

    <View style={styles.titleBlock}>
      <Typography variant="bold" size={30} style={[styles.title, { textAlign: "center" }]}>
        Find the right{"\n"}professional or salon{"\n"}near you
      </Typography>
      <Typography size={14} color={COLORS.textSub} style={{ textAlign: "center", marginTop: 10, lineHeight: 22 }}>
        Top-rated experts and salons,{"\n"}just a tap away.
      </Typography>
    </View>

    {/* Mockup UI */}
    <View style={styles.mockupContainer}>
      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Search size={16} color={COLORS.textSub} />
        <Typography size={13} color={COLORS.textSub} style={{ flex: 1, marginLeft: 8 }}>
          Search services or professionals
        </Typography>
        <SlidersHorizontal size={16} color={COLORS.textSub} />
      </View>

      {/* Categories */}
      <View style={styles.categories}>
        {[
          { icon: <Scissors size={22} color={COLORS.primary} />, label: "Hair" },
          { icon: <View style={styles.nailIcon} />, label: "Nails" },
          { icon: <View style={styles.makeupIcon} />, label: "Makeup" },
          { icon: <MoreHorizontal size={22} color={COLORS.primary} />, label: "More" },
        ].map((cat, i) => (
          <View key={i} style={styles.categoryItem}>
            <View style={styles.categoryCircle}>
              {cat.icon}
            </View>
            <Typography size={11} color={COLORS.textSub} style={{ marginTop: 4 }}>
              {cat.label}
            </Typography>
          </View>
        ))}
      </View>

      {/* Recommended */}
      <View style={styles.sectionRow}>
        <Typography variant="semibold" size={13} color={COLORS.text}>Recommended for you</Typography>
        <Typography size={12} color={COLORS.primary}>See all</Typography>
      </View>

      <View style={styles.cardRow}>
        {/* Professional Card */}
        <View style={styles.proCard}>
          <View style={styles.proCardImage}>
            <View style={styles.proTag}>
              <Typography size={10} color={COLORS.white}>Professional</Typography>
            </View>
            <Image
              source={require("@/assets/images/onboarding/onboarding_1.png")}
              style={styles.proCardImg}
              contentFit="cover"
            />
          </View>
          <View style={styles.proCardInfo}>
            <Typography variant="semibold" size={12} color={COLORS.text}>Anna Müller</Typography>
            <Typography size={11} color={COLORS.textSub}>Hair Stylist</Typography>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Star size={11} color="#C4A96A" fill="#C4A96A" />
                <Typography size={11} color={COLORS.textSub} style={{ marginLeft: 2 }}>4.9 (128)</Typography>
              </View>
              <Heart size={14} color={COLORS.accent} />
            </View>
            <Typography size={11} color={COLORS.textSub}>2.3 km away</Typography>
          </View>
        </View>

        {/* Salon Card */}
        <View style={styles.proCard}>
          <View style={styles.proCardImage}>
            <View style={[styles.proTag, { backgroundColor: "#5A7F6E" }]}>
              <Typography size={10} color={COLORS.white}>Salon</Typography>
            </View>
            <Image
              source={require("@/assets/images/onboarding/onboarding_1.png")}
              style={styles.proCardImg}
              contentFit="cover"
            />
          </View>
          <View style={styles.proCardInfo}>
            <Typography variant="semibold" size={12} color={COLORS.text}>Belleza Salon</Typography>
            <Typography size={11} color={COLORS.textSub}>Premium Salon</Typography>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Star size={11} color="#C4A96A" fill="#C4A96A" />
                <Typography size={11} color={COLORS.textSub} style={{ marginLeft: 2 }}>4.8 (256)</Typography>
              </View>
              <Heart size={14} color={COLORS.accent} />
            </View>
            <Typography size={11} color={COLORS.textSub}>1.8 km away</Typography>
          </View>
        </View>
      </View>
    </View>
  </View>
);

// ── Screen 3 ────────────────────────────────────────────────────────────────
const Screen3 = ({ logo }: { logo: any }) => (
  <View style={[styles.slide, { backgroundColor: COLORS.bg }]}>
    <Header logo={logo} />

    <View style={styles.titleBlock}>
      <Typography variant="bold" size={30} style={[styles.title, { textAlign: "center" }]}>
        Book in seconds,{"\n"}no calls, no waiting
      </Typography>
      <Typography size={14} color={COLORS.textSub} style={{ textAlign: "center", marginTop: 10, lineHeight: 22 }}>
        Choose your service, pick a time,{"\n"}and confirm. That's it.
      </Typography>
    </View>

    {/* Steps */}
    <View style={styles.stepsRow}>
      {[
        { icon: <Calendar size={24} color={COLORS.textSub} />, step: "1", label: "Choose\nService" },
        { icon: <Clock size={24} color={COLORS.textSub} />, step: "2", label: "Pick Date\n& Time" },
        { icon: <CheckCircle size={24} color={COLORS.textSub} />, step: "3", label: "Confirm\nBooking" },
      ].map((s, i) => (
        <React.Fragment key={i}>
          <View style={styles.stepItem}>
            <View style={styles.stepCircle}>{s.icon}</View>
            <Typography size={11} color={COLORS.textSub} style={{ marginTop: 6, textAlign: "center" }}>{s.label}</Typography>
          </View>
          {i < 2 && <View style={styles.stepDots} />}
        </React.Fragment>
      ))}
    </View>

    {/* Booking Confirmation Card */}
    <View style={styles.confirmCard}>
      <Image
        source={require("@/assets/images/onboarding/onboarding_1.png")}
        style={styles.confirmCardImage}
        contentFit="cover"
      />
      <View style={{ flex: 1, paddingLeft: 12 }}>
        <Typography variant="semibold" size={14} color={COLORS.text}>
          Booking Confirmed! 🎉
        </Typography>
        <Typography size={11} color={COLORS.textSub} style={{ marginTop: 2 }}>
          We can't wait to see you.
        </Typography>
        <Typography variant="semibold" size={13} color={COLORS.text} style={{ marginTop: 8 }}>
          Haircut & Styling
        </Typography>
        <Typography size={11} color={COLORS.textSub}>with Anna Müller</Typography>
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 8 }}>
          <Calendar size={12} color={COLORS.textSub} />
          <Typography size={11} color={COLORS.textSub} style={{ marginLeft: 4 }}>
            Sat, 25 May  •  11:00 AM
          </Typography>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}>
          <MapPin size={12} color={COLORS.textSub} />
          <Typography size={11} color={COLORS.textSub} style={{ marginLeft: 4 }}>At Home</Typography>
        </View>
      </View>
    </View>
  </View>
);

// ── Shared Header ────────────────────────────────────────────────────────────
const Header = ({ logo }: { logo: any }) => (
  <View style={styles.header}>
    <Image source={logo} style={styles.logo} contentFit="contain" />
    <View style={styles.headerSubRow}>
      <View style={styles.headerLine} />
      <Typography variant="regular" size={9} style={styles.headerTagline}>
        BEAUTY EVERYWHERE
      </Typography>
      <View style={styles.headerLine} />
    </View>
  </View>
);

// ── Main Component ───────────────────────────────────────────────────────────
const OnboardingStep: React.FC<OnboardingStepProps> = ({ stepIndex, logo }) => {
  if (stepIndex === 0) return <Screen1 logo={logo} />;
  if (stepIndex === 1) return <Screen2 logo={logo} />;
  return <Screen3 logo={logo} />;
};

export default OnboardingStep;

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  slide: {
    width,
    height: height - 130,  // leave room for footer
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginTop: verticalScale(52),
  },
  logo: {
    width: moderateScale(110),
    height: moderateScale(28),
  },
  headerSubRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  headerLine: {
    height: 0.5,
    width: moderateScale(60),
    backgroundColor: "#C8BDB4",
  },
  headerTagline: {
    letterSpacing: 3,
    color: "#8B7361",
    marginHorizontal: 8,
  },
  titleBlock: {
    paddingHorizontal: 28,
    marginTop: verticalScale(28),
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    lineHeight: 40,
    color: "#1A1A1A",
    letterSpacing: -0.5,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
  },
  dividerLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: "#DBD4CE",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  badgeIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#8B7361",
    alignItems: "center",
    justifyContent: "center",
  },
  heroImageContainer: {
    flex: 1,
    width: "100%",
    marginTop: verticalScale(14),
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroFadeTop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    zIndex: 1,
    // Simulated fade from bg color to transparent
    backgroundColor: "#F7F4F2",
    opacity: 0.5,
  },
  heroBadge: {
    position: "absolute",
    top: 20,
    left: 24,
    zIndex: 2,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(247, 244, 242, 0.9)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  mockupContainer: {
    width: "100%",
    flex: 1,
    paddingHorizontal: 20,
    marginTop: verticalScale(10),
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categories: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 16,
  },
  categoryItem: {
    alignItems: "center",
  },
  categoryCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  nailIcon: {
    width: 20,
    height: 20,
    backgroundColor: COLORS.accent,
    borderRadius: 3,
  },
  makeupIcon: {
    width: 6,
    height: 20,
    backgroundColor: COLORS.accent,
    borderRadius: 3,
  },
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
    marginBottom: 10,
  },
  cardRow: {
    flexDirection: "row",
    gap: 12,
  },
  proCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  proCardImage: {
    width: "100%",
    height: 100,
    position: "relative",
  },
  proCardImg: {
    width: "100%",
    height: "100%",
  },
  proTag: {
    position: "absolute",
    top: 8,
    left: 8,
    zIndex: 1,
    backgroundColor: "#8B7361",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  proCardInfo: {
    padding: 10,
  },
  stepsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(20),
    paddingHorizontal: 20,
    width: "100%",
  },
  stepItem: {
    alignItems: "center",
    width: 80,
  },
  stepCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  stepDots: {
    flex: 1,
    height: 1,
    borderWidth: 1,
    borderColor: COLORS.accent,
    borderStyle: "dashed",
    marginBottom: 24,
  },
  confirmCard: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginHorizontal: 20,
    marginTop: verticalScale(20),
    alignItems: "flex-start",
  },
  confirmCardImage: {
    width: 80,
    height: 100,
    borderRadius: 12,
  },
});
