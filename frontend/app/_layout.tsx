import React from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from './contexts/ThemeContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="agency-rules" />
          <Stack.Screen name="family-rules" />
          <Stack.Screen name="videos" />
          <Stack.Screen name="settings" />
          <Stack.Screen name="app-guide" />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}