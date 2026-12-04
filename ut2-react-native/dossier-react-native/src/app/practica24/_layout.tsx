import React, { useState } from 'react';
import { View, Text, Pressable, useWindowDimensions, StyleSheet } from 'react-native';
import { Drawer, DrawerContent } from 'expo-router/drawer';
import { TareasContext, Tarea } from '../practica23/_layout';

function drawerPersonalizado(props: any) {
  return (
    <DrawerContent {...props}>
      <View style={styles.cabeceraDrawer}>
        <Text style={styles.tituloDrawer}>Mascotas</Text>
      </View>

      <Pressable
        onPress={() => props.navigation.navigate('About')}
        style={styles.itemExtra}
      >
        <Text style={styles.textoItemExtra}>Help</Text>
      </Pressable>
    </DrawerContent>
  );
}

export default function Practica24Layout() {
  const dimensions = useWindowDimensions();
  const [tareas, setTareas] = useState<Tarea[]>([]);

  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      <Drawer
        screenOptions={{
          drawerStyle: {
            width: 250,
            backgroundColor: '#f3f8f7',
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
          name="tareas"
          options={{
            title: 'Tareas',
            headerShown: false, 
          }}
        />
        <Drawer.Screen
          name="About"
          options={{
            title: 'About',
          }}
        />
      </Drawer>
    </TareasContext.Provider>
  );
}

const styles = StyleSheet.create({
  cabeceraDrawer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    marginBottom: 8,
  },
  tituloDrawer: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00776a',
  },
  itemExtra: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  textoItemExtra: {
    fontSize: 15,
    color: '#333',
  },
});
