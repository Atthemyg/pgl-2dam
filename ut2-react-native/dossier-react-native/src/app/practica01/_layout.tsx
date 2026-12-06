import { Stack } from 'expo-router';

export default function Practica01Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Práctica 1. Hola mundo' }} />
    </Stack>
  );
}
