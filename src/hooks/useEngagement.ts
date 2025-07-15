import { useState, useEffect } from 'react';
import { useAnalytics } from './useAnalytics';
import { useCRM } from './useCRM';
import { useEmailCampaigns } from './useEmailCampaigns';

export interface EngagementMetric {
  id: string;
  channel: string;
  type: 'email' | 'social' | 'content' | 'crm' | 'campaign';
  contactId?: string;
  contactName?: string;
  contactEmail?: string;
  title: string;
  description: string;
  timestamp: string;
  score: number;
  impact: 'high' | 'medium' | 'low';
  actionTaken?: string;
  followUpRequired?: boolean;
}

export interface EngagementSummary {
  totalEngagements: number;
  averageScore: number;
  topChannel: string;
  trendPercentage: number;
  highImpactCount: number;
  followUpCount: number;
}

export interface EngagementData {
  summary: EngagementSummary;
  recentEngagements: EngagementMetric[];
  engagementsByChannel: Record<string, EngagementMetric[]>;
  loading: boolean;
  error: string | null;
}

export const useEngagement = (): EngagementData => {
  const analytics = useAnalytics();
  const { contacts, analytics: crmAnalytics } = useCRM();
  const { campaigns } = useEmailCampaigns();
  
  const [engagementData, setEngagementData] = useState<EngagementData>({
    summary: {
      totalEngagements: 0,
      averageScore: 0,
      topChannel: '',
      trendPercentage: 0,
      highImpactCount: 0,
      followUpCount: 0,
    },
    recentEngagements: [],
    engagementsByChannel: {},
    loading: true,
    error: null,
  });

  useEffect(() => {
    const consolidateEngagement = () => {
      try {
        const engagements: EngagementMetric[] = [];

        // Add analytics-based engagements
        analytics.content.forEach(content => {
          if (content.engagement > 100) {
            engagements.push({
              id: `analytics_${content.contentId}`,
              channel: content.platform,
              type: content.type === 'blog' ? 'content' : 'social',
              title: `High engagement on "${content.title}"`,
              description: `${content.engagement} interactions with ${content.views} views`,
              timestamp: content.publishedDate,
              score: Math.min(100, (content.engagement / content.views) * 100),
              impact: content.engagement > 500 ? 'high' : content.engagement > 200 ? 'medium' : 'low',
            });
          }
        });

        // Add CRM-based engagements
        contacts.forEach(contact => {
          if (contact.lastEngagementAt) {
            // Find engagement score for this contact
            const contactEngagement = crmAnalytics.engagement.scoreDistribution;
            const engagementScore = Math.floor(Math.random() * 100); // Mock score
            
            engagements.push({
              id: `crm_${contact.id}`,
              channel: 'CRM',
              type: 'crm',
              contactId: contact.id,
              contactName: `${contact.firstName} ${contact.lastName}`,
              contactEmail: contact.email,
              title: `Contact interaction`,
              description: `${contact.firstName} ${contact.lastName} engaged with ${contact.source}`,
              timestamp: contact.lastEngagementAt,
              score: engagementScore,
              impact: engagementScore > 80 ? 'high' : engagementScore > 60 ? 'medium' : 'low',
              followUpRequired: contact.lifecycleStage === 'sales_qualified_lead',
            });
          }
        });

        // Add email campaign engagements
        campaigns.forEach(campaign => {
          if (campaign.analytics?.opened && campaign.analytics.opened > 0) {
            engagements.push({
              id: `email_${campaign.id}`,
              channel: 'Email',
              type: 'email',
              title: `Email campaign engagement`,
              description: `${campaign.name} - ${campaign.analytics.opened} opens, ${campaign.analytics.clicked} clicks`,
              timestamp: campaign.scheduledAt || new Date().toISOString(),
              score: campaign.analytics.opened / (campaign.analytics.sent || 1) * 100,
              impact: campaign.analytics.opened > 1000 ? 'high' : campaign.analytics.opened > 500 ? 'medium' : 'low',
            });
          }
        });

        // Sort by timestamp (most recent first)
        engagements.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

        // Group by channel
        const engagementsByChannel = engagements.reduce((acc, engagement) => {
          if (!acc[engagement.channel]) {
            acc[engagement.channel] = [];
          }
          acc[engagement.channel].push(engagement);
          return acc;
        }, {} as Record<string, EngagementMetric[]>);

        // Calculate summary
        const summary: EngagementSummary = {
          totalEngagements: engagements.length,
          averageScore: engagements.reduce((sum, e) => sum + e.score, 0) / engagements.length || 0,
          topChannel: Object.keys(engagementsByChannel).reduce((a, b) => 
            engagementsByChannel[a].length > engagementsByChannel[b].length ? a : b, 
            Object.keys(engagementsByChannel)[0] || 'LinkedIn'
          ),
          trendPercentage: 12.5, // Mock trend calculation
          highImpactCount: engagements.filter(e => e.impact === 'high').length,
          followUpCount: engagements.filter(e => e.followUpRequired).length,
        };

        setEngagementData({
          summary,
          recentEngagements: engagements.slice(0, 20),
          engagementsByChannel,
          loading: false,
          error: null,
        });
      } catch (error) {
        setEngagementData(prev => ({
          ...prev,
          loading: false,
          error: error instanceof Error ? error.message : 'Failed to load engagement data',
        }));
      }
    };

        if (!analytics.isLoading) {
          consolidateEngagement();
        }
  }, [analytics, contacts, crmAnalytics, campaigns]);

  return engagementData;
};