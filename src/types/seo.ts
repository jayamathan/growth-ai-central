export interface SEOKeyword {
  id: string;
  keyword: string;
  searchVolume: number;
  difficulty: number;
  competition: 'low' | 'medium' | 'high';
  currentRank?: number;
  targetRank: number;
  trend: 'up' | 'down' | 'stable';
  intent: 'informational' | 'navigational' | 'transactional' | 'commercial';
  relatedKeywords: string[];
}

export interface LocalSEOData {
  businessName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  category: string;
  website: string;
  googleMyBusinessConnected: boolean;
  citations: Citation[];
}

export interface Citation {
  id: string;
  source: string;
  url: string;
  status: 'verified' | 'pending' | 'error';
  napConsistency: boolean;
}

export interface ContentSEOAnalysis {
  id: string;
  title: string;
  content: string;
  targetKeywords: string[];
  seoScore: number;
  suggestions: SEOSuggestion[];
  readabilityScore: number;
  keywordDensity: { [keyword: string]: number };
  metaTitle?: string;
  metaDescription?: string;
  headingStructure: HeadingStructure[];
  internalLinks: number;
  externalLinks: number;
  wordCount: number;
  imageCount: number;
  missingAltTags: number;
}

export interface SEOSuggestion {
  id: string;
  type: 'critical' | 'warning' | 'suggestion';
  category: 'content' | 'technical' | 'keywords' | 'meta' | 'structure';
  message: string;
  impact: 'high' | 'medium' | 'low';
  actionable: boolean;
}

export interface HeadingStructure {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  text: string;
  hasKeyword: boolean;
}

export interface CompetitorData {
  id: string;
  domain: string;
  name: string;
  estimatedTraffic: number;
  topKeywords: SEOKeyword[];
  contentGaps: string[];
  backlinks: number;
  domainAuthority: number;
  commonKeywords: string[];
  uniqueKeywords: string[];
}

export interface SEOAuditResult {
  overallScore: number;
  technicalScore: number;
  contentScore: number;
  keywordScore: number;
  localScore: number;
  issues: SEOIssue[];
  lastUpdated: Date;
}

export interface SEOIssue {
  id: string;
  type: 'error' | 'warning' | 'info';
  category: 'technical' | 'content' | 'keywords' | 'local';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  howToFix: string;
  priority: number;
}

export interface SEOPerformanceMetrics {
  period: 'week' | 'month' | 'quarter';
  organicTraffic: number;
  averageRanking: number;
  keywordMovement: {
    improved: number;
    declined: number;
    stable: number;
  };
  clickThroughRate: number;
  impressions: number;
  featuredSnippets: number;
}