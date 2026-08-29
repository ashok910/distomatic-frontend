import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import {
  FileText, IndianRupee, AlertTriangle, TrendingDown, ShoppingCart,
  Download, Search, Filter, X, ChevronDown, BarChart2,
} from "lucide-react";
import { api } from "../../lib/api";

interface StandardRateRow {
  invoice_no: string;
  invoice_date: string;
  customer_name: string;
  product_name: string;
  product_code: string;
  category: string;
  standard_rate: number;
  actual_rate: number;
  rate_difference: number;
  variance_percentage: number;
  risk_level: string;
  quantity: number;
  leakage_amount: number;
}

interface Summary {
  total_transactions: number;
  total_standard_value: number;
  total_actual_value: number;
  total_leakage: number;
  high_risk_transactions: number;
}

interface Pagination {
  total_records: number;
  limit: number;
  offset: number;
}

const RED    = "#dc2626";
const AMBER  = "#d97706";
const GREEN  = "#16a34a";
const INDIGO = "#4f46e5";

const RISK_COLORS: Record<string, string> = {
  HIGH   : RED,
  MEDIUM : AMBER,
  LOW    : GREEN,
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
        {label && <p className="font-semibold text-gray-700 mb-1 break-words max-w-[200px]">{label}</p>}
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color }} className="font-medium">
            {entry.name}:{" "}
            {entry.name?.includes("%")
              ? `${Number(entry.value).toFixed(2)}%`
              : `₹${Number(entry.value).toLocaleString()}`}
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

const RiskBadge = ({ level }: { level: string }) => {
  const cls =
    level === "HIGH"   ? "bg-red-100 text-red-700"
    : level === "MEDIUM" ? "bg-yellow-100 text-yellow-700"
    : "bg-green-100 text-green-700";
  return (
    <span className={`px-2 py-1 rounded text-xs font-semibold ${cls}`}>
      {level}
    </span>
  );
};

const StandardRateVsActualRateReport = () => {
  const [rows, setRows]           = useState<StandardRateRow[]>([]);
  const [summary, setSummary]     = useState<Summary | null>(null);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading]     = useState(false);
  const [search, setSearch]       = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showCharts, setShowCharts]   = useState(true);

  const [riskFilter, setRiskFilter] = useState("ALL");

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get("/reports/standard-rate-vs-actual-rate");
      setRows(res.data.rows || []);
      setSummary(res.data.summary);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error("Standard Rate vs Actual Rate Report Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  // ── Filtered rows ──────────────────────────────────────────
  const filteredRows = rows.filter((row) => {
    const searchText = search.toLowerCase();
    const matchSearch =
      row.product_name?.toLowerCase().includes(searchText) ||
      row.customer_name?.toLowerCase().includes(searchText) ||
      row.product_code?.toLowerCase().includes(searchText);
    const matchRisk = riskFilter === "ALL" ? true : row.risk_level === riskFilter;
    return matchSearch && matchRisk;
  });

  const hasActiveFilters = riskFilter !== "ALL";
  const clearFilters = () => setRiskFilter("ALL");

  // ── Chart data ─────────────────────────────────────────────

  // 1. Top 10 products by leakage — horizontal bar
  const leakageChartData = [...filteredRows]
    .sort((a, b) => b.leakage_amount - a.leakage_amount)
    .slice(0, 10)
    .map((row) => ({
      name    : row.product_name?.length > 16 ? row.product_name.slice(0, 14) + "…" : row.product_name,
      leakage : row.leakage_amount,
      fill    : RISK_COLORS[row.risk_level] || INDIGO,
    }));

  // 2. Risk distribution — pie (from full rows, not filtered, for overview)
  const riskData = [
    { name: "HIGH",   value: rows.filter((r) => r.risk_level === "HIGH").length },
    { name: "MEDIUM", value: rows.filter((r) => r.risk_level === "MEDIUM").length },
    { name: "LOW",    value: rows.filter((r) => r.risk_level === "LOW").length },
  ].filter((d) => d.value > 0);

  // ── Filtered summary ───────────────────────────────────────
  const filteredLeakage  = filteredRows.reduce((s, r) => s + (r.leakage_amount || 0), 0);
  const filteredStdVal   = filteredRows.reduce((s, r) => s + (r.standard_rate * r.quantity || 0), 0);
  const filteredActVal   = filteredRows.reduce((s, r) => s + (r.actual_rate * r.quantity || 0), 0);
  const avgVariance      = filteredRows.length > 0
    ? filteredRows.reduce((s, r) => s + (r.variance_percentage || 0), 0) / filteredRows.length
    : 0;

  // ── CSV export ─────────────────────────────────────────────
  const exportCSV = () => {
    const headers = [
      "Invoice No", "Invoice Date", "Customer", "Product", "Product Code",
      "Category", "Std Rate", "Actual Rate", "Rate Diff", "Variance %",
      "Qty", "Leakage Amount", "Risk Level",
    ];
    const csvRows = filteredRows.map((r) => [
      r.invoice_no, r.invoice_date, r.customer_name, r.product_name, r.product_code,
      r.category, r.standard_rate, r.actual_rate, r.rate_difference,
      r.variance_percentage.toFixed(2), r.quantity, r.leakage_amount, r.risk_level,
    ]);
    const csvContent = [headers.join(","), ...csvRows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "standard_vs_actual_rate_report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen">

      {/* ── HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Standard Rate vs Actual Rate Report</h1>
          <p className="text-sm text-gray-500">Compare selling price against actual invoiced price</p>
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
              <p className="text-sm text-gray-500">Total Transactions</p>
              <h2 className="text-2xl font-bold">{summary?.total_transactions ?? 0}</h2>
            </div>
            <FileText className="text-indigo-600 shrink-0" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Standard Value</p>
              <h2 className="text-xl font-bold text-gray-800">
                ₹{(summary?.total_standard_value ?? 0).toLocaleString()}
              </h2>
            </div>
            <IndianRupee className="text-blue-600 shrink-0" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Actual Value</p>
              <h2 className="text-xl font-bold text-gray-800">
                ₹{(summary?.total_actual_value ?? 0).toLocaleString()}
              </h2>
            </div>
            <ShoppingCart className="text-green-600 shrink-0" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-red-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Revenue Leakage</p>
              <h2 className="text-xl font-bold text-red-600">
                ₹{(summary?.total_leakage ?? 0).toLocaleString()}
              </h2>
            </div>
            <TrendingDown className="text-red-500 shrink-0" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">High Risk Transactions</p>
              <h2 className="text-2xl font-bold text-red-600">
                {summary?.high_risk_transactions ?? 0}
              </h2>
            </div>
            <AlertTriangle className="text-red-400 shrink-0" size={22} />
          </div>
        </div>
      </div>

      {/* ── CHARTS ── */}
      {showCharts && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">

          {/* Chart 1: Top products by leakage */}
          {leakageChartData.length > 0 && (
            <ChartCard title="Top Products by Leakage Amount">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={leakageChartData}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 11 }}
                    tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                  />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={100} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="leakage" name="Leakage ₹" radius={[0, 4, 4, 0]}>
                    {leakageChartData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-2 justify-center text-xs text-gray-500">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-red-600 inline-block" /> High</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-amber-600 inline-block" /> Medium</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-green-600 inline-block" /> Low</span>
              </div>
            </ChartCard>
          )}

          {/* Chart 2: Risk distribution pie */}
          {riskData.length > 0 && (
            <ChartCard title="Risk Level Distribution">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={riskData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label={({ name, value, percent }) =>
                      `${name}: ${value} (${(percent * 100).toFixed(0)}%)`
                    }
                    labelLine={true}
                  >
                    {riskData.map((entry, i) => (
                      <Cell key={i} fill={RISK_COLORS[entry.name] || INDIGO} />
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
          <div className="relative w-full md:w-96">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search product, customer or code..."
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
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Risk Level</label>
                <select
                  value={riskFilter}
                  onChange={(e) => setRiskFilter(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="ALL">All</option>
                  <option value="HIGH">High</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="LOW">Low</option>
                </select>
              </div>
            </div>
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mt-3">
                {riskFilter !== "ALL" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Risk: {riskFilter}
                    <button onClick={() => setRiskFilter("ALL")}><X size={10} /></button>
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
        <span className="font-semibold text-gray-700">{rows.length}</span> transactions
      </div>

      {/* ── TABLE ── */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left whitespace-nowrap">Invoice</th>
              <th className="p-3 text-left whitespace-nowrap">Date</th>
              <th className="p-3 text-left whitespace-nowrap">Customer</th>
              <th className="p-3 text-left whitespace-nowrap">Product</th>
              <th className="p-3 text-right whitespace-nowrap">Qty</th>
              <th className="p-3 text-right whitespace-nowrap">Std Rate</th>
              <th className="p-3 text-right whitespace-nowrap">Actual Rate</th>
              <th className="p-3 text-right whitespace-nowrap">Variance %</th>
              <th className="p-3 text-right whitespace-nowrap">Leakage</th>
              <th className="p-3 text-center whitespace-nowrap">Risk</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={10} className="text-center p-5 text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    Loading...
                  </div>
                </td>
              </tr>
            ) : filteredRows.length === 0 ? (
              <tr>
                <td colSpan={10} className="text-center p-10 text-gray-400">
                  <FileText size={32} className="mx-auto mb-2 opacity-30" />
                  No transactions found
                </td>
              </tr>
            ) : (
              filteredRows.map((row, index) => {
                const isNegative = row.rate_difference < 0 || row.leakage_amount > 0;
                return (
                  <tr key={index} className={`border-b hover:bg-gray-50 ${row.risk_level === "HIGH" ? "bg-red-50/30" : ""}`}>
                    <td className="p-3 font-medium text-indigo-700 whitespace-nowrap">
                      {row.invoice_no}
                    </td>
                    <td className="p-3 text-gray-500 whitespace-nowrap text-xs">
                      {row.invoice_date}
                    </td>
                    <td className="p-3 text-gray-800 max-w-[150px] truncate" title={row.customer_name}>
                      {row.customer_name}
                    </td>
                    <td className="p-3 max-w-[160px]">
                      <div className="font-medium text-gray-800 truncate" title={row.product_name}>
                        {row.product_name}
                      </div>
                      {row.product_code && (
                        <div className="text-xs text-gray-400 font-mono">{row.product_code}</div>
                      )}
                    </td>
                    <td className="p-3 text-right text-gray-600">{row.quantity}</td>
                    <td className="p-3 text-right font-mono text-gray-700">
                      ₹{(row.standard_rate || 0).toLocaleString()}
                    </td>
                    <td className={`p-3 text-right font-mono font-semibold ${isNegative ? "text-red-600" : "text-green-700"}`}>
                      ₹{(row.actual_rate || 0).toLocaleString()}
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-14 bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-2 rounded-full"
                            style={{
                              width: `${Math.min(Math.abs(row.variance_percentage), 100)}%`,
                              background: RISK_COLORS[row.risk_level] || INDIGO,
                            }}
                          />
                        </div>
                        <span className={`font-semibold tabular-nums ${isNegative ? "text-red-600" : "text-green-700"}`}>
                          {row.variance_percentage.toFixed(2)}%
                        </span>
                      </div>
                    </td>
                    <td className="p-3 text-right font-semibold text-red-600 tabular-nums">
                      {row.leakage_amount > 0 ? `₹${row.leakage_amount.toLocaleString()}` : "—"}
                    </td>
                    <td className="p-3 text-center">
                      <RiskBadge level={row.risk_level} />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
          {filteredRows.length > 0 && (
            <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200">
              <tr>
                <td className="p-3" colSpan={4}>
                  Totals ({filteredRows.length} transactions)
                </td>
                <td className="p-3 text-right text-gray-600">
                  {filteredRows.reduce((s, r) => s + (r.quantity || 0), 0).toLocaleString()}
                </td>
                <td className="p-3 text-right text-gray-700">
                  ₹{filteredStdVal.toLocaleString()}
                </td>
                <td className="p-3 text-right text-gray-700">
                  ₹{filteredActVal.toLocaleString()}
                </td>
                <td className="p-3 text-right text-gray-600">
                  {avgVariance.toFixed(2)}% avg
                </td>
                <td className="p-3 text-right text-red-700">
                  ₹{filteredLeakage.toLocaleString()}
                </td>
                <td className="p-3 text-center text-xs">
                  <span className="text-red-600 font-semibold">{filteredRows.filter(r => r.risk_level === "HIGH").length} H</span>
                  {" · "}
                  <span className="text-amber-600 font-semibold">{filteredRows.filter(r => r.risk_level === "MEDIUM").length} M</span>
                  {" · "}
                  <span className="text-green-600 font-semibold">{filteredRows.filter(r => r.risk_level === "LOW").length} L</span>
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

    </div>
  );
};

export default StandardRateVsActualRateReport;