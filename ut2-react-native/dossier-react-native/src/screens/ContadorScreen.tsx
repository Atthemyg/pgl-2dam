
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function ContadorScreen() {
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Contador</Text>

      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.botones}>
        <Button
          title="Incrementar"
          onPress={() => setContador(contador + 1)}
          color="#8065A8"
        />

        <Button
          title="Decrementar"
          onPress={() => setContador(contador - 1)}
          color="#A58ACB"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F3EFFB',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#55436F',
    marginBottom: 15,
  },
  numero: {
    fontSize: 45,
    fontWeight: 'bold',
    color: '#8065A8',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#C8B5E8',
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 35,
    marginBottom: 25,
  },
  botones: {
    gap: 12,
    width: 180,
  },
});
