import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  Target, 
  ArrowUp,
  ArrowDown,
  BarChart3,
  MessageCircle,
  Mail,
  Search
} from "lucide-react";

const DashboardPreview = () => {
  const metrics = [
    {
      title: "Content Generated",
      value: "1,247",
      change: "+12.5%",
      trend: "up",
      icon: MessageCircle
    },
    {
      title: "Scheduled Posts",
      value: "89",
      change: "+8.2%",
      trend: "up",
      icon: Calendar
    },
    {
      title: "SEO Score",
      value: "94/100",
      change: "+15.3%",
      trend: "up",
      icon: Search
    },
    {
      title: "Email Open Rate",
      value: "68.4%",
      change: "+5.7%",
      trend: "up",
      icon: Mail
    }
  ];

  const recentContent = [
    {
      type: "Blog Post",
      title: "5 Ways AI is Revolutionizing Small Business Marketing",
      status: "Published",
      engagement: "1.2K views"
    },
    {
      type: "LinkedIn Post",
      title: "Why every SMB needs a content calendar in 2025",
      status: "Scheduled",
      engagement: "Tomorrow, 9:00 AM"
    },
    {
      type: "Email Campaign",
      title: "Monthly Newsletter - AI Marketing Tips",
      status: "Draft",
      engagement: "Review required"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <Badge className="bg-gradient-primary border-0 text-primary-foreground">
            <BarChart3 className="w-3 h-3 mr-1" />
            Live Dashboard
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">
            Your Marketing Command Center
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get real-time insights, manage your content pipeline, and optimize performance—all from one beautiful dashboard.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {metrics.map((metric, index) => (
              <Card key={index} className="bg-gradient-card border-0 shadow-card">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <metric.icon className="h-4 w-4 text-muted-foreground" />
                    <div className={`flex items-center text-xs ${metric.trend === 'up' ? 'text-brand-success' : 'text-destructive'}`}>
                      {metric.trend === 'up' ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                      {metric.change}
                    </div>
                  </div>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <div className="text-xs text-muted-foreground">{metric.title}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Dashboard Content */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Performance Chart */}
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Performance Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Content Engagement</span>
                    <span className="text-sm font-medium">87%</span>
                  </div>
                  <Progress value={87} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">SEO Optimization</span>
                    <span className="text-sm font-medium">94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Social Reach</span>
                    <span className="text-sm font-medium">76%</span>
                  </div>
                  <Progress value={76} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Recent Content */}
            <Card className="bg-gradient-card border-0 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Recent Content
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentContent.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge variant="outline" className="text-xs">{item.type}</Badge>
                          <Badge variant={item.status === 'Published' ? 'default' : item.status === 'Scheduled' ? 'secondary' : 'outline'} className="text-xs">
                            {item.status}
                          </Badge>
                        </div>
                        <div className="text-sm font-medium truncate">{item.title}</div>
                        <div className="text-xs text-muted-foreground">{item.engagement}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;