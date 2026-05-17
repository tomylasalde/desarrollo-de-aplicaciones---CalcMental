import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import AppButton from '../components/AppButton';

const HomeScreen = ({ navigation }) => (
  <SafeAreaView style={styles.safe}>
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>🧮</Text>
        <Text style={styles.heading}>Cálculo Mental</Text>
        <Text style={styles.subtitle}>Ponete a prueba con operaciones matemáticas</Text>
      </View>
      <View style={styles.actions}>
        <AppButton label="Jugar" onPress={() => navigation.navigate('Config')} />
        <AppButton
          label="Historial"
          variant="secondary"
          onPress={() => navigation.navigate('History')}
          style={styles.historyBtn}
        />
      </View>
    </View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 80,
  },
  heading: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  actions: {
    gap: 12,
  },
  historyBtn: {
    marginTop: 4,
  },
});

export default HomeScreen;
