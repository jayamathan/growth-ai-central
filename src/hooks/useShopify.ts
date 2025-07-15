import { useState, useEffect } from 'react';
import { ShopifyStore, ShopifyProduct, ProductCampaign, InventoryAlert, ShopifyAnalytics } from '@/types/shopify';
import { useToast } from '@/hooks/use-toast';

export const useShopify = () => {
  const [store, setStore] = useState<ShopifyStore | null>(null);
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [campaigns, setCampaigns] = useState<ProductCampaign[]>([]);
  const [alerts, setAlerts] = useState<InventoryAlert[]>([]);
  const [analytics, setAnalytics] = useState<ShopifyAnalytics | null>(null);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const { toast } = useToast();

  // Mock data for demonstration
  const mockStore: ShopifyStore = {
    id: 'store_1',
    name: 'Demo Store',
    domain: 'demo-store.myshopify.com',
    email: 'admin@demo-store.com',
    currency: 'USD',
    timezone: 'America/New_York',
    accessToken: 'mock_token',
    isConnected: true,
    lastSyncAt: new Date().toISOString(),
    syncSettings: {
      autoSync: true,
      syncInterval: 24,
      syncProducts: true,
      syncOrders: true,
      syncCustomers: true,
    },
    webhooks: [],
  };

  const mockProducts: ShopifyProduct[] = [
    {
      id: 'product_1',
      title: 'Premium Wireless Headphones',
      description: 'High-quality wireless headphones with noise cancellation',
      price: 299.99,
      compareAtPrice: 399.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'],
      tags: ['electronics', 'audio', 'wireless', 'premium'],
      vendor: 'AudioTech',
      productType: 'Electronics',
      handle: 'premium-wireless-headphones',
      inventoryQuantity: 45,
      inventoryPolicy: 'deny',
      status: 'active',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-20T14:30:00Z',
      variants: [],
      collections: ['featured', 'electronics'],
      seo: {
        title: 'Premium Wireless Headphones - AudioTech',
        description: 'Experience premium sound quality with our wireless headphones',
      },
      campaignPerformance: {
        clicks: 1250,
        conversions: 89,
        revenue: 26691.11,
        roi: 4.2,
      },
    },
    {
      id: 'product_2',
      title: 'Smart Fitness Watch',
      description: 'Track your fitness goals with our advanced smartwatch',
      price: 199.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'],
      tags: ['fitness', 'wearable', 'smart', 'health'],
      vendor: 'FitTech',
      productType: 'Wearables',
      handle: 'smart-fitness-watch',
      inventoryQuantity: 8,
      inventoryPolicy: 'deny',
      status: 'active',
      createdAt: '2024-01-10T09:00:00Z',
      updatedAt: '2024-01-22T11:15:00Z',
      variants: [],
      collections: ['fitness', 'wearables'],
      seo: {
        title: 'Smart Fitness Watch - FitTech',
        description: 'Advanced fitness tracking with style and functionality',
      },
      campaignPerformance: {
        clicks: 890,
        conversions: 67,
        revenue: 13399.33,
        roi: 3.8,
      },
    },
  ];

  const mockCampaigns: ProductCampaign[] = [
    {
      id: 'campaign_1',
      name: 'Headphones Flash Sale',
      productIds: ['product_1'],
      campaignType: 'promotion',
      content: {
        caption: '🎧 Flash Sale Alert! Premium Wireless Headphones now 25% OFF! Experience crystal-clear sound with noise cancellation technology. Perfect for work, travel, or relaxation.',
        hashtags: ['#FlashSale', '#WirelessHeadphones', '#AudioTech', '#PremiumSound', '#NoiseCancellation'],
        cta: 'Shop Now - Limited Time Only!',
        dynamicElements: {
          countdown: {
            enabled: true,
            endDate: '2024-02-01T23:59:59Z',
          },
          discount: {
            enabled: true,
            type: 'percentage',
            value: 25,
            code: 'FLASH25',
          },
        },
      },
      targeting: {
        segments: ['audio-enthusiasts', 'tech-savvy'],
        locations: ['US', 'CA', 'UK'],
        interests: ['music', 'technology', 'audio equipment'],
      },
      scheduling: {
        startDate: '2024-01-25T00:00:00Z',
        endDate: '2024-02-01T23:59:59Z',
        frequency: 'once',
      },
      performance: {
        impressions: 25000,
        clicks: 1250,
        conversions: 89,
        revenue: 26691.11,
        addToCart: 234,
        ctr: 5.0,
        cvr: 7.1,
        roi: 4.2,
      },
      status: 'active',
      createdAt: '2024-01-24T10:00:00Z',
      updatedAt: '2024-01-25T09:30:00Z',
    },
  ];

  const mockAnalytics: ShopifyAnalytics = {
    revenue: {
      total: 125000,
      fromCampaigns: 40090.44,
      byProduct: {
        'product_1': 26691.11,
        'product_2': 13399.33,
      },
      byChannel: {
        'email': 18500.22,
        'social': 15200.11,
        'direct': 6390.11,
      },
    },
    products: {
      totalActive: 2,
      totalInCampaigns: 2,
      topPerforming: mockProducts.slice(0, 1),
      lowPerforming: mockProducts.slice(1, 2),
    },
    campaigns: {
      totalActive: 1,
      totalRevenue: 40090.44,
      averageROI: 4.0,
      byType: {
        'promotion': 26691.11,
        'highlight': 13399.33,
      },
    },
    inventory: {
      lowStock: mockProducts.filter(p => p.inventoryQuantity < 10),
      outOfStock: [],
      recentlyRestocked: [],
    },
  };

  useEffect(() => {
    // Initialize with mock data
    setStore(mockStore);
    setProducts(mockProducts);
    setCampaigns(mockCampaigns);
    setAnalytics(mockAnalytics);
  }, []);

  const connectStore = async (shopDomain: string) => {
    setLoading(true);
    try {
      // Simulate OAuth flow
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real implementation, this would handle OAuth flow
      const newStore: ShopifyStore = {
        ...mockStore,
        domain: shopDomain,
        name: shopDomain.split('.')[0],
        isConnected: true,
        lastSyncAt: new Date().toISOString(),
      };
      
      setStore(newStore);
      toast({
        title: "Store Connected",
        description: `Successfully connected to ${shopDomain}`,
      });
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Failed to connect to Shopify store",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const syncProducts = async (force = false) => {
    if (!store?.isConnected) return;
    
    setSyncing(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In real implementation, this would fetch from Shopify API
      setProducts(mockProducts);
      
      const updatedStore = {
        ...store,
        lastSyncAt: new Date().toISOString(),
      };
      setStore(updatedStore);
      
      toast({
        title: "Sync Complete",
        description: `Synchronized ${mockProducts.length} products`,
      });
    } catch (error) {
      toast({
        title: "Sync Failed",
        description: "Failed to sync products from Shopify",
        variant: "destructive",
      });
    } finally {
      setSyncing(false);
    }
  };

  const createProductCampaign = async (campaignData: Partial<ProductCampaign>) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newCampaign: ProductCampaign = {
        id: `campaign_${Date.now()}`,
        name: campaignData.name || 'New Campaign',
        productIds: campaignData.productIds || [],
        campaignType: campaignData.campaignType || 'highlight',
        content: campaignData.content || {
          caption: '',
          hashtags: [],
          cta: '',
          dynamicElements: {},
        },
        targeting: campaignData.targeting || {
          segments: [],
          locations: [],
          interests: [],
        },
        scheduling: campaignData.scheduling || {
          startDate: new Date().toISOString(),
          frequency: 'once',
        },
        performance: {
          impressions: 0,
          clicks: 0,
          conversions: 0,
          revenue: 0,
          addToCart: 0,
          ctr: 0,
          cvr: 0,
          roi: 0,
        },
        status: 'draft',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      setCampaigns(prev => [...prev, newCampaign]);
      
      toast({
        title: "Campaign Created",
        description: `${newCampaign.name} has been created successfully`,
      });
      
      return newCampaign;
    } catch (error) {
      toast({
        title: "Campaign Creation Failed",
        description: "Failed to create product campaign",
        variant: "destructive",
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = (filters: {
    tags?: string[];
    status?: string;
    inventoryStatus?: 'in_stock' | 'low_stock' | 'out_of_stock';
    sortBy?: 'name' | 'price' | 'inventory' | 'performance';
    sortOrder?: 'asc' | 'desc';
  }) => {
    let filtered = [...products];
    
    if (filters.tags && filters.tags.length > 0) {
      filtered = filtered.filter(product => 
        filters.tags!.some(tag => product.tags.includes(tag))
      );
    }
    
    if (filters.status) {
      filtered = filtered.filter(product => product.status === filters.status);
    }
    
    if (filters.inventoryStatus) {
      filtered = filtered.filter(product => {
        switch (filters.inventoryStatus) {
          case 'in_stock':
            return product.inventoryQuantity > 10;
          case 'low_stock':
            return product.inventoryQuantity > 0 && product.inventoryQuantity <= 10;
          case 'out_of_stock':
            return product.inventoryQuantity === 0;
          default:
            return true;
        }
      });
    }
    
    if (filters.sortBy) {
      filtered.sort((a, b) => {
        let aValue, bValue;
        
        switch (filters.sortBy) {
          case 'name':
            aValue = a.title.toLowerCase();
            bValue = b.title.toLowerCase();
            break;
          case 'price':
            aValue = a.price;
            bValue = b.price;
            break;
          case 'inventory':
            aValue = a.inventoryQuantity;
            bValue = b.inventoryQuantity;
            break;
          case 'performance':
            aValue = a.campaignPerformance?.roi || 0;
            bValue = b.campaignPerformance?.roi || 0;
            break;
          default:
            return 0;
        }
        
        if (filters.sortOrder === 'desc') {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        } else {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        }
      });
    }
    
    return filtered;
  };

  const generateProductContent = async (productId: string, type: 'email' | 'social' | 'video') => {
    const product = products.find(p => p.id === productId);
    if (!product) return null;
    
    // Simulate AI content generation
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const templates = {
      email: {
        subject: `New arrival: ${product.title}`,
        content: `Discover our latest ${product.title}! ${product.description}. Special launch price: $${product.price}. Shop now!`,
      },
      social: {
        caption: `✨ Introducing ${product.title}! ${product.description} 🔥 Get yours today for just $${product.price}!`,
        hashtags: ['#NewArrival', '#' + product.vendor, ...product.tags.map(tag => `#${tag}`)],
      },
      video: {
        script: `[Scene 1: Product showcase] Meet the ${product.title} - ${product.description}. [Scene 2: Features] Perfect for ${product.tags.join(', ')}. [Scene 3: CTA] Available now for $${product.price}. Don't miss out!`,
      },
    };
    
    return templates[type];
  };

  const disconnectStore = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setStore(null);
      setProducts([]);
      setCampaigns([]);
      setAnalytics(null);
      
      toast({
        title: "Store Disconnected",
        description: "Successfully disconnected from Shopify store",
      });
    } catch (error) {
      toast({
        title: "Disconnection Failed",
        description: "Failed to disconnect from Shopify store",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    store,
    products,
    campaigns,
    alerts,
    analytics,
    loading,
    syncing,
    connectStore,
    syncProducts,
    createProductCampaign,
    filterProducts,
    generateProductContent,
    disconnectStore,
  };
};