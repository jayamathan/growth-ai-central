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

// Geographic Targeting interfaces (for Local SEO)
export interface GeographicTargeting {
  id: string;
  city: string;
  state: string;
  zipCode: string;
  region: string;
  country: string;
  radius: number;
  population: number;
  isActive: boolean;
}

export interface LocalKeyword extends SEOKeyword {
  geoRelevanceScore: number;
  localIntent: number;
  targetLocation: string;
  nearMeVariants: string[];
  localCompetition: 'low' | 'medium' | 'high';
}

// Generative Engine Optimization interfaces
export interface GenerativeEngineOptimization {
  id: string;
  brandName: string;
  targetKeywords: string[];
  aiSearchVisibility: AISearchVisibility;
  conversationalOptimization: ConversationalOptimization;
  sourceCredibility: SourceCredibility;
  lastUpdated: Date;
}

export interface AISearchVisibility {
  chatGPTMentions: number;
  claudeMentions: number;
  perplexityMentions: number;
  bingChatMentions: number;
  bardMentions: number;
  overallVisibilityScore: number;
  mentionContext: MentionContext[];
}

export interface MentionContext {
  platform: 'ChatGPT' | 'Claude' | 'Perplexity' | 'Bing Chat' | 'Bard';
  query: string;
  mentionType: 'direct' | 'indirect' | 'referenced';
  sentiment: 'positive' | 'neutral' | 'negative';
  context: string;
  sourceLinks: string[];
  timestamp: Date;
}

export interface ConversationalOptimization {
  faqStructure: FAQStructure[];
  questionAnswerPairs: QuestionAnswerPair[];
  conversationalKeywords: string[];
  naturalLanguageQueries: string[];
  optimizationScore: number;
}

export interface FAQStructure {
  question: string;
  answer: string;
  keywords: string[];
  aiRelevanceScore: number;
}

export interface QuestionAnswerPair {
  question: string;
  answer: string;
  variations: string[];
  category: string;
  priority: 'high' | 'medium' | 'low';
}

export interface SourceCredibility {
  authorityScore: number;
  trustSignals: TrustSignal[];
  citations: SourceCitation[];
  expertiseMarkers: ExpertiseMarker[];
  credibilityFactors: CredibilityFactor[];
}

export interface TrustSignal {
  type: 'about_page' | 'contact_info' | 'privacy_policy' | 'terms_of_service' | 'ssl_certificate';
  status: 'present' | 'missing' | 'needs_improvement';
  impact: 'high' | 'medium' | 'low';
}

export interface SourceCitation {
  url: string;
  title: string;
  domain: string;
  authorityScore: number;
  relevanceScore: number;
  lastChecked: Date;
}

export interface ExpertiseMarker {
  type: 'author_bio' | 'credentials' | 'experience' | 'testimonials' | 'case_studies';
  description: string;
  strength: 'strong' | 'moderate' | 'weak';
}

export interface CredibilityFactor {
  factor: string;
  score: number;
  description: string;
  recommendations: string[];
}

export interface LocationMetadata {
  altTextSuggestions: string[];
  openGraphTags: { [key: string]: string };
  titleTagSuggestions: string[];
  schemaMarkup: string;
  metaDescriptions: string[];
}

export interface LocalCitation {
  id: string;
  name: string;
  url: string;
  category: string;
  domainAuthority: number;
  priority: 'high' | 'medium' | 'low';
  status: 'claimed' | 'unclaimed' | 'inconsistent';
  relevanceScore: number;
}

export interface MultiLocationProfile {
  id: string;
  businessName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  website: string;
  isActive: boolean;
  geoRelevanceScore: number;
  localKeywords: LocalKeyword[];
}

// SEO Brief Generator interfaces
export interface SEOBrief {
  id: string;
  topic: string;
  primaryKeyword: string;
  h1Suggestions: string[];
  headingStructure: BriefHeadingStructure[];
  metaDescription: string;
  targetWordCount: number;
  primaryKeywords: string[];
  secondaryKeywords: string[];
  semanticKeywords: string[];
  geoFactors?: GeoFactors;
  readabilityScore: number;
  seoScore: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface BriefHeadingStructure {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  suggestion: string;
  keywords: string[];
  isRequired: boolean;
}

export interface GeoFactors {
  targetLocation: string;
  localKeywords: string[];
  locationSpecificH2s: string[];
  localBusinessMentions: string[];
  nearMeVariations: string[];
}

// AI Visibility Tracker interfaces
export interface AIVisibilityMetrics {
  id: string;
  brandName: string;
  keywords: string[];
  gptVisibility: GPTVisibilityData;
  sgeVisibility: SGEVisibilityData;
  localPackVisibility: LocalPackVisibilityData;
  aiSnippetOptimization: AISnippetSuggestion[];
  lastScanned: Date;
  nextScan: Date;
  alertSettings: VisibilityAlertSettings;
}

export interface GPTVisibilityData {
  isFeatured: boolean;
  mentions: number;
  context: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  sourceLinks: string[];
  lastUpdated: Date;
}

export interface SGEVisibilityData {
  isInResults: boolean;
  position: number;
  snippetText: string;
  sourceUrl: string;
  confidenceScore: number;
  lastSeen: Date;
}

export interface LocalPackVisibilityData {
  isInPack: boolean;
  position?: number;
  mapVisibility: boolean;
  reviewsCount: number;
  rating: number;
  lastUpdated: Date;
}

export interface AISnippetSuggestion {
  id: string;
  type: 'structured_data' | 'intro_optimization' | 'faq_addition' | 'schema_markup';
  title: string;
  description: string;
  implementation: string;
  impact: 'high' | 'medium' | 'low';
  priority: number;
}

export interface VisibilityAlertSettings {
  emailNotifications: boolean;
  rankingDropThreshold: number;
  visibilityLossAlert: boolean;
  newMentionAlert: boolean;
  scanFrequency: 'daily' | 'weekly' | 'monthly';
}

// Competitor GEO Gap Analysis interfaces
export interface CompetitorGeoGap {
  id: string;
  competitorDomains: string[];
  targetRegion: string;
  analysis: GeoGapAnalysis;
  recommendations: GapRecommendation[];
  createdAt: Date;
  lastUpdated: Date;
}

export interface GeoGapAnalysis {
  totalGaps: number;
  highOpportunityGaps: GeoKeywordGap[];
  mediumOpportunityGaps: GeoKeywordGap[];
  lowOpportunityGaps: GeoKeywordGap[];
  competitorOverlap: CompetitorOverlap[];
}

export interface GeoKeywordGap {
  keyword: string;
  searchVolume: number;
  localIntentScore: number;
  competitorRankings: CompetitorRanking[];
  userRanking?: number;
  opportunity: 'high' | 'medium' | 'low';
  difficulty: number;
  contentSuggestion: string;
  estimatedTraffic: number;
}

export interface CompetitorRanking {
  domain: string;
  position: number;
  url: string;
  title: string;
  metaDescription: string;
}

export interface CompetitorOverlap {
  competitor: string;
  sharedKeywords: number;
  uniqueKeywords: number;
  overlapPercentage: number;
  strongerIn: string[];
  weakerIn: string[];
}

export interface GapRecommendation {
  id: string;
  type: 'content_creation' | 'page_optimization' | 'local_citation' | 'schema_markup';
  title: string;
  description: string;
  keywords: string[];
  estimatedImpact: number;
  difficulty: 'easy' | 'medium' | 'hard';
  priority: number;
  actionItems: string[];
}