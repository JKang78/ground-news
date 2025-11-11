'use client';
import React from 'react';
import { Eye } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b sticky top-0 z-50" style={{ borderColor: '#E0E0E0' }}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye size={24} style={{ color: '#007AFF' }} />
            <h1 className="text-xl font-bold" style={{ color: '#1A1A1A' }}>Ground News</h1>
          </div>
          <p className="text-sm hidden md:block" style={{ color: '#666666' }}>See the story, not the spin</p>
        </div>
      </div>
    </header>
  );
}
