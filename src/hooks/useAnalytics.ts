import { useState, useEffect } from 'react';
import { AnalyticsState, ChannelMetrics, ContentPerformance, AudienceInsight, CompetitorData, PredictiveInsight, AIRecommendation, AnalyticsOverview, CustomerJourney, ReportConfig, ABTestResult, ABTestChat, SmartRecommendation, AnomalyEvent, AnomalySettings, UnifiedMetrics, AttributionModel, ChannelContribution, CrossChannelJourney, ConversationalQuery } from '@/types/analytics';

const mockChannels: ChannelMetrics[] = [
  {
    channel: 'LinkedIn',
    impressions: 125000,
    engagement: 8500,
    clicks: 3200,
    conversions: 245,
    revenue: 12500,
    ctr: 2.56,
    cpc: 3.90,
    roas: 3.2,
    trend: 'up',
    trendPercentage: 12.5
  },
  {
    channel: 'Instagram',
    impressions: 98000,
    engagement: 7200,
    clicks: 2800,
    conversions: 180,
    revenue: 9800,
    ctr: 2.86,
    cpc: 3.50,
    roas: 2.8,
    trend: 'up',
    trendPercentage: 8.3
  },
  {
    channel: 'Twitter/X',
    impressions: 75000,
    engagement: 4200,
    clicks: 1900,
    conversions: 120,
    revenue: 6200,
    ctr: 2.53,
    cpc: 3.26,
    roas: 2.1,
    trend: 'stable',
    trendPercentage: 1.2
  },
  {
    channel: 'Email',
    impressions: 45000,
    engagement: 2800,
    clicks: 1200,
    conversions: 95,
    revenue: 5500,
    ctr: 2.67,
    cpc: 4.58,
    roas: 4.1,
    trend: 'up',
    trendPercentage: 15.8
  },
  {
    channel: 'Blog/SEO',
    impressions: 67000,
    engagement: 3400,
    clicks: 2100,
    conversions: 165,
    revenue: 8900,
    ctr: 3.13,
    cpc: 4.24,
    roas: 3.5,
    trend: 'up',
    trendPercentage: 22.1
  },
  {
    channel: 'SMS',
    impressions: 25000,
    engagement: 3200,
    clicks: 1800,
    conversions: 145,
    revenue: 7200,
    ctr: 7.20,
    cpc: 0.85,
    roas: 6.5,
    trend: 'up',
    trendPercentage: 28.4
  },
  {
    channel: 'Paid Search',
    impressions: 185000,
    engagement: 12000,
    clicks: 4800,
    conversions: 320,
    revenue: 18500,
    ctr: 2.59,
    cpc: 4.15,
    roas: 3.8,
    trend: 'up',
    trendPercentage: 18.2
  },
  {
    channel: 'Display Ads',
    impressions: 145000,
    engagement: 6200,
    clicks: 2400,
    conversions: 125,
    revenue: 8200,
    ctr: 1.66,
    cpc: 3.42,
    roas: 2.4,
    trend: 'down',
    trendPercentage: -5.8
  }
];

const mockContent: ContentPerformance[] = [
  {
    contentId: '1',
    title: 'AI Content Marketing Strategies for 2024',
    type: 'blog',
    platform: 'Website',
    publishedDate: '2024-01-15',
    views: 12500,
    engagement: 890,
    shares: 245,
    comments: 67,
    conversions: 45,
    revenue: 2200,
    seoScore: 92,
    socialScore: 85,
    overallScore: 89
  },
  {
    contentId: '2',
    title: 'Social Media ROI Calculator',
    type: 'social',
    platform: 'LinkedIn',
    publishedDate: '2024-01-12',
    views: 8900,
    engagement: 650,
    shares: 180,
    comments: 45,
    conversions: 32,
    revenue: 1800,
    seoScore: 78,
    socialScore: 91,
    overallScore: 84
  },
  {
    contentId: '3',
    title: 'Weekly Marketing Newsletter',
    type: 'email',
    platform: 'Email',
    publishedDate: '2024-01-10',
    views: 5600,
    engagement: 420,
    shares: 95,
    comments: 12,
    conversions: 28,
    revenue: 1400,
    seoScore: 65,
    socialScore: 72,
    overallScore: 68
  }
];

const mockAudience: AudienceInsight[] = [
  {
    segment: 'Marketing Professionals',
    size: 45000,
    engagement: 7.2,
    conversionRate: 3.8,
    ltv: 2400,
    demographics: {
      age: [
        { range: '25-34', percentage: 35 },
        { range: '35-44', percentage: 42 },
        { range: '45-54', percentage: 18 },
        { range: '55+', percentage: 5 }
      ],
      gender: [
        { type: 'Female', percentage: 52 },
        { type: 'Male', percentage: 46 },
        { type: 'Other', percentage: 2 }
      ],
      location: [
        { country: 'United States', percentage: 45 },
        { country: 'Canada', percentage: 15 },
        { country: 'United Kingdom', percentage: 12 },
        { country: 'Australia', percentage: 8 },
        { country: 'Germany', percentage: 6 }
      ],
      interests: [
        { interest: 'Digital Marketing', percentage: 85 },
        { interest: 'Content Creation', percentage: 78 },
        { interest: 'Social Media', percentage: 72 },
        { interest: 'SEO', percentage: 65 },
        { interest: 'Analytics', percentage: 58 }
      ]
    },
    behavior: {
      preferredChannels: ['LinkedIn', 'Email', 'Blog'],
      activeHours: [
        { hour: 9, activity: 85 },
        { hour: 11, activity: 92 },
        { hour: 14, activity: 78 },
        { hour: 16, activity: 88 }
      ],
      contentPreferences: ['How-to Guides', 'Case Studies', 'Industry News', 'Tools & Resources']
    }
  }
];

const mockCompetitors: CompetitorData[] = [
  {
    name: 'ContentKing',
    domain: 'contentking.com',
    marketShare: 15.2,
    estimatedTraffic: 125000,
    socialFollowers: 45000,
    contentVolume: 120,
    engagement: 6.8,
    keywordOverlap: 35,
    strengths: ['Strong SEO presence', 'High engagement rates', 'Consistent content'],
    weaknesses: ['Limited social reach', 'Slow content velocity'],
    opportunities: ['Video content', 'Podcast marketing', 'International expansion']
  },
  {
    name: 'MarketingMate',
    domain: 'marketingmate.io',
    marketShare: 12.8,
    estimatedTraffic: 98000,
    socialFollowers: 38000,
    contentVolume: 95,
    engagement: 5.9,
    keywordOverlap: 28,
    strengths: ['Strong email marketing', 'Good conversion rates'],
    weaknesses: ['Limited content diversity', 'Weak social presence'],
    opportunities: ['LinkedIn content', 'Webinar series', 'Partnership content']
  }
];

const mockPredictions: PredictiveInsight[] = [
  {
    type: 'forecast',
    title: 'Revenue Growth Prediction',
    description: 'Based on current trends, revenue is expected to grow by 25% next quarter',
    confidence: 87,
    impact: 'high',
    timeframe: 'Next Quarter',
    metrics: {
      current: 42500,
      predicted: 53125,
      change: 25
    },
    recommendations: [
      'Increase content production by 30%',
      'Focus on high-performing LinkedIn content',
      'Expand email marketing campaigns'
    ]
  },
  {
    type: 'anomaly',
    title: 'Instagram Engagement Drop',
    description: 'Instagram engagement has dropped 15% this week - investigate content quality',
    confidence: 92,
    impact: 'medium',
    timeframe: 'This Week',
    metrics: {
      current: 7200,
      predicted: 8470,
      change: -15
    },
    recommendations: [
      'Review recent Instagram posts',
      'Analyze competitor activity',
      'Test different content formats'
    ]
  }
];

const mockRecommendations: AIRecommendation[] = [
  {
    id: '1',
    type: 'content',
    priority: 'high',
    title: 'Create Video Content Series',
    description: 'Video content shows 40% higher engagement. Start a weekly video series.',
    expectedImpact: '+40% engagement, +25% conversions',
    effort: 'medium',
    roi: 3.2,
    actionItems: [
      'Plan 8-week video series',
      'Set up recording equipment',
      'Create video templates',
      'Schedule production calendar'
    ],
    implementationTime: '2-3 weeks'
  },
  {
    id: '2',
    type: 'timing',
    priority: 'medium',
    title: 'Optimize Posting Schedule',
    description: 'Your audience is most active at 11 AM and 4 PM. Adjust posting times.',
    expectedImpact: '+15% reach, +12% engagement',
    effort: 'low',
    roi: 2.8,
    actionItems: [
      'Update content calendar',
      'Reschedule existing posts',
      'Set up automated posting',
      'Monitor performance changes'
    ],
    implementationTime: '1 week'
  }
];

const mockOverview: AnalyticsOverview = {
  totalRevenue: 42500,
  totalImpressions: 410000,
  totalEngagement: 26100,
  totalConversions: 805,
  averageRoas: 3.1,
  topChannel: 'LinkedIn',
  topContent: 'AI Content Marketing Strategies for 2024',
  audienceGrowth: 12.5,
  competitorPosition: 3,
  aiScore: 87,
  trends: {
    revenue: 18.5,
    engagement: 8.3,
    conversions: 15.2,
    roas: 12.1
  }
};

// Mock A/B Test Data
const mockABTests: ABTestResult[] = [
  {
    testId: 'test-1',
    testName: 'Email Subject Line Test',
    status: 'completed',
    startDate: '2024-01-15',
    endDate: '2024-01-22',
    variants: [
      {
        id: 'variant-a',
        name: 'Control - Direct Approach',
        type: 'email',
        content: {
          subject: 'New Marketing Tool Available',
          body: 'Check out our latest marketing automation features.',
          cta: 'Learn More'
        },
        metrics: {
          impressions: 5000,
          opens: 1200,
          clicks: 180,
          conversions: 25,
          revenue: 2500,
          openRate: 24.0,
          clickRate: 15.0,
          conversionRate: 13.9
        }
      },
      {
        id: 'variant-b',
        name: 'Test - Urgency Focused',
        type: 'email',
        content: {
          subject: 'Limited Time: Transform Your Marketing Today',
          body: 'Don\'t miss out on our exclusive marketing automation features.',
          cta: 'Get Started Now'
        },
        metrics: {
          impressions: 5000,
          opens: 1416,
          clicks: 233,
          conversions: 38,
          revenue: 3800,
          openRate: 28.3,
          clickRate: 16.5,
          conversionRate: 16.3
        }
      }
    ],
    winnerVariant: 'variant-b',
    statisticalSignificance: 95.2,
    confidenceLevel: 95,
    sampleSize: 10000,
    duration: 7,
    aiInsights: {
      summary: 'Variant B performed 18% better in open rates due to urgency cues and personalization',
      keyFindings: [
        'Urgency in subject line increased open rates by 18%',
        'Action-oriented CTA improved click-through by 10%',
        'Personalized tone resonated better with audience'
      ],
      recommendations: [
        'Use urgency indicators in future campaigns',
        'Test more personalized subject lines',
        'Implement scarcity messaging for better conversion'
      ],
      reasonForWin: 'The urgency-focused approach triggered immediate action and created a sense of exclusivity'
    }
  }
];

// Mock Smart Recommendations
const mockSmartRecommendations: SmartRecommendation[] = [
  {
    id: 'smart-1',
    type: 'timing',
    priority: 'high',
    title: 'Optimize Email Send Time',
    description: 'Send emails at 11 AM on Tuesdays for 23% higher open rates',
    expectedImpact: '+23% open rate, +15% click rate',
    effort: 'low',
    roi: 4.2,
    actionItems: [
      'Update email automation schedule',
      'Test Tuesday 11 AM send time',
      'Monitor performance for 2 weeks'
    ],
    implementationTime: '30 minutes',
    impactScore: 85,
    category: 'timing',
    triggers: ['low_engagement', 'suboptimal_timing'],
    userData: {
      state: 'new'
    },
    aiReasoning: 'Analysis of 6-month email performance shows Tuesday 11 AM has highest engagement',
    successProbability: 87
  },
  {
    id: 'smart-2',
    type: 'content',
    priority: 'medium',
    title: 'Create Video Content',
    description: 'Add video content to LinkedIn posts for 40% higher engagement',
    expectedImpact: '+40% engagement, +25% shares',
    effort: 'medium',
    roi: 3.8,
    actionItems: [
      'Plan video content calendar',
      'Set up video recording setup',
      'Create video templates'
    ],
    implementationTime: '2 weeks',
    impactScore: 78,
    category: 'content',
    triggers: ['engagement_decline', 'competitor_advantage'],
    userData: {
      state: 'new'
    },
    aiReasoning: 'Video content shows 40% higher engagement rates across similar audiences',
    successProbability: 82
  }
];

// Mock Anomaly Data
const mockAnomalies: AnomalyEvent[] = [
  {
    id: 'anomaly-1',
    type: 'performance_drop',
    severity: 'high',
    channel: 'Instagram',
    metric: 'engagement_rate',
    currentValue: 5.2,
    expectedValue: 7.8,
    deviationPercentage: -33.3,
    detectedAt: '2024-01-20T14:30:00Z',
    status: 'active',
    aiInsights: {
      possibleCauses: [
        'Algorithm change affecting post visibility',
        'Seasonal content preferences shift',
        'Competitor increased posting frequency'
      ],
      quickFixes: [
        'Post during peak engagement hours (2-4 PM)',
        'Use trending hashtags in your niche',
        'Increase story posting frequency'
      ],
      longTermSolutions: [
        'Diversify content types (more video/reels)',
        'Build stronger community engagement',
        'Develop influencer partnerships'
      ]
    },
    alertSent: true
  }
];

// Mock Anomaly Settings
const mockAnomalySettings: AnomalySettings = {
  globalSensitivity: 'medium',
  thresholds: [
    {
      channel: 'LinkedIn',
      metric: 'engagement_rate',
      sensitivity: 'high',
      threshold: 15,
      alertEnabled: true,
      alertChannels: ['email', 'push']
    },
    {
      channel: 'Instagram',
      metric: 'engagement_rate',
      sensitivity: 'medium',
      threshold: 20,
      alertEnabled: true,
      alertChannels: ['email', 'slack']
    }
  ],
  alertPreferences: {
    email: true,
    sms: false,
    push: true,
    slack: true
  },
  quietHours: {
    enabled: true,
    start: '22:00',
    end: '08:00'
  }
};

// Mock Omnichannel Intelligence Data
const mockUnifiedMetrics: UnifiedMetrics = {
  totalChannels: 8,
  crossChannelConversions: 1270,
  attributionScore: 87.5,
  journeyComplexity: 3.2,
  touchpointEfficiency: 73.8,
  unifiedROI: 4.2,
  channelSynergy: 82.1
};

const mockAttributionModels: AttributionModel[] = [
  {
    type: 'first-click',
    weights: { 'LinkedIn': 35, 'Email': 25, 'Blog/SEO': 20, 'Instagram': 15, 'SMS': 5 },
    confidence: 78.5,
    description: 'Attributes 100% credit to the first touchpoint in the customer journey'
  },
  {
    type: 'last-click',
    weights: { 'Email': 40, 'LinkedIn': 30, 'SMS': 20, 'Blog/SEO': 10 },
    confidence: 82.3,
    description: 'Attributes 100% credit to the last touchpoint before conversion'
  },
  {
    type: 'ai-weighted',
    weights: { 'LinkedIn': 28, 'Email': 24, 'Blog/SEO': 22, 'SMS': 15, 'Instagram': 11 },
    confidence: 91.2,
    description: 'AI-driven attribution based on engagement patterns and conversion influence'
  },
  {
    type: 'time-decay',
    weights: { 'Email': 35, 'LinkedIn': 25, 'SMS': 20, 'Blog/SEO': 15, 'Instagram': 5 },
    confidence: 85.7,
    description: 'More recent touchpoints receive higher attribution weights'
  }
];

const mockChannelContributions: ChannelContribution[] = [
  {
    channel: 'LinkedIn',
    contributionPercentage: 28.5,
    contributionValue: 12125,
    efficiency: 87.2,
    recommendedInvestment: 15000,
    underutilized: false
  },
  {
    channel: 'Email',
    contributionPercentage: 24.1,
    contributionValue: 10245,
    efficiency: 92.8,
    recommendedInvestment: 12000,
    underutilized: false
  },
  {
    channel: 'Blog/SEO',
    contributionPercentage: 21.8,
    contributionValue: 9265,
    efficiency: 78.4,
    recommendedInvestment: 11000,
    underutilized: true
  },
  {
    channel: 'SMS',
    contributionPercentage: 15.2,
    contributionValue: 6460,
    efficiency: 94.1,
    recommendedInvestment: 8000,
    underutilized: true
  },
  {
    channel: 'Instagram',
    contributionPercentage: 10.4,
    contributionValue: 4420,
    efficiency: 68.3,
    recommendedInvestment: 6000,
    underutilized: false
  }
];

const mockCrossChannelJourneys: CrossChannelJourney[] = [
  {
    journeyId: 'journey-1',
    customerId: 'customer-001',
    touchpoints: [
      { channel: 'LinkedIn', content: 'AI Marketing Post', timestamp: '2024-01-15T09:00:00Z', action: 'view', value: 0 },
      { channel: 'Blog/SEO', content: 'AI Strategies Article', timestamp: '2024-01-16T14:30:00Z', action: 'read', value: 0 },
      { channel: 'Email', content: 'Follow-up Newsletter', timestamp: '2024-01-18T11:00:00Z', action: 'click', value: 0 },
      { channel: 'SMS', content: 'Limited Offer', timestamp: '2024-01-20T16:45:00Z', action: 'convert', value: 450 }
    ],
    totalValue: 450,
    duration: 5,
    conversionPath: ['LinkedIn', 'Blog/SEO', 'Email', 'SMS'],
    attribution: [
      { channel: 'LinkedIn', contribution: 25 },
      { channel: 'Blog/SEO', contribution: 20 },
      { channel: 'Email', contribution: 30 },
      { channel: 'SMS', contribution: 25 }
    ],
    attributionWeights: { 'LinkedIn': 0.25, 'Blog/SEO': 0.20, 'Email': 0.30, 'SMS': 0.25 },
    totalTouchpoints: 4,
    conversionProbability: 87.5,
    journeyDuration: 5
  }
];

export const useAnalytics = () => {
  const [state, setState] = useState<AnalyticsState>({
    overview: mockOverview,
    channels: [],
    content: [],
    audience: [],
    competitors: [],
    predictions: [],
    recommendations: [],
    journeys: [],
    reports: [],
    abTests: [],
    abTestChats: [],
    smartRecommendations: [],
    anomalies: [],
    anomalySettings: mockAnomalySettings,
    // Omnichannel Intelligence
    unifiedMetrics: mockUnifiedMetrics,
    attributionModels: mockAttributionModels,
    activeAttributionModel: 'ai-weighted',
    channelContributions: mockChannelContributions,
    crossChannelJourneys: mockCrossChannelJourneys,
    conversationalQueries: [],
    isLoading: true,
    error: null
  });

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      setState(prev => ({ ...prev, isLoading: true }));
      
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setState(prev => ({
          ...prev,
          channels: mockChannels,
          content: mockContent,
          audience: mockAudience,
          competitors: mockCompetitors,
          predictions: mockPredictions,
          recommendations: mockRecommendations,
          abTests: mockABTests,
          abTestChats: [],
          smartRecommendations: mockSmartRecommendations,
          anomalies: mockAnomalies,
          isLoading: false
        }));
      } catch (error) {
        setState(prev => ({
          ...prev,
          error: 'Failed to fetch analytics data',
          isLoading: false
        }));
      }
    };

    fetchData();
  }, []);

  const refreshData = () => {
    setState(prev => ({ ...prev, isLoading: true }));
    // Simulate refresh
    setTimeout(() => {
      setState(prev => ({ ...prev, isLoading: false }));
    }, 500);
  };

  const updateDateRange = (start: string, end: string) => {
    // Simulate date range update
    setState(prev => ({ ...prev, isLoading: true }));
    setTimeout(() => {
      setState(prev => ({ ...prev, isLoading: false }));
    }, 500);
  };

  const exportReport = (format: 'pdf' | 'excel' | 'csv') => {
    // Simulate export
    console.log(`Exporting report as ${format}`);
  };

  return {
    ...state,
    refreshData,
    updateDateRange,
    exportReport
  };
};