import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Partie en-tête : logo + nom de l’école */}
      <View style={styles.header}>
        <Image
          source={require('./assets/app_logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.schoolName}>EMSI MAARIF</Text>
      </View>

      {/* Informations de l’étudiant */}
      <View style={styles.info}>
        <Text style={styles.label}>
          Nom : <Text style={styles.value}>HADDOUALI</Text>
        </Text>
        <Text style={styles.label}>
          Prénom : <Text style={styles.value}>YASSINE</Text>
        </Text>
        <Text style={styles.label}>
          Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Conteneur principal
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f6f7fb',
    padding: 20,
  },

  // En-tête (logo + nom de l’école sur la même ligne)
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: 40,
    width: '100%',
  },

  logo: {
    width: 100,
    height: 100,
  },

  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    letterSpacing: 1,
  },

  // Bloc d’informations
  info: {
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    width: '90%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },

  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },

  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
});
