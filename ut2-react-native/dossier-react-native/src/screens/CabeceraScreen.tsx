import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function PantallaDos() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Práctica 22 - Pantalla 2</Text>
      <Text style={styles.texto}>
        No hay flecha arriba, pero puedes volver con el botón o deslizando desde el borde en Android.
      </Text>
      <Button
        title="Volver atrás (router.back)"
        color="#216c76"
        onPress={() => router.back()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 15, padding: 20 },
  titulo: { fontSize: 20, fontWeight: 'bold' },
  texto: { textAlign: 'center', color: '#475569' },
});
