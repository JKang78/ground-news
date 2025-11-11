'use client';
import React from 'react';
import { Info } from 'lucide-react';
import BiasBar from '@/components/bias/BiasBar';
import { mockClusters, mockPublishers, biasLabels } from '@/data/mockData';

export default function DashboardPage() {
  const sourcesByBias = [1, 2, 3, 4, 5].map(score => ({
    score,
    count: mockPublishers.filter(p => p.initialBiasScore === score).length
  }));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: '#1A1A1A' }}>Bias Distribution Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border" style={{ borderColor: '#E0E0E0' }}>
          <h3 className="font-semibold mb-4" style={{ color: '#1A1A1A' }}>Coverage by Topic</h3>
          <div className="space-y-4">
            {mockClusters.map(cluster => (
              <div key={cluster.id}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium" style={{ color: '#1A1A1A' }}>{cluster.clusterNamePrimary}</span>
                  <span className="text-xs" style={{ color: '#666666' }}>{cluster.articleCount} articles</span>
                </div>
                <BiasBar distribution={cluster.spectrumDistribution} />
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border" style={{ borderColor: '#E0E0E0' }}>
          <h3 className="font-semibold mb-4" style={{ color: '#1A1A1A' }}>Source Distribution</h3>
          <div className="space-y-3">
            {sourcesByBias.map(({ score, count }) => {
              const { label, color } = biasLabels[score];
              const percentage = (count / mockPublishers.length) * 100;
              return (
                <div key={score} className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium" style={{ color: '#1A1A1A' }}>{label}</span>
                      <span className="text-xs" style={{ color: '#666666' }}>{count} sources</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: '#E0E0E0' }}>
                      <div className="h-full transition-all duration-300" style={{ width: `${percentage}%`, backgroundColor: color }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg border" style={{ borderColor: '#E0E0E0' }}>
        <div className="flex items-center gap-2 mb-4">
          <Info size={20} style={{ color: '#007AFF' }} />
          <h3 className="font-semibold" style={{ color: '#1A1A1A' }}>How Bias Scores Work</h3>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>
          Our bias scoring uses a 5-point scale based on editorial analysis from trusted third parties, 
          AI-powered language analysis, and community feedback validation.
        </p>
      </div>
    </div>
  );
}
