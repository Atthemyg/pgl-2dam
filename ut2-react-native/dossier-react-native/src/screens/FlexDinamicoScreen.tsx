
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function FlexDinamicoScreen() {
  const [valorFlex1, setValorFlex1] = useState(1);
  const [valorFlex2, setValorFlex2] = useState(1);
  const [valorFlex3, setValorFlex3] = useState(1);

  return (
    <View style={styles.contenedorPrincipal}>
      <Text style={styles.titulo}>Contenedor Principal</Text>

      <View style={styles.escenario}>
        <View style={[styles.caja, { flex: valorFlex1, backgroundColor: '#7f624e' }]}>
          <Text style={styles.numero}>{valorFlex1}</Text>
          <View style={styles.botones}>
            <Button title="-" color="black" onPress={() => setValorFlex1(n => Math.max(0, n - 1))} />
            <Button title="+" color="black" onPress={() => setValorFlex1(n => n + 1)} />
          </View>
        </View>

        <View style={[styles.caja, { flex: valorFlex2, backgroundColor: '#769ed1' }]}>
          <Text style={styles.numero}>{valorFlex2}</Text>
          <View style={styles.botones}>
            <Button title="-" color="black" onPress={() => setValorFlex2(n => Math.max(0, n - 1))} />
            <Button title="+" color="black" onPress={() => setValorFlex2(n => n + 1)} />
          </View>
        </View>

        <View style={[styles.caja, { flex: valorFlex3, backgroundColor: '#346417' }]}>
          <Text style={styles.numero}>{valorFlex3}</Text>
          <View style={styles.botones}>
            <Button title="-" color="black" onPress={() => setValorFlex3(n => Math.max(0, n - 1))} />
            <Button title="+" color="black" onPress={() => setValorFlex3(n => n + 1)} />
          </View>
        </View>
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
  caja: {
    width: '100%',
    borderWidth: 2,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  numero: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  botones: {
    flexDirection: 'row',
    gap: 10,
  },
});
