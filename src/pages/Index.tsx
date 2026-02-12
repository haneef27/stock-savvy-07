import { DollarSign, AlertTriangle, TrendingDown } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { StockTable } from "@/components/StockTable";
import { AIAnalysis } from "@/components/AIAnalysis";

const Index = () => {
  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Overview of your inventory and AI insights</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <MetricCard
          title="Total Stock Value"
          value="$284,520"
          subtitle="+4.2% from last month"
          icon={DollarSign}
        />
        <MetricCard
          title="Low Stock Items"
          value="3"
          subtitle="Requires attention"
          icon={AlertTriangle}
          variant="warning"
        />
        <MetricCard
          title="Predicted Out-of-Stock"
          value="2"
          subtitle="Within 48 hours"
          icon={TrendingDown}
          variant="accent"
        />
      </div>

      <StockTable />
      <AIAnalysis />
    </div>
  );
};

export default Index;
