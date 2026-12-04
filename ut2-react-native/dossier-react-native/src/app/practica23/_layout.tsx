import React, { createContext, useContext, useState } from 'react';
import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export interface Tarea {
  id: number;
  texto: string;
  completada: boolean;
}

interface TareasContextType {
  tareas: Tarea[];
  setTareas: React.Dispatch<React.SetStateAction<Tarea[]>>;
}

export const TareasContext = createContext<TareasContextType | undefined>(undefined);

export function useTareas() {
  const context = useContext(TareasContext);
  if (!context) {
    throw new Error('useTareas debe usarse dentro de un TareasContext.Provider');
  }
  return context;
}

export default function Practica23Layout() {
  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, texto: 'Configurar Drawer y Stack', completada: true },
    { id: 2, texto: 'Crear subcarpeta de tareas', completada: false },
  ]);

  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Drawer>
          <Drawer.Screen
            name="index"
            options={{
              drawerLabel: 'Inicio',
              title: 'Práctica 23',
            }}
          />
          <Drawer.Screen
            name="tareas"
            options={{
              drawerLabel: 'Tareas',
              headerShown: false,
            }}
          />
          <Drawer.Screen
            name="drawer"
            options={{
              drawerLabel: 'Drawer',
              headerShown: false,
            }}
          />
        </Drawer>
      </GestureHandlerRootView>
    </TareasContext.Provider>
  );
}
