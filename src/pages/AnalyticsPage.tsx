import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { AnalyticsOverviewComponent } from "@/components/analytics/AnalyticsOverview";
import { ChannelPerformance } from "@/components/analytics/ChannelPerformance";
import { ContentAnalytics } from "@/components/analytics/ContentAnalytics";
import { AudienceInsights } from "@/components/analytics/AudienceInsights";
import { CompetitorIntelligence } from "@/components/analytics/CompetitorIntelligence";
import { PredictiveAnalytics } from "@/components/analytics/PredictiveAnalytics";
import { ABTestInsightsBot } from "@/components/analytics/ABTestInsightsBot";
import { SmartRecommendationsEngine } from "@/components/analytics/SmartRecommendationsEngine";
import { AnomalyDetection } from "@/components/analytics/AnomalyDetection";
import { UnifiedPerformanceDashboard } from "@/components/analytics/UnifiedPerformanceDashboard";
import { CrossChannelAttribution } from "@/components/analytics/CrossChannelAttribution";
import { ConversationalAnalyticsBot } from "@/components/analytics/ConversationalAnalyticsBot";
import { FilterControls, FilterState } from "@/components/analytics/FilterControls";
import { WidgetCustomizer, WidgetConfig } from "@/components/analytics/WidgetCustomizer";
import { FeatureIntroCard } from "@/components/shared/FeatureIntroCard";
import { useAnalytics } from "@/hooks/useAnalytics";
import { RefreshCw, Download, Settings, BarChart3 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const AnalyticsPage = () => {
  const { 
    overview, 
    channels, 
    content, 
    audience, 
    competitors, 
    predictions, 
    recommendations,
    abTests,
    smartRecommendations,
    anomalies,
    anomalySettings,
    isLoading, 
    refreshData,
    exportReport
  } = useAnalytics();

  const [activeTab, setActiveTab] = useState("overview");
  const [filters, setFilters] = useState<FilterState>({
    dateRange: { from: undefined, to: undefined },
    channels: [],
    campaigns: []
  });
  const [showWidgetCustomizer, setShowWidgetCustomizer] = useState(false);
  const [widgets, setWidgets] = useState<WidgetConfig[]>([
    { id: 'overview', title: 'Overview Metrics', enabled: true, order: 0, size: 'large' },
    { id: 'channels', title: 'Channel Performance', enabled: true, order: 1, size: 'large' }
  ]);

  const availableChannels = ['LinkedIn', 'Instagram', 'Twitter/X', 'Email', 'Blog/SEO', 'SMS', 'Paid Search', 'Display Ads'];
  const availableCampaigns = ['Q4 Brand Campaign', 'Product Launch 2024', 'Holiday Sales'];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Omnichannel Intelligence</h1>
          <p className="text-muted-foreground">
            Unified analytics and AI-powered insights across all channels
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={refreshData}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={() => exportReport('pdf')}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      <FeatureIntroCard
        title="Analytics Platform"
        description="Get comprehensive insights into your marketing performance across all channels with AI-powered analytics and predictive intelligence."
        features={[
          "Cross-channel Performance Tracking",
          "AI-Powered Insights & Predictions",
          "Real-time Anomaly Detection",
          "Conversational Data Queries",
          "A/B Testing & Optimization",
          "Competitor Intelligence",
          "Audience Segmentation",
          "Custom Dashboards"
        ]}
        benefits={[
          "Make data-driven decisions with unified cross-channel metrics",
          "Identify growth opportunities through predictive analytics",
          "Catch performance issues early with anomaly detection",
          "Save time with natural language data queries",
          "Optimize campaigns through advanced A/B testing",
          "Stay ahead of competition with intelligence monitoring"
        ]}
        icon={BarChart3}
        variant="info"
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TooltipProvider>
          <TabsList className="grid w-full grid-cols-9">
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="overview">Overview</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>High-level dashboard showing unified metrics across all your marketing channels</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="channels">Channels</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Performance analysis for each marketing channel: social media, email, paid ads, and organic</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="content">Content</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Content performance metrics including engagement, reach, and conversion rates</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="audience">Audience</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Audience insights including demographics, behavior patterns, and segmentation</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="competitors">Competitors</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Competitive intelligence monitoring competitor performance and market positioning</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="ai">AI Insights</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>AI-powered predictive analytics and personalized recommendations for optimization</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="abtest">A/B Tests</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>A/B testing insights with statistical significance and optimization recommendations</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="recommendations">Smart Rec</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>AI-driven recommendations engine for content, timing, and audience targeting</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="anomalies">Anomalies</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Automatic anomaly detection to identify performance issues and opportunities</p>
              </TooltipContent>
            </Tooltip>
          </TabsList>
        </TooltipProvider>

        <TabsContent value="overview" className="space-y-4">
          <AnalyticsOverviewComponent data={overview} />
        </TabsContent>

        <TabsContent value="channels" className="space-y-4">
          <ChannelPerformance data={channels} />
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <ContentAnalytics data={content} />
        </TabsContent>

        <TabsContent value="audience" className="space-y-4">
          <AudienceInsights data={audience} />
        </TabsContent>

        <TabsContent value="competitors" className="space-y-4">
          <CompetitorIntelligence data={competitors} />
        </TabsContent>

        <TabsContent value="ai" className="space-y-4">
          <PredictiveAnalytics predictions={predictions} recommendations={recommendations} />
        </TabsContent>

        <TabsContent value="abtest" className="space-y-4">
          <ABTestInsightsBot abTests={abTests} />
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <SmartRecommendationsEngine recommendations={smartRecommendations} />
        </TabsContent>

        <TabsContent value="anomalies" className="space-y-4">
          <AnomalyDetection anomalies={anomalies} settings={anomalySettings} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsPage;