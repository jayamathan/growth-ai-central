import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ABTestResult, ABTestVariant } from "@/types/analytics";
import { Bot, Send, Trophy, TrendingUp, MessageSquare, BarChart3, Eye, MousePointer, DollarSign } from "lucide-react";

interface ABTestInsightsBotProps {
  abTests: ABTestResult[];
}

export const ABTestInsightsBot = ({ abTests }: ABTestInsightsBotProps) => {
  const [selectedTest, setSelectedTest] = useState<ABTestResult | null>(abTests[0] || null);
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async (message: string) => {
    if (!message.trim() || !selectedTest) return;
    
    setChatMessages(prev => [...prev, { role: 'user', content: message }]);
    setInputMessage('');
    setIsTyping(true);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(message, selectedTest);
      setChatMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (message: string, test: ABTestResult): string => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('why') && lowerMessage.includes('win')) {
      return test.aiInsights.reasonForWin;
    }
    
    if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest')) {
      return `Based on this test, I recommend: ${test.aiInsights.recommendations.join(', ')}`;
    }
    
    if (lowerMessage.includes('improve') || lowerMessage.includes('optimize')) {
      return `To improve your future campaigns: ${test.aiInsights.keyFindings.join('. ')}`;
    }
    
    return `Based on the ${test.testName} results, ${test.aiInsights.summary}. The winning variant achieved ${test.variants.find(v => v.id === test.winnerVariant)?.metrics.openRate}% open rate compared to ${test.variants.find(v => v.id !== test.winnerVariant)?.metrics.openRate}% for the control.`;
  };

  const getVariantBadgeColor = (variant: ABTestVariant, test: ABTestResult) => {
    return variant.id === test.winnerVariant ? 'bg-green-500' : 'bg-muted';
  };

  if (!selectedTest) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            A/B Test Insights Bot
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No A/B tests available. Create your first test to get AI-powered insights.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Test Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            A/B Test Insights Bot
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-2 flex-wrap">
              {abTests.map(test => (
                <Button
                  key={test.testId}
                  variant={selectedTest?.testId === test.testId ? "default" : "outline"}
                  onClick={() => setSelectedTest(test)}
                  className="text-sm"
                >
                  {test.testName}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Test Results Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Test Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Status</span>
                <Badge variant={selectedTest.status === 'completed' ? 'default' : 'secondary'}>
                  {selectedTest.status}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Statistical Significance</span>
                <span className="text-sm font-medium">{selectedTest.statisticalSignificance}%</span>
              </div>
              
              <Progress value={selectedTest.statisticalSignificance} className="h-2" />
              
              <div className="pt-4 border-t">
                <h4 className="font-medium mb-3">AI Insights Summary</h4>
                <p className="text-sm text-muted-foreground">{selectedTest.aiInsights.summary}</p>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium">Key Findings</h4>
                <ul className="text-sm space-y-1">
                  {selectedTest.aiInsights.keyFindings.map((finding, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <TrendingUp className="h-3 w-3 mt-1 flex-shrink-0 text-green-500" />
                      {finding}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chat Interface */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Ask AI Assistant
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="h-64 bg-muted/20 rounded-lg p-4 overflow-y-auto">
                {chatMessages.length === 0 ? (
                  <div className="text-center text-muted-foreground text-sm">
                    <Bot className="h-8 w-8 mx-auto mb-2" />
                    <p>Ask me about the test results!</p>
                    <p className="text-xs mt-1">Try: "Why did variant B win?" or "What should I optimize next?"</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {chatMessages.map((message, index) => (
                      <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                          message.role === 'user' 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-muted'
                        }`}>
                          {message.content}
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="bg-muted px-3 py-2 rounded-lg text-sm">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <Input
                  placeholder="Ask about test results..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
                />
                <Button onClick={() => handleSendMessage(inputMessage)}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Variant Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Variant Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="metrics" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="metrics">Performance Metrics</TabsTrigger>
              <TabsTrigger value="content">Content Comparison</TabsTrigger>
            </TabsList>
            
            <TabsContent value="metrics" className="mt-4">
              <div className="grid gap-4">
                {selectedTest.variants.map((variant, index) => (
                  <Card key={variant.id} className="relative">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium">{variant.name}</h3>
                        <Badge className={getVariantBadgeColor(variant, selectedTest)}>
                          {variant.id === selectedTest.winnerVariant && (
                            <Trophy className="h-3 w-3 mr-1" />
                          )}
                          {variant.id === selectedTest.winnerVariant ? 'Winner' : 'Control'}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                            <Eye className="h-3 w-3" />
                            Opens
                          </div>
                          <div className="font-medium">{variant.metrics.openRate}%</div>
                          <div className="text-xs text-muted-foreground">{variant.metrics.opens.toLocaleString()}</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                            <MousePointer className="h-3 w-3" />
                            Clicks
                          </div>
                          <div className="font-medium">{variant.metrics.clickRate}%</div>
                          <div className="text-xs text-muted-foreground">{variant.metrics.clicks.toLocaleString()}</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                            <TrendingUp className="h-3 w-3" />
                            Conversions
                          </div>
                          <div className="font-medium">{variant.metrics.conversionRate}%</div>
                          <div className="text-xs text-muted-foreground">{variant.metrics.conversions.toLocaleString()}</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                            <DollarSign className="h-3 w-3" />
                            Revenue
                          </div>
                          <div className="font-medium">${variant.metrics.revenue.toLocaleString()}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="content" className="mt-4">
              <div className="grid md:grid-cols-2 gap-4">
                {selectedTest.variants.map((variant, index) => (
                  <Card key={variant.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium">{variant.name}</h3>
                        <Badge className={getVariantBadgeColor(variant, selectedTest)}>
                          {variant.id === selectedTest.winnerVariant && (
                            <Trophy className="h-3 w-3 mr-1" />
                          )}
                          {variant.id === selectedTest.winnerVariant ? 'Winner' : 'Control'}
                        </Badge>
                      </div>
                      
                      <div className="space-y-3 text-sm">
                        {variant.content.subject && (
                          <div>
                            <label className="font-medium text-muted-foreground">Subject Line</label>
                            <p className="mt-1">{variant.content.subject}</p>
                          </div>
                        )}
                        
                        {variant.content.body && (
                          <div>
                            <label className="font-medium text-muted-foreground">Body Content</label>
                            <p className="mt-1">{variant.content.body}</p>
                          </div>
                        )}
                        
                        {variant.content.cta && (
                          <div>
                            <label className="font-medium text-muted-foreground">Call to Action</label>
                            <p className="mt-1 font-medium">{variant.content.cta}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};