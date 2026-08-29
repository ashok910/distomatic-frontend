import React, { useEffect, useState, useMemo } from "react";
import {
  Search,
  Download,
  Store,
  IndianRupee,
  TrendingUp,
  AlertTriangle,
  Filter,
  X,
} from "lucide-react";
import { api } from "../../lib/api";

interface OutletRow {
  customer_id: number;
  outlet_name: string;
  owner_name: string;
  phone: string;
  city: string;
  beat: string;
  customer_type: string;
  total_sales: number;
  total_collection: number;
  outstanding: number;
  return_amount: number;
  invoice_count: number;
  avg_invoice_value: number;
  last_invoice_date: string;
  performance_grade: string;
}

interface Summary {
  total_outlets: number;
  active_outlets: number;
  total_sales: number;
  total_collection: number;
  total_outstanding: number;
  total_returns: number;
}

/* ── quick date range presets ── */
const getPresetRange = (preset: string): { from: string; to: string } => {
  const today = new Date();
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  const startOf = (d: Date) => { d.setDate(1); return d; };

  switch (preset) {
    case "today":
      return { from: fmt(today), to: fmt(today) };
    case "yesterday": {
      const d = new Date(today); d.setDate(d.getDate() - 1);
      return { from: fmt(d), to: fmt(d) };
    }
    case "this_week": {
      const d = new Date(today); d.setDate(d.getDate() - d.getDay());
      return { from: fmt(d), to: fmt(today) };
    }
    case "last_7":  {
      const d = new Date(today); d.setDate(d.getDate() - 6);
      return { from: fmt(d), to: fmt(today) };
    }
    case "this_month":
      return { from: fmt(startOf(new Date(today))), to: fmt(today) };
    case "last_30": {
      const d = new Date(today); d.setDate(d.getDate() - 29);
      return { from: fmt(d), to: fmt(today) };
    }
    case "last_month": {
      const first = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const last  = new Date(today.getFullYear(), today.getMonth(), 0);
      return { from: fmt(first), to: fmt(last) };
    }
    case "this_year": {
      const first = new Date(today.getFullYear(), 0, 1);
      return { from: fmt(first), to: fmt(today) };
    }
    default:
      return { from: "", to: "" };
  }
};

export default function OutletPerformanceReport() {
  const [rows, setRows]       = useState<OutletRow[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);

  /* ── filter state ── */
  const [search,        setSearch]        = useState("");
  const [dateFrom,      setDateFrom]      = useState("");
  const [dateTo,        setDateTo]        = useState("");
  const [preset,        setPreset]        = useState("");
  const [beatFilter,    setBeatFilter]    = useState("");
  const [cityFilter,    setCityFilter]    = useState("");
  const [typeFilter,    setTypeFilter]    = useState("");
  const [gradeFilter,   setGradeFilter]   = useState("");
  const [minSales,      setMinSales]      = useState("");
  const [maxSales,      setMaxSales]      = useState("");
  const [minOutstanding,setMinOutstanding]= useState("");
  const [maxOutstanding,setMaxOutstanding]= useState("");
  const [sortField,     setSortField]     = useState<keyof OutletRow>("total_sales");
  const [sortDir,       setSortDir]       = useState<"asc" | "desc">("desc");
  const [page,          setPage]          = useState(1);
  const PAGE_SIZE = 15;

  /* ── load ── */
  const fetchReport = async () => {
    try {
      setLoading(true);
      const params: Record<string, string> = {};
      if (dateFrom) params.date_from = dateFrom;
      if (dateTo)   params.date_to   = dateTo;
      const res = await api.get("/reports/outlet-performance", { params });
      setRows(res.data.rows || []);
      setSummary(res.data.summary);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  /* apply preset → update date inputs + re-fetch */
  const applyPreset = (p: string) => {
    setPreset(p);
    if (p === "custom" || p === "") { return; }
    const { from, to } = getPresetRange(p);
    setDateFrom(from);
    setDateTo(to);
  };

  /* re-fetch when date changes */
  useEffect(() => {
    fetchReport();
    setPage(1);
  }, [dateFrom, dateTo]);

  /* ── unique filter options from data ── */
  const beats  = useMemo(() => [...new Set(rows.map(r => r.beat).filter(Boolean))].sort(),  [rows]);
  const cities = useMemo(() => [...new Set(rows.map(r => r.city).filter(Boolean))].sort(),  [rows]);
  const types  = useMemo(() => [...new Set(rows.map(r => r.customer_type).filter(Boolean))].sort(), [rows]);

  /* ── client-side filtering + sorting ── */
  const processed = useMemo(() => {
    let data = [...rows];

    if (search)        data = data.filter(r => r.outlet_name?.toLowerCase().includes(search.toLowerCase()) || r.owner_name?.toLowerCase().includes(search.toLowerCase()) || r.phone?.includes(search));
    if (beatFilter)    data = data.filter(r => r.beat === beatFilter);
    if (cityFilter)    data = data.filter(r => r.city === cityFilter);
    if (typeFilter)    data = data.filter(r => r.customer_type === typeFilter);
    if (gradeFilter)   data = data.filter(r => r.performance_grade === gradeFilter);
    if (minSales)      data = data.filter(r => r.total_sales >= Number(minSales));
    if (maxSales)      data = data.filter(r => r.total_sales <= Number(maxSales));
    if (minOutstanding) data = data.filter(r => r.outstanding >= Number(minOutstanding));
    if (maxOutstanding) data = data.filter(r => r.outstanding <= Number(maxOutstanding));

    data.sort((a, b) => {
      const av = a[sortField] as any;
      const bv = b[sortField] as any;
      if (av === null || av === undefined) return 1;
      if (bv === null || bv === undefined) return -1;
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv), undefined, { numeric: true })
        : String(bv).localeCompare(String(av), undefined, { numeric: true });
    });

    return data;
  }, [rows, search, beatFilter, cityFilter, typeFilter, gradeFilter, minSales, maxSales, minOutstanding, maxOutstanding, sortField, sortDir]);

  /* ── filtered summary ── */
  const filteredSummary = useMemo(() => ({
    total_outlets:     processed.length,
    total_sales:       processed.reduce((s, r) => s + r.total_sales, 0),
    total_collection:  processed.reduce((s, r) => s + r.total_collection, 0),
    total_outstanding: processed.reduce((s, r) => s + r.outstanding, 0),
    total_returns:     processed.reduce((s, r) => s + r.return_amount, 0),
  }), [processed]);

  const totalPages = Math.max(1, Math.ceil(processed.length / PAGE_SIZE));
  const paginated  = processed.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  /* ── sort toggle ── */
  const toggleSort = (field: keyof OutletRow) => {
    if (sortField === field) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("desc"); }
  };
  const sortIcon = (field: keyof OutletRow) =>
    sortField === field ? (sortDir === "asc" ? " ↑" : " ↓") : " ↕";

  /* ── clear all filters ── */
  const hasFilters = search || beatFilter || cityFilter || typeFilter || gradeFilter || minSales || maxSales || minOutstanding || maxOutstanding;
  const clearFilters = () => {
    setSearch(""); setBeatFilter(""); setCityFilter(""); setTypeFilter("");
    setGradeFilter(""); setMinSales(""); setMaxSales(""); setMinOutstanding(""); setMaxOutstanding("");
    setPage(1);
  };

  /* ── CSV export ── */
  const exportCSV = () => {
    const headers = ["Outlet","Owner","Phone","City","Beat","Type","Sales","Collection","Outstanding","Returns","Invoices","Avg Invoice","Last Invoice","Grade"];
    const csvRows = processed.map(r => [
      r.outlet_name, r.owner_name, r.phone, r.city, r.beat, r.customer_type,
      r.total_sales, r.total_collection, r.outstanding, r.return_amount,
      r.invoice_count, r.avg_invoice_value, r.last_invoice_date, r.performance_grade,
    ]);
    const content = [headers, ...csvRows].map(row => row.map(v => `"${v ?? ""}"`).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8;" }));
    link.download = `outlet_performance_${dateFrom || "all"}_${dateTo || "all"}.csv`;
    link.click();
  };

  /* ── fmt ── */
  const fmt = (n: number) => "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="p-4 bg-gray-100 min-h-screen space-y-4">

      {/* ── HEADER ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Outlet Performance Report</h1>
          <p className="text-gray-500 text-sm">Retailer analytics dashboard</p>
        </div>
        <button onClick={exportCSV} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm">
          <Download size={16} /> Export CSV
        </button>
      </div>

      {/* ── KPI CARDS (filtered) ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Outlets Shown",  value: filteredSummary.total_outlets,     icon: <Store size={20} className="text-indigo-600" />,  fmt: false },
          { label: "Total Sales",    value: filteredSummary.total_sales,        icon: <TrendingUp size={20} className="text-green-600" />, fmt: true },
          { label: "Outstanding",    value: filteredSummary.total_outstanding,  icon: <AlertTriangle size={20} className="text-red-600" />, fmt: true },
          { label: "Collections",    value: filteredSummary.total_collection,   icon: <IndianRupee size={20} className="text-blue-600" />, fmt: true },
        ].map(c => (
          <div key={c.label} className="bg-white rounded-xl shadow p-4 flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-xs mb-1">{c.label}</p>
              <h2 className="text-xl font-bold text-gray-800">{c.fmt ? fmt(c.value as number) : c.value}</h2>
            </div>
            {c.icon}
          </div>
        ))}
      </div>

      {/* ── FILTER PANEL ── */}
      <div className="bg-white rounded-xl shadow p-4 space-y-4">

        {/* Row 1: date preset + custom dates */}
        <div className="flex flex-wrap gap-3 items-end">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Quick Range</label>
            <select
              value={preset}
              onChange={e => applyPreset(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              <option value="">Select period</option>
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="this_week">This Week</option>
              <option value="last_7">Last 7 Days</option>
              <option value="this_month">This Month</option>
              <option value="last_30">Last 30 Days</option>
              <option value="last_month">Last Month</option>
              <option value="this_year">This Year</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">From Date</label>
            <input
              type="date"
              value={dateFrom}
              onChange={e => { setDateFrom(e.target.value); setPreset("custom"); }}
              className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">To Date</label>
            <input
              type="date"
              value={dateTo}
              onChange={e => { setDateTo(e.target.value); setPreset("custom"); }}
              className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          {(dateFrom || dateTo) && (
            <button
              onClick={() => { setDateFrom(""); setDateTo(""); setPreset(""); }}
              className="text-xs text-red-400 hover:text-red-600 flex items-center gap-1 pb-2"
            >
              <X size={12} /> Clear dates
            </button>
          )}
        </div>

        {/* Row 2: text + dropdowns */}
        <div className="flex flex-wrap gap-3 items-end">

          {/* Search */}
          <div className="relative min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Outlet, owner, phone…"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          {/* Beat */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Beat</label>
            <select value={beatFilter} onChange={e => { setBeatFilter(e.target.value); setPage(1); }} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30">
              <option value="">All Beats</option>
              {beats.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          {/* City */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">City</label>
            <select value={cityFilter} onChange={e => { setCityFilter(e.target.value); setPage(1); }} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30">
              <option value="">All Cities</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Customer Type */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Customer Type</label>
            <select value={typeFilter} onChange={e => { setTypeFilter(e.target.value); setPage(1); }} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30">
              <option value="">All Types</option>
              {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {/* Grade */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Grade</label>
            <select value={gradeFilter} onChange={e => { setGradeFilter(e.target.value); setPage(1); }} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30">
              <option value="">All Grades</option>
              {["A+","A","B","C"].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>

        {/* Row 3: range filters */}
        <div className="flex flex-wrap gap-3 items-end">

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Min Sales (₹)</label>
            <input type="number" placeholder="0" value={minSales} onChange={e => { setMinSales(e.target.value); setPage(1); }} className="border rounded-lg px-3 py-2 text-sm w-32 focus:outline-none focus:ring-2 focus:ring-indigo-500/30" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Max Sales (₹)</label>
            <input type="number" placeholder="No limit" value={maxSales} onChange={e => { setMaxSales(e.target.value); setPage(1); }} className="border rounded-lg px-3 py-2 text-sm w-32 focus:outline-none focus:ring-2 focus:ring-indigo-500/30" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Min Outstanding (₹)</label>
            <input type="number" placeholder="0" value={minOutstanding} onChange={e => { setMinOutstanding(e.target.value); setPage(1); }} className="border rounded-lg px-3 py-2 text-sm w-36 focus:outline-none focus:ring-2 focus:ring-indigo-500/30" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Max Outstanding (₹)</label>
            <input type="number" placeholder="No limit" value={maxOutstanding} onChange={e => { setMaxOutstanding(e.target.value); setPage(1); }} className="border rounded-lg px-3 py-2 text-sm w-36 focus:outline-none focus:ring-2 focus:ring-indigo-500/30" />
          </div>

          {hasFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 pb-2">
              <X size={12} /> Clear all filters
            </button>
          )}
        </div>

        {/* Active filter chips */}
        {hasFilters && (
          <div className="flex flex-wrap gap-2 pt-1">
            {[
              { label: search,         clear: () => setSearch(""),            prefix: "Search: " },
              { label: beatFilter,     clear: () => setBeatFilter(""),        prefix: "Beat: " },
              { label: cityFilter,     clear: () => setCityFilter(""),        prefix: "City: " },
              { label: typeFilter,     clear: () => setTypeFilter(""),        prefix: "Type: " },
              { label: gradeFilter,    clear: () => setGradeFilter(""),       prefix: "Grade: " },
              { label: minSales,       clear: () => setMinSales(""),          prefix: "Min Sales: ₹" },
              { label: maxSales,       clear: () => setMaxSales(""),          prefix: "Max Sales: ₹" },
              { label: minOutstanding, clear: () => setMinOutstanding(""),    prefix: "Min Outstanding: ₹" },
              { label: maxOutstanding, clear: () => setMaxOutstanding(""),    prefix: "Max Outstanding: ₹" },
            ]
              .filter(c => c.label)
              .map(c => (
                <span key={c.prefix} className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded-full border border-indigo-200">
                  {c.prefix}{c.label}
                  <button onClick={() => { c.clear(); setPage(1); }}>
                    <X size={11} className="hover:text-red-500" />
                  </button>
                </span>
              ))}
          </div>
        )}
      </div>

      {/* ── TABLE ── */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              {[
                { label: "Outlet",      field: "outlet_name",      align: "left"   },
                { label: "Beat",        field: "beat",             align: "left"   },
                { label: "City",        field: "city",             align: "left"   },
                { label: "Type",        field: "customer_type",    align: "left"   },
                { label: "Sales",       field: "total_sales",      align: "right"  },
                { label: "Collection",  field: "total_collection", align: "right"  },
                { label: "Outstanding", field: "outstanding",      align: "right"  },
                { label: "Returns",     field: "return_amount",    align: "right"  },
                { label: "Invoices",    field: "invoice_count",    align: "center" },
                { label: "Avg Invoice", field: "avg_invoice_value",align: "right"  },
                { label: "Last Invoice",field: "last_invoice_date",align: "center" },
                { label: "Grade",       field: "performance_grade",align: "center" },
              ].map(col => (
                <th
                  key={col.field}
                  onClick={() => toggleSort(col.field as keyof OutletRow)}
                  className={`p-3 text-${col.align} cursor-pointer select-none whitespace-nowrap hover:bg-indigo-700 transition-colors`}
                >
                  {col.label}{sortIcon(col.field as keyof OutletRow)}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr><td colSpan={12} className="text-center p-8 text-gray-400">Loading…</td></tr>
            ) : paginated.length === 0 ? (
              <tr><td colSpan={12} className="text-center p-8 text-gray-400">No data found</td></tr>
            ) : (
              paginated.map((row, idx) => (
                <tr key={idx} className={`border-b hover:bg-indigo-50/40 transition-colors ${idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>

                  <td className="p-3">
                    <div className="font-medium text-gray-800">{row.outlet_name}</div>
                    <div className="text-xs text-gray-400">{row.owner_name}</div>
                    <div className="text-xs text-gray-400">{row.phone}</div>
                  </td>

                  <td className="p-3 text-gray-600">{row.beat}</td>
                  <td className="p-3 text-gray-600">{row.city}</td>
                  <td className="p-3 text-gray-600">{row.customer_type}</td>

                  <td className="p-3 text-right font-mono text-gray-700">{fmt(row.total_sales)}</td>
                  <td className="p-3 text-right font-mono text-gray-700">{fmt(row.total_collection)}</td>

                  <td className="p-3 text-right font-mono">
                    <span className={row.outstanding > 0 ? "text-red-600 font-semibold" : "text-gray-700"}>
                      {fmt(row.outstanding)}
                    </span>
                  </td>

                  <td className="p-3 text-right font-mono text-gray-700">{fmt(row.return_amount)}</td>
                  <td className="p-3 text-center text-gray-700">{row.invoice_count}</td>
                  <td className="p-3 text-right font-mono text-gray-700">{fmt(row.avg_invoice_value)}</td>

                  <td className="p-3 text-center text-xs text-gray-500">
                    {row.last_invoice_date
                      ? new Date(row.last_invoice_date).toLocaleDateString("en-IN")
                      : "—"}
                  </td>

                  <td className="p-3 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      row.performance_grade === "A+"  ? "bg-green-100 text-green-700" :
                      row.performance_grade === "A"   ? "bg-blue-100 text-blue-700"  :
                      row.performance_grade === "B"   ? "bg-yellow-100 text-yellow-700" :
                                                        "bg-red-100 text-red-700"
                    }`}>
                      {row.performance_grade}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* ── PAGINATION ── */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            Showing{" "}
            <span className="font-medium text-gray-600">
              {processed.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, processed.length)}
            </span>{" "}
            of <span className="font-medium text-gray-600">{processed.length}</span> outlets
            {processed.length !== rows.length && (
              <span className="text-gray-400"> (filtered from {rows.length})</span>
            )}
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1 text-xs border rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .reduce<(number | "…")[]>((acc, p, i, arr) => {
                if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("…");
                acc.push(p);
                return acc;
              }, [])
              .map((p, i) =>
                p === "…" ? (
                  <span key={`e${i}`} className="w-7 h-7 flex items-center justify-center text-xs text-gray-400">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p as number)}
                    className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                      page === p ? "bg-indigo-600 text-white" : "border border-gray-200 text-gray-500 hover:bg-gray-50"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}

            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1 text-xs border rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}