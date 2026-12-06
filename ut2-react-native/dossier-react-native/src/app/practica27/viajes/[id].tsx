import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { buscarViaje } from '../../../constants/viajes';

export default function DetalleViaje() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const viaje = buscarViaje(id);

  if (!viaje) {
    return (
      <View style={styles.centro}>
        <Text style={styles.vacio}>Viaje no encontrado</Text>
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <Stack.Screen options={{ title: viaje.destino }} />

      <View style={styles.tarjeta}>
        <Ionicons name="airplane-outline" size={50} color="#0d6efd" />
        <Text style={styles.titulo}>{viaje.destino}</Text>
        <Text style={styles.pais}>{viaje.pais}</Text>

        <View style={styles.fila}>
          <Text style={styles.etiqueta}>Duración</Text>
          <Text style={styles.valor}>{viaje.dias} días</Text>
        </View>
        <View style={styles.fila}>
          <Text style={styles.etiqueta}>Precio</Text>
          <Text style={styles.valor}>{viaje.precio} €</Text>
        </View>

        <Text style={styles.descripcion}>{viaje.descripcion}</Text>

        <Pressable style={styles.boton} onPress={() => router.back()}>
          <Ionicons name="arrow-back-outline" size={20} color="#ffffff" />
          <Text style={styles.textoBoton}>Volver</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    padding: 20,
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vacio: {
    fontSize: 18,
    color: '#6c757d',
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    marginTop: 12,
  },
  pais: {
    fontSize: 16,
    color: '#6c757d',
    marginBottom: 20,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  etiqueta: {
    fontSize: 16,
    color: '#6c757d',
  },
  valor: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
  },
  descripcion: {
    fontSize: 15,
    color: '#495057',
    textAlign: 'center',
    marginVertical: 20,
  },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6c757d',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
    width: '100%',
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});