import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { insertarProducto } from '../db/productos';

export default function AnadirProductoScreen() {
  const [nombre, setNombre] = useState<string>('');
  const [precio, setPrecio] = useState<string>('');
  const [stock, setStock] = useState<string>('');
  const [descontinuado, setDescontinuado] = useState<boolean>(false);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');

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

    try {
      await insertarProducto(nombreLimpio, precioNumero, stockNumero, descontinuado);
      setMensaje(`Producto «${nombreLimpio}» guardado correctamente.`);
      setNombre('');
      setPrecio('');
      setStock('');
      setDescontinuado(false);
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