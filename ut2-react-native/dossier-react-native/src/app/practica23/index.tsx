import { View, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Practica23Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Button
        title="1. Lista de tareas"
        onPress={() => router.push('/practica23/tareas/ListaTareas')}
      />

      <Button
        title="2. Layout Drawer"
        onPress={() => router.push('/practica23/drawer' as any)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 12,
  },
});
