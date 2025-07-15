import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useSEOData } from '@/hooks/useSEOData';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  AlertCircle, 
  CheckCircle,
  ArrowRight,
  Globe,
  Search,
  FileText,
  MapPin
} from 'lucide-react';

export function SEOOverview() {
  const { auditResult, performanceMetrics, keywords } = useSEOData();

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreVariant = (score: number) => {
    if (score >= 80) return 'default';
    if (score >= 60) return 'secondary';
    return 'destructive';
  };

  return (
    <div className="space-y-6">
      {/* SEO Health Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            SEO Health Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="text-center">
              <div className={`text-4xl font-bold ${getScoreColor(auditResult?.overallScore || 0)}`}>
                {auditResult?.overallScore || 0}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Overall Score</div>
              <Progress value={auditResult?.overallScore || 0} className="mt-2" />
            </div>
            
            <div className="text-center">
              <div className={`text-2xl font-bold ${getScoreColor(auditResult?.technicalScore || 0)}`}>
                {auditResult?.technicalScore || 0}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Technical</div>
              <Progress value={auditResult?.technicalScore || 0} className="mt-2" />
            </div>

            <div className="text-center">
              <div className={`text-2xl font-bold ${getScoreColor(auditResult?.contentScore || 0)}`}>
                {auditResult?.contentScore || 0}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Content</div>
              <Progress value={auditResult?.contentScore || 0} className="mt-2" />
            </div>

            <div className="text-center">
              <div className={`text-2xl font-bold ${getScoreColor(auditResult?.keywordScore || 0)}`}>
                {auditResult?.keywordScore || 0}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Keywords</div>
              <Progress value={auditResult?.keywordScore || 0} className="mt-2" />
            </div>

            <div className="text-center">
              <div className={`text-2xl font-bold ${getScoreColor(auditResult?.localScore || 0)}`}>
                {auditResult?.localScore || 0}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Local SEO</div>
              <Progress value={auditResult?.localScore || 0} className="mt-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Keyword Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Keywords Improved</div>
                  <div className="text-sm text-muted-foreground">This month</div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="font-bold text-green-600">
                    {performanceMetrics?.keywordMovement.improved || 0}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Keywords Declined</div>
                  <div className="text-sm text-muted-foreground">This month</div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-red-600" />
                  <span className="font-bold text-red-600">
                    {performanceMetrics?.keywordMovement.declined || 0}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Stable Rankings</div>
                  <div className="text-sm text-muted-foreground">This month</div>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-600" />
                  <span className="font-bold text-blue-600">
                    {performanceMetrics?.keywordMovement.stable || 0}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Search Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Organic Traffic</div>
                  <div className="text-sm text-muted-foreground">Monthly visits</div>
                </div>
                <div className="font-bold">
                  {performanceMetrics?.organicTraffic.toLocaleString() || 0}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Impressions</div>
                  <div className="text-sm text-muted-foreground">Monthly views</div>
                </div>
                <div className="font-bold">
                  {performanceMetrics?.impressions.toLocaleString() || 0}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Click-Through Rate</div>
                  <div className="text-sm text-muted-foreground">Average CTR</div>
                </div>
                <div className="font-bold">
                  {performanceMetrics?.clickThroughRate || 0}%
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Keywords */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Top Keywords
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {keywords.slice(0, 5).map((keyword) => (
              <div key={keyword.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="font-medium">{keyword.keyword}</div>
                  <div className="text-sm text-muted-foreground">
                    {keyword.searchVolume.toLocaleString()} searches/month
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={getScoreVariant(100 - keyword.difficulty)}>
                    Difficulty: {keyword.difficulty}
                  </Badge>
                  <div className="text-right">
                    <div className="font-semibold">#{keyword.currentRank || 'N/A'}</div>
                    <div className="text-sm text-muted-foreground">Current</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">#{keyword.targetRank}</div>
                    <div className="text-sm text-muted-foreground">Target</div>
                  </div>
                  {keyword.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-600" />}
                  {keyword.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-600" />}
                  {keyword.trend === 'stable' && <Target className="w-4 h-4 text-blue-600" />}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Issues */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Recent Issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {auditResult?.issues.slice(0, 3).map((issue) => (
              <div key={issue.id} className="flex items-start gap-3 p-3 border rounded-lg">
                <div className="mt-1">
                  {issue.type === 'error' && <AlertCircle className="w-4 h-4 text-red-600" />}
                  {issue.type === 'warning' && <AlertCircle className="w-4 h-4 text-yellow-600" />}
                  {issue.type === 'info' && <CheckCircle className="w-4 h-4 text-blue-600" />}
                </div>
                <div className="flex-1">
                  <div className="font-medium">{issue.title}</div>
                  <div className="text-sm text-muted-foreground">{issue.description}</div>
                </div>
                <Badge variant={
                  issue.impact === 'high' ? 'destructive' : 
                  issue.impact === 'medium' ? 'secondary' : 'outline'
                }>
                  {issue.impact} impact
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <Search className="w-6 h-6" />
              <span>Research Keywords</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <FileText className="w-6 h-6" />
              <span>Optimize Content</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <MapPin className="w-6 h-6" />
              <span>Local SEO Setup</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <CheckCircle className="w-6 h-6" />
              <span>Run Full Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}