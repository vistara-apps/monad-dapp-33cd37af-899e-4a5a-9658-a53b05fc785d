'use client';

import { Trend } from '../types';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, FireIcon } from '@heroicons/react/24/solid';

interface TrendCardProps {
  trend: Trend;
  onClick: () => void;
}

export default function TrendCard({ trend, onClick }: TrendCardProps) {
  const getSentimentColor = (sentiment: number) => {
    if (sentiment >= 0.7) return 'text-green-400';
    if (sentiment >= 0.5) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getStatusColor = (status: Trend['status']) => {
    switch (status) {
      case 'emerging':
        return 'bg-purple-500';
      case 'active':
        return 'bg-green-500';
      case 'declining':
        return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: Trend['status']) => {
    switch (status) {
      case 'emerging':
        return <FireIcon className="h-4 w-4" />;
      case 'active':
        return <ArrowTrendingUpIcon className="h-4 w-4" />;
      case 'declining':
        return <ArrowTrendingDownIcon className="h-4 w-4" />;
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-purple-500 transition-all cursor-pointer hover:shadow-lg hover:shadow-purple-500/20"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-bold text-white">{trend.keyword}</h3>
            <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(trend.status)}`}>
              {getStatusIcon(trend.status)}
              <span className="capitalize">{trend.status}</span>
            </span>
          </div>
          <p className="text-sm text-purple-400 font-mono">{trend.hashtag}</p>
        </div>
        <div className="text-right">
          <p className={`text-2xl font-bold ${trend.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {trend.change24h >= 0 ? '+' : ''}{trend.change24h.toFixed(1)}%
          </p>
          <p className="text-xs text-gray-400">24h change</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">Volume</p>
          <p className="text-sm font-semibold text-white">{trend.volume.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Sentiment</p>
          <p className={`text-sm font-semibold ${getSentimentColor(trend.peakSentiment)}`}>
            {(trend.peakSentiment * 100).toFixed(0)}%
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Engagement</p>
          <p className="text-sm font-semibold text-white">{trend.averageEngagement.toLocaleString()}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {trend.relatedConcepts.slice(0, 3).map((concept, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-gray-700 text-gray-300 text-xs rounded-full"
          >
            {concept}
          </span>
        ))}
      </div>
    </div>
  );
}
