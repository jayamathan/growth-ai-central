import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, Target, Zap, BarChart3, Download } from "lucide-react";
import { UnifiedMetrics, ChannelMetrics } from "@/types/analytics";

interface UnifiedPerformanceDashboardProps {
  unifiedMetrics: UnifiedMetrics;
  channels: ChannelMetrics[];
  onExport: (format: string) => void;
}

export function UnifiedPerformanceDashboard({ unifiedMetrics, channels, onExport }: UnifiedPerformanceDashboardProps) {
  const totalRevenue = channels.reduce((sum, channel) => sum + channel.revenue, 0);
  const totalConversions = channels.reduce((sum, channel) => sum + channel.conversions, 0);
  const avgROAS = channels.reduce((sum, channel) => sum + channel.roas, 0) / channels.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Unified Performance Dashboard</h2>
          <p className="text-muted-foreground">Complete view of all channel performance and cross-channel metrics</p>
        </div>
        <Button onClick={() => onExport('pdf')} className="gap-2">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Unified Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Cross-Channel ROI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-foreground">{unifiedMetrics.unifiedROI.toFixed(1)}x</div>
              <Badge variant="secondary" className="gap-1">
                <TrendingUp className="h-3 w-3" />
                +12%
              </Badge>
            </div>
            <Progress value={unifiedMetrics.unifiedROI * 20} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Attribution Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-foreground">{unifiedMetrics.attributionScore}%</div>
              <Badge variant="secondary" className="gap-1">
                <Target className="h-3 w-3" />
                High
              </Badge>
            </div>
            <Progress value={unifiedMetrics.attributionScore} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Channel Synergy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-foreground">{unifiedMetrics.channelSynergy}%</div>
              <Badge variant="secondary" className="gap-1">
                <Zap className="h-3 w-3" />
                Strong
              </Badge>
            </div>
            <Progress value={unifiedMetrics.channelSynergy} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Touchpoint Efficiency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-foreground">{unifiedMetrics.touchpointEfficiency}%</div>
              <Badge variant="secondary" className="gap-1">
                <BarChart3 className="h-3 w-3" />
                Good
              </Badge>
            </div>
            <Progress value={unifiedMetrics.touchpointEfficiency} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Channel Performance Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Channel Performance Summary</CardTitle>
          <CardDescription>Consolidated view of all marketing channels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {channels.map((channel) => (
              <div key={channel.channel} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="font-medium">{channel.channel}</div>
                  <Badge variant={channel.trend === 'up' ? 'default' : channel.trend === 'down' ? 'destructive' : 'secondary'}>
                    {channel.trend === 'up' ? <TrendingUp className="h-3 w-3 mr-1" /> : 
                     channel.trend === 'down' ? <TrendingDown className="h-3 w-3 mr-1" /> : null}
                    {channel.trendPercentage > 0 ? '+' : ''}{channel.trendPercentage}%
                  </Badge>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div><span className="text-muted-foreground">Revenue:</span> ${channel.revenue.toLocaleString()}</div>
                  <div><span className="text-muted-foreground">Conversions:</span> {channel.conversions}</div>
                  <div><span className="text-muted-foreground">ROAS:</span> {channel.roas.toFixed(1)}x</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}