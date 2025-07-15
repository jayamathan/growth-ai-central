export interface ChannelMetrics {
  channel: string;
  impressions: number;
  engagement: number;
  clicks: number;
  conversions: number;
  revenue: number;
  ctr: number;
  cpc: number;
  roas: number;
  trend: 'up' | 'down' | 'stable';
  trendPercentage: number;
}

export interface ContentPerformance {
  contentId: string;
  title: string;
  type: 'blog' | 'social' | 'email' | 'video';
  platform: string;
  publishedDate: string;
  views: number;
  engagement: number;
  shares: number;
  comments: number;
  conversions: number;
  revenue: number;
  seoScore: number;
  socialScore: number;
  overallScore: number;
}

export interface AudienceInsight {
  segment: string;
  size: number;
  engagement: number;
  conversionRate: number;
  ltv: number;
  demographics: {
    age: { range: string; percentage: number }[];
    gender: { type: string; percentage: number }[];
    location: { country: string; percentage: number }[];
    interests: { interest: string; percentage: number }[];
  };
  behavior: {
    preferredChannels: string[];
    activeHours: { hour: number; activity: number }[];
    contentPreferences: string[];
  };
}

export interface CompetitorData {
  name: string;
  domain: string;
  marketShare: number;
  estimatedTraffic: number;
  socialFollowers: number;
  contentVolume: number;
  engagement: number;
  keywordOverlap: number;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
}

export interface PredictiveInsight {
  type: 'forecast' | 'anomaly' | 'opportunity' | 'risk';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  timeframe: string;
  metrics: {
    current: number;
    predicted: number;
    change: number;
  };
  recommendations: string[];
}

export interface AIRecommendation {
  id: string;
  type: 'content' | 'channel' | 'audience' | 'timing' | 'budget';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  expectedImpact: string;
  effort: 'low' | 'medium' | 'high';
  roi: number;
  actionItems: string[];
  implementationTime: string;
}

export interface AnalyticsOverview {
  totalRevenue: number;
  totalImpressions: number;
  totalEngagement: number;
  totalConversions: number;
  averageRoas: number;
  topChannel: string;
  topContent: string;
  audienceGrowth: number;
  competitorPosition: number;
  aiScore: number;
  trends: {
    revenue: number;
    engagement: number;
    conversions: number;
    roas: number;
  };
}

export interface CustomerJourney {
  journeyId: string;
  customerId: string;
  touchpoints: {
    channel: string;
    content: string;
    timestamp: string;
    action: string;
    value: number;
  }[];
  totalValue: number;
  duration: number;
  conversionPath: string[];
  attribution: {
    channel: string;
    contribution: number;
  }[];
}

export interface ReportConfig {
  id: string;
  name: string;
  type: 'overview' | 'channel' | 'content' | 'competitor' | 'custom';
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  recipients: string[];
  metrics: string[];
  filters: {
    channels?: string[];
    dateRange?: { start: string; end: string };
    contentTypes?: string[];
  };
  format: 'pdf' | 'excel' | 'dashboard';
  lastGenerated?: string;
  nextScheduled?: string;
}

export interface AnalyticsState {
  overview: AnalyticsOverview;
  channels: ChannelMetrics[];
  content: ContentPerformance[];
  audience: AudienceInsight[];
  competitors: CompetitorData[];
  predictions: PredictiveInsight[];
  recommendations: AIRecommendation[];
  journeys: CustomerJourney[];
  reports: ReportConfig[];
  isLoading: boolean;
  error: string | null;
}