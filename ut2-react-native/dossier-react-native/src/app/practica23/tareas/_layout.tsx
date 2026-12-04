import { Stack, useNavigation } from 'expo-router';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TareasStackLayout() {
  const navigation = useNavigation<any>();

  return (
    <Stack>
      <Stack.Screen
        name="ListaTareas"
        options={{
          title: 'Lista de Tareas',
          headerLeft: () => (
            <Pressable
              onPress={() => navigation.toggleDrawer()}
              style={{ marginRight: 15 }}
            >
              <Ionicons name="menu" size={24} color="black" />
            </Pressable>
          ),
        }}
      />
      <Stack.Screen
        name="EdicionTarea"
        options={{
          title: 'Editar Tarea',
        }}
      />
    </Stack>
  );
}
