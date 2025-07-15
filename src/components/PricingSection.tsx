import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Crown, Zap, Star } from "lucide-react";

const PricingSection = () => {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for testing the waters",
      features: [
        "10 content generations/month",
        "2 social accounts",
        "1 email campaign",
        "Basic analytics",
        "Community support"
      ],
      buttonText: "Get Started",
      buttonVariant: "outline" as const,
      popular: false
    },
    {
      name: "Pro",
      price: "$39",
      period: "/month",
      description: "Ideal for growing businesses",
      features: [
        "50 content generations/month",
        "Unlimited social accounts",
        "SEO optimization tools",
        "Email + CRM sync",
        "Content calendar",
        "Shopify integration",
        "Priority support"
      ],
      buttonText: "Start Free Trial",
      buttonVariant: "default" as const,
      popular: true
    },
    {
      name: "Growth",
      price: "$89",
      period: "/month",
      description: "Scale your marketing efforts",
      features: [
        "Unlimited content generation",
        "Advanced SEO tools",
        "Video script generation",
        "GEO analytics",
        "A/B testing",
        "Custom integrations",
        "Dedicated support"
      ],
      buttonText: "Start Free Trial",
      buttonVariant: "default" as const,
      popular: false
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large teams and agencies",
      features: [
        "White-label solution",
        "API access",
        "Advanced analytics",
        "Team collaboration",
        "Custom workflows",
        "Dedicated account manager",
        "SLA guarantee"
      ],
      buttonText: "Contact Sales",
      buttonVariant: "outline" as const,
      popular: false
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <Badge className="bg-gradient-secondary border-0 text-primary-foreground">
            <Star className="w-3 h-3 mr-1" />
            Transparent Pricing
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">
            Choose Your 
            <span className="bg-gradient-hero bg-clip-text text-transparent"> Growth Plan</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start free, scale as you grow. All plans include our core AI features with no hidden costs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative bg-gradient-card border-0 shadow-card hover:shadow-glow transition-all duration-300 ${
              plan.popular ? 'ring-2 ring-primary scale-105' : ''
            }`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-primary border-0 text-primary-foreground">
                    <Crown className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center">
                <CardTitle className="text-lg">{plan.name}</CardTitle>
                <div className="space-y-2">
                  <div className="flex items-baseline justify-center">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground ml-1">{plan.period}</span>}
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm">
                      <Check className="h-4 w-4 text-brand-success mr-2 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={plan.buttonVariant} 
                  className={`w-full ${plan.buttonVariant === 'default' ? 'bg-gradient-primary hover:shadow-glow text-primary-foreground' : ''}`}
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 space-y-4">
          <div className="flex justify-center items-center space-x-8 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Sparkles className="h-4 w-4 mr-2" />
              14-day free trial
            </div>
            <div className="flex items-center">
              <Zap className="h-4 w-4 mr-2" />
              No credit card required
            </div>
            <div className="flex items-center">
              <Check className="h-4 w-4 mr-2" />
              Cancel anytime
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            All plans include our core AI features. Upgrade or downgrade at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;