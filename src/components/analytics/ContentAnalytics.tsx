import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Eye, Heart, Share2, MessageCircle, Target, ExternalLink } from "lucide-react";
import { ContentPerformance } from "@/types/analytics";

interface ContentAnalyticsProps {
  data: ContentPerformance[];
}

export const ContentAnalytics = ({ data }: ContentAnalyticsProps) => {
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'blog':
        return 'bg-blue-100 text-blue-800';
      case 'social':
        return 'bg-green-100 text-green-800';
      case 'email':
        return 'bg-purple-100 text-purple-800';
      case 'video':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const sortedData = [...data].sort((a, b) => b.overallScore - a.overallScore);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {sortedData.map((content, index) => (
          <Card key={content.contentId} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-base line-clamp-2 mb-2">
                    {content.title}
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge className={getTypeColor(content.type)}>
                      {content.type}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {content.platform}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${getScoreColor(content.overallScore)}`}>
                    {content.overallScore}
                  </div>
                  <div className="text-xs text-muted-foreground">Score</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">Views</div>
                  <div className="font-semibold">{formatNumber(content.views)}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">Revenue</div>
                  <div className="font-semibold">{formatCurrency(content.revenue)}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Engagement</span>
                  <span>{formatNumber(content.engagement)}</span>
                </div>
                <Progress value={(content.engagement / content.views) * 100} className="h-2" />
              </div>

              <div className="grid grid-cols-4 gap-1 text-center">
                <div className="flex flex-col items-center">
                  <Eye className="h-4 w-4 text-blue-500 mb-1" />
                  <span className="text-xs">{formatNumber(content.views)}</span>
                </div>
                <div className="flex flex-col items-center">
                  <Share2 className="h-4 w-4 text-green-500 mb-1" />
                  <span className="text-xs">{content.shares}</span>
                </div>
                <div className="flex flex-col items-center">
                  <MessageCircle className="h-4 w-4 text-purple-500 mb-1" />
                  <span className="text-xs">{content.comments}</span>
                </div>
                <div className="flex flex-col items-center">
                  <Target className="h-4 w-4 text-orange-500 mb-1" />
                  <span className="text-xs">{content.conversions}</span>
                </div>
              </div>

              <div className="pt-2 border-t">
                <div className="flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    {new Date(content.publishedDate).toLocaleDateString()}
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Content Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {formatNumber(data.reduce((sum, item) => sum + item.views, 0))}
                </div>
                <div className="text-sm text-muted-foreground">Total Views</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {formatNumber(data.reduce((sum, item) => sum + item.engagement, 0))}
                </div>
                <div className="text-sm text-muted-foreground">Total Engagement</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {formatCurrency(data.reduce((sum, item) => sum + item.revenue, 0))}
                </div>
                <div className="text-sm text-muted-foreground">Total Revenue</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-sm font-medium">Content Type Performance</div>
              {['blog', 'social', 'email', 'video'].map(type => {
                const typeData = data.filter(item => item.type === type);
                if (typeData.length === 0) return null;
                
                const avgScore = typeData.reduce((sum, item) => sum + item.overallScore, 0) / typeData.length;
                const totalRevenue = typeData.reduce((sum, item) => sum + item.revenue, 0);
                
                return (
                  <div key={type} className="flex items-center justify-between p-2 rounded-lg border">
                    <div className="flex items-center space-x-3">
                      <Badge className={getTypeColor(type)}>
                        {type}
                      </Badge>
                      <span className="text-sm">{typeData.length} items</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className={`font-medium ${getScoreColor(avgScore)}`}>
                        {avgScore.toFixed(0)} avg score
                      </span>
                      <span className="text-muted-foreground">
                        {formatCurrency(totalRevenue)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};