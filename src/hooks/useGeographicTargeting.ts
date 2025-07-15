import { useState, useEffect } from 'react';
import { 
  GeographicTargeting, 
  LocalKeyword, 
  LocationMetadata, 
  LocalCitation, 
  MultiLocationProfile 
} from '@/types/seo';

// Mock data for geographic targeting
const mockGeographicTargeting: GeographicTargeting[] = [
  {
    id: '1',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    region: 'Bay Area',
    country: 'USA',
    radius: 25,
    population: 875000,
    isActive: true,
  },
  {
    id: '2',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90210',
    region: 'Greater Los Angeles',
    country: 'USA',
    radius: 30,
    population: 3900000,
    isActive: false,
  },
];

const mockLocalKeywords: LocalKeyword[] = [
  {
    id: '1',
    keyword: 'marketing agency San Francisco',
    searchVolume: 2400,
    difficulty: 65,
    competition: 'high',
    currentRank: 8,
    targetRank: 3,
    trend: 'up',
    intent: 'commercial',
    relatedKeywords: ['SF marketing services', 'Bay Area marketing'],
    geoRelevanceScore: 92,
    localIntent: 88,
    targetLocation: 'San Francisco, CA',
    nearMeVariants: ['marketing agency near me', 'local marketing services'],
    localCompetition: 'high',
  },
  {
    id: '2',
    keyword: 'digital marketing Bay Area',
    searchVolume: 1800,
    difficulty: 58,
    competition: 'medium',
    currentRank: 12,
    targetRank: 5,
    trend: 'stable',
    intent: 'commercial',
    relatedKeywords: ['Bay Area digital services', 'Silicon Valley marketing'],
    geoRelevanceScore: 85,
    localIntent: 75,
    targetLocation: 'Bay Area, CA',
    nearMeVariants: ['digital marketing near me', 'local digital services'],
    localCompetition: 'medium',
  },
];

const mockLocationMetadata: LocationMetadata = {
  altTextSuggestions: [
    'Marketing team in San Francisco office',
    'Bay Area digital marketing services',
    'San Francisco marketing agency storefront',
  ],
  openGraphTags: {
    'og:locality': 'San Francisco',
    'og:region': 'CA',
    'og:country-name': 'USA',
    'og:postal-code': '94105',
  },
  titleTagSuggestions: [
    'Top Marketing Agency in San Francisco | YourBrand',
    'San Francisco Marketing Services | Local SEO Experts',
    'Bay Area Digital Marketing | SF Marketing Agency',
  ],
  schemaMarkup: JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Your Marketing Agency',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Main Street',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94105',
    },
  }),
  metaDescriptions: [
    'Leading marketing agency in San Francisco. Expert local SEO, digital marketing, and content services for Bay Area businesses.',
    'San Francisco marketing services that drive results. Local SEO, PPC, and content marketing for SF businesses.',
  ],
};

const mockLocalCitations: LocalCitation[] = [
  {
    id: '1',
    name: 'Google My Business',
    url: 'https://business.google.com',
    category: 'Search Engine',
    domainAuthority: 100,
    priority: 'high',
    status: 'claimed',
    relevanceScore: 100,
  },
  {
    id: '2',
    name: 'Yelp',
    url: 'https://yelp.com',
    category: 'Review Site',
    domainAuthority: 93,
    priority: 'high',
    status: 'claimed',
    relevanceScore: 95,
  },
  {
    id: '3',
    name: 'Yellow Pages',
    url: 'https://yellowpages.com',
    category: 'Directory',
    domainAuthority: 85,
    priority: 'medium',
    status: 'unclaimed',
    relevanceScore: 78,
  },
];

const mockMultiLocationProfiles: MultiLocationProfile[] = [
  {
    id: '1',
    businessName: 'Your Marketing Agency - SF',
    address: '123 Main Street',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    phone: '(415) 555-0123',
    website: 'https://youragency.com/sf',
    isActive: true,
    geoRelevanceScore: 92,
    localKeywords: mockLocalKeywords,
  },
  {
    id: '2',
    businessName: 'Your Marketing Agency - LA',
    address: '456 Sunset Blvd',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90210',
    phone: '(213) 555-0456',
    website: 'https://youragency.com/la',
    isActive: false,
    geoRelevanceScore: 78,
    localKeywords: [],
  },
];

export const useGeographicTargeting = () => {
  const [geographicTargeting, setGeographicTargeting] = useState<GeographicTargeting[]>([]);
  const [localKeywords, setLocalKeywords] = useState<LocalKeyword[]>([]);
  const [locationMetadata, setLocationMetadata] = useState<LocationMetadata | null>(null);
  const [localCitations, setLocalCitations] = useState<LocalCitation[]>([]);
  const [multiLocationProfiles, setMultiLocationProfiles] = useState<MultiLocationProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setGeographicTargeting(mockGeographicTargeting);
      setLocalKeywords(mockLocalKeywords);
      setLocationMetadata(mockLocationMetadata);
      setLocalCitations(mockLocalCitations);
      setMultiLocationProfiles(mockMultiLocationProfiles);
      setLoading(false);
    }, 1000);
  }, []);

  const addGeographicTarget = (target: GeographicTargeting) => {
    setGeographicTargeting(prev => [...prev, target]);
  };

  const updateGeographicTarget = (id: string, updates: Partial<GeographicTargeting>) => {
    setGeographicTargeting(prev => 
      prev.map(target => 
        target.id === id ? { ...target, ...updates } : target
      )
    );
  };

  const removeGeographicTarget = (id: string) => {
    setGeographicTargeting(prev => prev.filter(target => target.id !== id));
  };

  const generateLocalKeywords = (location: string) => {
    // Mock local keyword generation
    const baseKeywords = ['marketing agency', 'digital marketing', 'SEO services', 'content marketing'];
    const localVariants = baseKeywords.map(keyword => ({
      ...mockLocalKeywords[0],
      id: Math.random().toString(),
      keyword: `${keyword} ${location}`,
      geoRelevanceScore: Math.floor(Math.random() * 30) + 70,
      targetLocation: location,
    }));
    
    setLocalKeywords(prev => [...prev, ...localVariants]);
    return localVariants;
  };

  const generateLocationMetadata = (location: string) => {
    // Mock metadata generation
    const metadata: LocationMetadata = {
      altTextSuggestions: [
        `Marketing team in ${location}`,
        `${location} marketing services office`,
        `Digital marketing agency ${location}`,
      ],
      openGraphTags: {
        'og:locality': location.split(',')[0],
        'og:region': location.split(',')[1]?.trim() || 'CA',
        'og:country-name': 'USA',
      },
      titleTagSuggestions: [
        `Top Marketing Agency in ${location} | YourBrand`,
        `${location} Marketing Services | Local SEO Experts`,
        `Digital Marketing ${location} | Marketing Agency`,
      ],
      schemaMarkup: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'Your Marketing Agency',
        address: {
          '@type': 'PostalAddress',
          addressLocality: location.split(',')[0],
          addressRegion: location.split(',')[1]?.trim() || 'CA',
        },
      }),
      metaDescriptions: [
        `Leading marketing agency in ${location}. Expert local SEO, digital marketing, and content services.`,
        `${location} marketing services that drive results. Local SEO, PPC, and content marketing.`,
      ],
    };

    setLocationMetadata(metadata);
    return metadata;
  };

  const addMultiLocationProfile = (profile: MultiLocationProfile) => {
    setMultiLocationProfiles(prev => [...prev, profile]);
  };

  const updateMultiLocationProfile = (id: string, updates: Partial<MultiLocationProfile>) => {
    setMultiLocationProfiles(prev => 
      prev.map(profile => 
        profile.id === id ? { ...profile, ...updates } : profile
      )
    );
  };

  const calculateGeoRelevanceScore = (content: string, location: string) => {
    // Mock geo relevance scoring
    const locationMentions = (content.toLowerCase().match(new RegExp(location.toLowerCase(), 'g')) || []).length;
    const localKeywords = ['near me', 'local', 'nearby', 'in ' + location];
    const localKeywordMentions = localKeywords.reduce((count, keyword) => {
      return count + (content.toLowerCase().match(new RegExp(keyword.toLowerCase(), 'g')) || []).length;
    }, 0);
    
    const baseScore = Math.min(((locationMentions * 20) + (localKeywordMentions * 10)), 100);
    return Math.max(baseScore, 45); // Minimum score of 45
  };

  return {
    geographicTargeting,
    localKeywords,
    locationMetadata,
    localCitations,
    multiLocationProfiles,
    loading,
    addGeographicTarget,
    updateGeographicTarget,
    removeGeographicTarget,
    generateLocalKeywords,
    generateLocationMetadata,
    addMultiLocationProfile,
    updateMultiLocationProfile,
    calculateGeoRelevanceScore,
  };
};