
import { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TouchableHighlight,
    TouchableOpacity,
    View
} from 'react-native';

export default function SustituirBotonesScreen() {
    const [valorFlex1, setValorFlex1] = useState(1);
    const [valorFlex2, setValorFlex2] = useState(1);
    const [valorFlex3, setValorFlex3] = useState(1);

    return (
        <View style={styles.contenedorPrincipal}>
            <Text style={styles.titulo}>Contenedor Principal</Text>

            <View style={styles.escenario}>

                {/* Primera caja */}
                <View style={[styles.caja, { flex: valorFlex1 }]}>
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

                {/* Segunda caja */}
                <View style={[styles.caja2, { flex: valorFlex2 }]}>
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

                {/* Tercera caja */}
                <View style={[styles.caja3, { flex: valorFlex3 }]}>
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
        backgroundColor: '#7f624e',
        borderWidth: 2,
        borderColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
    },
    caja2: {
        width: '100%',
        backgroundColor: '#769ed1',
        borderWidth: 2,
        borderColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
    },
    caja3: {
        width: '100%',
        backgroundColor: '#346417',
        borderWidth: 2,
        borderColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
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
