import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { SEODashboard } from '@/components/seo/SEODashboard';
import { KeywordResearch } from '@/components/seo/KeywordResearch';
import { ContentOptimizer } from '@/components/seo/ContentOptimizer';
import { LocalSEO } from '@/components/seo/LocalSEO';
import { GenerativeEngineOptimization } from '@/components/seo/GenerativeEngineOptimization';
import { SEOAudit } from '@/components/seo/SEOAudit';
import { SEOBriefGenerator } from '@/components/seo/SEOBriefGenerator';
import { AIVisibilityTracker } from '@/components/seo/AIVisibilityTracker';
import { FeatureIntroCard } from '@/components/shared/FeatureIntroCard';
import { useSEOData } from '@/hooks/useSEOData';
import { 
  Search, 
  FileText, 
  MapPin, 
  Users, 
  CheckCircle, 
  TrendingUp,
  Target,
  Globe,
  Bot,
  BarChart3
} from 'lucide-react';

export default function SEOPage() {
  const { auditResult, performanceMetrics, loading } = useSEOData();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">SEO Optimization</h1>
          <p className="text-muted-foreground">
            Optimize your content for search engines and improve your rankings
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="gap-2">
            <Globe className="w-4 h-4" />
            Overall Score: {auditResult?.overallScore || 0}/100
          </Badge>
          <Badge variant="outline" className="gap-2">
            <TrendingUp className="w-4 h-4" />
            Traffic: {performanceMetrics?.organicTraffic.toLocaleString() || 0}
          </Badge>
        </div>
      </div>

      <FeatureIntroCard
        title="SEO Optimization Suite"
        description="Comprehensive SEO tools powered by AI to improve your search rankings and drive organic traffic across traditional and generative search engines."
        features={[
          "Real-time SEO Audits",
          "AI Keyword Research",
          "Content Optimization",
          "Local SEO Management",
          "Generative Engine Optimization",
          "Technical SEO Analysis",
          "Competitor Monitoring",
          "AI Content Briefs"
        ]}
        benefits={[
          "Improve search rankings with data-driven optimization",
          "Discover high-value keywords with AI-powered research",
          "Create SEO-optimized content that ranks higher",
          "Dominate local search results with geo-targeting",
          "Prepare for the future of AI-powered search",
          "Fix technical issues that hurt your rankings"
        ]}
        icon={Search}
        variant="success"
      />

      {/* Quick Stats */}
      <TooltipProvider>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Card className="cursor-help">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg. Ranking</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{performanceMetrics?.averageRanking || 0}</div>
                  <p className="text-xs text-muted-foreground">
                    Position in search results
                  </p>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p>Average ranking position across all tracked keywords. Lower numbers mean better rankings (position 1 is best).</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Card className="cursor-help">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Keywords Improved</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{performanceMetrics?.keywordMovement.improved || 0}</div>
                  <p className="text-xs text-muted-foreground">
                    +{performanceMetrics?.keywordMovement.improved || 0} this month
                  </p>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p>Number of keywords that have improved their ranking positions this month through your SEO efforts.</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Card className="cursor-help">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Click-Through Rate</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{performanceMetrics?.clickThroughRate || 0}%</div>
                  <p className="text-xs text-muted-foreground">
                    From search results
                  </p>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p>Percentage of users who click on your website links when they appear in search results. Higher rates indicate more compelling titles and descriptions.</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Card className="cursor-help">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Featured Snippets</CardTitle>
                  <Search className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{performanceMetrics?.featuredSnippets || 0}</div>
                  <p className="text-xs text-muted-foreground">
                    Position zero rankings
                  </p>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p>Number of featured snippets (position 0) your content appears in. These are the highlighted boxes that appear at the top of search results.</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TooltipProvider>
          <TabsList className="grid w-full grid-cols-7">
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Overview of your SEO performance with health scores, metrics, and top keywords</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="keywords">Keywords</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>AI-powered keyword research and tracking to discover opportunities and monitor rankings</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="content">Content</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Optimize your content for search engines with AI suggestions and on-page SEO analysis</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="local">Local SEO</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Optimize for local search results and manage your Google Business Profile</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="geo">GEO</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Generative Engine Optimization - prepare for AI-powered search engines like ChatGPT and Bard</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="brief">Brief</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>AI-generated SEO briefs and content strategies for your target keywords</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="audit">Audit</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Comprehensive technical SEO audit to identify and fix issues affecting your rankings</p>
              </TooltipContent>
            </Tooltip>
          </TabsList>
        </TooltipProvider>

        <TabsContent value="dashboard" className="space-y-4">
          <SEODashboard />
        </TabsContent>

        <TabsContent value="keywords" className="space-y-4">
          <KeywordResearch />
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <ContentOptimizer />
        </TabsContent>

        <TabsContent value="local" className="space-y-6">
          <LocalSEO />
        </TabsContent>

        <TabsContent value="geo" className="space-y-6">
          <GenerativeEngineOptimization />
        </TabsContent>

        <TabsContent value="brief" className="space-y-4">
          <SEOBriefGenerator />
        </TabsContent>

        <TabsContent value="ai" className="space-y-4">
          <AIVisibilityTracker />
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <SEOAudit />
        </TabsContent>
      </Tabs>
    </div>
  );
}