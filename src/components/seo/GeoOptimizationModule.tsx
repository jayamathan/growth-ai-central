import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGeoOptimization } from '@/hooks/useGeoOptimization';
import { MapPin, Target, Globe, Building } from 'lucide-react';

export function GeoOptimizationModule() {
  const { geoTargeting, geoKeywords, generateGeoKeywords, calculateGeoRelevanceScore } = useGeoOptimization();
  const [newLocation, setNewLocation] = useState('');
  const [contentToAnalyze, setContentToAnalyze] = useState('');

  const handleGenerateKeywords = () => {
    if (newLocation.trim()) {
      generateGeoKeywords(newLocation);
      setNewLocation('');
    }
  };

  const handleAnalyzeContent = () => {
    if (contentToAnalyze.trim() && geoTargeting.length > 0) {
      const score = calculateGeoRelevanceScore(contentToAnalyze, geoTargeting[0].city);
      alert(`GEO Relevance Score: ${score}%`);
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="targeting" className="space-y-4">
        <TabsList>
          <TabsTrigger value="targeting">Geography Targeting</TabsTrigger>
          <TabsTrigger value="keywords">GEO Keywords</TabsTrigger>
          <TabsTrigger value="analyzer">Content Analyzer</TabsTrigger>
        </TabsList>

        <TabsContent value="targeting" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Target Geography
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter city, zip code, or region"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                />
                <Button onClick={handleGenerateKeywords}>Add Location</Button>
              </div>
              
              <div className="space-y-2">
                {geoTargeting.map((target) => (
                  <div key={target.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{target.city}, {target.state}</div>
                      <div className="text-sm text-muted-foreground">
                        {target.population.toLocaleString()} population • {target.radius}mi radius
                      </div>
                    </div>
                    <Badge variant={target.isActive ? "default" : "secondary"}>
                      {target.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="keywords" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                GEO-Targeted Keywords
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {geoKeywords.map((keyword) => (
                  <div key={keyword.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{keyword.keyword}</div>
                      <div className="text-sm text-muted-foreground">
                        {keyword.searchVolume.toLocaleString()} searches • {keyword.targetLocation}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{keyword.geoRelevanceScore}% GEO match</Badge>
                      <Badge variant={keyword.localCompetition === 'low' ? 'default' : 'secondary'}>
                        {keyword.localCompetition} competition
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analyzer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                GEO Relevance Analyzer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Content to Analyze</label>
                <textarea 
                  className="w-full h-32 p-3 border rounded-lg resize-none"
                  placeholder="Paste your content here to analyze GEO relevance..."
                  value={contentToAnalyze}
                  onChange={(e) => setContentToAnalyze(e.target.value)}
                />
              </div>
              <Button onClick={handleAnalyzeContent}>Analyze GEO Relevance</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}