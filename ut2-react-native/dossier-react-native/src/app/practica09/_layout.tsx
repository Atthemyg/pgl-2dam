import { Stack } from 'expo-router';

export default function Practica09Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Práctica 9' }} />
      <Stack.Screen name="Distribucion" options={{ title: 'Práctica 9. Distribución, alineación e imágenes' }} />
      <Stack.Screen name="ImagenAleatoria" options={{ title: 'Práctica 9.1. Imagen aleatoria' }} />
    </Stack>
  );
}
