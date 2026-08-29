import React, { useEffect, useState, useMemo } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  Package, TrendingDown, Wallet, IndianRupee,
  Download, Search, Filter, X, ChevronDown, BarChart2, RefreshCw,
} from "lucide-react";
import { api } from "../../lib/api";

/* ══════════════════════ TYPES ══════════════════════════ */

interface Summary {
  total_ordered_qty: number;
  total_supplied_qty: number;
  total_gap_qty: number;
  total_lost_revenue: number;
}

interface Row {
  order_item_id: number;
  customer_name: string;
  product_name: string;
  ordered_qty: number;
  supplied_qty: number;
  gap_qty: number;
  gap_percent: number;
  selling_price: number;
  lost_revenue: number;
}

/* ══════════════════════ CONSTANTS ══════════════════════ */

const INDIGO  = "#4f46e5";
const GREEN   = "#16a34a";
const RED     = "#dc2626";
const AMBER   = "#d97706";
const TEAL    = "#0d9488";
const PURPLE  = "#9333ea";
const BLUE    = "#2563eb";
const PIE_COLORS = [INDIGO, GREEN, TEAL, BLUE, AMBER, PURPLE, RED, "#db2777"];

const fmt     = (n: number) => new Intl.NumberFormat("en-IN").format(Math.round(n));
const fmtCurr = (n: number) => "₹" + new Intl.NumberFormat("en-IN").format(Math.round(n));
const fmtFull = (n: number) => "₹" + n.toFixed(2);

/* ══════════════════════ SHARED COMPONENTS ══════════════ */

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
      {label && <p className="font-semibold text-gray-700 mb-1">{label}</p>}
      {payload.map((entry: any, i: number) => (
        <p key={i} style={{ color: entry.color }} className="font-medium">
          {entry.name}:{" "}
          {entry.name?.includes("Revenue") || entry.name?.includes("Lost")
            ? fmtCurr(Number(entry.value))
            : entry.name?.includes("%")
            ? `${Number(entry.value).toFixed(1)}%`
            : fmt(Number(entry.value))}
        </p>
      ))}
    </div>
  );
};

const ChartCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="bg-white rounded-xl shadow p-4">
    <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">{title}</h3>
    {children}
  </div>
);

/* ══════════════════════ COMPONENT ══════════════════════ */

const SupplyGapReport = () => {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [rows, setRows]       = useState<Row[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCharts, setShowCharts] = useState(true);

  /* ── filters ── */
  const [search, setSearch]               = useState("");
  const [showFilters, setShowFilters]     = useState(false);
  const [customerFilter, setCustomerFilter] = useState("ALL");
  const [gapFilter, setGapFilter]         = useState("ALL");
  const [minGap, setMinGap]               = useState("");
  const [maxGap, setMaxGap]               = useState("");
  const [minLost, setMinLost]             = useState("");
  const [maxLost, setMaxLost]             = useState("");
  const [sortBy, setSortBy]               = useState("none");

  /* ── fetch ── */
  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get("/reports/supply-gap");
      setSummary(res.data.summary);
      setRows(res.data.rows || []);
    } catch {
      alert("Failed to load Supply Gap Report");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  /* ── derived ── */
  const customers = useMemo(
    () => ["ALL", ...Array.from(new Set(rows.map(r => r.customer_name))).sort()],
    [rows]
  );

  let filteredRows = rows.filter(r => {
    const matchSearch   = r.product_name.toLowerCase().includes(search.toLowerCase()) ||
                          r.customer_name.toLowerCase().includes(search.toLowerCase());
    const matchCustomer = customerFilter === "ALL" || r.customer_name === customerFilter;
    const matchGap      = gapFilter === "ALL" ? true : gapFilter === "HAS_GAP" ? r.gap_qty > 0 : r.gap_qty === 0;
    const matchMinGap   = minGap  ? r.gap_qty      >= parseFloat(minGap)  : true;
    const matchMaxGap   = maxGap  ? r.gap_qty      <= parseFloat(maxGap)  : true;
    const matchMinLost  = minLost ? r.lost_revenue >= parseFloat(minLost) : true;
    const matchMaxLost  = maxLost ? r.lost_revenue <= parseFloat(maxLost) : true;
    return matchSearch && matchCustomer && matchGap && matchMinGap && matchMaxGap && matchMinLost && matchMaxLost;
  });

  if (sortBy === "gap_desc")      filteredRows = [...filteredRows].sort((a, b) => b.gap_qty - a.gap_qty);
  else if (sortBy === "gap_asc")      filteredRows = [...filteredRows].sort((a, b) => a.gap_qty - b.gap_qty);
  else if (sortBy === "lost_desc")    filteredRows = [...filteredRows].sort((a, b) => b.lost_revenue - a.lost_revenue);
  else if (sortBy === "ordered_desc") filteredRows = [...filteredRows].sort((a, b) => b.ordered_qty - a.ordered_qty);
  else if (sortBy === "pct_desc")     filteredRows = [...filteredRows].sort((a, b) => b.gap_percent - a.gap_percent);

  const filteredSummary = {
    total_ordered_qty:  filteredRows.reduce((s, r) => s + r.ordered_qty, 0),
    total_supplied_qty: filteredRows.reduce((s, r) => s + r.supplied_qty, 0),
    total_gap_qty:      filteredRows.reduce((s, r) => s + r.gap_qty, 0),
    total_lost_revenue: filteredRows.reduce((s, r) => s + r.lost_revenue, 0),
  };

  const fillRate = filteredSummary.total_ordered_qty > 0
    ? ((filteredSummary.total_supplied_qty / filteredSummary.total_ordered_qty) * 100).toFixed(1)
    : "0.0";

  const hasActiveFilters = customerFilter !== "ALL" || gapFilter !== "ALL" ||
    !!minGap || !!maxGap || !!minLost || !!maxLost || sortBy !== "none";

  const clearFilters = () => {
    setCustomerFilter("ALL"); setGapFilter("ALL");
    setMinGap(""); setMaxGap(""); setMinLost(""); setMaxLost(""); setSortBy("none");
  };

  /* ── chart data ── */

  const gapByProduct = useMemo(() => {
    const map: Record<string, { ordered: number; supplied: number; gap: number }> = {};
    filteredRows.forEach(r => {
      if (!map[r.product_name]) map[r.product_name] = { ordered: 0, supplied: 0, gap: 0 };
      map[r.product_name].ordered  += r.ordered_qty;
      map[r.product_name].supplied += r.supplied_qty;
      map[r.product_name].gap      += r.gap_qty;
    });
    return Object.entries(map)
      .map(([name, v]) => ({
        name: name.length > 12 ? name.slice(0, 10) + "…" : name,
        Ordered: v.ordered, Supplied: v.supplied, Gap: v.gap,
      }))
      .sort((a, b) => b.Gap - a.Gap)
      .slice(0, 8);
  }, [filteredRows]);

  const lostByCustomerPie = useMemo(() => {
    const map: Record<string, number> = {};
    filteredRows.forEach(r => { map[r.customer_name] = (map[r.customer_name] || 0) + r.lost_revenue; });
    return Object.entries(map)
      .map(([name, value]) => ({ name: name.length > 14 ? name.slice(0, 12) + "…" : name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [filteredRows]);

  const topGapPct = useMemo(() =>
    [...filteredRows]
      .filter(r => r.ordered_qty > 0)
      .sort((a, b) => b.gap_percent - a.gap_percent)
      .slice(0, 7)
      .map(r => ({
        name: r.product_name.length > 14 ? r.product_name.slice(0, 12) + "…" : r.product_name,
        "Gap %": parseFloat(r.gap_percent.toFixed(1)),
      })),
    [filteredRows]
  );

  const lostByCustomerBar = useMemo(() => {
    const map: Record<string, number> = {};
    filteredRows.forEach(r => {
      const k = r.customer_name.length > 12 ? r.customer_name.slice(0, 10) + "…" : r.customer_name;
      map[k] = (map[k] || 0) + r.lost_revenue;
    });
    return Object.entries(map)
      .map(([customer, lost]) => ({ customer, "Lost Revenue": lost }))
      .sort((a, b) => b["Lost Revenue"] - a["Lost Revenue"])
      .slice(0, 7);
  }, [filteredRows]);

  /* ── export ── */
  const exportCSV = () => {
    const headers = ["Order Item ID","Customer","Product","Ordered Qty","Supplied Qty","Gap Qty","Gap %","Selling Price","Lost Revenue"];
    const csvRows = filteredRows.map(r => [
      r.order_item_id, r.customer_name, r.product_name,
      r.ordered_qty, r.supplied_qty, r.gap_qty,
      r.gap_percent.toFixed(1), r.selling_price, r.lost_revenue.toFixed(2),
    ]);
    const content = [headers.join(","), ...csvRows.map(r => r.join(","))].join("\n");
    const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "supply_gap_report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /* ══════════════════════ RENDER ══════════════════════ */

  return (
    <div className="p-4 bg-gray-100 min-h-screen">

      {/* ── HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Supply Gap Report</h1>
          <p className="text-sm text-gray-500">Ordered vs supplied quantities and lost revenue analysis</p>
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
            onClick={fetchReport}
            disabled={loading}
            className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>

      {/* ── KPI CARDS ── */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Total Ordered</p>
              <h2 className="text-2xl font-bold text-gray-800">{fmt(filteredSummary.total_ordered_qty)}</h2>
              <p className="text-xs text-gray-400 mt-1">units</p>
            </div>
            <Package className="text-indigo-600" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Total Supplied</p>
              <h2 className="text-2xl font-bold text-green-700">{fmt(filteredSummary.total_supplied_qty)}</h2>
              <p className="text-xs text-gray-400 mt-1">{fillRate}% fill rate</p>
            </div>
            <TrendingDown className="text-green-600" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Gap Qty</p>
              <h2 className="text-2xl font-bold text-amber-700">{fmt(filteredSummary.total_gap_qty)}</h2>
              <p className="text-xs text-gray-400 mt-1">
                {filteredSummary.total_ordered_qty > 0
                  ? ((filteredSummary.total_gap_qty / filteredSummary.total_ordered_qty) * 100).toFixed(1) + "% unfulfilled"
                  : "—"}
              </p>
            </div>
            <Wallet className="text-amber-500" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Lost Revenue</p>
              <h2 className="text-2xl font-bold text-red-600">{fmtCurr(filteredSummary.total_lost_revenue)}</h2>
              <p className="text-xs text-gray-400 mt-1">estimated</p>
            </div>
            <IndianRupee className="text-red-500" size={22} />
          </div>
        </div>
      </div>

      {/* ── CHARTS ── */}
      {showCharts && (
        <div className="mb-5 space-y-4">

          {/* Row 1: Ordered vs Supplied vs Gap — full width */}
          {gapByProduct.length > 0 && (
            <ChartCard title="Ordered vs Supplied vs Gap — Top Products">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={gapByProduct} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Bar dataKey="Ordered"  fill={INDIGO} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Supplied" fill={GREEN}  radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Gap"      fill={RED}    radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {/* Row 2: 3 charts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {lostByCustomerPie.length > 0 && (
              <ChartCard title="Lost Revenue by Customer">
                <ResponsiveContainer width="100%" height={210}>
                  <PieChart>
                    <Pie
                      data={lostByCustomerPie}
                      cx="50%" cy="50%"
                      innerRadius={45} outerRadius={78}
                      dataKey="value"
                      label={({ name, percent }) =>
                        percent > 0.05 ? `${name} ${(percent * 100).toFixed(0)}%` : ""
                      }
                      labelLine={false}
                    >
                      {lostByCustomerPie.map((_, i) => (
                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: any) => [fmtCurr(Number(v)), "Lost Revenue"]} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {topGapPct.length > 0 && (
              <ChartCard title="Top Products by Gap %">
                <ResponsiveContainer width="100%" height={210}>
                  <BarChart data={topGapPct} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={v => `${v}%`} domain={[0, 100]} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={85} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="Gap %" radius={[0, 4, 4, 0]}>
                      {topGapPct.map((d, i) => (
                        <Cell key={i} fill={d["Gap %"] >= 70 ? RED : d["Gap %"] >= 30 ? AMBER : TEAL} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {lostByCustomerBar.length > 0 && (
              <ChartCard title="Lost Revenue by Customer">
                <ResponsiveContainer width="100%" height={210}>
                  <BarChart data={lostByCustomerBar} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                    <YAxis type="category" dataKey="customer" tick={{ fontSize: 10 }} width={80} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="Lost Revenue" fill={PURPLE} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

          </div>
        </div>
      )}

      {/* ── SEARCH + FILTER ── */}
      <div className="bg-white rounded-xl shadow p-4 mb-5">
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search product or customer..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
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
                showFilters || hasActiveFilters
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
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

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Customer</label>
                <select value={customerFilter} onChange={e => setCustomerFilter(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {customers.map(c => <option key={c} value={c}>{c === "ALL" ? "All Customers" : c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Gap Status</label>
                <select value={gapFilter} onChange={e => setGapFilter(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  <option value="ALL">All</option>
                  <option value="HAS_GAP">Has Gap</option>
                  <option value="NO_GAP">No Gap</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Sort By</label>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  <option value="none">Default</option>
                  <option value="gap_desc">Gap Qty (High → Low)</option>
                  <option value="gap_asc">Gap Qty (Low → High)</option>
                  <option value="lost_desc">Lost Revenue (High → Low)</option>
                  <option value="ordered_desc">Ordered Qty (High → Low)</option>
                  <option value="pct_desc">Gap % (High → Low)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Min Gap Qty</label>
                <input type="number" placeholder="0" value={minGap} onChange={e => setMinGap(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Max Gap Qty</label>
                <input type="number" placeholder="Any" value={maxGap} onChange={e => setMaxGap(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Min Lost Revenue (₹)</label>
                <input type="number" placeholder="0" value={minLost} onChange={e => setMinLost(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Max Lost Revenue (₹)</label>
                <input type="number" placeholder="Any" value={maxLost} onChange={e => setMaxLost(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mt-3">
                {customerFilter !== "ALL" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Customer: {customerFilter}
                    <button onClick={() => setCustomerFilter("ALL")}><X size={10} /></button>
                  </span>
                )}
                {gapFilter !== "ALL" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    {gapFilter === "HAS_GAP" ? "Has Gap" : "No Gap"}
                    <button onClick={() => setGapFilter("ALL")}><X size={10} /></button>
                  </span>
                )}
                {sortBy !== "none" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Sorted <button onClick={() => setSortBy("none")}><X size={10} /></button>
                  </span>
                )}
                {minGap && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Min Gap: {minGap} <button onClick={() => setMinGap("")}><X size={10} /></button></span>}
                {maxGap && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Max Gap: {maxGap} <button onClick={() => setMaxGap("")}><X size={10} /></button></span>}
                {minLost && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Min Lost: ₹{minLost} <button onClick={() => setMinLost("")}><X size={10} /></button></span>}
                {maxLost && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Max Lost: ₹{maxLost} <button onClick={() => setMaxLost("")}><X size={10} /></button></span>}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Result count */}
      <div className="mb-2 text-sm text-gray-500 px-1">
        Showing <span className="font-semibold text-gray-700">{filteredRows.length}</span> of{" "}
        <span className="font-semibold text-gray-700">{rows.length}</span> rows
      </div>

      {/* ── TABLE ── */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">#</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Product</th>
              <th className="p-3 text-right">Ordered Qty</th>
              <th className="p-3 text-right">Supplied Qty</th>
              <th className="p-3 text-right">Gap Qty</th>
              <th className="p-3 text-right">Gap %</th>
              <th className="p-3 text-right">Selling Price</th>
              <th className="p-3 text-right">Lost Revenue</th>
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
              filteredRows.map((row, i) => (
                <tr key={row.order_item_id} className="border-b hover:bg-gray-50">
                  <td className="p-3 text-gray-400">{i + 1}</td>
                  <td className="p-3">{row.customer_name}</td>
                  <td className="p-3 font-medium">{row.product_name}</td>
                  <td className="p-3 text-right">{fmt(row.ordered_qty)}</td>
                  <td className="p-3 text-right text-green-700 font-medium">{fmt(row.supplied_qty)}</td>
                  <td className={`p-3 text-right font-semibold ${row.gap_qty > 0 ? "text-red-600" : "text-green-700"}`}>
                    {fmt(row.gap_qty)}
                  </td>
                  <td className="p-3 text-right">
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      row.gap_percent === 0  ? "bg-green-100 text-green-700"
                      : row.gap_percent < 30 ? "bg-amber-100 text-amber-700"
                      : row.gap_percent < 70 ? "bg-orange-100 text-orange-700"
                      : "bg-red-100 text-red-700"
                    }`}>
                      {row.gap_percent.toFixed(1)}%
                    </span>
                  </td>
                  <td className="p-3 text-right text-gray-600">{fmtFull(row.selling_price)}</td>
                  <td className={`p-3 text-right font-semibold ${row.lost_revenue > 0 ? "text-red-600" : "text-gray-800"}`}>
                    {fmtFull(row.lost_revenue)}
                  </td>
                </tr>
              ))
            )}
          </tbody>

          {filteredRows.length > 0 && (
            <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200">
              <tr>
                <td className="p-3" colSpan={3}>Totals ({filteredRows.length} rows)</td>
                <td className="p-3 text-right">{fmt(filteredSummary.total_ordered_qty)}</td>
                <td className="p-3 text-right text-green-700">{fmt(filteredSummary.total_supplied_qty)}</td>
                <td className="p-3 text-right text-red-600">{fmt(filteredSummary.total_gap_qty)}</td>
                <td className="p-3 text-right">
                  {filteredSummary.total_ordered_qty > 0
                    ? ((filteredSummary.total_gap_qty / filteredSummary.total_ordered_qty) * 100).toFixed(1) + "%"
                    : "—"}
                </td>
                <td className="p-3 text-right">—</td>
                <td className="p-3 text-right text-red-600">{fmtCurr(filteredSummary.total_lost_revenue)}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

    </div>
  );
};

export default SupplyGapReport;