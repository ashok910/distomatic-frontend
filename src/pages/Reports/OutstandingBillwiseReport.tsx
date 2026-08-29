import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, PieChart, Pie, Legend,
} from "recharts";
import {
  FileText, IndianRupee, AlertTriangle, Download, Search,
  Filter, X, ChevronDown, ChevronLeft, ChevronRight, BarChart2,
} from "lucide-react";
import { api } from "../../lib/api";

interface ReportRow {
  sno: number;
  invoice_date: string;
  invoice_no: string;
  beat: string;
  outlet_name: string;
  outlet_code: string;
  outlet_unique_code: string;
  city_name: string;
  outlet_type: string;
  employee: string;
  total: number;
  paid: number;
  balance: number;
  date_of_payment: string;
  no_of_days: number;
}

interface Summary {
  total_bills: number;
  total_invoice_value: number;
  total_paid: number;
  total_outstanding: number;
  overdue_bills: number;
}

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
        {label && <p className="font-semibold text-gray-700 mb-1">{label}</p>}
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color }} className="font-medium">
            {entry.name}: {entry.name?.includes("₹") || ["Outstanding","Paid","Total","Balance"].some(k => entry.name?.includes(k))
              ? `₹${Number(entry.value).toFixed(2)}`
              : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const OutstandingBillwiseReport = () => {
  const [rows, setRows] = useState<ReportRow[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showCharts, setShowCharts] = useState(true);

  // Filters
  const [beatFilter, setBeatFilter] = useState("ALL");
  const [cityFilter, setCityFilter] = useState("ALL");
  const [employeeFilter, setEmployeeFilter] = useState("ALL");
  const [outletTypeFilter, setOutletTypeFilter] = useState("ALL");
  const [agingFilter, setAgingFilter] = useState("ALL"); // ALL | 0-30 | 31-90 | 90+
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get("/reports/outstanding-billwise-report");
      setRows(res.data.rows || []);
      setSummary(res.data.summary);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  // Reset to page 1 on filter/search change
  useEffect(() => { setCurrentPage(1); }, [search, beatFilter, cityFilter, employeeFilter, outletTypeFilter, agingFilter, fromDate, toDate]);

  // Unique dropdown options
  const uniqueBeats = ["ALL", ...Array.from(new Set(rows.map(r => r.beat).filter(Boolean))).sort()];
  const uniqueCities = ["ALL", ...Array.from(new Set(rows.map(r => r.city_name).filter(Boolean))).sort()];
  const uniqueEmployees = ["ALL", ...Array.from(new Set(rows.map(r => r.employee).filter(Boolean))).sort()];
  const uniqueOutletTypes = ["ALL", ...Array.from(new Set(rows.map(r => r.outlet_type).filter(Boolean))).sort()];

  const filteredRows = rows.filter((row) => {
    const matchSearch =
      row.invoice_no?.toLowerCase().includes(search.toLowerCase()) ||
      row.outlet_name?.toLowerCase().includes(search.toLowerCase());

    const invoiceDate = new Date(row.invoice_date);
    const matchFrom = fromDate ? invoiceDate >= new Date(fromDate) : true;
    const matchTo = toDate ? invoiceDate <= new Date(toDate) : true;

    const matchBeat = beatFilter === "ALL" ? true : row.beat === beatFilter;
    const matchCity = cityFilter === "ALL" ? true : row.city_name === cityFilter;
    const matchEmployee = employeeFilter === "ALL" ? true : row.employee === employeeFilter;
    const matchOutletType = outletTypeFilter === "ALL" ? true : row.outlet_type === outletTypeFilter;

    const matchAging =
      agingFilter === "ALL" ? true
      : agingFilter === "0-30" ? row.no_of_days <= 30
      : agingFilter === "31-90" ? row.no_of_days > 30 && row.no_of_days <= 90
      : row.no_of_days > 90;

    return matchSearch && matchFrom && matchTo && matchBeat && matchCity && matchEmployee && matchOutletType && matchAging;
  });

  // Filtered summary
  const filteredSummary = {
    total_bills: filteredRows.length,
    total_invoice_value: filteredRows.reduce((s, r) => s + r.total, 0),
    total_paid: filteredRows.reduce((s, r) => s + r.paid, 0),
    total_outstanding: filteredRows.reduce((s, r) => s + r.balance, 0),
    overdue_bills: filteredRows.filter(r => r.no_of_days > 30).length,
  };

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const paginatedRows = filteredRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const hasActiveFilters = beatFilter !== "ALL" || cityFilter !== "ALL" || employeeFilter !== "ALL" ||
    outletTypeFilter !== "ALL" || agingFilter !== "ALL" || fromDate || toDate;

  const clearFilters = () => {
    setBeatFilter("ALL"); setCityFilter("ALL"); setEmployeeFilter("ALL");
    setOutletTypeFilter("ALL"); setAgingFilter("ALL"); setFromDate(""); setToDate("");
  };

  // ── Chart data ─────────────────────────────────────────

  // 1. Aging bucket bar chart
  const agingBuckets = [
    { range: "0–30 Days", count: filteredRows.filter(r => r.no_of_days <= 30).length, amount: filteredRows.filter(r => r.no_of_days <= 30).reduce((s, r) => s + r.balance, 0), fill: "#16a34a" },
    { range: "31–90 Days", count: filteredRows.filter(r => r.no_of_days > 30 && r.no_of_days <= 90).length, amount: filteredRows.filter(r => r.no_of_days > 30 && r.no_of_days <= 90).reduce((s, r) => s + r.balance, 0), fill: "#d97706" },
    { range: ">90 Days", count: filteredRows.filter(r => r.no_of_days > 90).length, amount: filteredRows.filter(r => r.no_of_days > 90).reduce((s, r) => s + r.balance, 0), fill: "#dc2626" },
  ];

  // 2. Top 7 outlets by outstanding balance
  const outletMap: Record<string, number> = {};
  filteredRows.forEach(r => {
    outletMap[r.outlet_name] = (outletMap[r.outlet_name] || 0) + r.balance;
  });
  const topOutlets = Object.entries(outletMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7)
    .map(([name, balance]) => ({
      name: name.length > 16 ? name.slice(0, 14) + "…" : name,
      balance,
    }));

  // ───────────────────────────────────────────────────────

  const exportCSV = () => {
    const headers = ["S.No","Invoice Date","Invoice No","Beat","Outlet Name","Outlet Code","Outlet Unique Code","City Name","Outlet Type","Employee","Total","Paid","Balance","Date Of Payment","No Of Days"];
    const csvRows = filteredRows.map((row) => [row.sno,row.invoice_date,row.invoice_no,row.beat,row.outlet_name,row.outlet_code,row.outlet_unique_code,row.city_name,row.outlet_type,row.employee,row.total,row.paid,row.balance,row.date_of_payment,row.no_of_days]);
    const csvContent = [headers.join(","), ...csvRows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Outstanding_Billwise_Report.csv";
    link.click();
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Outstanding Billwise Report</h1>
          <p className="text-gray-500">Invoice level outstanding tracking</p>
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
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Bills</p>
              <h2 className="text-2xl font-bold">{filteredSummary.total_bills}</h2>
            </div>
            <FileText className="text-indigo-600" />
          </div>
        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Invoice</p>
              <h2 className="text-2xl font-bold">₹{filteredSummary.total_invoice_value.toFixed(2)}</h2>
            </div>
            <IndianRupee className="text-green-600" />
          </div>
        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Outstanding</p>
              <h2 className="text-2xl font-bold text-red-600">₹{filteredSummary.total_outstanding.toFixed(2)}</h2>
            </div>
            <AlertTriangle className="text-red-600" />
          </div>
        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Overdue Bills</p>
              <h2 className="text-2xl font-bold">{filteredSummary.overdue_bills}</h2>
            </div>
            <AlertTriangle className="text-orange-500" />
          </div>
        </div>
      </div>

      {/* CHARTS */}
      {showCharts && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Chart 1: Aging Bucket */}
          <div className="bg-white rounded-xl shadow p-4">
            <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">Outstanding by Aging Bucket</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={agingBuckets} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="range" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="amount" name="Outstanding ₹" radius={[4, 4, 0, 0]}>
                  {agingBuckets.map((d, i) => <Cell key={i} fill={d.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex justify-around mt-2 text-xs text-gray-500">
              {agingBuckets.map((b, i) => (
                <span key={i} style={{ color: b.fill }} className="font-semibold">{b.range}: {b.count} bills</span>
              ))}
            </div>
          </div>

          {/* Chart 2: Top Outlets by Outstanding */}
          <div className="bg-white rounded-xl shadow p-4">
            <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">Top Outlets by Outstanding Balance</h3>
            {topOutlets.length > 0 ? (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={topOutlets} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={100} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="balance" name="Balance ₹" fill="#4f46e5" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-48 text-gray-400 text-sm">No data</div>
            )}
          </div>
        </div>
      )}

      {/* SEARCH + FILTER */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
          <div className="relative max-w-md w-full">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search Invoice / Outlet"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg pl-10 py-2 px-3 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Beat</label>
                <select value={beatFilter} onChange={(e) => setBeatFilter(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {uniqueBeats.map(b => <option key={b} value={b}>{b === "ALL" ? "All Beats" : b}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">City</label>
                <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {uniqueCities.map(c => <option key={c} value={c}>{c === "ALL" ? "All Cities" : c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Employee</label>
                <select value={employeeFilter} onChange={(e) => setEmployeeFilter(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {uniqueEmployees.map(e => <option key={e} value={e}>{e === "ALL" ? "All Employees" : e}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Outlet Type</label>
                <select value={outletTypeFilter} onChange={(e) => setOutletTypeFilter(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {uniqueOutletTypes.map(o => <option key={o} value={o}>{o === "ALL" ? "All Types" : o}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Aging Bucket</label>
                <select value={agingFilter} onChange={(e) => setAgingFilter(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  <option value="ALL">All</option>
                  <option value="0-30">0–30 Days</option>
                  <option value="31-90">31–90 Days</option>
                  <option value="90+">Over 90 Days</option>
                </select>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mt-3">
                {fromDate && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">From: {fromDate}<button onClick={() => setFromDate("")}><X size={10} /></button></span>}
                {toDate && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">To: {toDate}<button onClick={() => setToDate("")}><X size={10} /></button></span>}
                {beatFilter !== "ALL" && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Beat: {beatFilter}<button onClick={() => setBeatFilter("ALL")}><X size={10} /></button></span>}
                {cityFilter !== "ALL" && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">City: {cityFilter}<button onClick={() => setCityFilter("ALL")}><X size={10} /></button></span>}
                {employeeFilter !== "ALL" && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Employee: {employeeFilter}<button onClick={() => setEmployeeFilter("ALL")}><X size={10} /></button></span>}
                {outletTypeFilter !== "ALL" && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Type: {outletTypeFilter}<button onClick={() => setOutletTypeFilter("ALL")}><X size={10} /></button></span>}
                {agingFilter !== "ALL" && <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">Aging: {agingFilter} days<button onClick={() => setAgingFilter("ALL")}><X size={10} /></button></span>}
              </div>
            )}
          </div>
        )}
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">S.No</th>
              <th className="p-3 text-left">Invoice Date</th>
              <th className="p-3 text-left">Invoice No</th>
              <th className="p-3 text-left">Beat</th>
              <th className="p-3 text-left">Outlet Name</th>
              <th className="p-3 text-left">Outlet Code</th>
              <th className="p-3 text-left">Unique Code</th>
              <th className="p-3 text-left">City</th>
              <th className="p-3 text-left">Outlet Type</th>
              <th className="p-3 text-left">Employee</th>
              <th className="p-3 text-right">Total</th>
              <th className="p-3 text-right">Paid</th>
              <th className="p-3 text-right">Balance</th>
              <th className="p-3 text-left">Payment Date</th>
              <th className="p-3 text-right">No Of Days</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={15} className="text-center p-6 text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    Loading...
                  </div>
                </td>
              </tr>
            ) : paginatedRows.length === 0 ? (
              <tr>
                <td colSpan={15} className="text-center p-8 text-gray-400">No records found</td>
              </tr>
            ) : (
              paginatedRows.map((row) => (
                <tr key={row.sno} className="border-b hover:bg-gray-50">
                  <td className="p-3">{row.sno}</td>
                  <td className="p-3">{row.invoice_date}</td>
                  <td className="p-3">{row.invoice_no}</td>
                  <td className="p-3">{row.beat}</td>
                  <td className="p-3">{row.outlet_name}</td>
                  <td className="p-3">{row.outlet_code}</td>
                  <td className="p-3">{row.outlet_unique_code}</td>
                  <td className="p-3">{row.city_name}</td>
                  <td className="p-3">{row.outlet_type}</td>
                  <td className="p-3">{row.employee}</td>
                  <td className="p-3 text-right">₹{row.total}</td>
                  <td className="p-3 text-right">₹{row.paid}</td>
                  <td className="p-3 text-right text-red-600 font-semibold">₹{row.balance}</td>
                  <td className="p-3">{row.date_of_payment}</td>
                  <td className="p-3 text-right">
                    <span className={
                      row.no_of_days > 90 ? "text-red-600 font-bold"
                      : row.no_of_days > 30 ? "text-orange-500"
                      : "text-green-600"
                    }>
                      {row.no_of_days}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>

          {/* Footer totals */}
          {filteredRows.length > 0 && (
            <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200 text-sm">
              <tr>
                <td className="p-3" colSpan={10}>Totals ({filteredRows.length} records)</td>
                <td className="p-3 text-right">₹{filteredSummary.total_invoice_value.toFixed(2)}</td>
                <td className="p-3 text-right text-green-700">₹{filteredSummary.total_paid.toFixed(2)}</td>
                <td className="p-3 text-right text-red-700">₹{filteredSummary.total_outstanding.toFixed(2)}</td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* PAGINATION */}
      {filteredRows.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 bg-white rounded-xl shadow px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
              className="border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {PAGE_SIZE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <span className="ml-2 text-gray-500">
              {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredRows.length)} of {filteredRows.length}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="px-2 py-1 rounded border text-sm disabled:opacity-40 hover:bg-indigo-50 transition"
            >«</button>
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-2 py-1 rounded border text-sm disabled:opacity-40 hover:bg-indigo-50 transition flex items-center gap-1"
            ><ChevronLeft size={14} /> Prev</button>

            {/* Page numbers */}
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let page: number;
              if (totalPages <= 5) page = i + 1;
              else if (currentPage <= 3) page = i + 1;
              else if (currentPage >= totalPages - 2) page = totalPages - 4 + i;
              else page = currentPage - 2 + i;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 rounded border text-sm transition ${
                    currentPage === page ? "bg-indigo-600 text-white border-indigo-600" : "hover:bg-indigo-50"
                  }`}
                >{page}</button>
              );
            })}

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-2 py-1 rounded border text-sm disabled:opacity-40 hover:bg-indigo-50 transition flex items-center gap-1"
            >Next <ChevronRight size={14} /></button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="px-2 py-1 rounded border text-sm disabled:opacity-40 hover:bg-indigo-50 transition"
            >»</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OutstandingBillwiseReport;