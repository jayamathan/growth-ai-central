import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useCRM } from '@/hooks/useCRM';
import { Bell, AlertTriangle, CheckCircle, X, Plus, Settings } from 'lucide-react';

export const LeadAlerts = () => {
  const { alerts, contacts, markAlertAsRead, dismissAlert } = useCRM();
  const [activeTab, setActiveTab] = useState('active');
  const [newAlertType, setNewAlertType] = useState('');
  const [newAlertThreshold, setNewAlertThreshold] = useState('85');

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-50 border-red-200';
      case 'high':
        return 'bg-orange-50 border-orange-200';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <Badge variant="destructive">Urgent</Badge>;
      case 'high':
        return <Badge className="bg-orange-500">High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-500">Medium</Badge>;
      default:
        return <Badge variant="secondary">Low</Badge>;
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'score_threshold':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'high_engagement':
        return <Bell className="h-4 w-4 text-blue-500" />;
      default:
        return <Bell className="h-4 w-4 text-gray-500" />;
    }
  };

  const activeAlerts = alerts.filter(alert => alert.isActive && !alert.isRead);
  const readAlerts = alerts.filter(alert => alert.isRead);

  const handleMarkAsRead = (alertId: string) => {
    markAlertAsRead(alertId);
  };

  const handleDismiss = (alertId: string) => {
    dismissAlert(alertId);
  };

  return (
    <div className="space-y-6">
      {/* Alert Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Bell className="h-4 w-4 mr-2 text-primary" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {activeAlerts.length}
            </div>
            <p className="text-sm text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2 text-red-500" />
              High Priority
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">
              {activeAlerts.filter(a => a.priority === 'high' || a.priority === 'urgent').length}
            </div>
            <p className="text-sm text-muted-foreground">Urgent & high</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
              Resolved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">
              {readAlerts.length}
            </div>
            <p className="text-sm text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Settings className="h-4 w-4 mr-2 text-gray-500" />
              Alert Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              3
            </div>
            <p className="text-sm text-muted-foreground">Active rules</p>
          </CardContent>
        </Card>
      </div>

      {/* Alert Management */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active">Active Alerts</TabsTrigger>
          <TabsTrigger value="history">Alert History</TabsTrigger>
          <TabsTrigger value="settings">Alert Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="h-5 w-5 mr-2 text-primary" />
                Active Lead Alerts
              </CardTitle>
              <CardDescription>
                Leads that require immediate attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              {activeAlerts.length > 0 ? (
                <div className="space-y-3">
                  {activeAlerts.map((alert) => {
                    const contact = contacts.find(c => c.id === alert.contactId);
                    if (!contact) return null;

                    return (
                      <div
                        key={alert.id}
                        className={`p-4 rounded-lg border ${getPriorityColor(alert.priority)}`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            {getAlertIcon(alert.type)}
                            <div>
                              <h4 className="font-medium">{alert.title}</h4>
                              <p className="text-sm text-muted-foreground">
                                {new Date(alert.createdAt).toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {getPriorityBadge(alert.priority)}
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDismiss(alert.id)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 mb-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="" alt={contact.firstName} />
                            <AvatarFallback className="text-sm">
                              {getInitials(contact.firstName, contact.lastName)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h5 className="font-medium">
                              {contact.firstName} {contact.lastName}
                            </h5>
                            <p className="text-sm text-muted-foreground">
                              {contact.company} • {contact.email}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm mb-3">{alert.message}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {alert.actions.notify && (
                              <Badge variant="outline" className="text-xs">
                                Notification sent
                              </Badge>
                            )}
                            {alert.actions.createTask && (
                              <Badge variant="outline" className="text-xs">
                                Task created
                              </Badge>
                            )}
                            {alert.actions.assignTo && (
                              <Badge variant="outline" className="text-xs">
                                Assigned to {alert.actions.assignTo}
                              </Badge>
                            )}
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleMarkAsRead(alert.id)}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Mark as Read
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No active alerts</p>
                  <p className="text-sm">You're all caught up!</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Alert History</CardTitle>
              <CardDescription>
                Previously resolved alerts and their outcomes
              </CardDescription>
            </CardHeader>
            <CardContent>
              {readAlerts.length > 0 ? (
                <div className="space-y-3">
                  {readAlerts.map((alert) => {
                    const contact = contacts.find(c => c.id === alert.contactId);
                    if (!contact) return null;

                    return (
                      <div
                        key={alert.id}
                        className="p-4 rounded-lg border bg-muted/20"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            {getAlertIcon(alert.type)}
                            <div>
                              <h4 className="font-medium text-muted-foreground">
                                {alert.title}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                {contact.firstName} {contact.lastName} • {contact.company}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="bg-green-50">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Resolved
                            </Badge>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground mb-2">
                          {alert.message}
                        </p>

                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>
                            Created: {new Date(alert.createdAt).toLocaleDateString()}
                          </span>
                          <span>
                            Resolved: {alert.resolvedAt ? new Date(alert.resolvedAt).toLocaleDateString() : 'N/A'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No alert history</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Alert Rules</CardTitle>
              <CardDescription>
                Configure when and how alerts are triggered
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Existing Rules */}
              <div className="space-y-3">
                <h4 className="font-medium">Active Rules</h4>
                
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h5 className="font-medium">High Engagement Score</h5>
                      <p className="text-sm text-muted-foreground">
                        Alert when lead score reaches 85 or higher
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span>• Notify sales team</span>
                    <span>• Create follow-up task</span>
                  </div>
                </div>

                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h5 className="font-medium">Multiple Engagements</h5>
                      <p className="text-sm text-muted-foreground">
                        Alert when 3+ engagements occur in 24 hours
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span>• Send notification</span>
                    <span>• Add to nurture sequence</span>
                  </div>
                </div>
              </div>

              {/* Create New Rule */}
              <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium">Create New Alert Rule</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="alert-type">Alert Type</Label>
                    <Select value={newAlertType} onValueChange={setNewAlertType}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select alert type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="score_threshold">Score Threshold</SelectItem>
                        <SelectItem value="high_engagement">High Engagement</SelectItem>
                        <SelectItem value="lifecycle_change">Lifecycle Change</SelectItem>
                        <SelectItem value="re_engagement">Re-engagement</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="alert-threshold">Threshold</Label>
                    <Input
                      id="alert-threshold"
                      type="number"
                      value={newAlertThreshold}
                      onChange={(e) => setNewAlertThreshold(e.target.value)}
                      placeholder="85"
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Actions</Label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Send notification</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Create task</span>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Assign to sales team</span>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Add to sequence</span>
                      <Switch />
                    </div>
                  </div>
                </div>

                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Alert Rule
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
