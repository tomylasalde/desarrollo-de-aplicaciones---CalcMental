export const SCORE_FAST_CORRECT = 100;
export const SCORE_CORRECT = 70;
export const SCORE_INCORRECT = -30;
export const SCORE_TIMEOUT = -50;

export const calculateScore = (isCorrect, didTimeout, timeUsed, timeLimit) => {
  if (didTimeout) return SCORE_TIMEOUT;
  if (!isCorrect) return SCORE_INCORRECT;

  const usedRatio = timeUsed / timeLimit;
  return usedRatio < 0.75 ? SCORE_FAST_CORRECT : SCORE_CORRECT;
};
