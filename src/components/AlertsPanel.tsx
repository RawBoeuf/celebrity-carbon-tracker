'use client';

import { useStore } from '@/store';
import { formatDistanceToNow } from '../utils/time';

export default function AlertsPanel() {
  const { alerts, markAlertRead, celebrities, toggleCelebrityAlerts } = useStore();

  const unreadCount = alerts.filter((a) => !a.read).length;

  const getAlertConfig = (type: string) => {
    switch (type) {
      case 'departure':
        return {
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          ),
          bg: 'bg-blue-500/20',
          text: 'text-blue-400',
          ring: 'ring-blue-500/30',
        };
      case 'arrival':
        return {
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          ),
          bg: 'bg-green-500/20',
          text: 'text-green-400',
          ring: 'ring-green-500/30',
        };
      case 'high_emission':
        return {
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          ),
          bg: 'bg-red-500/20',
          text: 'text-red-400',
          ring: 'ring-red-500/30',
        };
      default:
        return {
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
          ),
          bg: 'bg-zinc-500/20',
          text: 'text-zinc-400',
          ring: 'ring-zinc-500/30',
        };
    }
  };

  return (
    <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-2xl p-5 border border-zinc-800/50">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Flight Alerts</h2>
            <p className="text-xs text-zinc-500">
              {unreadCount > 0 ? `${unreadCount} new alert${unreadCount > 1 ? 's' : ''}` : 'No new alerts'}
            </p>
          </div>
        </div>
        {unreadCount > 0 && (
          <span className="px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-medium animate-pulse">
            {unreadCount}
          </span>
        )}
      </div>

      <div className="mb-4 pb-4 border-b border-zinc-800">
        <div className="text-xs text-zinc-500 mb-2 uppercase tracking-wider">Quick Toggle</div>
        <div className="flex flex-wrap gap-1.5">
          {celebrities.slice(0, 6).map((c) => (
            <button
              key={c.id}
              onClick={() => toggleCelebrityAlerts(c.id)}
              className={`px-2.5 py-1 text-xs rounded-lg transition-all duration-200 font-medium ${
                c.alertsEnabled
                  ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg shadow-red-500/20'
                  : 'bg-zinc-800 text-zinc-500 hover:bg-zinc-700 hover:text-zinc-300'
              }`}
            >
              {c.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 max-h-48 overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 mx-auto rounded-full bg-zinc-800 flex items-center justify-center mb-3">
              <svg className="w-6 h-6 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <p className="text-zinc-500 text-sm">No alerts yet</p>
            <p className="text-zinc-600 text-xs mt-1">Enable notifications above</p>
          </div>
        ) : (
          alerts.map((alert) => {
            const config = getAlertConfig(alert.type);
            return (
              <div
                key={alert.id}
                onClick={() => markAlertRead(alert.id)}
                className={`group flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                  alert.read ? 'bg-zinc-800/30 opacity-60' : `bg-zinc-800/80 ring-1 ${config.ring}`
                } hover:bg-zinc-800`}
              >
                <div className={`w-8 h-8 rounded-lg ${config.bg} ${config.text} flex items-center justify-center flex-shrink-0`}>
                  {config.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-white text-sm font-medium">{alert.celebrityName}</span>
                    {!alert.read && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
                  </div>
                  <p className="text-zinc-400 text-xs mt-0.5">{alert.message}</p>
                  <span className="text-zinc-600 text-xs">{formatDistanceToNow(alert.timestamp)}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}