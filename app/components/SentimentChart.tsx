'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { sentimentHistory } from '../data/mockData';

export default function SentimentChart() {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-lg font-bold text-white mb-4">Sentiment & Engagement Timeline</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={sentimentHistory}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="time" stroke="#9CA3AF" />
          <YAxis yAxisId="left" stroke="#9CA3AF" />
          <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1F2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#F3F4F6',
            }}
          />
          <Legend />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="sentiment"
            stroke="#A855F7"
            strokeWidth={2}
            dot={{ fill: '#A855F7' }}
            name="Sentiment Score"
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="engagement"
            stroke="#10B981"
            strokeWidth={2}
            dot={{ fill: '#10B981' }}
            name="Engagement"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
