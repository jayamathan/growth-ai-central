import { Button } from "@/components/ui/button";
import { Menu, Sparkles, Calendar, BarChart3, MessageCircle } from "lucide-react";

const Header = () => {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-primary p-2 rounded-lg">
              <Sparkles className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">AI Marketer</h1>
              <p className="text-xs text-muted-foreground">by m32.ai</p>
            </div>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <a href="#dashboard" className="text-sm font-medium hover:text-primary transition-colors">
            Dashboard
          </a>
          <a href="#content" className="text-sm font-medium hover:text-primary transition-colors">
            Content
          </a>
          <a href="#calendar" className="text-sm font-medium hover:text-primary transition-colors">
            Calendar
          </a>
          <a href="#analytics" className="text-sm font-medium hover:text-primary transition-colors">
            Analytics
          </a>
          <a href="#seo" className="text-sm font-medium hover:text-primary transition-colors">
            SEO Tools
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            Sign In
          </Button>
          <Button size="sm" className="bg-gradient-primary hover:shadow-glow">
            Start Free Trial
          </Button>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;