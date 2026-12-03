import { View, Text, StyleSheet } from 'react-native';

export default function DrawerInicioScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pantalla de Inicio (Drawer)</Text>
      <Text>Desliza desde el borde izquierdo o pulsa el menú superior.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 10 },
  titulo: { fontSize: 20, fontWeight: 'bold' },
});
