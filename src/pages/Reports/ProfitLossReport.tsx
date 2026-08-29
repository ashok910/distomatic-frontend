import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter
} from "recharts";
import {
  IndianRupee, TrendingUp, Wallet, Package, Download,
  Search, Filter, X, ChevronDown, BarChart2,
} from "lucide-react";
import { api } from "../../lib/api";

interface ProfitLossRow {
  product_name: string;
  category: string;
  qty_sold: number;
  sales_revenue: number;
  purchase_cost: number;
  gross_profit: number;
  profit_margin_percent: number;
  gst_amount: number;
  net_revenue: number;
}

interface Summary {
  total_sales_revenue: number;
  total_purchase_cost: number;
  total_gross_profit: number;
  total_gst: number;
  total_net_revenue: number;
  overall_profit_margin: number;
}

const INDIGO = "#4f46e5";
const GREEN = "#16a34a";
const RED = "#dc2626";
const BLUE = "#2563eb";
const AMBER = "#d97706";
const TEAL = "#0d9488";
const PURPLE = "#9333ea";

const PIE_COLORS = [INDIGO, GREEN, TEAL, BLUE, AMBER, PURPLE, RED, "#db2777"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
        {label && <p className="font-semibold text-gray-700 mb-1">{label}</p>}
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color }} className="font-medium">
            {entry.name}:{" "}
            {["Revenue","Cost","Profit","Net Revenue","GST"].some(k => entry.name?.includes(k))
              ? `₹${Number(entry.value).toFixed(2)}`
              : entry.name?.includes("%") || entry.name?.includes("Margin")
              ? `${Number(entry.value).toFixed(2)}%`
              : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const ChartCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="bg-white rounded-xl shadow p-4">
    <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">{title}</h3>
    {children}
  </div>
);

const ProfitLossReport = () => {
  const [rows, setRows] = useState<ProfitLossRow[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showCharts, setShowCharts] = useState(true);

  // Filter states
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [minMargin, setMinMargin] = useState("");
  const [maxMargin, setMaxMargin] = useState("");
  const [minRevenue, setMinRevenue] = useState("");
  const [maxRevenue, setMaxRevenue] = useState("");
  const [profitFilter, setProfitFilter] = useState("ALL"); // ALL | PROFIT | LOSS
  const [sortBy, setSortBy] = useState("none"); // none | margin_desc | margin_asc | revenue_desc | profit_desc

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get("/reports/profit-loss-report");
      setRows(res.data.rows || []);
      setSummary(res.data.summary);
    } catch (err) {
      console.error("Profit Loss Report Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  const uniqueCategories = ["ALL", ...Array.from(new Set(rows.map((r) => r.category).filter(Boolean))).sort()];

  let filteredRows = rows.filter((r) => {
    const matchSearch = r.product_name?.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === "ALL" ? true : r.category === categoryFilter;
    const matchMinM = minMargin ? r.profit_margin_percent >= parseFloat(minMargin) : true;
    const matchMaxM = maxMargin ? r.profit_margin_percent <= parseFloat(maxMargin) : true;
    const matchMinR = minRevenue ? r.sales_revenue >= parseFloat(minRevenue) : true;
    const matchMaxR = maxRevenue ? r.sales_revenue <= parseFloat(maxRevenue) : true;
    const matchProfit =
      profitFilter === "ALL" ? true
      : profitFilter === "PROFIT" ? r.gross_profit > 0
      : r.gross_profit <= 0;
    return matchSearch && matchCat && matchMinM && matchMaxM && matchMinR && matchMaxR && matchProfit;
  });

  // Sorting
  if (sortBy === "margin_desc") filteredRows = [...filteredRows].sort((a, b) => b.profit_margin_percent - a.profit_margin_percent);
  else if (sortBy === "margin_asc") filteredRows = [...filteredRows].sort((a, b) => a.profit_margin_percent - b.profit_margin_percent);
  else if (sortBy === "revenue_desc") filteredRows = [...filteredRows].sort((a, b) => b.sales_revenue - a.sales_revenue);
  else if (sortBy === "profit_desc") filteredRows = [...filteredRows].sort((a, b) => b.gross_profit - a.gross_profit);

  // Filtered summary
  const filteredSummary = {
    total_sales_revenue: filteredRows.reduce((s, r) => s + r.sales_revenue, 0),
    total_purchase_cost: filteredRows.reduce((s, r) => s + r.purchase_cost, 0),
    total_gross_profit: filteredRows.reduce((s, r) => s + r.gross_profit, 0),
    total_gst: filteredRows.reduce((s, r) => s + r.gst_amount, 0),
    total_net_revenue: filteredRows.reduce((s, r) => s + r.net_revenue, 0),
    overall_profit_margin:
      filteredRows.length > 0
        ? (filteredRows.reduce((s, r) => s + r.gross_profit, 0) /
            filteredRows.reduce((s, r) => s + r.sales_revenue, 0)) * 100
        : 0,
  };

  const hasActiveFilters =
    categoryFilter !== "ALL" || minMargin || maxMargin || minRevenue || maxRevenue ||
    profitFilter !== "ALL" || sortBy !== "none";

  const clearFilters = () => {
    setCategoryFilter("ALL"); setMinMargin(""); setMaxMargin("");
    setMinRevenue(""); setMaxRevenue(""); setProfitFilter("ALL"); setSortBy("none");
  };

  // ── Chart data ──────────────────────────────────────────────

  // 1. Top 8 products by gross profit
  const topProfitProducts = [...filteredRows]
    .sort((a, b) => b.gross_profit - a.gross_profit)
    .slice(0, 8)
    .map((r) => ({
      name: r.product_name.length > 14 ? r.product_name.slice(0, 12) + "…" : r.product_name,
      profit: r.gross_profit,
      cost: r.purchase_cost,
      revenue: r.sales_revenue,
    }));

  // 2. Revenue vs Cost vs Profit grouped — top 7
  const revVsCostData = [...filteredRows]
    .sort((a, b) => b.sales_revenue - a.sales_revenue)
    .slice(0, 7)
    .map((r) => ({
      name: r.product_name.length > 12 ? r.product_name.slice(0, 10) + "…" : r.product_name,
      Revenue: r.sales_revenue,
      Cost: r.purchase_cost,
      Profit: r.gross_profit,
    }));

  // 3. Category-level aggregation — pie
  const catMap: Record<string, { revenue: number; profit: number; qty: number }> = {};
  filteredRows.forEach((r) => {
    if (!catMap[r.category]) catMap[r.category] = { revenue: 0, profit: 0, qty: 0 };
    catMap[r.category].revenue += r.sales_revenue;
    catMap[r.category].profit += r.gross_profit;
    catMap[r.category].qty += r.qty_sold;
  });
  const categoryPieData = Object.entries(catMap)
    .map(([name, d]) => ({ name, ...d }))
    .sort((a, b) => b.revenue - a.revenue);

  // 4. Margin distribution — bar (bucket by margin ranges)
  const marginBuckets: Record<string, number> = {
    "<0%": 0, "0–10%": 0, "10–20%": 0, "20–30%": 0, "30–40%": 0, ">40%": 0,
  };
  filteredRows.forEach((r) => {
    const m = r.profit_margin_percent;
    if (m < 0) marginBuckets["<0%"]++;
    else if (m < 10) marginBuckets["0–10%"]++;
    else if (m < 20) marginBuckets["10–20%"]++;
    else if (m < 30) marginBuckets["20–30%"]++;
    else if (m < 40) marginBuckets["30–40%"]++;
    else marginBuckets[">40%"]++;
  });
  const marginDistData = Object.entries(marginBuckets).map(([range, count]) => ({ range, count }));

  // 5. Category bar — revenue & profit
  const categoryBarData = categoryPieData.slice(0, 7).map((c) => ({
    category: c.name.length > 12 ? c.name.slice(0, 10) + "…" : c.name,
    Revenue: c.revenue,
    Profit: c.profit,
  }));

  // 6. Top 7 by margin %
  const topMarginProducts = [...filteredRows]
    .sort((a, b) => b.profit_margin_percent - a.profit_margin_percent)
    .slice(0, 7)
    .map((r) => ({
      name: r.product_name.length > 14 ? r.product_name.slice(0, 12) + "…" : r.product_name,
      margin: parseFloat(r.profit_margin_percent.toFixed(2)),
    }));

  // ────────────────────────────────────────────────────────────

  const exportCSV = () => {
    const headers = ["Product","Category","Qty Sold","Sales Revenue","Purchase Cost","Gross Profit","Profit Margin %","GST","Net Revenue"];
    const csvRows = filteredRows.map((r) => [r.product_name,r.category,r.qty_sold,r.sales_revenue,r.purchase_cost,r.gross_profit,r.profit_margin_percent,r.gst_amount,r.net_revenue]);
    const csvContent = [headers.join(","), ...csvRows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "profit_loss_report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Profit & Loss Report</h1>
          <p className="text-sm text-gray-500">Business profitability analytics</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowCharts(!showCharts)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition ${
              showCharts ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
            }`}
          >
            <BarChart2 size={16} />
            {showCharts ? "Hide Charts" : "Show Charts"}
          </button>
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
          >
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Revenue</p>
              <h2 className="text-2xl font-bold">₹{filteredSummary.total_sales_revenue.toFixed(2)}</h2>
            </div>
            <IndianRupee className="text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Gross Profit</p>
              <h2 className={`text-2xl font-bold ${filteredSummary.total_gross_profit >= 0 ? "text-gray-800" : "text-red-600"}`}>
                ₹{filteredSummary.total_gross_profit.toFixed(2)}
              </h2>
            </div>
            <TrendingUp className="text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">GST</p>
              <h2 className="text-2xl font-bold">₹{filteredSummary.total_gst.toFixed(2)}</h2>
            </div>
            <Wallet className="text-red-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Profit Margin</p>
              <h2 className={`text-2xl font-bold ${filteredSummary.overall_profit_margin >= 0 ? "text-gray-800" : "text-red-600"}`}>
                {filteredSummary.overall_profit_margin.toFixed(2)}%
              </h2>
            </div>
            <Package className="text-purple-600" />
          </div>
        </div>
      </div>

      {/* CHARTS */}
      {showCharts && (
        <div className="mb-5 space-y-4">
          {/* Row 1: Revenue vs Cost vs Profit (full width) */}
          {revVsCostData.length > 0 && (
            <ChartCard title="Revenue vs Cost vs Profit — Top Products">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={revVsCostData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Bar dataKey="Revenue" fill={INDIGO} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Cost" fill={AMBER} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Profit" fill={GREEN} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {/* Row 2: 3 charts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Category revenue pie */}
            {categoryPieData.length > 0 && (
              <ChartCard title="Revenue by Category">
                <ResponsiveContainer width="100%" height={210}>
                  <PieChart>
                    <Pie
                      data={categoryPieData}
                      cx="50%" cy="50%"
                      innerRadius={45} outerRadius={78}
                      dataKey="revenue"
                      label={({ name, percent }) => `${name.length > 8 ? name.slice(0,7)+"…" : name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {categoryPieData.map((_, i) => (
                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: any) => [`₹${Number(v).toFixed(2)}`]} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* Margin distribution */}
            <ChartCard title="Profit Margin Distribution">
              <ResponsiveContainer width="100%" height={210}>
                <BarChart data={marginDistData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="range" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" name="Products" radius={[4, 4, 0, 0]}>
                    {marginDistData.map((d, i) => (
                      <Cell key={i} fill={d.range === "<0%" ? RED : d.range === "0–10%" ? AMBER : GREEN} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Top margin products */}
            {topMarginProducts.length > 0 && (
              <ChartCard title="Top Products by Margin %">
                <ResponsiveContainer width="100%" height={210}>
                  <BarChart data={topMarginProducts} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}%`} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={85} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="margin" name="Margin %" fill={TEAL} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}
          </div>

          {/* Row 3: Category revenue+profit bar + Top profit products */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categoryBarData.length > 0 && (
              <ChartCard title="Category-wise Revenue & Profit">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={categoryBarData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="category" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="Revenue" fill={INDIGO} radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Profit" fill={GREEN} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {topProfitProducts.length > 0 && (
              <ChartCard title="Top Products by Gross Profit">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={topProfitProducts} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={90} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="profit" name="Gross Profit" fill={BLUE} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}
          </div>
        </div>
      )}

      {/* SEARCH + FILTER */}
      <div className="bg-white rounded-xl shadow p-4 mb-5">
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 px-3 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition">
                <X size={14} /> Clear Filters
              </button>
            )}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition ${
                showFilters || hasActiveFilters ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
              }`}
            >
              <Filter size={15} />
              Filters
              {hasActiveFilters && (
                <span className="bg-white text-indigo-600 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">✓</span>
              )}
              <ChevronDown size={14} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Category</label>
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {uniqueCategories.map((c) => <option key={c} value={c}>{c === "ALL" ? "All Categories" : c}</option>)}
                </select>
              </div>

              {/* Profit / Loss filter */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">P&L Status</label>
                <select value={profitFilter} onChange={(e) => setProfitFilter(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  <option value="ALL">All</option>
                  <option value="PROFIT">Profit Only</option>
                  <option value="LOSS">Loss Only</option>
                </select>
              </div>

              {/* Sort By */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Sort By</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  <option value="none">Default</option>
                  <option value="margin_desc">Margin % (High → Low)</option>
                  <option value="margin_asc">Margin % (Low → High)</option>
                  <option value="revenue_desc">Revenue (High → Low)</option>
                  <option value="profit_desc">Profit (High → Low)</option>
                </select>
              </div>

              {/* Min Margin */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Min Margin %</label>
                <input type="number" placeholder="0" value={minMargin} onChange={(e) => setMinMargin(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              {/* Max Margin */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Max Margin %</label>
                <input type="number" placeholder="Any" value={maxMargin} onChange={(e) => setMaxMargin(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              {/* Min Revenue */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Min Revenue (₹)</label>
                <input type="number" placeholder="0" value={minRevenue} onChange={(e) => setMinRevenue(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              {/* Max Revenue */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Max Revenue (₹)</label>
                <input type="number" placeholder="Any" value={maxRevenue} onChange={(e) => setMaxRevenue(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mt-3">
                {categoryFilter !== "ALL" && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Cat: {categoryFilter}<button onClick={() => setCategoryFilter("ALL")}><X size={10} /></button></span>}
                {profitFilter !== "ALL" && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">{profitFilter}<button onClick={() => setProfitFilter("ALL")}><X size={10} /></button></span>}
                {sortBy !== "none" && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Sorted<button onClick={() => setSortBy("none")}><X size={10} /></button></span>}
                {minMargin && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Min Margin: {minMargin}%<button onClick={() => setMinMargin("")}><X size={10} /></button></span>}
                {maxMargin && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Max Margin: {maxMargin}%<button onClick={() => setMaxMargin("")}><X size={10} /></button></span>}
                {minRevenue && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Min Rev: ₹{minRevenue}<button onClick={() => setMinRevenue("")}><X size={10} /></button></span>}
                {maxRevenue && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Max Rev: ₹{maxRevenue}<button onClick={() => setMaxRevenue("")}><X size={10} /></button></span>}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Result count */}
      <div className="mb-2 text-sm text-gray-500 px-1">
        Showing <span className="font-semibold text-gray-700">{filteredRows.length}</span> of{" "}
        <span className="font-semibold text-gray-700">{rows.length}</span> products
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">Product</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-right">Qty Sold</th>
              <th className="p-3 text-right">Revenue</th>
              <th className="p-3 text-right">Cost</th>
              <th className="p-3 text-right">Profit</th>
              <th className="p-3 text-right">Margin %</th>
              <th className="p-3 text-right">GST</th>
              <th className="p-3 text-right">Net Revenue</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={9} className="text-center p-5 text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    Loading...
                  </div>
                </td>
              </tr>
            ) : filteredRows.length === 0 ? (
              <tr>
                <td colSpan={9} className="text-center p-10 text-gray-400">
                  <Package size={32} className="mx-auto mb-2 opacity-30" />
                  No records found
                </td>
              </tr>
            ) : (
              filteredRows.map((row, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{row.product_name}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-xs font-medium">
                      {row.category}
                    </span>
                  </td>
                  <td className="p-3 text-right">{row.qty_sold}</td>
                  <td className="p-3 text-right">₹{row.sales_revenue.toFixed(2)}</td>
                  <td className="p-3 text-right">₹{row.purchase_cost.toFixed(2)}</td>
                  <td className={`p-3 text-right font-semibold ${row.gross_profit >= 0 ? "text-green-700" : "text-red-600"}`}>
                    ₹{row.gross_profit.toFixed(2)}
                  </td>
                  <td className="p-3 text-right">
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      row.profit_margin_percent >= 20 ? "bg-green-100 text-green-700"
                      : row.profit_margin_percent >= 0 ? "bg-amber-100 text-amber-700"
                      : "bg-red-100 text-red-700"
                    }`}>
                      {row.profit_margin_percent.toFixed(2)}%
                    </span>
                  </td>
                  <td className="p-3 text-right text-red-600">₹{row.gst_amount.toFixed(2)}</td>
                  <td className="p-3 text-right font-semibold">₹{row.net_revenue.toFixed(2)}</td>
                </tr>
              ))
            )}
          </tbody>

          {filteredRows.length > 0 && (
            <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200">
              <tr>
                <td className="p-3" colSpan={3}>Totals ({filteredRows.length} products)</td>
                <td className="p-3 text-right">₹{filteredSummary.total_sales_revenue.toFixed(2)}</td>
                <td className="p-3 text-right">₹{filteredSummary.total_purchase_cost.toFixed(2)}</td>
                <td className={`p-3 text-right ${filteredSummary.total_gross_profit >= 0 ? "text-green-700" : "text-red-700"}`}>
                  ₹{filteredSummary.total_gross_profit.toFixed(2)}
                </td>
                <td className="p-3 text-right">{filteredSummary.overall_profit_margin.toFixed(2)}%</td>
                <td className="p-3 text-right text-red-700">₹{filteredSummary.total_gst.toFixed(2)}</td>
                <td className="p-3 text-right">₹{filteredSummary.total_net_revenue.toFixed(2)}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
};

export default ProfitLossReport;