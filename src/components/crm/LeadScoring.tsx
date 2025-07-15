import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useCRM } from '@/hooks/useCRM';
import { TrendingUp, TrendingDown, Target, Flame, Snowflake, Users, BarChart3 } from 'lucide-react';

export const LeadScoring = () => {
  const { contacts, engagementScores, analytics } = useCRM();

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-red-500';
    if (score >= 60) return 'text-orange-500';
    if (score >= 40) return 'text-yellow-500';
    return 'text-gray-500';
  };

  const getScoreIcon = (tier: string) => {
    switch (tier) {
      case 'hot':
        return <Flame className="h-4 w-4 text-red-500" />;
      case 'warm':
        return <TrendingUp className="h-4 w-4 text-orange-500" />;
      case 'cold':
        return <TrendingDown className="h-4 w-4 text-yellow-500" />;
      default:
        return <Snowflake className="h-4 w-4 text-gray-500" />;
    }
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const topScores = engagementScores
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Score Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Target className="h-4 w-4 mr-2 text-primary" />
              Average Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {analytics?.engagement.averageScore || 0}
            </div>
            <p className="text-sm text-muted-foreground">Out of 100</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Flame className="h-4 w-4 mr-2 text-red-500" />
              Hot Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">
              {analytics?.contacts.byTier.hot || 0}
            </div>
            <p className="text-sm text-muted-foreground">Score ≥ 80</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <TrendingUp className="h-4 w-4 mr-2 text-orange-500" />
              Warm Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-500">
              {analytics?.contacts.byTier.warm || 0}
            </div>
            <p className="text-sm text-muted-foreground">Score 60-79</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Users className="h-4 w-4 mr-2 text-blue-500" />
              Total Contacts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics?.contacts.total || 0}
            </div>
            <p className="text-sm text-muted-foreground">Being scored</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Scoring */}
      <Tabs defaultValue="leaderboard" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="leaderboard">Top Performers</TabsTrigger>
          <TabsTrigger value="breakdown">Score Breakdown</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="leaderboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                Lead Scoring Leaderboard
              </CardTitle>
              <CardDescription>
                Top performing leads based on engagement scores
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topScores.map((score, index) => {
                  const contact = contacts.find(c => c.id === score.contactId);
                  if (!contact) return null;

                  return (
                    <div key={contact.id} className="flex items-center space-x-4 p-4 rounded-lg border">
                      <div className="flex items-center space-x-3">
                        <div className="bg-primary/10 text-primary font-bold rounded-full w-8 h-8 flex items-center justify-center">
                          {index + 1}
                        </div>
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="" alt={contact.firstName} />
                          <AvatarFallback>
                            {getInitials(contact.firstName, contact.lastName)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">
                            {contact.firstName} {contact.lastName}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {contact.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex-1 ml-4">
                        <div className="flex items-center space-x-2 mb-1">
                          {getScoreIcon(score.tier)}
                          <span className={`font-bold ${getScoreColor(score.score)}`}>
                            {score.score}
                          </span>
                          <Badge variant="outline" className="capitalize">
                            {score.tier}
                          </Badge>
                        </div>
                        <Progress value={score.score} className="w-full" />
                      </div>

                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">
                          Last updated
                        </div>
                        <div className="text-sm">
                          {new Date(score.updatedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="breakdown" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Score Component Analysis</CardTitle>
              <CardDescription>
                How different activities contribute to lead scores
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {topScores.slice(0, 3).map((score) => {
                  const contact = contacts.find(c => c.id === score.contactId);
                  if (!contact) return null;

                  return (
                    <div key={contact.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="" alt={contact.firstName} />
                            <AvatarFallback className="text-sm">
                              {getInitials(contact.firstName, contact.lastName)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">
                              {contact.firstName} {contact.lastName}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Overall Score: {score.score}
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline" className="capitalize">
                          {score.tier}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Email Engagement</span>
                            <span className="text-sm">{score.components.email.score}</span>
                          </div>
                          <Progress value={score.components.email.score} className="mb-1" />
                          <p className="text-xs text-muted-foreground">
                            {score.components.email.opensLast30Days} opens, {score.components.email.clicksLast30Days} clicks
                          </p>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Website Activity</span>
                            <span className="text-sm">{score.components.website.score}</span>
                          </div>
                          <Progress value={score.components.website.score} className="mb-1" />
                          <p className="text-xs text-muted-foreground">
                            {score.components.website.pagesViewed} pages, {score.components.website.downloadsLast30Days} downloads
                          </p>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Social Engagement</span>
                            <span className="text-sm">{score.components.social.score}</span>
                          </div>
                          <Progress value={score.components.social.score} className="mb-1" />
                          <p className="text-xs text-muted-foreground">
                            {score.components.social.postsViewed} views, {score.components.social.sharesLast30Days} shares
                          </p>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Campaign Response</span>
                            <span className="text-sm">{score.components.campaign.score}</span>
                          </div>
                          <Progress value={score.components.campaign.score} className="mb-1" />
                          <p className="text-xs text-muted-foreground">
                            {score.components.campaign.campaignsEngaged}/{score.components.campaign.campaignsReceived} campaigns
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Score Distribution</CardTitle>
              <CardDescription>
                How your leads are distributed across score ranges
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analytics?.engagement.scoreDistribution && Object.entries(analytics.engagement.scoreDistribution).map(([range, count]) => (
                  <div key={range} className="flex items-center space-x-4">
                    <div className="w-20 text-sm font-medium">{range}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <Progress 
                          value={(count / analytics.contacts.total) * 100} 
                          className="flex-1" 
                        />
                        <span className="text-sm text-muted-foreground">{count} contacts</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Score Changes</CardTitle>
              <CardDescription>
                Latest engagement score updates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topScores.filter(s => s.history.length > 0).map((score) => {
                  const contact = contacts.find(c => c.id === score.contactId);
                  const latestChange = score.history[0];
                  
                  if (!contact) return null;

                  return (
                    <div key={contact.id} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="" alt={contact.firstName} />
                        <AvatarFallback className="text-sm">
                          {getInitials(contact.firstName, contact.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{contact.firstName} {contact.lastName}</span>
                          <Badge variant="outline" className="capitalize">
                            {latestChange.tier}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {latestChange.reason}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{latestChange.score}</div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(latestChange.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};