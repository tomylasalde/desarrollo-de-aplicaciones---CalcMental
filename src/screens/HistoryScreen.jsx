import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { loadHistory, clearHistory } from '../storage/storageService';
import { DIFFICULTY_CONFIG } from '../game/difficultyConfig';

const MODE_LABELS = {
  classic: 'Clásico',
  truefalse: 'V/F',
  multiplechoice: 'M.Choice',
  clock: 'Reloj',
};

const formatDate = (iso) => {
  const d = new Date(iso);
  return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1)
    .toString()
    .padStart(2, '0')}/${d.getFullYear()} ${d.getHours().toString().padStart(2, '0')}:${d
    .getMinutes()
    .toString()
    .padStart(2, '0')}`;
};

const HistoryItem = ({ item, isBest }) => (
  <View style={[styles.item, isBest && styles.itemBest]}>
    {isBest && <Text style={styles.bestBadge}>⭐ Mejor puntaje</Text>}
    <View style={styles.itemRow}>
      <Text style={styles.itemScore}>{item.score} pts</Text>
      <Text style={styles.itemMeta}>
        {DIFFICULTY_CONFIG[item.difficulty]?.label} · {MODE_LABELS[item.mode]}
      </Text>
    </View>
    <View style={styles.itemRow}>
      <Text style={styles.itemSub}>
        {item.correct}/{item.total} correctas · {item.avgTime}s promedio
      </Text>
      <Text style={styles.itemDate}>{formatDate(item.date)}</Text>
    </View>
  </View>
);

const HistoryScreen = () => {
  const [history, setHistory] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadHistory().then(setHistory);
    }, []),
  );

  const bestScore = history.length ? Math.max(...history.map((h) => h.score)) : null;

  const handleClear = () => {
    Alert.alert('Borrar historial', '¿Querés eliminar todo el historial?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: async () => {
          await clearHistory();
          setHistory([]);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.heading}>Historial</Text>
        {history.length > 0 && (
          <TouchableOpacity onPress={handleClear}>
            <Text style={styles.clearBtn}>Borrar todo</Text>
          </TouchableOpacity>
        )}
      </View>
      {history.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyText}>No hay partidas registradas todavía.</Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => (
            <HistoryItem item={item} isBest={item.score === bestScore} />
          )}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  heading: { fontSize: 26, fontWeight: '800', color: '#111827' },
  clearBtn: { fontSize: 14, color: '#EF4444', fontWeight: '600' },
  list: { paddingHorizontal: 24, paddingBottom: 24, gap: 10 },
  item: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  itemBest: { borderColor: '#FBBF24', backgroundColor: '#FFFBEB' },
  bestBadge: { fontSize: 12, color: '#D97706', fontWeight: '700' },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemScore: { fontSize: 20, fontWeight: '800', color: '#111827' },
  itemMeta: { fontSize: 13, color: '#6B7280', fontWeight: '600' },
  itemSub: { fontSize: 12, color: '#9CA3AF' },
  itemDate: { fontSize: 11, color: '#D1D5DB' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  emptyIcon: { fontSize: 56 },
  emptyText: { fontSize: 16, color: '#9CA3AF', textAlign: 'center' },
});

export default HistoryScreen;
