import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, ArrowRight, Calendar, BarChart3, MessageCircle, Target, Zap, TrendingUp } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-accent/20 to-background py-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-primary rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-secondary rounded-full blur-3xl opacity-20" />
      
      <div className="container relative">
        <div className="text-center space-y-8">
          <Badge className="bg-gradient-primary border-0 text-primary-foreground">
            <Sparkles className="w-3 h-3 mr-1" />
            AI-Powered Marketing Engine
          </Badge>
          
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              From Blank Page to
              <span className="bg-gradient-hero bg-clip-text text-transparent"> Viral Post</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The single AI-powered growth engine that enables SMBs to plan, create, automate, and optimize marketing across channels—without needing a dedicated team.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:shadow-glow text-primary-foreground"
              onClick={() => window.location.href = '/dashboard'}
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Watch Demo
            </Button>
          </div>

          <div className="flex justify-center items-center gap-8 pt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">25K+</div>
              <div className="text-sm text-muted-foreground">Content Generated</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">100K+</div>
              <div className="text-sm text-muted-foreground">Posts Scheduled</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">5K+</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
          </div>
        </div>

        {/* Hero Dashboard Image */}
        <div className="mt-16 relative">
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-primary rounded-2xl blur-2xl opacity-20 scale-105" />
            <img 
              src={heroDashboard} 
              alt="AI Marketer Dashboard" 
              className="relative rounded-2xl shadow-2xl border border-border/20 w-full h-auto"
            />
          </div>
        </div>

        {/* Feature Preview Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <Card className="bg-gradient-card border-0 shadow-card hover:shadow-glow transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-3">
                <div className="bg-gradient-primary p-2 rounded-lg">
                  <MessageCircle className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-semibold">AI Content Generator</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Create branded blogs, social posts, and emails with AI that understands your voice and audience.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-card hover:shadow-glow transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-3">
                <div className="bg-gradient-primary p-2 rounded-lg">
                  <Calendar className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-semibold">Smart Scheduler</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Plan and automate your content calendar across all platforms with intelligent timing optimization.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-card hover:shadow-glow transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-3">
                <div className="bg-gradient-primary p-2 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-semibold">SEO Optimization</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Boost your discoverability with AI-powered SEO briefs and local search optimization.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;