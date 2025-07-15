import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmailTemplate } from "@/types/campaigns";
import { Mail, FileText, Gift, UserPlus, RotateCcw, Eye } from "lucide-react";

interface EmailTemplateSelectorProps {
  templates: EmailTemplate[];
  onSelect: (template: EmailTemplate) => void;
}

export function EmailTemplateSelector({ templates, onSelect }: EmailTemplateSelectorProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'newsletter':
        return <FileText className="h-4 w-4" />;
      case 'promo':
        return <Gift className="h-4 w-4" />;
      case 'onboarding':
        return <UserPlus className="h-4 w-4" />;
      case 're-engagement':
        return <RotateCcw className="h-4 w-4" />;
      default:
        return <Mail className="h-4 w-4" />;
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'newsletter':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      case 'promo':
        return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'onboarding':
        return 'bg-purple-100 text-purple-800 hover:bg-purple-200';
      case 're-engagement':
        return 'bg-orange-100 text-orange-800 hover:bg-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Choose Email Template</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {templates.map((template) => (
              <Card key={template.id} className="cursor-pointer transition-all hover:shadow-lg">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(template.type)}
                      <h3 className="font-semibold">{template.name}</h3>
                    </div>
                    <Badge className={getTypeBadgeColor(template.type)}>
                      {template.type}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-muted-foreground text-sm">
                      {template.thumbnail ? (
                        <img 
                          src={template.thumbnail} 
                          alt={template.name}
                          className="w-full h-full object-cover rounded"
                        />
                      ) : (
                        <Eye className="h-8 w-8" />
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Subject: {template.subject}</p>
                    <div className="flex flex-wrap gap-1">
                      {template.variables.map((variable) => (
                        <Badge key={variable} variant="outline" className="text-xs">
                          {`{{${variable}}}`}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => onSelect(template)}
                      size="sm"
                      className="flex-1"
                    >
                      Use Template
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}