import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSEOData } from '@/hooks/useSEOData';
import { 
  Search, 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Filter,
  BarChart3,
  Eye,
  Star,
  Trash2
} from 'lucide-react';

export function KeywordResearch() {
  const { keywords, addKeyword, removeKeyword } = useSEOData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompetition, setSelectedCompetition] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const filteredKeywords = keywords.filter(keyword => {
    const matchesSearch = keyword.keyword.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCompetition = selectedCompetition === 'all' || keyword.competition === selectedCompetition;
    const matchesDifficulty = selectedDifficulty === 'all' || 
      (selectedDifficulty === 'easy' && keyword.difficulty <= 30) ||
      (selectedDifficulty === 'medium' && keyword.difficulty > 30 && keyword.difficulty <= 70) ||
      (selectedDifficulty === 'hard' && keyword.difficulty > 70);
    
    return matchesSearch && matchesCompetition && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 30) return 'text-green-600';
    if (difficulty <= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getDifficultyVariant = (difficulty: number) => {
    if (difficulty <= 30) return 'default';
    if (difficulty <= 70) return 'secondary';
    return 'destructive';
  };

  const getCompetitionColor = (competition: string) => {
    switch (competition) {
      case 'low': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'high': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const suggestedKeywords = [
    { keyword: 'content marketing tips', searchVolume: 2400, difficulty: 45, competition: 'medium' },
    { keyword: 'SEO best practices', searchVolume: 3600, difficulty: 55, competition: 'high' },
    { keyword: 'local business marketing', searchVolume: 1800, difficulty: 35, competition: 'low' },
    { keyword: 'digital marketing strategy', searchVolume: 5400, difficulty: 65, competition: 'high' },
  ];

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5" />
            Keyword Research
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search keywords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCompetition} onValueChange={setSelectedCompetition}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Competition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Competition</SelectItem>
                <SelectItem value="low">Low Competition</SelectItem>
                <SelectItem value="medium">Medium Competition</SelectItem>
                <SelectItem value="high">High Competition</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Difficulty</SelectItem>
                <SelectItem value="easy">Easy (1-30)</SelectItem>
                <SelectItem value="medium">Medium (31-70)</SelectItem>
                <SelectItem value="hard">Hard (71-100)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="tracked" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tracked">Tracked Keywords ({keywords.length})</TabsTrigger>
          <TabsTrigger value="suggestions">Keyword Suggestions</TabsTrigger>
          <TabsTrigger value="research">Research New Keywords</TabsTrigger>
        </TabsList>

        <TabsContent value="tracked" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Tracked Keywords</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredKeywords.length === 0 ? (
                  <div className="text-center py-8">
                    <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No keywords found matching your filters</p>
                  </div>
                ) : (
                  filteredKeywords.map((keyword) => (
                    <div key={keyword.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{keyword.keyword}</div>
                        <div className="text-sm text-muted-foreground mt-1">
                          {keyword.searchVolume.toLocaleString()} searches/month • {keyword.intent}
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          {keyword.relatedKeywords.slice(0, 3).map((related, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {related}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className={`font-semibold ${getDifficultyColor(keyword.difficulty)}`}>
                            {keyword.difficulty}
                          </div>
                          <div className="text-xs text-muted-foreground">Difficulty</div>
                        </div>
                        <div className="text-center">
                          <div className={`font-semibold ${getCompetitionColor(keyword.competition)}`}>
                            {keyword.competition}
                          </div>
                          <div className="text-xs text-muted-foreground">Competition</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">#{keyword.currentRank || 'N/A'}</div>
                          <div className="text-xs text-muted-foreground">Current</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">#{keyword.targetRank}</div>
                          <div className="text-xs text-muted-foreground">Target</div>
                        </div>
                        <div className="flex items-center gap-2">
                          {keyword.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-600" />}
                          {keyword.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-600" />}
                          {keyword.trend === 'stable' && <Target className="w-4 h-4 text-blue-600" />}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeKeyword(keyword.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suggestions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Keyword Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {suggestedKeywords.map((suggestion, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{suggestion.keyword}</div>
                      <div className="text-sm text-muted-foreground">
                        {suggestion.searchVolume.toLocaleString()} searches/month
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={getDifficultyVariant(suggestion.difficulty)}>
                        Difficulty: {suggestion.difficulty}
                      </Badge>
                      <Badge variant="outline" className={getCompetitionColor(suggestion.competition)}>
                        {suggestion.competition}
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addKeyword({
                          id: Date.now().toString(),
                          keyword: suggestion.keyword,
                          searchVolume: suggestion.searchVolume,
                          difficulty: suggestion.difficulty,
                          competition: suggestion.competition as 'low' | 'medium' | 'high',
                          targetRank: 10,
                          trend: 'stable',
                          intent: 'informational',
                          relatedKeywords: []
                        })}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Track
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="research" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Research New Keywords</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Input
                    placeholder="Enter seed keyword..."
                    className="flex-1"
                  />
                  <Button>
                    <Search className="w-4 h-4 mr-2" />
                    Research
                  </Button>
                </div>
                <div className="text-center py-8">
                  <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Enter a seed keyword to discover new keyword opportunities
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}