import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Button,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTareas } from '../app/practica23/_layout';

export default function ListaTareasScreen() {
  const { tareas, setTareas } = useTareas();
  const router = useRouter();

  const alternarCompletada = (id: number) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  };

  const eliminarTarea = (id: number) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={tareas}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.tarjeta}>
            <TouchableOpacity
              style={styles.zonaTexto}
              onPress={() => alternarCompletada(item.id)}
            >
              <Text style={styles.icono}>
                {item.completada ? '☑️' : '⬜'}
              </Text>
              <Text
                style={[
                  styles.texto,
                  item.completada && styles.textoCompletado,
                ]}
              >
                {item.texto}
              </Text>
            </TouchableOpacity>

            <View style={styles.acciones}>
              <TouchableOpacity
                onPress={() =>
                  router.push({
                    pathname: '/practica23/EdicionTarea',
                    params: { id: item.id.toString() },
                  })
                }
              >
                <Text style={styles.btnIcono}>✏️</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => eliminarTarea(item.id)}>
                <Text style={styles.btnIcono}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <Button
        title="Nueva tarea"
        onPress={() => router.push('/practica23/EdicionTarea')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  lista: {
    gap: 10,
    paddingBottom: 16,
  },
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  zonaTexto: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },
  icono: {
    fontSize: 18,
  },
  texto: {
    fontSize: 16,
    color: '#222',
    flexShrink: 1,
  },
  textoCompletado: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  acciones: {
    flexDirection: 'row',
    gap: 14,
    marginLeft: 10,
  },
  btnIcono: {
    fontSize: 18,
  },
});
