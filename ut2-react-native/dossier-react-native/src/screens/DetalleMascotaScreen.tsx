import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import MascotaDetalle from '../components/MascotaDetalle';
import { buscarMascota } from '../constants/mascotas';

export default function DetalleMascotaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const mascota = buscarMascota(id);

  if (!mascota) {
    return (
      <View style={styles.centro}>
        <Text style={styles.texto}>Mascota no encontrada</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: mascota.nombre }} />
      <MascotaDetalle mascota={mascota} />
    </>
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    fontSize: 18,
    color: '#6c757d',
  },
});