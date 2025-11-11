'use client';
import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { TrendingUp, Filter, Info } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const navItems = [
    { path: '/', icon: TrendingUp, label: 'Topics' },
    { path: '/dashboard', icon: Filter, label: 'Dashboard' },
    { path: '/sources', icon: Info, label: 'Sources' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t" style={{ borderColor: '#E0E0E0' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-around py-3">
          {navItems.map(({ path, icon: Icon, label }) => (
            <button key={path} onClick={() => router.push(path)} className="flex flex-col items-center gap-1 px-4 py-2" style={{ color: pathname === path ? '#007AFF' : '#666666' }}>
              <Icon size={20} />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
