'use client';

import { useState } from 'react';
import Header from './components/Header';
import TrendCard from './components/TrendCard';
import TrendDetail from './components/TrendDetail';
import WatchlistManager from './components/WatchlistManager';
import { mockTrends, mockTweets } from './data/mockData';
import { Trend } from './types';
import { FunnelIcon } from '@heroicons/react/24/outline';

export default function Home() {
  const [selectedTrend, setSelectedTrend] = useState<Trend | null>(null);
  const [filter, setFilter] = useState<'all' | 'emerging' | 'active' | 'declining'>('all');

  const filteredTrends = filter === 'all' 
    ? mockTrends 
    : mockTrends.filter(t => t.status === filter);

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
            <p className="text-sm text-gray-400 mb-2">Total Trends</p>
            <p className="text-3xl font-bold text-white">{mockTrends.length}</p>
          </div>
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
            <p className="text-sm text-gray-400 mb-2">Emerging</p>
            <p className="text-3xl font-bold text-purple-400">
              {mockTrends.filter(t => t.status === 'emerging').length}
            </p>
          </div>
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
            <p className="text-sm text-gray-400 mb-2">Active</p>
            <p className="text-3xl font-bold text-green-400">
              {mockTrends.filter(t => t.status === 'active').length}
            </p>
          </div>
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
            <p className="text-sm text-gray-400 mb-2">Avg Sentiment</p>
            <p className="text-3xl font-bold text-yellow-400">
              {((mockTrends.reduce((acc, t) => acc + t.peakSentiment, 0) / mockTrends.length) * 100).toFixed(0)}%
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Filter Bar */}
            <div className="bg-gray-900 rounded-lg p-4 mb-6 border border-gray-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FunnelIcon className="h-5 w-5 text-gray-400" />
                  <span className="text-sm text-gray-400">Filter by status:</span>
                </div>
                <div className="flex space-x-2">
                  {(['all', 'emerging', 'active', 'declining'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setFilter(status)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        filter === status
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      }`}
                    >
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Trends Grid */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white mb-4">
                Trending Now
                <span className="text-gray-500 text-lg ml-2">({filteredTrends.length})</span>
              </h2>
              {filteredTrends.map((trend) => (
                <TrendCard
                  key={trend.trendId}
                  trend={trend}
                  onClick={() => setSelectedTrend(trend)}
                />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <WatchlistManager />

            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h3 className="text-lg font-bold text-white mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Positive Sentiment</span>
                    <span className="text-green-400 font-semibold">68%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Neutral Sentiment</span>
                    <span className="text-yellow-400 font-semibold">22%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '22%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Negative Sentiment</span>
                    <span className="text-red-400 font-semibold">10%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h3 className="text-lg font-bold text-white mb-4">Network Info</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Network</span>
                  <span className="text-sm text-white font-medium">Monad Testnet</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Chain ID</span>
                  <span className="text-sm text-white font-mono">10143</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Gas Token</span>
                  <span className="text-sm text-white font-medium">MON</span>
                </div>
                <div className="pt-3 border-t border-gray-800">
                  <a
                    href="https://explorer.monad.xyz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    View Explorer →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Trend Detail Modal */}
      {selectedTrend && (
        <TrendDetail
          trend={selectedTrend}
          tweets={mockTweets[selectedTrend.trendId] || []}
          onClose={() => setSelectedTrend(null)}
        />
      )}
    </div>
  );
}
