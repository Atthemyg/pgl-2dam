import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Practica39Layout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#198754' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Propietarios',
          headerTitle: 'Práctica 39. Propietarios',
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-add-outline" size={24} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="casas"
        options={{
          title: 'Casas',
          headerTitle: 'Práctica 39. Casas',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={24} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="asociar"
        options={{
          title: 'Asociar',
          headerTitle: 'Práctica 39. Asociar',
          tabBarIcon: ({ color }) => (
            <Ionicons name="link-outline" size={24} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="listado"
        options={{
          title: 'Listado',
          headerTitle: 'Práctica 39. Propietarios y casas',
          tabBarIcon: ({ color }) => (
            <Ionicons name="list-outline" size={24} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="eliminar"
        options={{
          title: 'Eliminar',
          headerTitle: 'Práctica 39. Eliminar asociaciones',
          tabBarIcon: ({ color }) => (
            <Ionicons name="trash-outline" size={24} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}