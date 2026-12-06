import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Practica34Layout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#198754' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Añadir',
          headerTitle: 'Práctica 34. Añadir producto',
          tabBarIcon: ({ color }) => (
            <Ionicons name="add-circle-outline" size={28} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="consultar"
        options={{
          title: 'Consultar',
          headerTitle: 'Práctica 34. Consultar productos',
          tabBarIcon: ({ color }) => (
            <Ionicons name="search-outline" size={28} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}