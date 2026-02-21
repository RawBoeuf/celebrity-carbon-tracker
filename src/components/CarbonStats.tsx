'use client';

import { useStore } from '@/store';
import { useMemo } from 'react';
import { CarbonStats, AVERAGE_PERSON_ANNUAL_CARBON } from '@/types';

export default function CarbonStatsCard() {
  const { celebrities, selectedCelebrity } = useStore();

  const stats: CarbonStats = useMemo(() => {
    const totalCarbon = celebrities.reduce((sum, c) => sum + c.totalCarbonKg, 0);
    const totalFlights = celebrities.reduce((sum, c) => sum + c.totalFlights, 0);
    const totalDistance = celebrities.reduce((sum, c) => sum + c.totalDistanceKm, 0);
    const sorted = [...celebrities].sort((a, b) => b.totalCarbonKg - a.totalCarbonKg);

    return {
      totalCarbonKg: totalCarbon,
      totalFlights,
      totalDistanceKm: totalDistance,
      averagePerFlight: totalFlights > 0 ? totalCarbon / totalFlights : 0,
      topEmitter: sorted[0] || null,
      comparisonToAverage: totalCarbon / AVERAGE_PERSON_ANNUAL_CARBON,
    };
  }, [celebrities]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toFixed(0);
  };

  const formatShortNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  const selectedStats = selectedCelebrity
    ? {
        flights: selectedCelebrity.totalFlights,
        distance: selectedCelebrity.totalDistanceKm,
        carbon: selectedCelebrity.totalCarbonKg,
        comparisonToAverage: selectedCelebrity.totalCarbonKg / AVERAGE_PERSON_ANNUAL_CARBON,
      }
    : null;

  const top5Total = celebrities
    .slice(0, 5)
    .reduce((sum, c) => sum + c.totalCarbonKg, 0);
  const percentageOfTotal = stats.totalCarbonKg > 0 ? (top5Total / stats.totalCarbonKg) * 100 : 0;

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-2xl p-5 border border-zinc-800/50">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              {selectedCelebrity ? selectedCelebrity.name : 'Global Statistics'}
            </h2>
            <p className="text-xs text-zinc-500">
              {selectedCelebrity ? 'Individual carbon footprint' : 'All tracked celebrities'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-zinc-800/50 rounded-xl p-4 border border-zinc-700/30">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-lg bg-red-500/20 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                </svg>
              </div>
              <span className="text-xs text-zinc-500">Carbon</span>
            </div>
            <div className="text-2xl font-bold text-white tabular-nums">
              {formatNumber(selectedStats?.carbon || stats.totalCarbonKg)}
              <span className="text-sm text-zinc-500 ml-1">kg</span>
            </div>
          </div>

          <div className="bg-zinc-800/50 rounded-xl p-4 border border-zinc-700/30">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <span className="text-xs text-zinc-500">Flights</span>
            </div>
            <div className="text-2xl font-bold text-white tabular-nums">
              {formatShortNumber(selectedStats?.flights || stats.totalFlights)}
            </div>
          </div>

          <div className="bg-zinc-800/50 rounded-xl p-4 border border-zinc-700/30">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                </svg>
              </div>
              <span className="text-xs text-zinc-500">Distance</span>
            </div>
            <div className="text-2xl font-bold text-white tabular-nums">
              {formatNumber(selectedStats?.distance || stats.totalDistanceKm)}
              <span className="text-sm text-zinc-500 ml-1">km</span>
            </div>
          </div>

          <div className="bg-zinc-800/50 rounded-xl p-4 border border-zinc-700/30">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="text-xs text-zinc-500">vs Avg Person</span>
            </div>
            <div className="text-2xl font-bold text-orange-400 tabular-nums">
              {(selectedStats?.comparisonToAverage || stats.comparisonToAverage).toFixed(0)}x
            </div>
          </div>
        </div>

        <div className="bg-zinc-800/30 rounded-xl p-4 border border-zinc-700/30">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs text-zinc-500">Top 5 Emissions Share</span>
            <span className="text-xs text-zinc-400">{percentageOfTotal.toFixed(1)}%</span>
          </div>
          <div className="h-3 bg-zinc-800 rounded-full overflow-hidden flex">
            {celebrities.slice(0, 5).map((c, i) => {
              const width = (c.totalCarbonKg / stats.totalCarbonKg) * 100;
              const colors = [
                'from-red-500 to-red-600',
                'from-orange-500 to-orange-600',
                'from-amber-500 to-amber-600',
                'from-yellow-500 to-yellow-600',
                'from-lime-500 to-lime-600',
              ];
              return (
                <div
                  key={c.id}
                  className={`h-full bg-gradient-to-r ${colors[i]}`}
                  style={{ width: `${width}%` }}
                  title={`${c.name}: ${formatNumber(c.totalCarbonKg)} kg`}
                />
              );
            })}
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {celebrities.slice(0, 5).map((c, i) => {
              const colors = ['bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-yellow-500', 'bg-lime-500'];
              return (
                <div key={c.id} className="flex items-center gap-1 text-xs">
                  <div className={`w-2 h-2 rounded-full ${colors[i]}`} />
                  <span className="text-zinc-400 truncate max-w-[60px]">{c.name.split(' ')[0]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {selectedCelebrity && (
          <button
            onClick={() => useStore.getState().setSelectedCelebrity(null)}
            className="mt-4 w-full bg-zinc-800 hover:bg-zinc-700 text-white py-2.5 rounded-xl transition-colors text-sm font-medium"
          >
            View All Celebrities
          </button>
        )}
      </div>

      <div className="bg-gradient-to-br from-red-950/30 to-zinc-900 rounded-2xl p-5 border border-red-900/30">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg className="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-1">Environmental Impact</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Private jets emit approximately 2.5 kg of CO₂ per kilometer. The average person produces{' '}
              <span className="text-white font-medium">4,000 kg/year</span>. Top emitters generate the equivalent of{' '}
              <span className="text-red-400 font-medium">
                {Math.round(stats.comparisonToAverage / celebrities.length).toLocaleString()}+
              </span>{' '}
              average lifetimes of carbon annually.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}