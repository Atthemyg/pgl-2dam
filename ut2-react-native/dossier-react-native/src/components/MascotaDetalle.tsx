import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Mascota, colorEspecie } from '../constants/mascotas';

type Props = {
  mascota: Mascota;
};

export default function MascotaDetalle({ mascota }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <View style={styles.tarjeta}>
        <View style={[styles.avatar, { backgroundColor: colorEspecie(mascota.especie) }]}>
          <MaterialCommunityIcons
            name={mascota.especie === 'gato' ? 'cat' : 'dog'}
            size={64}
            color="#ffffff"
          />
        </View>

        <Text style={styles.nombre}>{mascota.nombre}</Text>

        <View style={styles.fila}>
          <Text style={styles.etiqueta}>Especie</Text>
          <Text style={styles.valor}>{mascota.especie === 'gato' ? 'Gato' : 'Perro'}</Text>
        </View>
        <View style={styles.fila}>
          <Text style={styles.etiqueta}>Raza</Text>
          <Text style={styles.valor}>{mascota.raza}</Text>
        </View>
        <View style={styles.fila}>
          <Text style={styles.etiqueta}>Edad</Text>
          <Text style={styles.valor}>
            {mascota.edad} {mascota.edad === 1 ? 'año' : 'años'}
          </Text>
        </View>

        <Text style={styles.descripcion}>{mascota.descripcion}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    backgroundColor: '#f8f9fa',
    padding: 20,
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
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  nombre: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#212529',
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
    marginTop: 20,
  },
});