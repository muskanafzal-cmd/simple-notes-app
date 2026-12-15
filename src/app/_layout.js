import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NotesProvider } from '../context/NotesContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <NotesProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="create" />
          <Stack.Screen name="note/[id]" />
          <Stack.Screen name="edit/[id]" />
        </Stack>
        <StatusBar style="dark" />
      </NotesProvider>
    </SafeAreaProvider>
  );
}
