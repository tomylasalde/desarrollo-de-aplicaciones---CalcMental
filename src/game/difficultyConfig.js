export const DIFFICULTY = {
  easy: 'easy',
  medium: 'medium',
  hard: 'hard',
};

export const DIFFICULTY_CONFIG = {
  easy: {
    label: 'Fácil',
    timeLimit: 15,
    min: 1,
    max: 20,
    operations: ['+', '-'],
  },
  medium: {
    label: 'Medio',
    timeLimit: 10,
    min: 1,
    max: 50,
    operations: ['+', '-', '*'],
  },
  hard: {
    label: 'Difícil',
    timeLimit: 7,
    min: 1,
    max: 100,
    operations: ['+', '-', '*', '/'],
  },
};

export const CLOCK_MODE_TOTAL_TIME = 60;
export const CLOCK_MODE_MAX_ERRORS = 3;
export const DEFAULT_ITERATIONS = 10;
export const MIN_ITERATIONS = 5;
export const MAX_ITERATIONS = 20;
