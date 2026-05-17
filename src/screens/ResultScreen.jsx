import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useGame } from '../context/GameContext';
import { saveGame } from '../storage/storageService';
import { DIFFICULTY_CONFIG } from '../game/difficultyConfig';
import StatRow from '../components/StatRow';
import AppButton from '../components/AppButton';

const MODE_LABELS = {
  classic: 'Clásico',
  truefalse: 'Verdadero / Falso',
  multiplechoice: 'Múltiple Choice',
  clock: 'Contra Reloj',
};

const ResultScreen = ({ navigation }) => {
  const { sessionResult, resetSession } = useGame();

  useEffect(() => {
    if (sessionResult) saveGame(sessionResult);
  }, []);

  if (!sessionResult) return null;

  const { difficulty, mode, score, correct, incorrect, total, avgTime } = sessionResult;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  const handleRestart = () => {
    resetSession();
    navigation.replace('Config');
  };

  const handleHome = () => {
    resetSession();
    navigation.replace('Home');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>Puntaje final</Text>
          <Text style={[styles.scoreValue, score < 0 && styles.negative]}>{score}</Text>
        </View>

        <View style={styles.card}>
          <StatRow label="Dificultad" value={DIFFICULTY_CONFIG[difficulty].label} />
          <StatRow label="Modo" value={MODE_LABELS[mode]} />
          <StatRow label="Respuestas totales" value={String(total)} />
          <StatRow label="Correctas" value={String(correct)} />
          <StatRow label="Incorrectas" value={String(incorrect)} />
          <StatRow label="Precisión" value={`${accuracy}%`} highlight />
          <StatRow label="Tiempo promedio" value={`${avgTime}s`} />
        </View>

        <View style={styles.actions}>
          <AppButton label="Jugar de nuevo" onPress={handleRestart} />
          <AppButton label="Inicio" variant="secondary" onPress={handleHome} style={styles.homeBtn} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { paddingHorizontal: 24, paddingVertical: 24, gap: 24 },
  scoreBox: {
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    borderRadius: 16,
    paddingVertical: 28,
  },
  scoreLabel: { fontSize: 14, color: '#6B7280', fontWeight: '600', marginBottom: 6 },
  scoreValue: { fontSize: 56, fontWeight: '800', color: '#DC2626' },
  negative: { color: '#EF4444' },
  card: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  actions: { gap: 12 },
  homeBtn: { marginTop: 4 },
});

export default ResultScreen;
