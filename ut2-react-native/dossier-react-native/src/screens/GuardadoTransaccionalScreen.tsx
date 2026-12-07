import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { saveAtOnce } from '../db/guardadoTransaccional';
import { Casa, listarCasas } from '../db/propietariosCasas';

export default function GuardadoTransaccionalScreen() {
  const [casas, setCasas] = useState<Casa[]>([]);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [ocupado, setOcupado] = useState<boolean>(false);

  const cargar = async (): Promise<number> => {
    const lista = await listarCasas();
    setCasas(lista);
    return lista.length;
  };

  useEffect(() => {
    cargar().catch(() => setError('No se pudo leer la base de datos.'));
  }, []);

  const guardarCorrecto = async () => {
    setMensaje('');
    setError('');
    setOcupado(true);
    try {
      const antes = casas.length;
      const marca = Date.now();
      await saveAtOnce([
        { referencia_catastral: `TRX-${marca}-A`, direccion: 'Calle Transacción 1' },
        { referencia_catastral: `TRX-${marca}-B`, direccion: 'Calle Transacción 2' },
        { referencia_catastral: `TRX-${marca}-C`, direccion: 'Calle Transacción 3' },
      ]);
      const despues = await cargar();
      setMensaje(`Se guardaron las 3 casas. Antes: ${antes} casas. Después: ${despues} casas.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudieron guardar las casas.');
    } finally {
      setOcupado(false);
    }
  };

  const guardarConError = async () => {
    setMensaje('');
    setError('');
    setOcupado(true);
    const antes = casas.length;
    const marca = Date.now();
    try {
      await saveAtOnce([
        { referencia_catastral: `ERR-${marca}-A`, direccion: 'Calle Error 1' },
        { referencia_catastral: `ERR-${marca}-B`, direccion: 'Calle Error 2' },
        { referencia_catastral: `ERR-${marca}-A`, direccion: 'Calle Error 3 (repetida)' },
      ]);
      setMensaje('Se guardaron las casas.');
    } catch (e) {
      const despues = await cargar();
      const motivo = e instanceof Error ? e.message : 'Error desconocido.';
      setError(
        `Transacción cancelada: ${motivo} No se guardó ninguna casa. ` +
          `Antes: ${antes} casas. Después: ${despues} casas.`
      );
    } finally {
      setOcupado(false);
    }
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Ionicons name="shield-checkmark-outline" size={46} color="#198754" style={styles.icono} />
        <Text style={styles.titulo}>Guardado transaccional</Text>

        <TouchableOpacity
          style={[styles.boton, ocupado && styles.botonDeshabilitado]}
          onPress={guardarCorrecto}
          disabled={ocupado}
        >
          <Text style={styles.textoBoton}>Guardar caso correcto</Text>
          <Ionicons name="checkmark-circle-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.boton, styles.botonError, ocupado && styles.botonDeshabilitado]}
          onPress={guardarConError}
          disabled={ocupado}
        >
          <Text style={styles.textoBoton}>Guardar caso con error</Text>
          <Ionicons name="alert-circle-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        {mensaje !== '' && <Text style={styles.mensaje}>{mensaje}</Text>}
        {error !== '' && <Text style={styles.error}>{error}</Text>}
      </View>

      <Text style={styles.subtitulo}>Casas en la base de datos ({casas.length})</Text>

      <FlatList
        data={casas}
        keyExtractor={(item) => item.referencia_catastral}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={<Text style={styles.vacio}>No hay casas guardadas.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemDireccion}>{item.direccion}</Text>
            <Text style={styles.itemReferencia}>{item.referencia_catastral}</Text>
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
  icono: {
    marginBottom: 8,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 16,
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
  botonError: {
    backgroundColor: '#dc3545',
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
    marginTop: 4,
  },
  error: {
    fontSize: 15,
    color: '#dc3545',
    textAlign: 'center',
    marginTop: 4,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212529',
    marginTop: 16,
    marginBottom: 8,
  },
  lista: {
    gap: 8,
    paddingBottom: 20,
  },
  item: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    elevation: 1,
  },
  itemDireccion: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212529',
  },
  itemReferencia: {
    fontSize: 13,
    color: '#6c757d',
    marginTop: 2,
  },
  vacio: {
    fontSize: 15,
    color: '#6c757d',
    textAlign: 'center',
    marginTop: 20,
  },
});