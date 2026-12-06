import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Practica38Layout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#198754' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Propietarios',
          headerTitle: 'Práctica 38. Propietarios',
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-add-outline" size={26} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="casas"
        options={{
          title: 'Casas',
          headerTitle: 'Práctica 38. Casas',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={26} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="asociar"
        options={{
          title: 'Asociar',
          headerTitle: 'Práctica 38. Asociar',
          tabBarIcon: ({ color }) => (
            <Ionicons name="link-outline" size={26} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="listado"
        options={{
          title: 'Listado',
          headerTitle: 'Práctica 38. Propietarios y casas',
          tabBarIcon: ({ color }) => (
            <Ionicons name="list-outline" size={26} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}