import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function CuartaPantalla() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Pantalla con Cabecera Personalizada</Text>
            <Text style={styles.subtitulo}>Título centrado, color #216c76 y no aparece la flecha de retroceso arriba</Text>

            <Button
                title="Volver atrás"
                color="#216c76"
                onPress={() => router.back()}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 15 },
    titulo: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
    subtitulo: { fontSize: 15, textAlign: 'center', color: '#475569' },
});