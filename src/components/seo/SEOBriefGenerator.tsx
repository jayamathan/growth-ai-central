import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { useBriefGenerator } from '@/hooks/useBriefGenerator';
import { 
  FileText, 
  Sparkles, 
  Download, 
  MapPin, 
  Target, 
  Hash,
  Clock,
  TrendingUp,
  Edit
} from 'lucide-react';

export function SEOBriefGenerator() {
  const { briefs, generating, generateBrief, exportBrief, analyzeBriefQuality } = useBriefGenerator();
  const [topic, setTopic] = useState('');
  const [primaryKeyword, setPrimaryKeyword] = useState('');
  const [includeGeo, setIncludeGeo] = useState(false);
  const [location, setLocation] = useState('');

  const handleGenerateBrief = async () => {
    if (topic.trim() && primaryKeyword.trim()) {
      await generateBrief(topic, primaryKeyword, includeGeo, location);
      setTopic('');
      setPrimaryKeyword('');
      setLocation('');
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="generator" className="space-y-4">
        <TabsList>
          <TabsTrigger value="generator">Brief Generator</TabsTrigger>
          <TabsTrigger value="library">Brief Library</TabsTrigger>
        </TabsList>

        <TabsContent value="generator" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Generate SEO Brief
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="topic">Topic</Label>
                  <Input
                    id="topic"
                    placeholder="e.g., Content Marketing Strategy"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="keyword">Primary Keyword</Label>
                  <Input
                    id="keyword"
                    placeholder="e.g., content marketing strategy"
                    value={primaryKeyword}
                    onChange={(e) => setPrimaryKeyword(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="geo-mode"
                  checked={includeGeo}
                  onCheckedChange={setIncludeGeo}
                />
                <Label htmlFor="geo-mode">Include GEO targeting</Label>
              </div>

              {includeGeo && (
                <div>
                  <Label htmlFor="location">Target Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g., San Francisco, CA"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              )}

              <Button 
                onClick={handleGenerateBrief} 
                disabled={generating || !topic.trim() || !primaryKeyword.trim()}
                className="w-full"
              >
                {generating ? 'Generating Brief...' : 'Generate SEO Brief'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="library" className="space-y-4">
          <div className="grid gap-4">
            {briefs.map((brief) => {
              const quality = analyzeBriefQuality(brief);
              return (
                <Card key={brief.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        {brief.topic}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge variant={quality.quality === 'excellent' ? 'default' : 'secondary'}>
                          {quality.score}/100
                        </Badge>
                        {brief.geoFactors && (
                          <Badge variant="outline" className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {brief.geoFactors.targetLocation}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Primary: {brief.primaryKeyword}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Hash className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{brief.targetWordCount} words</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">SEO Score: {brief.seoScore}/100</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">H1 Suggestions:</h4>
                      <div className="space-y-1">
                        {brief.h1Suggestions.slice(0, 2).map((h1, index) => (
                          <div key={index} className="text-sm text-muted-foreground">
                            • {h1}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Meta Description:</h4>
                      <p className="text-sm text-muted-foreground">{brief.metaDescription}</p>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Keywords:</h4>
                      <div className="flex flex-wrap gap-1">
                        {brief.primaryKeywords.slice(0, 3).map((keyword, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {keyword}
                          </Badge>
                        ))}
                        {brief.primaryKeywords.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{brief.primaryKeywords.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => exportBrief(brief)}>
                        <Download className="w-4 h-4 mr-1" />
                        Export
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground ml-auto">
                        <Clock className="w-3 h-3" />
                        {brief.createdAt.toLocaleDateString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}