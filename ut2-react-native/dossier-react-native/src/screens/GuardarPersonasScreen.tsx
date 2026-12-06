import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { listarTablas } from '../db/database';
import { contarPersonas, crearTablaPersonas, insertarPersona } from '../db/personas';

export default function GuardarPersonasScreen() {
  const [nombre, setNombre] = useState<string>('');
  const [listo, setListo] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const preparar = async () => {
      try {
        await crearTablaPersonas();
        setTotal(await contarPersonas());
        console.log('Tablas en la base de datos:', await listarTablas());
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
      setTotal(await contarPersonas());
      setMensaje(`Persona guardada: "${limpio}" (id ${id}).`);
      setNombre('');
    } catch {
      setError('No se pudo guardar la persona.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.contenedor} keyboardShouldPersistTaps="handled">
      <View style={styles.tarjeta}>
        <Ionicons name="person-add-outline" size={50} color="#198754" style={styles.icono} />
        <Text style={styles.titulo}>Guardar personas</Text>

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

        <Text style={styles.total}>Personas guardadas: {total}</Text>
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
    textAlign: 'center',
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
    marginBottom: 12,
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
    marginTop: 8,
  },
  error: {
    fontSize: 15,
    color: '#dc3545',
    textAlign: 'center',
    marginTop: 8,
  },
  total: {
    fontSize: 15,
    color: '#495057',
    marginTop: 16,
  },
});