import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Practica27Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#0d6efd',
      }}
    >
      <Tabs.Screen
        name="viajes"
        options={{
          title: 'Viajes',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'car' : 'car-outline'}
              size={30}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: 'About',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'information-circle' : 'information-circle-outline'}
              size={30}
              color={color as string}
            />
          ),
        }}
      />
    </Tabs>
  );
}