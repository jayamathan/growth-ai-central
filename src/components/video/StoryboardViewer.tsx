import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VideoScript } from "@/types/video";
import { Film, Image, ArrowRight, Clock } from "lucide-react";

interface StoryboardViewerProps {
  script: VideoScript | null;
}

export function StoryboardViewer({ script }: StoryboardViewerProps) {
  if (!script) {
    return (
      <Card className="h-full">
        <CardContent className="flex items-center justify-center h-full min-h-[400px]">
          <div className="text-center">
            <Film className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Generate a script to see the storyboard here
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Film className="h-5 w-5 text-primary" />
          Storyboard
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {script.storyboard.map((frame, index) => (
            <div key={frame.frame} className="relative">
              <div className="flex gap-4">
                {/* Frame Number */}
                <div className="flex flex-col items-center">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                    {frame.frame}
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {frame.timestamp}
                    </span>
                  </div>
                </div>

                {/* Frame Content */}
                <div className="flex-1 space-y-3">
                  {/* Visual Description */}
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Image className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Visual</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {frame.visual}
                    </p>
                  </div>

                  {/* Script Text */}
                  <div className="bg-background border p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Film className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Script</span>
                    </div>
                    <p className="text-sm">
                      {frame.text}
                    </p>
                  </div>

                  {/* Overlay Text */}
                  {frame.overlayText && (
                    <div className="bg-accent/50 p-3 rounded-lg border border-accent">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="text-xs">
                          Overlay Text
                        </Badge>
                      </div>
                      <p className="text-sm font-medium">
                        {frame.overlayText}
                      </p>
                    </div>
                  )}

                  {/* Transition */}
                  {frame.transition && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <ArrowRight className="h-3 w-3" />
                      <span>Transition: {frame.transition}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Connector Line */}
              {index < script.storyboard.length - 1 && (
                <div className="absolute left-4 top-10 bottom-0 w-px bg-border" />
              )}
            </div>
          ))}
        </div>

        {/* Visual Recommendations */}
        {script.visualRecommendations && (
          <div className="mt-8 space-y-4">
            <h4 className="font-medium flex items-center gap-2">
              <Image className="h-4 w-4" />
              Visual Recommendations
            </h4>
            
            <div className="grid gap-4">
              {/* B-Roll */}
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-muted-foreground">B-Roll Ideas</h5>
                <div className="flex flex-wrap gap-1">
                  {script.visualRecommendations.bRoll.map((item, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Stock Images */}
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-muted-foreground">Stock Image Prompts</h5>
                <div className="flex flex-wrap gap-1">
                  {script.visualRecommendations.stockImagePrompts.map((item, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Stock Videos */}
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-muted-foreground">Stock Video Prompts</h5>
                <div className="flex flex-wrap gap-1">
                  {script.visualRecommendations.stockVideoPrompts.map((item, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}