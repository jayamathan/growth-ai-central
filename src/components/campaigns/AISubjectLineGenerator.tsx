import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useEmailCampaigns } from "@/hooks/useEmailCampaigns";
import { SubjectLineOptions } from "@/types/campaigns";
import { Sparkles, RefreshCw, Check, Copy } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface AISubjectLineGeneratorProps {
  currentSubject: string;
  onSubjectSelect: (subject: string) => void;
}

export function AISubjectLineGenerator({ currentSubject, onSubjectSelect }: AISubjectLineGeneratorProps) {
  const { generateSubjectLines, isLoading } = useEmailCampaigns();
  const [options, setOptions] = useState<SubjectLineOptions>({
    goal: 'benefit',
    tone: 'professional',
    length: 'medium',
    includeEmoji: false,
    includePersonalization: true
  });
  const [generatedSubjects, setGeneratedSubjects] = useState<string[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string>(currentSubject);

  const handleGenerate = async () => {
    const subjects = await generateSubjectLines(options);
    setGeneratedSubjects(subjects);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Subject line copied to clipboard."
    });
  };

  const handleSelectSubject = (subject: string) => {
    setSelectedSubject(subject);
    onSubjectSelect(subject);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-brand-primary" />
            AI Subject Line Generator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Goal</Label>
              <Select
                value={options.goal}
                onValueChange={(value) => setOptions(prev => ({ ...prev, goal: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urgency">Create Urgency</SelectItem>
                  <SelectItem value="curiosity">Spark Curiosity</SelectItem>
                  <SelectItem value="benefit">Highlight Benefits</SelectItem>
                  <SelectItem value="personalization">Personalize</SelectItem>
                  <SelectItem value="question">Ask Questions</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Tone</Label>
              <Select
                value={options.tone}
                onValueChange={(value) => setOptions(prev => ({ ...prev, tone: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="friendly">Friendly</SelectItem>
                  <SelectItem value="casual">Casual</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="playful">Playful</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Length</Label>
              <Select
                value={options.length}
                onValueChange={(value) => setOptions(prev => ({ ...prev, length: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">Short (20-30 chars)</SelectItem>
                  <SelectItem value="medium">Medium (30-50 chars)</SelectItem>
                  <SelectItem value="long">Long (50+ chars)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="emoji">Include Emoji</Label>
                <Switch
                  id="emoji"
                  checked={options.includeEmoji}
                  onCheckedChange={(checked) => setOptions(prev => ({ ...prev, includeEmoji: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="personalization">Include Personalization</Label>
                <Switch
                  id="personalization"
                  checked={options.includePersonalization}
                  onCheckedChange={(checked) => setOptions(prev => ({ ...prev, includePersonalization: checked }))}
                />
              </div>
            </div>
          </div>

          <Button onClick={handleGenerate} disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Generate Subject Lines
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {generatedSubjects.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Subject Lines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {generatedSubjects.map((subject, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-lg border transition-all cursor-pointer hover:bg-muted ${
                    selectedSubject === subject ? 'bg-brand-secondary border-brand-accent' : ''
                  }`}
                  onClick={() => handleSelectSubject(subject)}
                >
                  <div className="flex-1">
                    <p className="font-medium">{subject}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {subject.length} chars
                      </Badge>
                      {subject.includes('{{') && (
                        <Badge variant="outline" className="text-xs">
                          Personalized
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(subject);
                      }}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    {selectedSubject === subject && (
                      <Check className="h-4 w-4 text-green-600" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}