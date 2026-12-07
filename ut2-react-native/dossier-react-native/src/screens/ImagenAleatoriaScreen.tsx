
import { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const imagenes = [
    { nombre: 'Estrella', source: require('../../assets/estrella.png') },
    { nombre: 'Gato', source: require('../../assets/gato.jpg') },
    { nombre: 'React', source: require('../../assets/images/react-logo.png') },
    { nombre: 'Icono', source: require('../../assets/images/icon.png') },
];

export default function ImagenAleatoriaScreen() {
    const [indice, setIndice] = useState<number>(0);

    const elegirImagenAleatoria = () => {
        const indiceAleatorio = Math.floor(Math.random() * imagenes.length);
        setIndice(indiceAleatorio);
    };

    return (
        <SafeAreaView style={styles.areaSegura}>
            <View style={styles.contenedor}>
                <Text style={styles.titulo}>Imagen aleatoria</Text>

                <View style={styles.panelImagen}>
                    <Image
                        source={imagenes[indice].source}
                        style={styles.imagen}
                    />

                    <Text style={styles.nombre}>
                        {imagenes[indice].nombre}
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.boton}
                    onPress={elegirImagenAleatoria}
                >
                    <Text style={styles.textoBoton}>Elegir imagen aleatoria</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    areaSegura: {
        flex: 1,
        backgroundColor: '#a39f9f',
    },
    contenedor: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#a39f9f',
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 25,
    },
    panelImagen: {
        width: 200,
        height: 220,
        backgroundColor: '#cfcbcb',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 25,
    },
    imagen: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
    },
    nombre: {
        color: 'black',
        fontWeight: 'bold',
        marginTop: 10,
    },
    boton: {
        backgroundColor: '#2e7d32',
        padding: 15,
        borderRadius: 5,
    },
    textoBoton: {
        color: 'white',
        fontWeight: 'bold',
    },
});
