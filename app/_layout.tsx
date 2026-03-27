import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

// Force (tabs) comme route par défaut
export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Le redirect dans app/index.tsx nous enverra ici */}
        <Stack.Screen name="(tabs)" />

        {/* Écrans du flux client */}
        <Stack.Screen name="splash" />
        <Stack.Screen name="welcome" />
        <Stack.Screen name="phone-input" />
        <Stack.Screen name="otp" />
        <Stack.Screen name="success" />
        <Stack.Screen name="login" />
        <Stack.Screen name="create-password" />
        <Stack.Screen name="role-selection" />
        <Stack.Screen name="choose-agent" />
        <Stack.Screen name="waiting-agent" />
        <Stack.Screen name="tracking" />
        <Stack.Screen name="mission-details" />
        <Stack.Screen name="mission-confirmed" />
        <Stack.Screen name="proof" />
        <Stack.Screen name="feedback" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="referral" />
        <Stack.Screen name="sidebar" />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />

        {/* Agent désactivé */}
        <Stack.Screen name="(agent_inactive)" options={{ href: null }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
