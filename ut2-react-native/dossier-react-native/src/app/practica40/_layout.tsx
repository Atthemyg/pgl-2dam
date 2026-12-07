import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Practica40Layout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#198754' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Propietarios',
          headerTitle: 'Práctica 40. Propietarios',
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-add-outline" size={22} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="casas"
        options={{
          title: 'Casas',
          headerTitle: 'Práctica 40. Casas',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={22} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="asociar"
        options={{
          title: 'Asociar',
          headerTitle: 'Práctica 40. Asociar',
          tabBarIcon: ({ color }) => (
            <Ionicons name="link-outline" size={22} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="listado"
        options={{
          title: 'Listado',
          headerTitle: 'Práctica 40. Propietarios y casas',
          tabBarIcon: ({ color }) => (
            <Ionicons name="list-outline" size={22} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="eliminar"
        options={{
          title: 'Eliminar',
          headerTitle: 'Práctica 40. Eliminar asociaciones',
          tabBarIcon: ({ color }) => (
            <Ionicons name="trash-outline" size={22} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="transaccion"
        options={{
          title: 'Transacción',
          headerTitle: 'Práctica 40. Guardado transaccional',
          tabBarIcon: ({ color }) => (
            <Ionicons name="shield-checkmark-outline" size={22} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}