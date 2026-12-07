
import { StyleSheet, Text, View } from 'react-native';
import Caja from '../components/Caja';

export default function TresCajasScreen() {
  return (
    <View style={styles.contenedorPrincipal}>
      <Text style={styles.titulo}>Contenedor Principal</Text>

      <View style={styles.escenario}>
        <Caja nombre="" bg="#7f624e" />
        <Caja nombre="" bg="#769ed1" />
        <Caja nombre="" bg="#346417" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#a39f9f',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'yellow',
    textAlign: 'center',
    marginBottom: 15,
  },
  escenario: {
    flex: 1,
    backgroundColor: '#cfcbcb',
    padding: 15,
    gap: 15,
  },
});
