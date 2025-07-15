import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useSEOData } from '@/hooks/useSEOData';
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
  TrendingUp
} from 'lucide-react';

export function LocalSEO() {
  const { localSEO, updateLocalSEO } = useSEOData();
  const [editing, setEditing] = useState(false);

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

  const competitors = [
    { name: 'Competitor A', gmb: true, reviews: 124, rating: 4.8, rank: 2 },
    { name: 'Competitor B', gmb: true, reviews: 89, rating: 4.5, rank: 1 },
    { name: 'Competitor C', gmb: true, reviews: 76, rating: 4.7, rank: 4 },
  ];

  const handleSave = () => {
    setEditing(false);
    // Save logic would go here
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profile">Business Profile</TabsTrigger>
          <TabsTrigger value="keywords">Local Keywords</TabsTrigger>
          <TabsTrigger value="citations">Citations</TabsTrigger>
          <TabsTrigger value="competitors">Local Competitors</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4">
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

                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Missing Information</h4>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                      <span>Add business photos</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                      <span>Update services list</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full">Manage GMB Profile</Button>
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

          <Card>
            <CardHeader>
              <CardTitle>Local Keyword Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { keyword: 'best marketing agency San Francisco', difficulty: 45, volume: 720 },
                  { keyword: 'content marketing services Bay Area', difficulty: 38, volume: 560 },
                  { keyword: 'SEO company near me', difficulty: 52, volume: 890 },
                ].map((opportunity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{opportunity.keyword}</div>
                      <div className="text-sm text-muted-foreground">
                        {opportunity.volume} searches/month
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={opportunity.difficulty < 50 ? 'default' : 'secondary'}>
                        Difficulty: {opportunity.difficulty}
                      </Badge>
                      <Button variant="outline" size="sm">Track</Button>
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

          <Card>
            <CardHeader>
              <CardTitle>Citation Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'Foursquare', impact: 'Medium', difficulty: 'Easy' },
                  { name: 'TripAdvisor', impact: 'High', difficulty: 'Medium' },
                  { name: 'Chamber of Commerce', impact: 'High', difficulty: 'Medium' },
                ].map((opportunity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{opportunity.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Impact: {opportunity.impact} • Difficulty: {opportunity.difficulty}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Add Citation</Button>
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
                {competitors.map((competitor, index) => (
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

          <Card>
            <CardHeader>
              <CardTitle>Competitive Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">4.8</div>
                    <div className="text-sm text-muted-foreground">Your Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">4.6</div>
                    <div className="text-sm text-muted-foreground">Avg Competitor</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">+0.2</div>
                    <div className="text-sm text-muted-foreground">Advantage</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Review Response Rate</span>
                    <div className="flex items-center gap-2">
                      <Progress value={85} className="w-20" />
                      <span className="text-sm">85%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Photo Count</span>
                    <div className="flex items-center gap-2">
                      <Progress value={60} className="w-20" />
                      <span className="text-sm">24 photos</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Post Frequency</span>
                    <div className="flex items-center gap-2">
                      <Progress value={75} className="w-20" />
                      <span className="text-sm">3/week</span>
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