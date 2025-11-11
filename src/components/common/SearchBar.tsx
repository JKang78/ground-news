'use client';
import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  onFilterClick?: () => void;
  placeholder?: string;
}

export default function SearchBar({ onSearch, onFilterClick, placeholder = 'Search topics or sources...' }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch?.(value);
  };

  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2" size={20} style={{ color: '#666666' }} />
        <input type="text" placeholder={placeholder} value={query} onChange={handleChange} className="w-full pl-10 pr-4 py-2 rounded-lg border focus:outline-none focus:ring-2 transition-all" style={{ borderColor: '#E0E0E0', backgroundColor: '#F9F9F9', color: '#1A1A1A' }} />
      </div>
      {onFilterClick && <button onClick={onFilterClick} className="p-2 rounded-lg border hover:bg-gray-50 transition-colors" style={{ borderColor: '#E0E0E0' }}><Filter size={20} style={{ color: '#666666' }} /></button>}
    </div>
  );
}
