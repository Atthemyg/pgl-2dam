import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { crearTablaPersonas, insertarPersona } from '../db/personas';
import { Persona, listarPersonas } from '../db/recuperarPersonas';

export default function RecuperarPersonasScreen() {
  const [nombre, setNombre] = useState<string>('');
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [listo, setListo] = useState<boolean>(false);
  const [refrescando, setRefrescando] = useState<boolean>(false);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');

  const cargarPersonas = async () => {
    try {
      setPersonas(await listarPersonas());
    } catch {
      setError('No se pudieron recuperar las personas.');
    }
  };

  useEffect(() => {
    const preparar = async () => {
      try {
        await crearTablaPersonas();
        await cargarPersonas();
        setListo(true);
      } catch {
        setError('No se pudo preparar la base de datos.');
      }
    };
    preparar();
  }, []);

  const guardar = async () => {
    setMensaje('');
    setError('');

    const limpio = nombre.trim();
    if (limpio === '') {
      setError('Escribe un nombre antes de guardar.');
      return;
    }

    try {
      const id = await insertarPersona(limpio);
      await cargarPersonas();
      setMensaje(`Persona guardada: "${limpio}" (id ${id}).`);
      setNombre('');
    } catch {
      setError('No se pudo guardar la persona.');
    }
  };

  const refrescar = async () => {
    setRefrescando(true);
    await cargarPersonas();
    setRefrescando(false);
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Personas</Text>

        <TextInput
          style={styles.input}
          placeholder="Nombre"
          value={nombre}
          onChangeText={setNombre}
          editable={listo}
        />

        <TouchableOpacity
          style={[styles.boton, !listo && styles.botonDeshabilitado]}
          onPress={guardar}
          disabled={!listo}
        >
          <Text style={styles.textoBoton}>Guardar</Text>
          <Ionicons name="save-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        {mensaje !== '' && <Text style={styles.mensaje}>{mensaje}</Text>}
        {error !== '' && <Text style={styles.error}>{error}</Text>}
      </View>

      <Text style={styles.subtitulo}>Personas guardadas ({personas.length})</Text>

      <FlatList
        data={personas}
        keyExtractor={(item) => String(item.id)}
        refreshing={refrescando}
        onRefresh={refrescar}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay personas guardadas.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Ionicons name="person-circle-outline" size={28} color="#0d6efd" />
            <Text style={styles.itemTexto}>{item.nombre}</Text>
            <Text style={styles.itemId}>#{item.id}</Text>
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
    padding: 16,
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 16,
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
  botonDeshabilitado: {
    opacity: 0.5,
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
    marginTop: 10,
  },
  error: {
    fontSize: 15,
    color: '#dc3545',
    textAlign: 'center',
    marginTop: 10,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212529',
    marginTop: 20,
    marginBottom: 8,
  },
  lista: {
    gap: 8,
    paddingBottom: 20,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    gap: 10,
    elevation: 1,
  },
  itemTexto: {
    flex: 1,
    fontSize: 16,
    color: '#212529',
  },
  itemId: {
    fontSize: 14,
    color: '#6c757d',
  },
  vacio: {
    fontSize: 15,
    color: '#6c757d',
    textAlign: 'center',
    marginTop: 20,
  },
});