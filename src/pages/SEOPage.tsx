import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SEOOverview } from '@/components/seo/SEOOverview';
import { KeywordResearch } from '@/components/seo/KeywordResearch';
import { ContentOptimizer } from '@/components/seo/ContentOptimizer';
import { LocalSEO } from '@/components/seo/LocalSEO';
import { CompetitorAnalysis } from '@/components/seo/CompetitorAnalysis';
import { SEOAudit } from '@/components/seo/SEOAudit';
import { GeoOptimizationModule } from '@/components/seo/GeoOptimizationModule';
import { SEOBriefGenerator } from '@/components/seo/SEOBriefGenerator';
import { AIVisibilityTracker } from '@/components/seo/AIVisibilityTracker';
import { CompetitorGeoGapAnalysis } from '@/components/seo/CompetitorGeoGapAnalysis';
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
  const [activeTab, setActiveTab] = useState('overview');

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

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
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

        <Card>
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

        <Card>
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

        <Card>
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
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-9 lg:grid-cols-9">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="keywords" className="flex items-center gap-2">
            <Search className="w-4 h-4" />
            Keywords
          </TabsTrigger>
          <TabsTrigger value="content" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Content
          </TabsTrigger>
          <TabsTrigger value="geo" className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            GEO
          </TabsTrigger>
          <TabsTrigger value="brief" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Brief
          </TabsTrigger>
          <TabsTrigger value="ai" className="flex items-center gap-2">
            <Bot className="w-4 h-4" />
            AI Visibility
          </TabsTrigger>
          <TabsTrigger value="gaps" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Gaps
          </TabsTrigger>
          <TabsTrigger value="local" className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Local SEO
          </TabsTrigger>
          <TabsTrigger value="audit" className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Audit
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <SEOOverview />
        </TabsContent>

        <TabsContent value="keywords" className="space-y-4">
          <KeywordResearch />
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <ContentOptimizer />
        </TabsContent>

        <TabsContent value="geo" className="space-y-4">
          <GeoOptimizationModule />
        </TabsContent>

        <TabsContent value="brief" className="space-y-4">
          <SEOBriefGenerator />
        </TabsContent>

        <TabsContent value="ai" className="space-y-4">
          <AIVisibilityTracker />
        </TabsContent>

        <TabsContent value="gaps" className="space-y-4">
          <CompetitorGeoGapAnalysis />
        </TabsContent>

        <TabsContent value="local" className="space-y-4">
          <LocalSEO />
        </TabsContent>

        <TabsContent value="competitors" className="space-y-4">
          <CompetitorAnalysis />
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <SEOAudit />
        </TabsContent>
      </Tabs>
    </div>
  );
}