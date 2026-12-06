import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function PaginaWebScreen() {
  return (
    <WebView
      source={{ uri: 'https://reactnative.dev/' }}
      style={styles.web}
      startInLoadingState
      renderLoading={() => (
        <View style={styles.cargando}>
          <ActivityIndicator size="large" color="#0d6efd" />
        </View>
      )}
    />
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
});