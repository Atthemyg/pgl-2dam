import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import MascotaCard from '../components/MascotaCard';
import { Especie, mascotasPorEspecie } from '../constants/mascotas';

type Props = {
  especie: Especie;
  base: string;
};

export default function ListaMascotasScreen({ especie, base }: Props) {
  const router = useRouter();
  const carpeta = especie === 'gato' ? 'gatos' : 'perros';

  return (
    <FlatList
      data={mascotasPorEspecie(especie)}
      keyExtractor={(mascota) => mascota.id}
      contentContainerStyle={styles.lista}
      style={styles.fondo}
      renderItem={({ item }) => (
        <MascotaCard
          mascota={item}
          onPress={() => router.push(`${base}/${carpeta}/${item.id}` as any)}
        />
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
});