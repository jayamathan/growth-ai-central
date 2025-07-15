import { useState, useEffect } from 'react';
import { 
  CompetitorGeoGap, 
  GeoGapAnalysis, 
  GeoKeywordGap, 
  CompetitorOverlap, 
  GapRecommendation,
  CompetitorRanking 
} from '@/types/seo';

// Mock data for competitor geo gap analysis
const mockCompetitorRankings: CompetitorRanking[] = [
  {
    domain: 'competitor1.com',
    position: 3,
    url: 'https://competitor1.com/marketing-services',
    title: 'Marketing Services in San Francisco | Competitor 1',
    metaDescription: 'Professional marketing services in San Francisco. SEO, PPC, and content marketing for local businesses.',
  },
  {
    domain: 'competitor2.com',
    position: 7,
    url: 'https://competitor2.com/sf-marketing',
    title: 'San Francisco Marketing Agency | Competitor 2',
    metaDescription: 'Leading SF marketing agency specializing in digital marketing and brand development.',
  },
];

const mockGeoGaps: CompetitorGeoGap[] = [
  {
    id: '1',
    competitorDomains: ['competitor1.com', 'competitor2.com', 'competitor3.com'],
    targetRegion: 'San Francisco, CA',
    analysis: {
      totalGaps: 47,
      highOpportunityGaps: [
        {
          keyword: 'digital marketing agency San Francisco',
          searchVolume: 1800,
          localIntentScore: 92,
          competitorRankings: mockCompetitorRankings,
          opportunity: 'high',
          difficulty: 65,
          contentSuggestion: 'Create comprehensive service page targeting SF digital marketing',
          estimatedTraffic: 540,
        },
        {
          keyword: 'SEO services San Francisco',
          searchVolume: 1200,
          localIntentScore: 88,
          competitorRankings: [mockCompetitorRankings[0]],
          opportunity: 'high',
          difficulty: 58,
          contentSuggestion: 'Develop local SEO case studies and service page',
          estimatedTraffic: 360,
        },
      ],
      mediumOpportunityGaps: [
        {
          keyword: 'content marketing San Francisco',
          searchVolume: 800,
          localIntentScore: 75,
          competitorRankings: mockCompetitorRankings,
          opportunity: 'medium',
          difficulty: 52,
          contentSuggestion: 'Create content marketing guide for SF businesses',
          estimatedTraffic: 200,
        },
        {
          keyword: 'PPC management San Francisco',
          searchVolume: 600,
          localIntentScore: 80,
          competitorRankings: [mockCompetitorRankings[1]],
          opportunity: 'medium',
          difficulty: 60,
          contentSuggestion: 'Develop PPC case studies and landing page',
          estimatedTraffic: 150,
        },
      ],
      lowOpportunityGaps: [
        {
          keyword: 'brand strategy San Francisco',
          searchVolume: 400,
          localIntentScore: 70,
          competitorRankings: mockCompetitorRankings,
          opportunity: 'low',
          difficulty: 45,
          contentSuggestion: 'Create brand strategy blog content',
          estimatedTraffic: 80,
        },
      ],
      competitorOverlap: [
        {
          competitor: 'competitor1.com',
          sharedKeywords: 23,
          uniqueKeywords: 15,
          overlapPercentage: 60,
          strongerIn: ['SEO services', 'local marketing'],
          weakerIn: ['content marketing', 'social media'],
        },
        {
          competitor: 'competitor2.com',
          sharedKeywords: 18,
          uniqueKeywords: 12,
          overlapPercentage: 55,
          strongerIn: ['PPC management', 'digital strategy'],
          weakerIn: ['SEO', 'local citations'],
        },
      ],
    },
    recommendations: [
      {
        id: '1',
        type: 'content_creation',
        title: 'Create SF Digital Marketing Service Page',
        description: 'Develop a comprehensive service page targeting "digital marketing agency San Francisco"',
        keywords: ['digital marketing agency San Francisco', 'SF digital marketing', 'San Francisco marketing services'],
        estimatedImpact: 85,
        difficulty: 'medium',
        priority: 1,
        actionItems: [
          'Research competitor service pages',
          'Create unique value proposition',
          'Include local case studies',
          'Add client testimonials from SF businesses',
          'Optimize for local schema markup',
        ],
      },
      {
        id: '2',
        type: 'local_citation',
        title: 'Build Local Citations for SF Market',
        description: 'Increase local citations to improve rankings for geo-targeted keywords',
        keywords: ['local SEO', 'San Francisco business directory'],
        estimatedImpact: 70,
        difficulty: 'easy',
        priority: 2,
        actionItems: [
          'Submit to SF Chamber of Commerce',
          'Create Yelp business profile',
          'List on SF business directories',
          'Optimize Google My Business',
        ],
      },
      {
        id: '3',
        type: 'page_optimization',
        title: 'Optimize Existing Pages for Local Intent',
        description: 'Update existing service pages to include geo-targeted keywords',
        keywords: ['SEO services San Francisco', 'content marketing SF'],
        estimatedImpact: 60,
        difficulty: 'easy',
        priority: 3,
        actionItems: [
          'Update title tags with location',
          'Add local keywords to headers',
          'Include location in meta descriptions',
          'Add local business schema',
        ],
      },
    ],
    createdAt: new Date(),
    lastUpdated: new Date(),
  },
];

export const useCompetitorGeoGap = () => {
  const [geoGaps, setGeoGaps] = useState<CompetitorGeoGap[]>([]);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    // Load existing analyses
    setTimeout(() => {
      setGeoGaps(mockGeoGaps);
      setLoading(false);
    }, 1000);
  }, []);

  const analyzeCompetitorGeoGap = async (
    competitorDomains: string[], 
    targetRegion: string,
    userKeywords?: string[]
  ) => {
    setAnalyzing(true);
    
    // Simulate analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Generate mock analysis based on inputs
    const mockAnalysis: GeoGapAnalysis = {
      totalGaps: Math.floor(Math.random() * 50) + 20,
      highOpportunityGaps: generateMockGaps(targetRegion, 'high', 3),
      mediumOpportunityGaps: generateMockGaps(targetRegion, 'medium', 4),
      lowOpportunityGaps: generateMockGaps(targetRegion, 'low', 5),
      competitorOverlap: competitorDomains.map(domain => ({
        competitor: domain,
        sharedKeywords: Math.floor(Math.random() * 30) + 10,
        uniqueKeywords: Math.floor(Math.random() * 20) + 5,
        overlapPercentage: Math.floor(Math.random() * 40) + 40,
        strongerIn: ['SEO services', 'local marketing'],
        weakerIn: ['content marketing', 'social media'],
      })),
    };

    const newGeoGap: CompetitorGeoGap = {
      id: Date.now().toString(),
      competitorDomains,
      targetRegion,
      analysis: mockAnalysis,
      recommendations: generateRecommendations(mockAnalysis, targetRegion),
      createdAt: new Date(),
      lastUpdated: new Date(),
    };

    setGeoGaps(prev => [...prev, newGeoGap]);
    setAnalyzing(false);
    return newGeoGap;
  };

  const generateMockGaps = (region: string, opportunity: 'high' | 'medium' | 'low', count: number): GeoKeywordGap[] => {
    const baseKeywords = ['marketing agency', 'digital marketing', 'SEO services', 'content marketing', 'PPC management'];
    const gaps: GeoKeywordGap[] = [];

    for (let i = 0; i < count; i++) {
      const keyword = `${baseKeywords[i % baseKeywords.length]} ${region}`;
      gaps.push({
        keyword,
        searchVolume: opportunity === 'high' ? Math.floor(Math.random() * 1000) + 1000 : 
                     opportunity === 'medium' ? Math.floor(Math.random() * 800) + 400 : 
                     Math.floor(Math.random() * 400) + 200,
        localIntentScore: Math.floor(Math.random() * 30) + 70,
        competitorRankings: mockCompetitorRankings.slice(0, Math.floor(Math.random() * 2) + 1),
        opportunity,
        difficulty: opportunity === 'high' ? Math.floor(Math.random() * 20) + 60 : 
                   opportunity === 'medium' ? Math.floor(Math.random() * 20) + 40 : 
                   Math.floor(Math.random() * 20) + 20,
        contentSuggestion: `Create ${keyword} focused content`,
        estimatedTraffic: Math.floor(Math.random() * 300) + 100,
      });
    }

    return gaps;
  };

  const generateRecommendations = (analysis: GeoGapAnalysis, region: string): GapRecommendation[] => {
    const recommendations: GapRecommendation[] = [];

    // High opportunity gaps -> content creation
    if (analysis.highOpportunityGaps.length > 0) {
      recommendations.push({
        id: '1',
        type: 'content_creation',
        title: `Create Service Pages for ${region}`,
        description: `Develop comprehensive service pages targeting high-opportunity keywords in ${region}`,
        keywords: analysis.highOpportunityGaps.map(gap => gap.keyword),
        estimatedImpact: 85,
        difficulty: 'medium',
        priority: 1,
        actionItems: [
          'Research competitor pages',
          'Create unique value propositions',
          'Include local case studies',
          'Add client testimonials',
          'Optimize for local schema',
        ],
      });
    }

    // Medium opportunity gaps -> page optimization
    if (analysis.mediumOpportunityGaps.length > 0) {
      recommendations.push({
        id: '2',
        type: 'page_optimization',
        title: 'Optimize Existing Pages for Local Intent',
        description: 'Update existing pages to capture medium-opportunity keywords',
        keywords: analysis.mediumOpportunityGaps.map(gap => gap.keyword),
        estimatedImpact: 65,
        difficulty: 'easy',
        priority: 2,
        actionItems: [
          'Update title tags with location',
          'Add local keywords to headers',
          'Include location in meta descriptions',
          'Add local business schema',
        ],
      });
    }

    // Local citation recommendation
    recommendations.push({
      id: '3',
      type: 'local_citation',
      title: `Build Local Citations for ${region}`,
      description: 'Increase local citations to improve geo-targeted rankings',
      keywords: ['local SEO', `${region} business directory`],
      estimatedImpact: 70,
      difficulty: 'easy',
      priority: 3,
      actionItems: [
        'Submit to local chamber of commerce',
        'Create business directory profiles',
        'Optimize Google My Business',
        'Build local backlinks',
      ],
    });

    return recommendations;
  };

  const updateGeoGapAnalysis = (id: string, updates: Partial<CompetitorGeoGap>) => {
    setGeoGaps(prev => 
      prev.map(gap => 
        gap.id === id ? { ...gap, ...updates, lastUpdated: new Date() } : gap
      )
    );
  };

  const deleteGeoGapAnalysis = (id: string) => {
    setGeoGaps(prev => prev.filter(gap => gap.id !== id));
  };

  const exportGapReport = (geoGap: CompetitorGeoGap) => {
    const report = {
      ...geoGap,
      exportedAt: new Date(),
      summary: {
        totalOpportunities: geoGap.analysis.totalGaps,
        highPriorityGaps: geoGap.analysis.highOpportunityGaps.length,
        estimatedTrafficGain: geoGap.analysis.highOpportunityGaps.reduce((sum, gap) => sum + gap.estimatedTraffic, 0),
        competitorCount: geoGap.competitorDomains.length,
        regionAnalyzed: geoGap.targetRegion,
      },
    };
    
    // Download as JSON
    const dataStr = JSON.stringify(report, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `${geoGap.targetRegion.replace(/\s+/g, '_')}_gap_analysis.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const calculateOpportunityScore = (gap: GeoKeywordGap) => {
    const volumeScore = Math.min(gap.searchVolume / 2000, 1) * 40;
    const intentScore = (gap.localIntentScore / 100) * 30;
    const competitionScore = (1 - gap.difficulty / 100) * 20;
    const trafficScore = Math.min(gap.estimatedTraffic / 500, 1) * 10;
    
    return Math.round(volumeScore + intentScore + competitionScore + trafficScore);
  };

  const prioritizeRecommendations = (recommendations: GapRecommendation[]) => {
    return recommendations.sort((a, b) => {
      // Sort by priority first, then by estimated impact
      if (a.priority !== b.priority) return a.priority - b.priority;
      return b.estimatedImpact - a.estimatedImpact;
    });
  };

  return {
    geoGaps,
    loading,
    analyzing,
    analyzeCompetitorGeoGap,
    updateGeoGapAnalysis,
    deleteGeoGapAnalysis,
    exportGapReport,
    calculateOpportunityScore,
    prioritizeRecommendations,
  };
};