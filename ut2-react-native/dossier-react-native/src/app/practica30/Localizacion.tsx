import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

type Posicion = {
  latitud: number;
  longitud: number;
  timestamp: number;
};

const CLAVE_HISTORIAL = 'historial_ubicaciones';

export default function LocalizacionScreen() {
  const [permiso, setPermiso] = useState<boolean | null>(null);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [cargando, setCargando] = useState<boolean>(false);
  const [historial, setHistorial] = useState<Posicion[] | null>(null);

  const pedirPermiso = async (): Promise<boolean> => {
    try {
      const respuesta = await Location.requestForegroundPermissionsAsync();
      const concedido = respuesta.status === 'granted';
      setPermiso(concedido);
      if (!concedido) {
        setError('Permiso de ubicación rechazado. No se puede obtener la posición.');
      }
      return concedido;
    } catch {
      setPermiso(false);
      setError('No se pudo solicitar el permiso de ubicación.');
      return false;
    }
  };

  const leerHistorial = async (): Promise<Posicion[]> => {
    const texto = await AsyncStorage.getItem(CLAVE_HISTORIAL);
    return texto ? (JSON.parse(texto) as Posicion[]) : [];
  };

  const guardarUbicacion = async () => {
    setError('');
    setMensaje('');

    const concedido = permiso === true ? true : await pedirPermiso();
    if (!concedido) return;

    setCargando(true);
    try {
      const posicion = await Location.getCurrentPositionAsync({});
      const nueva: Posicion = {
        latitud: posicion.coords.latitude,
        longitud: posicion.coords.longitude,
        timestamp: Date.now(),
      };

      const lista = await leerHistorial();
      lista.push(nueva);
      await AsyncStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(lista));

      setMensaje(
        `Posición guardada: latitud ${nueva.latitud}, longitud ${nueva.longitud} ` +
          `(${new Date(nueva.timestamp).toLocaleString()}).`
      );
      if (historial !== null) setHistorial(lista);
    } catch {
      setError('No se pudo obtener o guardar la posición. Revisa que el GPS esté activado.');
    } finally {
      setCargando(false);
    }
  };

  const mostrarHistorial = async () => {
    setError('');
    setMensaje('');
    try {
      setHistorial(await leerHistorial());
    } catch {
      setError('No se pudo leer el historial guardado.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Ionicons name="location-outline" size={50} color="#0d6efd" style={styles.icono} />
        <Text style={styles.titulo}>Historial de ubicaciones</Text>

        <TouchableOpacity
          style={[styles.boton, styles.botonSecundario]}
          onPress={guardarUbicacion}
          disabled={cargando}
        >
          <Text style={styles.textoBoton}>Obtener ubicación</Text>
          <Ionicons name="navigate-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.boton} onPress={mostrarHistorial}>
          <Text style={styles.textoBoton}>Historial</Text>
          <Ionicons name="time-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        {cargando && <ActivityIndicator size="large" color="#0d6efd" style={styles.cargando} />}

        {mensaje !== '' && <Text style={styles.mensaje}>{mensaje}</Text>}
        {error !== '' && <Text style={styles.error}>{error}</Text>}

        {historial !== null && (
          <View style={styles.resultado}>
            <Text style={styles.resultadoTitulo}>
              Historial ({historial.length} {historial.length === 1 ? 'posición' : 'posiciones'})
            </Text>
            {historial.length === 0 && (
              <Text style={styles.resultadoTexto}>Todavía no hay posiciones guardadas.</Text>
            )}
            {historial.map((p, i) => (
              <View key={`${p.timestamp}-${i}`} style={styles.item}>
                <Text style={styles.itemTitulo}>#{i + 1}</Text>
                <Text style={styles.resultadoTexto}>Latitud: {p.latitud}</Text>
                <Text style={styles.resultadoTexto}>Longitud: {p.longitud}</Text>
                <Text style={styles.resultadoTexto}>
                  Fecha: {new Date(p.timestamp).toLocaleString()}
                </Text>
              </View>
            ))}
          </View>
        )}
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
  botonSecundario: {
    backgroundColor: '#0d6efd',
  },
  cargando: {
    marginVertical: 12,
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
  textoBoton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultado: {
    width: '100%',
    backgroundColor: '#e9ecef',
    borderRadius: 8,
    padding: 14,
    marginTop: 16,
  },
  resultadoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 6,
  },
  resultadoTexto: {
    fontSize: 15,
    color: '#495057',
  },
  item: {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    padding: 10,
    marginTop: 8,
  },
  itemTitulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0d6efd',
    marginBottom: 2,
  },
});