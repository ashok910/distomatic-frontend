import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import {
  Users, IndianRupee, AlertTriangle, ShieldCheck, ShieldAlert,
  Download, Search, Filter, X, ChevronDown, BarChart2,
} from "lucide-react";
import { api } from "../../lib/api";

interface VendorDependencyRiskRow {
  vendor_name: string;
  vendor_code: string;
  products_supplied: number;
  purchase_value: number;
  dependency_percentage: number;
  risk_level: string;
}

interface Summary {
  total_vendors: number;
  high_risk_vendors: number;
  medium_risk_vendors: number;
  low_risk_vendors: number;
  total_purchase_value: number;
}

interface Pagination {
  total_records: number;
  limit: number;
  offset: number;
}

const RED   = "#dc2626";
const AMBER = "#d97706";
const GREEN = "#16a34a";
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
        {label && <p className="font-semibold text-gray-700 mb-1">{label}</p>}
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color }} className="font-medium">
            {entry.name}: {entry.name?.includes("%") || entry.name === "Dependency %"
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

const VendorDependencyRiskReport = () => {
  const [rows, setRows]       = useState<VendorDependencyRiskRow[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch]   = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showCharts, setShowCharts]   = useState(true);

  // Filters
  const [riskFilter, setRiskFilter] = useState("ALL");

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get("/reports/vendor-dependency-risk");
      setRows(res.data.rows || []);
      setSummary(res.data.summary);
    } catch (err) {
      console.error("Vendor Dependency Risk Report Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  // ── Filtered rows ──────────────────────────────────────────
  const filteredRows = rows.filter((row) => {
    const matchSearch = row.vendor_name?.toLowerCase().includes(search.toLowerCase());
    const matchRisk   = riskFilter === "ALL" ? true : row.risk_level === riskFilter;
    return matchSearch && matchRisk;
  });

  const hasActiveFilters = riskFilter !== "ALL";
  const clearFilters = () => setRiskFilter("ALL");

  // ── Chart data ─────────────────────────────────────────────

  // 1. Dependency % per vendor — horizontal bar (top 10)
  const dependencyChartData = [...filteredRows]
    .sort((a, b) => b.dependency_percentage - a.dependency_percentage)
    .slice(0, 10)
    .map((row) => ({
      name      : row.vendor_name?.length > 16 ? row.vendor_name.slice(0, 14) + "…" : row.vendor_name,
      dependency: parseFloat(row.dependency_percentage.toFixed(2)),
      fill      : RISK_COLORS[row.risk_level] || INDIGO,
    }));

  // 2. Risk distribution — pie
  const riskData = [
    { name: "High",   value: summary?.high_risk_vendors   || 0 },
    { name: "Medium", value: summary?.medium_risk_vendors || 0 },
    { name: "Low",    value: summary?.low_risk_vendors    || 0 },
  ].filter((d) => d.value > 0);

  // ── CSV export ─────────────────────────────────────────────
  const exportCSV = () => {
    const headers = ["Vendor Name", "Vendor Code", "Products Supplied", "Purchase Value", "Dependency %", "Risk Level"];
    const csvRows = filteredRows.map((r) => [
      r.vendor_name, r.vendor_code, r.products_supplied,
      r.purchase_value, r.dependency_percentage.toFixed(2), r.risk_level,
    ]);
    const csvContent = [headers.join(","), ...csvRows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "vendor_dependency_risk_report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen">

      {/* ── HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Vendor Dependency Risk Report</h1>
          <p className="text-sm text-gray-500">Analyze vendor dependency and procurement risk</p>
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
              <p className="text-sm text-gray-500">Total Vendors</p>
              <h2 className="text-2xl font-bold">{summary?.total_vendors ?? 0}</h2>
            </div>
            <Users className="text-indigo-600" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">High Risk</p>
              <h2 className="text-2xl font-bold text-red-600">{summary?.high_risk_vendors ?? 0}</h2>
            </div>
            <AlertTriangle className="text-red-500" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Medium Risk</p>
              <h2 className="text-2xl font-bold text-amber-600">{summary?.medium_risk_vendors ?? 0}</h2>
            </div>
            <ShieldAlert className="text-amber-500" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Low Risk</p>
              <h2 className="text-2xl font-bold text-green-600">{summary?.low_risk_vendors ?? 0}</h2>
            </div>
            <ShieldCheck className="text-green-500" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Total Purchase Value</p>
              <h2 className="text-2xl font-bold">₹{(summary?.total_purchase_value ?? 0).toLocaleString()}</h2>
            </div>
            <IndianRupee className="text-blue-600" size={22} />
          </div>
        </div>
      </div>

      {/* ── CHARTS ── */}
      {showCharts && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">

          {/* Chart 1: Dependency % per vendor */}
          {dependencyChartData.length > 0 && (
            <ChartCard title="Vendor Dependency % (Top 10)">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={dependencyChartData}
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
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={95} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="dependency" name="Dependency %" radius={[0, 4, 4, 0]}>
                    {dependencyChartData.map((entry, i) => (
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
                      <Cell
                        key={i}
                        fill={
                          entry.name === "High"   ? RED
                          : entry.name === "Medium" ? AMBER
                          : GREEN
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
              placeholder="Search vendor..."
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
                  <option value="ALL">All Risk Levels</option>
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
        <span className="font-semibold text-gray-700">{rows.length}</span> vendors
      </div>

      {/* ── TABLE ── */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">Vendor</th>
              <th className="p-3 text-left">Code</th>
              <th className="p-3 text-right">Products</th>
              <th className="p-3 text-right">Purchase Value</th>
              <th className="p-3 text-right">Dependency %</th>
              <th className="p-3 text-center">Risk Level</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center p-5 text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    Loading...
                  </div>
                </td>
              </tr>
            ) : filteredRows.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center p-10 text-gray-400">
                  <Users size={32} className="mx-auto mb-2 opacity-30" />
                  No vendor records found
                </td>
              </tr>
            ) : (
              filteredRows.map((row, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium text-gray-800">{row.vendor_name}</td>
                  <td className="p-3 text-xs font-mono text-gray-500">{row.vendor_code || "—"}</td>
                  <td className="p-3 text-right">{row.products_supplied}</td>
                  <td className="p-3 text-right font-semibold text-green-700">
                    ₹{(row.purchase_value || 0).toLocaleString()}
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-20 bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${Math.min(row.dependency_percentage, 100)}%`,
                            background: RISK_COLORS[row.risk_level] || INDIGO,
                          }}
                        />
                      </div>
                      <span className="font-semibold text-gray-700 tabular-nums">
                        {row.dependency_percentage.toFixed(2)}%
                      </span>
                    </div>
                  </td>
                  <td className="p-3 text-center">
                    <RiskBadge level={row.risk_level} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {filteredRows.length > 0 && (
            <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200">
              <tr>
                <td className="p-3" colSpan={3}>
                  Totals ({filteredRows.length} vendors)
                </td>
                <td className="p-3 text-right text-green-700">
                  ₹{filteredRows.reduce((s, r) => s + (r.purchase_value || 0), 0).toLocaleString()}
                </td>
                <td className="p-3 text-right text-gray-600">
                  {(filteredRows.reduce((s, r) => s + r.dependency_percentage, 0) / (filteredRows.length || 1)).toFixed(2)}% avg
                </td>
                <td className="p-3 text-center text-xs text-gray-500">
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

export default VendorDependencyRiskReport;