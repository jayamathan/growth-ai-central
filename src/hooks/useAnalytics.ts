import { useState, useEffect } from 'react';
import { AnalyticsState, ChannelMetrics, ContentPerformance, AudienceInsight, CompetitorData, PredictiveInsight, AIRecommendation, AnalyticsOverview, CustomerJourney, ReportConfig } from '@/types/analytics';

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