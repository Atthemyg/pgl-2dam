import { Stack } from 'expo-router';

export default function Practica22Layout() {
  return (
    <Stack
      screenOptions={{
        title: 'Atteneri',
        headerStyle: { backgroundColor: '#216c76' },
        headerTintColor: '#fff',
        headerTitleStyle: { color: '#fff' },
        headerTitleAlign: 'center',
        headerBackVisible: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="Cabecera" />
    </Stack>
  );
}
