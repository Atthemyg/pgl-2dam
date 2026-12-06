import { Stack } from 'expo-router';

export default function Practica21Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#1e293b' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Pantalla 1: Inicio' }} />
      <Stack.Screen name="Segunda" options={{ title: 'Pantalla 2' }} />
      <Stack.Screen name="Tercera" options={{ title: 'Pantalla 3: Perfil' }} />
      
    </Stack>
  );
}
