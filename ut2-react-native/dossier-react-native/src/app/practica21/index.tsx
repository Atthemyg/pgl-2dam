import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function PrimeraPantalla() {
  const router = useRouter();
  const [nombreUsuario, setNombreUsuario] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pantalla Principal</Text>

      <TextInput
        style={styles.input}
        value={nombreUsuario}
        onChangeText={setNombreUsuario}
        placeholder="Escribe un nombre de usuario"
      />

      <View style={styles.boton}>
        <Button
          title="Ir a la Segunda Pantalla"
          onPress={() => router.push('/practica21/Segunda')}
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Ir a la Tercera (con usuario)"
          color="#16a34a"
          onPress={() =>
            router.push({
              pathname: '/practica21/Tercera',
              params: { usuario: nombreUsuario },
            })
          }
        />
      </View>
      <View style={styles.boton}>
        <Button
          title="Ir a Cuarta Pantalla (Sin flecha atrás)"
          color="#216c76"
          onPress={() => router.push('/practica21/Cuarta')}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, gap: 15 },
  titulo: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#94a3b8',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  boton: { marginVertical: 4 },
});
