import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { useAIVisibility } from '@/hooks/useAIVisibility';
import { 
  Bot, 
  Search, 
  MapPin, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Eye,
  Scan,
  Download,
  Settings
} from 'lucide-react';

export function AIVisibilityTracker() {
  const { 
    aiVisibilityMetrics, 
    scanning, 
    addBrandTracking, 
    runVisibilityScan, 
    calculateOverallVisibility, 
    exportVisibilityReport 
  } = useAIVisibility();
  const [brandName, setBrandName] = useState('');
  const [keywords, setKeywords] = useState('');

  const handleAddBrand = () => {
    if (brandName.trim() && keywords.trim()) {
      const keywordArray = keywords.split(',').map(k => k.trim()).filter(k => k.length > 0);
      addBrandTracking(brandName, keywordArray);
      setBrandName('');
      setKeywords('');
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">AI Visibility Dashboard</TabsTrigger>
          <TabsTrigger value="setup">Brand Setup</TabsTrigger>
          <TabsTrigger value="alerts">Alert Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          {aiVisibilityMetrics.map((metrics) => {
            const overallScore = calculateOverallVisibility(metrics);
            return (
              <Card key={metrics.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Bot className="w-5 h-5" />
                      {metrics.brandName}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant={overallScore >= 70 ? 'default' : 'secondary'}>
                        {overallScore}% Visibility
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => runVisibilityScan(metrics.id)}
                        disabled={scanning}
                      >
                        <Scan className="w-4 h-4 mr-1" />
                        {scanning ? 'Scanning...' : 'Scan Now'}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Overall Visibility Score */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Overall AI Visibility</span>
                      <span className="text-sm text-muted-foreground">{overallScore}%</span>
                    </div>
                    <Progress value={overallScore} />
                  </div>

                  {/* AI Platform Visibility */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* GPT Visibility */}
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <Bot className="w-4 h-4" />
                          GPT Visibility
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            {metrics.gptVisibility.isFeatured ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-yellow-600" />
                            )}
                            <span className="text-sm">
                              {metrics.gptVisibility.isFeatured ? 'Featured' : 'Not Featured'}
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {metrics.gptVisibility.mentions} mentions
                          </div>
                          <Badge variant={
                            metrics.gptVisibility.sentiment === 'positive' ? 'default' : 
                            metrics.gptVisibility.sentiment === 'negative' ? 'destructive' : 'secondary'
                          }>
                            {metrics.gptVisibility.sentiment}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>

                    {/* SGE Visibility */}
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <Search className="w-4 h-4" />
                          SGE Results
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            {metrics.sgeVisibility.isInResults ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-yellow-600" />
                            )}
                            <span className="text-sm">
                              {metrics.sgeVisibility.isInResults ? `Position ${metrics.sgeVisibility.position}` : 'Not in results'}
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Confidence: {metrics.sgeVisibility.confidenceScore}%
                          </div>
                          <Progress value={metrics.sgeVisibility.confidenceScore} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>

                    {/* Local Pack Visibility */}
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Local Pack
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            {metrics.localPackVisibility.isInPack ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-yellow-600" />
                            )}
                            <span className="text-sm">
                              {metrics.localPackVisibility.isInPack ? `Position ${metrics.localPackVisibility.position}` : 'Not in pack'}
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {metrics.localPackVisibility.reviewsCount} reviews • {metrics.localPackVisibility.rating}★
                          </div>
                          <Badge variant={metrics.localPackVisibility.mapVisibility ? 'default' : 'secondary'}>
                            {metrics.localPackVisibility.mapVisibility ? 'Map visible' : 'Map hidden'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* AI Optimization Suggestions */}
                  <div>
                    <h4 className="font-medium mb-3">AI Optimization Suggestions</h4>
                    <div className="space-y-2">
                      {metrics.aiSnippetOptimization.slice(0, 3).map((suggestion) => (
                        <div key={suggestion.id} className="flex items-start gap-3 p-3 border rounded-lg">
                          <div className="flex-shrink-0 mt-1">
                            {suggestion.impact === 'high' ? (
                              <AlertCircle className="w-4 h-4 text-red-500" />
                            ) : (
                              <TrendingUp className="w-4 h-4 text-yellow-500" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm">{suggestion.title}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {suggestion.description}
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant={suggestion.impact === 'high' ? 'destructive' : 'secondary'} className="text-xs">
                                {suggestion.impact} impact
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {suggestion.type}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => exportVisibilityReport(metrics)}>
                      <Download className="w-4 h-4 mr-1" />
                      Export Report
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                    <div className="text-xs text-muted-foreground ml-auto">
                      Last scanned: {metrics.lastScanned.toLocaleDateString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="setup" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Add Brand Tracking
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="brand-name">Brand Name</Label>
                <Input
                  id="brand-name"
                  placeholder="e.g., Your Company Name"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="keywords">Keywords (comma-separated)</Label>
                <Input
                  id="keywords"
                  placeholder="e.g., marketing agency, digital marketing, SEO services"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                />
              </div>
              <Button onClick={handleAddBrand} className="w-full">
                Add Brand Tracking
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Alert Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email Notifications</Label>
                    <div className="text-sm text-muted-foreground">
                      Receive alerts for visibility changes
                    </div>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>New Mention Alerts</Label>
                    <div className="text-sm text-muted-foreground">
                      Get notified when your brand is mentioned
                    </div>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Visibility Loss Alerts</Label>
                    <div className="text-sm text-muted-foreground">
                      Alert when visibility drops significantly
                    </div>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}