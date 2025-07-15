import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";
import { useEmailCampaigns } from "@/hooks/useEmailCampaigns";

interface EmailHealthValidatorProps {
  subject: string;
  content: string;
}

export function EmailHealthValidator({ subject, content }: EmailHealthValidatorProps) {
  const { validateEmailHealth } = useEmailCampaigns();
  
  const healthCheck = validateEmailHealth(subject, content);
  
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreProgressColor = (score: number) => {
    if (score >= 90) return "bg-green-500";
    if (score >= 70) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-brand-primary" />
          Email Health Check
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Deliverability Score</span>
            <span className={`font-bold ${getScoreColor(healthCheck.score)}`}>
              {healthCheck.score}/100
            </span>
          </div>
          <Progress 
            value={healthCheck.score} 
            className="h-2"
            // Apply custom color via CSS variable
            style={{ '--progress-background': getScoreProgressColor(healthCheck.score) } as any}
          />
        </div>

        {healthCheck.issues.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-red-600 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Issues Found
            </h4>
            <ul className="space-y-1">
              {healthCheck.issues.map((issue, index) => (
                <li key={index} className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-red-700">{issue}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {healthCheck.warnings.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-yellow-600 flex items-center gap-2">
              <Info className="h-4 w-4" />
              Recommendations
            </h4>
            <ul className="space-y-1">
              {healthCheck.warnings.map((warning, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Info className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-yellow-700">{warning}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {healthCheck.issues.length === 0 && healthCheck.warnings.length === 0 && (
          <div className="flex items-center gap-2 text-green-600">
            <CheckCircle className="h-4 w-4" />
            <span className="text-sm">Your email looks great! No issues detected.</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="space-y-1">
            <span className="text-sm font-medium">Subject Length</span>
            <Badge variant={subject.length > 60 ? "destructive" : "secondary"}>
              {subject.length} chars
            </Badge>
          </div>
          <div className="space-y-1">
            <span className="text-sm font-medium">Content Length</span>
            <Badge variant={content.length > 5000 ? "destructive" : "secondary"}>
              {content.length} chars
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}