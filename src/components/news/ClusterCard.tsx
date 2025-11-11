'use client';
import React from 'react';
import { IssueCluster } from '@/lib/types';
import BiasBar from '@/components/bias/BiasBar';

interface ClusterCardProps {
  cluster: IssueCluster;
  onClick: () => void;
}

export default function ClusterCard({ cluster, onClick }: ClusterCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg border cursor-pointer hover:shadow-md transition-shadow" style={{ borderColor: '#E0E0E0' }} onClick={onClick}>
      <h3 className="text-lg font-medium mb-3" style={{ color: '#1A1A1A' }}>{cluster.clusterNamePrimary}</h3>
      <BiasBar distribution={cluster.spectrumDistribution} />
      <div className="flex justify-between mt-3 text-sm" style={{ color: '#666666' }}>
        <span>{cluster.articleCount} articles</span>
        <div className="flex gap-3">
          <span>L: {cluster.spectrumDistribution.left}%</span>
          <span>C: {cluster.spectrumDistribution.center}%</span>
          <span>R: {cluster.spectrumDistribution.right}%</span>
        </div>
      </div>
    </div>
  );
}
