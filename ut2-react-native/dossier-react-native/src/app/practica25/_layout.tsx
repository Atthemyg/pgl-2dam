import React, { useState } from 'react';
import { View, Text, Pressable, useWindowDimensions, StyleSheet } from 'react-native';
import { Drawer, DrawerContent } from 'expo-router/drawer';
import { router } from 'expo-router';
import { TareasContext, Tarea } from '../practica23/_layout';
import ListaTareasScreen from '../../screens/ListaTareasScreen';
import AboutScreen from '../../screens/AboutScreen';

function drawerPersonalizado(props: any) {
  return (
    <DrawerContent {...props}>
      <View style={styles.cabecera}>
        <Text style={styles.titulo}>Práctica 25</Text>
      </View>

      <Pressable
        style={styles.botonMenu}
        onPress={() => props.navigation.navigate('index')}
      >
        <Text style={styles.textoBoton}>Tareas</Text>
      </Pressable>

      <Pressable
        style={styles.botonMenu}
        onPress={() => props.navigation.navigate('About')}
      >
        <Text style={styles.textoBoton}>About</Text>
      </Pressable>

      <Pressable
        style={styles.botonMenu}
        onPress={() => router.push('/practica24/tareas')}
      >
        <Text style={styles.textoVolver}>← Volver a Práctica 24</Text>
      </Pressable>
    </DrawerContent>
  );
}

export default function Practica25Layout() {
  const dimensions = useWindowDimensions();
  const [tareas, setTareas] = useState<Tarea[]>([]);

  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      <Drawer
        screenOptions={{
          drawerStyle: {
            width: 200,
            backgroundColor: '#e0f2f1',
          },
          drawerActiveTintColor: '#00776a',
          headerTintColor: '#fff',
          headerStyle: {
            backgroundColor: '#00776a',
          },
          drawerType: dimensions.width >= 768 ? 'permanent' : 'front',
        }}
        drawerContent={(props) => drawerPersonalizado(props)}
      >
        <Drawer.Screen
          name="index"
          options={{ title: 'Tareas' }}
        />
        <Drawer.Screen
          name="About"
          options={{ title: 'About' }}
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
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004d40',
  },
  botonMenu: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  textoBoton: {
    fontSize: 15,
    color: '#00695c',
    fontWeight: '500',
  },
  textoVolver: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#004d40',
  },
});
