import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { capitalizar } from '../api/pokemon';

type Props = {
  id: number;
  nombre: string;
  imagen: string;
  onPress: () => void;
};

export default function PokemonCard({ id, nombre, imagen, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.circulo}>
        <Image source={{ uri: imagen }} style={styles.imagen} resizeMode="contain" />
      </View>
      <Text style={styles.numero}>#{id}</Text>
      <Text style={styles.nombre}>{capitalizar(nombre)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    margin: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  circulo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f1f3f5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  imagen: {
    width: 84,
    height: 84,
  },
  numero: {
    fontSize: 12,
    color: '#868e96',
  },
  nombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212529',
  },
});