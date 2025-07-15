import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, Users, Globe, AlertTriangle, CheckCircle } from "lucide-react";
import { CompetitorData } from "@/types/analytics";

interface CompetitorIntelligenceProps {
  data: CompetitorData[];
}

export const CompetitorIntelligence = ({ data }: CompetitorIntelligenceProps) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getMarketShareColor = (share: number) => {
    if (share > 15) return 'text-red-600';
    if (share > 10) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getEngagementColor = (engagement: number) => {
    if (engagement > 7) return 'text-green-600';
    if (engagement > 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {data.map((competitor, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{competitor.name}</CardTitle>
                  <div className="text-sm text-muted-foreground">{competitor.domain}</div>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${getMarketShareColor(competitor.marketShare)}`}>
                    {competitor.marketShare.toFixed(1)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Market Share</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-lg font-semibold">{formatNumber(competitor.estimatedTraffic)}</div>
                  <div className="text-sm text-muted-foreground">Est. Traffic</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold">{formatNumber(competitor.socialFollowers)}</div>
                  <div className="text-sm text-muted-foreground">Followers</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Engagement Rate</span>
                  <span className={getEngagementColor(competitor.engagement)}>
                    {competitor.engagement.toFixed(1)}%
                  </span>
                </div>
                <Progress value={competitor.engagement * 10} className="h-2" />
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground mb-1">Content Volume</div>
                  <div className="font-medium">{competitor.contentVolume}/month</div>
                </div>
                <div>
                  <div className="text-muted-foreground mb-1">Keyword Overlap</div>
                  <div className="font-medium">{competitor.keywordOverlap}%</div>
                </div>
              </div>

              <div className="pt-2 border-t space-y-2">
                <div>
                  <div className="text-sm font-medium mb-1 flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                    Strengths
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {competitor.strengths.slice(0, 2).map((strength, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {strength}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium mb-1 flex items-center">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mr-1" />
                    Weaknesses
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {competitor.weaknesses.slice(0, 2).map((weakness, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {weakness}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Competitive Landscape</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {data.length}
                </div>
                <div className="text-sm text-muted-foreground">Tracked Competitors</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {data.reduce((avg, comp) => avg + comp.engagement, 0) / data.length}%
                </div>
                <div className="text-sm text-muted-foreground">Avg Engagement</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {formatNumber(data.reduce((sum, comp) => sum + comp.estimatedTraffic, 0))}
                </div>
                <div className="text-sm text-muted-foreground">Total Traffic</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-sm font-medium">Market Position Comparison</div>
              {data.map((competitor, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium">#{index + 1}</span>
                    </div>
                    <div>
                      <div className="font-medium">{competitor.name}</div>
                      <div className="text-sm text-muted-foreground">{competitor.domain}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{competitor.marketShare.toFixed(1)}%</div>
                    <div className="text-sm text-muted-foreground">market share</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Opportunities & Threats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-sm font-medium mb-3 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-2" />
                Opportunities
              </div>
              <div className="space-y-2">
                {data.flatMap(comp => comp.opportunities).slice(0, 5).map((opportunity, index) => (
                  <div key={index} className="p-2 rounded-lg border bg-green-50">
                    <div className="text-sm">{opportunity}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-sm font-medium mb-3 flex items-center">
                <TrendingDown className="h-4 w-4 text-red-500 mr-2" />
                Competitive Threats
              </div>
              <div className="space-y-2">
                {data.flatMap(comp => comp.strengths).slice(0, 5).map((threat, index) => (
                  <div key={index} className="p-2 rounded-lg border bg-red-50">
                    <div className="text-sm">{threat}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};