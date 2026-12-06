import { Stack } from 'expo-router';

export default function Practica29Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Práctica 29' }} />
      <Stack.Screen name="Localizacion" options={{ title: 'Localización' }} />
    </Stack>
  );
}