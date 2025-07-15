export interface CRMContact {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  industry?: string;
  website?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  lifecycleStage: 'subscriber' | 'lead' | 'marketing_qualified_lead' | 'sales_qualified_lead' | 'opportunity' | 'customer' | 'evangelist';
  tags: string[];
  segments: string[];
  customFields: Record<string, any>;
  source: string;
  createdAt: string;
  updatedAt: string;
  lastContactedAt?: string;
  lastEngagementAt?: string;
  assignedTo?: string;
  notes: CRMNote[];
  socialProfiles: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
}

export interface CRMNote {
  id: string;
  content: string;
  type: 'call' | 'email' | 'meeting' | 'note';
  createdAt: string;
  createdBy: string;
}

export interface CRMIntegration {
  id: string;
  platform: 'hubspot' | 'mailchimp' | 'zoho' | 'salesforce' | 'pipedrive' | 'native';
  name: string;
  apiKey?: string;
  apiSecret?: string;
  accessToken?: string;
  refreshToken?: string;
  domain?: string;
  isConnected: boolean;
  lastSyncAt?: string;
  syncSettings: {
    autoSync: boolean;
    syncInterval: number; // hours
    syncContacts: boolean;
    syncDeals: boolean;
    syncCompanies: boolean;
    bidirectionalSync: boolean;
  };
  fieldMappings: Record<string, string>;
  webhookUrl?: string;
}

export interface EngagementScore {
  contactId: string;
  score: number; // 0-100
  tier: 'hot' | 'warm' | 'cold' | 'dormant';
  components: {
    email: {
      opensLast30Days: number;
      clicksLast30Days: number;
      repliesLast30Days: number;
      weight: number;
      score: number;
    };
    social: {
      postsViewed: number;
      sharesLast30Days: number;
      commentsLast30Days: number;
      weight: number;
      score: number;
    };
    website: {
      pagesViewed: number;
      timeSpent: number;
      downloadsLast30Days: number;
      weight: number;
      score: number;
    };
    campaign: {
      campaignsReceived: number;
      campaignsEngaged: number;
      conversionRate: number;
      weight: number;
      score: number;
    };
  };
  factors: {
    recency: number; // days since last engagement
    frequency: number; // interactions per week
    monetary: number; // value of interactions
    engagement: number; // depth of engagement
  };
  history: EngagementScoreHistory[];
  updatedAt: string;
}

export interface EngagementScoreHistory {
  date: string;
  score: number;
  tier: string;
  reason: string;
}

export interface CRMEngagementEvent {
  id: string;
  contactId: string;
  type: 'email_open' | 'email_click' | 'social_view' | 'website_visit' | 'download' | 'form_submit' | 'campaign_engage';
  source: string;
  campaignId?: string;
  url?: string;
  metadata: Record<string, any>;
  timestamp: string;
  value?: number; // engagement value
}

export interface LeadAlert {
  id: string;
  contactId: string;
  type: 'score_threshold' | 'high_engagement' | 'new_opportunity' | 're_engagement' | 'lifecycle_change';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  triggers: {
    scoreThreshold?: number;
    engagementEvents?: string[];
    timeWindow?: number; // hours
  };
  actions: {
    notify: boolean;
    assignTo?: string;
    addToSequence?: string;
    createTask?: boolean;
  };
  isRead: boolean;
  isActive: boolean;
  createdAt: string;
  resolvedAt?: string;
}

export interface CRMAnalytics {
  contacts: {
    total: number;
    byTier: Record<string, number>;
    byLifecycleStage: Record<string, number>;
    bySource: Record<string, number>;
    newThisMonth: number;
    activeEngagement: number;
  };
  engagement: {
    averageScore: number;
    scoreDistribution: Record<string, number>;
    topEngaged: CRMContact[];
    recentlyEngaged: CRMContact[];
    dormantContacts: CRMContact[];
  };
  campaigns: {
    totalSent: number;
    averageEngagement: number;
    topPerforming: Array<{
      campaignId: string;
      engagement: number;
      conversions: number;
    }>;
  };
  alerts: {
    totalActive: number;
    byType: Record<string, number>;
    byPriority: Record<string, number>;
    recentAlerts: LeadAlert[];
  };
  roi: {
    totalRevenue: number;
    revenueFromEnriched: number;
    costPerLead: number;
    ltv: number;
    conversionImprovement: number;
  };
}

export interface CRMEnrichmentData {
  contactId: string;
  originalData: Partial<CRMContact>;
  enrichedData: {
    company?: {
      name: string;
      industry: string;
      size: string;
      revenue: string;
      website: string;
    };
    social: {
      linkedin?: string;
      twitter?: string;
      facebook?: string;
    };
    demographics: {
      age?: number;
      gender?: string;
      location?: string;
      interests?: string[];
    };
    technographics: {
      tools?: string[];
      platforms?: string[];
      budget?: string;
    };
  };
  confidence: number; // 0-100
  sources: string[];
  enrichedAt: string;
}