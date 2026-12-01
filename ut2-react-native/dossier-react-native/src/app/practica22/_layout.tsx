import { Stack } from 'expo-router';
import { Button, Alert } from 'react-native';

export default function Practica22Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#216c76' },
        headerTintColor: '#fff',
        headerTitleStyle: { color: '#fff' },
        headerTitleAlign: 'center',
        headerBackVisible: false,
        title: 'Atteneri',
        headerRight: () => (
          <Button
            title="saludo"
            onPress={() => Alert.alert('¡Hola!')}
          />
        ),
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="segunda" />
    </Stack>
  );
}
