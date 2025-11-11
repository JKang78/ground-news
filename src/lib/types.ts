export interface Publisher {
  id: number;
  name: string;
  urlBase: string;
  languageCode: string;
  initialBiasScore: number;
  initialReliabilityRating: string;
  isActive: boolean;
  lastIngestedAt?: string;
  createdAt: string;
}

export interface Article {
  id: number;
  publisherId: number;
  externalUrl: string;
  title: string;
  summaryOriginal: string;
  contentHash: string;
  publishedAt: string;
  ingestedAt: string;
  languageCode: string;
}

export interface ManipulativePhrase {
  text: string;
  type: 'emotional' | 'vague' | 'manipulation';
  severity: number;
  location?: { start: number; end: number; };
}

export interface IssueCluster {
  id: number;
  clusterNamePrimary: string;
  clusterLabelAi?: string;
  representativeArticleId?: number;
  createdAt: string;
  updatedAt: string;
  spectrumDistribution: SpectrumDistribution;
  articleCount: number;
  articles: ArticleWithAnalysis[];
}

export interface SpectrumDistribution {
  left: number;
  center: number;
  right: number;
}

export interface ArticleWithAnalysis extends Article {
  biasScore: number;
  emotionalIntensity: number;
  highlightedPhrases: ManipulativePhrase[];
  publisher?: Publisher;
}

export interface BiasLabel {
  label: string;
  color: string;
}

export type BiasScore = 1 | 2 | 3 | 4 | 5;
export type BiasLensMode = 'neutral' | 'left' | 'right';
