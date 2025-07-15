import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useSEOData } from '@/hooks/useSEOData';
import { 
  CheckCircle, 
  AlertCircle, 
  XCircle,
  Globe,
  Zap,
  FileText,
  Search,
  MapPin,
  Clock,
  Smartphone,
  Shield,
  Link,
  Image,
  Code
} from 'lucide-react';

export function SEOAudit() {
  const { auditResult } = useSEOData();

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case 'info':
        return <CheckCircle className="w-4 h-4 text-blue-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const getIssueColor = (type: string) => {
    switch (type) {
      case 'error':
        return 'border-red-200 bg-red-50';
      case 'warning':
        return 'border-yellow-200 bg-yellow-50';
      case 'info':
        return 'border-blue-200 bg-blue-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const technicalIssues = [
    {
      id: '1',
      type: 'error',
      category: 'technical',
      title: 'Page Speed Issues',
      description: 'Multiple pages load slowly on mobile devices',
      impact: 'high',
      howToFix: 'Optimize images, minify CSS/JS, enable compression',
      priority: 1
    },
    {
      id: '2',
      type: 'warning',
      category: 'technical',
      title: 'Missing SSL Certificate',
      description: 'Some pages are not served over HTTPS',
      impact: 'high',
      howToFix: 'Install SSL certificate and redirect HTTP to HTTPS',
      priority: 2
    },
    {
      id: '3',
      type: 'info',
      category: 'technical',
      title: 'Mobile Responsiveness',
      description: 'Site is mobile-friendly but could be optimized',
      impact: 'medium',
      howToFix: 'Improve mobile layout and touch targets',
      priority: 3
    }
  ];

  const contentIssues = [
    {
      id: '4',
      type: 'warning',
      category: 'content',
      title: 'Duplicate Title Tags',
      description: '5 pages have duplicate title tags',
      impact: 'medium',
      howToFix: 'Create unique title tags for each page',
      priority: 1
    },
    {
      id: '5',
      type: 'error',
      category: 'content',
      title: 'Missing Meta Descriptions',
      description: '12 pages are missing meta descriptions',
      impact: 'medium',
      howToFix: 'Add unique meta descriptions to all pages',
      priority: 2
    },
    {
      id: '6',
      type: 'info',
      category: 'content',
      title: 'Image Alt Text',
      description: '8 images are missing alt text',
      impact: 'low',
      howToFix: 'Add descriptive alt text to all images',
      priority: 3
    }
  ];

  const keywordIssues = [
    {
      id: '7',
      type: 'warning',
      category: 'keywords',
      title: 'Keyword Cannibalization',
      description: '3 pages compete for the same keywords',
      impact: 'medium',
      howToFix: 'Consolidate similar pages or differentiate keywords',
      priority: 1
    },
    {
      id: '8',
      type: 'info',
      category: 'keywords',
      title: 'Low Keyword Density',
      description: 'Target keywords appear infrequently in content',
      impact: 'low',
      howToFix: 'Naturally incorporate keywords into content',
      priority: 2
    }
  ];

  const auditChecklist = [
    { category: 'Technical', items: ['Page Speed', 'Mobile Friendly', 'SSL Certificate', 'XML Sitemap', 'Robots.txt'] },
    { category: 'On-Page', items: ['Title Tags', 'Meta Descriptions', 'Header Tags', 'Internal Links', 'Image Alt Text'] },
    { category: 'Content', items: ['Keyword Optimization', 'Content Quality', 'Duplicate Content', 'Thin Content'] },
    { category: 'Local SEO', items: ['Google My Business', 'Local Citations', 'Schema Markup', 'Reviews'] }
  ];

  return (
    <div className="space-y-6">
      {/* Overall Audit Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            SEO Audit Results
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

      <Tabs defaultValue="issues" className="space-y-4">
        <TabsList>
          <TabsTrigger value="issues">Issues & Fixes</TabsTrigger>
          <TabsTrigger value="technical">Technical</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="checklist">Audit Checklist</TabsTrigger>
        </TabsList>

        <TabsContent value="issues" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Priority Issues</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {auditResult?.issues.map((issue) => (
                  <div key={issue.id} className={`p-4 rounded-lg border ${getIssueColor(issue.type)}`}>
                    <div className="flex items-start gap-3">
                      {getIssueIcon(issue.type)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{issue.title}</h4>
                          <Badge variant={
                            issue.impact === 'high' ? 'destructive' : 
                            issue.impact === 'medium' ? 'secondary' : 'outline'
                          }>
                            {issue.impact} impact
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{issue.description}</p>
                        <div className="text-sm">
                          <span className="font-medium">How to fix: </span>
                          {issue.howToFix}
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Priority {issue.priority}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="technical" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Technical SEO Issues
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {technicalIssues.map((issue) => (
                  <div key={issue.id} className={`p-4 rounded-lg border ${getIssueColor(issue.type)}`}>
                    <div className="flex items-start gap-3">
                      {getIssueIcon(issue.type)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{issue.title}</h4>
                          <Badge variant={
                            issue.impact === 'high' ? 'destructive' : 
                            issue.impact === 'medium' ? 'secondary' : 'outline'
                          }>
                            {issue.impact} impact
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{issue.description}</p>
                        <div className="text-sm">
                          <span className="font-medium">How to fix: </span>
                          {issue.howToFix}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Fix Now</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Technical Health Check</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Page Speed (Desktop)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">78/100</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Page Speed (Mobile)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive">45/100</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">SSL Certificate</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <Badge variant="default">Active</Badge>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Code className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">XML Sitemap</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <Badge variant="default">Found</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Robots.txt</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <Badge variant="default">Valid</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Mobile Friendly</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <Badge variant="default">Yes</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Content SEO Issues
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contentIssues.map((issue) => (
                  <div key={issue.id} className={`p-4 rounded-lg border ${getIssueColor(issue.type)}`}>
                    <div className="flex items-start gap-3">
                      {getIssueIcon(issue.type)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{issue.title}</h4>
                          <Badge variant={
                            issue.impact === 'high' ? 'destructive' : 
                            issue.impact === 'medium' ? 'secondary' : 'outline'
                          }>
                            {issue.impact} impact
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{issue.description}</p>
                        <div className="text-sm">
                          <span className="font-medium">How to fix: </span>
                          {issue.howToFix}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Fix Now</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Keyword Issues</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {keywordIssues.map((issue) => (
                  <div key={issue.id} className={`p-4 rounded-lg border ${getIssueColor(issue.type)}`}>
                    <div className="flex items-start gap-3">
                      {getIssueIcon(issue.type)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{issue.title}</h4>
                          <Badge variant={
                            issue.impact === 'high' ? 'destructive' : 
                            issue.impact === 'medium' ? 'secondary' : 'outline'
                          }>
                            {issue.impact} impact
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{issue.description}</p>
                        <div className="text-sm">
                          <span className="font-medium">How to fix: </span>
                          {issue.howToFix}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Fix Now</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checklist" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {auditChecklist.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{category.category} SEO</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center gap-3">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Audit Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="h-auto p-4 flex-col gap-2">
                  <Zap className="w-6 h-6" />
                  <span>Run Technical Audit</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex-col gap-2">
                  <FileText className="w-6 h-6" />
                  <span>Content Analysis</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex-col gap-2">
                  <Clock className="w-6 h-6" />
                  <span>Schedule Regular Audits</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}