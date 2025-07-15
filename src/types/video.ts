export interface VideoScript {
  id: string;
  title: string;
  platform: 'tiktok' | 'instagram-reels' | 'youtube-shorts' | 'generic';
  duration: 15 | 30 | 60;
  tone: 'professional' | 'witty' | 'inspirational' | 'casual' | 'educational';
  sourceType: 'url' | 'blog' | 'product' | 'text';
  sourceContent: string;
  script: {
    hook: {
      text: string;
      duration: number;
      visuals: string[];
      overlayText?: string;
    };
    mainContent: {
      text: string;
      duration: number;
      visuals: string[];
      overlayText?: string;
    }[];
    cta: {
      text: string;
      duration: number;
      visuals: string[];
      overlayText?: string;
    };
  };
  visualRecommendations: {
    bRoll: string[];
    stockImagePrompts: string[];
    stockVideoPrompts: string[];
  };
  voiceOverMode: boolean;
  avatarDelivery: boolean;
  storyboard: {
    frame: number;
    timestamp: string;
    visual: string;
    text: string;
    overlayText?: string;
    transition?: string;
  }[];
  localization?: {
    language: string;
    translatedScript: {
      hook: {
        text: string;
        duration: number;
        visuals: string[];
        overlayText?: string;
      };
      mainContent: {
        text: string;
        duration: number;
        visuals: string[];
        overlayText?: string;
      }[];
      cta: {
        text: string;
        duration: number;
        visuals: string[];
        overlayText?: string;
      };
    };
  }[];
  performance: {
    estimatedEngagement: number;
    platformOptimization: number;
    hooks: string[];
  };
  createdAt: string;
  updatedAt: string;
}

export interface VideoScriptInput {
  sourceType: 'url' | 'blog' | 'product' | 'text';
  sourceContent: string;
  platform: 'tiktok' | 'instagram-reels' | 'youtube-shorts' | 'generic';
  duration: 15 | 30 | 60;
  tone: 'professional' | 'witty' | 'inspirational' | 'casual' | 'educational';
  voiceOverMode: boolean;
  avatarDelivery: boolean;
  includeVisuals: boolean;
  targetAudience?: string;
  brandVoice?: string;
}

export interface StoryboardFrame {
  frame: number;
  timestamp: string;
  visual: string;
  text: string;
  overlayText?: string;
  transition?: string;
}

export interface VisualRecommendation {
  type: 'b-roll' | 'stock-image' | 'stock-video';
  prompt: string;
  timing: string;
  description: string;
}