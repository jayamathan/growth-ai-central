import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Video, Play } from "lucide-react";

export function VideoScriptGenerator() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="h-5 w-5 text-brand-primary" />
          Video Script Generator
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8">
          <Play className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">
            Video script generator coming soon! Create AI-powered scripts for TikTok, Instagram Reels, and YouTube Shorts.
          </p>
          <Button disabled>
            Generate Video Script
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}