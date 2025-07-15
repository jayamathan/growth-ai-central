export interface ShopifyProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  image: string;
  images: string[];
  tags: string[];
  vendor: string;
  productType: string;
  handle: string;
  inventoryQuantity: number;
  inventoryPolicy: 'deny' | 'continue';
  status: 'active' | 'archived' | 'draft';
  createdAt: string;
  updatedAt: string;
  variants: ShopifyVariant[];
  collections: string[];
  seo: {
    title: string;
    description: string;
  };
  campaignPerformance?: {
    clicks: number;
    conversions: number;
    revenue: number;
    roi: number;
  };
}

export interface ShopifyVariant {
  id: string;
  title: string;
  price: number;
  sku: string;
  inventoryQuantity: number;
  weight: number;
  image?: string;
  options: Record<string, string>;
}

export interface ShopifyStore {
  id: string;
  name: string;
  domain: string;
  email: string;
  currency: string;
  timezone: string;
  accessToken: string;
  isConnected: boolean;
  lastSyncAt?: string;
  syncSettings: {
    autoSync: boolean;
    syncInterval: number; // hours
    syncProducts: boolean;
    syncOrders: boolean;
    syncCustomers: boolean;
  };
  webhooks: ShopifyWebhook[];
}

export interface ShopifyWebhook {
  id: string;
  topic: string;
  address: string;
  format: 'json' | 'xml';
  createdAt: string;
}

export interface ProductCampaign {
  id: string;
  name: string;
  productIds: string[];
  campaignType: 'highlight' | 'promotion' | 'bundle' | 'restock' | 'urgency';
  content: {
    subject?: string;
    caption: string;
    hashtags: string[];
    cta: string;
    dynamicElements: {
      countdown?: {
        enabled: boolean;
        endDate: string;
      };
      inventory?: {
        enabled: boolean;
        threshold: number;
        message: string;
      };
      discount?: {
        enabled: boolean;
        type: 'percentage' | 'fixed';
        value: number;
        code?: string;
      };
    };
  };
  targeting: {
    segments: string[];
    locations: string[];
    interests: string[];
  };
  scheduling: {
    startDate: string;
    endDate?: string;
    frequency: 'once' | 'daily' | 'weekly';
  };
  performance: {
    impressions: number;
    clicks: number;
    conversions: number;
    revenue: number;
    addToCart: number;
    ctr: number;
    cvr: number;
    roi: number;
  };
  status: 'draft' | 'active' | 'paused' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface InventoryAlert {
  id: string;
  productId: string;
  alertType: 'low_stock' | 'out_of_stock' | 'back_in_stock';
  threshold?: number;
  isActive: boolean;
  actions: {
    pauseCampaigns: boolean;
    sendNotification: boolean;
    createUrgencyCampaign: boolean;
  };
  createdAt: string;
}

export interface ShopifyAnalytics {
  revenue: {
    total: number;
    fromCampaigns: number;
    byProduct: Record<string, number>;
    byChannel: Record<string, number>;
  };
  products: {
    totalActive: number;
    totalInCampaigns: number;
    topPerforming: ShopifyProduct[];
    lowPerforming: ShopifyProduct[];
  };
  campaigns: {
    totalActive: number;
    totalRevenue: number;
    averageROI: number;
    byType: Record<string, number>;
  };
  inventory: {
    lowStock: ShopifyProduct[];
    outOfStock: ShopifyProduct[];
    recentlyRestocked: ShopifyProduct[];
  };
}