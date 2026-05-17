import React, { createContext, useContext, useState } from 'react';
import { DEFAULT_ITERATIONS, DIFFICULTY } from '../game/difficultyConfig';

const GameContext = createContext(null);

const initialConfig = {
  difficulty: DIFFICULTY.easy,
  mode: 'classic',
  iterations: DEFAULT_ITERATIONS,
};

export const GameProvider = ({ children }) => {
  const [config, setConfig] = useState(initialConfig);
  const [sessionResult, setSessionResult] = useState(null);

  const updateConfig = (partial) => setConfig((prev) => ({ ...prev, ...partial }));

  const saveSessionResult = (result) => setSessionResult(result);

  const resetSession = () => setSessionResult(null);

  return (
    <GameContext.Provider value={{ config, updateConfig, sessionResult, saveSessionResult, resetSession }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
