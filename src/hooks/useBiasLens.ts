'use client';
import { useState, useCallback } from 'react';
import { BiasLensMode } from '@/lib/types';

export function useBiasLens(initialMode: BiasLensMode = 'neutral') {
  const [mode, setMode] = useState<BiasLensMode>(initialMode);
  const toggleMode = useCallback((newMode: BiasLensMode) => setMode(newMode), []);
  return { mode, setMode: toggleMode, isNeutral: mode === 'neutral', isLeft: mode === 'left', isRight: mode === 'right' };
}
