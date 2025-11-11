import { BiasScore } from './types';

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  });
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  return formatDate(dateString);
}

export function getBiasColor(score: BiasScore): string {
  const colors: Record<BiasScore, string> = {
    1: '#2D5D82', 2: '#5E9AD1', 3: '#CCCCCC', 4: '#C95959', 5: '#A62A2A'
  };
  return colors[score];
}

export function getBiasLabel(score: BiasScore): string {
  const labels: Record<BiasScore, string> = {
    1: 'Far Left', 2: 'Left', 3: 'Center', 4: 'Right', 5: 'Far Right'
  };
  return labels[score];
}

export function classifyByBias<T extends { biasScore: number }>(articles: T[]): {
  left: T[]; center: T[]; right: T[];
} {
  return {
    left: articles.filter(a => a.biasScore <= 2),
    center: articles.filter(a => a.biasScore === 3),
    right: articles.filter(a => a.biasScore >= 4)
  };
}
