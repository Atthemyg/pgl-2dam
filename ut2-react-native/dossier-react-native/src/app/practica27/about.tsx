import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Acerca de</Text>
      <Text style={styles.dato}>Nombre: Atteneri Bravo Barroso</Text>
      <Text style={styles.dato}>Curso: 2º DAM</Text>
      <Text style={styles.dato}>Práctica: 27 - Tabs combinadas con Stack</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  dato: { fontSize: 16, marginBottom: 8 },
});