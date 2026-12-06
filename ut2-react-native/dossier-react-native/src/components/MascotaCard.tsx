import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Mascota, colorEspecie } from '../constants/mascotas';

type Props = {
  mascota: Mascota;
  onPress: () => void;
};

export default function MascotaCard({ mascota, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={[styles.avatar, { backgroundColor: colorEspecie(mascota.especie) }]}>
        <MaterialCommunityIcons
          name={mascota.especie === 'gato' ? 'cat' : 'dog'}
          size={30}
          color="#ffffff"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.nombre}>{mascota.nombre}</Text>
        <Text style={styles.detalle}>
          {mascota.raza} · {mascota.edad} {mascota.edad === 1 ? 'año' : 'años'}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={22} color="#6c757d" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529',
  },
  detalle: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 2,
  },
});