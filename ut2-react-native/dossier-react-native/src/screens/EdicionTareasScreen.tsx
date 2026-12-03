import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter, useNavigation } from 'expo-router';
import { useTareas } from '../app/practica23/_layout';

export default function EdicionTareaScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { tareas, setTareas } = useTareas();
  const router = useRouter();
  const navigation = useNavigation();

  const tareaExistente = id
    ? tareas.find((t) => t.id === Number(id))
    : undefined;

  const [texto, setTexto] = useState(tareaExistente ? tareaExistente.texto : '');

  useEffect(() => {
    navigation.setOptions({
      title: tareaExistente ? `Edición de Tarea ${tareaExistente.id}` : 'Nueva Tarea',
    });
  }, [navigation, tareaExistente]);

  const guardarCambios = () => {
    if (!texto.trim()) return;

    if (tareaExistente) {
      setTareas(
        tareas.map((t) =>
          t.id === tareaExistente.id ? { ...t, texto: texto.trim() } : t
        )
      );
    } else {
      const nuevoId =
        tareas.length > 0 ? Math.max(...tareas.map((t) => t.id)) + 1 : 1;
      setTareas([
        ...tareas,
        { id: nuevoId, texto: texto.trim(), completada: false },
      ]);
    }

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.etiqueta}>Descripción de la tarea:</Text>
      <TextInput
        style={styles.input}
        placeholder="Escribe la tarea..."
        value={texto}
        onChangeText={setTexto}
        autoFocus
      />
      <Button title="Guardar cambios" onPress={guardarCambios} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 14,
    backgroundColor: '#fff',
  },
  etiqueta: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
});
