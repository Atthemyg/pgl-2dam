import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function PantallaUno() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Práctica 22 - Pantalla 1</Text>
      <Button
        title="Ir a la Segunda Pantalla"
        color="#216c76"
        onPress={() => router.push('/practica22/Cabecera')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 15, padding: 20 },
  titulo: { fontSize: 20, fontWeight: 'bold' },
});
