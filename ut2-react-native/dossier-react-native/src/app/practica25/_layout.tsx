
import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';

import { Drawer } from 'expo-router/drawer';
import { DrawerContentScrollView } from '@react-navigation/drawer';

import { TareasContext, Tarea } from '../practica23/_layout';

function DrawerPersonalizado(props: any) {
  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.cabecera}>
        <Text style={styles.titulo}>Práctica 25</Text>
        <Text style={styles.subtitulo}>
          Menú de navegación
        </Text>
      </View>

      <Pressable
        style={styles.opcion}
        onPress={() => props.navigation.navigate('tareas')}
      >
        <Text style={styles.textoOpcion}>📋 Tareas</Text>
      </Pressable>

      <Pressable
        style={styles.opcion}
        onPress={() => props.navigation.navigate('About')}
      >
        <Text style={styles.textoOpcion}>ℹ️ About</Text>
      </Pressable>

    </DrawerContentScrollView>
  );
}

export default function Practica25Layout() {
  const dimensions = useWindowDimensions();

  const [tareas, setTareas] = useState<Tarea[]>([
    {
      id: 1,
      texto: 'Repasar Expo Router',
      completada: true,
    },
    {
      id: 2,
      texto: 'Implementar Context',
      completada: false,
    },
  ]);

  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      <Drawer
        screenOptions={{
          drawerStyle: {
            width: 200,
            backgroundColor: '#e0f2f1',
          },
          drawerActiveTintColor: '#00796b',
          headerTintColor: '#fff',
          headerStyle: {
            backgroundColor: '#00796b',
          },
          drawerType:
            dimensions.width >= 768 ? 'permanent' : 'front',
        }}
        drawerContent={(props) => (
          <DrawerPersonalizado {...props} />
        )}
      >
        <Drawer.Screen
          name="tareas"
          options={{
            title: 'Tareas',
            drawerLabel: 'Tareas',
            headerShown: false,
          }}
        />

        <Drawer.Screen
          name="About"
          options={{
            title: 'About',
            drawerLabel: 'About',
          }}
        />
      </Drawer>
    </TareasContext.Provider>
  );
}

const styles = StyleSheet.create({
  cabecera: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#b2dfdb',
    marginBottom: 8,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004d40',
  },
  subtitulo: {
    fontSize: 13,
    color: '#546e6a',
    marginTop: 4,
  },
  opcion: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  textoOpcion: {
    fontSize: 16,
    color: '#004d40',
    fontWeight: '500',
  },
});
