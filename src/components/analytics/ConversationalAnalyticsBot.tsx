import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, BarChart3, TrendingUp, AlertCircle } from "lucide-react";
import { ConversationalQuery, AnalyticsState } from "@/types/analytics";

interface ConversationalAnalyticsBotProps {
  analyticsData: AnalyticsState;
}

export function ConversationalAnalyticsBot({ analyticsData }: ConversationalAnalyticsBotProps) {
  const [query, setQuery] = useState("");
  const [conversations, setConversations] = useState<ConversationalQuery[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const generateResponse = (userQuery: string): string => {
    const lowerQuery = userQuery.toLowerCase();
    
    // Best ROI channel
    if (lowerQuery.includes('best roi') || lowerQuery.includes('best roas')) {
      const bestChannel = analyticsData.channels.reduce((prev, current) => 
        prev.roas > current.roas ? prev : current
      );
      return `The channel with the best ROI is **${bestChannel.channel}** with a ROAS of ${bestChannel.roas}x, generating $${bestChannel.revenue.toLocaleString()} in revenue from ${bestChannel.conversions} conversions.`;
    }
    
    // Top performing channel
    if (lowerQuery.includes('top channel') || lowerQuery.includes('best channel')) {
      const topChannel = analyticsData.channels.reduce((prev, current) => 
        prev.revenue > current.revenue ? prev : current
      );
      return `Your top performing channel is **${topChannel.channel}** with $${topChannel.revenue.toLocaleString()} in revenue and ${topChannel.conversions} conversions.`;
    }
    
    // Engagement metrics
    if (lowerQuery.includes('engagement')) {
      const totalEngagement = analyticsData.channels.reduce((sum, ch) => sum + ch.engagement, 0);
      return `Total engagement across all channels is ${totalEngagement.toLocaleString()}. LinkedIn leads with ${analyticsData.channels.find(c => c.channel === 'LinkedIn')?.engagement || 0} engagements.`;
    }
    
    // Revenue insights
    if (lowerQuery.includes('revenue')) {
      const totalRevenue = analyticsData.overview.totalRevenue;
      const trend = analyticsData.overview.trends.revenue;
      return `Total revenue is $${totalRevenue.toLocaleString()} with a ${trend > 0 ? '+' : ''}${trend}% trend. Your unified ROI across all channels is ${analyticsData.unifiedMetrics.unifiedROI}x.`;
    }
    
    // Attribution insights
    if (lowerQuery.includes('attribution') || lowerQuery.includes('journey')) {
      return `Your attribution score is ${analyticsData.unifiedMetrics.attributionScore}% with ${analyticsData.unifiedMetrics.crossChannelConversions} cross-channel conversions. The average journey complexity is ${analyticsData.unifiedMetrics.journeyComplexity} touchpoints.`;
    }
    
    // Default response
    return `I can help you analyze your marketing performance! Try asking about ROI, top channels, revenue trends, or attribution insights. For example: "Which channel had the best ROI last month?" or "Show me engagement trends."`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    
    const newQuery: ConversationalQuery = {
      id: Date.now().toString(),
      query: query,
      interpretation: `User asking about: ${query}`,
      responseType: 'insight',
      context: ['analytics', 'performance'],
      timestamp: new Date().toISOString(),
    };

    // Simulate processing delay
    setTimeout(() => {
      const response = generateResponse(query);
      const responseQuery = { ...newQuery, response };
      setConversations(prev => [...prev, responseQuery]);
      setQuery("");
      setIsLoading(false);
    }, 1000);
  };

  const quickQuestions = [
    "Which channel has the best ROI?",
    "Show me total revenue trends",
    "What's my attribution score?",
    "Which channels are underperforming?"
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Analytics Assistant</h2>
        <p className="text-muted-foreground">Ask questions about your marketing performance in natural language</p>
      </div>

      {/* Quick Questions */}
      {conversations.length === 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              Try asking me...
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {quickQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  onClick={() => setQuery(question)}
                  className="justify-start h-auto p-3 text-left"
                >
                  <BarChart3 className="h-4 w-4 mr-2 flex-shrink-0" />
                  {question}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Conversation History */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {conversations.map((conv) => (
          <div key={conv.id} className="space-y-3">
            {/* User Query */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <User className="h-4 w-4" />
              </div>
              <div className="bg-muted/50 rounded-lg p-3 flex-1">
                <p className="text-sm">{conv.query}</p>
              </div>
            </div>
            
            {/* Bot Response */}
            {conv.response && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
                <div className="bg-card border rounded-lg p-3 flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="gap-1">
                      <TrendingUp className="h-3 w-3" />
                      Insight
                    </Badge>
                  </div>
                  <p className="text-sm whitespace-pre-wrap">{conv.response}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Form */}
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about your marketing performance..."
              disabled={isLoading}
              className="flex-1"
            />
            <Button type="submit" disabled={isLoading || !query.trim()} className="gap-2">
              {isLoading ? <AlertCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Ask
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}