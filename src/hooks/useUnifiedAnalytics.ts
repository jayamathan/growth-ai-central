import { useState, useEffect } from 'react';
import { useAnalytics } from './useAnalytics';
import { useCRM } from './useCRM';
import { useEmailCampaigns } from './useEmailCampaigns';
import { useSEOData } from './useSEOData';

export interface UnifiedMetrics {
  totalRevenue: number;
  totalConversions: number;
  totalEngagement: number;
  totalImpressions: number;
  topPerformingChannel: string;
  engagementRate: number;
  conversionRate: number;
  revenueGrowth: number;
  emailOpenRate: number;
  seoScore: number;
  leadScore: number;
  socialReach: number;
}

export interface UnifiedContent {
  id: string;
  title: string;
  type: 'blog' | 'email' | 'social' | 'video' | 'campaign';
  platform: string;
  status: 'published' | 'scheduled' | 'draft';
  publishedDate?: string;
  scheduledDate?: string;
  performance: {
    views: number;
    engagement: number;
    conversions: number;
    revenue: number;
  };
}

export interface UnifiedActivity {
  id: string;
  type: 'content_published' | 'campaign_launched' | 'lead_generated' | 'engagement_spike' | 'seo_improvement';
  title: string;
  description: string;
  timestamp: string;
  impact: 'high' | 'medium' | 'low';
  channel: string;
}

export interface UnifiedDashboardData {
  metrics: UnifiedMetrics;
  recentContent: UnifiedContent[];
  recentActivity: UnifiedActivity[];
  loading: boolean;
  error: string | null;
}

export const useUnifiedAnalytics = (): UnifiedDashboardData => {
  const analytics = useAnalytics();
  const { contacts } = useCRM();
  const { campaigns: emailCampaigns } = useEmailCampaigns();
  const seoData = useSEOData();
  
  const [unifiedData, setUnifiedData] = useState<UnifiedDashboardData>({
    metrics: {
      totalRevenue: 0,
      totalConversions: 0,
      totalEngagement: 0,
      totalImpressions: 0,
      topPerformingChannel: '',
      engagementRate: 0,
      conversionRate: 0,
      revenueGrowth: 0,
      emailOpenRate: 0,
      seoScore: 0,
      leadScore: 0,
      socialReach: 0,
    },
    recentContent: [],
    recentActivity: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const consolidateData = () => {
      try {
        // Aggregate metrics from all sources
        const metrics: UnifiedMetrics = {
          totalRevenue: analytics.overview.totalRevenue || 0,
          totalConversions: analytics.overview.totalConversions || 0,
          totalEngagement: analytics.overview.totalEngagement || 0,
          totalImpressions: analytics.overview.totalImpressions || 0,
          topPerformingChannel: analytics.overview.topChannel || 'LinkedIn',
          engagementRate: analytics.overview.totalEngagement / analytics.overview.totalImpressions * 100 || 0,
          conversionRate: analytics.overview.totalConversions / analytics.overview.totalImpressions * 100 || 0,
          revenueGrowth: analytics.overview.trends?.revenue || 0,
          emailOpenRate: emailCampaigns.length > 0 ? 68.4 : 0, // Mock data
          seoScore: seoData.auditResult.overallScore || 85,
          leadScore: contacts.length > 0 ? 78 : 0, // Mock calculation
          socialReach: analytics.channels.reduce((acc, channel) => acc + channel.impressions, 0) || 0,
        };

        // Consolidate recent content from all sources
        const recentContent: UnifiedContent[] = [
          ...analytics.content.map(item => ({
            id: item.contentId,
            title: item.title,
            type: item.type as 'blog' | 'email' | 'social' | 'video' | 'campaign',
            platform: item.platform,
            status: 'published' as const,
            publishedDate: item.publishedDate,
            performance: {
              views: item.views,
              engagement: item.engagement,
              conversions: item.conversions,
              revenue: item.revenue,
            },
          })),
          ...emailCampaigns.slice(0, 3).map(campaign => ({
            id: campaign.id,
            title: campaign.name,
            type: 'email' as const,
            platform: 'Email',
            status: campaign.status === 'sent' ? 'published' as const : 
                    campaign.status === 'scheduled' ? 'scheduled' as const : 'draft' as const,
            publishedDate: campaign.status === 'sent' ? campaign.scheduledAt : undefined,
            scheduledDate: campaign.status === 'scheduled' ? campaign.scheduledAt : undefined,
            performance: {
              views: campaign.analytics?.sent || 0,
              engagement: campaign.analytics?.opened || 0,
              conversions: campaign.analytics?.clicked || 0,
              revenue: campaign.analytics?.clicked * 25 || 0, // Mock revenue calculation
            },
          })),
        ].sort((a, b) => {
          const aDate = new Date(a.publishedDate || (a as any).scheduledDate || '');
          const bDate = new Date(b.publishedDate || (b as any).scheduledDate || '');
          return bDate.getTime() - aDate.getTime();
        }).slice(0, 6);

        // Generate unified activity feed
        const recentActivity: UnifiedActivity[] = [
          {
            id: 'activity_1',
            type: 'content_published',
            title: 'Blog post published',
            description: 'AI Marketing Strategies for 2024 went live',
            timestamp: '2 hours ago',
            impact: 'high',
            channel: 'Blog',
          },
          {
            id: 'activity_2',
            type: 'campaign_launched',
            title: 'Email campaign launched',
            description: 'Monthly newsletter sent to 5,000 subscribers',
            timestamp: '4 hours ago',
            impact: 'medium',
            channel: 'Email',
          },
          {
            id: 'activity_3',
            type: 'lead_generated',
            title: 'New qualified lead',
            description: 'Marketing Director from TechCorp signed up',
            timestamp: '6 hours ago',
            impact: 'high',
            channel: 'LinkedIn',
          },
          {
            id: 'activity_4',
            type: 'seo_improvement',
            title: 'SEO score improved',
            description: 'Overall SEO score increased to 85/100',
            timestamp: '1 day ago',
            impact: 'medium',
            channel: 'SEO',
          },
          {
            id: 'activity_5',
            type: 'engagement_spike',
            title: 'Engagement surge detected',
            description: 'LinkedIn post got 340% more engagement than average',
            timestamp: '1 day ago',
            impact: 'high',
            channel: 'LinkedIn',
          },
        ];

        setUnifiedData({
          metrics,
          recentContent,
          recentActivity,
          loading: false,
          error: null,
        });
      } catch (error) {
        setUnifiedData(prev => ({
          ...prev,
          loading: false,
          error: error instanceof Error ? error.message : 'Failed to load dashboard data',
        }));
      }
    };

    // Only consolidate when underlying data is ready
    if (!analytics.isLoading) {
      consolidateData();
    }
  }, [analytics, contacts, emailCampaigns, seoData]);

  return unifiedData;
};