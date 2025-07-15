import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Users, TrendingUp, Globe, Clock } from "lucide-react";
import { AudienceInsight } from "@/types/analytics";

interface AudienceInsightsProps {
  data: AudienceInsight[];
}

export const AudienceInsights = ({ data }: AudienceInsightsProps) => {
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

  if (data.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-48">
          <div className="text-center">
            <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No audience data available</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const segment = data[0]; // For demo, showing first segment

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Audience Size
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(segment.size)}</div>
            <div className="text-sm text-muted-foreground">Total reach</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Engagement Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{segment.engagement.toFixed(1)}%</div>
            <div className="text-sm text-muted-foreground">Average engagement</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Conversion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{segment.conversionRate.toFixed(1)}%</div>
            <div className="text-sm text-muted-foreground">Average conversion</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Lifetime Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(segment.ltv)}</div>
            <div className="text-sm text-muted-foreground">Average LTV</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Demographics</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="text-sm font-medium mb-3">Age Distribution</div>
              <div className="space-y-2">
                {segment.demographics.age.map((age, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm">{age.range}</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={age.percentage} className="w-20 h-2" />
                      <span className="text-sm text-muted-foreground w-10 text-right">
                        {age.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-medium mb-3">Gender Distribution</div>
              <div className="space-y-2">
                {segment.demographics.gender.map((gender, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm">{gender.type}</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={gender.percentage} className="w-20 h-2" />
                      <span className="text-sm text-muted-foreground w-10 text-right">
                        {gender.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="h-5 w-5" />
              <span>Geographic Distribution</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {segment.demographics.location.map((location, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded-lg border">
                  <span className="text-sm font-medium">{location.country}</span>
                  <div className="flex items-center space-x-2">
                    <Progress value={location.percentage} className="w-16 h-2" />
                    <span className="text-sm text-muted-foreground w-10 text-right">
                      {location.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Interests & Preferences</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {segment.demographics.interests.map((interest, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm">{interest.interest}</span>
                  <div className="flex items-center space-x-2">
                    <Progress value={interest.percentage} className="w-20 h-2" />
                    <span className="text-sm text-muted-foreground w-10 text-right">
                      {interest.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Behavioral Insights</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-sm font-medium mb-2">Preferred Channels</div>
              <div className="flex flex-wrap gap-2">
                {segment.behavior.preferredChannels.map((channel, index) => (
                  <Badge key={index} variant="outline">
                    {channel}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-medium mb-2">Content Preferences</div>
              <div className="flex flex-wrap gap-2">
                {segment.behavior.contentPreferences.map((pref, index) => (
                  <Badge key={index} variant="secondary">
                    {pref}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-medium mb-2">Peak Activity Hours</div>
              <div className="grid grid-cols-4 gap-2">
                {segment.behavior.activeHours.map((hour, index) => (
                  <div key={index} className="text-center">
                    <div className="text-xs text-muted-foreground">
                      {hour.hour}:00
                    </div>
                    <Progress value={hour.activity} className="h-2 mt-1" />
                    <div className="text-xs text-muted-foreground">
                      {hour.activity}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};