import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Info } from "lucide-react";
import { useState } from "react";

interface FeatureIntroCardProps {
  title: string;
  description: string;
  features: string[];
  benefits: string[];
  icon?: React.ElementType;
  variant?: "default" | "info" | "success";
}

export function FeatureIntroCard({
  title,
  description,
  features,
  benefits,
  icon: Icon = Info,
  variant = "default"
}: FeatureIntroCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getVariantStyles = () => {
    switch (variant) {
      case "info":
        return "bg-blue-50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-800";
      case "success":
        return "bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800";
      default:
        return "bg-card border-border";
    }
  };

  return (
    <Card className={`${getVariantStyles()} transition-all duration-200`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Icon className="h-5 w-5 text-brand-primary" />
          {title}
          <Badge variant="secondary" className="ml-auto">
            Guide
          </Badge>
        </CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {features.slice(0, isExpanded ? features.length : 3).map((feature, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {feature}
              </Badge>
            ))}
            {features.length > 3 && !isExpanded && (
              <Badge variant="outline" className="text-xs">
                +{features.length - 3} more
              </Badge>
            )}
          </div>
          
          {isExpanded && (
            <div className="mt-4 space-y-2">
              <p className="text-sm font-medium">Key Benefits:</p>
              <ul className="text-sm space-y-1">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-brand-primary mt-1">•</span>
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full mt-2"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="h-4 w-4 mr-1" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4 mr-1" />
                Learn More
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}