import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { useShopify } from '@/hooks/useShopify';
import { ShoppingBag, Link, Settings, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

export const ShopifyConnector = () => {
  const { store, loading, syncing, connectStore, syncProducts, disconnectStore } = useShopify();
  const [shopDomain, setShopDomain] = useState('');
  const [autoSync, setAutoSync] = useState(true);

  const handleConnect = async () => {
    if (!shopDomain.trim()) return;
    
    const domain = shopDomain.includes('.myshopify.com') 
      ? shopDomain 
      : `${shopDomain}.myshopify.com`;
    
    await connectStore(domain);
  };

  if (store?.isConnected) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="h-5 w-5 text-primary" />
                <CardTitle>Connected Store</CardTitle>
              </div>
              <Badge variant="outline" className="text-green-600 border-green-600">
                <CheckCircle className="h-3 w-3 mr-1" />
                Connected
              </Badge>
            </div>
            <CardDescription>
              Your Shopify store is connected and syncing
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Store Name</Label>
                <p className="text-sm text-muted-foreground mt-1">{store.name}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Domain</Label>
                <p className="text-sm text-muted-foreground mt-1">{store.domain}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Currency</Label>
                <p className="text-sm text-muted-foreground mt-1">{store.currency}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Last Sync</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {store.lastSyncAt ? new Date(store.lastSyncAt).toLocaleString() : 'Never'}
                </p>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Auto Sync</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically sync products every 24 hours
                  </p>
                </div>
                <Switch
                  checked={autoSync}
                  onCheckedChange={setAutoSync}
                />
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  onClick={() => syncProducts(true)}
                  disabled={syncing}
                >
                  <RefreshCw className={`h-4 w-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
                  {syncing ? 'Syncing...' : 'Sync Now'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </div>
              <Button
                variant="outline"
                onClick={disconnectStore}
                disabled={loading}
              >
                <XCircle className="h-4 w-4 mr-2" />
                Disconnect
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <ShoppingBag className="h-5 w-5 text-primary" />
          <CardTitle>Connect Shopify Store</CardTitle>
        </div>
        <CardDescription>
          Connect your Shopify store to automatically sync products and create product-driven campaigns
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="shop-domain">Shop Domain</Label>
            <div className="flex items-center space-x-2 mt-1">
              <Input
                id="shop-domain"
                placeholder="your-shop-name"
                value={shopDomain}
                onChange={(e) => setShopDomain(e.target.value)}
                className="flex-1"
              />
              <span className="text-sm text-muted-foreground">.myshopify.com</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Enter your Shopify store domain (without .myshopify.com)
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="font-medium text-sm mb-2">What you'll get:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Automatic product data synchronization</li>
              <li>• AI-generated product campaigns</li>
              <li>• Inventory-aware campaign management</li>
              <li>• Product performance tracking</li>
              <li>• Dynamic content with pricing and stock status</li>
            </ul>
          </div>
        </div>

        <Button
          onClick={handleConnect}
          disabled={loading || !shopDomain.trim()}
          className="w-full"
        >
          <Link className="h-4 w-4 mr-2" />
          {loading ? 'Connecting...' : 'Connect Store'}
        </Button>

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Your store credentials are encrypted and stored securely
          </p>
        </div>
      </CardContent>
    </Card>
  );
};