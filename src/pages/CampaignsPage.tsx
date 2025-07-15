import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { CampaignBuilder } from "@/components/campaigns/CampaignBuilder";
import { VideoScriptGenerator } from "@/components/video/VideoScriptGenerator";
import { ShopifyConnector } from "@/components/shopify/ShopifyConnector";
import { ProductCampaignBuilder } from "@/components/shopify/ProductCampaignBuilder";
import { InventoryManager } from "@/components/shopify/InventoryManager";
import { ProductAnalytics } from "@/components/shopify/ProductAnalytics";
import { CRMConnector } from "@/components/crm/CRMConnector";
import { ContactEnrichment } from "@/components/crm/ContactEnrichment";
import { LeadScoring } from "@/components/crm/LeadScoring";
import { EngagementTracker } from "@/components/crm/EngagementTracker";
import { LeadAlerts } from "@/components/crm/LeadAlerts";
import { Mail, Video, ShoppingBag, Users, Plus, Settings } from "lucide-react";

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
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="email" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Email Campaigns
          </TabsTrigger>
          <TabsTrigger value="video" className="flex items-center gap-2">
            <Video className="h-4 w-4" />
            Video Scripts
          </TabsTrigger>
          <TabsTrigger value="shopify" className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            Shopify & Products
          </TabsTrigger>
          <TabsTrigger value="crm" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            CRM Enrichment
          </TabsTrigger>
        </TabsList>

        <TabsContent value="email" className="space-y-4">
          <CampaignBuilder />
        </TabsContent>

        <TabsContent value="video" className="space-y-4">
          <VideoScriptGenerator />
        </TabsContent>

        <TabsContent value="shopify" className="space-y-4">
          <Tabs defaultValue="connect" className="space-y-4">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="connect">Connect</TabsTrigger>
              <TabsTrigger value="campaigns">Product Campaigns</TabsTrigger>
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>
            
            <TabsContent value="connect">
              <ShopifyConnector />
            </TabsContent>
            
            <TabsContent value="campaigns">
              <ProductCampaignBuilder />
            </TabsContent>
            
            <TabsContent value="inventory">
              <InventoryManager />
            </TabsContent>
            
            <TabsContent value="analytics">
              <ProductAnalytics />
            </TabsContent>
          </Tabs>
        </TabsContent>

        <TabsContent value="crm" className="space-y-4">
          <Tabs defaultValue="connect" className="space-y-4">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="connect">Connect</TabsTrigger>
              <TabsTrigger value="enrichment">Enrichment</TabsTrigger>
              <TabsTrigger value="scoring">Lead Scoring</TabsTrigger>
              <TabsTrigger value="engagement">Engagement</TabsTrigger>
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
            </TabsList>
            
            <TabsContent value="connect">
              <CRMConnector />
            </TabsContent>
            
            <TabsContent value="enrichment">
              <ContactEnrichment />
            </TabsContent>
            
            <TabsContent value="scoring">
              <LeadScoring />
            </TabsContent>
            
            <TabsContent value="engagement">
              <EngagementTracker />
            </TabsContent>
            
            <TabsContent value="alerts">
              <LeadAlerts />
            </TabsContent>
          </Tabs>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CampaignsPage;