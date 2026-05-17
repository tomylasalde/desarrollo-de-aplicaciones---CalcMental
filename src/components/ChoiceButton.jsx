import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const STATES = {
  default: { bg: '#F3F4F6', border: '#D1D5DB', text: '#111827' },
  correct: { bg: '#DCFCE7', border: '#22C55E', text: '#166534' },
  incorrect: { bg: '#FEE2E2', border: '#EF4444', text: '#991B1B' },
};

const ChoiceButton = ({ label, onPress, state = 'default', disabled = false }) => {
  const colors = STATES[state] ?? STATES.default;

  return (
    <TouchableOpacity
      style={[styles.base, { backgroundColor: colors.bg, borderColor: colors.border }]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 20,
    fontWeight: '600',
  },
});

export default ChoiceButton;
