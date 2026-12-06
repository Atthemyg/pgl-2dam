import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type Coordenadas = {
  latitud: number;
  longitud: number;
};

type Props = {
  coordenadas: Coordenadas | null;
  mensaje: string;
  error: string;
  cargando: boolean;
  onPedirPermiso: () => void;
  onObtenerUbicacion: () => void;
};

export default function LocalizacionScreen({
  coordenadas,
  mensaje,
  error,
  cargando,
  onPedirPermiso,
  onObtenerUbicacion,
}: Props) {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Ionicons name="location-outline" size={50} color="#0d6efd" style={styles.icono} />
        <Text style={styles.titulo}>Localización del dispositivo</Text>

        <TouchableOpacity style={styles.boton} onPress={onPedirPermiso}>
          <Text style={styles.textoBoton}>Solicitar permiso</Text>
          <Ionicons name="lock-open-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.boton, styles.botonSecundario]}
          onPress={onObtenerUbicacion}
          disabled={cargando}
        >
          <Text style={styles.textoBoton}>Obtener ubicación</Text>
          <Ionicons name="navigate-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        {cargando && <ActivityIndicator size="large" color="#0d6efd" style={styles.cargando} />}

        {mensaje !== '' && <Text style={styles.mensaje}>{mensaje}</Text>}
        {error !== '' && <Text style={styles.error}>{error}</Text>}

        {coordenadas && (
          <View style={styles.resultado}>
            <Text style={styles.resultadoTitulo}>Posición actual</Text>
            <Text style={styles.resultadoTexto}>Latitud: {coordenadas.latitud}</Text>
            <Text style={styles.resultadoTexto}>Longitud: {coordenadas.longitud}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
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
});