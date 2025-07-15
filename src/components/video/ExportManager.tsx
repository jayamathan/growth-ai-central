import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { VideoScript } from "@/types/video";
import { Download, FileText, Image, Copy, Share2, Calendar, ExternalLink } from "lucide-react";

interface ExportManagerProps {
  script: VideoScript | null;
  onExport: (scriptId: string, format: 'text' | 'storyboard' | 'docx' | 'pdf') => void;
  onDuplicate: (scriptId: string) => void;
}

export function ExportManager({ script, onExport, onDuplicate }: ExportManagerProps) {
  const [selectedFormat, setSelectedFormat] = useState<'text' | 'storyboard' | 'docx' | 'pdf'>('text');

  if (!script) {
    return (
      <Card className="h-full">
        <CardContent className="flex items-center justify-center h-full min-h-[200px]">
          <div className="text-center">
            <Download className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Generate a script to access export options
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const formatOptions = [
    { value: 'text', label: 'Text Script', icon: FileText, description: 'Plain text format with script content' },
    { value: 'storyboard', label: 'Storyboard', icon: Image, description: 'Visual storyboard with frames and timings' },
    { value: 'docx', label: 'Word Document', icon: FileText, description: 'Professional formatted Word document' },
    { value: 'pdf', label: 'PDF', icon: FileText, description: 'Print-ready PDF format' }
  ];

  const integrations = [
    { name: 'Canva', icon: ExternalLink, description: 'Export to Canva for video creation' },
    { name: 'Lumen5', icon: ExternalLink, description: 'Import into Lumen5 video editor' },
    { name: 'Campaign Calendar', icon: Calendar, description: 'Add to content calendar' },
    { name: 'Share Link', icon: Share2, description: 'Generate shareable link' }
  ];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5 text-primary" />
          Export & Share
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Script Info */}
        <div className="space-y-2">
          <h4 className="font-medium">{script.title}</h4>
          <div className="flex items-center gap-2">
            <Badge variant="outline">{script.platform}</Badge>
            <Badge variant="outline">{script.duration}s</Badge>
            <Badge variant="outline">{script.tone}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Created: {new Date(script.createdAt).toLocaleDateString()}
          </p>
        </div>

        <Separator />

        {/* Export Options */}
        <div className="space-y-4">
          <h4 className="font-medium">Export Format</h4>
          <Select value={selectedFormat} onValueChange={(value) => setSelectedFormat(value as any)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {formatOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  <div className="flex items-center gap-2">
                    <option.icon className="h-4 w-4" />
                    {option.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <p className="text-sm text-muted-foreground">
            {formatOptions.find(f => f.value === selectedFormat)?.description}
          </p>

          <Button 
            onClick={() => onExport(script.id, selectedFormat)}
            className="w-full"
          >
            <Download className="h-4 w-4 mr-2" />
            Export {formatOptions.find(f => f.value === selectedFormat)?.label}
          </Button>
        </div>

        <Separator />

        {/* Quick Actions */}
        <div className="space-y-4">
          <h4 className="font-medium">Quick Actions</h4>
          <div className="grid gap-2">
            <Button 
              variant="outline"
              onClick={() => onDuplicate(script.id)}
              className="w-full justify-start"
            >
              <Copy className="h-4 w-4 mr-2" />
              Duplicate Script
            </Button>
            
            <Button 
              variant="outline"
              className="w-full justify-start"
              onClick={() => {
                navigator.clipboard.writeText(`${script.script.hook.text}\n\n${script.script.mainContent.map(c => c.text).join('\n\n')}\n\n${script.script.cta.text}`);
              }}
            >
              <FileText className="h-4 w-4 mr-2" />
              Copy Script Text
            </Button>
          </div>
        </div>

        <Separator />

        {/* Integrations */}
        <div className="space-y-4">
          <h4 className="font-medium">Integrations</h4>
          <div className="grid gap-2">
            {integrations.map((integration, index) => (
              <Button 
                key={index}
                variant="outline"
                className="w-full justify-start"
                onClick={() => {
                  // Mock integration actions
                  console.log(`Integrating with ${integration.name}`);
                }}
              >
                <integration.icon className="h-4 w-4 mr-2" />
                {integration.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Performance Stats */}
        <div className="bg-muted/50 p-4 rounded-lg">
          <h5 className="font-medium mb-2">Performance Insights</h5>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Est. Engagement:</span>
              <div className="font-medium text-primary">
                {script.performance.estimatedEngagement}%
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">Optimization:</span>
              <div className="font-medium text-primary">
                {script.performance.platformOptimization}%
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}