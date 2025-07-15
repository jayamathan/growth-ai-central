import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useVideoScripts } from "@/hooks/useVideoScripts";
import { VideoScript } from "@/types/video";
import { ScriptInputForm } from "./ScriptInputForm";
import { ScriptPreview } from "./ScriptPreview";
import { StoryboardViewer } from "./StoryboardViewer";
import { ExportManager } from "./ExportManager";
import { ScriptLibrary } from "./ScriptLibrary";
import { Settings, FileText, Film, Download, Library } from "lucide-react";

export function VideoScriptGenerator() {
  const { scripts, isGenerating, generateVideoScript, exportScript, duplicateScript } = useVideoScripts();
  const [activeTab, setActiveTab] = useState("create");
  const [currentScript, setCurrentScript] = useState<VideoScript | null>(null);

  const handleGenerate = async (input: any) => {
    const script = await generateVideoScript(input);
    setCurrentScript(script);
    setActiveTab("preview");
  };

  const handleSelectScript = (script: VideoScript) => {
    setCurrentScript(script);
    setActiveTab("preview");
  };

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="create" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Create
          </TabsTrigger>
          <TabsTrigger value="preview" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Preview
          </TabsTrigger>
          <TabsTrigger value="storyboard" className="flex items-center gap-2">
            <Film className="h-4 w-4" />
            Storyboard
          </TabsTrigger>
          <TabsTrigger value="export" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </TabsTrigger>
          <TabsTrigger value="library" className="flex items-center gap-2">
            <Library className="h-4 w-4" />
            Library
          </TabsTrigger>
        </TabsList>

        <TabsContent value="create">
          <ScriptInputForm 
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
        </TabsContent>

        <TabsContent value="preview">
          <ScriptPreview script={currentScript} />
        </TabsContent>

        <TabsContent value="storyboard">
          <StoryboardViewer script={currentScript} />
        </TabsContent>

        <TabsContent value="export">
          <ExportManager 
            script={currentScript}
            onExport={exportScript}
            onDuplicate={duplicateScript}
          />
        </TabsContent>

        <TabsContent value="library">
          <ScriptLibrary 
            scripts={scripts}
            onSelectScript={handleSelectScript}
            onDuplicate={duplicateScript}
            onExport={exportScript}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}