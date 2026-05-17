import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const OperationCard = ({ question }) => (
  <View style={styles.card}>
    <Text style={styles.question}>{question}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  question: {
    fontSize: 42,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: 2,
  },
});

export default OperationCard;
