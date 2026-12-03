import React, { createContext, useContext, useState } from 'react';
import { Stack } from 'expo-router';
import { Button, Alert } from 'react-native';

export type Tarea = { id: number; texto: string; completada: boolean };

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

const opcionesCabeceraPersonalizada = {
  headerStyle: { backgroundColor: '#216c76' },
  headerTintColor: '#fff',
  headerTitleStyle: { color: '#fff' },
  headerTitleAlign: 'center' as const,
  headerBackVisible: false,
  title: 'Atteneri',
  headerRight: () => (
    <Button
      title="saludo"
      onPress={() => Alert.alert('¡Hola!')}
    />
  ),
};

export default function Practica22Layout() {
  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, texto: 'Repasar Expo Router', completada: true },
    { id: 2, texto: 'Implementar Context', completada: false },
  ]);

  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Práctica 22' }} />
        <Stack.Screen name="Cabecera" options={opcionesCabeceraPersonalizada} />
        <Stack.Screen name="segunda" options={opcionesCabeceraPersonalizada} />
        <Stack.Screen name="Contexto" options={{ title: 'Contexto' }} />
      </Stack>
    </TareasContext.Provider>
  );
}
