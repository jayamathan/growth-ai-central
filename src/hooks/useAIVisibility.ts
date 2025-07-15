import { useState, useEffect } from 'react';
import { 
  AIVisibilityMetrics, 
  GPTVisibilityData, 
  SGEVisibilityData, 
  LocalPackVisibilityData, 
  AISnippetSuggestion,
  VisibilityAlertSettings 
} from '@/types/seo';

// Mock data for AI visibility
const mockAIVisibility: AIVisibilityMetrics[] = [
  {
    id: '1',
    brandName: 'Your Marketing Agency',
    keywords: ['marketing agency', 'digital marketing', 'SEO services', 'content marketing'],
    gptVisibility: {
      isFeatured: true,
      mentions: 8,
      context: 'Mentioned as a recommended marketing agency for small businesses',
      sentiment: 'positive',
      sourceLinks: ['https://youragency.com', 'https://youragency.com/services'],
      lastUpdated: new Date(),
    },
    sgeVisibility: {
      isInResults: true,
      position: 3,
      snippetText: 'Your Marketing Agency offers comprehensive digital marketing services including SEO, content marketing, and social media management.',
      sourceUrl: 'https://youragency.com',
      confidenceScore: 85,
      lastSeen: new Date(),
    },
    localPackVisibility: {
      isInPack: true,
      position: 2,
      mapVisibility: true,
      reviewsCount: 124,
      rating: 4.8,
      lastUpdated: new Date(),
    },
    aiSnippetOptimization: [
      {
        id: '1',
        type: 'structured_data',
        title: 'Add Service Schema Markup',
        description: 'Implement structured data for your services to improve AI understanding',
        implementation: 'Add JSON-LD schema for ProfessionalService',
        impact: 'high',
        priority: 1,
      },
      {
        id: '2',
        type: 'intro_optimization',
        title: 'Optimize Page Introductions',
        description: 'Make your page introductions more concise and AI-friendly',
        implementation: 'Rewrite first paragraph to be more direct and informative',
        impact: 'medium',
        priority: 2,
      },
      {
        id: '3',
        type: 'faq_addition',
        title: 'Add FAQ Section',
        description: 'Add frequently asked questions to improve AI snippet chances',
        implementation: 'Create FAQ section with common customer questions',
        impact: 'high',
        priority: 1,
      },
    ],
    lastScanned: new Date(),
    nextScan: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    alertSettings: {
      emailNotifications: true,
      rankingDropThreshold: 5,
      visibilityLossAlert: true,
      newMentionAlert: true,
      scanFrequency: 'daily',
    },
  },
];

export const useAIVisibility = () => {
  const [aiVisibilityMetrics, setAIVisibilityMetrics] = useState<AIVisibilityMetrics[]>([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    // Load existing metrics
    setTimeout(() => {
      setAIVisibilityMetrics(mockAIVisibility);
      setLoading(false);
    }, 1000);
  }, []);

  const addBrandTracking = (brandName: string, keywords: string[]) => {
    const newMetrics: AIVisibilityMetrics = {
      id: Date.now().toString(),
      brandName,
      keywords,
      gptVisibility: {
        isFeatured: false,
        mentions: 0,
        context: 'Not yet analyzed',
        sentiment: 'neutral',
        sourceLinks: [],
        lastUpdated: new Date(),
      },
      sgeVisibility: {
        isInResults: false,
        position: 0,
        snippetText: '',
        sourceUrl: '',
        confidenceScore: 0,
        lastSeen: new Date(),
      },
      localPackVisibility: {
        isInPack: false,
        mapVisibility: false,
        reviewsCount: 0,
        rating: 0,
        lastUpdated: new Date(),
      },
      aiSnippetOptimization: [],
      lastScanned: new Date(),
      nextScan: new Date(Date.now() + 24 * 60 * 60 * 1000),
      alertSettings: {
        emailNotifications: true,
        rankingDropThreshold: 5,
        visibilityLossAlert: true,
        newMentionAlert: true,
        scanFrequency: 'daily',
      },
    };

    setAIVisibilityMetrics(prev => [...prev, newMetrics]);
    return newMetrics;
  };

  const runVisibilityScan = async (id: string) => {
    setScanning(true);
    
    // Simulate scan
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setAIVisibilityMetrics(prev => 
      prev.map(metrics => 
        metrics.id === id ? {
          ...metrics,
          gptVisibility: {
            ...metrics.gptVisibility,
            isFeatured: Math.random() > 0.5,
            mentions: Math.floor(Math.random() * 10),
            context: 'Updated scan results',
            sentiment: Math.random() > 0.7 ? 'positive' : Math.random() > 0.3 ? 'neutral' : 'negative',
            lastUpdated: new Date(),
          },
          sgeVisibility: {
            ...metrics.sgeVisibility,
            isInResults: Math.random() > 0.4,
            position: Math.floor(Math.random() * 10) + 1,
            confidenceScore: Math.floor(Math.random() * 40) + 60,
            lastSeen: new Date(),
          },
          localPackVisibility: {
            ...metrics.localPackVisibility,
            isInPack: Math.random() > 0.6,
            position: Math.floor(Math.random() * 3) + 1,
            lastUpdated: new Date(),
          },
          lastScanned: new Date(),
          nextScan: new Date(Date.now() + 24 * 60 * 60 * 1000),
        } : metrics
      )
    );
    
    setScanning(false);
  };

  const updateAlertSettings = (id: string, settings: Partial<VisibilityAlertSettings>) => {
    setAIVisibilityMetrics(prev => 
      prev.map(metrics => 
        metrics.id === id ? {
          ...metrics,
          alertSettings: { ...metrics.alertSettings, ...settings },
        } : metrics
      )
    );
  };

  const generateAIOptimizationSuggestions = (metrics: AIVisibilityMetrics) => {
    const suggestions: AISnippetSuggestion[] = [];
    
    // Check if not featured in GPT
    if (!metrics.gptVisibility.isFeatured) {
      suggestions.push({
        id: Date.now().toString(),
        type: 'intro_optimization',
        title: 'Optimize Content Introduction',
        description: 'Create more concise, informative introductions that AI can easily understand',
        implementation: 'Rewrite the first paragraph to be more direct and answer common questions',
        impact: 'high',
        priority: 1,
      });
    }

    // Check if not in local pack
    if (!metrics.localPackVisibility.isInPack) {
      suggestions.push({
        id: Date.now().toString(),
        type: 'structured_data',
        title: 'Add Local Business Schema',
        description: 'Implement LocalBusiness schema markup to improve local visibility',
        implementation: 'Add JSON-LD structured data for LocalBusiness',
        impact: 'high',
        priority: 1,
      });
    }

    // Check if low SGE visibility
    if (metrics.sgeVisibility.confidenceScore < 70) {
      suggestions.push({
        id: Date.now().toString(),
        type: 'faq_addition',
        title: 'Add FAQ Section',
        description: 'Add frequently asked questions to improve AI snippet chances',
        implementation: 'Create FAQ section with common customer questions',
        impact: 'medium',
        priority: 2,
      });
    }

    return suggestions;
  };

  const exportVisibilityReport = (metrics: AIVisibilityMetrics) => {
    const report = {
      ...metrics,
      exportedAt: new Date(),
      summary: {
        gptFeatured: metrics.gptVisibility.isFeatured,
        sgePosition: metrics.sgeVisibility.position,
        localPackPosition: metrics.localPackVisibility.position,
        overallVisibility: calculateOverallVisibility(metrics),
      },
    };
    
    // Download as JSON
    const dataStr = JSON.stringify(report, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `${metrics.brandName.replace(/\s+/g, '_')}_visibility_report.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const calculateOverallVisibility = (metrics: AIVisibilityMetrics) => {
    let score = 0;
    
    // GPT visibility (40% weight)
    if (metrics.gptVisibility.isFeatured) score += 40;
    
    // SGE visibility (40% weight)
    if (metrics.sgeVisibility.isInResults) {
      const positionScore = Math.max(0, (11 - metrics.sgeVisibility.position) * 4);
      score += positionScore;
    }
    
    // Local pack visibility (20% weight)
    if (metrics.localPackVisibility.isInPack) {
      const localScore = Math.max(0, (4 - (metrics.localPackVisibility.position || 4)) * 6.67);
      score += localScore;
    }
    
    return Math.min(100, Math.round(score));
  };

  const scheduleVisibilityScan = (id: string, frequency: 'daily' | 'weekly' | 'monthly') => {
    setAIVisibilityMetrics(prev => 
      prev.map(metrics => 
        metrics.id === id ? {
          ...metrics,
          alertSettings: { ...metrics.alertSettings, scanFrequency: frequency },
          nextScan: new Date(Date.now() + (frequency === 'daily' ? 24 : frequency === 'weekly' ? 168 : 720) * 60 * 60 * 1000),
        } : metrics
      )
    );
  };

  return {
    aiVisibilityMetrics,
    loading,
    scanning,
    addBrandTracking,
    runVisibilityScan,
    updateAlertSettings,
    generateAIOptimizationSuggestions,
    exportVisibilityReport,
    calculateOverallVisibility,
    scheduleVisibilityScan,
  };
};