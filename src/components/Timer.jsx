import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

const Timer = ({ timeLimit, onExpire, running = true }) => {
  const [remaining, setRemaining] = useState(timeLimit);
  const intervalRef = useRef(null);
  const animWidth = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setRemaining(timeLimit);
    animWidth.setValue(1);
  }, [timeLimit]);

  useEffect(() => {
    if (!running) {
      clearInterval(intervalRef.current);
      return;
    }

    Animated.timing(animWidth, {
      toValue: 0,
      duration: timeLimit * 1000,
      useNativeDriver: false,
    }).start();

    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onExpire?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [running, timeLimit]);

  const barColor = remaining > timeLimit * 0.5
    ? '#22C55E'
    : remaining > timeLimit * 0.25
    ? '#F59E0B'
    : '#EF4444';

  const widthPercent = animWidth.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <Animated.View style={[styles.bar, { width: widthPercent, backgroundColor: barColor }]} />
      </View>
      <Text style={[styles.text, { color: barColor }]}>{remaining}s</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  track: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E5E7EB',
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 5,
  },
  text: {
    fontSize: 15,
    fontWeight: '700',
    width: 36,
    textAlign: 'right',
  },
});

export default Timer;
