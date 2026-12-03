import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useTareas } from '../app/practica22/_layout';

export default function ContextoScreen() {
  const { tareas, setTareas } = useTareas();
  const [texto, setTexto] = useState('');

  const agregarTarea = () => {
    if (!texto.trim()) return;
    setTareas([
      ...tareas,
      { id: Date.now(), texto: texto.trim(), completada: false },
    ]);
    setTexto('');
  };

  const alternarTarea = (id: number) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.fila}>
        <TextInput
          style={styles.input}
          placeholder="Nueva tarea..."
          value={texto}
          onChangeText={setTexto}
        />
        <Button title="Añadir" onPress={agregarTarea} />
      </View>

      <FlatList
        data={tareas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => alternarTarea(item.id)}
          >
            <Text style={[styles.texto, item.completada && styles.completada]}>
              {item.completada ? '✅ ' : '⬜ '} {item.texto}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  fila: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
  },
  item: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  texto: {
    fontSize: 16,
  },
  completada: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
});
