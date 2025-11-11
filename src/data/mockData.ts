import { Publisher, IssueCluster, ArticleWithAnalysis, BiasLabel } from '@/lib/types';

export const biasLabels: Record<number, BiasLabel> = {
  1: { label: 'Far Left', color: '#2D5D82' },
  2: { label: 'Left', color: '#5E9AD1' },
  3: { label: 'Center', color: '#CCCCCC' },
  4: { label: 'Right', color: '#C95959' },
  5: { label: 'Far Right', color: '#A62A2A' }
};

export const mockPublishers: Publisher[] = [
  { id: 1, name: 'The Guardian', urlBase: 'theguardian.com', languageCode: 'en', initialBiasScore: 2, initialReliabilityRating: 'High', isActive: true, createdAt: '2024-01-01T00:00:00Z' },
  { id: 2, name: 'Fox News', urlBase: 'foxnews.com', languageCode: 'en', initialBiasScore: 4, initialReliabilityRating: 'Mixed', isActive: true, createdAt: '2024-01-01T00:00:00Z' },
  { id: 3, name: 'AP News', urlBase: 'apnews.com', languageCode: 'en', initialBiasScore: 3, initialReliabilityRating: 'High', isActive: true, createdAt: '2024-01-01T00:00:00Z' },
  { id: 4, name: 'The Wall Street Journal', urlBase: 'wsj.com', languageCode: 'en', initialBiasScore: 4, initialReliabilityRating: 'High', isActive: true, createdAt: '2024-01-01T00:00:00Z' },
  { id: 5, name: 'CNN', urlBase: 'cnn.com', languageCode: 'en', initialBiasScore: 2, initialReliabilityRating: 'Mixed', isActive: true, createdAt: '2024-01-01T00:00:00Z' },
  { id: 6, name: 'NPR', urlBase: 'npr.org', languageCode: 'en', initialBiasScore: 2, initialReliabilityRating: 'High', isActive: true, createdAt: '2024-01-01T00:00:00Z' },
  { id: 7, name: 'Breitbart', urlBase: 'breitbart.com', languageCode: 'en', initialBiasScore: 5, initialReliabilityRating: 'Low', isActive: true, createdAt: '2024-01-01T00:00:00Z' },
  { id: 8, name: 'Reuters', urlBase: 'reuters.com', languageCode: 'en', initialBiasScore: 3, initialReliabilityRating: 'High', isActive: true, createdAt: '2024-01-01T00:00:00Z' }
];

export const mockArticles: ArticleWithAnalysis[] = [
  { id: 1, publisherId: 1, externalUrl: '#', title: 'Fed Raises Rates Amid Growing Inflation Concerns', summaryOriginal: 'The Federal Reserve increased interest rates by 0.25% in response to persistent inflation.', contentHash: 'hash1', publishedAt: '2024-11-09T10:00:00Z', ingestedAt: '2024-11-09T10:30:00Z', languageCode: 'en', biasScore: 2, emotionalIntensity: 0.45, highlightedPhrases: [{ text: 'growing concerns', type: 'emotional', severity: 0.6 }] },
  { id: 2, publisherId: 2, externalUrl: '#', title: 'Fed Rate Hike Threatens Economic Recovery', summaryOriginal: 'Federal Reserve rate increase threatens to devastate economic growth.', contentHash: 'hash2', publishedAt: '2024-11-09T10:15:00Z', ingestedAt: '2024-11-09T10:45:00Z', languageCode: 'en', biasScore: 4, emotionalIntensity: 0.82, highlightedPhrases: [{ text: 'threatens to devastate', type: 'emotional', severity: 0.9 }] },
  { id: 3, publisherId: 3, externalUrl: '#', title: 'Federal Reserve Increases Interest Rates', summaryOriginal: 'The Federal Reserve raised its benchmark interest rate by 25 basis points.', contentHash: 'hash3', publishedAt: '2024-11-09T10:05:00Z', ingestedAt: '2024-11-09T10:35:00Z', languageCode: 'en', biasScore: 3, emotionalIntensity: 0.12, highlightedPhrases: [] },
  { id: 4, publisherId: 5, externalUrl: '#', title: 'Federal Reserve Rate Decision Sparks Debate', summaryOriginal: 'The Fed\'s rate increase has economists divided.', contentHash: 'hash4', publishedAt: '2024-11-09T11:00:00Z', ingestedAt: '2024-11-09T11:30:00Z', languageCode: 'en', biasScore: 2, emotionalIntensity: 0.38, highlightedPhrases: [] }
];

export const mockClusters: IssueCluster[] = [
  { id: 1, clusterNamePrimary: 'Federal Reserve Rate Hike', clusterLabelAi: 'monetary_policy', createdAt: '2024-11-09T09:00:00Z', updatedAt: '2024-11-09T12:00:00Z', spectrumDistribution: { left: 30, center: 25, right: 45 }, articleCount: 47, articles: mockArticles },
  { id: 2, clusterNamePrimary: 'Healthcare Reform Debate', clusterLabelAi: 'healthcare_policy', createdAt: '2024-11-08T14:00:00Z', updatedAt: '2024-11-09T10:00:00Z', spectrumDistribution: { left: 50, center: 30, right: 20 }, articleCount: 32, articles: [] },
  { id: 3, clusterNamePrimary: 'Climate Policy Updates', clusterLabelAi: 'climate_environment', createdAt: '2024-11-07T16:00:00Z', updatedAt: '2024-11-09T09:00:00Z', spectrumDistribution: { left: 60, center: 25, right: 15 }, articleCount: 28, articles: [] },
  { id: 4, clusterNamePrimary: 'Immigration Policy Changes', clusterLabelAi: 'immigration', createdAt: '2024-11-08T10:00:00Z', updatedAt: '2024-11-09T11:00:00Z', spectrumDistribution: { left: 20, center: 30, right: 50 }, articleCount: 41, articles: [] },
  { id: 5, clusterNamePrimary: 'Tax Reform Proposals', clusterLabelAi: 'fiscal_policy', createdAt: '2024-11-06T12:00:00Z', updatedAt: '2024-11-09T08:00:00Z', spectrumDistribution: { left: 35, center: 30, right: 35 }, articleCount: 24, articles: [] }
];

export const getPublisherById = (id: number): Publisher | undefined => mockPublishers.find(p => p.id === id);
export const enrichArticlesWithPublisher = (articles: ArticleWithAnalysis[]): ArticleWithAnalysis[] => 
  articles.map(article => ({ ...article, publisher: getPublisherById(article.publisherId) }));
