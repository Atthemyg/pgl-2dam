import React, { useCallback, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { listarPropietariosConCasas, PropietarioConCasas } from '../db/propietariosCasas';
import { estilos } from '../constants/estilosPropietariosCasas';

const MODO_DEPURACION = true;

export default function PropietariosConCasasScreen() {
  const [propietarios, setPropietarios] = useState<PropietarioConCasas[]>([]);
  const [error, setError] = useState<string>('');

  const cargar = useCallback(async () => {
    try {
      setPropietarios(await listarPropietariosConCasas());
      setError('');
    } catch {
      setError('No se pudieron recuperar los propietarios con sus casas.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar])
  );

  return (
    <View style={estilos.contenedor}>
      {error !== '' && <Text style={estilos.error}>{error}</Text>}

      <FlatList
        data={propietarios}
        keyExtractor={(propietario) => String(propietario.id)}
        contentContainerStyle={estilos.lista}
        ListEmptyComponent={<Text style={estilos.vacio}>No hay propietarios guardados.</Text>}
        renderItem={({ item }) => (
          <View style={estilos.card}>
            <Text style={estilos.nombre}>{item.nombre}</Text>
            <Text style={estilos.detalle}>
              {item.casas.length} {item.casas.length === 1 ? 'casa' : 'casas'}
            </Text>

            {item.casas.length === 0 ? (
              <Text style={estilos.sinCasas}>Sin casas asociadas.</Text>
            ) : (
              item.casas.map((casa) => (
                <View key={casa.referencia_catastral} style={estilos.casa}>
                  <Text style={estilos.nombre}>{casa.direccion}</Text>
                  <Text style={estilos.detalle}>Ref. catastral: {casa.referencia_catastral}</Text>
                </View>
              ))
            )}

            {MODO_DEPURACION && <Text style={estilos.json}>{JSON.stringify(item)}</Text>}
          </View>
        )}
      />
    </View>
  );
}