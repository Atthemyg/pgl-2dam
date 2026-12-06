import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { obtenerNoticias, Noticia } from '../api/rss';

export default function Noticias() {
  const router = useRouter();
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const cargar = async () => {
      try {
        setNoticias(await obtenerNoticias());
      } catch {
        setError('No se pudieron cargar las noticias. Revisa la conexión o la fuente RSS.');
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  const abrirNoticia = (noticia: Noticia) => {
    router.push({
      pathname: '/practica31/Noticia',
      params: { url: noticia.enlace, titulo: noticia.titulo },
    });
  };

  if (cargando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#0d6efd" />
      </View>
    );
  }

  if (error !== '') {
    return (
      <View style={styles.centro}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={noticias}
      keyExtractor={(item, indice) => `${item.enlace}-${indice}`}
      contentContainerStyle={styles.lista}
      ListEmptyComponent={<Text style={styles.vacio}>No hay noticias disponibles.</Text>}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.item} onPress={() => abrirNoticia(item)}>
          <Text style={styles.titulo}>{item.titulo}</Text>
          <Text style={styles.enlace} numberOfLines={1}>
            {item.enlace}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  lista: {
    padding: 16,
    gap: 12,
    backgroundColor: '#f8f9fa',
  },
  item: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 4,
  },
  enlace: {
    fontSize: 13,
    color: '#0d6efd',
  },
  error: {
    fontSize: 15,
    color: '#dc3545',
    textAlign: 'center',
  },
  vacio: {
    fontSize: 15,
    color: '#6c757d',
    textAlign: 'center',
    marginTop: 20,
  },
});