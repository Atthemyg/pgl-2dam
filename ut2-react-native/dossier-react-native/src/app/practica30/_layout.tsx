import { Stack } from 'expo-router';

export default function Practica30Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Práctica 30' }} />
      <Stack.Screen name="Localizacion" options={{ title: 'Localización' }} />
    </Stack>
  );
}