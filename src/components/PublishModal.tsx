import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Share, MessageSquare, Image as ImageIcon, Loader2 } from "lucide-react";

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (platforms: string[]) => void;
  contentType: string;
  isPublishing?: boolean;
}

const platformOptions = [
  { id: "linkedin", label: "LinkedIn", icon: MessageSquare },
  { id: "instagram", label: "Instagram", icon: ImageIcon },
  { id: "twitter", label: "Twitter", icon: MessageSquare },
];

export function PublishModal({ isOpen, onClose, onPublish, contentType, isPublishing }: PublishModalProps) {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([contentType]);

  const handlePlatformToggle = (platformId: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handlePublish = () => {
    if (selectedPlatforms.length === 0) return;
    onPublish(selectedPlatforms);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share className="w-5 h-5 text-brand-primary" />
            Publish Content
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-3">
            <Label>Select platforms to publish to:</Label>
            <div className="space-y-2">
              {platformOptions.map((platform) => (
                <div key={platform.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={platform.id}
                    checked={selectedPlatforms.includes(platform.id)}
                    onCheckedChange={() => handlePlatformToggle(platform.id)}
                    disabled={isPublishing}
                  />
                  <Label
                    htmlFor={platform.id}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <platform.icon className="w-4 h-4" />
                    {platform.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-muted/30 p-3 rounded-lg text-sm text-muted-foreground">
            <p>Content will be published immediately to the selected platforms.</p>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isPublishing}>
            Cancel
          </Button>
          <Button 
            onClick={handlePublish}
            disabled={selectedPlatforms.length === 0 || isPublishing}
          >
            {isPublishing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Publishing...
              </>
            ) : (
              <>
                <Share className="w-4 h-4 mr-2" />
                Publish Now
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}