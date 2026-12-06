import { Stack } from 'expo-router';

export default function ViajesLayout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: '#ffffff',
        headerStyle: { backgroundColor: '#0d6efd' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Viajes' }} />
      <Stack.Screen name="[id]" options={{ title: 'Detalle del viaje' }} />
    </Stack>
  );
}