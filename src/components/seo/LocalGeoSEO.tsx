import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useSEOData } from '@/hooks/useSEOData';
import { useGeoOptimization } from '@/hooks/useGeoOptimization';
import { 
  MapPin, 
  Phone, 
  Globe, 
  CheckCircle, 
  AlertCircle, 
  Star,
  Building,
  Clock,
  Link,
  Search,
  Users,
  TrendingUp,
  Target,
  Plus,
  Trash2
} from 'lucide-react';

export function LocalGeoSEO() {
  const { localSEO, updateLocalSEO } = useSEOData();
  const { 
    geoTargeting, 
    geoKeywords, 
    addGeoTarget, 
    removeGeoTarget, 
    generateGeoKeywords,
    calculateGeoRelevanceScore 
  } = useGeoOptimization();
  
  const [editing, setEditing] = useState(false);
  const [newTarget, setNewTarget] = useState({ location: '', radius: '' });
  const [seedKeyword, setSeedKeyword] = useState('');
  const [contentToAnalyze, setContentToAnalyze] = useState('');

  const localKeywords = [
    { keyword: 'marketing agency near me', rank: 3, volume: 1200 },
    { keyword: 'San Francisco marketing services', rank: 8, volume: 800 },
    { keyword: 'local SEO company SF', rank: 12, volume: 600 },
    { keyword: 'digital marketing Bay Area', rank: 15, volume: 950 },
  ];

  const citations = [
    { name: 'Google My Business', status: 'verified', consistency: 100 },
    { name: 'Yelp', status: 'verified', consistency: 100 },
    { name: 'Yellow Pages', status: 'pending', consistency: 85 },
    { name: 'Bing Places', status: 'verified', consistency: 95 },
    { name: 'Facebook', status: 'verified', consistency: 90 },
    { name: 'Apple Maps', status: 'pending', consistency: 80 },
  ];

  const handleSave = () => {
    setEditing(false);
  };

  const handleAddGeoTarget = () => {
    if (newTarget.location.trim()) {
      const [city, state] = newTarget.location.split(',').map(s => s.trim());
      addGeoTarget({
        id: Date.now().toString(),
        city: city || newTarget.location,
        state: state || 'CA',
        zipCode: '',
        region: '',
        country: 'USA',
        radius: parseInt(newTarget.radius) || 50,
        population: 0,
        isActive: true
      });
      setNewTarget({ location: '', radius: '' });
    }
  };

  const handleGenerateKeywords = () => {
    if (seedKeyword.trim()) {
      generateGeoKeywords(seedKeyword);
      setSeedKeyword('');
    }
  };

  const handleAnalyzeContent = () => {
    if (contentToAnalyze.trim()) {
      const score = calculateGeoRelevanceScore(contentToAnalyze, 'San Francisco, CA');
      console.log('Geo relevance score:', score);
      setContentToAnalyze('');
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="business" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="business">Business Profile</TabsTrigger>
          <TabsTrigger value="geo-targeting">GEO Targeting</TabsTrigger>
          <TabsTrigger value="keywords">Local Keywords</TabsTrigger>
          <TabsTrigger value="citations">Citations</TabsTrigger>
          <TabsTrigger value="competitors">Competitors</TabsTrigger>
        </TabsList>

        <TabsContent value="business" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Business Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  Business Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {localSEO && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Business Name</label>
                        <Input
                          value={localSEO.businessName}
                          onChange={(e) => updateLocalSEO({ businessName: e.target.value })}
                          disabled={!editing}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Category</label>
                        <Input
                          value={localSEO.category}
                          onChange={(e) => updateLocalSEO({ category: e.target.value })}
                          disabled={!editing}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Address</label>
                      <Input
                        value={localSEO.address}
                        onChange={(e) => updateLocalSEO({ address: e.target.value })}
                        disabled={!editing}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">City</label>
                        <Input
                          value={localSEO.city}
                          onChange={(e) => updateLocalSEO({ city: e.target.value })}
                          disabled={!editing}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">State</label>
                        <Input
                          value={localSEO.state}
                          onChange={(e) => updateLocalSEO({ state: e.target.value })}
                          disabled={!editing}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Zip Code</label>
                        <Input
                          value={localSEO.zipCode}
                          onChange={(e) => updateLocalSEO({ zipCode: e.target.value })}
                          disabled={!editing}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Phone</label>
                        <Input
                          value={localSEO.phone}
                          onChange={(e) => updateLocalSEO({ phone: e.target.value })}
                          disabled={!editing}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Website</label>
                        <Input
                          value={localSEO.website}
                          onChange={(e) => updateLocalSEO({ website: e.target.value })}
                          disabled={!editing}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {editing ? (
                        <>
                          <Button onClick={handleSave}>Save Changes</Button>
                          <Button variant="outline" onClick={() => setEditing(false)}>
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <Button onClick={() => setEditing(true)}>Edit Information</Button>
                      )}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Google My Business Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Google My Business
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium">Connected & Verified</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Profile Completeness</span>
                    <Badge variant="default">85%</Badge>
                  </div>
                  <Progress value={85} />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm">4.8/5 (124 reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Business hours updated</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Website link active</span>
                  </div>
                </div>

                <Button className="w-full">Manage GMB Profile</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="geo-targeting" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Geographic Targeting
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter location (e.g., San Francisco, CA)"
                    value={newTarget.location}
                    onChange={(e) => setNewTarget({ ...newTarget, location: e.target.value })}
                  />
                  <Input
                    placeholder="Radius (miles)"
                    type="number"
                    value={newTarget.radius}
                    onChange={(e) => setNewTarget({ ...newTarget, radius: e.target.value })}
                    className="w-32"
                  />
                  <Button onClick={handleAddGeoTarget}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2">
                  {geoTargeting.map((target, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{target.city}, {target.state}</div>
                        <div className="text-sm text-muted-foreground">{target.radius} mile radius</div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeGeoTarget(target.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  GEO Keyword Generator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter seed keyword"
                    value={seedKeyword}
                    onChange={(e) => setSeedKeyword(e.target.value)}
                  />
                  <Button onClick={handleGenerateKeywords}>Generate</Button>
                </div>

                <div className="space-y-2">
                  {geoKeywords.slice(0, 5).map((keyword, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{keyword.keyword}</div>
                        <div className="text-sm text-muted-foreground">
                          {keyword.searchVolume} searches • {keyword.localIntent}% local intent
                        </div>
                      </div>
                      <Badge variant="outline">
                        Difficulty: {keyword.difficulty}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="keywords" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5" />
                Local Keyword Rankings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {localKeywords.map((keyword, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{keyword.keyword}</div>
                      <div className="text-sm text-muted-foreground">
                        {keyword.volume.toLocaleString()} searches/month
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="font-bold text-2xl">#{keyword.rank}</div>
                        <div className="text-sm text-muted-foreground">Rank</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {keyword.rank <= 3 && <Badge variant="default">Top 3</Badge>}
                        {keyword.rank > 3 && keyword.rank <= 10 && <Badge variant="secondary">Page 1</Badge>}
                        {keyword.rank > 10 && <Badge variant="outline">Page 2+</Badge>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="citations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Link className="w-5 h-5" />
                Local Citations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {citations.map((citation, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{citation.name}</div>
                      <div className="text-sm text-muted-foreground">
                        NAP Consistency: {citation.consistency}%
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={citation.consistency} className="w-20" />
                      <div className="flex items-center gap-2">
                        {citation.status === 'verified' ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-yellow-600" />
                        )}
                        <Badge variant={citation.status === 'verified' ? 'default' : 'secondary'}>
                          {citation.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="competitors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Local Competitors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Competitor A', gmb: true, reviews: 124, rating: 4.8, rank: 2 },
                  { name: 'Competitor B', gmb: true, reviews: 89, rating: 4.5, rank: 1 },
                  { name: 'Competitor C', gmb: true, reviews: 76, rating: 4.7, rank: 4 },
                ].map((competitor, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{competitor.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {competitor.rating}/5 stars • {competitor.reviews} reviews
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="font-bold">#{competitor.rank}</div>
                        <div className="text-sm text-muted-foreground">Rank</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {competitor.gmb && <Badge variant="default">GMB</Badge>}
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm">{competitor.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}