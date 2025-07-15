import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, TrendingUp, Share2 } from "lucide-react";
import { AttributionModel, ChannelContribution } from "@/types/analytics";

interface CrossChannelAttributionProps {
  attributionModels: AttributionModel[];
  activeModel: string;
  channelContributions: ChannelContribution[];
  onModelChange: (model: string) => void;
}

export function CrossChannelAttribution({ attributionModels, activeModel, channelContributions, onModelChange }: CrossChannelAttributionProps) {
  const currentModel = attributionModels.find(m => m.type === activeModel);

  return (
    <div className="space-y-6">
      {/* Header with Model Selection */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Cross-Channel Attribution</h2>
          <p className="text-muted-foreground">Understand how different channels contribute to conversions</p>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Attribution Model</label>
          <Select value={activeModel} onValueChange={onModelChange}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {attributionModels.map((model) => (
                <SelectItem key={model.type} value={model.type}>
                  {model.type.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Model Info */}
      {currentModel && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Current Attribution Model
              <Badge variant="secondary">
                {currentModel.confidence}% Confidence
              </Badge>
            </CardTitle>
            <CardDescription>{currentModel.description}</CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Channel Contributions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Channel Contribution Analysis</CardTitle>
            <CardDescription>Revenue attribution by channel</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {channelContributions.map((channel) => (
              <div key={channel.channel} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{channel.channel}</span>
                    {channel.underutilized && (
                      <Badge variant="outline" className="gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        Underutilized
                      </Badge>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {channel.contributionPercentage}% • ${channel.contributionValue.toLocaleString()}
                  </div>
                </div>
                <Progress value={channel.contributionPercentage} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Efficiency: {channel.efficiency}%</span>
                  <span>Recommended: ${channel.recommendedInvestment.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Investment Recommendations</CardTitle>
            <CardDescription>Optimize budget allocation based on attribution</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {channelContributions
              .filter(c => c.underutilized)
              .map((channel) => (
                <div key={channel.channel} className="p-4 border rounded-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="font-medium">{channel.channel}</span>
                    <Badge variant="outline">Opportunity</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    High efficiency ({channel.efficiency}%) but underutilized. 
                    Increase investment to ${channel.recommendedInvestment.toLocaleString()}.
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <Share2 className="h-3 w-3" />
                    <span>Potential uplift: +{Math.round((channel.recommendedInvestment - channel.contributionValue) / channel.contributionValue * 100)}%</span>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}