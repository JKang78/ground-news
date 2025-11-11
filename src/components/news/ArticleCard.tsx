'use client';
import React from 'react';
import { ArticleWithAnalysis } from '@/lib/types';
import { formatRelativeTime } from '@/lib/utils';
import BiasIndicator from '@/components/bias/BiasIndicator';

interface ArticleCardProps {
  article: ArticleWithAnalysis;
  onClick?: () => void;
  compact?: boolean;
}

export default function ArticleCard({ article, onClick, compact = false }: ArticleCardProps) {
  return (
    <div className={`bg-white p-5 rounded-lg border ${onClick ? 'cursor-pointer hover:shadow-md' : ''} transition-shadow`} style={{ borderColor: '#E0E0E0' }} onClick={onClick}>
      <h4 className={`font-medium mb-2 ${compact ? 'text-sm' : 'text-base'}`} style={{ color: '#1A1A1A' }}>{article.title}</h4>
      {!compact && <p className="text-sm mb-2" style={{ color: '#666666' }}>{article.summaryOriginal}</p>}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs" style={{ color: '#666666' }}>{article.publisher?.name || 'Unknown'}</span>
          <BiasIndicator score={article.biasScore as any} />
        </div>
        <span className="text-xs" style={{ color: '#666666' }}>{formatRelativeTime(article.publishedAt)}</span>
      </div>
    </div>
  );
}
