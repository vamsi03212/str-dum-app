import { Stack } from "expo-router";

export default function ExploreLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="schedule" />
      <Stack.Screen name="finding-match" />
      <Stack.Screen name="top-matches" />
      <Stack.Screen name="discovery" />
      <Stack.Screen name="salon-detail" />
      <Stack.Screen name="booking-success" />
    </Stack>
  );
}
