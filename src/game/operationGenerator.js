import { DIFFICULTY_CONFIG } from './difficultyConfig';

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const buildOperation = (difficulty) => {
  const { min, max, operations } = DIFFICULTY_CONFIG[difficulty];
  const op = pickRandom(operations);

  let a = randInt(min, max);
  let b = randInt(min, max);

  if (op === '-' && b > a) [a, b] = [b, a];

  if (op === '/') {
    b = randInt(1, 12);
    a = b * randInt(1, 12);
  }

  const answerMap = {
    '+': a + b,
    '-': a - b,
    '*': a * b,
    '/': a / b,
  };

  return { a, b, op, answer: answerMap[op] };
};

export const generateOperation = (difficulty) => {
  const { a, b, op, answer } = buildOperation(difficulty);
  return {
    question: `${a} ${op} ${b}`,
    correctAnswer: answer,
  };
};

const generateWrongChoices = (correctAnswer, count = 3) => {
  const wrongs = new Set();
  const delta = Math.max(3, Math.ceil(Math.abs(correctAnswer) * 0.3));

  while (wrongs.size < count) {
    const offset = randInt(1, delta) * (Math.random() < 0.5 ? 1 : -1);
    const candidate = correctAnswer + offset;
    if (candidate !== correctAnswer) wrongs.add(candidate);
  }

  return Array.from(wrongs);
};

export const generateMultipleChoiceOperation = (difficulty) => {
  const { question, correctAnswer } = generateOperation(difficulty);
  const wrongChoices = generateWrongChoices(correctAnswer);
  const choices = [correctAnswer, ...wrongChoices].sort(() => Math.random() - 0.5);

  return { question, correctAnswer, choices };
};

export const generateTrueFalseOperation = (difficulty) => {
  const { question, correctAnswer } = generateOperation(difficulty);
  const isTrue = Math.random() < 0.5;
  const shownAnswer = isTrue ? correctAnswer : generateWrongChoices(correctAnswer, 1)[0];

  return {
    question: `${question} = ${shownAnswer}`,
    correctAnswer: isTrue,
    isTrue,
  };
};
