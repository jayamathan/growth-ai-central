import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Copy, 
  Calendar, 
  Share, 
  Edit3,
  Save,
  Loader2,
  Eye,
  FileText,
  MessageSquare,
  Image as ImageIcon,
  CheckCircle
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface ContentPreviewProps {
  content: string;
  contentType: string;
  isGenerating: boolean;
}

const contentTypeIcons = {
  blog: FileText,
  linkedin: MessageSquare,
  instagram: ImageIcon,
  twitter: MessageSquare,
};

export function ContentPreview({ content, contentType, isGenerating }: ContentPreviewProps) {
  const [editableContent, setEditableContent] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Update editable content when new content is generated
  useEffect(() => {
    if (content && !isEditing) {
      setEditableContent(content);
    }
  }, [content, isEditing]);

  const handleEdit = () => {
    setIsEditing(true);
    setEditableContent(content);
  };

  const handleSave = () => {
    setIsEditing(false);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(editableContent);
  };

  const getContentTypeLabel = () => {
    const labels = {
      blog: "Blog Post",
      linkedin: "LinkedIn Post", 
      instagram: "Instagram Caption",
      twitter: "Twitter Post",
    };
    return labels[contentType as keyof typeof labels] || "Content";
  };

  const IconComponent = contentTypeIcons[contentType as keyof typeof contentTypeIcons] || FileText;

  if (isGenerating) {
    return (
      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-brand-primary" />
            Content Preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-4">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-brand-primary" />
              <p className="text-muted-foreground">AI is crafting your content...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!content) {
    return (
      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-brand-primary" />
            Content Preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Your generated content will appear here</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-fit">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-brand-primary" />
            Content Preview
          </CardTitle>
          {contentType && (
            <Badge variant="secondary" className="flex items-center gap-1">
              <IconComponent className="w-3 h-3" />
              {getContentTypeLabel()}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Content Display/Edit Area */}
        <div className="space-y-4">
          {isEditing ? (
            <Textarea
              value={editableContent}
              onChange={(e) => setEditableContent(e.target.value)}
              rows={12}
              className="resize-none font-mono text-sm"
            />
          ) : (
            <div className="bg-muted/30 p-4 rounded-lg border">
              <pre className="whitespace-pre-wrap text-sm font-sans">
                {editableContent}
              </pre>
            </div>
          )}
        </div>

        <Separator />

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2">
          {isEditing ? (
            <Button onClick={handleSave} size="sm" className="flex items-center gap-2">
              {isSaved ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Saved
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </Button>
          ) : (
            <Button onClick={handleEdit} size="sm" variant="outline" className="flex items-center gap-2">
              <Edit3 className="w-4 h-4" />
              Edit
            </Button>
          )}
          
          <Button onClick={handleCopy} size="sm" variant="outline" className="flex items-center gap-2">
            <Copy className="w-4 h-4" />
            Copy
          </Button>
          
          <Button size="sm" variant="outline" className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Schedule
          </Button>
          
          <Button size="sm" variant="outline" className="flex items-center gap-2">
            <Share className="w-4 h-4" />
            Publish
          </Button>
        </div>

        {/* Content Stats */}
        <div className="grid grid-cols-2 gap-4 pt-2 text-sm text-muted-foreground">
          <div>
            <span className="font-medium">Words:</span> {editableContent.split(/\s+/).filter(word => word.length > 0).length}
          </div>
          <div>
            <span className="font-medium">Characters:</span> {editableContent.length}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}