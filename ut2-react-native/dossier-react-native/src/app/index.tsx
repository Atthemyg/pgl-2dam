
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
} from 'react-native';
import { Link } from 'expo-router';

const practicas = Array.from({ length: 40 }, (_, i) => i + 1);

export default function Index() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis prácticas</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.grid}>
          {practicas.map((numero) => (
            <Link
              key={numero}
              href={
                numero === 24
                  ? '/practica24/tareas'
                  : numero === 26
                  ? '/practica26/gatos'
                  : numero === 27
                  ? '/practica27/viajes'
                  : (`/practica${String(numero).padStart(2, '0')}` as any)
              }
              asChild
            >
              <Pressable style={styles.card}>
                <Text style={styles.number}>
                  {String(numero).padStart(2, '0')}
                </Text>

                <Text style={styles.cardText}>
                  Práctica {numero}
                </Text>

                <Text style={styles.arrow}>›</Text>
              </Pressable>
            </Link>
          ))}
        </View>
      </View>

      <Text style={styles.footer}>
        Mi dossier de React Native y Expo
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF6F8',
  },

  header: {
    backgroundColor: '#C489A9',
    padding: 30,
    paddingTop: 55,
    paddingBottom: 35,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },

  content: {
    padding: 20,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E2E9',
  },

  number: {
    backgroundColor: '#F5E8EF',
    color: '#A96F8F',
    fontWeight: 'bold',
    padding: 9,
    borderRadius: 8,
    overflow: 'hidden',
  },

  cardText: {
    flex: 1,
    color: '#45404D',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 8,
  },

  arrow: {
    color: '#C489A9',
    fontSize: 20,
  },

  footer: {
    textAlign: 'center',
    color: '#A99AA2',
    fontSize: 12,
    marginBottom: 25,
  },
});
