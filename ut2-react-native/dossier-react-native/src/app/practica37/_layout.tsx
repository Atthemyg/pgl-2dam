import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Practica37Layout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#198754' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Añadir',
          headerTitle: 'Práctica 37. Añadir producto',
          tabBarIcon: ({ color }) => (
            <Ionicons name="add-circle-outline" size={26} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="consultar"
        options={{
          title: 'Consultar',
          headerTitle: 'Práctica 37. Consultar productos',
          tabBarIcon: ({ color }) => (
            <Ionicons name="search-outline" size={26} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="categorias"
        options={{
          title: 'Categorías',
          headerTitle: 'Práctica 37. Categorías',
          tabBarIcon: ({ color }) => (
            <Ionicons name="pricetags-outline" size={26} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="listado"
        options={{
          title: 'Listado',
          headerTitle: 'Práctica 37. Categorías y productos',
          tabBarIcon: ({ color }) => (
            <Ionicons name="list-outline" size={26} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}