import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Drawer, DrawerContent } from 'expo-router/drawer';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const opciones = [
  { nombre: 'gatos', titulo: 'Gatos', icono: 'cat' },
  { nombre: 'perros', titulo: 'Perros', icono: 'dog' },
] as const;

function contenidoDrawer(props: any) {
  const activa = props.state.routes[props.state.index].name;

  return (
    <DrawerContent {...props}>
      <View style={styles.cabecera}>
        <Image source={require('../../../assets/gato.jpeg')} style={styles.avatar} />
        <Text style={styles.titulo}>Mascotas</Text>
      </View>

      {opciones.map((opcion) => (
        <Pressable
          key={opcion.nombre}
          style={[styles.opcion, activa === opcion.nombre && styles.opcionActiva]}
          onPress={() => props.navigation.navigate(opcion.nombre)}
        >
          <MaterialCommunityIcons name={opcion.icono} size={24} color="#495057" />
          <Text style={styles.textoOpcion}>{opcion.titulo}</Text>
        </Pressable>
      ))}
    </DrawerContent>
  );
}

export default function DrawerP26Layout() {
  return (
    <Drawer
      screenOptions={{ headerShown: false }}
      drawerContent={(props) => contenidoDrawer(props)}
    >
      <Drawer.Screen name="gatos" options={{ title: 'Gatos' }} />
      <Drawer.Screen name="perros" options={{ title: 'Perros' }} />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  cabecera: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 8,
  },
  titulo: {
    fontSize: 14,
    color: '#6c757d',
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    gap: 16,
  },
  opcionActiva: {
    backgroundColor: '#e9ecef',
  },
  textoOpcion: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
  },
});