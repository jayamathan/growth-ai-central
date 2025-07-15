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
  return <Card className={`${getVariantStyles()} transition-all duration-200`}>
      
      
    </Card>;
}