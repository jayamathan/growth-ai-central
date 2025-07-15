import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { VideoScript } from "@/types/video";
import { Search, Clock, Eye, Copy, Download, MoreHorizontal } from "lucide-react";
import { useState } from "react";

interface ScriptLibraryProps {
  scripts: VideoScript[];
  onSelectScript: (script: VideoScript) => void;
  onDuplicate: (scriptId: string) => void;
  onExport: (scriptId: string, format: 'text' | 'storyboard' | 'docx' | 'pdf') => void;
}

export function ScriptLibrary({ scripts, onSelectScript, onDuplicate, onExport }: ScriptLibraryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPlatform, setFilterPlatform] = useState<string>("all");
  const [filterDuration, setFilterDuration] = useState<string>("all");

  const filteredScripts = scripts.filter(script => {
    const matchesSearch = script.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         script.script.hook.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlatform = filterPlatform === "all" || script.platform === filterPlatform;
    const matchesDuration = filterDuration === "all" || script.duration.toString() === filterDuration;
    
    return matchesSearch && matchesPlatform && matchesDuration;
  });

  const platformLabels = {
    'tiktok': 'TikTok',
    'instagram-reels': 'Instagram',
    'youtube-shorts': 'YouTube',
    'generic': 'Generic'
  };

  if (scripts.length === 0) {
    return (
      <Card className="h-full">
        <CardContent className="flex items-center justify-center h-full min-h-[400px]">
          <div className="text-center">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              No scripts generated yet. Create your first script to see it here.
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
          <Search className="h-5 w-5 text-primary" />
          Script Library
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Filters */}
        <div className="flex gap-2">
          <Input
            placeholder="Search scripts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
          <Select value={filterPlatform} onValueChange={setFilterPlatform}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Platforms</SelectItem>
              {Object.entries(platformLabels).map(([value, label]) => (
                <SelectItem key={value} value={value}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterDuration} onValueChange={setFilterDuration}>
            <SelectTrigger className="w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Durations</SelectItem>
              <SelectItem value="15">15s</SelectItem>
              <SelectItem value="30">30s</SelectItem>
              <SelectItem value="60">60s</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Scripts List */}
        <div className="space-y-3 max-h-[500px] overflow-y-auto">
          {filteredScripts.map((script) => (
            <div
              key={script.id}
              className="border rounded-lg p-4 hover:bg-muted/50 cursor-pointer transition-colors"
              onClick={() => onSelectScript(script)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{script.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(script.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {platformLabels[script.platform]}
                  </Badge>
                  <Badge variant="outline" className="text-xs flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {script.duration}s
                  </Badge>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {script.script.hook.text}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {script.performance.estimatedEngagement}%
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {script.tone}
                  </Badge>
                </div>

                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDuplicate(script.id);
                    }}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onExport(script.id, 'text');
                    }}
                  >
                    <Download className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredScripts.length === 0 && searchTerm && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">
              No scripts match your search criteria.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}