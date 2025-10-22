'use client';

import { useState } from 'react';
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function WatchlistManager() {
  const [keywords, setKeywords] = useState<string[]>(['DeFi', 'NFT', 'Layer2']);
  const [newKeyword, setNewKeyword] = useState('');

  const addKeyword = () => {
    if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
      setKeywords([...keywords, newKeyword.trim()]);
      setNewKeyword('');
    }
  };

  const removeKeyword = (keyword: string) => {
    setKeywords(keywords.filter(k => k !== keyword));
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-lg font-bold text-white mb-4">My Watchlist</h3>
      
      <div className="flex space-x-2 mb-4">
        <input
          type="text"
          value={newKeyword}
          onChange={(e) => setNewKeyword(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addKeyword()}
          placeholder="Add keyword or hashtag..."
          className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-purple-500 focus:outline-none"
        />
        <button
          onClick={addKeyword}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Add</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword) => (
          <div
            key={keyword}
            className="flex items-center space-x-2 bg-gray-700 text-white px-3 py-2 rounded-lg"
          >
            <span>{keyword}</span>
            <button
              onClick={() => removeKeyword(keyword)}
              className="text-gray-400 hover:text-red-400 transition-colors"
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {keywords.length === 0 && (
        <p className="text-gray-500 text-sm text-center py-4">
          No keywords in watchlist. Add some to get started!
        </p>
      )}
    </div>
  );
}
