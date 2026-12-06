import React, { useState } from 'react';
import { Drawer } from 'expo-router/drawer';
import { TareasContext, Tarea } from '../practica23/_layout';

export default function Practica24Layout() {
  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, texto: 'Repasar Expo Router', completada: true },
    { id: 2, texto: 'Implementar Context', completada: false },
  ]);

  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      <Drawer>
        <Drawer.Screen
          name="tareas"
          options={{ title: 'Tareas', drawerLabel: 'Tareas', headerShown: false }}
        />
        <Drawer.Screen
          name="About"
          options={{ title: 'About', drawerLabel: 'About' }}
        />
      </Drawer>
    </TareasContext.Provider>
  );
}
