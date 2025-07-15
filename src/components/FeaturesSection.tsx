import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Bot, 
  Calendar, 
  TrendingUp, 
  Mail, 
  Search, 
  Video, 
  BarChart3, 
  Shield,
  ArrowRight,
  Sparkles,
  Target,
  Zap
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Bot,
      title: "AI Social + Blog Generator",
      description: "Generate branded content with AI that understands your voice, tone, and audience across all platforms.",
      priority: "P0",
      benefits: ["Brand voice consistency", "Multi-platform output", "Auto-scheduling integration"]
    },
    {
      icon: Calendar,
      title: "Content Calendar & Scheduler",
      description: "Plan, visualize, and automate your content across platforms with drag-and-drop scheduling.",
      priority: "P0",
      benefits: ["Visual planning", "Cross-platform sync", "Smart timing optimization"]
    },
    {
      icon: TrendingUp,
      title: "SEO/GEO Optimization",
      description: "Boost local and AI search visibility with intelligent keyword planning and content optimization.",
      priority: "P0",
      benefits: ["Local SEO focus", "AI search optimization", "Keyword difficulty scoring"]
    },
    {
      icon: Mail,
      title: "Email Campaign Builder",
      description: "Create personalized email campaigns with AI-powered subject lines and content optimization.",
      priority: "P1",
      benefits: ["Smart personalization", "A/B testing", "CRM integration"]
    },
    {
      icon: Search,
      title: "Smart Keyword Planner",
      description: "Discover trending keywords and content opportunities with AI-powered market insights.",
      priority: "P1",
      benefits: ["Trend analysis", "Competitive insights", "Content gap identification"]
    },
    {
      icon: Video,
      title: "Video Script Generator",
      description: "Generate engaging scripts for short-form videos optimized for social media platforms.",
      priority: "P1",
      benefits: ["Platform-specific scripts", "Engagement optimization", "Trend integration"]
    },
    {
      icon: BarChart3,
      title: "AI Campaign Insights",
      description: "Get intelligent recommendations and performance insights to optimize your marketing strategy.",
      priority: "P2",
      benefits: ["Performance analytics", "Smart recommendations", "Anomaly detection"]
    },
    {
      icon: Shield,
      title: "Compliance & Safety",
      description: "Built-in compliance checks and spam detection to ensure your content meets platform standards.",
      priority: "P2",
      benefits: ["Spam protection", "Platform compliance", "Content quality assurance"]
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <Badge className="bg-gradient-secondary border-0 text-primary-foreground">
            <Zap className="w-3 h-3 mr-1" />
            Powerful Features
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">
            Everything You Need to 
            <span className="bg-gradient-hero bg-clip-text text-transparent"> Dominate Marketing</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From content creation to performance optimization, our AI-powered suite covers every aspect of modern marketing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-background/60 backdrop-blur-sm border shadow-card hover:shadow-glow transition-all duration-300 group">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <div className="bg-gradient-primary p-2 rounded-lg group-hover:scale-110 transition-transform">
                    <feature.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <Badge variant={feature.priority === "P0" ? "default" : "secondary"}>
                    {feature.priority}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{feature.description}</p>
                <ul className="space-y-1">
                  {feature.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center text-xs text-muted-foreground">
                      <Sparkles className="h-3 w-3 mr-2 text-brand-accent" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-gradient-primary hover:shadow-glow text-primary-foreground">
            Explore All Features
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;