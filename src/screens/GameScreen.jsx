import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TextInput, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useGame } from '../context/GameContext';
import { DIFFICULTY_CONFIG, CLOCK_MODE_TOTAL_TIME, CLOCK_MODE_MAX_ERRORS } from '../game/difficultyConfig';
import {
  generateOperation,
  generateMultipleChoiceOperation,
  generateTrueFalseOperation,
} from '../game/operationGenerator';
import { calculateScore } from '../game/scoreCalculator';
import Timer from '../components/Timer';
import OperationCard from '../components/OperationCard';
import ChoiceButton from '../components/ChoiceButton';
import AppButton from '../components/AppButton';

const FEEDBACK_DELAY = 900;

const buildQuestion = (mode, difficulty) => {
  if (mode === 'multiplechoice' || mode === 'clock') return generateMultipleChoiceOperation(difficulty);
  if (mode === 'truefalse') return generateTrueFalseOperation(difficulty);
  return generateOperation(difficulty);
};

const GameScreen = ({ navigation }) => {
  const { config, saveSessionResult } = useGame();
  const { difficulty, mode, iterations } = config;
  const { timeLimit } = DIFFICULTY_CONFIG[difficulty];

  const [current, setCurrent] = useState(() => buildQuestion(mode, difficulty));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [classicInput, setClassicInput] = useState('');
  const [choiceStates, setChoiceStates] = useState({});
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [timerKey, setTimerKey] = useState(0);
  const [clockRemaining, setClockRemaining] = useState(CLOCK_MODE_TOTAL_TIME);

  const answersRef = useRef([]);
  const consecutiveErrorsRef = useRef(0);
  const questionIndexRef = useRef(0);
  const questionStartTime = useRef(Date.now());
  const clockInterval = useRef(null);
  const finishedRef = useRef(false);

  const totalQuestions = mode === 'clock' ? Infinity : iterations;

  const finishGame = useCallback((finalAnswers) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearInterval(clockInterval.current);

    const totalScore = finalAnswers.reduce((sum, a) => sum + a.score, 0);
    const correct = finalAnswers.filter((a) => a.isCorrect).length;
    const times = finalAnswers.map((a) => a.timeUsed);
    const avgTime = times.length ? Math.round(times.reduce((s, t) => s + t, 0) / times.length) : 0;

    saveSessionResult({
      date: new Date().toISOString(),
      difficulty,
      mode,
      score: totalScore,
      correct,
      incorrect: finalAnswers.length - correct,
      total: finalAnswers.length,
      avgTime,
    });
    navigation.replace('Result');
  }, [difficulty, mode, saveSessionResult, navigation]);

  useEffect(() => {
    if (mode === 'clock') {
      clockInterval.current = setInterval(() => {
        setClockRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(clockInterval.current);
            finishGame(answersRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(clockInterval.current);
    }
  }, [mode, finishGame]);

  const nextQuestion = useCallback((updatedAnswers) => {
    const nextIndex = questionIndexRef.current + 1;
    const isLastQuestion = mode !== 'clock' && nextIndex >= totalQuestions;
    const tooManyErrors = mode === 'clock' && consecutiveErrorsRef.current >= CLOCK_MODE_MAX_ERRORS;

    if (isLastQuestion || tooManyErrors) {
      finishGame(updatedAnswers);
      return;
    }

    questionIndexRef.current = nextIndex;
    setQuestionIndex(nextIndex);
    setCurrent(buildQuestion(mode, difficulty));
    setClassicInput('');
    setChoiceStates({});
    setAnswered(false);
    setTimerKey((k) => k + 1);
    questionStartTime.current = Date.now();
  }, [mode, difficulty, totalQuestions, finishGame]);

  const recordAnswer = useCallback((isCorrect, didTimeout = false) => {
    const timeUsed = (Date.now() - questionStartTime.current) / 1000;
    const score = calculateScore(isCorrect, didTimeout, timeUsed, timeLimit);
    const entry = { isCorrect, score, timeUsed: Math.round(timeUsed) };
    const updated = [...answersRef.current, entry];
    answersRef.current = updated;

    if (mode === 'clock') {
      consecutiveErrorsRef.current = isCorrect ? 0 : consecutiveErrorsRef.current + 1;
    }

    setAnswers(updated);
    setTimeout(() => nextQuestion(updated), FEEDBACK_DELAY);
  }, [timeLimit, mode, nextQuestion]);

  const handleTimeout = useCallback(() => {
    if (answered) return;
    setAnswered(true);
    if (current.choices) {
      const reveal = {};
      current.choices.forEach((c) => {
        reveal[c] = c === current.correctAnswer ? 'correct' : 'default';
      });
      setChoiceStates(reveal);
    }
    recordAnswer(false, true);
  }, [answered, current, recordAnswer]);

  const handleClassicSubmit = () => {
    if (answered || classicInput.trim() === '') return;
    setAnswered(true);
    const parsed = parseFloat(classicInput.trim());
    const isCorrect = parsed === current.correctAnswer;
    recordAnswer(isCorrect);
  };

  const handleChoice = (choice) => {
    if (answered) return;
    setAnswered(true);
    const isCorrect = choice === current.correctAnswer;

    const states = {};
    current.choices.forEach((c) => {
      if (c === choice) states[c] = isCorrect ? 'correct' : 'incorrect';
      else if (c === current.correctAnswer) states[c] = 'correct';
      else states[c] = 'default';
    });
    setChoiceStates(states);

    recordAnswer(isCorrect);
  };

  const handleTrueFalse = (userSaysTrue) => {
    if (answered) return;
    setAnswered(true);
    const isCorrect = userSaysTrue === current.isTrue;
    recordAnswer(isCorrect);
  };

  const isClockMode = mode === 'clock';
  const progress = isClockMode
    ? `${answers.length} respuestas`
    : `${questionIndex + 1} / ${totalQuestions}`;

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.kav}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 60}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.progress}>{progress}</Text>
            {isClockMode && (
              <Text style={[styles.clock, clockRemaining <= 10 && styles.clockUrgent]}>
                ⏱ {clockRemaining}s
              </Text>
            )}
          </View>

          {!isClockMode && (
            <Timer
              key={timerKey}
              timeLimit={timeLimit}
              onExpire={handleTimeout}
              running={!answered}
            />
          )}

          <View style={styles.questionArea}>
            <OperationCard question={current.question} />
          </View>

          {mode === 'truefalse' && (
            <View style={styles.tfRow}>
              <ChoiceButton
                label="✓ Verdadero"
                onPress={() => handleTrueFalse(true)}
                state={answered ? (current.isTrue ? 'correct' : 'incorrect') : 'default'}
                disabled={answered}
              />
              <ChoiceButton
                label="✗ Falso"
                onPress={() => handleTrueFalse(false)}
                state={answered ? (!current.isTrue ? 'correct' : 'incorrect') : 'default'}
                disabled={answered}
              />
            </View>
          )}

          {(mode === 'multiplechoice' || mode === 'clock') && (
            <View style={styles.mcGrid}>
              {current.choices.map((choice, i) => (
                <View key={i} style={styles.mcRow}>
                  <ChoiceButton
                    label={String(choice)}
                    onPress={() => handleChoice(choice)}
                    state={choiceStates[choice] ?? 'default'}
                    disabled={answered}
                  />
                </View>
              ))}
            </View>
          )}
        </View>

        {mode === 'classic' && (
          <View style={styles.classicArea}>
            <TextInput
              style={styles.input}
              value={classicInput}
              onChangeText={setClassicInput}
              keyboardType="numeric"
              returnKeyType="done"
              placeholder="Tu respuesta..."
              editable={!answered}
              autoFocus
              onSubmitEditing={handleClassicSubmit}
            />
            <AppButton
              label="Confirmar"
              onPress={handleClassicSubmit}
              disabled={answered || classicInput.trim() === ''}
            />
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  kav: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 16, gap: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progress: { fontSize: 15, fontWeight: '600', color: '#6B7280' },
  clock: { fontSize: 20, fontWeight: '800', color: '#DC2626' },
  clockUrgent: { color: '#EF4444' },
  questionArea: { flex: 1, justifyContent: 'center' },
  classicArea: { paddingHorizontal: 24, paddingBottom: 24, gap: 12 },
  input: {
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
  },
  tfRow: { flexDirection: 'row', gap: 12, paddingHorizontal: 24, paddingBottom: 24 },
  mcGrid: { gap: 10, paddingHorizontal: 24, paddingBottom: 24 },
  mcRow: { flexDirection: 'row' },
});

export default GameScreen;
