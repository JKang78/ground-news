'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TrendingUp } from 'lucide-react';
import SearchBar from '@/components/common/SearchBar';
import ClusterCard from '@/components/news/ClusterCard';
import { mockClusters } from '@/data/mockData';

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const filteredClusters = mockClusters.filter(cluster =>
    cluster.clusterNamePrimary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <SearchBar onSearch={setSearchQuery} />
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={20} style={{ color: '#007AFF' }} />
        <h2 className="text-xl font-semibold" style={{ color: '#1A1A1A' }}>Trending Issues</h2>
      </div>
      <div className="space-y-4">
        {filteredClusters.map(cluster => (
          <ClusterCard key={cluster.id} cluster={cluster} onClick={() => router.push(`/comparison?cluster=${cluster.id}`)} />
        ))}
      </div>
    </div>
  );
}
