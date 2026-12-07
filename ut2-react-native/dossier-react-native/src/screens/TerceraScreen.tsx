
import { View, Text, Button, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

export default function TerceraPantalla() {
  const { userName } = useLocalSearchParams<{
    userName?: string;
  }>();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tercera Pantalla</Text>

      <Text style={styles.texto}>
        Usuario recibido:{' '}
        <Text style={styles.destacado}>
          {userName || 'Sin nombre'}
        </Text>
      </Text>

      <Button
        title="Regresar"
        onPress={() => router.back()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 15,
  },
  titulo: { fontSize: 22, fontWeight: 'bold' },
  texto: { fontSize: 18 },
  destacado: { fontWeight: 'bold', color: '#16a34a' },
});
