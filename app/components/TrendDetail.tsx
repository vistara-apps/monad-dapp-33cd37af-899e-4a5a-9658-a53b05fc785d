'use client';

import { Trend, Tweet } from '../types';
import { XMarkIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import TweetCard from './TweetCard';
import SentimentChart from './SentimentChart';

interface TrendDetailProps {
  trend: Trend;
  tweets: Tweet[];
  onClose: () => void;
}

export default function TrendDetail({ trend, tweets, onClose }: TrendDetailProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 rounded-lg border border-gray-800">
            {/* Header */}
            <div className="border-b border-gray-800 p-6">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={onClose}
                  className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                >
                  <ArrowLeftIcon className="h-5 w-5" />
                  <span>Back to Trends</span>
                </button>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{trend.keyword}</h2>
                  <p className="text-lg text-purple-400 font-mono mb-4">{trend.hashtag}</p>
                  <div className="flex flex-wrap gap-2">
                    {trend.relatedConcepts.map((concept, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full border border-gray-700"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-4xl font-bold ${trend.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {trend.change24h >= 0 ? '+' : ''}{trend.change24h.toFixed(1)}%
                  </p>
                  <p className="text-sm text-gray-400">24h change</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 p-6 border-b border-gray-800">
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400 mb-1">Volume</p>
                <p className="text-2xl font-bold text-white">{trend.volume.toLocaleString()}</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400 mb-1">Sentiment</p>
                <p className={`text-2xl font-bold ${trend.peakSentiment >= 0.7 ? 'text-green-400' : trend.peakSentiment >= 0.5 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {(trend.peakSentiment * 100).toFixed(0)}%
                </p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400 mb-1">Engagement</p>
                <p className="text-2xl font-bold text-white">{trend.averageEngagement.toLocaleString()}</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400 mb-1">Status</p>
                <p className="text-2xl font-bold text-purple-400 capitalize">{trend.status}</p>
              </div>
            </div>

            {/* Chart */}
            <div className="p-6 border-b border-gray-800">
              <SentimentChart />
            </div>

            {/* Tweets */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-4">Top Discussions</h3>
              <div className="space-y-4">
                {tweets.map((tweet) => (
                  <TweetCard key={tweet.tweetId} tweet={tweet} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
