import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Casa, insertarCasa, listarCasas } from '../db/propietariosCasas';
import { estilos } from '../constants/estilosPropietariosCasas';

export default function CasasScreen() {
  const [referencia, setReferencia] = useState<string>('');
  const [direccion, setDireccion] = useState<string>('');
  const [casas, setCasas] = useState<Casa[]>([]);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');

  const cargar = useCallback(async () => {
    try {
      setCasas(await listarCasas());
    } catch {
      setError('No se pudieron recuperar las casas.');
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

    const referenciaLimpia = referencia.trim();
    const direccionLimpia = direccion.trim();

    if (referenciaLimpia === '' || direccionLimpia === '') {
      setError('La referencia catastral y la dirección son obligatorias.');
      return;
    }

    try {
      await insertarCasa(referenciaLimpia, direccionLimpia);
      setMensaje(`Casa «${referenciaLimpia}» guardada correctamente.`);
      setReferencia('');
      setDireccion('');
      await cargar();
    } catch (e) {
      if (e instanceof Error && (e.message.includes('UNIQUE') || e.message.includes('PRIMARY KEY'))) {
        setError(`Ya existe una casa con la referencia «${referenciaLimpia}».`);
      } else {
        setError('No se pudo guardar la casa.');
      }
    }
  };

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.formulario}>
        <Text style={estilos.titulo}>Nueva casa</Text>

        <TextInput
          style={estilos.input}
          value={referencia}
          onChangeText={setReferencia}
          placeholder="Referencia catastral"
          autoCapitalize="characters"
        />
        <TextInput
          style={estilos.input}
          value={direccion}
          onChangeText={setDireccion}
          placeholder="Dirección"
        />

        <TouchableOpacity style={estilos.boton} onPress={guardar}>
          <Text style={estilos.textoBoton}>Guardar casa</Text>
          <Ionicons name="save-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        {mensaje !== '' && <Text style={estilos.mensaje}>{mensaje}</Text>}
        {error !== '' && <Text style={estilos.error}>{error}</Text>}
      </View>

      <Text style={estilos.subtitulo}>Casas guardadas ({casas.length})</Text>

      <FlatList
        data={casas}
        keyExtractor={(casa) => casa.referencia_catastral}
        contentContainerStyle={estilos.lista}
        ListEmptyComponent={<Text style={estilos.vacio}>Todavía no hay casas.</Text>}
        renderItem={({ item }) => (
          <View style={estilos.card}>
            <Text style={estilos.nombre}>{item.direccion}</Text>
            <Text style={estilos.detalle}>Ref. catastral: {item.referencia_catastral}</Text>
          </View>
        )}
      />
    </View>
  );
}