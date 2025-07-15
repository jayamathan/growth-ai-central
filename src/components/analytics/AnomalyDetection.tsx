import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AnomalyEvent, AnomalySettings } from "@/types/analytics";
import { 
  AlertTriangle, 
  TrendingDown, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  Settings,
  Bell,
  Eye,
  EyeOff,
  Zap,
  Shield,
  AlertCircle,
  Mail,
  Smartphone,
  MessageSquare
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface AnomalyDetectionProps {
  anomalies: AnomalyEvent[];
  settings: AnomalySettings;
}

export const AnomalyDetection = ({ anomalies, settings }: AnomalyDetectionProps) => {
  const [selectedAnomaly, setSelectedAnomaly] = useState<AnomalyEvent | null>(null);
  const [alertSettings, setAlertSettings] = useState(settings);
  const [activeTab, setActiveTab] = useState('active');

  const handleAnomalyAction = (anomaly: AnomalyEvent, action: 'acknowledge' | 'resolve') => {
    const actionMessages = {
      acknowledge: 'Anomaly acknowledged. Monitoring continues.',
      resolve: 'Anomaly marked as resolved.'
    };

    toast({
      title: "Action Completed",
      description: actionMessages[action],
    });

    console.log(`${action} anomaly:`, anomaly.id);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-50';
      case 'high': return 'text-red-500 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return AlertTriangle;
      case 'high': return AlertTriangle;
      case 'medium': return AlertCircle;
      case 'low': return Eye;
      default: return AlertCircle;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'performance_drop': return TrendingDown;
      case 'engagement_spike': return TrendingUp;
      case 'conversion_anomaly': return Zap;
      case 'budget_overspend': return AlertTriangle;
      default: return AlertCircle;
    }
  };

  const activeAnomalies = anomalies.filter(a => a.status === 'active');
  const resolvedAnomalies = anomalies.filter(a => a.status === 'resolved');

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Anomaly Detection & Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{activeAnomalies.length}</div>
              <div className="text-sm text-muted-foreground">Active Anomalies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {activeAnomalies.filter(a => a.severity === 'high' || a.severity === 'critical').length}
              </div>
              <div className="text-sm text-muted-foreground">High Priority</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{resolvedAnomalies.length}</div>
              <div className="text-sm text-muted-foreground">Resolved Today</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {alertSettings.alertPreferences.email ? 'ON' : 'OFF'}
              </div>
              <div className="text-sm text-muted-foreground">Alerts Status</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active">Active Anomalies</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeAnomalies.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                <h3 className="font-medium mb-2">All Clear!</h3>
                <p className="text-sm text-muted-foreground">
                  No active anomalies detected. Your campaigns are performing as expected.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {activeAnomalies.map((anomaly) => {
                const SeverityIcon = getSeverityIcon(anomaly.severity);
                const TypeIcon = getTypeIcon(anomaly.type);
                
                return (
                  <Card key={anomaly.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${getSeverityColor(anomaly.severity)}`}>
                            <SeverityIcon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <TypeIcon className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">{anomaly.channel}</span>
                              <span className="text-muted-foreground">•</span>
                              <span className="text-sm text-muted-foreground">{anomaly.metric}</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              Detected {new Date(anomaly.detectedAt).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline" className={getSeverityColor(anomaly.severity)}>
                          {anomaly.severity}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-red-600">{anomaly.currentValue}</div>
                          <div className="text-xs text-muted-foreground">Current</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-muted-foreground">{anomaly.expectedValue}</div>
                          <div className="text-xs text-muted-foreground">Expected</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-red-600">{anomaly.deviationPercentage}%</div>
                          <div className="text-xs text-muted-foreground">Deviation</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div>
                          <span className="text-sm font-medium">Possible Causes:</span>
                          <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                            {anomaly.aiInsights.possibleCauses.slice(0, 2).map((cause, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <div className="w-1 h-1 bg-muted-foreground rounded-full mt-2 flex-shrink-0"></div>
                                {cause}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <span className="text-sm font-medium">Quick Fixes:</span>
                          <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                            {anomaly.aiInsights.quickFixes.slice(0, 2).map((fix, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <div className="w-1 h-1 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                {fix}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 mt-4 pt-4 border-t">
                        <Button 
                          size="sm"
                          onClick={() => handleAnomalyAction(anomaly, 'acknowledge')}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          Acknowledge
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleAnomalyAction(anomaly, 'resolve')}
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Resolve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setSelectedAnomaly(anomaly)}
                        >
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Anomaly History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {resolvedAnomalies.map((anomaly) => {
                  const TypeIcon = getTypeIcon(anomaly.type);
                  
                  return (
                    <div key={anomaly.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                      <div className="flex items-center gap-3">
                        <TypeIcon className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{anomaly.channel} - {anomaly.metric}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(anomaly.detectedAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-green-600">
                          {anomaly.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {anomaly.deviationPercentage}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Alert Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium mb-3">Global Sensitivity</h4>
                <Select value={alertSettings.globalSensitivity} onValueChange={(value) => 
                  setAlertSettings({...alertSettings, globalSensitivity: value as any})
                }>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low - Only critical anomalies</SelectItem>
                    <SelectItem value="medium">Medium - Balanced detection</SelectItem>
                    <SelectItem value="high">High - Detect minor changes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <h4 className="font-medium mb-3">Alert Channels</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>Email Notifications</span>
                    </div>
                    <Switch 
                      checked={alertSettings.alertPreferences.email}
                      onCheckedChange={(checked) => 
                        setAlertSettings({
                          ...alertSettings,
                          alertPreferences: {
                            ...alertSettings.alertPreferences,
                            email: checked
                          }
                        })
                      }
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Smartphone className="h-4 w-4" />
                      <span>SMS Alerts</span>
                    </div>
                    <Switch 
                      checked={alertSettings.alertPreferences.sms}
                      onCheckedChange={(checked) => 
                        setAlertSettings({
                          ...alertSettings,
                          alertPreferences: {
                            ...alertSettings.alertPreferences,
                            sms: checked
                          }
                        })
                      }
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4" />
                      <span>Push Notifications</span>
                    </div>
                    <Switch 
                      checked={alertSettings.alertPreferences.push}
                      onCheckedChange={(checked) => 
                        setAlertSettings({
                          ...alertSettings,
                          alertPreferences: {
                            ...alertSettings.alertPreferences,
                            push: checked
                          }
                        })
                      }
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      <span>Slack Integration</span>
                    </div>
                    <Switch 
                      checked={alertSettings.alertPreferences.slack}
                      onCheckedChange={(checked) => 
                        setAlertSettings({
                          ...alertSettings,
                          alertPreferences: {
                            ...alertSettings.alertPreferences,
                            slack: checked
                          }
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Quiet Hours</h4>
                <div className="flex items-center gap-2 mb-3">
                  <Switch 
                    checked={alertSettings.quietHours.enabled}
                    onCheckedChange={(checked) => 
                      setAlertSettings({
                        ...alertSettings,
                        quietHours: {
                          ...alertSettings.quietHours,
                          enabled: checked
                        }
                      })
                    }
                  />
                  <span className="text-sm">Enable quiet hours</span>
                </div>
                
                {alertSettings.quietHours.enabled && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Start Time</label>
                      <input 
                        type="time" 
                        value={alertSettings.quietHours.start}
                        onChange={(e) => setAlertSettings({
                          ...alertSettings,
                          quietHours: {
                            ...alertSettings.quietHours,
                            start: e.target.value
                          }
                        })}
                        className="w-full mt-1 p-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">End Time</label>
                      <input 
                        type="time" 
                        value={alertSettings.quietHours.end}
                        onChange={(e) => setAlertSettings({
                          ...alertSettings,
                          quietHours: {
                            ...alertSettings.quietHours,
                            end: e.target.value
                          }
                        })}
                        className="w-full mt-1 p-2 border rounded-md"
                      />
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};