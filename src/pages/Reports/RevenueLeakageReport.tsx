import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import {
  TrendingDown, IndianRupee, AlertCircle, RotateCcw, Tag,
  Download, Search, BarChart2, Users,
} from "lucide-react";
import { api } from "../../lib/api";

interface LeakageRow {
  leakage_type: string;
  amount: number;
  impact_percentage: number;
}

interface TopCustomerLeakage {
  customer_name: string;
  outstanding_amount: number;
}

interface Summary {
  total_revenue: number;
  outstanding_leakage: number;
  discount_leakage: number;
  return_leakage: number;
  net_leakage: number;
}

interface Pagination {
  total_records: number;
  limit: number;
  offset: number;
}

const RED    = "#dc2626";
const AMBER  = "#d97706";
const INDIGO = "#4f46e5";
const BLUE   = "#2563eb";
const TEAL   = "#0d9488";

const PIE_COLORS = [RED, AMBER, TEAL, INDIGO, BLUE];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
        {label && <p className="font-semibold text-gray-700 mb-1">{label}</p>}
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

const RevenueLeakageReport = () => {
  const [rows, setRows]                 = useState<LeakageRow[]>([]);
  const [topCustomers, setTopCustomers] = useState<TopCustomerLeakage[]>([]);
  const [summary, setSummary]           = useState<Summary | null>(null);
  const [pagination, setPagination]     = useState<Pagination | null>(null);
  const [loading, setLoading]           = useState(false);
  const [showCharts, setShowCharts]     = useState(true);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get("/reports/revenue-leakage");
      setRows(res.data.rows || []);
      setSummary(res.data.summary);
      setTopCustomers(res.data.top_customers || []);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error("Revenue Leakage Report Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  // ── Chart data ─────────────────────────────────────────────

  // 1. Leakage breakdown — pie
  const leakageChartData = [
    { name: "Outstanding", value: summary?.outstanding_leakage || 0 },
    { name: "Discount",    value: summary?.discount_leakage    || 0 },
    { name: "Returns",     value: summary?.return_leakage      || 0 },
  ].filter((d) => d.value > 0);

  // 2. Top customers by outstanding — horizontal bar
  const customerChartData = topCustomers
    .slice(0, 8)
    .map((c) => ({
      name : c.customer_name?.length > 16 ? c.customer_name.slice(0, 14) + "…" : c.customer_name,
      value: c.outstanding_amount,
    }));

  // ── CSV export ─────────────────────────────────────────────
  const exportCSV = () => {
    const headers = ["Leakage Type", "Amount", "Impact %"];
    const csvRows = rows.map((r) => [
      r.leakage_type,
      r.amount,
      r.impact_percentage.toFixed(2),
    ]);
    const csvContent = [headers.join(","), ...csvRows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "revenue_leakage_report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const netLeakagePct = summary && summary.total_revenue > 0
    ? ((summary.net_leakage / summary.total_revenue) * 100).toFixed(1)
    : "0.0";

  return (
    <div className="p-4 bg-gray-100 min-h-screen">

      {/* ── HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Revenue Leakage Report</h1>
          <p className="text-sm text-gray-500">
            Analyze revenue losses due to discounts, returns and outstanding payments
          </p>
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
              <p className="text-sm text-gray-500">Total Revenue</p>
              <h2 className="text-xl font-bold text-gray-800">
                ₹{(summary?.total_revenue ?? 0).toLocaleString()}
              </h2>
            </div>
            <IndianRupee className="text-indigo-600 shrink-0" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Outstanding</p>
              <h2 className="text-xl font-bold text-red-600">
                ₹{(summary?.outstanding_leakage ?? 0).toLocaleString()}
              </h2>
            </div>
            <AlertCircle className="text-red-500 shrink-0" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Discount Leakage</p>
              <h2 className="text-xl font-bold text-amber-600">
                ₹{(summary?.discount_leakage ?? 0).toLocaleString()}
              </h2>
            </div>
            <Tag className="text-amber-500 shrink-0" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Return Leakage</p>
              <h2 className="text-xl font-bold text-teal-600">
                ₹{(summary?.return_leakage ?? 0).toLocaleString()}
              </h2>
            </div>
            <RotateCcw className="text-teal-500 shrink-0" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-red-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Net Leakage</p>
              <h2 className="text-xl font-bold text-red-700">
                ₹{(summary?.net_leakage ?? 0).toLocaleString()}
              </h2>
              <p className="text-xs text-red-400 mt-0.5">{netLeakagePct}% of revenue</p>
            </div>
            <TrendingDown className="text-red-600 shrink-0" size={22} />
          </div>
        </div>
      </div>

      {/* ── CHARTS ── */}
      {showCharts && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">

          {/* Chart 1: Leakage breakdown pie */}
          {leakageChartData.length > 0 && (
            <ChartCard title="Leakage Breakdown">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={leakageChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label={({ name, percent }) =>
                      `${name}: ${(percent * 100).toFixed(1)}%`
                    }
                    labelLine={true}
                  >
                    {leakageChartData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`₹${value.toLocaleString()}`, ""]}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {/* Chart 2: Top customers by outstanding — horizontal bar */}
          {customerChartData.length > 0 && (
            <ChartCard title="Top Customers by Outstanding Amount">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={customerChartData}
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
                  <Bar dataKey="value" name="Outstanding ₹" fill={RED} radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

        </div>
      )}

      {/* ── TWO TABLES SIDE BY SIDE ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Leakage breakdown table */}
        <div className="bg-white rounded-xl shadow overflow-auto">
          <div className="p-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              Leakage Breakdown
            </h2>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="p-3 text-left">Leakage Type</th>
                <th className="p-3 text-right">Amount</th>
                <th className="p-3 text-right">Impact %</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={3} className="text-center p-5 text-gray-400">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                      Loading...
                    </div>
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center p-8 text-gray-400">
                    <TrendingDown size={28} className="mx-auto mb-2 opacity-30" />
                    No leakage data found
                  </td>
                </tr>
              ) : (
                rows.map((row, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium text-gray-800">{row.leakage_type}</td>
                    <td className="p-3 text-right font-semibold text-red-600">
                      ₹{(row.amount || 0).toLocaleString()}
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-16 bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-2 rounded-full bg-red-500"
                            style={{ width: `${Math.min(row.impact_percentage, 100)}%` }}
                          />
                        </div>
                        <span className="tabular-nums font-semibold text-gray-700">
                          {row.impact_percentage.toFixed(2)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {rows.length > 0 && (
              <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200">
                <tr>
                  <td className="p-3">Total</td>
                  <td className="p-3 text-right text-red-700">
                    ₹{rows.reduce((s, r) => s + (r.amount || 0), 0).toLocaleString()}
                  </td>
                  <td className="p-3 text-right text-gray-600">{netLeakagePct}%</td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* Top customers table */}
        <div className="bg-white rounded-xl shadow overflow-auto">
          <div className="p-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-2">
              <Users size={14} /> Top Customers by Outstanding
            </h2>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-red-600 text-white">
              <tr>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-right">Outstanding</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={2} className="text-center p-5 text-gray-400">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                      Loading...
                    </div>
                  </td>
                </tr>
              ) : topCustomers.length === 0 ? (
                <tr>
                  <td colSpan={2} className="text-center p-8 text-gray-400">
                    <Users size={28} className="mx-auto mb-2 opacity-30" />
                    No customer data found
                  </td>
                </tr>
              ) : (
                topCustomers.map((customer, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium text-gray-800">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 text-xs font-bold flex items-center justify-center shrink-0">
                          {index + 1}
                        </span>
                        {customer.customer_name}
                      </div>
                    </td>
                    <td className="p-3 text-right font-semibold text-red-600">
                      ₹{(customer.outstanding_amount || 0).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {topCustomers.length > 0 && (
              <tfoot className="bg-red-50 font-semibold text-gray-700 border-t-2 border-red-200">
                <tr>
                  <td className="p-3">Total ({topCustomers.length} customers)</td>
                  <td className="p-3 text-right text-red-700">
                    ₹{topCustomers.reduce((s, c) => s + (c.outstanding_amount || 0), 0).toLocaleString()}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

      </div>

    </div>
  );
};

export default RevenueLeakageReport;