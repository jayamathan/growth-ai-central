import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useCRM } from '@/hooks/useCRM';
import { Activity, Mail, Globe, Share2, MousePointer, Eye, Download, Clock } from 'lucide-react';

export const EngagementTracker = () => {
  const { contacts, analytics } = useCRM();

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const mockEngagementEvents = [
    {
      id: 'event_1',
      contactId: 'contact_1',
      type: 'email_open',
      source: 'Newsletter Campaign',
      timestamp: '2024-01-23T10:15:00Z',
      metadata: { campaignId: 'campaign_1', subject: 'New Product Launch' },
    },
    {
      id: 'event_2',
      contactId: 'contact_1',
      type: 'website_visit',
      source: 'Pricing Page',
      timestamp: '2024-01-23T10:20:00Z',
      metadata: { url: '/pricing', duration: 120 },
    },
    {
      id: 'event_3',
      contactId: 'contact_1',
      type: 'email_click',
      source: 'Newsletter Campaign',
      timestamp: '2024-01-23T10:25:00Z',
      metadata: { campaignId: 'campaign_1', url: '/product/demo' },
    },
    {
      id: 'event_4',
      contactId: 'contact_2',
      type: 'download',
      source: 'Whitepaper',
      timestamp: '2024-01-23T11:30:00Z',
      metadata: { resource: 'Marketing Automation Guide', size: '2.5MB' },
    },
    {
      id: 'event_5',
      contactId: 'contact_2',
      type: 'social_view',
      source: 'LinkedIn Post',
      timestamp: '2024-01-23T12:00:00Z',
      metadata: { platform: 'linkedin', engagement: 'view' },
    },
  ];

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'email_open':
        return <Mail className="h-4 w-4 text-blue-500" />;
      case 'email_click':
        return <MousePointer className="h-4 w-4 text-green-500" />;
      case 'website_visit':
        return <Globe className="h-4 w-4 text-purple-500" />;
      case 'social_view':
        return <Eye className="h-4 w-4 text-orange-500" />;
      case 'download':
        return <Download className="h-4 w-4 text-red-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'email_open':
        return 'bg-blue-50 border-blue-200';
      case 'email_click':
        return 'bg-green-50 border-green-200';
      case 'website_visit':
        return 'bg-purple-50 border-purple-200';
      case 'social_view':
        return 'bg-orange-50 border-orange-200';
      case 'download':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const formatEventDescription = (event: any) => {
    switch (event.type) {
      case 'email_open':
        return `Opened email: ${event.metadata.subject}`;
      case 'email_click':
        return `Clicked link in email to ${event.metadata.url}`;
      case 'website_visit':
        return `Visited ${event.source} for ${event.metadata.duration}s`;
      case 'social_view':
        return `Viewed ${event.source} on ${event.metadata.platform}`;
      case 'download':
        return `Downloaded ${event.metadata.resource}`;
      default:
        return `Engaged with ${event.source}`;
    }
  };

  const recentEvents = mockEngagementEvents
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10);

  const eventsByContact = mockEngagementEvents.reduce((acc, event) => {
    if (!acc[event.contactId]) {
      acc[event.contactId] = [];
    }
    acc[event.contactId].push(event);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="space-y-6">
      {/* Engagement Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Activity className="h-4 w-4 mr-2 text-primary" />
              Total Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockEngagementEvents.length}
            </div>
            <p className="text-sm text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Mail className="h-4 w-4 mr-2 text-blue-500" />
              Email Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500">
              {mockEngagementEvents.filter(e => e.type.startsWith('email')).length}
            </div>
            <p className="text-sm text-muted-foreground">Opens & clicks</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Globe className="h-4 w-4 mr-2 text-purple-500" />
              Website Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-500">
              {mockEngagementEvents.filter(e => e.type === 'website_visit').length}
            </div>
            <p className="text-sm text-muted-foreground">Page visits</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Share2 className="h-4 w-4 mr-2 text-orange-500" />
              Social Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-500">
              {mockEngagementEvents.filter(e => e.type === 'social_view').length}
            </div>
            <p className="text-sm text-muted-foreground">Social engagement</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Tracking */}
      <Tabs defaultValue="activity" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="activity">Activity Feed</TabsTrigger>
          <TabsTrigger value="contacts">By Contact</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2 text-primary" />
                Recent Engagement Activity
              </CardTitle>
              <CardDescription>
                Real-time feed of contact engagement across all channels
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentEvents.map((event) => {
                  const contact = contacts.find(c => c.id === event.contactId);
                  if (!contact) return null;

                  return (
                    <div
                      key={event.id}
                      className={`flex items-center space-x-3 p-3 rounded-lg border ${getEventColor(event.type)}`}
                    >
                      <div className="flex-shrink-0">
                        {getEventIcon(event.type)}
                      </div>
                      
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="" alt={contact.firstName} />
                        <AvatarFallback className="text-sm">
                          {getInitials(contact.firstName, contact.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">
                            {contact.firstName} {contact.lastName}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {contact.company}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {formatEventDescription(event)}
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>
                          {new Date(event.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Engagement by Contact</CardTitle>
              <CardDescription>
                Individual contact engagement patterns and activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {contacts.map((contact) => {
                  const contactEvents = eventsByContact[contact.id] || [];
                  const emailEvents = contactEvents.filter(e => e.type.startsWith('email'));
                  const websiteEvents = contactEvents.filter(e => e.type === 'website_visit');
                  const socialEvents = contactEvents.filter(e => e.type === 'social_view');

                  return (
                    <div key={contact.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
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
                        <Badge variant="outline">
                          {contactEvents.length} events
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="flex items-center justify-center space-x-2 mb-2">
                            <Mail className="h-4 w-4 text-blue-500" />
                            <span className="text-sm font-medium">Email</span>
                          </div>
                          <div className="text-lg font-bold text-blue-500">
                            {emailEvents.length}
                          </div>
                          <p className="text-xs text-muted-foreground">interactions</p>
                        </div>

                        <div className="text-center">
                          <div className="flex items-center justify-center space-x-2 mb-2">
                            <Globe className="h-4 w-4 text-purple-500" />
                            <span className="text-sm font-medium">Website</span>
                          </div>
                          <div className="text-lg font-bold text-purple-500">
                            {websiteEvents.length}
                          </div>
                          <p className="text-xs text-muted-foreground">visits</p>
                        </div>

                        <div className="text-center">
                          <div className="flex items-center justify-center space-x-2 mb-2">
                            <Share2 className="h-4 w-4 text-orange-500" />
                            <span className="text-sm font-medium">Social</span>
                          </div>
                          <div className="text-lg font-bold text-orange-500">
                            {socialEvents.length}
                          </div>
                          <p className="text-xs text-muted-foreground">engagements</p>
                        </div>
                      </div>

                      {contactEvents.length > 0 && (
                        <div className="mt-4">
                          <h5 className="font-medium text-sm mb-2">Recent Activity</h5>
                          <div className="space-y-2">
                            {contactEvents.slice(0, 3).map((event) => (
                              <div key={event.id} className="flex items-center space-x-2 text-sm">
                                {getEventIcon(event.type)}
                                <span className="flex-1 truncate">
                                  {formatEventDescription(event)}
                                </span>
                                <span className="text-muted-foreground">
                                  {new Date(event.timestamp).toLocaleDateString()}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Engagement Patterns</CardTitle>
                <CardDescription>
                  How contacts interact with your content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Email Opens</span>
                      <span className="text-sm">40%</span>
                    </div>
                    <Progress value={40} className="mb-1" />
                    <p className="text-xs text-muted-foreground">
                      Most common interaction type
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Website Visits</span>
                      <span className="text-sm">30%</span>
                    </div>
                    <Progress value={30} className="mb-1" />
                    <p className="text-xs text-muted-foreground">
                      Second most common
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Email Clicks</span>
                      <span className="text-sm">20%</span>
                    </div>
                    <Progress value={20} className="mb-1" />
                    <p className="text-xs text-muted-foreground">
                      High-intent actions
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Social Views</span>
                      <span className="text-sm">10%</span>
                    </div>
                    <Progress value={10} className="mb-1" />
                    <p className="text-xs text-muted-foreground">
                      Growing channel
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Top Performing Content</CardTitle>
                <CardDescription>
                  Content that drives the most engagement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-sm">Newsletter Campaign</h4>
                      <p className="text-xs text-muted-foreground">
                        New Product Launch
                      </p>
                    </div>
                    <Badge variant="outline">
                      2 opens
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-sm">Pricing Page</h4>
                      <p className="text-xs text-muted-foreground">
                        Website visit
                      </p>
                    </div>
                    <Badge variant="outline">
                      1 visit
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-sm">Marketing Guide</h4>
                      <p className="text-xs text-muted-foreground">
                        Whitepaper download
                      </p>
                    </div>
                    <Badge variant="outline">
                      1 download
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};