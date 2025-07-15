import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, Minus, DollarSign, MousePointer, Eye, Target } from "lucide-react";
import { ChannelMetrics } from "@/types/analytics";

interface ChannelPerformanceProps {
  data: ChannelMetrics[];
}

export const ChannelPerformance = ({ data }: ChannelPerformanceProps) => {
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

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const maxRevenue = Math.max(...data.map(channel => channel.revenue));
  const maxImpressions = Math.max(...data.map(channel => channel.impressions));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {data.map((channel, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{channel.channel}</CardTitle>
                <div className="flex items-center space-x-1">
                  {getTrendIcon(channel.trend)}
                  <span className={`text-sm ${getTrendColor(channel.trend)}`}>
                    {channel.trend === 'up' ? '+' : channel.trend === 'down' ? '-' : ''}
                    {channel.trendPercentage.toFixed(1)}%
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Revenue</div>
                  <div className="text-xl font-bold">{formatCurrency(channel.revenue)}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">ROAS</div>
                  <div className="text-xl font-bold">{channel.roas.toFixed(1)}x</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Impressions</span>
                  <span>{formatNumber(channel.impressions)}</span>
                </div>
                <Progress value={(channel.impressions / maxImpressions) * 100} className="h-2" />
              </div>

              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="text-center">
                  <div className="text-muted-foreground">CTR</div>
                  <div className="font-medium">{channel.ctr.toFixed(2)}%</div>
                </div>
                <div className="text-center">
                  <div className="text-muted-foreground">CPC</div>
                  <div className="font-medium">${channel.cpc.toFixed(2)}</div>
                </div>
                <div className="text-center">
                  <div className="text-muted-foreground">Conv.</div>
                  <div className="font-medium">{channel.conversions}</div>
                </div>
              </div>

              <div className="pt-2 border-t">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Engagement</span>
                  <Badge variant="outline">{formatNumber(channel.engagement)}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Channel Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.map((channel, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-20 text-sm font-medium">{channel.channel}</div>
                <div className="flex-1 grid grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Eye className="h-4 w-4 text-blue-500" />
                    <span>{formatNumber(channel.impressions)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MousePointer className="h-4 w-4 text-green-500" />
                    <span>{formatNumber(channel.clicks)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-purple-500" />
                    <span>{channel.conversions}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-orange-500" />
                    <span>{formatCurrency(channel.revenue)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};