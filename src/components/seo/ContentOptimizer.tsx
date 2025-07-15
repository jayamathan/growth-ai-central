import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useSEOData } from '@/hooks/useSEOData';
import { 
  FileText, 
  Search, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp,
  Target,
  Eye,
  Link,
  Image,
  Hash
} from 'lucide-react';

export function ContentOptimizer() {
  const { contentAnalysis, analyzeContent } = useSEOData();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [targetKeywords, setTargetKeywords] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!content.trim()) return;
    
    setAnalyzing(true);
    const keywords = targetKeywords.split(',').map(k => k.trim()).filter(k => k);
    
    // Simulate analysis delay
    setTimeout(() => {
      analyzeContent(content, keywords);
      setAnalyzing(false);
    }, 1500);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const currentAnalysis = contentAnalysis[0]; // Show most recent analysis

  return (
    <div className="space-y-6">
      <Tabs defaultValue="optimizer" className="space-y-4">
        <TabsList>
          <TabsTrigger value="optimizer">Content Optimizer</TabsTrigger>
          <TabsTrigger value="analysis">Content Analysis</TabsTrigger>
          <TabsTrigger value="suggestions">AI Suggestions</TabsTrigger>
        </TabsList>

        <TabsContent value="optimizer" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Content Input */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Content Input
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Title</label>
                  <Input
                    placeholder="Enter your content title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Target Keywords</label>
                  <Input
                    placeholder="keyword1, keyword2, keyword3..."
                    value={targetKeywords}
                    onChange={(e) => setTargetKeywords(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Content</label>
                  <Textarea
                    placeholder="Enter your content here..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-[200px]"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Meta Description</label>
                  <Textarea
                    placeholder="Enter meta description..."
                    value={metaDescription}
                    onChange={(e) => setMetaDescription(e.target.value)}
                    className="min-h-[80px]"
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {metaDescription.length}/160 characters
                  </div>
                </div>

                <Button 
                  onClick={handleAnalyze}
                  disabled={!content.trim() || analyzing}
                  className="w-full"
                >
                  {analyzing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Analyze Content
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Real-time Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Real-time Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                {currentAnalysis ? (
                  <div className="space-y-4">
                    {/* SEO Score */}
                    <div className="text-center">
                      <div className={`text-4xl font-bold ${getScoreColor(currentAnalysis.seoScore)}`}>
                        {currentAnalysis.seoScore}/100
                      </div>
                      <div className="text-sm text-muted-foreground">SEO Score</div>
                      <Progress value={currentAnalysis.seoScore} className="mt-2" />
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="font-semibold">{currentAnalysis.wordCount}</div>
                        <div className="text-sm text-muted-foreground">Words</div>
                      </div>
                      <div className="text-center">
                        <div className={`font-semibold ${getScoreColor(currentAnalysis.readabilityScore)}`}>
                          {currentAnalysis.readabilityScore}/100
                        </div>
                        <div className="text-sm text-muted-foreground">Readability</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold">{currentAnalysis.internalLinks}</div>
                        <div className="text-sm text-muted-foreground">Internal Links</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold">{currentAnalysis.externalLinks}</div>
                        <div className="text-sm text-muted-foreground">External Links</div>
                      </div>
                    </div>

                    {/* Keyword Density */}
                    <div>
                      <h4 className="font-medium mb-2">Keyword Density</h4>
                      <div className="space-y-2">
                        {Object.entries(currentAnalysis.keywordDensity).map(([keyword, density]) => (
                          <div key={keyword} className="flex justify-between items-center">
                            <span className="text-sm">{keyword}</span>
                            <Badge variant={density > 3 ? 'destructive' : density > 1 ? 'secondary' : 'outline'}>
                              {density}%
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Top Suggestions */}
                    <div>
                      <h4 className="font-medium mb-2">Top Suggestions</h4>
                      <div className="space-y-2">
                        {currentAnalysis.suggestions.slice(0, 3).map((suggestion) => (
                          <div key={suggestion.id} className="flex items-start gap-2 p-2 bg-muted/50 rounded">
                            {suggestion.type === 'critical' && <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />}
                            {suggestion.type === 'warning' && <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5" />}
                            {suggestion.type === 'suggestion' && <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />}
                            <div className="text-sm">{suggestion.message}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Enter content above and click "Analyze Content" to see real-time SEO analysis
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Analysis History</CardTitle>
            </CardHeader>
            <CardContent>
              {contentAnalysis.length === 0 ? (
                <div className="text-center py-8">
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No content analysis history yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {contentAnalysis.map((analysis) => (
                    <div key={analysis.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium">{analysis.title}</h3>
                        <Badge variant={analysis.seoScore >= 80 ? 'default' : analysis.seoScore >= 60 ? 'secondary' : 'destructive'}>
                          {analysis.seoScore}/100
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{analysis.wordCount} words</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Eye className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{analysis.readabilityScore}/100</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{analysis.internalLinks} internal</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Image className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{analysis.imageCount} images</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {analysis.targetKeywords.map((keyword, index) => (
                          <Badge key={index} variant="outline">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suggestions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Content Optimization Tips */}
                <div>
                  <h3 className="font-medium mb-3">Content Optimization Tips</h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-green-900">Use semantic keywords</div>
                        <div className="text-sm text-green-700">Include related terms and synonyms to improve context</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <Target className="w-4 h-4 text-blue-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-blue-900">Optimize heading structure</div>
                        <div className="text-sm text-blue-700">Use H1-H6 tags properly with keywords in headings</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-yellow-900">Add internal links</div>
                        <div className="text-sm text-yellow-700">Link to relevant pages on your website to improve navigation</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Meta Tag Suggestions */}
                <div>
                  <h3 className="font-medium mb-3">Meta Tag Suggestions</h3>
                  <div className="space-y-3">
                    <div className="border rounded-lg p-3">
                      <div className="font-medium text-sm mb-1">Suggested Title Tag</div>
                      <div className="text-sm text-muted-foreground">
                        "Ultimate Guide to Content Marketing Strategy | Your Brand"
                      </div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <div className="font-medium text-sm mb-1">Suggested Meta Description</div>
                      <div className="text-sm text-muted-foreground">
                        "Learn proven content marketing strategies that drive results. Complete guide with tips, tools, and examples for 2024."
                      </div>
                    </div>
                  </div>
                </div>

                {/* Schema Markup */}
                <div>
                  <h3 className="font-medium mb-3">Schema Markup Recommendations</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 p-2 border rounded">
                      <Hash className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Article Schema</span>
                      <Badge variant="outline">Recommended</Badge>
                    </div>
                    <div className="flex items-center gap-2 p-2 border rounded">
                      <Hash className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">FAQ Schema</span>
                      <Badge variant="outline">Optional</Badge>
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