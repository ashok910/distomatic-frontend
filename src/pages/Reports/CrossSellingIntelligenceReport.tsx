import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import {
  Layers, TrendingUp, Zap, Minus, Award,
  Download, Search, Filter, X, ChevronDown, BarChart2,
} from "lucide-react";
import { api } from "../../lib/api";

interface CrossSellRow {
  product_a: string;
  product_b: string;
  times_bought_together: number;
  co_purchase_percentage: number;
  strength: string;
}

interface Summary {
  total_pairs: number;
  strong_opportunities: number;
  medium_opportunities: number;
  weak_opportunities: number;
  best_product_pair: string;
}

const GREEN  = "#16a34a";
const AMBER  = "#d97706";
const RED    = "#dc2626";
const INDIGO = "#4f46e5";

const STRENGTH_COLORS: Record<string, string> = {
  Strong : GREEN,
  Medium : AMBER,
  Weak   : RED,
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm max-w-xs">
        {label && <p className="font-semibold text-gray-700 mb-1 break-words">{label}</p>}
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color }} className="font-medium">
            {entry.name}:{" "}
            {entry.name?.includes("%") || entry.name === "Co-Purchase %"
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

const StrengthBadge = ({ strength }: { strength: string }) => {
  const cls =
    strength === "Strong" ? "bg-green-100 text-green-700"
    : strength === "Medium" ? "bg-yellow-100 text-yellow-700"
    : "bg-red-100 text-red-700";
  return (
    <span className={`px-2 py-1 rounded text-xs font-semibold ${cls}`}>
      {strength}
    </span>
  );
};

const CrossSellIntelligenceReport = () => {
  const [rows, setRows]       = useState<CrossSellRow[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch]   = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showCharts, setShowCharts]   = useState(true);

  const [strengthFilter, setStrengthFilter] = useState("ALL");

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get(
  "/reports/cross-sell-intelligence?limit=500&offset=0"
);
      setRows(res.data.rows || []);
      setSummary(res.data.summary);
    } catch (err) {
      console.error("Cross Sell Intelligence Report Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  // ── Filtered rows ──────────────────────────────────────────
  const filteredRows = rows.filter((row) => {
    const searchText = search.toLowerCase();
    const matchSearch =
      row.product_a?.toLowerCase().includes(searchText) ||
      row.product_b?.toLowerCase().includes(searchText);
    const matchStrength = strengthFilter === "ALL" ? true : row.strength === strengthFilter;
    return matchSearch && matchStrength;
  });

  const hasActiveFilters = strengthFilter !== "ALL";
  const clearFilters = () => setStrengthFilter("ALL");

  // ── Chart data ─────────────────────────────────────────────

  // 1. Top 10 pairs by co-purchase % — horizontal bar
  const pairChartData = [...filteredRows]
    .sort((a, b) => b.co_purchase_percentage - a.co_purchase_percentage)
    .slice(0, 10)
    .map((row) => ({
      name : `${row.product_a?.length > 10 ? row.product_a.slice(0, 9) + "…" : row.product_a} + ${row.product_b?.length > 10 ? row.product_b.slice(0, 9) + "…" : row.product_b}`,
      value: parseFloat(row.co_purchase_percentage.toFixed(2)),
      fill : STRENGTH_COLORS[row.strength] || INDIGO,
    }));

  // 2. Strength distribution — pie
  const strengthData = [
    { name: "Strong", value: summary?.strong_opportunities || 0 },
    { name: "Medium", value: summary?.medium_opportunities || 0 },
    { name: "Weak",   value: summary?.weak_opportunities   || 0 },
  ].filter((d) => d.value > 0);

  // ── CSV export ─────────────────────────────────────────────
  const exportCSV = () => {
    const headers = ["Product A", "Product B", "Bought Together", "Co-Purchase %", "Strength"];
    const csvRows = filteredRows.map((r) => [
      r.product_a, r.product_b,
      r.times_bought_together,
      r.co_purchase_percentage.toFixed(2),
      r.strength,
    ]);
    const csvContent = [headers.join(","), ...csvRows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "cross_sell_intelligence_report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen">

      {/* ── HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Cross Sell Intelligence Report</h1>
          <p className="text-sm text-gray-500">Discover products frequently purchased together</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowCharts(!showCharts)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition ${
              showCharts
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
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

      {/* ── KPI CARDS ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-5">
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Total Pairs</p>
              <h2 className="text-2xl font-bold">{summary?.total_pairs ?? 0}</h2>
            </div>
            <Layers className="text-indigo-600" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Strong</p>
              <h2 className="text-2xl font-bold text-green-600">{summary?.strong_opportunities ?? 0}</h2>
            </div>
            <Zap className="text-green-500" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Medium</p>
              <h2 className="text-2xl font-bold text-amber-600">{summary?.medium_opportunities ?? 0}</h2>
            </div>
            <TrendingUp className="text-amber-500" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Weak</p>
              <h2 className="text-2xl font-bold text-red-600">{summary?.weak_opportunities ?? 0}</h2>
            </div>
            <Minus className="text-red-400" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Best Pair</p>
              <h2 className="text-sm font-bold text-indigo-700 leading-tight mt-1 line-clamp-2">
                {summary?.best_product_pair ?? "—"}
              </h2>
            </div>
            <Award className="text-indigo-400 shrink-0" size={22} />
          </div>
        </div>
      </div>

      {/* ── CHARTS ── */}
      {showCharts && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">

          {/* Chart 1: Top pairs by co-purchase % */}
          {pairChartData.length > 0 && (
            <ChartCard title="Top Product Pairs by Co-Purchase %">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={pairChartData}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 11 }}
                    tickFormatter={(v) => `${v}%`}
                    domain={[0, 100]}
                  />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 9 }} width={120} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" name="Co-Purchase %" radius={[0, 4, 4, 0]}>
                    {pairChartData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-2 justify-center text-xs text-gray-500">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-green-600 inline-block" /> Strong</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-amber-600 inline-block" /> Medium</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-red-600 inline-block" /> Weak</span>
              </div>
            </ChartCard>
          )}

          {/* Chart 2: Strength distribution pie */}
          {strengthData.length > 0 && (
            <ChartCard title="Opportunity Strength Distribution">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={strengthData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={95}
                    label={({ name, value, percent }) =>
                      `${name}: ${value} (${(percent * 100).toFixed(0)}%)`
                    }
                    labelLine={true}
                  >
                    {strengthData.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={
                          entry.name === "Strong" ? GREEN
                          : entry.name === "Medium" ? AMBER
                          : RED
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

        </div>
      )}

      {/* ── SEARCH + FILTER ── */}
      <div className="bg-white rounded-xl shadow p-4 mb-5">
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search product A or B..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 px-3 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition"
              >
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Strength</label>
                <select
                  value={strengthFilter}
                  onChange={(e) => setStrengthFilter(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="ALL">All</option>
                  <option value="Strong">Strong</option>
                  <option value="Medium">Medium</option>
                  <option value="Weak">Weak</option>
                </select>
              </div>
            </div>
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mt-3">
                {strengthFilter !== "ALL" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Strength: {strengthFilter}
                    <button onClick={() => setStrengthFilter("ALL")}><X size={10} /></button>
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── RESULT COUNT ── */}
      <div className="mb-2 text-sm text-gray-500 px-1">
        Showing <span className="font-semibold text-gray-700">{filteredRows.length}</span> of{" "}
        <span className="font-semibold text-gray-700">{rows.length}</span> pairs
      </div>

      {/* ── TABLE ── */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">Product A</th>
              <th className="p-3 text-left">Product B</th>
              <th className="p-3 text-right">Bought Together</th>
              <th className="p-3 text-right">Co-Purchase %</th>
              <th className="p-3 text-center">Strength</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center p-5 text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    Loading...
                  </div>
                </td>
              </tr>
            ) : filteredRows.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center p-10 text-gray-400">
                  <Layers size={32} className="mx-auto mb-2 opacity-30" />
                  No product pairs found
                </td>
              </tr>
            ) : (
              filteredRows.map((row, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium text-gray-800">{row.product_a}</td>
                  <td className="p-3 font-medium text-gray-800">{row.product_b}</td>
                  <td className="p-3 text-right font-semibold text-gray-700">
                    {row.times_bought_together}
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-20 bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${Math.min(row.co_purchase_percentage, 100)}%`,
                            background: STRENGTH_COLORS[row.strength] || INDIGO,
                          }}
                        />
                      </div>
                      <span className="font-semibold text-indigo-700 tabular-nums">
                        {row.co_purchase_percentage.toFixed(2)}%
                      </span>
                    </div>
                  </td>
                  <td className="p-3 text-center">
                    <StrengthBadge strength={row.strength} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {filteredRows.length > 0 && (
            <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200">
              <tr>
                <td className="p-3" colSpan={2}>
                  Totals ({filteredRows.length} pairs)
                </td>
                <td className="p-3 text-right text-gray-700">
                  {filteredRows.reduce((s, r) => s + r.times_bought_together, 0).toLocaleString()}
                </td>
                <td className="p-3 text-right text-indigo-700">
                  {(filteredRows.reduce((s, r) => s + r.co_purchase_percentage, 0) / (filteredRows.length || 1)).toFixed(2)}% avg
                </td>
                <td className="p-3 text-center text-xs text-gray-500">
                  <span className="text-green-600 font-semibold">{filteredRows.filter(r => r.strength === "Strong").length} S</span>
                  {" · "}
                  <span className="text-amber-600 font-semibold">{filteredRows.filter(r => r.strength === "Medium").length} M</span>
                  {" · "}
                  <span className="text-red-600 font-semibold">{filteredRows.filter(r => r.strength === "Weak").length} W</span>
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

    </div>
  );
};

export default CrossSellIntelligenceReport;