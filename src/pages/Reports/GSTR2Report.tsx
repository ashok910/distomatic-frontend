import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import {
  FileText, IndianRupee, Receipt, Download, Search,
  ShoppingCart, Filter, X, ChevronDown, BarChart2,
} from "lucide-react";
import { api } from "../../lib/api";

interface GSTR2Row {
  purchase_no: string;
  purchase_date: string;
  supplier_name: string;
  supplier_gstin: string;
  product_name: string;
  hsn_code: string;
  quantity: number;
  gst_percent: number;
  taxable_amount: number;
  cgst: number;
  sgst: number;
  igst: number;
  total_gst: number;
  invoice_value: number;
}

interface Summary {
  total_records: number;
  total_taxable_amount: number;
  total_cgst: number;
  total_sgst: number;
  total_igst: number;
  total_gst: number;
  total_purchase_value: number;
}

const INDIGO = "#4f46e5";
const GREEN = "#16a34a";
const RED = "#dc2626";
const BLUE = "#2563eb";
const AMBER = "#d97706";
const TEAL = "#0d9488";

const PIE_COLORS = [INDIGO, GREEN, RED, BLUE, AMBER, TEAL, "#9333ea", "#db2777"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
        {label && <p className="font-semibold text-gray-700 mb-1">{label}</p>}
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color }} className="font-medium">
            {entry.name}: {entry.name?.includes("₹") || ["Taxable", "GST", "Final", "Purchase"].some(k => entry.name?.includes(k))
              ? `₹${Number(entry.value).toFixed(2)}`
              : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const GSTR2Report = () => {
  const [rows, setRows] = useState<GSTR2Row[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showCharts, setShowCharts] = useState(true);

  // Filter states
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [gstPercent, setGstPercent] = useState("ALL");
  const [hsnCode, setHsnCode] = useState("ALL");
  const [minTaxable, setMinTaxable] = useState("");
  const [maxTaxable, setMaxTaxable] = useState("");

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get("/reports/gstr2");
      setRows(res.data.rows || []);
      setSummary(res.data.summary);
    } catch (err) {
      console.error("GSTR2 Report Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  const uniqueGstPercents = ["ALL", ...Array.from(new Set(rows.map((r) => String(r.gst_percent)).filter(Boolean))).sort()];
  const uniqueHSN = ["ALL", ...Array.from(new Set(rows.map((r) => r.hsn_code).filter(Boolean))).sort()];

  const filteredRows = rows.filter((r) => {
    const matchSearch = r.supplier_name?.toLowerCase().includes(search.toLowerCase());
    const purchaseDate = new Date(r.purchase_date);
    const matchFrom = fromDate ? purchaseDate >= new Date(fromDate) : true;
    const matchTo = toDate ? purchaseDate <= new Date(toDate) : true;
    const matchGst = gstPercent === "ALL" ? true : String(r.gst_percent) === gstPercent;
    const matchHSN = hsnCode === "ALL" ? true : r.hsn_code === hsnCode;
    const matchMin = minTaxable ? r.taxable_amount >= parseFloat(minTaxable) : true;
    const matchMax = maxTaxable ? r.taxable_amount <= parseFloat(maxTaxable) : true;
    return matchSearch && matchFrom && matchTo && matchGst && matchHSN && matchMin && matchMax;
  });

  const filteredSummary = {
    total_records: filteredRows.length,
    total_taxable: filteredRows.reduce((s, r) => s + r.taxable_amount, 0),
    total_cgst: filteredRows.reduce((s, r) => s + r.cgst, 0),
    total_sgst: filteredRows.reduce((s, r) => s + r.sgst, 0),
    total_igst: filteredRows.reduce((s, r) => s + r.igst, 0),
    total_gst: filteredRows.reduce((s, r) => s + r.total_gst, 0),
    total_purchase_value: filteredRows.reduce((s, r) => s + r.invoice_value, 0),
  };

  // ── Chart data ──────────────────────────────────────────────

  // 1. GST breakdown by type (CGST / SGST / IGST) — bar
  const gstBreakdownData = [
    { name: "CGST", value: filteredSummary.total_cgst },
    { name: "SGST", value: filteredSummary.total_sgst },
    { name: "IGST", value: filteredSummary.total_igst },
  ];

  // 2. Taxable vs GST vs Purchase Value — grouped bar
  const taxableVsGstData = [
    { name: "Taxable", value: filteredSummary.total_taxable },
    { name: "Total GST", value: filteredSummary.total_gst },
    { name: "Purchase Value", value: filteredSummary.total_purchase_value },
  ];

  // 3. GST % slab distribution — bar
  const gstSlabMap: Record<string, { records: number; gst: number; taxable: number }> = {};
  filteredRows.forEach((r) => {
    const key = `${r.gst_percent}%`;
    if (!gstSlabMap[key]) gstSlabMap[key] = { records: 0, gst: 0, taxable: 0 };
    gstSlabMap[key].records += 1;
    gstSlabMap[key].gst += r.total_gst;
    gstSlabMap[key].taxable += r.taxable_amount;
  });
  const gstSlabData = Object.entries(gstSlabMap)
    .map(([slab, d]) => ({ slab, ...d }))
    .sort((a, b) => parseFloat(a.slab) - parseFloat(b.slab));

  // 4. Top 7 suppliers by taxable amount — horizontal bar
  const supplierMap: Record<string, number> = {};
  filteredRows.forEach((r) => {
    supplierMap[r.supplier_name] = (supplierMap[r.supplier_name] || 0) + r.taxable_amount;
  });
  const topSuppliers = Object.entries(supplierMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7)
    .map(([name, taxable]) => ({ name: name.length > 16 ? name.slice(0, 14) + "…" : name, taxable }));

  // 5. Top 7 products by purchase value — horizontal bar
  const productMap: Record<string, number> = {};
  filteredRows.forEach((r) => {
    productMap[r.product_name] = (productMap[r.product_name] || 0) + r.invoice_value;
  });
  const topProducts = Object.entries(productMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7)
    .map(([name, value]) => ({ name: name.length > 16 ? name.slice(0, 14) + "…" : name, value }));

  // 6. Monthly trend — line chart
  const monthMap: Record<string, { taxable: number; gst: number; records: number }> = {};
  filteredRows.forEach((r) => {
    const d = new Date(r.purchase_date);
    if (isNaN(d.getTime())) return;
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    if (!monthMap[key]) monthMap[key] = { taxable: 0, gst: 0, records: 0 };
    monthMap[key].taxable += r.taxable_amount;
    monthMap[key].gst += r.total_gst;
    monthMap[key].records += 1;
  });
  const monthlyTrend = Object.entries(monthMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, d]) => ({ month, ...d }));

  // ────────────────────────────────────────────────────────────

  const hasActiveFilters =
    fromDate || toDate || gstPercent !== "ALL" || hsnCode !== "ALL" || minTaxable || maxTaxable;

  const clearFilters = () => {
    setFromDate(""); setToDate(""); setGstPercent("ALL");
    setHsnCode("ALL"); setMinTaxable(""); setMaxTaxable("");
  };

  const exportCSV = () => {
    const headers = ["Purchase No", "Purchase Date", "Supplier", "Supplier GSTIN", "Product", "HSN", "Qty", "GST %", "Taxable", "CGST", "SGST", "IGST", "Total GST", "Invoice Value"];
    const csvRows = filteredRows.map((r) => [
      r.purchase_no, r.purchase_date, r.supplier_name, r.supplier_gstin,
      r.product_name, r.hsn_code, r.quantity, r.gst_percent,
      r.taxable_amount, r.cgst, r.sgst, r.igst, r.total_gst, r.invoice_value,
    ]);
    const csvContent = [headers.join(","), ...csvRows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "gstr2_report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const ChartCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">GSTR-2 Report</h1>
          <p className="text-sm text-gray-500">Purchase GST analytics dashboard</p>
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
              <p className="text-sm text-gray-500">Total Records</p>
              <h2 className="text-2xl font-bold">{filteredSummary.total_records}</h2>
            </div>
            <FileText className="text-indigo-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Total GST</p>
              <h2 className="text-2xl font-bold">₹{filteredSummary.total_gst.toFixed(2)}</h2>
            </div>
            <Receipt className="text-red-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Purchase Value</p>
              <h2 className="text-2xl font-bold">₹{filteredSummary.total_purchase_value.toFixed(2)}</h2>
            </div>
            <IndianRupee className="text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Taxable</p>
              <h2 className="text-2xl font-bold">₹{filteredSummary.total_taxable.toFixed(2)}</h2>
            </div>
            <ShoppingCart className="text-blue-600" />
          </div>
        </div>
      </div>

      {/* CHARTS SECTION */}
      {showCharts && (
        <div className="mb-5 space-y-4">
          {/* Row 1: Monthly trend (full width) */}
          {monthlyTrend.length > 0 && (
            <ChartCard title="Monthly Trend — Taxable Amount vs GST">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={monthlyTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line type="monotone" dataKey="taxable" name="Taxable ₹" stroke={INDIGO} strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="gst" name="GST ₹" stroke={RED} strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {/* Row 2: 3 charts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* GST Component Breakdown */}
            <ChartCard title="GST Component Breakdown">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={gstBreakdownData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" name="Amount ₹" radius={[4, 4, 0, 0]}>
                    {gstBreakdownData.map((_, i) => (
                      <Cell key={i} fill={[INDIGO, GREEN, RED][i]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* GST slab distribution */}
            {gstSlabData.length > 0 && (
              <ChartCard title="GST Slab Distribution">
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={gstSlabData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="slab" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="records" name="Records" fill={INDIGO} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* Taxable vs GST vs Purchase Value */}
            <ChartCard title="Taxable vs GST vs Purchase Value">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={taxableVsGstData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" name="Amount ₹" radius={[4, 4, 0, 0]}>
                    {taxableVsGstData.map((_, i) => (
                      <Cell key={i} fill={[INDIGO, RED, GREEN][i]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          {/* Row 3: Top suppliers + Top products */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Top suppliers */}
            {topSuppliers.length > 0 && (
              <ChartCard title="Top Suppliers by Taxable Amount">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={topSuppliers} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={90} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="taxable" name="Taxable ₹" fill={TEAL} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* Top products */}
            {topProducts.length > 0 && (
              <ChartCard title="Top Products by Purchase Value">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={topProducts} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={90} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" name="Purchase Value ₹" fill={AMBER} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}
          </div>
        </div>
      )}

      {/* SEARCH + FILTER TOGGLE */}
      <div className="bg-white rounded-xl shadow p-4 mb-5">
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search supplier..."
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
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">From Date</label>
                <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">To Date</label>
                <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">GST %</label>
                <select value={gstPercent} onChange={(e) => setGstPercent(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {uniqueGstPercents.map((g) => <option key={g} value={g}>{g === "ALL" ? "All GST Rates" : `${g}%`}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">HSN Code</label>
                <select value={hsnCode} onChange={(e) => setHsnCode(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {uniqueHSN.map((h) => <option key={h} value={h}>{h === "ALL" ? "All HSN Codes" : h}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Min Taxable (₹)</label>
                <input type="number" placeholder="0" value={minTaxable} onChange={(e) => setMinTaxable(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Max Taxable (₹)</label>
                <input type="number" placeholder="Any" value={maxTaxable} onChange={(e) => setMaxTaxable(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mt-3">
                {fromDate && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">From: {fromDate}<button onClick={() => setFromDate("")}><X size={10} /></button></span>}
                {toDate && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">To: {toDate}<button onClick={() => setToDate("")}><X size={10} /></button></span>}
                {gstPercent !== "ALL" && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">GST: {gstPercent}%<button onClick={() => setGstPercent("ALL")}><X size={10} /></button></span>}
                {hsnCode !== "ALL" && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">HSN: {hsnCode}<button onClick={() => setHsnCode("ALL")}><X size={10} /></button></span>}
                {minTaxable && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Min: ₹{minTaxable}<button onClick={() => setMinTaxable("")}><X size={10} /></button></span>}
                {maxTaxable && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Max: ₹{maxTaxable}<button onClick={() => setMaxTaxable("")}><X size={10} /></button></span>}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Result count */}
      <div className="mb-2 text-sm text-gray-500 px-1">
        Showing <span className="font-semibold text-gray-700">{filteredRows.length}</span> of{" "}
        <span className="font-semibold text-gray-700">{rows.length}</span> records
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">Purchase No</th>
              <th className="p-3 text-left">Supplier</th>
              <th className="p-3 text-left">GSTIN</th>
              <th className="p-3 text-left">Product</th>
              <th className="p-3 text-left">HSN</th>
              <th className="p-3 text-right">Qty</th>
              <th className="p-3 text-right">GST %</th>
              <th className="p-3 text-right">Taxable</th>
              <th className="p-3 text-right">GST</th>
              <th className="p-3 text-right">Purchase Value</th>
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
                  No purchase records found
                </td>
              </tr>
            ) : (
              filteredRows.map((row, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    <div className="font-medium">{row.purchase_no}</div>
                    <div className="text-xs text-gray-500">{row.purchase_date}</div>
                  </td>
                  <td className="p-3">{row.supplier_name}</td>
                  <td className="p-3 text-xs font-mono text-gray-600">{row.supplier_gstin || "-"}</td>
                  <td className="p-3">{row.product_name}</td>
                  <td className="p-3">{row.hsn_code}</td>
                  <td className="p-3 text-right">{row.quantity}</td>
                  <td className="p-3 text-right">{row.gst_percent}%</td>
                  <td className="p-3 text-right">₹{row.taxable_amount.toFixed(2)}</td>
                  <td className="p-3 text-right text-red-600 font-semibold">₹{row.total_gst.toFixed(2)}</td>
                  <td className="p-3 text-right text-green-700 font-semibold">₹{row.invoice_value.toFixed(2)}</td>
                </tr>
              ))
            )}
          </tbody>
          {filteredRows.length > 0 && (
            <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200">
              <tr>
                <td className="p-3" colSpan={7}>Totals ({filteredRows.length} records)</td>
                <td className="p-3 text-right">₹{filteredSummary.total_taxable.toFixed(2)}</td>
                <td className="p-3 text-right text-red-700">₹{filteredSummary.total_gst.toFixed(2)}</td>
                <td className="p-3 text-right text-green-700">₹{filteredSummary.total_purchase_value.toFixed(2)}</td>
              </tr>
              <tr className="text-xs text-gray-500">
                <td className="px-3 pb-2" colSpan={7}>
                  CGST: ₹{filteredSummary.total_cgst.toFixed(2)} &nbsp;|&nbsp;
                  SGST: ₹{filteredSummary.total_sgst.toFixed(2)} &nbsp;|&nbsp;
                  IGST: ₹{filteredSummary.total_igst.toFixed(2)}
                </td>
                <td colSpan={3} />
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
};

export default GSTR2Report;