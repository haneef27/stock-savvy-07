import { StockTable } from "@/components/StockTable";

const Stock = () => {
  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Stock Management</h1>
        <p className="text-muted-foreground text-sm mt-1">View and manage your inventory items</p>
      </div>
      <StockTable />
    </div>
  );
};

export default Stock;
