import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MetricsCard } from "@/components/shared/MetricsCard";
import { PerformanceChart } from "@/components/shared/PerformanceChart";
import { FeatureIntroCard } from "@/components/shared/FeatureIntroCard";
import { useUnifiedAnalytics } from "@/hooks/useUnifiedAnalytics";
import { useEngagement } from "@/hooks/useEngagement";
import { 
  PenTool, 
  Calendar, 
  BarChart3, 
  TrendingUp, 
  Users,
  DollarSign,
  Eye,
  Target,
  Mail,
  Search,
  MessageCircle,
  Activity,
  AlertCircle,
  CheckCircle,
  Clock,
  Home
} from "lucide-react";
import { Link } from "react-router-dom";

const DashboardHome = () => {
  const { metrics, recentContent, recentActivity, loading } = useUnifiedAnalytics();
  const { summary: engagementSummary } = useEngagement();

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-4">
                <div className="h-16 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>
        <p className="text-muted-foreground mt-2">
          Here's what's happening with your marketing today
        </p>
      </div>

      <FeatureIntroCard
        title="AI Marketing Command Center"
        description="Your unified hub for AI-powered marketing automation, analytics, and optimization across all channels."
        features={[
          "Unified Analytics Dashboard",
          "AI Content Generation",
          "SEO Optimization Suite",
          "Campaign Automation",
          "Social Media Management",
          "Email Marketing",
          "CRM Integration",
          "Performance Tracking"
        ]}
        benefits={[
          "Save hours daily with AI-powered content creation",
          "Increase ROI through data-driven optimization",
          "Scale your marketing efforts across all channels",
          "Make smarter decisions with unified analytics",
          "Automate repetitive tasks to focus on strategy",
          "Improve engagement with personalized campaigns"
        ]}
        icon={Home}
        variant="default"
      />

      {/* Unified Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          title="Total Revenue"
          value={`$${(metrics.totalRevenue / 1000).toFixed(1)}K`}
          change={metrics.revenueGrowth}
          icon={DollarSign}
          trend={metrics.revenueGrowth > 0 ? 'up' : 'down'}
        />
        <MetricsCard
          title="Total Conversions"
          value={metrics.totalConversions}
          change={15.2}
          icon={Target}
          trend="up"
        />
        <MetricsCard
          title="Engagement Rate"
          value={`${metrics.engagementRate.toFixed(1)}%`}
          change={8.3}
          icon={MessageCircle}
          trend="up"
        />
        <MetricsCard
          title="Email Open Rate"
          value={`${metrics.emailOpenRate.toFixed(1)}%`}
          change={5.7}
          icon={Mail}
          trend="up"
        />
      </div>

      {/* Performance Overview */}
      <div className="grid md:grid-cols-2 gap-6">
        <PerformanceChart
          title="Channel Performance"
          icon={BarChart3}
          metrics={[
            { name: 'Content Engagement', value: 87, target: 85, trend: 'up', trendValue: 8.3 },
            { name: 'SEO Score', value: metrics.seoScore, target: 90, trend: 'up', trendValue: 15.3 },
            { name: 'Social Reach', value: 76, target: 80, trend: 'stable', trendValue: 1.2 },
            { name: 'Email Performance', value: metrics.emailOpenRate, target: 70, trend: 'up', trendValue: 5.7 },
          ]}
        />
        
        <Card className="bg-gradient-card border-0 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Engagement Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Total Engagements</span>
                <span className="font-medium">{engagementSummary.totalEngagements}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Average Score</span>
                <span className="font-medium">{engagementSummary.averageScore.toFixed(1)}/100</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Top Channel</span>
                <Badge variant="secondary">{engagementSummary.topChannel}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">High Impact</span>
                <span className="font-medium text-brand-success">{engagementSummary.highImpactCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Follow-ups Needed</span>
                <span className="font-medium text-brand-warning">{engagementSummary.followUpCount}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <Link to="/dashboard/campaigns">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Launch Campaign</CardTitle>
              <PenTool className="h-4 w-4 text-brand-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Create</div>
              <p className="text-xs text-muted-foreground">Email, Social & Content campaigns</p>
            </CardContent>
          </Link>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <Link to="/dashboard/calendar">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Scheduled Posts</CardTitle>
              <Calendar className="h-4 w-4 text-brand-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{recentContent.filter(c => c.status === 'scheduled').length}</div>
              <p className="text-xs text-muted-foreground">This week</p>
            </CardContent>
          </Link>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <Link to="/dashboard/analytics">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Engagement</CardTitle>
              <TrendingUp className="h-4 w-4 text-brand-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+{engagementSummary.trendPercentage}%</div>
              <p className="text-xs text-muted-foreground">vs last month</p>
            </CardContent>
          </Link>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <Link to="/dashboard/seo">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">SEO Score</CardTitle>
              <Search className="h-4 w-4 text-brand-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.seoScore}/100</div>
              <p className="text-xs text-muted-foreground">Optimization score</p>
            </CardContent>
          </Link>
        </Card>
      </div>

      {/* Recent Content */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Content</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentContent.slice(0, 5).map((content) => (
                <div key={content.id} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <Badge variant="outline" className="text-xs capitalize">{content.type}</Badge>
                      <Badge 
                        variant={
                          content.status === 'published' ? 'default' : 
                          content.status === 'scheduled' ? 'secondary' : 'outline'
                        } 
                        className="text-xs"
                      >
                        {content.status}
                      </Badge>
                    </div>
                    <div className="text-sm font-medium truncate">{content.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {content.performance.views} views • {content.performance.engagement} engagements
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.slice(0, 6).map((activity) => {
                const getActivityIcon = () => {
                  switch (activity.type) {
                    case 'content_published':
                      return <CheckCircle className="h-4 w-4 text-brand-success" />;
                    case 'campaign_launched':
                      return <Mail className="h-4 w-4 text-brand-primary" />;
                    case 'lead_generated':
                      return <Users className="h-4 w-4 text-brand-warning" />;
                    case 'seo_improvement':
                      return <TrendingUp className="h-4 w-4 text-brand-success" />;
                    case 'engagement_spike':
                      return <MessageCircle className="h-4 w-4 text-brand-primary" />;
                    default:
                      return <Clock className="h-4 w-4 text-muted-foreground" />;
                  }
                };

                return (
                  <div key={activity.id} className="flex items-start gap-4">
                    <div className="mt-0.5">{getActivityIcon()}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-medium">{activity.title}</p>
                        <Badge 
                          variant={
                            activity.impact === 'high' ? 'default' : 
                            activity.impact === 'medium' ? 'secondary' : 'outline'
                          }
                          className="text-xs"
                        >
                          {activity.impact}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                      <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardHome;