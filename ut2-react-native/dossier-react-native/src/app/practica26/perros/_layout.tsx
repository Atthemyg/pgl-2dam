import { Stack, useNavigation } from 'expo-router';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PerrosLayout() {
  const navigation = useNavigation<any>();

  return (
    <Stack
      screenOptions={{
        headerTintColor: '#ffffff',
        headerStyle: { backgroundColor: '#14abfd' },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Perros',
          headerLeft: () => (
            <Pressable onPress={() => navigation.toggleDrawer()} style={{ marginRight: 15 }}>
              <Ionicons name="menu" size={24} color="#ffffff" />
            </Pressable>
          ),
        }}
      />
      <Stack.Screen name="[id]" options={{ title: 'Detalle' }} />
    </Stack>
  );
}