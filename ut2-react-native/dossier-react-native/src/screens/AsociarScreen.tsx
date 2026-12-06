import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  asociarPropietarioCasa,
  Casa,
  listarCasas,
  listarPropietarios,
  Propietario,
} from '../db/propietariosCasas';
import { estilos } from '../constants/estilosPropietariosCasas';

export default function AsociarScreen() {
  const [propietarios, setPropietarios] = useState<Propietario[]>([]);
  const [casas, setCasas] = useState<Casa[]>([]);
  const [propietarioId, setPropietarioId] = useState<number | null>(null);
  const [casaRef, setCasaRef] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');

  useFocusEffect(
    useCallback(() => {
      (async () => {
        try {
          setPropietarios(await listarPropietarios());
          setCasas(await listarCasas());
        } catch {
          setError('No se pudieron cargar los datos.');
        }
      })();
    }, [])
  );

  const asociar = async () => {
    setMensaje('');
    setError('');

    if (propietarioId === null || casaRef === null) {
      setError('Selecciona un propietario y una casa.');
      return;
    }

    try {
      await asociarPropietarioCasa(propietarioId, casaRef);
      const propietario = propietarios.find((p) => p.id === propietarioId);
      setMensaje(`«${propietario?.nombre ?? propietarioId}» queda asociado a la casa ${casaRef}.`);
      setPropietarioId(null);
      setCasaRef(null);
    } catch (e) {
      const texto = e instanceof Error ? e.message : '';
      if (texto.includes('UNIQUE') || texto.includes('PRIMARY KEY')) {
        setError('Esa asociación ya existe.');
      } else if (texto.includes('FOREIGN KEY')) {
        setError('El propietario o la casa seleccionados no existen.');
      } else {
        setError('No se pudo guardar la asociación.');
      }
    }
  };

  return (
    <ScrollView style={estilos.contenedor}>
      <View style={estilos.formulario}>
        <Text style={estilos.titulo}>Asociar propietario y casa</Text>

        <Text style={estilos.etiqueta}>Propietario</Text>
        {propietarios.length === 0 ? (
          <Text style={estilos.aviso}>No hay propietarios. Crea uno en la primera pestaña.</Text>
        ) : (
          <View style={estilos.chips}>
            {propietarios.map((propietario) => {
              const seleccionado = propietario.id === propietarioId;
              return (
                <TouchableOpacity
                  key={propietario.id}
                  style={[estilos.chip, seleccionado && estilos.chipSeleccionado]}
                  onPress={() => setPropietarioId(propietario.id)}
                >
                  <Text style={[estilos.textoChip, seleccionado && estilos.textoChipSeleccionado]}>
                    {propietario.nombre}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <Text style={estilos.etiqueta}>Casa</Text>
        {casas.length === 0 ? (
          <Text style={estilos.aviso}>No hay casas. Registra una en la pestaña Casas.</Text>
        ) : (
          <View style={estilos.chips}>
            {casas.map((casa) => {
              const seleccionada = casa.referencia_catastral === casaRef;
              return (
                <TouchableOpacity
                  key={casa.referencia_catastral}
                  style={[estilos.chip, seleccionada && estilos.chipSeleccionado]}
                  onPress={() => setCasaRef(casa.referencia_catastral)}
                >
                  <Text style={[estilos.textoChip, seleccionada && estilos.textoChipSeleccionado]}>
                    {casa.direccion}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <TouchableOpacity style={estilos.boton} onPress={asociar}>
          <Text style={estilos.textoBoton}>Asociar</Text>
          <Ionicons name="link-outline" size={20} color="#ffffff" />
        </TouchableOpacity>

        {mensaje !== '' && <Text style={estilos.mensaje}>{mensaje}</Text>}
        {error !== '' && <Text style={estilos.error}>{error}</Text>}
      </View>
    </ScrollView>
  );
}