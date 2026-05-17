import React from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity,
} from 'react-native';
import { useGame } from '../context/GameContext';
import AppButton from '../components/AppButton';
import { DIFFICULTY_CONFIG, MIN_ITERATIONS, MAX_ITERATIONS } from '../game/difficultyConfig';

const DIFFICULTIES = ['easy', 'medium', 'hard'];

const MODES = [
  { key: 'classic', label: 'Clásico', desc: 'Ingresá el resultado' },
  { key: 'truefalse', label: 'Verdadero / Falso', desc: 'Indicá si el resultado es correcto' },
  { key: 'multiplechoice', label: 'Múltiple Choice', desc: '4 opciones, elegí la correcta' },
  { key: 'clock', label: 'Contra Reloj', desc: 'Respondé hasta agotar el tiempo' },
];

const SectionTitle = ({ text }) => <Text style={styles.sectionTitle}>{text}</Text>;

const OptionChip = ({ label, selected, onPress }) => (
  <TouchableOpacity
    style={[styles.chip, selected && styles.chipSelected]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{label}</Text>
  </TouchableOpacity>
);

const ConfigScreen = ({ navigation }) => {
  const { config, updateConfig } = useGame();

  const changeIterations = (delta) => {
    const next = config.iterations + delta;
    if (next >= MIN_ITERATIONS && next <= MAX_ITERATIONS) {
      updateConfig({ iterations: next });
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Configuración</Text>

        <SectionTitle text="Dificultad" />
        <View style={styles.row}>
          {DIFFICULTIES.map((d) => (
            <OptionChip
              key={d}
              label={DIFFICULTY_CONFIG[d].label}
              selected={config.difficulty === d}
              onPress={() => updateConfig({ difficulty: d })}
            />
          ))}
        </View>

        <SectionTitle text="Modo de juego" />
        {MODES.map((m) => (
          <TouchableOpacity
            key={m.key}
            style={[styles.modeCard, config.mode === m.key && styles.modeCardSelected]}
            onPress={() => updateConfig({ mode: m.key })}
            activeOpacity={0.7}
          >
            <Text style={[styles.modeLabel, config.mode === m.key && styles.modeLabelSelected]}>
              {m.label}
            </Text>
            <Text style={styles.modeDesc}>{m.desc}</Text>
          </TouchableOpacity>
        ))}

        {config.mode !== 'clock' && (
          <>
            <SectionTitle text="Operaciones por ronda" />
            <View style={styles.stepper}>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() => changeIterations(-1)}
              >
                <Text style={styles.stepBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.stepValue}>{config.iterations}</Text>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() => changeIterations(1)}
              >
                <Text style={styles.stepBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        <AppButton
          label="Empezar"
          onPress={() => navigation.navigate('Game')}
          style={styles.startBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { paddingHorizontal: 24, paddingVertical: 24, gap: 8 },
  heading: { fontSize: 26, fontWeight: '800', color: '#111827', marginBottom: 8 },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 16,
    marginBottom: 6,
  },
  row: { flexDirection: 'row', gap: 10 },
  chip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  chipSelected: { borderColor: '#DC2626', backgroundColor: '#FEF2F2' },
  chipText: { fontSize: 14, fontWeight: '600', color: '#6B7280' },
  chipTextSelected: { color: '#DC2626' },
  modeCard: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    marginBottom: 6,
  },
  modeCardSelected: { borderColor: '#DC2626', backgroundColor: '#FEF2F2' },
  modeLabel: { fontSize: 15, fontWeight: '700', color: '#374151' },
  modeLabelSelected: { color: '#DC2626' },
  modeDesc: { fontSize: 13, color: '#9CA3AF', marginTop: 2 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 24, justifyContent: 'center' },
  stepBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnText: { fontSize: 24, fontWeight: '700', color: '#DC2626' },
  stepValue: { fontSize: 28, fontWeight: '800', color: '#111827', minWidth: 40, textAlign: 'center' },
  startBtn: { marginTop: 24 },
});

export default ConfigScreen;
