import { useState, useEffect } from 'react';
import { SEOBrief, BriefHeadingStructure, GeoFactors } from '@/types/seo';

// Mock data for brief generator
const mockBriefs: SEOBrief[] = [
  {
    id: '1',
    topic: 'Content Marketing Strategy',
    primaryKeyword: 'content marketing strategy',
    h1Suggestions: [
      'The Ultimate Content Marketing Strategy Guide for 2024',
      'How to Build a Winning Content Marketing Strategy',
      'Content Marketing Strategy: A Complete Guide',
    ],
    headingStructure: [
      {
        level: 1,
        suggestion: 'The Ultimate Content Marketing Strategy Guide for 2024',
        keywords: ['content marketing strategy'],
        isRequired: true,
      },
      {
        level: 2,
        suggestion: 'What is Content Marketing Strategy?',
        keywords: ['content marketing', 'strategy'],
        isRequired: true,
      },
      {
        level: 2,
        suggestion: 'Benefits of Content Marketing Strategy',
        keywords: ['content marketing benefits'],
        isRequired: true,
      },
      {
        level: 3,
        suggestion: 'Increased Brand Awareness',
        keywords: ['brand awareness'],
        isRequired: false,
      },
      {
        level: 3,
        suggestion: 'Lead Generation',
        keywords: ['lead generation'],
        isRequired: false,
      },
      {
        level: 2,
        suggestion: 'How to Create a Content Marketing Strategy',
        keywords: ['create content strategy'],
        isRequired: true,
      },
    ],
    metaDescription: 'Learn how to create a winning content marketing strategy in 2024. Complete guide with templates, examples, and actionable tips.',
    targetWordCount: 2500,
    primaryKeywords: ['content marketing strategy', 'content strategy', 'content marketing plan'],
    secondaryKeywords: ['content planning', 'content creation', 'content calendar'],
    semanticKeywords: ['brand storytelling', 'audience engagement', 'content distribution'],
    readabilityScore: 82,
    seoScore: 85,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const useBriefGenerator = () => {
  const [briefs, setBriefs] = useState<SEOBrief[]>([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    // Load existing briefs
    setBriefs(mockBriefs);
  }, []);

  const generateBrief = async (topic: string, primaryKeyword: string, includeGeo?: boolean, location?: string) => {
    setGenerating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const geoFactors: GeoFactors | undefined = includeGeo && location ? {
      targetLocation: location,
      localKeywords: [`${primaryKeyword} ${location}`, `${primaryKeyword} near me`],
      locationSpecificH2s: [
        `${topic} in ${location}`,
        `Best ${topic} Services in ${location}`,
        `Local ${topic} Guide for ${location}`,
      ],
      localBusinessMentions: [
        `${location} businesses`,
        `local ${location} companies`,
        `${location} market`,
      ],
      nearMeVariations: [
        `${primaryKeyword} near me`,
        `${primaryKeyword} in ${location}`,
        `local ${primaryKeyword}`,
      ],
    } : undefined;

    const newBrief: SEOBrief = {
      id: Date.now().toString(),
      topic,
      primaryKeyword,
      h1Suggestions: [
        `The Ultimate ${topic} Guide${includeGeo ? ` for ${location}` : ''}`,
        `How to Master ${topic}${includeGeo ? ` in ${location}` : ''}`,
        `${topic}: Complete Guide${includeGeo ? ` for ${location} Businesses` : ''}`,
      ],
      headingStructure: [
        {
          level: 1,
          suggestion: `The Ultimate ${topic} Guide${includeGeo ? ` for ${location}` : ''}`,
          keywords: [primaryKeyword],
          isRequired: true,
        },
        {
          level: 2,
          suggestion: `What is ${topic}?`,
          keywords: [primaryKeyword],
          isRequired: true,
        },
        {
          level: 2,
          suggestion: `Benefits of ${topic}`,
          keywords: [primaryKeyword, 'benefits'],
          isRequired: true,
        },
        {
          level: 2,
          suggestion: `How to Implement ${topic}`,
          keywords: [primaryKeyword, 'implementation'],
          isRequired: true,
        },
        ...(includeGeo && geoFactors ? [
          {
            level: 2,
            suggestion: `${topic} in ${location}`,
            keywords: [`${primaryKeyword} ${location}`],
            isRequired: true,
          },
          {
            level: 3,
            suggestion: `Local ${topic} Strategies`,
            keywords: [`local ${primaryKeyword}`],
            isRequired: false,
          },
        ] as BriefHeadingStructure[] : []),
        {
          level: 2,
          suggestion: `Best Practices for ${topic}`,
          keywords: [primaryKeyword, 'best practices'],
          isRequired: true,
        },
      ],
      metaDescription: `Learn everything about ${topic}${includeGeo ? ` in ${location}` : ''}. Complete guide with practical tips, strategies, and expert insights.`,
      targetWordCount: Math.floor(Math.random() * 1000) + 2000,
      primaryKeywords: [primaryKeyword, `${primaryKeyword} guide`, `${primaryKeyword} tips`],
      secondaryKeywords: [
        `${primaryKeyword} strategies`,
        `${primaryKeyword} best practices`,
        `${primaryKeyword} techniques`,
      ],
      semanticKeywords: [
        `${primaryKeyword} methods`,
        `${primaryKeyword} approaches`,
        `${primaryKeyword} solutions`,
      ],
      geoFactors,
      readabilityScore: Math.floor(Math.random() * 20) + 75,
      seoScore: Math.floor(Math.random() * 25) + 70,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setBriefs(prev => [...prev, newBrief]);
    setGenerating(false);
    return newBrief;
  };

  const updateBrief = (id: string, updates: Partial<SEOBrief>) => {
    setBriefs(prev => 
      prev.map(brief => 
        brief.id === id ? { ...brief, ...updates, updatedAt: new Date() } : brief
      )
    );
  };

  const deleteBrief = (id: string) => {
    setBriefs(prev => prev.filter(brief => brief.id !== id));
  };

  const exportBrief = (brief: SEOBrief) => {
    const exportData = {
      ...brief,
      exportedAt: new Date(),
      format: 'content_brief',
    };
    
    // In a real app, this would export to content management system
    console.log('Exporting brief:', exportData);
    
    // Download as JSON for now
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `${brief.topic.replace(/\s+/g, '_')}_brief.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const analyzeBriefQuality = (brief: SEOBrief) => {
    let score = 0;
    let suggestions = [];

    // Check H1 suggestions
    if (brief.h1Suggestions.length >= 3) score += 15;
    else suggestions.push('Add more H1 suggestions');

    // Check heading structure
    if (brief.headingStructure.length >= 5) score += 20;
    else suggestions.push('Add more heading structure');

    // Check meta description length
    if (brief.metaDescription.length >= 120 && brief.metaDescription.length <= 160) score += 15;
    else suggestions.push('Optimize meta description length (120-160 chars)');

    // Check keyword diversity
    if (brief.primaryKeywords.length >= 3) score += 10;
    if (brief.secondaryKeywords.length >= 3) score += 10;
    if (brief.semanticKeywords.length >= 3) score += 10;

    // Check target word count
    if (brief.targetWordCount >= 1500) score += 10;
    else suggestions.push('Consider increasing target word count');

    // Check geo factors if applicable
    if (brief.geoFactors) {
      if (brief.geoFactors.localKeywords.length >= 2) score += 5;
      if (brief.geoFactors.locationSpecificH2s.length >= 2) score += 5;
    }

    return {
      score: Math.min(score, 100),
      suggestions,
      quality: score >= 80 ? 'excellent' : score >= 60 ? 'good' : 'needs_improvement',
    };
  };

  return {
    briefs,
    loading,
    generating,
    generateBrief,
    updateBrief,
    deleteBrief,
    exportBrief,
    analyzeBriefQuality,
  };
};