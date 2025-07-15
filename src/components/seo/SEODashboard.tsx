import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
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
  MapPin,
  BarChart3
} from 'lucide-react';

export function SEODashboard() {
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
            SEO Health Dashboard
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
      <TooltipProvider>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Tooltip>
            <TooltipTrigger asChild>
              <Card className="cursor-help">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Organic Traffic</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {performanceMetrics?.organicTraffic.toLocaleString() || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">Monthly visits</p>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p>Total number of visitors coming to your website from organic search results each month</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Card className="cursor-help">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Keyword Performance</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    +{performanceMetrics?.keywordMovement.improved || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">Keywords improved</p>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p>Number of keywords that have moved up in search rankings, indicating improved SEO performance</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Card className="cursor-help">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Click-Through Rate</CardTitle>
                  <Search className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {performanceMetrics?.clickThroughRate || 0}%
                  </div>
                  <p className="text-xs text-muted-foreground">Average CTR</p>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p>Average percentage of people who click on your search results when they see them</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Card className="cursor-help">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Featured Snippets</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {performanceMetrics?.featuredSnippets || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">Position zero</p>
                </CardContent>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p>Number of featured snippets your content appears in - these are premium placements above regular search results</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>

      {/* Top Keywords Preview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Top Keywords
            </CardTitle>
            <Button variant="outline" size="sm">
              View All Keywords
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {keywords.slice(0, 3).map((keyword) => (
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
                  {keyword.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-600" />}
                  {keyword.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-600" />}
                  {keyword.trend === 'stable' && <Target className="w-4 h-4 text-blue-600" />}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Issues & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                    {issue.impact}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3">
              <Button variant="outline" className="justify-start gap-2">
                <Search className="w-4 h-4" />
                Research Keywords
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Button>
              <Button variant="outline" className="justify-start gap-2">
                <FileText className="w-4 h-4" />
                Optimize Content
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Button>
              <Button variant="outline" className="justify-start gap-2">
                <MapPin className="w-4 h-4" />
                Local SEO Setup
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Button>
              <Button variant="outline" className="justify-start gap-2">
                <CheckCircle className="w-4 h-4" />
                Run Full Audit
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}