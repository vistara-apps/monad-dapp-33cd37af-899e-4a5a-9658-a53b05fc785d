export type TrendStatus = 'emerging' | 'active' | 'declining';

export interface Trend {
  trendId: string;
  keyword: string;
  hashtag: string;
  startTime: Date;
  endTime?: Date;
  peakSentiment: number;
  averageEngagement: number;
  status: TrendStatus;
  relatedConcepts: string[];
  volume: number;
  change24h: number;
}

export interface Tweet {
  tweetId: string;
  trendId: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  text: string;
  timestamp: Date;
  sentimentScore: number;
  engagementScore: number;
  url: string;
  likes: number;
  retweets: number;
  replies: number;
}

export interface TrendSnapshot {
  snapshotId: string;
  trendId: string;
  timestamp: Date;
  currentSentiment: number;
  currentEngagement: number;
  topPosts: string[];
  topContributors: string[];
}

export interface UserPreferences {
  userId: string;
  alertKeywords: string[];
  alertSentimentThreshold: number;
  alertFrequency: 'daily' | 'hourly' | 'instant';
  notificationMethod: 'email' | 'push';
}
