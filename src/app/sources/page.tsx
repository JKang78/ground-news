'use client';
import React, { useState } from 'react';
import BiasIndicator from '@/components/bias/BiasIndicator';
import SearchBar from '@/components/common/SearchBar';
import { mockPublishers } from '@/data/mockData';
import { BiasScore } from '@/lib/types';

export default function SourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBias, setFilterBias] = useState<BiasScore | null>(null);
  const filteredPublishers = mockPublishers.filter(publisher => {
    const matchesSearch = publisher.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBias = filterBias === null || publisher.initialBiasScore === filterBias;
    return matchesSearch && matchesBias;
  });

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: '#1A1A1A' }}>Source Directory</h2>
      <SearchBar onSearch={setSearchQuery} placeholder="Search sources..." />
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setFilterBias(null)} className="px-4 py-2 rounded-lg text-sm font-medium" style={{ backgroundColor: filterBias === null ? '#007AFF' : '#F9F9F9', color: filterBias === null ? '#FFFFFF' : '#666666' }}>All Sources</button>
        {[1, 2, 3, 4, 5].map(score => (
          <button key={score} onClick={() => setFilterBias(score as BiasScore)} className="px-4 py-2 rounded-lg text-sm font-medium" style={{ backgroundColor: filterBias === score ? '#007AFF' : '#F9F9F9', color: filterBias === score ? '#FFFFFF' : '#666666' }}>
            {score === 1 && 'Far Left'}{score === 2 && 'Left'}{score === 3 && 'Center'}{score === 4 && 'Right'}{score === 5 && 'Far Right'}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {filteredPublishers.map(publisher => (
          <div key={publisher.id} className="bg-white p-5 rounded-lg border" style={{ borderColor: '#E0E0E0' }}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold mb-2" style={{ color: '#1A1A1A' }}>{publisher.name}</h3>
                <div className="flex items-center gap-4">
                  <BiasIndicator score={publisher.initialBiasScore as BiasScore} />
                  <span className="text-xs" style={{ color: '#666666' }}>Reliability: {publisher.initialReliabilityRating}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
