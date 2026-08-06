import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { useOnboardingStore } from "@/features/onboarding/store/useOnboardingStore";
import Toast from "@/common/components/Toast";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useNotificationSetup } from "@/features/notifications/hooks/useNotificationSetup";
import { StripeProvider } from "@stripe/stripe-react-native";
import "./global.css";

SplashScreen.preventAutoHideAsync();

const isTokenExpired = (token: string): boolean => {
  try {
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    return decoded.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "Poppins-Regular": Poppins_400Regular,
    "Poppins-Medium": Poppins_500Medium,
    "Poppins-SemiBold": Poppins_600SemiBold,
    "Poppins-Bold": Poppins_700Bold,
    "Inter-Regular": Inter_400Regular,
    "Inter-Medium": Inter_500Medium,
    "Inter-SemiBold": Inter_600SemiBold,
    "Inter-Bold": Inter_700Bold,
  });

  useNotificationSetup();

  const { isAuthenticated } = useAuthStore();
  const { hasSeenOnboarding } = useOnboardingStore();
  const router = useRouter();
  const segments = useSegments();

  // Keep a ref so routing effect always reads latest segments
  // without re-firing on every navigation step
  const segmentsRef = useRef(segments);
  segmentsRef.current = segments;

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  // Token expiry check commented out for demo build
  // useEffect(() => {
  //   const { token, logout } = useAuthStore.getState();
  //   if (token && isTokenExpired(token)) logout();
  // }, []);

  // Routing effect — only re-runs when auth/onboarding state changes,
  // NOT on every segment change (which fires mid-navigation and causes
  // the addViewAt Fabric crash via double router.replace)
  useEffect(() => {
    if (!loaded) return;

    const segs = segmentsRef.current;
    const currentPath = segs.join("/");
    const isOnboarding = currentPath.includes("onboarding");
    const inAuthGroup = (segs as string[]).includes("(auth)") || currentPath.includes("login-screen");

    let target: string | null = null;

    if (!hasSeenOnboarding) {
      if (!isOnboarding) target = "/onboarding";
    } else if (isAuthenticated) {
      const role = useAuthStore.getState().user?.role;
      const returnPath = useAuthStore.getState().returnPath;
      if (inAuthGroup || isOnboarding || currentPath === "" || currentPath === "(root)") {
        if (role === "FREELANCER") target = "/(freelancer)";
        else if (role === "VENDOR") target = "/(vendor)";
        else {
          target = returnPath || "/explore";
          if (returnPath) useAuthStore.getState().setReturnPath(null);
        }
      }
    } else {
      const isPublicRoute =
        currentPath.includes("explore") ||
        currentPath.includes("schedule") ||
        currentPath.includes("finding-match") ||
        currentPath.includes("top-matches") ||
        currentPath.includes("salon-detail") ||
        currentPath.includes("booking-success") ||
        currentPath.includes("help");

      if (isOnboarding || currentPath === "" || currentPath === "(root)" || (!inAuthGroup && !isPublicRoute)) {
        target = "/explore";
      }
    }

    if (target) {
      const normalizedCurrent = currentPath.replace(/\(|\)/g, "");
      const normalizedTarget = target.replace(/^\//, "").replace(/\(|\)/g, "");
      if (normalizedCurrent !== normalizedTarget && !normalizedCurrent.endsWith(normalizedTarget)) {
        // Defer navigation to next event loop tick so Fabric finishes the
        // current render before we mutate the navigation state — prevents
        // the "addViewAt: child already has a parent" crash on New Architecture.
        setTimeout(() => router.replace(target as any), 0);
      }
    }
  }, [isAuthenticated, loaded, hasSeenOnboarding]);

  if (!loaded && !error) return null;

  // Always return the same component tree — never swap between a plain <View>
  // and GestureHandlerRootView, as that structural switch crashes Fabric's
  // addViewAt when navigation and re-render happen simultaneously.
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#F7F4F2' }}>
      <SafeAreaProvider>
        <StripeProvider
          publishableKey={process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY || "pk_test_placeholder"}
        >
          <StatusBar style="dark" backgroundColor="#F7F4F2" />
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F7F4F2' } }} />
          <Toast />
        </StripeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
