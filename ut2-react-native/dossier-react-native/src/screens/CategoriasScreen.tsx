import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Categoria, insertarCategoria, listarCategorias } from '../db/categorias';

export default function CategoriasScreen() {
  const [nombre, setNombre] = useState<string>('');
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');

  const cargar = useCallback(async () => {
    try {
      setCategorias(await listarCategorias());
    } catch {
      setError('No se pudieron recuperar las categorías.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar])
  );

  const guardar = async () => {
    setMensaje('');
    setError('');

    const nombreLimpio = nombre.trim();
    if (nombreLimpio === '') {
      setError('El nombre de la categoría es obligatorio.');
      return;
    }

    try {
      await insertarCategoria(nombreLimpio);
      setMensaje(`Categoría «${nombreLimpio}» guardada correctamente.`);
      setNombre('');
      await cargar();
    } catch (e) {
      if (e instanceof Error && e.message.includes('UNIQUE')) {
        setError(`La categoría «${nombreLimpio}» ya existe.`);
      } else {
        setError('No se pudo guardar la categoría.');
      }
    }
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.formulario}>
        <Text style={styles.titulo}>Nueva categoría</Text>

        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Ej. Frutas"
        />

        <TouchableOpacity style={styles.boton} onPress={guardar}>
          <Text style={styles.textoBoton}>Guardar categoría</Text>
          <Ionicons name="save-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        {mensaje !== '' && <Text style={styles.mensaje}>{mensaje}</Text>}
        {error !== '' && <Text style={styles.error}>{error}</Text>}
      </View>

      <Text style={styles.subtitulo}>Categorías guardadas ({categorias.length})</Text>

      <FlatList
        data={categorias}
        keyExtractor={(categoria) => String(categoria.id)}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay categorías.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Ionicons name="pricetag-outline" size={22} color="#198754" />
            <Text style={styles.nombre}>{item.nombre}</Text>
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
  formulario: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 12,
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
    marginTop: 12,
  },
  error: {
    fontSize: 15,
    color: '#dc3545',
    textAlign: 'center',
    marginTop: 12,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  lista: {
    padding: 16,
  },
  vacio: {
    textAlign: 'center',
    fontSize: 16,
    color: '#6c757d',
    marginTop: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  nombre: {
    fontSize: 17,
    fontWeight: '600',
    color: '#212529',
  },
});