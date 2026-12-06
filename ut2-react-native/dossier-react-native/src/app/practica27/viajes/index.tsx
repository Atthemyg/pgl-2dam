import React from 'react';
import { FlatList, Pressable, Text, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { viajes } from '../../../constants/viajes';

export default function ListaViajes() {
  const router = useRouter();

  return (
    <FlatList
      data={viajes}
      keyExtractor={(viaje) => viaje.id}
      style={styles.fondo}
      contentContainerStyle={styles.lista}
      renderItem={({ item }) => (
        <Pressable
          style={styles.card}
          onPress={() => router.push(`/practica27/viajes/${item.id}` as any)}
        >
          <View style={styles.info}>
            <Text style={styles.destino}>{item.destino}</Text>
            <Text style={styles.detalle}>
              {item.pais} · {item.dias} días
            </Text>
          </View>
          <Text style={styles.precio}>{item.precio} €</Text>
          <Ionicons name="chevron-forward" size={22} color="#6c757d" />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  fondo: {
    backgroundColor: '#f8f9fa',
  },
  lista: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  info: {
    flex: 1,
  },
  destino: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529',
  },
  detalle: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 2,
  },
  precio: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0d6efd',
  },
});