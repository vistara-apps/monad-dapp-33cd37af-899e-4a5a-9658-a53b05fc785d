'use client';

import { Tweet } from '../types';
import { HeartIcon, ArrowPathRoundedSquareIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline';

interface TweetCardProps {
  tweet: Tweet;
}

export default function TweetCard({ tweet }: TweetCardProps) {
  const getSentimentColor = (sentiment: number) => {
    if (sentiment >= 0.7) return 'border-green-500';
    if (sentiment >= 0.5) return 'border-yellow-500';
    return 'border-red-500';
  };

  return (
    <div className={`bg-gray-800 rounded-lg p-4 border-l-4 ${getSentimentColor(tweet.sentimentScore)}`}>
      <div className="flex items-start space-x-3 mb-3">
        <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
          {tweet.authorName.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <p className="font-semibold text-white">{tweet.authorName}</p>
            <p className="text-sm text-gray-400">{tweet.authorHandle}</p>
          </div>
          <p className="text-xs text-gray-500">
            {new Date(tweet.timestamp).toLocaleString()}
          </p>
        </div>
      </div>

      <p className="text-gray-200 mb-4 leading-relaxed">{tweet.text}</p>

      <div className="flex items-center justify-between pt-3 border-t border-gray-700">
        <div className="flex items-center space-x-6 text-gray-400">
          <div className="flex items-center space-x-2 hover:text-red-400 transition-colors cursor-pointer">
            <HeartIcon className="h-5 w-5" />
            <span className="text-sm">{tweet.likes}</span>
          </div>
          <div className="flex items-center space-x-2 hover:text-green-400 transition-colors cursor-pointer">
            <ArrowPathRoundedSquareIcon className="h-5 w-5" />
            <span className="text-sm">{tweet.retweets}</span>
          </div>
          <div className="flex items-center space-x-2 hover:text-blue-400 transition-colors cursor-pointer">
            <ChatBubbleLeftIcon className="h-5 w-5" />
            <span className="text-sm">{tweet.replies}</span>
          </div>
        </div>
        <div className="text-xs text-gray-500">
          Sentiment: <span className={tweet.sentimentScore >= 0.7 ? 'text-green-400' : tweet.sentimentScore >= 0.5 ? 'text-yellow-400' : 'text-red-400'}>
            {(tweet.sentimentScore * 100).toFixed(0)}%
          </span>
        </div>
      </div>
    </div>
  );
}
