import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#121212' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="agency-rules" />
        <Stack.Screen name="family-rules" />
        <Stack.Screen name="videos" />
        <Stack.Screen name="settings" />
      </Stack>
    </GestureHandlerRootView>
  );
}