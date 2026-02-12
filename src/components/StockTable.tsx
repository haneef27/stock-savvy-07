import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export interface StockItem {
  id: number;
  name: string;
  category: string;
  quantity: number;
  salesVelocity: string;
}

const stockData: StockItem[] = [
  { id: 1, name: "Wireless Mouse", category: "Electronics", quantity: 342, salesVelocity: "28/day" },
  { id: 2, name: "USB-C Hub", category: "Accessories", quantity: 18, salesVelocity: "12/day" },
  { id: 3, name: "Mechanical Keyboard", category: "Electronics", quantity: 156, salesVelocity: "9/day" },
  { id: 4, name: "Monitor Stand", category: "Furniture", quantity: 5, salesVelocity: "3/day" },
  { id: 5, name: "Webcam HD", category: "Electronics", quantity: 89, salesVelocity: "15/day" },
  { id: 6, name: "Desk Lamp", category: "Furniture", quantity: 210, salesVelocity: "6/day" },
  { id: 7, name: "Laptop Sleeve", category: "Accessories", quantity: 12, salesVelocity: "20/day" },
  { id: 8, name: "Noise-Cancelling Headphones", category: "Electronics", quantity: 64, salesVelocity: "11/day" },
];

function getQuantityBadge(qty: number) {
  if (qty <= 15) return <Badge variant="destructive" className="text-xs font-medium">Critical</Badge>;
  if (qty <= 50) return <Badge className="bg-warning text-warning-foreground text-xs font-medium">Low</Badge>;
  return <Badge variant="secondary" className="text-xs font-medium">In Stock</Badge>;
}

export function StockTable() {
  return (
    <div className="rounded-xl border bg-card shadow-sm">
      <div className="p-5 border-b">
        <h2 className="text-lg font-semibold text-card-foreground">Stock Inventory</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Current inventory levels and sales velocity</p>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Item Name</TableHead>
            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Category</TableHead>
            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-semibold text-right">Quantity</TableHead>
            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Sales Velocity</TableHead>
            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {stockData.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium text-card-foreground">{item.name}</TableCell>
              <TableCell className="text-muted-foreground">{item.category}</TableCell>
              <TableCell className="text-right font-mono text-card-foreground">{item.quantity}</TableCell>
              <TableCell className="text-muted-foreground font-mono">{item.salesVelocity}</TableCell>
              <TableCell>{getQuantityBadge(item.quantity)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
