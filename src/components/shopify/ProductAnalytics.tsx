import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useShopify } from '@/hooks/useShopify';
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Eye, Package } from 'lucide-react';

export const ProductAnalytics = () => {
  const { analytics, products } = useShopify();

  if (!analytics) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">No analytics data available</p>
        </CardContent>
      </Card>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${(value * 100).toFixed(1)}%`;
  };

  return (
    <div className="space-y-6">
      {/* Revenue Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <DollarSign className="h-4 w-4 mr-2 text-green-600" />
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(analytics.revenue.total)}
            </div>
            <p className="text-sm text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <TrendingUp className="h-4 w-4 mr-2 text-primary" />
              From Campaigns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {formatCurrency(analytics.revenue.fromCampaigns)}
            </div>
            <p className="text-sm text-muted-foreground">
              {formatPercentage(analytics.revenue.fromCampaigns / analytics.revenue.total)} of total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Package className="h-4 w-4 mr-2 text-blue-600" />
              Active Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.products.totalActive}
            </div>
            <p className="text-sm text-muted-foreground">
              {analytics.products.totalInCampaigns} in campaigns
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <ShoppingCart className="h-4 w-4 mr-2 text-purple-600" />
              Avg ROI
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {analytics.campaigns.averageROI.toFixed(1)}x
            </div>
            <p className="text-sm text-muted-foreground">Return on investment</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <Tabs defaultValue="products" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="products">Product Performance</TabsTrigger>
            <TabsTrigger value="campaigns">Campaign Results</TabsTrigger>
            <TabsTrigger value="channels">Channel Breakdown</TabsTrigger>
          </TabsList>
          <div className="flex items-center space-x-2">
            <Select defaultValue="30d">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <TabsContent value="products" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Top Performing Products */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                  Top Performing Products
                </CardTitle>
                <CardDescription>
                  Products generating the most revenue from campaigns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.products.topPerforming.map((product, index) => (
                    <div key={product.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center space-x-3">
                        <div className="bg-green-100 text-green-700 font-bold rounded-full w-6 h-6 flex items-center justify-center text-sm">
                          {index + 1}
                        </div>
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-10 w-10 object-cover rounded"
                        />
                        <div>
                          <h4 className="font-medium">{product.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {formatCurrency(product.campaignPerformance?.revenue || 0)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-green-600">
                          {product.campaignPerformance?.roi.toFixed(1)}x ROI
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {product.campaignPerformance?.conversions} conversions
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Low Performing Products */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <TrendingDown className="h-5 w-5 mr-2 text-red-600" />
                  Needs Attention
                </CardTitle>
                <CardDescription>
                  Products that could benefit from campaign optimization
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.products.lowPerforming.map((product, index) => (
                    <div key={product.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center space-x-3">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-10 w-10 object-cover rounded"
                        />
                        <div>
                          <h4 className="font-medium">{product.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {formatCurrency(product.campaignPerformance?.revenue || 0)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-red-600">
                          {product.campaignPerformance?.roi.toFixed(1)}x ROI
                        </div>
                        <Button size="sm" variant="outline" className="mt-1">
                          Optimize
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="campaigns" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Campaign Performance</CardTitle>
                <CardDescription>
                  Revenue generated by campaign type
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(analytics.campaigns.byType).map(([type, revenue]) => (
                    <div key={type} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="h-3 w-3 bg-primary rounded-full" />
                        <span className="font-medium capitalize">{type.replace('_', ' ')}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(revenue)}</div>
                        <div className="text-sm text-muted-foreground">
                          {formatPercentage(revenue / analytics.revenue.fromCampaigns)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Campaign Metrics</CardTitle>
                <CardDescription>
                  Key performance indicators
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">
                      {analytics.campaigns.totalActive}
                    </div>
                    <p className="text-sm text-muted-foreground">Active Campaigns</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">
                      {formatCurrency(analytics.campaigns.totalRevenue)}
                    </div>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      {analytics.campaigns.averageROI.toFixed(1)}x
                    </div>
                    <p className="text-sm text-muted-foreground">Average ROI</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="channels" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Revenue by Channel</CardTitle>
              <CardDescription>
                How different channels contribute to product sales
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(analytics.revenue.byChannel).map(([channel, revenue]) => (
                  <div key={channel} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="h-3 w-3 bg-primary rounded-full" />
                      <span className="font-medium capitalize">{channel}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{formatCurrency(revenue)}</div>
                      <div className="text-sm text-muted-foreground">
                        {formatPercentage(revenue / analytics.revenue.fromCampaigns)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};