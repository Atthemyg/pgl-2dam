import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function SegundaPantalla() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Estás en la Segunda Pantalla</Text>

      <Button
        title="Ir a la Tercera (Invitado)"
        onPress={() =>
          router.push({
            pathname: '/practica21/Tercera',
            params: { usuario: 'Invitado desde Pantalla 2' },
          })
        }
      />

      <Button
        title="Volver atrás (router.back)"
        color="#64748b"
        onPress={() => router.back()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 15 },
  titulo: { fontSize: 20, fontWeight: 'bold' },
});
