export interface EmailTemplate {
  id: string;
  name: string;
  type: 'newsletter' | 'promo' | 'onboarding' | 're-engagement';
  subject: string;
  content: string;
  thumbnail: string;
  variables: string[];
}

export interface EmailCampaign {
  id: string;
  name: string;
  templateId: string;
  subject: string;
  content: string;
  status: 'draft' | 'scheduled' | 'sent' | 'paused';
  createdAt: string;
  scheduledAt?: string;
  sentAt?: string;
  segment: string;
  goal: 'awareness' | 'engagement' | 'conversion' | 'retention';
  trigger: 'manual' | 'scheduled' | 'event';
  eventType?: 'signup' | 'cart-abandonment' | 'purchase' | 'birthday';
  abTest?: {
    enabled: boolean;
    variants: {
      subject: string;
      content: string;
    }[];
    winnerCriteria: 'open-rate' | 'click-rate' | 'conversion-rate';
  };
  variables: Record<string, string>;
  additionalContext?: string;
  healthCheck: {
    score: number;
    issues: string[];
    warnings: string[];
  };
  analytics: {
    sent: number;
    delivered: number;
    opened: number;
    clicked: number;
    converted: number;
    bounced: number;
    unsubscribed: number;
    openRate: number;
    clickRate: number;
    conversionRate: number;
    bounceRate: number;
    unsubscribeRate: number;
  };
}

export interface SubjectLineOptions {
  goal: 'urgency' | 'curiosity' | 'benefit' | 'personalization' | 'question';
  tone: 'professional' | 'friendly' | 'casual' | 'urgent' | 'playful';
  length: 'short' | 'medium' | 'long';
  includeEmoji: boolean;
  includePersonalization: boolean;
}

export interface EmailSegment {
  id: string;
  name: string;
  description: string;
  count: number;
  criteria: string[];
}