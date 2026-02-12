import { useState } from "react";
import { BrainCircuit, Loader2, TrendingDown, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Insight {
  type: "critical" | "warning" | "success";
  title: string;
  description: string;
}

const mockInsights: Insight[] = [
  {
    type: "critical",
    title: "USB-C Hub — Stockout in ~1.5 days",
    description: "Current quantity (18) with sales velocity of 12/day predicts stockout within 36 hours. Recommend immediate reorder of 200+ units.",
  },
  {
    type: "critical",
    title: "Monitor Stand — Stockout in ~1.7 days",
    description: "Only 5 units remaining at 3/day velocity. Reorder urgently to prevent lost sales.",
  },
  {
    type: "warning",
    title: "Laptop Sleeve — Low stock alert",
    description: "12 units left with 20/day velocity means stockout within 14 hours. This item has the highest urgency score.",
  },
  {
    type: "success",
    title: "Wireless Mouse — Well stocked",
    description: "342 units with 28/day velocity gives ~12 days of runway. No action needed.",
  },
];

const iconMap = {
  critical: <TrendingDown className="h-4 w-4 text-destructive" />,
  warning: <AlertTriangle className="h-4 w-4 text-warning" />,
  success: <CheckCircle2 className="h-4 w-4 text-success" />,
};

const borderMap = {
  critical: "border-destructive/20 bg-destructive/5",
  warning: "border-warning/20 bg-warning/5",
  success: "border-success/20 bg-success/5",
};

export function AIAnalysis() {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<Insight[] | null>(null);

  const runAnalysis = () => {
    setLoading(true);
    setInsights(null);
    setTimeout(() => {
      setInsights(mockInsights);
      setLoading(false);
    }, 2200);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">AI Forecasting</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Run predictive analysis on your inventory data
          </p>
        </div>
        <Button onClick={runAnalysis} disabled={loading} className="gap-2">
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <BrainCircuit className="h-4 w-4" />
          )}
          {loading ? "Analyzing..." : "Run AI Analysis"}
        </Button>
      </div>

      {loading && (
        <div className="rounded-xl border bg-card p-8 flex flex-col items-center justify-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">
            Processing inventory data with AI models...
          </p>
        </div>
      )}

      {insights && (
        <div className="space-y-3">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Analysis Results — {insights.length} insights
          </p>
          {insights.map((insight, i) => (
            <div
              key={i}
              className={`rounded-lg border p-4 ${borderMap[insight.type]} transition-all`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">{iconMap[insight.type]}</div>
                <div>
                  <p className="font-medium text-sm text-card-foreground">{insight.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
