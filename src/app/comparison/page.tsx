'use client';
import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import BiasBar from '@/components/bias/BiasBar';
import BiasLensToggle from '@/components/bias/BiasLensToggle';
import ArticleCard from '@/components/news/ArticleCard';
import { useBiasLens } from '@/hooks/useBiasLens';
import { mockClusters, enrichArticlesWithPublisher } from '@/data/mockData';
import { classifyByBias } from '@/lib/utils';

export default function ComparisonPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const clusterId = searchParams.get('cluster');
  const { mode, setMode } = useBiasLens();
  const cluster = mockClusters.find(c => c.id === Number(clusterId));

  if (!cluster) {
    return (
      <div className="text-center py-12">
        <p style={{ color: '#666666' }}>Topic not found</p>
        <button onClick={() => router.push('/')} className="mt-4 px-4 py-2 rounded-lg" style={{ backgroundColor: '#007AFF', color: '#FFFFFF' }}>Back to Topics</button>
      </div>
    );
  }

  const enrichedArticles = enrichArticlesWithPublisher(cluster.articles);
  const { left, center, right } = classifyByBias(enrichedArticles);

  return (
    <div className="space-y-6">
      <button onClick={() => router.push('/')} className="text-sm font-medium mb-4" style={{ color: '#007AFF' }}>← Back to Topics</button>
      <div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: '#1A1A1A' }}>{cluster.clusterNamePrimary}</h2>
        <BiasBar distribution={cluster.spectrumDistribution} showLabels />
        <p className="text-sm mt-2" style={{ color: '#666666' }}>{cluster.articleCount} articles from across the spectrum</p>
      </div>
      <BiasLensToggle mode={mode} onModeChange={setMode} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h3 className="font-semibold mb-4" style={{ color: '#5E9AD1' }}>Left Coverage ({left.length})</h3>
          <div className="space-y-4">{left.map(article => <ArticleCard key={article.id} article={article} compact />)}</div>
        </div>
        <div>
          <h3 className="font-semibold mb-4" style={{ color: '#666666' }}>Center Coverage ({center.length})</h3>
          <div className="space-y-4">{center.map(article => <ArticleCard key={article.id} article={article} compact />)}</div>
        </div>
        <div>
          <h3 className="font-semibold mb-4" style={{ color: '#C95959' }}>Right Coverage ({right.length})</h3>
          <div className="space-y-4">{right.map(article => <ArticleCard key={article.id} article={article} compact />)}</div>
        </div>
      </div>
    </div>
  );
}
