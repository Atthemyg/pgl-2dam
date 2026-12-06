import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Practica22Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Práctica 22 - Pantalla 1</Text>
      <Button
        title="Ir a la segunda pantalla"
        color="#216c76"
        onPress={() => router.push('/practica22/Cabecera')}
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
    gap: 12,
  },
  texto: { fontSize: 20, fontWeight: 'bold' },
});
