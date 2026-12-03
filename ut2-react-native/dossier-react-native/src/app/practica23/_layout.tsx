import React, { createContext, useContext, useState } from 'react';
import { Stack } from 'expo-router';

export type Tarea = {
  id: number;
  texto: string;
  completada: boolean;
};

type TareasContexto = {
  tareas: Tarea[];
  setTareas: React.Dispatch<React.SetStateAction<Tarea[]>>;
};

const TareasContext = createContext<TareasContexto | null>(null);

export function useTareas() {
  const valor = useContext(TareasContext);
  if (!valor) throw new Error('Falta el proveedor de tareas');
  return valor;
}

export default function Practica23Layout() {
  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, texto: 'Hacer compra semanal', completada: true },
    { id: 2, texto: 'Repasar uso de Context', completada: false },
    { id: 3, texto: 'Preparar presentación', completada: false },
  ]);

  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Práctica 23' }} />
        <Stack.Screen name="ListaTareas" options={{ title: 'Tareas' }} />
        <Stack.Screen name="EdicionTarea" options={{ title: 'Edición de Tarea' }} />
        <Stack.Screen name="drawer" options={{ headerShown: false }} />
      </Stack>
    </TareasContext.Provider>
  );
}
