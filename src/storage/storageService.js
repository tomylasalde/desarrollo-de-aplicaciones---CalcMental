import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = '@CalcMental:history';

export const saveGame = async (result) => {
  try {
    const existing = await loadHistory();
    const updated = [result, ...existing].slice(0, 50);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch (_) {}
};

export const loadHistory = async () => {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
};

export const clearHistory = async () => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (_) {}
};
