import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  CategoriaConProductos,
  listarCategoriasConProductos,
} from '../db/categoriasProductos';

const MODO_DEPURACION = true;

export default function CategoriasConProductosScreen() {
  const [categorias, setCategorias] = useState<CategoriaConProductos[]>([]);
  const [error, setError] = useState<string>('');

  const cargar = useCallback(async () => {
    try {
      setCategorias(await listarCategoriasConProductos());
      setError('');
    } catch {
      setError('No se pudieron recuperar las categorías con sus productos.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar])
  );

  return (
    <View style={styles.contenedor}>
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={categorias}
        keyExtractor={(categoria) => String(categoria.id)}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={<Text style={styles.vacio}>No hay categorías guardadas.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cabecera}>
              <Ionicons name="pricetag-outline" size={22} color="#198754" />
              <Text style={styles.nombreCategoria}>{item.nombre}</Text>
              <Text style={styles.contador}>
                {item.productos.length} {item.productos.length === 1 ? 'producto' : 'productos'}
              </Text>
            </View>

            {item.productos.length === 0 ? (
              <Text style={styles.sinProductos}>Sin productos en esta categoría.</Text>
            ) : (
              item.productos.map((producto) => (
                <View key={producto.id} style={styles.filaProducto}>
                  <Text style={styles.nombreProducto}>{producto.nombre}</Text>
                  <Text style={styles.precio}>{producto.precio.toFixed(2)} €</Text>
                </View>
              ))
            )}

            {MODO_DEPURACION && (
              <Text style={styles.json}>{JSON.stringify(item.productos)}</Text>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  lista: {
    padding: 16,
  },
  vacio: {
    textAlign: 'center',
    fontSize: 16,
    color: '#6c757d',
    marginTop: 30,
  },
  error: {
    color: '#dc3545',
    textAlign: 'center',
    padding: 10,
  },
  card: {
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
  cabecera: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  nombreCategoria: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529',
  },
  contador: {
    fontSize: 13,
    color: '#6c757d',
  },
  sinProductos: {
    fontSize: 14,
    color: '#6c757d',
    fontStyle: 'italic',
  },
  filaProducto: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  nombreProducto: {
    fontSize: 15,
    color: '#212529',
  },
  precio: {
    fontSize: 15,
    fontWeight: '600',
    color: '#198754',
  },
  json: {
    marginTop: 10,
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#e9ecef',
    fontSize: 12,
    color: '#495057',
  },
});