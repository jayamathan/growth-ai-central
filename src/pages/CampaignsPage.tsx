import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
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
        <TooltipProvider>
          <TabsList className="grid w-full grid-cols-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Campaigns
                </TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>AI-powered email campaign builder with subject line optimization and health validation</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="video" className="flex items-center gap-2">
                  <Video className="h-4 w-4" />
                  Video Scripts
                </TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Generate engaging video scripts with storyboard visualization and export options</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="shopify" className="flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  Shopify & Products
                </TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Connect your Shopify store to create product campaigns and manage inventory</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="crm" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  CRM Enrichment
                </TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Integrate with your CRM for contact enrichment, lead scoring, and engagement tracking</p>
              </TooltipContent>
            </Tooltip>
          </TabsList>
        </TooltipProvider>

        <TabsContent value="email" className="space-y-4">
          <CampaignBuilder />
        </TabsContent>

        <TabsContent value="video" className="space-y-4">
          <VideoScriptGenerator />
        </TabsContent>

        <TabsContent value="shopify" className="space-y-4">
          <Tabs defaultValue="connect" className="space-y-4">
            <TooltipProvider>
              <TabsList className="grid w-full grid-cols-4">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TabsTrigger value="connect">Connect</TabsTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Connect your Shopify store to sync products and inventory data</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TabsTrigger value="campaigns">Product Campaigns</TabsTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Create targeted marketing campaigns for specific products or collections</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TabsTrigger value="inventory">Inventory</TabsTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Monitor stock levels and manage product availability across channels</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Product performance analytics including sales, conversion rates, and ROI</p>
                  </TooltipContent>
                </Tooltip>
              </TabsList>
            </TooltipProvider>
            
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
            <TooltipProvider>
              <TabsList className="grid w-full grid-cols-5">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TabsTrigger value="connect">Connect</TabsTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Connect your CRM system to sync contact data and marketing activities</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TabsTrigger value="enrichment">Enrichment</TabsTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Enhance contact profiles with additional data from external sources</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TabsTrigger value="scoring">Lead Scoring</TabsTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>AI-powered lead scoring based on behavior, demographics, and engagement</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TabsTrigger value="engagement">Engagement</TabsTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Track customer engagement across all touchpoints and campaigns</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TabsTrigger value="alerts">Alerts</TabsTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Set up automated alerts for high-value leads and engagement opportunities</p>
                  </TooltipContent>
                </Tooltip>
              </TabsList>
            </TooltipProvider>
            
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