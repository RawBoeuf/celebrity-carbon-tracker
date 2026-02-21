'use client';

import { useStore } from '@/store';
import { useMemo } from 'react';

export default function Leaderboard() {
  const { celebrities, selectedCelebrity, setSelectedCelebrity } = useStore();

  const sortedCelebrities = useMemo(() => {
    return [...celebrities].sort((a, b) => b.totalCarbonKg - a.totalCarbonKg);
  }, [celebrities]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toFixed(0);
  };

  const getBarWidth = (carbon: number) => {
    const max = Math.max(...sortedCelebrities.map((c) => c.totalCarbonKg));
    return `${(carbon / max) * 100}%`;
  };

  const getRankBadge = (index: number) => {
    if (index === 0) return { bg: 'bg-gradient-to-r from-yellow-500 to-amber-600', icon: '👑' };
    if (index === 1) return { bg: 'bg-gradient-to-r from-slate-300 to-slate-400', icon: '🥈' };
    if (index === 2) return { bg: 'bg-gradient-to-r from-amber-600 to-amber-700', icon: '🥉' };
    return null;
  };

  return (
    <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-2xl p-5 border border-zinc-800/50 shadow-2xl">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Carbon Leaderboard</h2>
            <p className="text-xs text-zinc-500">Top emitters this year</p>
          </div>
        </div>
      </div>

      <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
        {sortedCelebrities.map((celebrity, index) => {
          const badge = getRankBadge(index);
          return (
            <div
              key={celebrity.id}
              onClick={() => setSelectedCelebrity(celebrity)}
              className={`group relative flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                selectedCelebrity?.id === celebrity.id
                  ? 'bg-red-600/10 ring-2 ring-red-500/50'
                  : 'hover:bg-zinc-800/60'
              }`}
            >
              <div className="absolute inset-0 rounded-xl overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r from-red-600/5 to-transparent transition-all duration-500 ${
                    selectedCelebrity?.id === celebrity.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                  style={{ width: getBarWidth(celebrity.totalCarbonKg) }}
                />
              </div>

              <div className="relative flex items-center gap-3 w-full">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm">
                  {badge ? (
                    <div className={`w-8 h-8 rounded-lg ${badge.bg} flex items-center justify-center text-lg`}>
                      {badge.icon}
                    </div>
                  ) : (
                    <span className="text-zinc-500">{index + 1}</span>
                  )}
                </div>

                <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-zinc-700/50 group-hover:ring-zinc-600 transition-all">
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-700 to-zinc-800 animate-pulse" />
                  <img
                    src={celebrity.imageUrl}
                    alt={celebrity.name}
                    className="relative w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-semibold truncate">{celebrity.name}</span>
                    {celebrity.alertsEnabled && (
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" title="Alerts enabled" />
                    )}
                  </div>
                  <div className="text-zinc-500 text-xs flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">{celebrity.category}</span>
                    <span>{celebrity.totalFlights} flights</span>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <div className="text-white font-bold tabular-nums">
                    {formatNumber(celebrity.totalCarbonKg)}
                    <span className="text-xs text-zinc-500 ml-1">kg</span>
                  </div>
                  <div className="text-[10px] text-zinc-600">CO₂</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}