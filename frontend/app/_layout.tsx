import React from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from './contexts/ThemeContext';
import { AppProvider, useApp } from './contexts/AppContext';
import { useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';

function RootLayoutNav() {
  const { isFirstLaunch } = useApp();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isFirstLaunch && segments[0] !== 'welcome') {
      router.replace('/welcome');
    }
  }, [isFirstLaunch]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="welcome" options={{ animation: 'fade' }} />
      <Stack.Screen name="index" />
      <Stack.Screen name="agency-rules" />
      <Stack.Screen name="family-rules" />
      <Stack.Screen name="videos" />
      <Stack.Screen name="app-guide" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="settings/profile" />
      <Stack.Screen name="settings/notifications" />
      <Stack.Screen name="settings/appearance" />
      <Stack.Screen name="settings/about" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <AppProvider>
          <RootLayoutNav />
        </AppProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}