import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { CampaignBuilder } from "@/components/campaigns/CampaignBuilder";
import { VideoScriptGenerator } from "@/components/video/VideoScriptGenerator";
import { Mail, Video, Plus, Settings } from "lucide-react";

const CampaignsPage = () => {
  const [activeTab, setActiveTab] = useState("email");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Campaign Builder</h1>
          <p className="text-muted-foreground">
            Create AI-powered email campaigns and video scripts
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="email" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Email Campaigns
          </TabsTrigger>
          <TabsTrigger value="video" className="flex items-center gap-2">
            <Video className="h-4 w-4" />
            Video Scripts
          </TabsTrigger>
        </TabsList>

        <TabsContent value="email" className="space-y-4">
          <CampaignBuilder />
        </TabsContent>

        <TabsContent value="video" className="space-y-4">
          <VideoScriptGenerator />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CampaignsPage;