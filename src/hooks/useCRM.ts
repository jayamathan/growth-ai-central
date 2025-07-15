import { useState, useEffect } from 'react';
import { CRMContact, CRMIntegration, EngagementScore, LeadAlert, CRMAnalytics, CRMEngagementEvent } from '@/types/crm';
import { useToast } from '@/hooks/use-toast';

export const useCRM = () => {
  const [integrations, setIntegrations] = useState<CRMIntegration[]>([]);
  const [contacts, setContacts] = useState<CRMContact[]>([]);
  const [engagementScores, setEngagementScores] = useState<EngagementScore[]>([]);
  const [alerts, setAlerts] = useState<LeadAlert[]>([]);
  const [analytics, setAnalytics] = useState<CRMAnalytics | null>(null);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const { toast } = useToast();

  // Mock data for demonstration
  const mockIntegrations: CRMIntegration[] = [
    {
      id: 'hubspot_1',
      platform: 'hubspot',
      name: 'HubSpot CRM',
      isConnected: true,
      lastSyncAt: new Date().toISOString(),
      syncSettings: {
        autoSync: true,
        syncInterval: 12,
        syncContacts: true,
        syncDeals: true,
        syncCompanies: true,
        bidirectionalSync: true,
      },
      fieldMappings: {
        'email': 'email',
        'firstname': 'firstName',
        'lastname': 'lastName',
        'company': 'company',
        'jobtitle': 'jobTitle',
      },
    },
  ];

  const mockContacts: CRMContact[] = [
    {
      id: 'contact_1',
      email: 'sarah.johnson@techcorp.com',
      firstName: 'Sarah',
      lastName: 'Johnson',
      company: 'TechCorp Inc.',
      jobTitle: 'Marketing Director',
      industry: 'Technology',
      phone: '+1-555-0123',
      lifecycleStage: 'marketing_qualified_lead',
      tags: ['high-value', 'decision-maker'],
      segments: ['enterprise', 'technology'],
      customFields: {
        'company_size': '500-1000',
        'budget': '$50k-100k',
        'pain_points': 'lead generation, analytics',
      },
      source: 'organic_search',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-22T14:30:00Z',
      lastEngagementAt: '2024-01-22T14:30:00Z',
      notes: [],
      socialProfiles: {
        linkedin: 'https://linkedin.com/in/sarah-johnson',
      },
    },
    {
      id: 'contact_2',
      email: 'mike.chen@startupxyz.com',
      firstName: 'Mike',
      lastName: 'Chen',
      company: 'StartupXYZ',
      jobTitle: 'CEO',
      industry: 'SaaS',
      phone: '+1-555-0456',
      lifecycleStage: 'sales_qualified_lead',
      tags: ['startup', 'founder'],
      segments: ['small-business', 'saas'],
      customFields: {
        'company_size': '10-50',
        'budget': '$10k-25k',
        'pain_points': 'automation, scaling',
      },
      source: 'referral',
      createdAt: '2024-01-10T09:00:00Z',
      updatedAt: '2024-01-23T11:15:00Z',
      lastEngagementAt: '2024-01-23T11:15:00Z',
      notes: [],
      socialProfiles: {
        linkedin: 'https://linkedin.com/in/mike-chen',
        twitter: 'https://twitter.com/mikechen',
      },
    },
  ];

  const mockEngagementScores: EngagementScore[] = [
    {
      contactId: 'contact_1',
      score: 88,
      tier: 'hot',
      components: {
        email: {
          opensLast30Days: 15,
          clicksLast30Days: 8,
          repliesLast30Days: 2,
          weight: 0.3,
          score: 85,
        },
        social: {
          postsViewed: 12,
          sharesLast30Days: 3,
          commentsLast30Days: 1,
          weight: 0.2,
          score: 78,
        },
        website: {
          pagesViewed: 25,
          timeSpent: 1200,
          downloadsLast30Days: 3,
          weight: 0.3,
          score: 92,
        },
        campaign: {
          campaignsReceived: 8,
          campaignsEngaged: 6,
          conversionRate: 0.75,
          weight: 0.2,
          score: 95,
        },
      },
      factors: {
        recency: 1,
        frequency: 4.2,
        monetary: 850,
        engagement: 0.85,
      },
      history: [
        {
          date: '2024-01-22',
          score: 88,
          tier: 'hot',
          reason: 'Downloaded whitepaper, clicked 3 email links',
        },
        {
          date: '2024-01-15',
          score: 75,
          tier: 'warm',
          reason: 'Opened 5 emails, visited pricing page',
        },
      ],
      updatedAt: '2024-01-23T10:00:00Z',
    },
    {
      contactId: 'contact_2',
      score: 72,
      tier: 'warm',
      components: {
        email: {
          opensLast30Days: 8,
          clicksLast30Days: 4,
          repliesLast30Days: 1,
          weight: 0.3,
          score: 65,
        },
        social: {
          postsViewed: 6,
          sharesLast30Days: 1,
          commentsLast30Days: 0,
          weight: 0.2,
          score: 45,
        },
        website: {
          pagesViewed: 18,
          timeSpent: 900,
          downloadsLast30Days: 2,
          weight: 0.3,
          score: 82,
        },
        campaign: {
          campaignsReceived: 5,
          campaignsEngaged: 3,
          conversionRate: 0.6,
          weight: 0.2,
          score: 88,
        },
      },
      factors: {
        recency: 2,
        frequency: 2.8,
        monetary: 320,
        engagement: 0.65,
      },
      history: [
        {
          date: '2024-01-23',
          score: 72,
          tier: 'warm',
          reason: 'Viewed demo video, clicked pricing link',
        },
      ],
      updatedAt: '2024-01-23T11:00:00Z',
    },
  ];

  const mockAlerts: LeadAlert[] = [
    {
      id: 'alert_1',
      contactId: 'contact_1',
      type: 'score_threshold',
      title: 'High-Value Lead Alert',
      message: 'Sarah Johnson (TechCorp Inc.) has reached a score of 88 and is ready for sales outreach.',
      priority: 'high',
      triggers: {
        scoreThreshold: 85,
      },
      actions: {
        notify: true,
        assignTo: 'sales_team',
        createTask: true,
      },
      isRead: false,
      isActive: true,
      createdAt: '2024-01-23T10:00:00Z',
    },
    {
      id: 'alert_2',
      contactId: 'contact_2',
      type: 'high_engagement',
      title: 'Active Engagement Detected',
      message: 'Mike Chen has engaged with 3 campaigns in the last 24 hours.',
      priority: 'medium',
      triggers: {
        engagementEvents: ['email_click', 'website_visit', 'download'],
        timeWindow: 24,
      },
      actions: {
        notify: true,
        addToSequence: 'nurture_sequence',
      },
      isRead: false,
      isActive: true,
      createdAt: '2024-01-23T11:30:00Z',
    },
  ];

  const mockAnalytics: CRMAnalytics = {
    contacts: {
      total: 2,
      byTier: {
        'hot': 1,
        'warm': 1,
        'cold': 0,
        'dormant': 0,
      },
      byLifecycleStage: {
        'marketing_qualified_lead': 1,
        'sales_qualified_lead': 1,
      },
      bySource: {
        'organic_search': 1,
        'referral': 1,
      },
      newThisMonth: 2,
      activeEngagement: 2,
    },
    engagement: {
      averageScore: 80,
      scoreDistribution: {
        '80-100': 1,
        '60-79': 1,
        '40-59': 0,
        '20-39': 0,
        '0-19': 0,
      },
      topEngaged: [mockContacts[0]],
      recentlyEngaged: mockContacts,
      dormantContacts: [],
    },
    campaigns: {
      totalSent: 13,
      averageEngagement: 0.72,
      topPerforming: [
        {
          campaignId: 'campaign_1',
          engagement: 0.85,
          conversions: 3,
        },
      ],
    },
    alerts: {
      totalActive: 2,
      byType: {
        'score_threshold': 1,
        'high_engagement': 1,
      },
      byPriority: {
        'high': 1,
        'medium': 1,
        'low': 0,
      },
      recentAlerts: mockAlerts,
    },
    roi: {
      totalRevenue: 45000,
      revenueFromEnriched: 32000,
      costPerLead: 125,
      ltv: 2500,
      conversionImprovement: 0.35,
    },
  };

  useEffect(() => {
    // Initialize with mock data
    setIntegrations(mockIntegrations);
    setContacts(mockContacts);
    setEngagementScores(mockEngagementScores);
    setAlerts(mockAlerts);
    setAnalytics(mockAnalytics);
  }, []);

  const connectCRM = async (platform: string, credentials: any) => {
    setLoading(true);
    try {
      // Simulate connection process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newIntegration: CRMIntegration = {
        id: `${platform}_${Date.now()}`,
        platform: platform as any,
        name: platform.charAt(0).toUpperCase() + platform.slice(1),
        isConnected: true,
        lastSyncAt: new Date().toISOString(),
        syncSettings: {
          autoSync: true,
          syncInterval: 12,
          syncContacts: true,
          syncDeals: true,
          syncCompanies: true,
          bidirectionalSync: true,
        },
        fieldMappings: {},
        ...credentials,
      };
      
      setIntegrations(prev => [...prev, newIntegration]);
      
      toast({
        title: "CRM Connected",
        description: `Successfully connected to ${platform}`,
      });
      
      return newIntegration;
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: `Failed to connect to ${platform}`,
        variant: "destructive",
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const syncCRM = async (integrationId: string) => {
    const integration = integrations.find(i => i.id === integrationId);
    if (!integration?.isConnected) return;
    
    setSyncing(true);
    try {
      // Simulate sync process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update last sync time
      setIntegrations(prev => prev.map(i => 
        i.id === integrationId 
          ? { ...i, lastSyncAt: new Date().toISOString() }
          : i
      ));
      
      toast({
        title: "Sync Complete",
        description: `Synchronized ${contacts.length} contacts from ${integration.name}`,
      });
    } catch (error) {
      toast({
        title: "Sync Failed",
        description: `Failed to sync from ${integration.name}`,
        variant: "destructive",
      });
    } finally {
      setSyncing(false);
    }
  };

  const enrichContact = async (contactId: string) => {
    const contact = contacts.find(c => c.id === contactId);
    if (!contact) return;
    
    setLoading(true);
    try {
      // Simulate enrichment process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Update contact with enriched data
      const enrichedContact = {
        ...contact,
        customFields: {
          ...contact.customFields,
          'enriched_at': new Date().toISOString(),
          'data_confidence': 0.85,
        },
        updatedAt: new Date().toISOString(),
      };
      
      setContacts(prev => prev.map(c => 
        c.id === contactId ? enrichedContact : c
      ));
      
      toast({
        title: "Contact Enriched",
        description: `Enhanced profile for ${contact.firstName} ${contact.lastName}`,
      });
    } catch (error) {
      toast({
        title: "Enrichment Failed",
        description: "Failed to enrich contact data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateEngagementScore = async (contactId: string, event: CRMEngagementEvent) => {
    const currentScore = engagementScores.find(s => s.contactId === contactId);
    if (!currentScore) return;
    
    // Simulate score calculation
    const scoreIncrease = {
      'email_open': 2,
      'email_click': 5,
      'website_visit': 3,
      'download': 8,
      'form_submit': 10,
      'campaign_engage': 4,
    }[event.type] || 0;
    
    const newScore = Math.min(100, currentScore.score + scoreIncrease);
    const newTier = newScore >= 80 ? 'hot' : newScore >= 60 ? 'warm' : newScore >= 40 ? 'cold' : 'dormant';
    
    const updatedScore = {
      ...currentScore,
      score: newScore,
      tier: newTier as any,
      updatedAt: new Date().toISOString(),
    };
    
    setEngagementScores(prev => prev.map(s => 
      s.contactId === contactId ? updatedScore : s
    ));
    
    // Check for alerts
    if (newScore >= 85 && currentScore.score < 85) {
      const newAlert: LeadAlert = {
        id: `alert_${Date.now()}`,
        contactId,
        type: 'score_threshold',
        title: 'High-Value Lead Alert',
        message: `Contact has reached a score of ${newScore} and is ready for sales outreach.`,
        priority: 'high',
        triggers: { scoreThreshold: 85 },
        actions: { notify: true, createTask: true },
        isRead: false,
        isActive: true,
        createdAt: new Date().toISOString(),
      };
      
      setAlerts(prev => [...prev, newAlert]);
    }
  };

  const filterContacts = (filters: {
    tier?: string;
    lifecycleStage?: string;
    source?: string;
    lastEngagement?: number; // days
    searchTerm?: string;
  }) => {
    let filtered = [...contacts];
    
    if (filters.tier) {
      const relevantScores = engagementScores.filter(s => s.tier === filters.tier);
      const contactIds = relevantScores.map(s => s.contactId);
      filtered = filtered.filter(c => contactIds.includes(c.id));
    }
    
    if (filters.lifecycleStage) {
      filtered = filtered.filter(c => c.lifecycleStage === filters.lifecycleStage);
    }
    
    if (filters.source) {
      filtered = filtered.filter(c => c.source === filters.source);
    }
    
    if (filters.lastEngagement) {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - filters.lastEngagement);
      filtered = filtered.filter(c => 
        c.lastEngagementAt && new Date(c.lastEngagementAt) >= cutoffDate
      );
    }
    
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(c => 
        c.firstName.toLowerCase().includes(term) ||
        c.lastName.toLowerCase().includes(term) ||
        c.email.toLowerCase().includes(term) ||
        c.company?.toLowerCase().includes(term)
      );
    }
    
    return filtered;
  };

  const markAlertAsRead = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, isRead: true } : alert
    ));
  };

  const dismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  return {
    integrations,
    contacts,
    engagementScores,
    alerts,
    analytics,
    loading,
    syncing,
    connectCRM,
    syncCRM,
    enrichContact,
    updateEngagementScore,
    filterContacts,
    markAlertAsRead,
    dismissAlert,
  };
};