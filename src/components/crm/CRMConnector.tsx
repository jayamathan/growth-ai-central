import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useCRM } from '@/hooks/useCRM';
import { Users, Link, Settings, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

export const CRMConnector = () => {
  const { integrations, loading, syncing, connectCRM, syncCRM } = useCRM();
  const [activeTab, setActiveTab] = useState('platforms');
  const [selectedPlatform, setSelectedPlatform] = useState('');
  const [credentials, setCredentials] = useState({
    apiKey: '',
    apiSecret: '',
    domain: '',
  });

  const platformOptions = [
    { id: 'hubspot', name: 'HubSpot', description: 'Popular CRM with marketing automation' },
    { id: 'mailchimp', name: 'Mailchimp', description: 'Email marketing platform with CRM features' },
    { id: 'zoho', name: 'Zoho CRM', description: 'Comprehensive business CRM solution' },
    { id: 'salesforce', name: 'Salesforce', description: 'Enterprise CRM platform' },
    { id: 'pipedrive', name: 'Pipedrive', description: 'Sales-focused CRM for small businesses' },
  ];

  const handleConnect = async () => {
    if (!selectedPlatform) return;
    
    await connectCRM(selectedPlatform, {
      ...credentials,
      platform: selectedPlatform,
    });
    
    // Reset form
    setCredentials({ apiKey: '', apiSecret: '', domain: '' });
    setSelectedPlatform('');
  };

  const connectedIntegrations = integrations.filter(i => i.isConnected);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-primary" />
            <CardTitle>CRM Integrations</CardTitle>
          </div>
          <CardDescription>
            Connect your CRM to enrich leads with campaign engagement data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="platforms">Platforms</TabsTrigger>
              <TabsTrigger value="connected">Connected</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="platforms" className="space-y-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="platform">Select CRM Platform</Label>
                  <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Choose a platform" />
                    </SelectTrigger>
                    <SelectContent>
                      {platformOptions.map(platform => (
                        <SelectItem key={platform.id} value={platform.id}>
                          {platform.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {selectedPlatform && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {platformOptions.find(p => p.id === selectedPlatform)?.description}
                    </p>
                  )}
                </div>

                {selectedPlatform && (
                  <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-medium">Connection Details</h4>
                    
                    {selectedPlatform === 'hubspot' && (
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor="api-key">API Key</Label>
                          <Input
                            id="api-key"
                            type="password"
                            placeholder="Enter your HubSpot API key"
                            value={credentials.apiKey}
                            onChange={(e) => setCredentials(prev => ({ ...prev, apiKey: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="domain">Portal Domain</Label>
                          <Input
                            id="domain"
                            placeholder="your-company.hubspot.com"
                            value={credentials.domain}
                            onChange={(e) => setCredentials(prev => ({ ...prev, domain: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    )}

                    {selectedPlatform === 'mailchimp' && (
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor="api-key">API Key</Label>
                          <Input
                            id="api-key"
                            type="password"
                            placeholder="Enter your Mailchimp API key"
                            value={credentials.apiKey}
                            onChange={(e) => setCredentials(prev => ({ ...prev, apiKey: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    )}

                    {selectedPlatform === 'zoho' && (
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor="api-key">Client ID</Label>
                          <Input
                            id="api-key"
                            placeholder="Enter your Zoho Client ID"
                            value={credentials.apiKey}
                            onChange={(e) => setCredentials(prev => ({ ...prev, apiKey: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="api-secret">Client Secret</Label>
                          <Input
                            id="api-secret"
                            type="password"
                            placeholder="Enter your Zoho Client Secret"
                            value={credentials.apiSecret}
                            onChange={(e) => setCredentials(prev => ({ ...prev, apiSecret: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={handleConnect}
                      disabled={loading || !credentials.apiKey}
                      className="w-full"
                    >
                      <Link className="h-4 w-4 mr-2" />
                      {loading ? 'Connecting...' : 'Connect to ' + platformOptions.find(p => p.id === selectedPlatform)?.name}
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="connected" className="space-y-4">
              {connectedIntegrations.length > 0 ? (
                <div className="space-y-3">
                  {connectedIntegrations.map(integration => (
                    <Card key={integration.id}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="h-3 w-3 bg-green-500 rounded-full" />
                            <CardTitle className="text-lg">{integration.name}</CardTitle>
                          </div>
                          <Badge variant="outline" className="text-green-600 border-green-600">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Connected
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <Label className="text-sm font-medium">Platform</Label>
                            <p className="text-sm text-muted-foreground mt-1 capitalize">
                              {integration.platform}
                            </p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium">Last Sync</Label>
                            <p className="text-sm text-muted-foreground mt-1">
                              {integration.lastSyncAt ? new Date(integration.lastSyncAt).toLocaleString() : 'Never'}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => syncCRM(integration.id)}
                            disabled={syncing}
                          >
                            <RefreshCw className={`h-4 w-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
                            {syncing ? 'Syncing...' : 'Sync Now'}
                          </Button>
                          <Button variant="outline" size="sm">
                            <Settings className="h-4 w-4 mr-2" />
                            Configure
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No CRM platforms connected yet</p>
                  <Button
                    variant="outline"
                    onClick={() => setActiveTab('platforms')}
                    className="mt-4"
                  >
                    Connect a Platform
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Sync Settings</CardTitle>
                  <CardDescription>
                    Configure how data is synchronized between platforms
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Auto Sync</Label>
                        <p className="text-sm text-muted-foreground">
                          Automatically sync data every 12 hours
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Bidirectional Sync</Label>
                        <p className="text-sm text-muted-foreground">
                          Sync data both ways between platforms
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Real-time Engagement Tracking</Label>
                        <p className="text-sm text-muted-foreground">
                          Track campaign engagement in real-time
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4 className="font-medium">Data Types to Sync</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Contacts</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Companies</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Deals/Opportunities</span>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Custom Properties</span>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};