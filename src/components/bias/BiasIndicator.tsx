'use client';
import React from 'react';
import { BiasScore } from '@/lib/types';
import { getBiasColor, getBiasLabel } from '@/lib/utils';

interface BiasIndicatorProps {
  score: BiasScore;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function BiasIndicator({ score, showLabel = true, size = 'sm' }: BiasIndicatorProps) {
  const color = getBiasColor(score);
  const label = getBiasLabel(score);
  const sizeClasses = { sm: 'w-3 h-3', md: 'w-4 h-4', lg: 'w-5 h-5' };
  const textSizeClasses = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' };
  
  return (
    <div className="flex items-center gap-2">
      <div className={`${sizeClasses[size]} rounded-full flex-shrink-0`} style={{ backgroundColor: color }} />
      {showLabel && <span className={`${textSizeClasses[size]} font-medium`} style={{ color: '#666666' }}>{label}</span>}
    </div>
  );
}
