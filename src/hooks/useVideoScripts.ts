import { useState } from 'react';
import { VideoScript, VideoScriptInput, StoryboardFrame, VisualRecommendation } from '@/types/video';
import { toast } from '@/hooks/use-toast';

export const useVideoScripts = () => {
  const [scripts, setScripts] = useState<VideoScript[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateVideoScript = async (input: VideoScriptInput): Promise<VideoScript> => {
    setIsGenerating(true);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockScript: VideoScript = {
          id: Date.now().toString(),
          title: `${input.platform} Script - ${input.duration}s`,
          platform: input.platform,
          duration: input.duration,
          tone: input.tone,
          sourceType: input.sourceType,
          sourceContent: input.sourceContent,
          script: {
            hook: {
              text: generateHookText(input),
              duration: input.duration === 15 ? 3 : input.duration === 30 ? 5 : 7,
              visuals: ['Close-up face shot', 'Eye-catching graphic', 'Product showcase'],
              overlayText: 'WAIT FOR THIS! 🤯'
            },
            mainContent: generateMainContent(input),
            cta: {
              text: generateCTAText(input),
              duration: input.duration === 15 ? 3 : 5,
              visuals: ['Call-to-action overlay', 'Product/service showcase', 'Contact information'],
              overlayText: 'TAP TO LEARN MORE ↗️'
            }
          },
          visualRecommendations: generateVisualRecommendations(input),
          voiceOverMode: input.voiceOverMode,
          avatarDelivery: input.avatarDelivery,
          storyboard: generateStoryboard(input),
          performance: {
            estimatedEngagement: Math.floor(Math.random() * 30) + 70,
            platformOptimization: Math.floor(Math.random() * 20) + 80,
            hooks: ['Strong opening question', 'Visual appeal', 'Clear value proposition']
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        
        setScripts(prev => [...prev, mockScript]);
        setIsGenerating(false);
        
        toast({
          title: 'Video Script Generated',
          description: `Your ${input.duration}s ${input.platform} script is ready!`
        });
        
        resolve(mockScript);
      }, 3000);
    });
  };

  const generateHookText = (input: VideoScriptInput): string => {
    const hooks = {
      professional: [
        "Here's what most people don't know about...",
        "The #1 mistake everyone makes with...",
        "Industry experts don't want you to know this..."
      ],
      witty: [
        "Plot twist: everything you know about... is wrong",
        "Me: trying to explain this to my past self",
        "POV: you just discovered the secret to..."
      ],
      inspirational: [
        "What if I told you that you're capable of...",
        "The moment everything changed for me was...",
        "Your breakthrough is closer than you think..."
      ],
      casual: [
        "Okay, so this is actually crazy...",
        "Not me about to spill the tea on...",
        "Wait until you see what happened when..."
      ],
      educational: [
        "Today I'm breaking down the 3 key steps to...",
        "Let me show you exactly how to...",
        "The science behind why this works..."
      ]
    };
    
    const toneHooks = hooks[input.tone] || hooks.professional;
    return toneHooks[Math.floor(Math.random() * toneHooks.length)];
  };

  const generateMainContent = (input: VideoScriptInput) => {
    const duration = input.duration;
    const contentPoints = duration === 15 ? 2 : duration === 30 ? 3 : 4;
    
    return Array.from({ length: contentPoints }, (_, i) => ({
      text: `Point ${i + 1}: This is where you explain a key concept or benefit that directly relates to your content. Make it specific and actionable for maximum impact.`,
      duration: Math.floor((duration - 10) / contentPoints),
      visuals: [
        'Supporting graphics or screenshots',
        'Product demonstration',
        'Before/after comparison',
        'User testimonial overlay'
      ],
      overlayText: `KEY POINT ${i + 1} 📝`
    }));
  };

  const generateCTAText = (input: VideoScriptInput): string => {
    const ctas = {
      'tiktok': 'Follow for more tips like this! Drop a 🔥 if this helped you.',
      'instagram-reels': 'Save this post and share it with someone who needs to see it!',
      'youtube-shorts': 'Subscribe for more content like this and hit the bell icon!',
      'generic': 'What did you think? Let me know in the comments below!'
    };
    
    return ctas[input.platform] || ctas.generic;
  };

  const generateVisualRecommendations = (input: VideoScriptInput) => {
    return {
      bRoll: [
        'Person typing on laptop',
        'Close-up of hands working',
        'Office or workspace environment',
        'Product or service in action',
        'Happy customer reactions'
      ],
      stockImagePrompts: [
        'Modern office workspace',
        'Professional team collaboration',
        'Success celebration',
        'Technology and innovation',
        'Growth and progress charts'
      ],
      stockVideoPrompts: [
        'Time-lapse of productive work',
        'Smooth camera movement over products',
        'People using technology seamlessly',
        'Animated graphics and transitions',
        'Before and after transformations'
      ]
    };
  };

  const generateStoryboard = (input: VideoScriptInput): StoryboardFrame[] => {
    const frames = input.duration === 15 ? 5 : input.duration === 30 ? 8 : 12;
    
    return Array.from({ length: frames }, (_, i) => ({
      frame: i + 1,
      timestamp: `${Math.floor((input.duration / frames) * i)}s`,
      visual: `Frame ${i + 1} visual description`,
      text: `Script text for frame ${i + 1}`,
      overlayText: i === 0 ? 'Hook overlay' : i === frames - 1 ? 'CTA overlay' : undefined,
      transition: i < frames - 1 ? 'Smooth fade' : undefined
    }));
  };

  const exportScript = (scriptId: string, format: 'text' | 'storyboard' | 'docx' | 'pdf') => {
    const script = scripts.find(s => s.id === scriptId);
    if (!script) return;
    
    // Mock export functionality
    toast({
      title: `Script Exported`,
      description: `Your video script has been exported as ${format.toUpperCase()}.`
    });
  };

  const duplicateScript = (scriptId: string) => {
    const script = scripts.find(s => s.id === scriptId);
    if (!script) return;
    
    const duplicatedScript = {
      ...script,
      id: Date.now().toString(),
      title: `${script.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setScripts(prev => [...prev, duplicatedScript]);
    
    toast({
      title: 'Script Duplicated',
      description: 'A copy of your script has been created.'
    });
  };

  return {
    scripts,
    isGenerating,
    generateVideoScript,
    exportScript,
    duplicateScript
  };
};