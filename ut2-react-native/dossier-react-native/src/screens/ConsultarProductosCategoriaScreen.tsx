import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, Switch, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { buscarProductosConCategoria, ProductoConCategoria } from '../db/productosCategorias';

const aNumero = (texto: string): number | null => {
  const limpio = texto.trim().replace(',', '.');
  if (limpio === '') return null;
  const numero = Number(limpio);
  return Number.isNaN(numero) ? null : numero;
};

export default function ConsultarProductosCategoriaScreen() {
  const [nombre, setNombre] = useState<string>('');
  const [precioMin, setPrecioMin] = useState<string>('');
  const [precioMax, setPrecioMax] = useState<string>('');
  const [ordenarPorNombre, setOrdenarPorNombre] = useState<boolean>(false);
  const [productos, setProductos] = useState<ProductoConCategoria[]>([]);
  const [error, setError] = useState<string>('');

  const cargar = useCallback(async () => {
    try {
      const filas = await buscarProductosConCategoria({
        nombre,
        precioMin: aNumero(precioMin),
        precioMax: aNumero(precioMax),
        ordenarPorNombre,
      });
      setProductos(filas);
      setError('');
    } catch {
      setError('No se pudieron consultar los productos.');
    }
  }, [nombre, precioMin, precioMax, ordenarPorNombre]);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar])
  );

  return (
    <View style={styles.contenedor}>
      <View style={styles.filtros}>
        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Buscar por nombre"
        />

        <View style={styles.filaPrecios}>
          <TextInput
            style={[styles.input, styles.inputPrecio]}
            value={precioMin}
            onChangeText={setPrecioMin}
            placeholder="Precio mín."
            keyboardType="decimal-pad"
          />
          <TextInput
            style={[styles.input, styles.inputPrecio]}
            value={precioMax}
            onChangeText={setPrecioMax}
            placeholder="Precio máx."
            keyboardType="decimal-pad"
          />
        </View>

        <View style={styles.filaSwitch}>
          <Text style={styles.etiquetaSwitch}>Ordenar por nombre (A-Z)</Text>
          <Switch value={ordenarPorNombre} onValueChange={setOrdenarPorNombre} />
        </View>
      </View>

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={productos}
        keyExtractor={(producto) => String(producto.id)}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay productos que coincidan con los filtros.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.info}>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.categoria}>
                Categoría: {item.categoria ?? 'Sin categoría'}
              </Text>
              <Text style={styles.detalle}>Stock: {item.stock}</Text>
              {item.descontinuado === 1 && (
                <Text style={styles.descontinuado}>Descontinuado</Text>
              )}
            </View>
            <Text style={styles.precio}>{item.precio.toFixed(2)} €</Text>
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
  filtros: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 10,
    backgroundColor: '#ffffff',
  },
  filaPrecios: {
    flexDirection: 'row',
    gap: 10,
  },
  inputPrecio: {
    flex: 1,
  },
  filaSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  etiquetaSwitch: {
    fontSize: 16,
    color: '#212529',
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  info: {
    flex: 1,
  },
  nombre: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#212529',
  },
  categoria: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0d6efd',
    marginTop: 2,
  },
  detalle: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 2,
  },
  descontinuado: {
    fontSize: 13,
    fontWeight: '600',
    color: '#dc3545',
    marginTop: 2,
  },
  precio: {
    fontSize: 17,
    fontWeight: '600',
    color: '#198754',
  },
});