import { createFileRoute } from "@tanstack/react-router";
import type { ComponentType, ReactNode } from "react";
import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  Calendar,
  CircleDollarSign,
  Edit3,
  PackageCheck,
  PackageOpen,
  Plus,
  Search,
  ShieldAlert,
  Trash2,
  TrendingDown,
  Upload,
  Utensils,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const Route = createFileRoute("/inventory")({
  head: () => ({ meta: [{ title: "Inventory Management - MessMate" }] }),
  component: InventoryPage,
});

type InventoryTab = "Food Stock" | "Utensils & Assets" | "All Items";
type IconType = ComponentType<{ className?: string }>;

const foodItems = [
  ["Rice", "Grains", "Kg", "200.00", "150.00", "25.00", "In Stock"],
  ["Toor Dal", "Pulses", "Kg", "50.00", "20.00", "10.00", "Low Stock"],
  ["Wheat Flour", "Grains", "Kg", "100.00", "18.00", "20.00", "Low Stock"],
  ["Cooking Oil", "Oils", "Ltr", "30.00", "5.00", "5.00", "Low Stock"],
  ["Sugar", "Others", "Kg", "40.00", "0.00", "10.00", "Out of Stock"],
  ["Salt", "Others", "Kg", "25.00", "12.00", "5.00", "In Stock"],
  ["Milk", "Dairy", "Ltr", "20.00", "8.00", "5.00", "In Stock"],
  ["Tea Powder", "Beverages", "Kg", "10.00", "2.50", "2.00", "Low Stock"],
];

const assetItems = [
  ["Steel Plates", "Plates", "200", "190", "5", "5", "Pieces", "Good"],
  ["Glasses", "Glasses", "120", "112", "4", "4", "Pieces", "Good"],
  ["Katoras (Bowls)", "Bowls", "160", "140", "6", "4", "Pieces", "Good"],
  ["Spoons", "Spoons", "250", "240", "5", "5", "Pieces", "Good"],
  ["Trays", "Trays", "30", "28", "1", "1", "Pieces", "Good"],
  ["Water Jugs", "Water Jugs", "10", "9", "0", "1", "Pieces", "Low Stock"],
  ["Cooking Pots", "Pots", "8", "7", "1", "0", "Pieces", "Good"],
  ["Gas Cylinders", "Gas Cylinders", "5", "4", "0", "1", "Pieces", "Low Stock"],
];

const foodAlerts = [
  { name: "Toor Dal", detail: "20.00 Kg remaining", min: "10.00 Kg", critical: false },
  { name: "Wheat Flour", detail: "18.00 Kg remaining", min: "20.00 Kg", critical: false },
  { name: "Cooking Oil", detail: "5.00 Ltr remaining", min: "5.00 Ltr", critical: false },
  { name: "Milk", detail: "8.00 Ltr remaining", min: "5.00 Ltr", critical: true },
  { name: "Salt", detail: "12.00 Kg remaining", min: "5.00 Kg", critical: false },
];

const assetAlerts = [
  { name: "Steel Plates", detail: "10 remaining", min: "20", critical: false },
  { name: "Glasses", detail: "8 remaining", min: "15", critical: false },
  { name: "Water Jugs", detail: "1 remaining", min: "2", critical: false },
  { name: "Gas Cylinders", detail: "1 remaining", min: "2", critical: true },
];

const foodRecentIn = [
  ["16 Jun 2026", "Rice", "50.00 Kg", "Sharma Traders", "Rs 2,250.00"],
  ["15 Jun 2026", "Toor Dal", "20.00 Kg", "Gupta Suppliers", "Rs 1,700.00"],
  ["14 Jun 2026", "Cooking Oil", "10.00 Ltr", "Sharma Traders", "Rs 1,600.00"],
  ["13 Jun 2026", "Wheat Flour", "25.00 Kg", "Gupta Suppliers", "Rs 800.00"],
];

const foodRecentOut = [
  ["16 Jun 2026", "Rice", "10.00 Kg", "Mess Staff", "Lunch"],
  ["16 Jun 2026", "Toor Dal", "5.00 Kg", "Mess Staff", "Lunch"],
  ["16 Jun 2026", "Cooking Oil", "2.00 Ltr", "Mess Staff", "Lunch"],
  ["16 Jun 2026", "Wheat Flour", "3.00 Kg", "Mess Staff", "Lunch"],
];

const assetRecentIn = [
  ["16 Jun 2026", "Steel Plates", "Plates", "50 Pieces", "Sharma Traders", "Rs 2,500"],
  ["15 Jun 2026", "Glasses", "Glasses", "30 Pieces", "Gupta Suppliers", "Rs 1,200"],
  ["14 Jun 2026", "Spoons", "Spoons", "50 Pieces", "Sharma Traders", "Rs 750"],
  ["13 Jun 2026", "Katoras (Bowls)", "Bowls", "40 Pieces", "Gupta Suppliers", "Rs 800"],
];

const assetRecentOut = [
  ["16 Jun 2026", "Steel Plates", "Plates", "10 Pieces", "Mess Staff", "Lunch"],
  ["16 Jun 2026", "Glasses", "Glasses", "5 Pieces", "Mess Staff", "Lunch"],
  ["16 Jun 2026", "Spoons", "Spoons", "12 Pieces", "Mess Staff", "Lunch"],
  ["16 Jun 2026", "Katoras (Bowls)", "Bowls", "8 Pieces", "Mess Staff", "Lunch"],
];

function InventoryPage() {
  const [activeTab, setActiveTab] = useState<InventoryTab>("Utensils & Assets");
  const isFood = activeTab === "Food Stock";
  const isAll = activeTab === "All Items";
  const activeFoodItems = isAll ? foodItems.slice(0, 4) : foodItems;
  const activeAssetItems = isAll ? assetItems.slice(0, 4) : assetItems;

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-950 md:p-6">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-emerald-600 text-white shadow-sm">
            <PackageOpen className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              {isFood ? "Food Stock" : "Inventory Management"}
            </h1>
            <p className="text-sm text-slate-500">
              {isFood
                ? "Manage all food inventory and stock details"
                : "Manage food stock, utensils, and other mess inventory"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="h-10 gap-2 bg-white">
            <Calendar className="h-4 w-4" />
            16 June 2026
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500" />
          </Button>
        </div>
      </header>

      <section className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {isFood ? <FoodMetrics /> : <AssetMetrics />}
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(["Food Stock", "Utensils & Assets", "All Items"] as InventoryTab[]).map((tab) => (
                <Button
                  key={tab}
                  variant="ghost"
                  onClick={() => setActiveTab(tab)}
                  className={`h-9 rounded-none border-b-2 px-3 text-sm ${
                    activeTab === tab
                      ? "border-emerald-500 text-slate-950"
                      : "border-transparent text-slate-500"
                  }`}
                >
                  {tab}
                </Button>
              ))}
            </div>
            <div className="flex flex-1 flex-wrap justify-end gap-3">
              <div className="relative w-full max-w-[240px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  className="h-9 bg-white pl-9"
                  placeholder={isFood ? "Search food items..." : "Search items..."}
                />
              </div>
              <Button variant="outline" className="h-9 bg-white">
                All Categories
              </Button>
              {isFood ? (
                <Button className="h-9 gap-2 bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="h-4 w-4" /> Add Food Item
                </Button>
              ) : null}
            </div>
          </div>

          {isFood ? <FoodStockTable rows={activeFoodItems} /> : null}
          {!isFood ? <AssetTable rows={activeAssetItems} showFood={isAll} /> : null}
          <div className="mt-3 flex justify-center">
            <Button variant="outline" className="h-9 min-w-44 bg-white text-blue-600">
              {isFood ? "Showing 1 to 8 of 24 items" : "View All Items"}
            </Button>
          </div>
        </section>

        <aside className="space-y-4">
          <Panel title="Low Stock Alerts" action="View All" icon={AlertTriangle}>
            <LowStockAlerts alerts={isFood ? foodAlerts : assetAlerts} />
          </Panel>

          <Panel title="Quick Actions">
            <div className="grid grid-cols-2 gap-3">
              <ActionTile label="Stock In" caption="Add new stock" icon={Upload} tone="emerald" />
              <ActionTile
                label={isFood ? "Add Item" : "Stock Out"}
                caption={isFood ? "New food item" : "Record usage"}
                icon={isFood ? Plus : TrendingDown}
                tone={isFood ? "blue" : "red"}
              />
              <ActionTile label="Stock Out" caption="Record usage" icon={TrendingDown} tone="red" />
              <ActionTile
                label={isFood ? "Categories" : "Damage Report"}
                caption={isFood ? "Manage categories" : "Report damaged items"}
                icon={isFood ? PackageCheck : AlertTriangle}
                tone="amber"
              />
            </div>
          </Panel>
        </aside>
      </div>

      <section className="mt-5 grid gap-5 xl:grid-cols-2">
        <HistoryTable
          title="Recent Stock In"
          icon={Upload}
          rows={isFood ? foodRecentIn : assetRecentIn}
        />
        <HistoryTable
          title="Recent Stock Out"
          icon={TrendingDown}
          rows={isFood ? foodRecentOut : assetRecentOut}
        />
      </section>
    </div>
  );
}

function FoodMetrics() {
  return (
    <>
      <MetricCard
        label="Total Food Items"
        value="24"
        caption="All food inventory items"
        icon={PackageCheck}
        color="emerald"
      />
      <MetricCard
        label="Total Quantity"
        value="1,245.50 Kg/Ltr"
        caption="All items in stock"
        icon={PackageOpen}
        color="blue"
      />
      <MetricCard
        label="Low Stock Items"
        value="6"
        caption="Below minimum level"
        icon={AlertTriangle}
        color="amber"
      />
      <MetricCard
        label="Out of Stock Items"
        value="2"
        caption="Need immediate attention"
        icon={ShieldAlert}
        color="rose"
      />
      <MetricCard
        label="Total Stock Value"
        value="Rs 48,750.00"
        caption="Current stock value"
        icon={CircleDollarSign}
        color="violet"
      />
    </>
  );
}

function AssetMetrics() {
  return (
    <>
      <MetricCard
        label="Total Items"
        value="128"
        caption="All inventory items"
        icon={PackageCheck}
        color="emerald"
      />
      <MetricCard
        label="Total Stock Value"
        value="Rs 1,24,560"
        caption="Current inventory value"
        icon={CircleDollarSign}
        color="blue"
      />
      <MetricCard
        label="Low Stock Items"
        value="12"
        caption="Below minimum level"
        icon={AlertTriangle}
        color="amber"
      />
      <MetricCard
        label="Out of Stock Items"
        value="3"
        caption="Need immediate attention"
        icon={ShieldAlert}
        color="rose"
      />
      <MetricCard
        label="Total Assets"
        value="235"
        caption="Utensils and other assets"
        icon={Utensils}
        color="violet"
      />
    </>
  );
}

function FoodStockTable({ rows }: { rows: string[][] }) {
  return (
    <Table>
      <TableHeader className="bg-slate-50">
        <TableRow>
          {[
            "#",
            "Item Name",
            "Category",
            "Unit",
            "Total Qty",
            "Available Qty",
            "Min. Level",
            "Status",
            "Actions",
          ].map((head) => (
            <TableHead key={head} className={head === "Actions" ? "text-right" : ""}>
              {head}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((item, index) => (
          <TableRow key={item[0]}>
            <TableCell className="font-semibold">{index + 1}</TableCell>
            <TableCell className="font-semibold">{item[0]}</TableCell>
            <TableCell>{item[1]}</TableCell>
            <TableCell>{item[2]}</TableCell>
            <TableCell>{item[3]}</TableCell>
            <TableCell className={stockQuantityClass(item[6])}>{item[4]}</TableCell>
            <TableCell>{item[5]}</TableCell>
            <TableCell>
              <StatusBadge status={item[6]} />
            </TableCell>
            <TableCell>
              <RowActions />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function AssetTable({ rows, showFood }: { rows: string[][]; showFood: boolean }) {
  const visibleRows = showFood ? [...foodItems.slice(0, 3), ...rows] : rows;

  return (
    <Table>
      <TableHeader className="bg-slate-50">
        <TableRow>
          {[
            "Item Name",
            "Category",
            "Total Qty",
            "Available Qty",
            "Damaged",
            "Missing",
            "Unit",
            "Status",
            "Actions",
          ].map((head) => (
            <TableHead key={head} className={head === "Actions" ? "text-right" : ""}>
              {head}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {visibleRows.map((item) => {
          const isFoodRow = item.length === 7;
          return (
            <TableRow key={`${item[0]}-${item[1]}`}>
              <TableCell className="font-semibold">{item[0]}</TableCell>
              <TableCell>{item[1]}</TableCell>
              <TableCell>{isFoodRow ? item[3] : item[2]}</TableCell>
              <TableCell className="font-medium text-emerald-600">
                {isFoodRow ? item[4] : item[3]}
              </TableCell>
              <TableCell className="text-orange-500">{isFoodRow ? "-" : item[4]}</TableCell>
              <TableCell className="text-red-500">{isFoodRow ? "-" : item[5]}</TableCell>
              <TableCell>{isFoodRow ? item[2] : item[6]}</TableCell>
              <TableCell>
                <StatusBadge status={isFoodRow ? item[6] : item[7]} />
              </TableCell>
              <TableCell>
                <RowActions />
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

function LowStockAlerts({ alerts }: { alerts: typeof foodAlerts }) {
  return (
    <div className="space-y-4">
      {alerts.map((alert) => (
        <div key={alert.name} className="flex items-start justify-between gap-3">
          <div className="flex gap-2">
            <span
              className={`mt-1.5 h-2 w-2 rounded-full ${alert.critical ? "bg-red-500" : "bg-amber-500"}`}
            />
            <div>
              <div className="text-sm font-semibold">{alert.name}</div>
              <div className="text-xs text-slate-500">{alert.detail}</div>
            </div>
          </div>
          <Badge variant="outline" className="border-amber-200 bg-amber-50 text-amber-700">
            Min: {alert.min}
          </Badge>
        </div>
      ))}
    </div>
  );
}

function RowActions() {
  return (
    <div className="flex justify-end gap-2">
      <Button variant="outline" size="icon" className="h-8 w-8 text-blue-600">
        <Edit3 className="h-4 w-4" />
      </Button>
      <Button variant="outline" size="icon" className="h-8 w-8 text-red-500">
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const className =
    status === "In Stock" || status === "Good"
      ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
      : status === "Out of Stock"
        ? "bg-red-100 text-red-700 hover:bg-red-100"
        : "bg-amber-100 text-amber-700 hover:bg-amber-100";

  return <Badge className={className}>{status}</Badge>;
}

function stockQuantityClass(status: string) {
  if (status === "Out of Stock") return "font-medium text-red-500";
  if (status === "Low Stock") return "font-medium text-orange-500";
  return "font-medium text-emerald-600";
}

function MetricCard({
  label,
  value,
  caption,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  caption: string;
  icon: IconType;
  color: "emerald" | "blue" | "amber" | "rose" | "violet";
}) {
  const colors = {
    emerald: "border-emerald-100 bg-emerald-50 text-emerald-600",
    blue: "border-blue-100 bg-blue-50 text-blue-600",
    amber: "border-amber-100 bg-amber-50 text-amber-600",
    rose: "border-rose-100 bg-rose-50 text-rose-600",
    violet: "border-violet-100 bg-violet-50 text-violet-600",
  };

  return (
    <div className={`rounded-lg border p-4 shadow-sm ${colors[color]}`}>
      <div className="flex items-center gap-4">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-current/10">
          <Icon className="h-7 w-7" />
        </div>
        <div className="min-w-0 text-slate-950">
          <div className="truncate text-sm font-semibold">{label}</div>
          <div className="mt-1 text-2xl font-bold">{value}</div>
          <div className="truncate text-xs text-slate-500">{caption}</div>
        </div>
      </div>
    </div>
  );
}

function Panel({
  title,
  action,
  icon: Icon,
  children,
}: {
  title: string;
  action?: string;
  icon?: IconType;
  children: ReactNode;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-bold">
          {Icon ? <Icon className="h-4 w-4 text-red-500" /> : null}
          {title}
        </div>
        {action ? <button className="text-sm font-semibold text-blue-600">{action}</button> : null}
      </div>
      {children}
    </section>
  );
}

function ActionTile({
  label,
  caption,
  icon: Icon,
  tone,
}: {
  label: string;
  caption: string;
  icon: IconType;
  tone: "emerald" | "red" | "amber" | "blue";
}) {
  const tones = {
    emerald: "bg-emerald-50 text-emerald-700",
    red: "bg-red-50 text-red-600",
    amber: "bg-amber-50 text-orange-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <button className={`rounded-lg p-3 text-left transition hover:brightness-95 ${tones[tone]}`}>
      <div className="flex items-center gap-2">
        <Icon className="h-5 w-5" />
        <div>
          <div className="text-sm font-bold">{label}</div>
          <div className="text-[11px]">{caption}</div>
        </div>
      </div>
    </button>
  );
}

function HistoryTable({
  title,
  icon: Icon,
  rows,
}: {
  title: string;
  icon: IconType;
  rows: string[][];
}) {
  const hasCategory = rows[0]?.length === 6;
  const heads =
    title === "Recent Stock In"
      ? hasCategory
        ? ["Date", "Item", "Category", "Quantity", "Supplier", "Total Cost"]
        : ["Date", "Item", "Quantity", "Supplier", "Total Cost"]
      : hasCategory
        ? ["Date", "Item", "Category", "Quantity Used", "Used By", "Purpose"]
        : ["Date", "Item", "Quantity Used", "Used By", "Purpose"];

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold">
          <Icon className="h-4 w-4 text-emerald-600" />
          {title}
        </div>
        <button className="text-sm font-semibold text-blue-600">View All</button>
      </div>
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            {heads.map((head) => (
              <TableHead key={head}>{head}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.join("-")}>
              {row.map((cell, index) => (
                <TableCell key={`${cell}-${index}`} className={index === 1 ? "font-semibold" : ""}>
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
