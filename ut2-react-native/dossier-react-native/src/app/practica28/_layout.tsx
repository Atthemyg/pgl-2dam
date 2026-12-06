import { Stack } from 'expo-router';

export default function Practica28Layout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: '#3b4cca',
        headerStyle: { backgroundColor: '#ffcb05' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Pokémon' }} />
      <Stack.Screen name="[nombre]" options={{ title: 'Detalle' }} />
    </Stack>
  );
}