import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

/**
 * App Component
 * * 1. SafeAreaProvider: Экранның шеттеріне (мысалы, "челка") мәтін кіріп кетпеуін қадағалайды.
 * 2. NavigationContainer: Навигация күйін (state) басқаратын негізгі контейнер.
 * 3. AppNavigator: Біз жасаған Stack экрандар жиынтығы.
 */
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {/* StatusBar жоғарғы жақтағы сағат, батарея белгілерінің түсін реттейді */}
        <StatusBar style="light" />
        
        {/* Біздің негізгі навигациямыз */}
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}