import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica09Menu() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Link href="/practica09/Distribucion">Práctica 9. Distribución, alineación e imágenes</Link>
      <Link href="/practica09/ImagenAleatoria">Práctica 9.1. Imagen aleatoria</Link>
    </View>
  );
}
