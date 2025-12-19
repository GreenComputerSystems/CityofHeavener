import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import {
  TrainFront,
  CircleDot,
  RefreshCw,
  AlertTriangle,
  Clock,
  MapPin,
} from 'lucide-react';

export const Route = createFileRoute('/railroad')({
  component: RailroadPage,
});

type CrossingStatus = 'open' | 'blocked' | 'offline';

interface RailroadCrossing {
  id: string;
  name: string;
  status: CrossingStatus;
  lastUpdated: Date;
}

const CROSSINGS: RailroadCrossing[] = [
  { id: '1', name: 'Industrial Road', status: 'open', lastUpdated: new Date() },
  { id: '2', name: 'W Ave C', status: 'open', lastUpdated: new Date() },
  { id: '3', name: 'W Ave F', status: 'offline', lastUpdated: new Date() },
  { id: '4', name: 'Hwy 128 (crossing at light)', status: 'open', lastUpdated: new Date() },
  { id: '5', name: 'Hwy 128 (crossing toward curve)', status: 'offline', lastUpdated: new Date() },
];

const statusConfig: Record<CrossingStatus, { label: string; color: string; bgColor: string; dotColor: string }> = {
  open: {
    label: 'Open',
    color: 'text-green-700',
    bgColor: 'bg-green-50 border-green-200',
    dotColor: 'bg-green-500',
  },
  blocked: {
    label: 'Blocked',
    color: 'text-red-700',
    bgColor: 'bg-red-50 border-red-200',
    dotColor: 'bg-red-500',
  },
  offline: {
    label: 'Offline',
    color: 'text-gray-500',
    bgColor: 'bg-gray-50 border-gray-200',
    dotColor: 'bg-gray-400',
  },
};

function RailroadPage() {
  const [crossings, setCrossings] = useState<RailroadCrossing[]>(CROSSINGS);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchCrossingStatus = async () => {
    setIsRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setCrossings(CROSSINGS.map((c) => ({ ...c, lastUpdated: new Date() })));
    setLastRefresh(new Date());
    setIsRefreshing(false);
  };

  useEffect(() => {
    const interval = setInterval(fetchCrossingStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const openCount = crossings.filter((c) => c.status === 'open').length;
  const blockedCount = crossings.filter((c) => c.status === 'blocked').length;
  const offlineCount = crossings.filter((c) => c.status === 'offline').length;

  return (
    <div>
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-wolves-950 via-wolves-900 to-dark-900" />
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-wolves-800/50 border border-wolves-700/50 rounded-full text-wolves-300 text-sm font-medium mb-6 backdrop-blur-sm">
              <TrainFront className="w-4 h-4" />
              Live Status
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
              Railroad Crossings
            </h1>
            <p className="text-xl text-dark-300 leading-relaxed">
              Real-time status of railroad crossings throughout the city. Check before you travel.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-dark-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-sm font-medium text-dark-600">{openCount} Open</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-sm font-medium text-dark-600">{blockedCount} Blocked</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-400" />
                <span className="text-sm font-medium text-dark-600">{offlineCount} Offline</span>
              </div>
            </div>
            <button
              onClick={fetchCrossingStatus}
              disabled={isRefreshing}
              className="inline-flex items-center gap-2 px-4 py-2 bg-wolves-600 hover:bg-wolves-700 disabled:opacity-50 text-white rounded-xl font-medium transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>

          <div className="text-sm text-dark-500 mb-6 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Last updated: {lastRefresh.toLocaleTimeString()}
          </div>

          <div className="space-y-4">
            {crossings.map((crossing) => {
              const config = statusConfig[crossing.status];
              return (
                <div
                  key={crossing.id}
                  className={`card-elevated p-5 border-2 ${config.bgColor} transition-all`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-4 h-4 rounded-full ${config.dotColor} ${crossing.status === 'blocked' ? 'animate-pulse' : ''}`} />
                      <div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-dark-400" />
                          <h3 className="font-bold text-dark-900 text-lg">{crossing.name}</h3>
                        </div>
                      </div>
                    </div>
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold ${config.color} ${crossing.status === 'blocked' ? 'bg-red-100' : crossing.status === 'open' ? 'bg-green-100' : 'bg-gray-100'}`}>
                      {crossing.status === 'blocked' && <AlertTriangle className="w-4 h-4" />}
                      {crossing.status === 'open' && <CircleDot className="w-4 h-4" />}
                      {config.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 card-elevated p-6 bg-amber-50 border-2 border-amber-200">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h3 className="font-bold text-dark-900 mb-2">About This Service</h3>
                <p className="text-dark-600 text-sm leading-relaxed">
                  This system uses solar-powered sensors to detect train activity at railroad crossings.
                  Sensors showing "Offline" status may be undergoing maintenance or experiencing low power conditions.
                  Always obey railroad crossing signals and signs regardless of the status shown here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
