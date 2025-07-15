import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useSEOData } from '@/hooks/useSEOData';
import { 
  Users, 
  Plus, 
  Search, 
  TrendingUp, 
  TrendingDown,
  Target,
  Globe,
  Link,
  Eye,
  BarChart3,
  ArrowRight
} from 'lucide-react';

export function CompetitorAnalysis() {
  const { competitors } = useSEOData();
  const [newCompetitor, setNewCompetitor] = useState('');

  const keywordGaps = [
    { keyword: 'content marketing automation', competitor: 'competitor1.com', theirRank: 3, ourRank: null, volume: 2400 },
    { keyword: 'AI content generation tools', competitor: 'competitor2.com', theirRank: 5, ourRank: null, volume: 1800 },
    { keyword: 'social media scheduling', competitor: 'competitor1.com', theirRank: 2, ourRank: 15, volume: 3200 },
    { keyword: 'email marketing ROI', competitor: 'competitor3.com', theirRank: 4, ourRank: null, volume: 1500 },
  ];

  const backlinks = [
    { domain: 'industry-blog.com', url: 'https://industry-blog.com/article', dr: 65, traffic: 25000, type: 'Guest Post' },
    { domain: 'marketing-news.com', url: 'https://marketing-news.com/feature', dr: 72, traffic: 45000, type: 'Feature' },
    { domain: 'tech-review.com', url: 'https://tech-review.com/tools', dr: 58, traffic: 18000, type: 'Tool Review' },
  ];

  const contentGaps = [
    { topic: 'Video Marketing Strategy', competitor: 'competitor1.com', traffic: 12000, difficulty: 45 },
    { topic: 'Email Automation Workflows', competitor: 'competitor2.com', traffic: 8500, difficulty: 38 },
    { topic: 'Social Media Analytics', competitor: 'competitor1.com', traffic: 15000, difficulty: 52 },
  ];

  const addCompetitor = () => {
    if (newCompetitor.trim()) {
      // Add competitor logic would go here
      setNewCompetitor('');
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="keywords">Keyword Gaps</TabsTrigger>
          <TabsTrigger value="backlinks">Backlink Analysis</TabsTrigger>
          <TabsTrigger value="content">Content Gaps</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Add Competitor */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add Competitor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Input
                  placeholder="Enter competitor domain (e.g., competitor.com)"
                  value={newCompetitor}
                  onChange={(e) => setNewCompetitor(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={addCompetitor}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Competitor Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {competitors.map((competitor) => (
              <Card key={competitor.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    {competitor.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">{competitor.estimatedTraffic.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Monthly Traffic</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{competitor.domainAuthority}</div>
                      <div className="text-sm text-muted-foreground">Domain Authority</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{competitor.backlinks.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Backlinks</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{competitor.topKeywords.length}</div>
                      <div className="text-sm text-muted-foreground">Top Keywords</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Top Keywords</h4>
                    <div className="space-y-2">
                      {competitor.topKeywords.slice(0, 3).map((keyword, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span>{keyword.keyword}</span>
                          <Badge variant="outline">#{keyword.currentRank}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Content Gaps</h4>
                    <div className="space-y-1">
                      {competitor.contentGaps.slice(0, 3).map((gap, index) => (
                        <div key={index} className="text-sm text-muted-foreground">
                          • {gap}
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    <Eye className="w-4 h-4 mr-2" />
                    View Full Analysis
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="keywords" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5" />
                Keyword Gap Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {keywordGaps.map((gap, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{gap.keyword}</div>
                      <div className="text-sm text-muted-foreground">
                        {gap.volume.toLocaleString()} searches/month • {gap.competitor}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="font-semibold">#{gap.theirRank}</div>
                        <div className="text-xs text-muted-foreground">Their Rank</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold">{gap.ourRank ? `#${gap.ourRank}` : 'N/A'}</div>
                        <div className="text-xs text-muted-foreground">Our Rank</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!gap.ourRank && <Badge variant="destructive">Missing</Badge>}
                        {gap.ourRank && gap.ourRank > gap.theirRank && <Badge variant="secondary">Behind</Badge>}
                        <Button variant="outline" size="sm">
                          <Target className="w-4 h-4 mr-1" />
                          Target
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Keyword Overlap Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">24</div>
                  <div className="text-sm text-muted-foreground">Shared Keywords</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">15</div>
                  <div className="text-sm text-muted-foreground">We Rank Higher</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">9</div>
                  <div className="text-sm text-muted-foreground">They Rank Higher</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backlinks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Link className="w-5 h-5" />
                Competitor Backlinks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {backlinks.map((backlink, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{backlink.domain}</div>
                      <div className="text-sm text-muted-foreground">
                        DR {backlink.dr} • {backlink.traffic.toLocaleString()} monthly visits
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline">{backlink.type}</Badge>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Plus className="w-4 h-4 mr-1" />
                        Target
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Backlink Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div>
                    <div className="font-medium">Guest Post Opportunities</div>
                    <div className="text-sm text-green-700">12 websites accept guest posts</div>
                  </div>
                  <Button variant="outline" size="sm">
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div>
                    <div className="font-medium">Broken Link Building</div>
                    <div className="text-sm text-blue-700">8 broken links found</div>
                  </div>
                  <Button variant="outline" size="sm">
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div>
                    <div className="font-medium">Resource Pages</div>
                    <div className="text-sm text-yellow-700">5 resource pages to target</div>
                  </div>
                  <Button variant="outline" size="sm">
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Content Gap Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contentGaps.map((gap, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{gap.topic}</div>
                      <div className="text-sm text-muted-foreground">
                        {gap.competitor} • {gap.traffic.toLocaleString()} monthly traffic
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={gap.difficulty < 50 ? 'default' : 'secondary'}>
                        Difficulty: {gap.difficulty}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Plus className="w-4 h-4 mr-1" />
                        Create Content
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Content Performance Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">156</div>
                    <div className="text-sm text-muted-foreground">Our Articles</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">203</div>
                    <div className="text-sm text-muted-foreground">Avg Competitor</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">2.3k</div>
                    <div className="text-sm text-muted-foreground">Avg Words/Article</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">1.8k</div>
                    <div className="text-sm text-muted-foreground">Competitor Avg</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Publishing Frequency</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">3/week</Badge>
                      <span className="text-sm text-muted-foreground">vs 4/week</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Content Depth</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="default">Higher</Badge>
                      <span className="text-sm text-muted-foreground">vs competitors</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Update Frequency</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Monthly</Badge>
                      <span className="text-sm text-muted-foreground">vs quarterly</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}