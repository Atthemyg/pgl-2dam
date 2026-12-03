import { View, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Practica22Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Button
        title="1. Cabecera"
        onPress={() => router.push('/practica22/Cabecera')}
      />
      <Button
        title="2. Contexto"
        onPress={() => router.push('/practica22/Contexto')}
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
