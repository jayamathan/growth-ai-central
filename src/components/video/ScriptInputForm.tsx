import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VideoScriptInput } from "@/types/video";
import { Link, FileText, Package, Type, TrendingUp, Users, Volume2, User } from "lucide-react";

interface ScriptInputFormProps {
  onGenerate: (input: VideoScriptInput) => void;
  isGenerating: boolean;
}

export function ScriptInputForm({ onGenerate, isGenerating }: ScriptInputFormProps) {
  const [input, setInput] = useState<VideoScriptInput>({
    sourceType: 'text',
    sourceContent: '',
    platform: 'tiktok',
    duration: 30,
    tone: 'casual',
    voiceOverMode: false,
    avatarDelivery: false,
    includeVisuals: true,
    targetAudience: '',
    brandVoice: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.sourceContent.trim()) {
      onGenerate(input);
    }
  };

  const sourceTypeIcons = {
    url: Link,
    blog: FileText,
    product: Package,
    text: Type
  };

  const platformLabels = {
    'tiktok': 'TikTok',
    'instagram-reels': 'Instagram Reels',
    'youtube-shorts': 'YouTube Shorts',
    'generic': 'Generic'
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Script Configuration
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Source Content */}
          <div className="space-y-4">
            <Label className="text-base font-medium">Content Source</Label>
            <Tabs value={input.sourceType} onValueChange={(value) => setInput({...input, sourceType: value as any})}>
              <TabsList className="grid w-full grid-cols-4">
                {Object.entries(sourceTypeIcons).map(([type, Icon]) => (
                  <TabsTrigger key={type} value={type} className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {type === 'url' ? 'URL' : type.charAt(0).toUpperCase() + type.slice(1)}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              <TabsContent value="url" className="space-y-2">
                <Input
                  placeholder="Enter website URL or social media post URL"
                  value={input.sourceContent}
                  onChange={(e) => setInput({...input, sourceContent: e.target.value})}
                />
              </TabsContent>
              
              <TabsContent value="blog" className="space-y-2">
                <Textarea
                  placeholder="Paste your blog post content or key points here..."
                  value={input.sourceContent}
                  onChange={(e) => setInput({...input, sourceContent: e.target.value})}
                  className="min-h-[100px]"
                />
              </TabsContent>
              
              <TabsContent value="product" className="space-y-2">
                <Textarea
                  placeholder="Describe your product, its features, benefits, and target audience..."
                  value={input.sourceContent}
                  onChange={(e) => setInput({...input, sourceContent: e.target.value})}
                  className="min-h-[100px]"
                />
              </TabsContent>
              
              <TabsContent value="text" className="space-y-2">
                <Textarea
                  placeholder="Enter your ideas, key messages, or any text you want to turn into a video script..."
                  value={input.sourceContent}
                  onChange={(e) => setInput({...input, sourceContent: e.target.value})}
                  className="min-h-[100px]"
                />
              </TabsContent>
            </Tabs>
          </div>

          {/* Platform and Duration */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Platform</Label>
              <Select value={input.platform} onValueChange={(value) => setInput({...input, platform: value as any})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(platformLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Duration</Label>
              <Select value={input.duration.toString()} onValueChange={(value) => setInput({...input, duration: parseInt(value) as any})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 seconds</SelectItem>
                  <SelectItem value="30">30 seconds</SelectItem>
                  <SelectItem value="60">60 seconds</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Tone */}
          <div className="space-y-2">
            <Label>Tone & Style</Label>
            <Select value={input.tone} onValueChange={(value) => setInput({...input, tone: value as any})}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="witty">Witty & Humorous</SelectItem>
                <SelectItem value="inspirational">Inspirational</SelectItem>
                <SelectItem value="casual">Casual & Friendly</SelectItem>
                <SelectItem value="educational">Educational</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Advanced Options */}
          <div className="space-y-4">
            <Label className="text-base font-medium">Advanced Options</Label>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Volume2 className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="voice-over">Voice-over mode</Label>
                </div>
                <Switch
                  id="voice-over"
                  checked={input.voiceOverMode}
                  onCheckedChange={(checked) => setInput({...input, voiceOverMode: checked})}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="avatar">Avatar delivery</Label>
                </div>
                <Switch
                  id="avatar"
                  checked={input.avatarDelivery}
                  onCheckedChange={(checked) => setInput({...input, avatarDelivery: checked})}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="visuals">Include visual recommendations</Label>
                </div>
                <Switch
                  id="visuals"
                  checked={input.includeVisuals}
                  onCheckedChange={(checked) => setInput({...input, includeVisuals: checked})}
                />
              </div>
            </div>
          </div>

          {/* Target Audience & Brand Voice */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Target Audience
              </Label>
              <Input
                placeholder="e.g., Small business owners, Gen Z, Tech enthusiasts"
                value={input.targetAudience}
                onChange={(e) => setInput({...input, targetAudience: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Type className="h-4 w-4" />
                Brand Voice
              </Label>
              <Input
                placeholder="e.g., Friendly, Expert, Playful"
                value={input.brandVoice}
                onChange={(e) => setInput({...input, brandVoice: e.target.value})}
              />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={isGenerating || !input.sourceContent.trim()}
          >
            {isGenerating ? 'Generating Script...' : 'Generate Video Script'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}