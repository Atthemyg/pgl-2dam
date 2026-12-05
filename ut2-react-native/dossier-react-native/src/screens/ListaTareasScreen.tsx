import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Button,
  StyleSheet,
} from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { useTareas } from '../app/practica23/_layout';

export default function ListaTareasScreen() {
  const { tareas, setTareas } = useTareas();
  const router = useRouter();
  const pathname = usePathname();

    const basePractica = pathname.includes('practica25')
    ? '/practica25'
    : pathname.includes('practica24')
      ? '/practica24'
      : '/practica23';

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
        renderItem={({ item }) => (
          <View style={styles.fila}>
            <TouchableOpacity
              style={styles.zonaTexto}
              onPress={() => alternarCompletada(item.id)}
            >
              <Text style={styles.icono}>
                {item.completada ? '✅' : '⬜'}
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
                    pathname: `${basePractica}/tareas/EdicionTarea` as any,
                    params: { id: item.id.toString() },
                  })
                }
              >
                <Text style={styles.botonEditar}>✏️</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => eliminarTarea(item.id)}>
                <Text style={styles.botonEliminar}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <Button
        title="Nueva Tarea"
        onPress={() =>
          router.push(`${basePractica}/tareas/EdicionTarea` as any)
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  zonaTexto: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icono: {
    fontSize: 18,
    marginRight: 10,
  },
  texto: {
    fontSize: 16,
    color: '#333',
  },
  textoCompletado: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  acciones: {
    flexDirection: 'row',
    gap: 14,
  },
  botonEditar: {
    fontSize: 18,
  },
  botonEliminar: {
    fontSize: 18,
  },
});
