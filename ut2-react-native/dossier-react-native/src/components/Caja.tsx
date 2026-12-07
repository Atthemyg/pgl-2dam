
import { StyleSheet, Text, View } from 'react-native';

type Props = { nombre: string; bg?: string };

export default function Caja({ nombre, bg = 'green' }: Props) {
  return (
    <View style={[styles.caja, { backgroundColor: bg }]}>
      <Text>{nombre}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: {
    height: 100,
    width: 100,
    borderWidth: 2,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
});