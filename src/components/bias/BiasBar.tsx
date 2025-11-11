'use client';
import React from 'react';
import { SpectrumDistribution } from '@/lib/types';

interface BiasBarProps {
  distribution: SpectrumDistribution;
  showLabels?: boolean;
  height?: 'sm' | 'md' | 'lg';
}

export default function BiasBar({ distribution, showLabels = false, height = 'sm' }: BiasBarProps) {
  const heightClasses = { sm: 'h-2', md: 'h-3', lg: 'h-4' };
  return (
    <div className="w-full">
      <div className={`flex ${heightClasses[height]} w-full rounded-full overflow-hidden`}>
        <div style={{ width: `${distribution.left}%`, backgroundColor: '#5E9AD1' }} className="transition-all duration-300" />
        <div style={{ width: `${distribution.center}%`, backgroundColor: '#CCCCCC' }} className="transition-all duration-300" />
        <div style={{ width: `${distribution.right}%`, backgroundColor: '#C95959' }} className="transition-all duration-300" />
      </div>
      {showLabels && (
        <div className="flex justify-between mt-2 text-xs" style={{ color: '#666666' }}>
          <span>L: {distribution.left}%</span>
          <span>C: {distribution.center}%</span>
          <span>R: {distribution.right}%</span>
        </div>
      )}
    </div>
  );
}
