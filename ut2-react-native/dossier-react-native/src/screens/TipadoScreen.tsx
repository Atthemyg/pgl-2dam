import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';


type RutaTipada = {
    titulo: string;
    href: Href;
};

const rutas: RutaTipada[] = [
    { titulo: 'Home (Primer Stack)', href: '/stack/p20' },
    { titulo: 'Profile', href: '/stack/p20/Profile' },
];

export default function TipadoScreen() {
    const router = useRouter();
    const [nombre, setNombre] = useState<string>('Atteneri');

    const enviarParametros = () => {

        router.push({
            pathname: '/stack/p20/CambiarPantalla',
            params: { username: nombre.trim() || 'Invitado' },
        });
    };

    return (
        <ScrollView contentContainerStyle={styles.contenedor}>
            <View style={styles.tarjeta}>
                <Ionicons name="code-slash-outline" size={50} color="#0dcaf0" style={styles.icono} />
                <Text style={styles.titulo}>Tipado de rutas</Text>
                <Text style={styles.subtitulo}>
                    Práctica 20. Rutas y parámetros tipados con Expo Router (typedRoutes).
                </Text>

                <Text style={styles.etiqueta}>Nombre de usuario</Text>
                <TextInput
                    style={styles.input}
                    value={nombre}
                    onChangeText={setNombre}
                    placeholder="Escribe un nombre"
                />

                <TouchableOpacity style={styles.boton} onPress={enviarParametros}>
                    <Text style={styles.textoBoton}>Enviar a Cambiar Pantalla</Text>
                    <Ionicons name="arrow-forward-outline" size={20} color="#ffffff" />
                </TouchableOpacity>

                <Text style={styles.etiqueta}>Rutas tipadas (Href)</Text>
                {rutas.map(ruta => (
                    <TouchableOpacity
                        key={ruta.titulo}
                        style={[styles.boton, styles.botonRuta]}
                        onPress={() => router.push(ruta.href)}
                    >
                        <Text style={styles.textoBoton}>{ruta.titulo}</Text>
                    </TouchableOpacity>
                ))}

                <TouchableOpacity style={[styles.boton, styles.botonVolver]} onPress={() => router.back()}>
                    <Ionicons name="arrow-back-outline" size={20} color="#ffffff" />
                    <Text style={styles.textoBoton}>Volver</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flexGrow: 1,
        backgroundColor: '#f8f9fa',
        justifyContent: 'center',
        padding: 20,
    },
    tarjeta: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 24,
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
    },
    icono: {
        marginBottom: 12,
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#212529',
        marginBottom: 8,
    },
    subtitulo: {
        fontSize: 15,
        color: '#6c757d',
        textAlign: 'center',
        marginBottom: 20,
    },
    etiqueta: {
        alignSelf: 'flex-start',
        fontSize: 14,
        fontWeight: '600',
        color: '#212529',
        marginBottom: 6,
        marginTop: 4,
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#ced4da',
        borderRadius: 8,
        paddingVertical: 10,
        paddingHorizontal: 12,
        fontSize: 16,
        marginBottom: 12,
    },
    boton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#198754',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        gap: 8,
        width: '100%',
        marginBottom: 12,
    },
    botonRuta: {
        backgroundColor: '#0d6efd',
    },
    botonVolver: {
        backgroundColor: '#6c757d',
        marginBottom: 0,
    },
    textoBoton: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },
});