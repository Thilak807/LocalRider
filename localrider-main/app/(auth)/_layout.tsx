import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="welcome" />
      <Stack.Screen name="registerPhone" />
      <Stack.Screen name="verifyOtp" />
      <Stack.Screen name="profileSetup" />
      <Stack.Screen name="bankSetup" />
      <Stack.Screen name="verification" />
    </Stack>
  );
}
