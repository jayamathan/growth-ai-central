import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useShopify } from '@/hooks/useShopify';
import { AlertTriangle, Package, Bell, Pause, Play, Plus } from 'lucide-react';

export const InventoryManager = () => {
  const { products, analytics } = useShopify();
  const [newAlertThreshold, setNewAlertThreshold] = useState('10');
  const [newAlertProduct, setNewAlertProduct] = useState('');

  const lowStockProducts = analytics?.inventory.lowStock || [];
  const outOfStockProducts = analytics?.inventory.outOfStock || [];

  const mockAlerts = [
    {
      id: 'alert_1',
      productId: 'product_2',
      productName: 'Smart Fitness Watch',
      alertType: 'low_stock',
      threshold: 10,
      currentStock: 8,
      isActive: true,
      actions: {
        pauseCampaigns: true,
        sendNotification: true,
        createUrgencyCampaign: false,
      },
    },
  ];

  const handleCreateAlert = () => {
    if (!newAlertProduct || !newAlertThreshold) return;
    
    // In a real implementation, this would create the alert
    console.log('Creating alert:', { 
      productId: newAlertProduct, 
      threshold: parseInt(newAlertThreshold) 
    });
    
    setNewAlertProduct('');
    setNewAlertThreshold('10');
  };

  return (
    <div className="space-y-6">
      {/* Inventory Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <Package className="h-4 w-4 mr-2 text-green-600" />
              In Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {products.filter(p => p.inventoryQuantity > 10).length}
            </div>
            <p className="text-sm text-muted-foreground">Products available</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2 text-yellow-600" />
              Low Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {lowStockProducts.length}
            </div>
            <p className="text-sm text-muted-foreground">Products running low</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2 text-red-600" />
              Out of Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {outOfStockProducts.length}
            </div>
            <p className="text-sm text-muted-foreground">Products unavailable</p>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alerts */}
      {lowStockProducts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-yellow-600" />
              Low Stock Alerts
            </CardTitle>
            <CardDescription>
              Products that need attention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lowStockProducts.map(product => (
                <div key={product.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center space-x-3">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-10 w-10 object-cover rounded"
                    />
                    <div>
                      <h4 className="font-medium">{product.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        Only {product.inventoryQuantity} left in stock
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">
                      {product.inventoryQuantity} left
                    </Badge>
                    <Button size="sm" variant="outline">
                      Create Urgency Campaign
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Alert Rules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Bell className="h-5 w-5 mr-2 text-primary" />
            Inventory Alert Rules
          </CardTitle>
          <CardDescription>
            Automated actions when inventory levels change
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Existing Alerts */}
          <div className="space-y-3">
            {mockAlerts.map(alert => (
              <div key={alert.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`h-3 w-3 rounded-full ${alert.isActive ? 'bg-green-500' : 'bg-gray-400'}`} />
                  <div>
                    <h4 className="font-medium">{alert.productName}</h4>
                    <p className="text-sm text-muted-foreground">
                      Alert when stock ≤ {alert.threshold} units
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={alert.currentStock <= alert.threshold ? 'destructive' : 'outline'}>
                    {alert.currentStock} in stock
                  </Badge>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {}}
                  >
                    {alert.isActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <Separator />

          {/* Create New Alert */}
          <div className="space-y-4">
            <h4 className="font-medium">Create New Alert</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="alert-product">Product</Label>
                <Select value={newAlertProduct} onValueChange={setNewAlertProduct}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select product" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map(product => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="alert-threshold">Threshold (units)</Label>
                <Input
                  id="alert-threshold"
                  type="number"
                  value={newAlertThreshold}
                  onChange={(e) => setNewAlertThreshold(e.target.value)}
                  placeholder="10"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label>Actions</Label>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Pause active campaigns</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Send notification</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Create urgency campaign</span>
                  <Switch />
                </div>
              </div>
            </div>

            <Button onClick={handleCreateAlert} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Create Alert Rule
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Automation Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Automation Settings</CardTitle>
          <CardDescription>
            Configure how campaigns respond to inventory changes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Auto-pause out-of-stock campaigns</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically pause campaigns when products go out of stock
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Create restock campaigns</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically create campaigns when products are restocked
                </p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Low stock urgency messaging</Label>
                <p className="text-sm text-muted-foreground">
                  Add urgency messaging to campaigns for low stock items
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
