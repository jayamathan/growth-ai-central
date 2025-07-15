import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useShopify } from '@/hooks/useShopify';
import { ShopifyProduct } from '@/types/shopify';
import { Search, Package, Filter, TrendingUp, AlertTriangle } from 'lucide-react';

interface ProductSelectorProps {
  selectedProducts: string[];
  onProductToggle: (productId: string) => void;
  onProductsChange: (products: string[]) => void;
  maxSelection?: number;
}

export const ProductSelector = ({ 
  selectedProducts, 
  onProductToggle, 
  onProductsChange, 
  maxSelection = 10 
}: ProductSelectorProps) => {
  const { products, filterProducts } = useShopify();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [inventoryFilter, setInventoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const filteredProducts = useMemo(() => {
    const filters: any = {
      sortBy: sortBy as any,
      sortOrder,
    };

    if (statusFilter !== 'all') {
      filters.status = statusFilter;
    }

    if (inventoryFilter !== 'all') {
      filters.inventoryStatus = inventoryFilter;
    }

    let filtered = filterProducts(filters);

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    return filtered;
  }, [products, searchTerm, statusFilter, inventoryFilter, sortBy, sortOrder, filterProducts]);

  const getInventoryStatus = (product: ShopifyProduct) => {
    if (product.inventoryQuantity === 0) return 'out-of-stock';
    if (product.inventoryQuantity <= 10) return 'low-stock';
    return 'in-stock';
  };

  const getInventoryBadge = (product: ShopifyProduct) => {
    const status = getInventoryStatus(product);
    
    switch (status) {
      case 'out-of-stock':
        return <Badge variant="destructive">Out of Stock</Badge>;
      case 'low-stock':
        return <Badge variant="secondary">Low Stock ({product.inventoryQuantity})</Badge>;
      default:
        return <Badge variant="outline">{product.inventoryQuantity} in stock</Badge>;
    }
  };

  const handleSelectAll = () => {
    const visibleProductIds = filteredProducts.map(p => p.id);
    const newSelection = [...new Set([...selectedProducts, ...visibleProductIds])];
    onProductsChange(newSelection.slice(0, maxSelection));
  };

  const handleDeselectAll = () => {
    onProductsChange([]);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Package className="h-5 w-5 text-primary" />
            <CardTitle>Select Products</CardTitle>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline">
              {selectedProducts.length} / {maxSelection} selected
            </Badge>
          </div>
        </div>
        <CardDescription>
          Choose products to include in your campaign
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>

            <Select value={inventoryFilter} onValueChange={setInventoryFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Inventory" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stock</SelectItem>
                <SelectItem value="in_stock">In Stock</SelectItem>
                <SelectItem value="low_stock">Low Stock</SelectItem>
                <SelectItem value="out_of_stock">Out of Stock</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="inventory">Inventory</SelectItem>
                <SelectItem value="performance">Performance</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSelectAll}
              disabled={selectedProducts.length >= maxSelection}
            >
              Select All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDeselectAll}
              disabled={selectedProducts.length === 0}
            >
              Deselect All
            </Button>
          </div>
        </div>

        <Separator />

        {/* Product List */}
        <ScrollArea className="h-96">
          <div className="space-y-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className={`flex items-center space-x-3 p-3 rounded-lg border transition-colors ${
                  selectedProducts.includes(product.id) 
                    ? 'bg-primary/5 border-primary' 
                    : 'hover:bg-muted/50'
                }`}
              >
                <Checkbox
                  checked={selectedProducts.includes(product.id)}
                  onCheckedChange={() => onProductToggle(product.id)}
                  disabled={
                    !selectedProducts.includes(product.id) && 
                    selectedProducts.length >= maxSelection
                  }
                />
                
                <div className="flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-12 w-12 object-cover rounded"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium truncate">{product.title}</h4>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">${product.price}</span>
                      {product.compareAtPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.compareAtPrice}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-1">
                    <div className="flex items-center space-x-2">
                      {getInventoryBadge(product)}
                      <Badge variant="outline" className="text-xs">
                        {product.vendor}
                      </Badge>
                    </div>
                    
                    {product.campaignPerformance && (
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <TrendingUp className="h-3 w-3" />
                        <span>ROI: {product.campaignPerformance.roi}x</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-1 mt-2">
                    {product.tags.slice(0, 3).map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {product.tags.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{product.tags.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
                
                {getInventoryStatus(product) === 'out-of-stock' && (
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                )}
              </div>
            ))}
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No products found matching your criteria</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};