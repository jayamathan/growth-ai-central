import { useState, useEffect } from 'react';
import { SEOKeyword, LocalSEOData, ContentSEOAnalysis, CompetitorData, SEOAuditResult, SEOPerformanceMetrics } from '@/types/seo';

// Mock data for demonstration
const mockKeywords: SEOKeyword[] = [
  {
    id: '1',
    keyword: 'content marketing strategy',
    searchVolume: 8100,
    difficulty: 65,
    competition: 'high',
    currentRank: 12,
    targetRank: 5,
    trend: 'up',
    intent: 'informational',
    relatedKeywords: ['content strategy', 'marketing plan', 'content creation']
  },
  {
    id: '2',
    keyword: 'local SEO services',
    searchVolume: 3600,
    difficulty: 45,
    competition: 'medium',
    currentRank: 8,
    targetRank: 3,
    trend: 'stable',
    intent: 'commercial',
    relatedKeywords: ['local search optimization', 'Google My Business', 'local citations']
  },
  {
    id: '3',
    keyword: 'AI content generation',
    searchVolume: 12000,
    difficulty: 78,
    competition: 'high',
    currentRank: 25,
    targetRank: 10,
    trend: 'up',
    intent: 'informational',
    relatedKeywords: ['AI writing tools', 'automated content', 'content automation']
  }
];

const mockLocalSEO: LocalSEOData = {
  businessName: 'Your Business Name',
  address: '123 Main Street',
  city: 'San Francisco',
  state: 'CA',
  zipCode: '94105',
  phone: '(555) 123-4567',
  category: 'Marketing Agency',
  website: 'https://yourbusiness.com',
  googleMyBusinessConnected: true,
  citations: [
    {
      id: '1',
      source: 'Google My Business',
      url: 'https://business.google.com',
      status: 'verified',
      napConsistency: true
    },
    {
      id: '2',
      source: 'Yelp',
      url: 'https://yelp.com',
      status: 'verified',
      napConsistency: true
    }
  ]
};

const mockContentAnalysis: ContentSEOAnalysis[] = [
  {
    id: '1',
    title: 'The Ultimate Guide to Content Marketing',
    content: 'Sample content...',
    targetKeywords: ['content marketing', 'content strategy'],
    seoScore: 78,
    suggestions: [
      {
        id: '1',
        type: 'warning',
        category: 'meta',
        message: 'Meta description is too short. Aim for 150-160 characters.',
        impact: 'medium',
        actionable: true
      }
    ],
    readabilityScore: 85,
    keywordDensity: {
      'content marketing': 2.3,
      'content strategy': 1.8
    },
    metaTitle: 'The Ultimate Guide to Content Marketing',
    metaDescription: 'Learn effective content marketing strategies.',
    headingStructure: [
      { level: 1, text: 'The Ultimate Guide to Content Marketing', hasKeyword: true },
      { level: 2, text: 'Getting Started', hasKeyword: false }
    ],
    internalLinks: 5,
    externalLinks: 3,
    wordCount: 2500,
    imageCount: 8,
    missingAltTags: 2
  }
];

const mockCompetitors: CompetitorData[] = [
  {
    id: '1',
    domain: 'competitor1.com',
    name: 'Competitor 1',
    estimatedTraffic: 45000,
    topKeywords: mockKeywords.slice(0, 2),
    contentGaps: ['video marketing', 'email automation'],
    backlinks: 1250,
    domainAuthority: 65,
    commonKeywords: ['content marketing', 'SEO'],
    uniqueKeywords: ['brand storytelling', 'conversion optimization']
  }
];

const mockAuditResult: SEOAuditResult = {
  overallScore: 78,
  technicalScore: 85,
  contentScore: 72,
  keywordScore: 68,
  localScore: 90,
  issues: [
    {
      id: '1',
      type: 'warning',
      category: 'technical',
      title: 'Page Speed Issues',
      description: 'Some pages load slowly on mobile devices',
      impact: 'high',
      howToFix: 'Optimize images and reduce JavaScript bundle size',
      priority: 1
    }
  ],
  lastUpdated: new Date()
};

const mockPerformanceMetrics: SEOPerformanceMetrics = {
  period: 'month',
  organicTraffic: 15420,
  averageRanking: 8.5,
  keywordMovement: {
    improved: 15,
    declined: 8,
    stable: 42
  },
  clickThroughRate: 3.2,
  impressions: 125000,
  featuredSnippets: 3
};

export const useSEOData = () => {
  const [keywords, setKeywords] = useState<SEOKeyword[]>([]);
  const [localSEO, setLocalSEO] = useState<LocalSEOData | null>(null);
  const [contentAnalysis, setContentAnalysis] = useState<ContentSEOAnalysis[]>([]);
  const [competitors, setCompetitors] = useState<CompetitorData[]>([]);
  const [auditResult, setAuditResult] = useState<SEOAuditResult | null>(null);
  const [performanceMetrics, setPerformanceMetrics] = useState<SEOPerformanceMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setKeywords(mockKeywords);
      setLocalSEO(mockLocalSEO);
      setContentAnalysis(mockContentAnalysis);
      setCompetitors(mockCompetitors);
      setAuditResult(mockAuditResult);
      setPerformanceMetrics(mockPerformanceMetrics);
      setLoading(false);
    }, 1000);
  }, []);

  const addKeyword = (keyword: SEOKeyword) => {
    setKeywords(prev => [...prev, keyword]);
  };

  const updateKeyword = (id: string, updates: Partial<SEOKeyword>) => {
    setKeywords(prev => 
      prev.map(keyword => 
        keyword.id === id ? { ...keyword, ...updates } : keyword
      )
    );
  };

  const removeKeyword = (id: string) => {
    setKeywords(prev => prev.filter(keyword => keyword.id !== id));
  };

  const updateLocalSEO = (updates: Partial<LocalSEOData>) => {
    setLocalSEO(prev => prev ? { ...prev, ...updates } : null);
  };

  const analyzeContent = (content: string, targetKeywords: string[]) => {
    // Mock content analysis
    const analysis: ContentSEOAnalysis = {
      id: Date.now().toString(),
      title: content.split('\n')[0] || 'Untitled',
      content,
      targetKeywords,
      seoScore: Math.floor(Math.random() * 40) + 60,
      suggestions: [],
      readabilityScore: Math.floor(Math.random() * 30) + 70,
      keywordDensity: {},
      headingStructure: [],
      internalLinks: 0,
      externalLinks: 0,
      wordCount: content.split(' ').length,
      imageCount: 0,
      missingAltTags: 0
    };

    setContentAnalysis(prev => [...prev, analysis]);
    return analysis;
  };

  return {
    keywords,
    localSEO,
    contentAnalysis,
    competitors,
    auditResult,
    performanceMetrics,
    loading,
    addKeyword,
    updateKeyword,
    removeKeyword,
    updateLocalSEO,
    analyzeContent
  };
};