import { AIAnalysis } from "@/components/AIAnalysis";

const AIInsights = () => {
  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">AI Insights</h1>
        <p className="text-muted-foreground text-sm mt-1">AI-powered inventory forecasting and recommendations</p>
      </div>
      <AIAnalysis />
    </div>
  );
};

export default AIInsights;
