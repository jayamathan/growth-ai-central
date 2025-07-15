import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { EmailTemplateSelector } from "./EmailTemplateSelector";
import { AISubjectLineGenerator } from "./AISubjectLineGenerator";
import { EmailHealthValidator } from "./EmailHealthValidator";
import { useEmailCampaigns } from "@/hooks/useEmailCampaigns";
import { EmailCampaign } from "@/types/campaigns";
import { Mail, Send, Save, Eye, Users, Calendar, Zap, Target } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export function CampaignBuilder() {
  const { templates, segments, generateEmailContent, createCampaign, sendCampaign, isLoading } = useEmailCampaigns();
  const [activeStep, setActiveStep] = useState("setup");
  const [campaignData, setCampaignData] = useState<Partial<EmailCampaign>>({
    name: "",
    subject: "",
    content: "",
    goal: "engagement",
    segment: "all",
    trigger: "manual",
    variables: {}
  });

  const handleGenerateContent = async () => {
    if (!campaignData.goal || !campaignData.segment) {
      toast({
        title: "Missing Information",
        description: "Please select campaign goal and target segment first.",
        variant: "destructive"
      });
      return;
    }

    const content = await generateEmailContent(campaignData);
    setCampaignData(prev => ({ ...prev, content }));
    setActiveStep("editor");
  };

  const handleSaveCampaign = async () => {
    if (!campaignData.name || !campaignData.subject || !campaignData.content) {
      toast({
        title: "Missing Information",
        description: "Please fill in campaign name, subject, and content.",
        variant: "destructive"
      });
      return;
    }

    await createCampaign(campaignData);
    // Reset form
    setCampaignData({
      name: "",
      subject: "",
      content: "",
      goal: "engagement",
      segment: "all",
      trigger: "manual",
      variables: {}
    });
    setActiveStep("setup");
  };

  const steps = [
    { id: "setup", label: "Setup", icon: Target },
    { id: "template", label: "Template", icon: Mail },
    { id: "subject", label: "Subject Line", icon: Zap },
    { id: "editor", label: "Editor", icon: Eye },
    { id: "schedule", label: "Schedule", icon: Calendar },
    { id: "review", label: "Review", icon: Send }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Step Navigation */}
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Campaign Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {steps.map((step) => (
              <Button
                key={step.id}
                variant={activeStep === step.id ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start"
                onClick={() => setActiveStep(step.id)}
              >
                <step.icon className="h-4 w-4 mr-2" />
                {step.label}
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="lg:col-span-3">
        <Tabs value={activeStep} onValueChange={setActiveStep}>
          {/* Campaign Setup */}
          <TabsContent value="setup" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Setup</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Campaign Name</Label>
                    <Input
                      id="name"
                      placeholder="e.g., Weekly Newsletter"
                      value={campaignData.name}
                      onChange={(e) => setCampaignData(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goal">Campaign Goal</Label>
                    <Select
                      value={campaignData.goal}
                      onValueChange={(value) => setCampaignData(prev => ({ ...prev, goal: value as any }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select goal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="awareness">Brand Awareness</SelectItem>
                        <SelectItem value="engagement">Engagement</SelectItem>
                        <SelectItem value="conversion">Conversion</SelectItem>
                        <SelectItem value="retention">Customer Retention</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="segment">Target Segment</Label>
                  <Select
                    value={campaignData.segment}
                    onValueChange={(value) => setCampaignData(prev => ({ ...prev, segment: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select segment" />
                    </SelectTrigger>
                    <SelectContent>
                      {segments.map((segment) => (
                        <SelectItem key={segment.id} value={segment.id}>
                          <div className="flex items-center justify-between w-full">
                            <span>{segment.name}</span>
                            <Badge variant="secondary" className="ml-2">
                              <Users className="h-3 w-3 mr-1" />
                              {segment.count.toLocaleString()}
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="context">Campaign Context</Label>
                  <Textarea
                    id="context"
                    placeholder="Describe your campaign objectives, key messages, and any specific requirements..."
                    value={campaignData.additionalContext || ""}
                    onChange={(e) => setCampaignData(prev => ({ ...prev, additionalContext: e.target.value }))}
                    rows={3}
                  />
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleGenerateContent} disabled={isLoading}>
                    <Zap className="h-4 w-4 mr-2" />
                    Generate AI Content
                  </Button>
                  <Button variant="outline" onClick={() => setActiveStep("template")}>
                    Choose Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Template Selection */}
          <TabsContent value="template">
            <EmailTemplateSelector
              templates={templates}
              onSelect={(template) => {
                setCampaignData(prev => ({ 
                  ...prev, 
                  templateId: template.id,
                  subject: template.subject,
                  content: template.content
                }));
                setActiveStep("subject");
              }}
            />
          </TabsContent>

          {/* Subject Line Generator */}
          <TabsContent value="subject">
            <AISubjectLineGenerator
              currentSubject={campaignData.subject || ""}
              onSubjectSelect={(subject) => {
                setCampaignData(prev => ({ ...prev, subject }));
                setActiveStep("editor");
              }}
            />
          </TabsContent>

          {/* Email Editor */}
          <TabsContent value="editor" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Email Editor</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject Line</Label>
                  <Input
                    id="subject"
                    value={campaignData.subject}
                    onChange={(e) => setCampaignData(prev => ({ ...prev, subject: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="content">Email Content</Label>
                  <Textarea
                    id="content"
                    value={campaignData.content}
                    onChange={(e) => setCampaignData(prev => ({ ...prev, content: e.target.value }))}
                    rows={12}
                    className="font-mono text-sm"
                  />
                </div>

                <div className="flex gap-2">
                  <Button onClick={() => setActiveStep("schedule")}>
                    Continue to Schedule
                  </Button>
                  <Button variant="outline" onClick={handleSaveCampaign}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Draft
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Schedule */}
          <TabsContent value="schedule" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Schedule Campaign</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Send Method</Label>
                  <Select
                    value={campaignData.trigger}
                    onValueChange={(value) => setCampaignData(prev => ({ ...prev, trigger: value as any }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manual">Send Now</SelectItem>
                      <SelectItem value="scheduled">Schedule for Later</SelectItem>
                      <SelectItem value="event">Event-Based Trigger</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={() => setActiveStep("review")}>
                  Continue to Review
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Review */}
          <TabsContent value="review" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Review & Send</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EmailHealthValidator
                  subject={campaignData.subject || ""}
                  content={campaignData.content || ""}
                />
                
                <div className="flex gap-2">
                  <Button onClick={handleSaveCampaign} disabled={isLoading}>
                    <Send className="h-4 w-4 mr-2" />
                    Save & Send Campaign
                  </Button>
                  <Button variant="outline" onClick={handleSaveCampaign}>
                    <Save className="h-4 w-4 mr-2" />
                    Save as Draft
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}