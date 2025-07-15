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

// A/B Test Interfaces
export interface ABTestVariant {
  id: string;
  name: string;
  type: 'email' | 'social' | 'landing_page' | 'ad';
  content: {
    subject?: string;
    headline?: string;
    body?: string;
    cta?: string;
    image?: string;
  };
  metrics: {
    impressions: number;
    opens: number;
    clicks: number;
    conversions: number;
    revenue: number;
    openRate: number;
    clickRate: number;
    conversionRate: number;
  };
}

export interface ABTestResult {
  testId: string;
  testName: string;
  status: 'running' | 'completed' | 'paused';
  startDate: string;
  endDate?: string;
  variants: ABTestVariant[];
  winnerVariant?: string;
  statisticalSignificance: number;
  confidenceLevel: number;
  sampleSize: number;
  duration: number;
  aiInsights: {
    summary: string;
    keyFindings: string[];
    recommendations: string[];
    reasonForWin: string;
  };
}

export interface ABTestChat {
  id: string;
  testId: string;
  messages: {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
  }[];
  isTyping: boolean;
}

// Smart Recommendations Interfaces
export interface SmartRecommendation extends AIRecommendation {
  impactScore: number;
  category: 'timing' | 'content' | 'audience' | 'channel' | 'budget';
  triggers: string[];
  userData?: {
    state: 'new' | 'accepted' | 'snoozed' | 'rejected';
    actionDate?: string;
    feedback?: string;
  };
  aiReasoning: string;
  successProbability: number;
}

export interface OptimalTiming {
  channel: string;
  bestDays: string[];
  bestHours: number[];
  timezone: string;
  audience: string;
  expectedImprovement: number;
}

// Anomaly Detection Interfaces
export interface AnomalyEvent {
  id: string;
  type: 'performance_drop' | 'engagement_spike' | 'conversion_anomaly' | 'budget_overspend';
  severity: 'low' | 'medium' | 'high' | 'critical';
  channel: string;
  metric: string;
  currentValue: number;
  expectedValue: number;
  deviationPercentage: number;
  detectedAt: string;
  status: 'active' | 'acknowledged' | 'resolved';
  aiInsights: {
    possibleCauses: string[];
    quickFixes: string[];
    longTermSolutions: string[];
  };
  alertSent: boolean;
}

export interface AnomalyThreshold {
  channel: string;
  metric: string;
  sensitivity: 'low' | 'medium' | 'high';
  threshold: number;
  alertEnabled: boolean;
  alertChannels: ('email' | 'sms' | 'push' | 'slack')[];
}

export interface AnomalySettings {
  globalSensitivity: 'low' | 'medium' | 'high';
  thresholds: AnomalyThreshold[];
  alertPreferences: {
    email: boolean;
    sms: boolean;
    push: boolean;
    slack: boolean;
  };
  quietHours: {
    enabled: boolean;
    start: string;
    end: string;
  };
}

// Omnichannel Intelligence Interfaces
export interface UnifiedMetrics {
  totalChannels: number;
  crossChannelConversions: number;
  attributionScore: number;
  journeyComplexity: number;
  touchpointEfficiency: number;
  unifiedROI: number;
  channelSynergy: number;
}

export interface AttributionModel {
  type: 'first-click' | 'last-click' | 'ai-weighted' | 'time-decay';
  weights: { [channel: string]: number };
  confidence: number;
  description: string;
}

export interface TouchpointInteraction {
  id: string;
  channel: string;
  timestamp: string;
  action: string;
  value: number;
  attribution: number;
  position: number;
}

export interface ChannelContribution {
  channel: string;
  contributionPercentage: number;
  contributionValue: number;
  efficiency: number;
  recommendedInvestment: number;
  underutilized: boolean;
}

export interface ConversationalQuery {
  id: string;
  query: string;
  interpretation: string;
  responseType: 'chart' | 'table' | 'insight' | 'mixed';
  context: string[];
  timestamp: string;
  response?: string;
  followUp?: string[];
}

export interface CrossChannelJourney extends CustomerJourney {
  attributionWeights: { [channel: string]: number };
  totalTouchpoints: number;
  conversionProbability: number;
  journeyDuration: number;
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
  // New AI Optimization features
  abTests: ABTestResult[];
  abTestChats: ABTestChat[];
  smartRecommendations: SmartRecommendation[];
  anomalies: AnomalyEvent[];
  anomalySettings: AnomalySettings;
  // Omnichannel Intelligence features
  unifiedMetrics: UnifiedMetrics;
  attributionModels: AttributionModel[];
  activeAttributionModel: string;
  channelContributions: ChannelContribution[];
  crossChannelJourneys: CrossChannelJourney[];
  conversationalQueries: ConversationalQuery[];
  isLoading: boolean;
  error: string | null;
}