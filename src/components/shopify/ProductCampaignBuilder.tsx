import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductSelector } from './ProductSelector';
import { useShopify } from '@/hooks/useShopify';
import { ProductCampaign } from '@/types/shopify';
import { Sparkles, Target, Calendar, Settings, Eye, Send } from 'lucide-react';

export const ProductCampaignBuilder = () => {
  const { products, createProductCampaign, generateProductContent, loading } = useShopify();
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [campaignData, setCampaignData] = useState<Partial<ProductCampaign>>({
    name: '',
    campaignType: 'highlight',
    content: {
      caption: '',
      hashtags: [],
      cta: '',
      dynamicElements: {
        countdown: { enabled: false, endDate: '' },
        inventory: { enabled: false, threshold: 10, message: '' },
        discount: { enabled: false, type: 'percentage', value: 0 },
      },
    },
    targeting: {
      segments: [],
      locations: [],
      interests: [],
    },
    scheduling: {
      startDate: new Date().toISOString().split('T')[0],
      frequency: 'once',
    },
  });
  const [activeTab, setActiveTab] = useState('products');
  const [generatingContent, setGeneratingContent] = useState(false);

  const handleProductToggle = (productId: string) => {
    setSelectedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleGenerateContent = async () => {
    if (selectedProducts.length === 0) return;
    
    setGeneratingContent(true);
    try {
      // Generate content for the first selected product
      const content = await generateProductContent(selectedProducts[0], 'social');
      
      if (content && 'caption' in content) {
        setCampaignData(prev => ({
          ...prev,
          content: {
            ...prev.content!,
            caption: content.caption || '',
            hashtags: content.hashtags || [],
            cta: campaignData.campaignType === 'promotion' ? 'Shop Now - Limited Time!' : 'Shop Now',
          },
        }));
      }
    } catch (error) {
      console.error('Failed to generate content:', error);
    } finally {
      setGeneratingContent(false);
    }
  };

  const handleCreateCampaign = async () => {
    if (selectedProducts.length === 0 || !campaignData.name) return;
    
    const campaign = await createProductCampaign({
      ...campaignData,
      productIds: selectedProducts,
    });
    
    if (campaign) {
      // Reset form
      setSelectedProducts([]);
      setCampaignData({
        name: '',
        campaignType: 'highlight',
        content: {
          caption: '',
          hashtags: [],
          cta: '',
          dynamicElements: {
            countdown: { enabled: false, endDate: '' },
            inventory: { enabled: false, threshold: 10, message: '' },
            discount: { enabled: false, type: 'percentage', value: 0 },
          },
        },
        targeting: { segments: [], locations: [], interests: [] },
        scheduling: {
          startDate: new Date().toISOString().split('T')[0],
          frequency: 'once',
        },
      });
      setActiveTab('products');
    }
  };

  const selectedProductsInfo = selectedProducts.map(id => 
    products.find(p => p.id === id)
  ).filter(Boolean);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Product Campaign Builder</CardTitle>
          <CardDescription>
            Create AI-powered campaigns for your products with dynamic content and targeting
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="content">Content</TabsTrigger>
              <TabsTrigger value="targeting">Targeting</TabsTrigger>
              <TabsTrigger value="scheduling">Scheduling</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="campaign-name">Campaign Name</Label>
                    <Input
                      id="campaign-name"
                      placeholder="Enter campaign name"
                      value={campaignData.name}
                      onChange={(e) => setCampaignData(prev => ({ ...prev, name: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="campaign-type">Campaign Type</Label>
                    <Select
                      value={campaignData.campaignType}
                      onValueChange={(value) => setCampaignData(prev => ({ 
                        ...prev, 
                        campaignType: value as any 
                      }))}
                    >
                      <SelectTrigger className="w-40 mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="highlight">Product Highlight</SelectItem>
                        <SelectItem value="promotion">Promotion</SelectItem>
                        <SelectItem value="bundle">Bundle Deal</SelectItem>
                        <SelectItem value="restock">Back in Stock</SelectItem>
                        <SelectItem value="urgency">Urgency Sale</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <ProductSelector
                  selectedProducts={selectedProducts}
                  onProductToggle={handleProductToggle}
                  onProductsChange={setSelectedProducts}
                  maxSelection={5}
                />
              </div>
            </TabsContent>

            <TabsContent value="content" className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Campaign Content</h3>
                    <p className="text-sm text-muted-foreground">
                      Generate AI-powered content for your selected products
                    </p>
                  </div>
                  <Button
                    onClick={handleGenerateContent}
                    disabled={selectedProducts.length === 0 || generatingContent}
                    variant="outline"
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    {generatingContent ? 'Generating...' : 'Generate Content'}
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="caption">Caption</Label>
                    <Textarea
                      id="caption"
                      placeholder="Enter campaign caption..."
                      value={campaignData.content?.caption || ''}
                      onChange={(e) => setCampaignData(prev => ({
                        ...prev,
                        content: { ...prev.content!, caption: e.target.value }
                      }))}
                      className="mt-1"
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label htmlFor="hashtags">Hashtags</Label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {campaignData.content?.hashtags?.map((tag, index) => (
                        <Badge key={index} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="cta">Call to Action</Label>
                    <Input
                      id="cta"
                      placeholder="Enter call to action..."
                      value={campaignData.content?.cta || ''}
                      onChange={(e) => setCampaignData(prev => ({
                        ...prev,
                        content: { ...prev.content!, cta: e.target.value }
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4 className="font-medium">Dynamic Elements</h4>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Countdown Timer</Label>
                          <p className="text-sm text-muted-foreground">
                            Add urgency with a countdown timer
                          </p>
                        </div>
                        <Switch
                          checked={campaignData.content?.dynamicElements?.countdown?.enabled || false}
                          onCheckedChange={(checked) => setCampaignData(prev => ({
                            ...prev,
                            content: {
                              ...prev.content!,
                              dynamicElements: {
                                ...prev.content!.dynamicElements,
                                countdown: {
                                  ...prev.content!.dynamicElements!.countdown,
                                  enabled: checked
                                }
                              }
                            }
                          }))}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Inventory Alerts</Label>
                          <p className="text-sm text-muted-foreground">
                            Show stock levels and urgency
                          </p>
                        </div>
                        <Switch
                          checked={campaignData.content?.dynamicElements?.inventory?.enabled || false}
                          onCheckedChange={(checked) => setCampaignData(prev => ({
                            ...prev,
                            content: {
                              ...prev.content!,
                              dynamicElements: {
                                ...prev.content!.dynamicElements,
                                inventory: {
                                  ...prev.content!.dynamicElements!.inventory,
                                  enabled: checked
                                }
                              }
                            }
                          }))}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Discount Display</Label>
                          <p className="text-sm text-muted-foreground">
                            Highlight discounts and savings
                          </p>
                        </div>
                        <Switch
                          checked={campaignData.content?.dynamicElements?.discount?.enabled || false}
                          onCheckedChange={(checked) => setCampaignData(prev => ({
                            ...prev,
                            content: {
                              ...prev.content!,
                              dynamicElements: {
                                ...prev.content!.dynamicElements,
                                discount: {
                                  ...prev.content!.dynamicElements!.discount,
                                  enabled: checked
                                }
                              }
                            }
                          }))}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="targeting" className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-primary" />
                  <h3 className="font-medium">Audience Targeting</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Customer Segments</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select segments" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vip">VIP Customers</SelectItem>
                        <SelectItem value="frequent">Frequent Buyers</SelectItem>
                        <SelectItem value="new">New Customers</SelectItem>
                        <SelectItem value="inactive">Inactive Customers</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Locations</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select locations" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="us">United States</SelectItem>
                        <SelectItem value="ca">Canada</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                        <SelectItem value="eu">European Union</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Interests</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {['Technology', 'Fashion', 'Health', 'Sports', 'Travel'].map(interest => (
                      <Badge key={interest} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="scheduling" className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <h3 className="font-medium">Campaign Scheduling</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="start-date">Start Date</Label>
                    <Input
                      id="start-date"
                      type="date"
                      value={campaignData.scheduling?.startDate?.split('T')[0] || ''}
                      onChange={(e) => setCampaignData(prev => ({
                        ...prev,
                        scheduling: { 
                          ...prev.scheduling!, 
                          startDate: e.target.value 
                        }
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="frequency">Frequency</Label>
                    <Select
                      value={campaignData.scheduling?.frequency}
                      onValueChange={(value) => setCampaignData(prev => ({
                        ...prev,
                        scheduling: { 
                          ...prev.scheduling!, 
                          frequency: value as any 
                        }
                      }))}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="once">One Time</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="preview" className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Eye className="h-5 w-5 text-primary" />
                  <h3 className="font-medium">Campaign Preview</h3>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{campaignData.name || 'Campaign Name'}</CardTitle>
                    <CardDescription>
                      {campaignData.campaignType?.charAt(0).toUpperCase() + campaignData.campaignType?.slice(1)} campaign
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Selected Products ({selectedProductsInfo.length})</Label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {selectedProductsInfo.map(product => (
                          <Badge key={product?.id} variant="secondary">
                            {product?.title}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label>Campaign Content</Label>
                      <div className="bg-muted/50 rounded-lg p-4 mt-1">
                        <p className="text-sm">{campaignData.content?.caption || 'No content generated yet'}</p>
                        {campaignData.content?.hashtags && campaignData.content.hashtags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {campaignData.content.hashtags.map((tag, index) => (
                              <span key={index} className="text-xs text-primary">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        {campaignData.content?.cta && (
                          <div className="mt-2">
                            <Button size="sm" className="text-xs">
                              {campaignData.content.cta}
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setActiveTab('products')}>
          Reset
        </Button>
        <Button
          onClick={handleCreateCampaign}
          disabled={selectedProducts.length === 0 || !campaignData.name || loading}
        >
          <Send className="h-4 w-4 mr-2" />
          {loading ? 'Creating...' : 'Create Campaign'}
        </Button>
      </div>
    </div>
  );
};