import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';import { Asociacion, eliminarAsociacion, listarAsociaciones } from '../db/asociaciones';
import { estilos } from '../constants/estilosPropietariosCasas';

export default function EliminarAsociacionScreen() {
  const [propietarioTexto, setPropietarioTexto] = useState<string>('');
  const [referencia, setReferencia] = useState<string>('');
  const [asociaciones, setAsociaciones] = useState<Asociacion[]>([]);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');

  const cargar = useCallback(async () => {
    try {
      setAsociaciones(await listarAsociaciones());
    } catch {
      setError('No se pudieron recuperar las asociaciones.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar])
  );

  const eliminar = async () => {
    setMensaje('');
    setError('');

    const propietarioId = Number(propietarioTexto.trim());
    const referenciaLimpia = referencia.trim();

    if (
      propietarioTexto.trim() === '' ||
      !Number.isInteger(propietarioId) ||
      propietarioId <= 0
    ) {
      setError('El identificador del propietario debe ser un número entero positivo.');
      return;
    }
    if (referenciaLimpia === '') {
      setError('La referencia de la casa es obligatoria.');
      return;
    }

    try {
      const borradas = await eliminarAsociacion(propietarioId, referenciaLimpia);

      if (borradas === 0) {
        setError('No existe esa asociación, así que no se ha borrado nada.');
      } else {
        setMensaje(
          `Asociación eliminada. El propietario ${propietarioId} y la casa ${referenciaLimpia} siguen guardados.`
        );
        setPropietarioTexto('');
        setReferencia('');
      }
      await cargar();
    } catch {
      setError('No se pudo eliminar la asociación.');
    }
  };

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.formulario}>
        <Text style={estilos.titulo}>Eliminar asociación</Text>

        <TextInput
          style={estilos.input}
          value={propietarioTexto}
          onChangeText={setPropietarioTexto}
          placeholder="Identificador del propietario"
          keyboardType="numeric"
        />
        <TextInput
          style={estilos.input}
          value={referencia}
          onChangeText={setReferencia}
          placeholder="Referencia de la casa"
          autoCapitalize="characters"
        />

        <TouchableOpacity style={[estilos.boton, { backgroundColor: '#dc3545' }]} onPress={eliminar}>
          <Text style={estilos.textoBoton}>Eliminar asociación</Text>
          <Ionicons name="trash-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        {mensaje !== '' && <Text style={estilos.mensaje}>{mensaje}</Text>}
        {error !== '' && <Text style={estilos.error}>{error}</Text>}
      </View>

      <Text style={estilos.subtitulo}>Asociaciones actuales ({asociaciones.length})</Text>

      <FlatList
        data={asociaciones}
        keyExtractor={(a) => `${a.propietario_id}-${a.casa_ref}`}
        contentContainerStyle={estilos.lista}
        ListEmptyComponent={<Text style={estilos.vacio}>No hay asociaciones guardadas.</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={estilos.card}
            onPress={() => {
              setPropietarioTexto(String(item.propietario_id));
              setReferencia(item.casa_ref);
            }}
          >
            <Text style={estilos.nombre}>
              {item.propietario} (id {item.propietario_id})
            </Text>
            <Text style={estilos.detalle}>
              {item.direccion} · Referencia: {item.casa_ref}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}