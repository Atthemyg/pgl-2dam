import React, { createContext, useContext, useState } from 'react';
import { Stack } from 'expo-router';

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
    { id: 1, texto: 'Repasar Expo Router', completada: true },
    { id: 2, texto: 'Implementar Context', completada: false },
  ]);

  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Lista de Tareas' }} />
        <Stack.Screen name="EdicionTarea" options={{ title: 'Editar Tarea' }} />
      </Stack>
    </TareasContext.Provider>
  );
}
