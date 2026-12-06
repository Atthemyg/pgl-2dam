import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { cargarPokemon, capitalizar, PokemonDetalle } from '../../api/pokemon';

export default function DetallePokemon() {
  const { nombre } = useLocalSearchParams<{ nombre: string }>();
  const [pokemon, setPokemon] = useState<PokemonDetalle | null>(null);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const datos = await cargarPokemon(nombre);
      setPokemon(datos);
    } catch (e) {
      setError(
        e instanceof TypeError
          ? 'Error de conexión. Comprueba tu conexión a internet.'
          : (e as Error).message
      );
    } finally {
      setCargando(false);
    }
  }, [nombre]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  if (cargando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#3b4cca" />
        <Text style={styles.texto}>Cargando...</Text>
      </View>
    );
  }

  if (error || !pokemon) {
    return (
      <View style={styles.centro}>
        <Text style={styles.error}>{error ?? 'No se encontró el Pokémon'}</Text>
        <Pressable style={styles.boton} onPress={cargar}>
          <Text style={styles.textoBoton}>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.fondo} contentContainerStyle={styles.contenedor}>
      <Stack.Screen options={{ title: capitalizar(pokemon.nombre) }} />

      <View style={styles.circulo}>
        <Image source={{ uri: pokemon.imagen }} style={styles.imagen} resizeMode="contain" />
      </View>

      <Text style={styles.nombre}>{pokemon.nombre}</Text>

      <View style={styles.datos}>
        <Text style={styles.dato}>Peso: {pokemon.peso}</Text>
        <Text style={styles.dato}>Altura: {pokemon.altura}</Text>
        <Text style={styles.dato}>Tipos: {pokemon.tipos.join(', ')}</Text>
      </View>

      <Text style={styles.subtitulo}>Sprites</Text>
      <View style={styles.sprites}>
        {pokemon.sprites.map((uri) => (
          <Image key={uri} source={{ uri }} style={styles.sprite} resizeMode="contain" />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fondo: {
    backgroundColor: '#f1f3f5',
  },
  contenedor: {
    alignItems: 'center',
    padding: 20,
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
  circulo: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  imagen: {
    width: 150,
    height: 150,
  },
  nombre: {
    fontSize: 28,
    color: '#495057',
    marginVertical: 14,
  },
  datos: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  dato: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  subtitulo: {
    alignSelf: 'flex-start',
    fontSize: 16,
    color: '#868e96',
    marginBottom: 8,
  },
  sprites: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    backgroundColor: '#ffffff',
    paddingVertical: 12,
  },
  sprite: {
    width: 70,
    height: 70,
  },
});