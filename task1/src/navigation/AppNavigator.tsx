import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Экрандарды импорттаймыз
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

// Навигацияда қолданылатын экрандардың типін анықтаймыз
export type RootStackParamList = {
  Home: undefined;
  Profile: { userId: string };
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator 
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: '#6200ee' }, // Жоғарғы панель түсі
        headerTintColor: '#fff',                   // Мәтін түсі
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'Басты бет' }} 
      />
      <Stack.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{ title: 'Пайдаланушы профилі' }} 
      />
      <Stack.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{ title: 'Баптаулар' }} 
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;