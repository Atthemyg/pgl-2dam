import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { insertarPropietario, listarPropietarios, Propietario } from '../db/propietariosCasas';
import { estilos } from '../constants/estilosPropietariosCasas';

export default function PropietariosScreen() {
  const [nombre, setNombre] = useState<string>('');
  const [propietarios, setPropietarios] = useState<Propietario[]>([]);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');

  const cargar = useCallback(async () => {
    try {
      setPropietarios(await listarPropietarios());
    } catch {
      setError('No se pudieron recuperar los propietarios.');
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
      setError('El nombre del propietario es obligatorio.');
      return;
    }

    try {
      const id = await insertarPropietario(nombreLimpio);
      setMensaje(`Propietario «${nombreLimpio}» guardado con el identificador ${id}.`);
      setNombre('');
      await cargar();
    } catch {
      setError('No se pudo guardar el propietario.');
    }
  };

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.formulario}>
        <Text style={estilos.titulo}>Nuevo propietario</Text>

        <TextInput
          style={estilos.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Nombre y apellidos"
        />

        <TouchableOpacity style={estilos.boton} onPress={guardar}>
          <Text style={estilos.textoBoton}>Guardar propietario</Text>
          <Ionicons name="save-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        {mensaje !== '' && <Text style={estilos.mensaje}>{mensaje}</Text>}
        {error !== '' && <Text style={estilos.error}>{error}</Text>}
      </View>

      <Text style={estilos.subtitulo}>Propietarios guardados ({propietarios.length})</Text>

      <FlatList
        data={propietarios}
        keyExtractor={(propietario) => String(propietario.id)}
        contentContainerStyle={estilos.lista}
        ListEmptyComponent={<Text style={estilos.vacio}>Todavía no hay propietarios.</Text>}
        renderItem={({ item }) => (
          <View style={estilos.card}>
            <Text style={estilos.nombre}>{item.nombre}</Text>
            <Text style={estilos.detalle}>Identificador: {item.id}</Text>
          </View>
        )}
      />
    </View>
  );
}