import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Categoria, listarCategorias } from '../db/categorias';
import {
  insertarProductoConCategoria,
  prepararTiendaConCategorias,
} from '../db/productosCategorias';

export default function AnadirProductoCategoriaScreen() {
  const [nombre, setNombre] = useState<string>('');
  const [precio, setPrecio] = useState<string>('');
  const [stock, setStock] = useState<string>('');
  const [descontinuado, setDescontinuado] = useState<boolean>(false);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [categoriaId, setCategoriaId] = useState<number | null>(null);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');

  useFocusEffect(
    useCallback(() => {
      (async () => {
        try {
          await prepararTiendaConCategorias();
          setCategorias(await listarCategorias());
        } catch {
          setError('No se pudieron cargar las categorías.');
        }
      })();
    }, [])
  );

  const guardar = async () => {
    setMensaje('');
    setError('');

    const nombreLimpio = nombre.trim();
    const precioNumero = Number(precio.trim().replace(',', '.'));
    const stockNumero = stock.trim() === '' ? 0 : Number(stock.trim());

    if (nombreLimpio === '') {
      setError('El nombre es obligatorio.');
      return;
    }
    if (precio.trim() === '' || Number.isNaN(precioNumero) || precioNumero < 0) {
      setError('Introduce un precio válido (número mayor o igual que 0).');
      return;
    }
    if (!Number.isInteger(stockNumero) || stockNumero < 0) {
      setError('El stock debe ser un número entero mayor o igual que 0.');
      return;
    }
    if (categoriaId === null) {
      setError('Selecciona una categoría para el producto.');
      return;
    }

    try {
      await insertarProductoConCategoria(
        nombreLimpio,
        precioNumero,
        stockNumero,
        descontinuado,
        categoriaId
      );
      const categoria = categorias.find((c) => c.id === categoriaId);
      setMensaje(
        `Producto «${nombreLimpio}» guardado en la categoría «${categoria?.nombre ?? categoriaId}».`
      );
      setNombre('');
      setPrecio('');
      setStock('');
      setDescontinuado(false);
      setCategoriaId(null);
    } catch {
      setError('No se pudo guardar el producto en la base de datos.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Ionicons name="cart-outline" size={50} color="#198754" style={styles.icono} />
        <Text style={styles.titulo}>Nuevo producto</Text>

        <Text style={styles.etiqueta}>Nombre</Text>
        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Ej. Manzanas"
        />

        <Text style={styles.etiqueta}>Precio (€)</Text>
        <TextInput
          style={styles.input}
          value={precio}
          onChangeText={setPrecio}
          placeholder="Ej. 2.50"
          keyboardType="decimal-pad"
        />

        <Text style={styles.etiqueta}>Stock</Text>
        <TextInput
          style={styles.input}
          value={stock}
          onChangeText={setStock}
          placeholder="Ej. 20"
          keyboardType="numeric"
        />

        <Text style={styles.etiqueta}>Categoría</Text>
        {categorias.length === 0 ? (
          <Text style={styles.aviso}>
            No hay categorías. Crea una en la pestaña Categorías.
          </Text>
        ) : (
          <View style={styles.chips}>
            {categorias.map((categoria) => {
              const seleccionada = categoria.id === categoriaId;
              return (
                <TouchableOpacity
                  key={categoria.id}
                  style={[styles.chip, seleccionada && styles.chipSeleccionado]}
                  onPress={() => setCategoriaId(categoria.id)}
                >
                  <Text style={[styles.textoChip, seleccionada && styles.textoChipSeleccionado]}>
                    {categoria.nombre}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <View style={styles.filaSwitch}>
          <Text style={styles.etiquetaSwitch}>Descontinuado</Text>
          <Switch value={descontinuado} onValueChange={setDescontinuado} />
        </View>

        <TouchableOpacity style={styles.boton} onPress={guardar}>
          <Text style={styles.textoBoton}>Guardar producto</Text>
          <Ionicons name="save-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        {mensaje !== '' && <Text style={styles.mensaje}>{mensaje}</Text>}
        {error !== '' && <Text style={styles.error}>{error}</Text>}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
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
  icono: {
    marginBottom: 12,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 20,
  },
  etiqueta: {
    alignSelf: 'flex-start',
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 6,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  aviso: {
    alignSelf: 'flex-start',
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 12,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignSelf: 'flex-start',
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    borderWidth: 1,
    borderColor: '#198754',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: '#ffffff',
  },
  chipSeleccionado: {
    backgroundColor: '#198754',
  },
  textoChip: {
    fontSize: 15,
    color: '#198754',
    fontWeight: '600',
  },
  textoChipSeleccionado: {
    color: '#ffffff',
  },
  filaSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
  },
  etiquetaSwitch: {
    fontSize: 16,
    color: '#212529',
  },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#198754',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
    width: '100%',
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  mensaje: {
    fontSize: 15,
    color: '#198754',
    textAlign: 'center',
    marginTop: 14,
  },
  error: {
    fontSize: 15,
    color: '#dc3545',
    textAlign: 'center',
    marginTop: 14,
  },
});