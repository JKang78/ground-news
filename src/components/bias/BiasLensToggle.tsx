'use client';
import React from 'react';
import { BiasLensMode } from '@/lib/types';

interface BiasLensToggleProps {
  mode: BiasLensMode;
  onModeChange: (mode: BiasLensMode) => void;
}

export default function BiasLensToggle({ mode, onModeChange }: BiasLensToggleProps) {
  return (
    <div className="flex gap-2 p-1 rounded-lg border" style={{ backgroundColor: '#FFFFFF', borderColor: '#E0E0E0' }}>
      <button onClick={() => onModeChange('neutral')} className="flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all" style={{ backgroundColor: mode === 'neutral' ? '#007AFF' : 'transparent', color: mode === 'neutral' ? '#FFFFFF' : '#666666' }}>Neutral Summary</button>
      <button onClick={() => onModeChange('left')} className="flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all" style={{ backgroundColor: mode === 'left' ? '#5E9AD1' : 'transparent', color: mode === 'left' ? '#FFFFFF' : '#666666' }}>Left Frame</button>
      <button onClick={() => onModeChange('right')} className="flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all" style={{ backgroundColor: mode === 'right' ? '#C95959' : 'transparent', color: mode === 'right' ? '#FFFFFF' : '#666666' }}>Right Frame</button>
    </div>
  );
}
