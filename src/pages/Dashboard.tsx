import { ContentGenerator } from "@/components/ContentGenerator";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Content Generator</h1>
        <p className="text-muted-foreground mt-2">
          Create engaging content for your social media and blog with AI assistance
        </p>
      </div>
      
      <ContentGenerator />
    </div>
  );
};

export default Dashboard;