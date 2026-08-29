import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { TrendingUp, Download, FileSpreadsheet, IndianRupee } from "lucide-react";
import { api } from "../../lib/api";

interface MonthSummary {
  period: { year: number; month: number };
  sales: { invoice_count: number; taxable_value: number; grand_total: number; output_tax: number };
  purchases: { invoice_count: number; taxable_value: number; grand_total: number; input_tax_credit: number };
  net_gst_payable_estimate: number;
}

interface RegisterRow {
  [key: string]: any;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function SalesPurchasesReport() {
  const [trend, setTrend] = useState<MonthSummary[]>([]);
  const [tab, setTab] = useState<"sales" | "purchases">("sales");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [rows, setRows] = useState<RegisterRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const loadTrend = async () => {
    try {
      const res = await api.get("/api/reports/sales-purchases-trend", { params: { months: 6 } });
      setTrend(res.data || []);
    } catch (err) {
      console.error("Trend load error:", err);
    }
  };

  const loadDetail = async () => {
    try {
      setLoading(true);
      setError("");
      const endpoint = tab === "sales" ? "/api/reports/sales-register-detail" : "/api/reports/purchase-register-detail";
      const res = await api.get(endpoint, { params: { start: start || undefined, end: end || undefined } });
      setRows(res.data || []);
    } catch (err) {
      console.error("Detail load error:", err);
      setError("Could not load the detail table for this range.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadTrend(); }, []);
  useEffect(() => { loadDetail(); }, [tab]);

  const download = async () => {
    try {
      setDownloading(true);
      const endpoint = tab === "sales" ? "/api/reports/sales-register" : "/api/reports/purchase-register";
      const res = await api.get(endpoint, {
        params: { start: start || undefined, end: end || undefined },
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      const label = tab === "sales" ? "Sales_Register" : "Purchase_Register";
      link.download = `${label}_${start || "all"}_${end || "all"}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download error:", err);
      setError("Could not download the CSV for this range.");
    } finally {
      setDownloading(false);
    }
  };

  const chartData = trend.map((t) => ({
    name: `${MONTHS[t.period.month - 1].slice(0, 3)} ${t.period.year}`,
    Sales: t.sales.grand_total,
    Purchases: t.purchases.grand_total,
    "Output Tax": t.sales.output_tax,
    "Input Tax Credit": t.purchases.input_tax_credit,
  }));

  const latest = trend[trend.length - 1];
  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Sales &amp; Purchases Report</h1>
          <p className="text-sm text-gray-500">Trends, detail register, and CSV export in one place</p>
        </div>
      </div>

      {/* KPI CARDS -- current month */}
      {latest && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
          <div className="bg-white rounded-xl shadow p-4">
            <div className="flex justify-between">
              <div>
                <p className="text-sm text-gray-500">This Month's Sales</p>
                <h2 className="text-2xl font-bold">₹{latest.sales.grand_total.toFixed(2)}</h2>
                <p className="text-xs text-gray-400 mt-0.5">{latest.sales.invoice_count} invoices</p>
              </div>
              <TrendingUp className="text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-4">
            <div className="flex justify-between">
              <div>
                <p className="text-sm text-gray-500">This Month's Purchases</p>
                <h2 className="text-2xl font-bold">₹{latest.purchases.grand_total.toFixed(2)}</h2>
                <p className="text-xs text-gray-400 mt-0.5">{latest.purchases.invoice_count} invoices</p>
              </div>
              <TrendingUp className="text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-4">
            <div className="flex justify-between">
              <div>
                <p className="text-sm text-gray-500">Output Tax</p>
                <h2 className="text-2xl font-bold">₹{latest.sales.output_tax.toFixed(2)}</h2>
              </div>
              <IndianRupee className="text-indigo-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-4">
            <div className="flex justify-between">
              <div>
                <p className="text-sm text-gray-500">Input Tax Credit</p>
                <h2 className="text-2xl font-bold">₹{latest.purchases.input_tax_credit.toFixed(2)}</h2>
              </div>
              <IndianRupee className="text-teal-600" />
            </div>
          </div>
        </div>
      )}

      {/* TREND CHARTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Sales vs Purchases (Last 6 Months)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Sales" stroke="#4f46e5" strokeWidth={2} />
              <Line type="monotone" dataKey="Purchases" stroke="#0ea5e9" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Output Tax vs Input Tax Credit</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Output Tax" fill="#4f46e5" />
              <Bar dataKey="Input Tax Credit" fill="#14b8a6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* DETAIL REGISTER */}
      <div className="bg-white rounded-xl shadow p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setTab("sales")}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === "sales" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600"}`}
            >
              Sales Register
            </button>
            <button
              onClick={() => setTab("purchases")}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === "purchases" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600"}`}
            >
              Purchase Register
            </button>
          </div>
          <div className="flex flex-wrap items-end gap-2">
            <div>
              <label className="text-xs text-gray-500 block mb-1">Start</label>
              <input type="date" className="border rounded-lg px-3 py-2 text-sm" value={start} onChange={(e) => setStart(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">End</label>
              <input type="date" className="border rounded-lg px-3 py-2 text-sm" value={end} onChange={(e) => setEnd(e.target.value)} />
            </div>
            <button onClick={loadDetail} className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm">
              Apply
            </button>
            <button onClick={download} disabled={downloading} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50">
              <Download size={16} /> {downloading ? "Preparing…" : "Download CSV"}
            </button>
          </div>
        </div>

        {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                {columns.map((c) => <th key={c} className="py-2 pr-4 whitespace-nowrap">{c.replace(/_/g, " ")}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 200).map((row, i) => (
                <tr key={i} className="border-b last:border-0">
                  {columns.map((c) => <td key={c} className="py-2 pr-4 whitespace-nowrap">{String(row[c] ?? "")}</td>)}
                </tr>
              ))}
              {rows.length === 0 && !loading && (
                <tr><td colSpan={Math.max(columns.length, 1)} className="py-4 text-center text-gray-400">No records for this range.</td></tr>
              )}
            </tbody>
          </table>
          {rows.length > 200 && (
            <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
              <FileSpreadsheet size={12} /> Showing the first 200 of {rows.length} rows — download the CSV for the complete list.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
