import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, Eye, Heart, Target, Award, Users } from "lucide-react";
import { AnalyticsOverview } from "@/types/analytics";

interface AnalyticsOverviewProps {
  data: AnalyticsOverview;
}

export const AnalyticsOverviewComponent = ({ data }: AnalyticsOverviewProps) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(num);
  };

  const TrendIcon = ({ value }: { value: number }) => {
    return value > 0 ? (
      <TrendingUp className="h-4 w-4 text-green-500" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-500" />
    );
  };

  const metrics = [
    {
      title: "Total Revenue",
      value: formatCurrency(data.totalRevenue),
      trend: data.trends.revenue,
      icon: DollarSign,
      color: "text-green-600"
    },
    {
      title: "Total Impressions",
      value: formatNumber(data.totalImpressions),
      trend: data.trends.engagement,
      icon: Eye,
      color: "text-blue-600"
    },
    {
      title: "Total Engagement",
      value: formatNumber(data.totalEngagement),
      trend: data.trends.engagement,
      icon: Heart,
      color: "text-pink-600"
    },
    {
      title: "Total Conversions",
      value: formatNumber(data.totalConversions),
      trend: data.trends.conversions,
      icon: Target,
      color: "text-purple-600"
    },
    {
      title: "Average ROAS",
      value: `${data.averageRoas.toFixed(1)}x`,
      trend: data.trends.roas,
      icon: Award,
      color: "text-orange-600"
    },
    {
      title: "Audience Growth",
      value: `${data.audienceGrowth.toFixed(1)}%`,
      trend: data.audienceGrowth,
      icon: Users,
      color: "text-cyan-600"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <TrendIcon value={metric.trend} />
                <span className={metric.trend > 0 ? "text-green-600" : "text-red-600"}>
                  {metric.trend > 0 ? "+" : ""}{metric.trend.toFixed(1)}%
                </span>
                <span>from last period</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Performance Highlights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Top Channel</span>
              <Badge variant="secondary">{data.topChannel}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Top Content</span>
              <Badge variant="outline" className="max-w-[200px] truncate">
                {data.topContent}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Market Position</span>
              <Badge variant="default">#{data.competitorPosition}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">AI Optimization Score</span>
              <div className="flex items-center space-x-2">
                <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full"
                    style={{ width: `${data.aiScore}%` }}
                  />
                </div>
                <span className="text-sm font-medium">{data.aiScore}/100</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <button className="w-full p-3 text-left border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="font-medium">Review AI Recommendations</div>
              <div className="text-sm text-muted-foreground">5 new optimization suggestions</div>
            </button>
            <button className="w-full p-3 text-left border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="font-medium">Analyze Competitor Activity</div>
              <div className="text-sm text-muted-foreground">2 competitors gained market share</div>
            </button>
            <button className="w-full p-3 text-left border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="font-medium">Check Anomalies</div>
              <div className="text-sm text-muted-foreground">1 performance alert detected</div>
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};