import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SmartRecommendation } from "@/types/analytics";
import { 
  Brain, 
  TrendingUp, 
  Clock, 
  Target, 
  Users, 
  DollarSign,
  CheckCircle,
  XCircle,
  PauseCircle,
  Lightbulb,
  Zap,
  AlertCircle
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface SmartRecommendationsEngineProps {
  recommendations: SmartRecommendation[];
}

export const SmartRecommendationsEngine = ({ recommendations }: SmartRecommendationsEngineProps) => {
  const [selectedRecommendation, setSelectedRecommendation] = useState<SmartRecommendation | null>(null);
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'timing' | 'content' | 'audience' | 'channel' | 'budget'>('all');

  const filteredRecommendations = recommendations
    .filter(rec => filter === 'all' || rec.priority === filter)
    .filter(rec => categoryFilter === 'all' || rec.category === categoryFilter)
    .sort((a, b) => b.impactScore - a.impactScore);

  const handleRecommendationAction = (recommendation: SmartRecommendation, action: 'accept' | 'snooze' | 'reject') => {
    const actionMessages = {
      accept: 'Recommendation accepted! Implementation started.',
      snooze: 'Recommendation snoozed for 7 days.',
      reject: 'Recommendation rejected. Feedback noted.'
    };

    toast({
      title: "Action Completed",
      description: actionMessages[action],
    });

    // Here you would typically update the recommendation state
    console.log(`${action} recommendation:`, recommendation.id);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-muted-foreground';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'timing': return Clock;
      case 'content': return Target;
      case 'audience': return Users;
      case 'channel': return TrendingUp;
      case 'budget': return DollarSign;
      default: return Lightbulb;
    }
  };

  const getEffortBadgeColor = (effort: string) => {
    switch (effort) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-red-500';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Smart Recommendations Engine
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Priority Filter */}
            <div className="flex gap-2 flex-wrap">
              <span className="text-sm font-medium">Priority:</span>
              {['all', 'high', 'medium', 'low'].map(priority => (
                <Button
                  key={priority}
                  variant={filter === priority ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(priority as any)}
                  className={`text-xs ${priority !== 'all' ? getPriorityColor(priority) : ''}`}
                >
                  {priority === 'all' ? 'All' : priority.charAt(0).toUpperCase() + priority.slice(1)}
                </Button>
              ))}
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap">
              <span className="text-sm font-medium">Category:</span>
              {['all', 'timing', 'content', 'audience', 'channel', 'budget'].map(category => (
                <Button
                  key={category}
                  variant={categoryFilter === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCategoryFilter(category as any)}
                  className="text-xs"
                >
                  {category === 'all' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recommendations List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredRecommendations.map((recommendation) => {
            const CategoryIcon = getCategoryIcon(recommendation.category);
            
            return (
              <Card 
                key={recommendation.id} 
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedRecommendation?.id === recommendation.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedRecommendation(recommendation)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <CategoryIcon className="h-4 w-4 text-muted-foreground" />
                      <h3 className="font-medium">{recommendation.title}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getPriorityColor(recommendation.priority)}>
                        {recommendation.priority}
                      </Badge>
                      <Badge className={getEffortBadgeColor(recommendation.effort)}>
                        {recommendation.effort} effort
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">{recommendation.description}</p>
                  
                  <div className="grid grid-cols-3 gap-4 text-xs">
                    <div className="text-center">
                      <div className="font-medium text-green-600">Impact Score</div>
                      <div className="text-lg font-bold">{recommendation.impactScore}</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-blue-600">Success Rate</div>
                      <div className="text-lg font-bold">{recommendation.successProbability}%</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-purple-600">ROI</div>
                      <div className="text-lg font-bold">{recommendation.roi}x</div>
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{recommendation.expectedImpact}</span>
                      <span className="text-xs text-muted-foreground">Est. {recommendation.implementationTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recommendation Details */}
        <div className="space-y-4">
          {selectedRecommendation ? (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Recommendation Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">{selectedRecommendation.title}</h4>
                    <p className="text-sm text-muted-foreground">{selectedRecommendation.description}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Impact Score</span>
                      <span className="text-sm font-medium">{selectedRecommendation.impactScore}/100</span>
                    </div>
                    <Progress value={selectedRecommendation.impactScore} className="h-2" />
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Success Probability</span>
                      <span className="text-sm font-medium">{selectedRecommendation.successProbability}%</span>
                    </div>
                    <Progress value={selectedRecommendation.successProbability} className="h-2" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Expected Impact</span>
                      <p className="font-medium">{selectedRecommendation.expectedImpact}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Implementation Time</span>
                      <p className="font-medium">{selectedRecommendation.implementationTime}</p>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-sm font-medium">AI Reasoning</span>
                    <p className="text-sm text-muted-foreground mt-1">{selectedRecommendation.aiReasoning}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Action Items
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {selectedRecommendation.actionItems.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5" />
                    Take Action
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Button 
                      className="w-full"
                      onClick={() => handleRecommendationAction(selectedRecommendation, 'accept')}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Accept & Implement
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => handleRecommendationAction(selectedRecommendation, 'snooze')}
                    >
                      <PauseCircle className="h-4 w-4 mr-2" />
                      Snooze for 7 days
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => handleRecommendationAction(selectedRecommendation, 'reject')}
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <Lightbulb className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="font-medium mb-2">Select a Recommendation</h3>
                <p className="text-sm text-muted-foreground">Click on a recommendation to see detailed insights and action items.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};