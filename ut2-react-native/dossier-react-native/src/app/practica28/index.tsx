import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { cargarPokemons, PokemonResumen } from '../../api/pokemon';
import PokemonCard from '../../components/PokemonCard';

export default function ListaPokemon() {
  const router = useRouter();
  const [pokemons, setPokemons] = useState<PokemonResumen[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const datos = await cargarPokemons();
      setPokemons(datos);
    } catch (e) {
      setError(
        e instanceof TypeError
          ? 'Error de conexión. Comprueba tu conexión a internet.'
          : (e as Error).message
      );
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  if (cargando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#3b4cca" />
        <Text style={styles.texto}>Cargando Pokémon...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centro}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.boton} onPress={cargar}>
          <Text style={styles.textoBoton}>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={pokemons}
      keyExtractor={(p) => String(p.id)}
      numColumns={2}
      style={styles.fondo}
      contentContainerStyle={styles.lista}
      ListEmptyComponent={
        <View style={styles.centro}>
          <Text style={styles.texto}>No hay Pokémon para mostrar</Text>
        </View>
      }
      renderItem={({ item }) => (
        <PokemonCard
          id={item.id}
          nombre={item.nombre}
          imagen={item.imagen}
          onPress={() => router.push(`/practica28/${item.nombre}` as any)}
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
    padding: 10,
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 12,
  },
  texto: {
    fontSize: 16,
    color: '#6c757d',
  },
  error: {
    fontSize: 16,
    color: '#dc3545',
    textAlign: 'center',
  },
  boton: {
    backgroundColor: '#3b4cca',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});