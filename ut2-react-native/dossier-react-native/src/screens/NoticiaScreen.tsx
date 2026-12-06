import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { WebView } from 'react-native-webview';

export default function NoticiaScreen() {
  const { url, titulo } = useLocalSearchParams<{ url: string; titulo: string }>();

  if (!url) {
    return (
      <View style={styles.centro}>
        <Text style={styles.error}>No se ha indicado la dirección de la noticia.</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: titulo ?? 'Noticia' }} />
      <WebView
        source={{ uri: url }}
        style={styles.web}
        startInLoadingState
        renderLoading={() => (
          <View style={styles.cargando}>
            <ActivityIndicator size="large" color="#0d6efd" />
          </View>
        )}
      />
    </>
  );
}

const styles = StyleSheet.create({
  web: {
    flex: 1,
  },
  cargando: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  error: {
    fontSize: 15,
    color: '#dc3545',
    textAlign: 'center',
  },
});