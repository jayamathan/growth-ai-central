import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useCompetitorGeoGap } from '@/hooks/useCompetitorGeoGap';
import { 
  Users, 
  Target, 
  TrendingUp, 
  MapPin, 
  Search,
  Download,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  BarChart3
} from 'lucide-react';

export function CompetitorGeoGapAnalysis() {
  const { 
    geoGaps, 
    analyzing, 
    analyzeCompetitorGeoGap, 
    calculateOpportunityScore, 
    exportGapReport 
  } = useCompetitorGeoGap();
  const [competitors, setCompetitors] = useState('');
  const [targetRegion, setTargetRegion] = useState('');

  const handleAnalyze = async () => {
    if (competitors.trim() && targetRegion.trim()) {
      const competitorArray = competitors.split(',').map(c => c.trim()).filter(c => c.length > 0);
      await analyzeCompetitorGeoGap(competitorArray, targetRegion);
      setCompetitors('');
      setTargetRegion('');
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="analyzer" className="space-y-4">
        <TabsList>
          <TabsTrigger value="analyzer">Gap Analyzer</TabsTrigger>
          <TabsTrigger value="results">Analysis Results</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="analyzer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Competitor GEO Gap Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="competitors">Competitor Domains (up to 3, comma-separated)</Label>
                <Input
                  id="competitors"
                  placeholder="e.g., competitor1.com, competitor2.com, competitor3.com"
                  value={competitors}
                  onChange={(e) => setCompetitors(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="region">Target Region</Label>
                <Input
                  id="region"
                  placeholder="e.g., San Francisco, CA"
                  value={targetRegion}
                  onChange={(e) => setTargetRegion(e.target.value)}
                />
              </div>
              <Button 
                onClick={handleAnalyze} 
                disabled={analyzing || !competitors.trim() || !targetRegion.trim()}
                className="w-full"
              >
                {analyzing ? 'Analyzing Competitors...' : 'Analyze Keyword Gaps'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results" className="space-y-4">
          {geoGaps.map((gap) => (
            <Card key={gap.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    {gap.targetRegion} Analysis
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{gap.analysis.totalGaps} gaps found</Badge>
                    <Button variant="outline" size="sm" onClick={() => exportGapReport(gap)}>
                      <Download className="w-4 h-4 mr-1" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Overview Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">{gap.analysis.highOpportunityGaps.length}</div>
                    <div className="text-sm text-muted-foreground">High Priority</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">{gap.analysis.mediumOpportunityGaps.length}</div>
                    <div className="text-sm text-muted-foreground">Medium Priority</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{gap.analysis.lowOpportunityGaps.length}</div>
                    <div className="text-sm text-muted-foreground">Low Priority</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {gap.analysis.highOpportunityGaps.reduce((sum, g) => sum + g.estimatedTraffic, 0)}
                    </div>
                    <div className="text-sm text-muted-foreground">Est. Traffic</div>
                  </div>
                </div>

                {/* High Opportunity Gaps */}
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    High Opportunity Keywords
                  </h4>
                  <div className="space-y-3">
                    {gap.analysis.highOpportunityGaps.slice(0, 5).map((keywordGap, index) => {
                      const opportunityScore = calculateOpportunityScore(keywordGap);
                      return (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex-1">
                            <div className="font-medium">{keywordGap.keyword}</div>
                            <div className="text-sm text-muted-foreground">
                              {keywordGap.searchVolume.toLocaleString()} searches/month • 
                              {keywordGap.localIntentScore}% local intent • 
                              Est. {keywordGap.estimatedTraffic} traffic
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {keywordGap.contentSuggestion}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-center">
                              <div className="text-sm font-medium">{opportunityScore}%</div>
                              <div className="text-xs text-muted-foreground">Score</div>
                            </div>
                            <div className="flex items-center gap-1">
                              {keywordGap.competitorRankings.map((ranking, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  #{ranking.position}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Competitor Overlap */}
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Competitor Overlap
                  </h4>
                  <div className="space-y-3">
                    {gap.analysis.competitorOverlap.map((overlap, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <div className="font-medium">{overlap.competitor}</div>
                          <div className="text-sm text-muted-foreground">
                            {overlap.sharedKeywords} shared • {overlap.uniqueKeywords} unique
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-center">
                            <div className="text-sm font-medium">{overlap.overlapPercentage}%</div>
                            <div className="text-xs text-muted-foreground">Overlap</div>
                          </div>
                          <Progress value={overlap.overlapPercentage} className="w-20" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          {geoGaps.map((gap) => (
            <Card key={gap.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Action Plan for {gap.targetRegion}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {gap.recommendations.map((rec, index) => (
                  <div key={rec.id} className="flex items-start gap-3 p-4 border rounded-lg">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
                        {index + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{rec.title}</h4>
                        <Badge variant={rec.priority === 1 ? 'destructive' : rec.priority === 2 ? 'default' : 'secondary'}>
                          Priority {rec.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          <span className="text-sm">Impact: {rec.estimatedImpact}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-blue-600" />
                          <span className="text-sm">Difficulty: {rec.difficulty}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Search className="w-4 h-4 text-purple-600" />
                          <span className="text-sm">{rec.keywords.length} keywords</span>
                        </div>
                      </div>

                      <div className="mb-3">
                        <h5 className="text-sm font-medium mb-1">Keywords:</h5>
                        <div className="flex flex-wrap gap-1">
                          {rec.keywords.slice(0, 3).map((keyword, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {keyword}
                            </Badge>
                          ))}
                          {rec.keywords.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{rec.keywords.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div>
                        <h5 className="text-sm font-medium mb-2">Action Items:</h5>
                        <div className="space-y-1">
                          {rec.actionItems.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm">
                              <ArrowRight className="w-3 h-3 text-muted-foreground" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}