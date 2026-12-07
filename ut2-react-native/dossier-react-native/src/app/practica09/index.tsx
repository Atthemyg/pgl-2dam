
import { Link } from 'expo-router';
import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function Practica09Menu() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Práctica 9</Text>
      <Text style={styles.subtitulo}>
        Selecciona una actividad
      </Text>

      <Link href="/practica09/Distribucion" asChild>
        <Pressable style={styles.card}>
          <View style={styles.numero}>
            <Text style={styles.numeroTexto}>9</Text>
          </View>
          <View style={styles.contenido}>
            <Text style={styles.cardTitulo}>Distribución, alineación e imágenes</Text>
          </View>
          <Text style={styles.flecha}>›</Text>
        </Pressable>
      </Link>

      <Link href="/practica09/ImagenAleatoria" asChild>
        <Pressable style={styles.card}>
          <View style={styles.numero}>
            <Text style={styles.numeroTexto}>9.1</Text>
          </View>
          <View style={styles.contenido}>
            <Text style={styles.cardTitulo}>Imagen aleatoria</Text>
          </View>
          <Text style={styles.flecha}>›</Text>
        </Pressable>
      </Link>

      <Text style={styles.footer}>Mis prácticas de React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF6F8',
    padding: 20,
    gap: 16,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#A96F8F',
    marginTop: 12,
  },
  subtitulo: {
    fontSize: 15,
    color: '#8D7D86',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0E2E9',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  numero: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#F5E8EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  numeroTexto: {
    color: '#A96F8F',
    fontSize: 15,
    fontWeight: 'bold',
  },
  contenido: {
    flex: 1,
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#45404D',
  },
  descripcion: {
    fontSize: 13,
    color: '#A99AA2',
    marginTop: 4,
  },
  flecha: {
    fontSize: 28,
    color: '#C489A9',
  },
  footer: {
    textAlign: 'center',
    color: '#A99AA2',
    fontSize: 12,
    marginTop: 'auto',
    paddingBottom: 12,
  },
});
