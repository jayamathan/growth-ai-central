import { useState, useEffect } from 'react';
import { EmailCampaign, EmailTemplate, EmailSegment, SubjectLineOptions } from '@/types/campaigns';
import { toast } from '@/hooks/use-toast';

export const useEmailCampaigns = () => {
  const [campaigns, setCampaigns] = useState<EmailCampaign[]>([]);
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [segments, setSegments] = useState<EmailSegment[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data
  const mockTemplates: EmailTemplate[] = [
    {
      id: '1',
      name: 'Newsletter Template',
      type: 'newsletter',
      subject: 'Weekly Updates from {{company_name}}',
      content: '<div><h1>Hello {{first_name}}!</h1><p>Here are this week\'s highlights...</p></div>',
      thumbnail: '/api/placeholder/300/200',
      variables: ['first_name', 'company_name', 'last_interaction']
    },
    {
      id: '2',
      name: 'Promotional Campaign',
      type: 'promo',
      subject: '🎉 Exclusive Deal Inside - {{discount_percent}}% Off!',
      content: '<div><h1>Special Offer Just for You!</h1><p>{{first_name}}, enjoy {{discount_percent}}% off...</p></div>',
      thumbnail: '/api/placeholder/300/200',
      variables: ['first_name', 'discount_percent', 'product_name']
    },
    {
      id: '3',
      name: 'Welcome Series',
      type: 'onboarding',
      subject: 'Welcome to {{company_name}}, {{first_name}}!',
      content: '<div><h1>Welcome {{first_name}}!</h1><p>We\'re excited to have you join our community...</p></div>',
      thumbnail: '/api/placeholder/300/200',
      variables: ['first_name', 'company_name', 'signup_date']
    },
    {
      id: '4',
      name: 'Win-Back Campaign',
      type: 're-engagement',
      subject: 'We miss you, {{first_name}}! Here\'s 20% off to come back',
      content: '<div><h1>Come Back {{first_name}}!</h1><p>It\'s been a while since your last visit...</p></div>',
      thumbnail: '/api/placeholder/300/200',
      variables: ['first_name', 'last_purchase', 'favorite_product']
    }
  ];

  const mockSegments: EmailSegment[] = [
    {
      id: '1',
      name: 'All Subscribers',
      description: 'All active email subscribers',
      count: 15420,
      criteria: ['subscribed = true']
    },
    {
      id: '2',
      name: 'New Customers',
      description: 'Customers who joined in the last 30 days',
      count: 1250,
      criteria: ['signup_date > 30 days ago']
    },
    {
      id: '3',
      name: 'High Value Customers',
      description: 'Customers with LTV > $500',
      count: 890,
      criteria: ['ltv > 500']
    },
    {
      id: '4',
      name: 'Inactive Users',
      description: 'Users who haven\'t opened emails in 60 days',
      count: 2100,
      criteria: ['last_open > 60 days ago']
    }
  ];

  useEffect(() => {
    setTemplates(mockTemplates);
    setSegments(mockSegments);
  }, []);

  const generateSubjectLines = async (options: SubjectLineOptions): Promise<string[]> => {
    setIsLoading(true);
    
    // Mock AI generation
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockSubjects = [
          `${options.includeEmoji ? '🎯 ' : ''}${options.goal === 'urgency' ? 'Last chance!' : 'Discover something amazing'} ${options.includePersonalization ? '{{first_name}}' : ''}`,
          `${options.includeEmoji ? '✨ ' : ''}${options.goal === 'curiosity' ? 'The secret behind...' : 'Transform your results'} ${options.includePersonalization ? '{{first_name}}' : ''}`,
          `${options.includeEmoji ? '🚀 ' : ''}${options.goal === 'benefit' ? 'Save 50% today' : 'Your weekly update'} ${options.includePersonalization ? '{{first_name}}' : ''}`,
          `${options.includeEmoji ? '📈 ' : ''}${options.goal === 'question' ? 'Ready to level up?' : 'Important update inside'} ${options.includePersonalization ? '{{first_name}}' : ''}`,
          `${options.includeEmoji ? '💡 ' : ''}${options.goal === 'personalization' ? 'Just for you' : 'Don\'t miss out'} ${options.includePersonalization ? '{{first_name}}' : ''}`
        ];
        
        setIsLoading(false);
        resolve(mockSubjects);
      }, 1500);
    });
  };

  const generateEmailContent = async (campaignData: Partial<EmailCampaign>): Promise<string> => {
    setIsLoading(true);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockContent = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #333;">Hello {{first_name}}!</h1>
            <p>We're excited to share some amazing updates about ${campaignData.goal || 'your interests'}.</p>
            
            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h2 style="color: #007bff;">Key Highlights</h2>
              <ul>
                <li>✅ New feature launches</li>
                <li>✅ Exclusive member benefits</li>
                <li>✅ Limited time offers</li>
              </ul>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="#" style="background: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px;">
                Take Action Now
              </a>
            </div>
            
            <p style="color: #666; font-size: 14px;">
              Best regards,<br>
              The {{company_name}} Team
            </p>
          </div>
        `;
        
        setIsLoading(false);
        resolve(mockContent);
      }, 2000);
    });
  };

  const validateEmailHealth = (subject: string, content: string) => {
    const issues: string[] = [];
    const warnings: string[] = [];
    let score = 100;

    // Check for spam triggers
    const spamWords = ['FREE', 'URGENT', 'CLICK NOW', 'LIMITED TIME'];
    const spamCount = spamWords.filter(word => 
      subject.toUpperCase().includes(word) || content.toUpperCase().includes(word)
    ).length;
    
    if (spamCount > 0) {
      score -= spamCount * 15;
      warnings.push(`Contains ${spamCount} potential spam trigger(s)`);
    }

    // Check subject length
    if (subject.length > 60) {
      score -= 10;
      warnings.push('Subject line may be too long for mobile preview');
    }

    // Check content length
    if (content.length > 5000) {
      score -= 10;
      warnings.push('Email content is quite long - consider shortening');
    }

    // Check for personalization
    if (!content.includes('{{first_name}}')) {
      score -= 5;
      warnings.push('Consider adding personalization tokens');
    }

    return {
      score: Math.max(0, score),
      issues,
      warnings
    };
  };

  const createCampaign = async (campaignData: Partial<EmailCampaign>): Promise<EmailCampaign> => {
    const newCampaign: EmailCampaign = {
      id: Date.now().toString(),
      name: campaignData.name || 'Untitled Campaign',
      templateId: campaignData.templateId || '',
      subject: campaignData.subject || '',
      content: campaignData.content || '',
      status: 'draft',
      createdAt: new Date().toISOString(),
      segment: campaignData.segment || 'all',
      goal: campaignData.goal || 'engagement',
      trigger: campaignData.trigger || 'manual',
      variables: campaignData.variables || {},
      healthCheck: validateEmailHealth(campaignData.subject || '', campaignData.content || ''),
      analytics: {
        sent: 0,
        delivered: 0,
        opened: 0,
        clicked: 0,
        converted: 0,
        bounced: 0,
        unsubscribed: 0,
        openRate: 0,
        clickRate: 0,
        conversionRate: 0,
        bounceRate: 0,
        unsubscribeRate: 0
      }
    };

    setCampaigns(prev => [...prev, newCampaign]);
    toast({
      title: 'Campaign Created',
      description: `"${newCampaign.name}" has been created successfully.`
    });
    
    return newCampaign;
  };

  const sendCampaign = async (campaignId: string) => {
    setIsLoading(true);
    
    setTimeout(() => {
      setCampaigns(prev => prev.map(campaign => 
        campaign.id === campaignId 
          ? { 
              ...campaign, 
              status: 'sent' as const,
              sentAt: new Date().toISOString(),
              analytics: {
                ...campaign.analytics,
                sent: 1500,
                delivered: 1485,
                opened: 742,
                clicked: 89,
                converted: 12,
                bounced: 15,
                unsubscribed: 3,
                openRate: 49.9,
                clickRate: 6.0,
                conversionRate: 1.3,
                bounceRate: 1.0,
                unsubscribeRate: 0.2
              }
            }
          : campaign
      ));
      
      setIsLoading(false);
      toast({
        title: 'Campaign Sent',
        description: 'Your email campaign has been sent successfully.'
      });
    }, 1000);
  };

  return {
    campaigns,
    templates,
    segments,
    isLoading,
    generateSubjectLines,
    generateEmailContent,
    validateEmailHealth,
    createCampaign,
    sendCampaign
  };
};