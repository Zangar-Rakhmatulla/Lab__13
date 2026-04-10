import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Экрандарды импорттаймыз
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

// Навигацияда қолданылатын экрандардың типін анықтаймыз (TypeScript үшін)
export type RootStackParamList = {
  Profile: { userId: string }; // Профильге міндетті түрде userId жіберілуі керек
  Settings: undefined;         // Settings-ке ештеңе жіберудің қажеті жоқ
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Profile"
      screenOptions={{
        headerStyle: { backgroundColor: '#6200ee' }, // Жоғарғы панель түсі
        headerTintColor: '#fff',                   // Мәтін түсі
        headerTitleStyle: { fontWeight: 'bold' },
        headerTitleAlign: 'center',                // Тақырыпты ортаға қою
      }}
    >
      {/* Профиль экраны */}
      <Stack.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{ title: 'Пайдаланушы' }} 
      />
      
      {/* Баптаулар экраны */}
      <Stack.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{ title: 'Баптаулар' }} 
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;