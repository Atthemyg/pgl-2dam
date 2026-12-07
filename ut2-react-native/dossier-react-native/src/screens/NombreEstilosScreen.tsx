
import { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TouchableHighlight,
    TouchableOpacity,
    View
} from 'react-native';

export default function NombreEstilosScreen() {
    const [valorFlex1, setValorFlex1] = useState(1);
    const [valorFlex2, setValorFlex2] = useState(1);
    const [valorFlex3, setValorFlex3] = useState(1);

    return (
        <View style={styles.contenedorPrincipal}>
            <Text style={styles.titulo}>Contenedor Principal</Text>

            <View style={styles.escenario}>

                {/* Caja A */}
                <View style={[styles.caja, styles.cajaA, { flex: valorFlex1 }]}>
                    <Text style={styles.nombre}>Caja A</Text>
                    <Text style={styles.texto}>{valorFlex1}</Text>

                    <View style={styles.botones}>
                        <TouchableOpacity
                            style={styles.boton}
                            onPress={() => setValorFlex1(n => Math.max(0, n - 1))}
                        >
                            <Text style={styles.textoBoton}>-</Text>
                        </TouchableOpacity>

                        <TouchableHighlight
                            style={styles.boton}
                            underlayColor="#777"
                            onPress={() => {
                                Alert.alert('Pulsado', 'Has aumentado el flex');
                                setValorFlex1(n => n + 1);
                            }}
                        >
                            <Text style={styles.textoBoton}>+</Text>
                        </TouchableHighlight>
                    </View>
                </View>

                {/* Caja B */}
                <View style={[styles.caja, styles.cajaB, { flex: valorFlex2 }]}>
                    <Text style={styles.nombre}>Caja B</Text>
                    <Text style={styles.texto}>{valorFlex2}</Text>

                    <View style={styles.botones}>
                        <TouchableOpacity
                            style={styles.boton}
                            onPress={() => setValorFlex2(n => Math.max(0, n - 1))}
                        >
                            <Text style={styles.textoBoton}>-</Text>
                        </TouchableOpacity>

                        <TouchableHighlight
                            style={styles.boton}
                            underlayColor="#777"
                            onPress={() => {
                                Alert.alert('Pulsado', 'Has aumentado el flex');
                                setValorFlex2(n => n + 1);
                            }}
                        >
                            <Text style={styles.textoBoton}>+</Text>
                        </TouchableHighlight>
                    </View>
                </View>

                {/* Caja C */}
                <View style={[styles.caja, styles.cajaC, { flex: valorFlex3 }]}>
                    <Text style={styles.nombre}>Caja C</Text>
                    <Text style={styles.texto}>{valorFlex3}</Text>

                    <View style={styles.botones}>
                        <TouchableOpacity
                            style={styles.boton}
                            onPress={() => setValorFlex3(n => Math.max(0, n - 1))}
                        >
                            <Text style={styles.textoBoton}>-</Text>
                        </TouchableOpacity>

                        <TouchableHighlight
                            style={styles.boton}
                            underlayColor="#777"
                            onPress={() => {
                                Alert.alert('Pulsado', 'Has aumentado el flex');
                                setValorFlex3(n => n + 1);
                            }}
                        >
                            <Text style={styles.textoBoton}>+</Text>
                        </TouchableHighlight>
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
        justifyContent: 'center',
        alignItems: 'center',
    },

    cajaA: {
        backgroundColor: '#7f624e',
        borderWidth: 2,
        borderColor: 'black',
    },

    cajaB: {
        backgroundColor: '#769ed1',
        borderWidth: 8,
        borderColor: '#142d59',
        borderRadius: 30,
    },

    cajaC: {
        backgroundColor: '#346417',
        borderWidth: 6,
        borderColor: 'white',
        borderStyle: 'dashed',
        borderRadius: 5,
    },

    nombre: {
        color: 'yellow',
        fontWeight: 'bold',
        fontSize: 16,
    },

    texto: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 24,
    },

    botones: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 5,
    },

    boton: {
        backgroundColor: 'black',
        paddingHorizontal: 18,
        paddingVertical: 8,
        borderRadius: 5,
    },

    textoBoton: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 20,
    },
});
