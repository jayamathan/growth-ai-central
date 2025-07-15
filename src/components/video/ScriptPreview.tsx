import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { VideoScript } from "@/types/video";
import { Clock, Eye, MessageSquare, Play, Zap } from "lucide-react";

interface ScriptPreviewProps {
  script: VideoScript | null;
}

export function ScriptPreview({ script }: ScriptPreviewProps) {
  if (!script) {
    return (
      <Card className="h-full">
        <CardContent className="flex items-center justify-center h-full min-h-[400px]">
          <div className="text-center">
            <Play className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Generate a script to see the preview here
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const totalDuration = script.script.hook.duration + 
    script.script.mainContent.reduce((acc, content) => acc + content.duration, 0) + 
    script.script.cta.duration;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Script Preview
          </span>
          <div className="flex items-center gap-2">
            <Badge variant="outline">{script.platform}</Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {totalDuration}s
            </Badge>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Performance Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted/50 p-3 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Engagement Score</span>
            </div>
            <div className="text-2xl font-bold text-primary">
              {script.performance.estimatedEngagement}%
            </div>
          </div>
          
          <div className="bg-muted/50 p-3 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <Eye className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Platform Optimization</span>
            </div>
            <div className="text-2xl font-bold text-primary">
              {script.performance.platformOptimization}%
            </div>
          </div>
        </div>

        {/* Hook Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground px-2 py-1 rounded text-sm font-medium">
              Hook ({script.script.hook.duration}s)
            </div>
            {script.script.hook.overlayText && (
              <Badge variant="secondary" className="text-xs">
                {script.script.hook.overlayText}
              </Badge>
            )}
          </div>
          <p className="text-sm leading-relaxed bg-muted/30 p-3 rounded-lg">
            {script.script.hook.text}
          </p>
          <div className="flex flex-wrap gap-1">
            {script.script.hook.visuals.map((visual, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {visual}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Main Content */}
        <div className="space-y-4">
          <h4 className="font-medium">Main Content</h4>
          {script.script.mainContent.map((content, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-sm font-medium">
                  Point {index + 1} ({content.duration}s)
                </div>
                {content.overlayText && (
                  <Badge variant="secondary" className="text-xs">
                    {content.overlayText}
                  </Badge>
                )}
              </div>
              <p className="text-sm leading-relaxed bg-muted/30 p-3 rounded-lg">
                {content.text}
              </p>
              <div className="flex flex-wrap gap-1">
                {content.visuals.map((visual, vIndex) => (
                  <Badge key={vIndex} variant="outline" className="text-xs">
                    {visual}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {/* CTA Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="bg-accent text-accent-foreground px-2 py-1 rounded text-sm font-medium">
              Call to Action ({script.script.cta.duration}s)
            </div>
            {script.script.cta.overlayText && (
              <Badge variant="secondary" className="text-xs">
                {script.script.cta.overlayText}
              </Badge>
            )}
          </div>
          <p className="text-sm leading-relaxed bg-muted/30 p-3 rounded-lg">
            {script.script.cta.text}
          </p>
          <div className="flex flex-wrap gap-1">
            {script.script.cta.visuals.map((visual, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {visual}
              </Badge>
            ))}
          </div>
        </div>

        {/* Performance Hooks */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Performance Hooks</h4>
          <div className="flex flex-wrap gap-1">
            {script.performance.hooks.map((hook, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {hook}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}