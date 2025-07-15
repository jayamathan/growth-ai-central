import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  PenTool, 
  Sparkles, 
  Copy, 
  Calendar, 
  Share,
  FileText,
  MessageSquare,
  Image as ImageIcon
} from "lucide-react";
import { ContentPreview } from "@/components/ContentPreview";

const contentTypes = [
  { value: "blog", label: "Blog Post", icon: FileText },
  { value: "linkedin", label: "LinkedIn Post", icon: MessageSquare },
  { value: "instagram", label: "Instagram Caption", icon: ImageIcon },
  { value: "twitter", label: "Twitter Post", icon: MessageSquare },
];

const toneOptions = [
  "Professional",
  "Friendly",
  "Casual",
  "Authoritative",
  "Conversational",
  "Inspirational"
];

export function ContentGenerator() {
  const [formData, setFormData] = useState({
    contentType: "",
    keywords: "",
    tone: "",
    brandPersona: "",
    additionalContext: "",
  });
  const [generatedContent, setGeneratedContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Mock AI generation with delay
    setTimeout(() => {
      const mockContent = generateMockContent(formData);
      setGeneratedContent(mockContent);
      setIsGenerating(false);
    }, 2000);
  };

  const generateMockContent = (data: typeof formData) => {
    const templates = {
      blog: `# ${data.keywords || "Your Topic"}: A Complete Guide

Are you looking to master ${data.keywords || "this topic"}? You're in the right place. In this comprehensive guide, we'll explore everything you need to know about ${data.keywords || "the subject"}.

## Why This Matters

Understanding ${data.keywords || "this concept"} is crucial for modern businesses because it directly impacts your growth and success.

## Key Benefits

- Increased efficiency and productivity
- Better customer engagement
- Improved ROI on marketing efforts
- Enhanced brand visibility

## Getting Started

Here's your step-by-step approach to implementing these strategies...`,
      
      linkedin: `🚀 ${data.keywords || "Game-changing insights"} every professional should know

After working with hundreds of businesses, I've discovered that ${data.keywords || "success"} isn't just about hard work—it's about smart strategies.

Here are 3 key takeaways:

✅ Focus on value creation first
✅ Build genuine relationships
✅ Measure what matters

What's your biggest challenge with ${data.keywords || "this area"}? Share in the comments! 👇

#${data.keywords?.replace(/\s+/g, '') || 'Business'} #Growth #Strategy`,

      instagram: `${data.keywords || "✨ Transform your mindset"} ✨

Sometimes the biggest breakthroughs come from the smallest shifts. Today's reminder: you're capable of more than you know! 💪

${data.keywords || "Success"} isn't just about the destination—it's about who you become along the journey. 🌟

Drop a 🔥 if you're ready to level up!

#${data.keywords?.replace(/\s+/g, '') || 'motivation'} #mindset #growth #success #entrepreneur`,

      twitter: `${data.keywords || "Hot take"}: The best time to start was yesterday. The second-best time is now.

Stop waiting for perfect conditions. Start with what you have, where you are. 

Progress > Perfection 💯

#${data.keywords?.replace(/\s+/g, '') || 'motivation'}`
    };

    return templates[data.contentType as keyof typeof templates] || templates.blog;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Input Form */}
      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PenTool className="w-5 h-5 text-brand-primary" />
            AI Content Generator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Content Type Selection */}
          <div className="space-y-2">
            <Label>Content Type</Label>
            <Select
              value={formData.contentType}
              onValueChange={(value) => setFormData({ ...formData, contentType: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select content type" />
              </SelectTrigger>
              <SelectContent>
                {contentTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    <div className="flex items-center gap-2">
                      <type.icon className="w-4 h-4" />
                      {type.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Keywords */}
          <div className="space-y-2">
            <Label>Keywords/Topic</Label>
            <Input
              placeholder="e.g., digital marketing, productivity tips"
              value={formData.keywords}
              onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
            />
          </div>

          {/* Tone */}
          <div className="space-y-2">
            <Label>Tone</Label>
            <Select
              value={formData.tone}
              onValueChange={(value) => setFormData({ ...formData, tone: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select tone" />
              </SelectTrigger>
              <SelectContent>
                {toneOptions.map((tone) => (
                  <SelectItem key={tone} value={tone.toLowerCase()}>
                    {tone}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Brand Persona */}
          <div className="space-y-2">
            <Label>Brand Persona</Label>
            <Input
              placeholder="e.g., helpful expert, industry leader"
              value={formData.brandPersona}
              onChange={(e) => setFormData({ ...formData, brandPersona: e.target.value })}
            />
          </div>

          {/* Additional Context */}
          <div className="space-y-2">
            <Label>Additional Context (Optional)</Label>
            <Textarea
              placeholder="Add any specific requirements, audience details, or key points to include..."
              value={formData.additionalContext}
              onChange={(e) => setFormData({ ...formData, additionalContext: e.target.value })}
              rows={3}
            />
          </div>

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            className="w-full"
            disabled={!formData.contentType || !formData.keywords || isGenerating}
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Content
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Content Preview */}
      <ContentPreview 
        content={generatedContent}
        contentType={formData.contentType}
        isGenerating={isGenerating}
      />
    </div>
  );
}