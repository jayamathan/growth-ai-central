import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { useGenerativeEngineOptimization } from '@/hooks/useGenerativeEngineOptimization';
import { 
  Bot, 
  MessageSquare, 
  Shield, 
  TrendingUp, 
  Eye, 
  Search,
  Plus,
  Trash2,
  CheckCircle,
  AlertCircle,
  Star,
  Link
} from 'lucide-react';

export function GenerativeEngineOptimization() {
  const { 
    geoData, 
    loading, 
    addFAQ, 
    removeFAQ, 
    generateConversationalKeywords,
    calculateAIVisibilityScore
  } = useGenerativeEngineOptimization();

  const [newFAQ, setNewFAQ] = useState({ question: '', answer: '' });
  const [keywordTopic, setKeywordTopic] = useState('');

  const handleAddFAQ = () => {
    if (newFAQ.question.trim() && newFAQ.answer.trim()) {
      addFAQ({
        question: newFAQ.question,
        answer: newFAQ.answer,
        keywords: newFAQ.question.split(' ').filter(word => word.length > 2),
        aiRelevanceScore: Math.floor(Math.random() * 20) + 80,
      });
      setNewFAQ({ question: '', answer: '' });
    }
  };

  const handleGenerateKeywords = () => {
    if (keywordTopic.trim()) {
      generateConversationalKeywords(keywordTopic);
      setKeywordTopic('');
    }
  };

  if (loading) {
    return <div className="p-6">Loading GEO data...</div>;
  }

  if (!geoData) {
    return <div className="p-6">No GEO data available</div>;
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="visibility" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="visibility">AI Visibility</TabsTrigger>
          <TabsTrigger value="conversational">Conversational</TabsTrigger>
          <TabsTrigger value="credibility">Source Credibility</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
        </TabsList>

        <TabsContent value="visibility" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* AI Search Visibility Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="w-5 h-5" />
                  AI Search Visibility
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Overall Visibility Score</span>
                    <Badge variant="default">{geoData.aiSearchVisibility.overallVisibilityScore}%</Badge>
                  </div>
                  <Progress value={geoData.aiSearchVisibility.overallVisibilityScore} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 border rounded-lg">
                    <div className="font-bold text-xl">{geoData.aiSearchVisibility.chatGPTMentions}</div>
                    <div className="text-sm text-muted-foreground">ChatGPT</div>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="font-bold text-xl">{geoData.aiSearchVisibility.claudeMentions}</div>
                    <div className="text-sm text-muted-foreground">Claude</div>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="font-bold text-xl">{geoData.aiSearchVisibility.perplexityMentions}</div>
                    <div className="text-sm text-muted-foreground">Perplexity</div>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="font-bold text-xl">{geoData.aiSearchVisibility.bingChatMentions}</div>
                    <div className="text-sm text-muted-foreground">Bing Chat</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Mentions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Recent Mentions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {geoData.aiSearchVisibility.mentionContext.map((mention, index) => (
                    <div key={index} className="p-3 border rounded-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{mention.platform}</Badge>
                        <Badge variant={mention.sentiment === 'positive' ? 'default' : 'secondary'}>
                          {mention.sentiment}
                        </Badge>
                      </div>
                      <div className="text-sm font-medium">{mention.query}</div>
                      <div className="text-sm text-muted-foreground line-clamp-2">
                        {mention.context}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="conversational" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* FAQ Management */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  FAQ Structure
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Input
                    placeholder="Add new FAQ question"
                    value={newFAQ.question}
                    onChange={(e) => setNewFAQ({ ...newFAQ, question: e.target.value })}
                  />
                  <Textarea
                    placeholder="Add FAQ answer"
                    value={newFAQ.answer}
                    onChange={(e) => setNewFAQ({ ...newFAQ, answer: e.target.value })}
                    className="min-h-[100px]"
                  />
                  <Button onClick={handleAddFAQ} className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add FAQ
                  </Button>
                </div>

                <div className="space-y-2">
                  {geoData.conversationalOptimization.faqStructure.map((faq, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-sm">{faq.question}</div>
                          <div className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {faq.answer}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {faq.aiRelevanceScore}%
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFAQ(index)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Conversational Keywords */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  Conversational Keywords
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter topic for conversational keywords"
                    value={keywordTopic}
                    onChange={(e) => setKeywordTopic(e.target.value)}
                  />
                  <Button onClick={handleGenerateKeywords}>Generate</Button>
                </div>

                <div className="space-y-2">
                  {geoData.conversationalOptimization.conversationalKeywords.map((keyword, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="font-medium text-sm">{keyword}</div>
                      <Badge variant="outline">Conversational</Badge>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Optimization Score</span>
                    <Badge variant="default">{geoData.conversationalOptimization.optimizationScore}%</Badge>
                  </div>
                  <Progress value={geoData.conversationalOptimization.optimizationScore} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="credibility" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Source Credibility */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Source Credibility
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Authority Score</span>
                    <Badge variant="default">{geoData.sourceCredibility.authorityScore}%</Badge>
                  </div>
                  <Progress value={geoData.sourceCredibility.authorityScore} />
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium">Trust Signals</h4>
                  {geoData.sourceCredibility.trustSignals.map((signal, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        {signal.status === 'present' ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-yellow-600" />
                        )}
                        <span className="text-sm">{signal.type.replace('_', ' ')}</span>
                      </div>
                      <Badge variant={signal.status === 'present' ? 'default' : 'secondary'}>
                        {signal.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Expertise Markers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5" />
                  Expertise Markers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {geoData.sourceCredibility.expertiseMarkers.map((marker, index) => (
                  <div key={index} className="p-3 border rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{marker.type.replace('_', ' ')}</span>
                      <Badge variant={marker.strength === 'strong' ? 'default' : 'secondary'}>
                        {marker.strength}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {marker.description}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Optimization Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Optimization Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <div className="font-medium text-sm">Improve FAQ Structure</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Add more conversational Q&A pairs to increase AI visibility
                    </div>
                    <Badge variant="outline" className="mt-2">High Impact</Badge>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="font-medium text-sm">Enhance Source Citations</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Add more authoritative backlinks and references
                    </div>
                    <Badge variant="outline" className="mt-2">Medium Impact</Badge>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="font-medium text-sm">Optimize Content Format</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Structure content for better AI extraction
                    </div>
                    <Badge variant="outline" className="mt-2">Medium Impact</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 border rounded-lg">
                    <div className="font-bold text-xl">
                      {geoData.aiSearchVisibility.chatGPTMentions + 
                       geoData.aiSearchVisibility.claudeMentions + 
                       geoData.aiSearchVisibility.perplexityMentions + 
                       geoData.aiSearchVisibility.bingChatMentions + 
                       geoData.aiSearchVisibility.bardMentions}
                    </div>
                    <div className="text-sm text-muted-foreground">Total Mentions</div>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="font-bold text-xl">{geoData.conversationalOptimization.faqStructure.length}</div>
                    <div className="text-sm text-muted-foreground">FAQs</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">AI Visibility Score</span>
                    <Badge variant="default">{calculateAIVisibilityScore()}%</Badge>
                  </div>
                  <Progress value={calculateAIVisibilityScore()} />
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium">Last Updated</div>
                  <div className="text-sm text-muted-foreground">
                    {geoData.lastUpdated.toLocaleDateString()}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}