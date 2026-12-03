import { View, Text, StyleSheet } from 'react-native';

export default function DrawerAboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Acerca de</Text>
      <Text>Segunda pantalla dentro del menú lateral Drawer.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 10 },
  titulo: { fontSize: 20, fontWeight: 'bold' },
});
