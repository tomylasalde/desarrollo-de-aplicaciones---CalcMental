import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const VARIANTS = {
  primary: { bg: '#DC2626', text: '#FFFFFF' },
  secondary: { bg: '#E5E7EB', text: '#111827' },
  danger: { bg: '#EF4444', text: '#FFFFFF' },
  success: { bg: '#22C55E', text: '#FFFFFF' },
};

const AppButton = ({ label, onPress, variant = 'primary', disabled = false, style }) => {
  const colors = VARIANTS[variant] ?? VARIANTS.primary;

  return (
    <TouchableOpacity
      style={[styles.base, { backgroundColor: colors.bg }, disabled && styles.disabled, style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.4,
  },
});

export default AppButton;
