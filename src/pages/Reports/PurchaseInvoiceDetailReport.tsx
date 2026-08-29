"use client"

import React, { useEffect, useState, useMemo } from "react"
import { api } from "../../lib/api"
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, CartesianGrid,
  AreaChart, Area,
} from "recharts"
import {
  FileText, IndianRupee, Package, BarChart2,
  Download, Search, Filter, X, ChevronDown,
  ChevronLeft, ChevronRight, AlertCircle,
} from "lucide-react"

// ─── helpers ────────────────────────────────────────────────────────────────
const fmt = (n: number) =>
  "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })

const rupeeK = (v: number) =>
  "₹" + (v >= 10_00_000 ? (v / 10_00_000).toFixed(1) + "L" : (v / 1000).toFixed(0) + "K")

const VIBRANT = [
  "#f43f5e", "#f97316", "#eab308", "#22c55e",
  "#06b6d4", "#8b5cf6", "#ec4899", "#14b8a6",
]

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100]

// ─── custom tooltip ──────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
      {label && <p className="font-semibold text-gray-700 mb-1">{label}</p>}
      {payload.map((entry: any, i: number) => (
        <p key={i} style={{ color: entry.color }} className="font-medium">
          {entry.name}:{" "}
          {["Purchase Value", "GST Amount", "Total w/ Tax", "Taxable Value"].some(k => entry.name?.includes(k))
            ? fmt(Number(entry.value))
            : entry.value}
        </p>
      ))}
    </div>
  )
}

// ─── component ───────────────────────────────────────────────────────────────
const PurchaseInvoiceDetailReport = () => {
  // data
  const [vendors, setVendors] = useState<any[]>([])
  const [tableData, setTableData] = useState<any[]>([])
  const [summary, setSummary] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // ui state
  const [showCharts, setShowCharts] = useState(true)
  const [showFilters, setShowFilters] = useState(false)
  const [search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(25)

  // API-level filters (sent on Generate)
  const [vendorId, setVendorId] = useState("")
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")

  // client-side filters
  const [gstPercent, setGstPercent] = useState("")
  const [productSearch, setProductSearch] = useState("")
  const [paymentMethodFilter, setPaymentMethodFilter] = useState("ALL")
  const [subTypeFilter, setSubTypeFilter] = useState("ALL")

  // ── init ──────────────────────────────────────────────────────────────────
  useEffect(() => { fetchVendors() }, [])
  useEffect(() => { setCurrentPage(1) }, [search, gstPercent, productSearch, paymentMethodFilter, subTypeFilter, fromDate, toDate])

  const fetchVendors = async () => {
    try {
      const res = await api.get("/vendors")
      setVendors(res.data || [])
    } catch (err) { console.error(err) }
  }

  const fetchReport = async () => {
    setLoading(true)
    setErrorMessage(null)
    try {
      const res = await api.get("/reports/purchase-invoice-detail", {
        params: { vendor_id: vendorId, from_date: fromDate, to_date: toDate },
      })
      setSummary(res.data.summary)
      setTableData(res.data.data || [])
    } catch (err) {
      console.error(err)
      setErrorMessage("Failed to load purchase invoice report.")
    } finally {
      setLoading(false)
    }
  }

  // ── unique dropdown options ───────────────────────────────────────────────
  const gstSlabs = useMemo(() => {
    const s = new Set(tableData.map(r => String(r.gst_percent)).filter(Boolean))
    return Array.from(s).sort((a, b) => Number(a) - Number(b))
  }, [tableData])

  const uniquePaymentMethods = useMemo(() => {
    const s = new Set(tableData.map(r => r.payment_method).filter(Boolean))
    return ["ALL", ...Array.from(s).sort()]
  }, [tableData])

  const uniqueSubTypes = useMemo(() => {
    const s = new Set(tableData.map(r => r.product_sub_type).filter(Boolean))
    return ["ALL", ...Array.from(s).sort()]
  }, [tableData])

  // ── client-side filtering ────────────────────────────────────────────────
  const filteredData = useMemo(() => {
    return tableData.filter(row => {
      const q = search.toLowerCase()
      const matchSearch = !search ||
        row.vendor_name?.toLowerCase().includes(q) ||
        row.invoice_number?.toLowerCase().includes(q) ||
        row.item_name?.toLowerCase().includes(q) ||
        row.item_code?.toLowerCase().includes(q)
      const matchGst = !gstPercent || String(row.gst_percent) === gstPercent
      const matchProduct = !productSearch ||
        row.item_name?.toLowerCase().includes(productSearch.toLowerCase()) ||
        row.item_code?.toLowerCase().includes(productSearch.toLowerCase())
      const matchPayment = paymentMethodFilter === "ALL" || row.payment_method === paymentMethodFilter
      const matchSubType = subTypeFilter === "ALL" || row.product_sub_type === subTypeFilter
      const invoiceDate = new Date(row.invoice_date)
      const matchFrom = !fromDate || invoiceDate >= new Date(fromDate)
      const matchTo = !toDate || invoiceDate <= new Date(toDate)
      return matchSearch && matchGst && matchProduct && matchPayment && matchSubType && matchFrom && matchTo
    })
  }, [tableData, search, gstPercent, productSearch, paymentMethodFilter, subTypeFilter, fromDate, toDate])

  // ── totals ────────────────────────────────────────────────────────────────
  const totals = useMemo(() =>
    filteredData.reduce((acc, row) => ({
      purchase_qty: acc.purchase_qty + Number(row.purchase_qty || 0),
      purchase_value: acc.purchase_value + Number(row.purchase_value || 0),
      purchase_value_with_tax: acc.purchase_value_with_tax + Number(row.purchase_value_with_tax || 0),
    }), { purchase_qty: 0, purchase_value: 0, purchase_value_with_tax: 0 }),
  [filteredData])

  // ── pagination ────────────────────────────────────────────────────────────
  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize))
  const paginatedRows = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  // ── active filters flag ───────────────────────────────────────────────────
  const hasActiveFilters = gstPercent || productSearch ||
    paymentMethodFilter !== "ALL" || subTypeFilter !== "ALL"

  const clearFilters = () => {
    setGstPercent(""); setProductSearch("")
    setPaymentMethodFilter("ALL"); setSubTypeFilter("ALL")
  }

  // ── chart data ────────────────────────────────────────────────────────────

  // 1. Monthly purchase trend
  const monthlyTrend = useMemo(() => {
    const map: Record<string, { taxable: number; gst: number; total: number }> = {}
    filteredData.forEach(row => {
      const month = row.invoice_date?.slice(0, 7) || "Unknown"
      if (!map[month]) map[month] = { taxable: 0, gst: 0, total: 0 }
      map[month].taxable += Number(row.purchase_value || 0)
      map[month].gst += Number(row.purchase_value_with_tax || 0) - Number(row.purchase_value || 0)
      map[month].total += Number(row.purchase_value_with_tax || 0)
    })
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b)).map(([month, v]) => ({ month, ...v }))
  }, [filteredData])

  // 2. GST slab breakdown
  const gstSlabData = useMemo(() => {
    const map: Record<string, { invoices: number; gst_amount: number }> = {}
    filteredData.forEach(row => {
      const slab = `${row.gst_percent}%`
      if (!map[slab]) map[slab] = { invoices: 0, gst_amount: 0 }
      map[slab].invoices += 1
      map[slab].gst_amount += Number(row.purchase_value_with_tax || 0) - Number(row.purchase_value || 0)
    })
    return Object.entries(map).map(([slab, v]) => ({ slab, ...v })).sort((a, b) => parseFloat(a.slab) - parseFloat(b.slab))
  }, [filteredData])

  // 3. Top items by purchase value
  const topProducts = useMemo(() => {
    const map: Record<string, number> = {}
    filteredData.forEach(row => {
      const name = row.item_name || row.item_code || "Unknown"
      map[name] = (map[name] || 0) + Number(row.purchase_value_with_tax || 0)
    })
    return Object.entries(map)
      .map(([name, value]) => ({ name: name.length > 20 ? name.slice(0, 20) + "…" : name, value }))
      .sort((a, b) => b.value - a.value).slice(0, 8)
  }, [filteredData])

  // 4. Vendor spend split
  const vendorSplit = useMemo(() => {
    const map: Record<string, number> = {}
    filteredData.forEach(row => {
      const name = row.vendor_name || "Unknown"
      map[name] = (map[name] || 0) + Number(row.purchase_value_with_tax || 0)
    })
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value).slice(0, 6)
  }, [filteredData])

  // ── CSV export ────────────────────────────────────────────────────────────
  const exportCSV = () => {
    const headers = [
      "Vendor Name","GST No","Invoice Date","Invoice Number","Company Invoice Number",
      "HSN Code","Item Code","Item Name","Unit Price","Purchase Qty","Item Net Weight",
      "Purchase Value","GST %","Purchase Value with Tax","Discount %","Discount Value",
      "MRP","Payment Method","Product Sub Type",
    ]
    const csvRows = filteredData.map(row => [
      row.vendor_name, row.gst_number, row.invoice_date, row.invoice_number,
      row.company_invoice_number, row.hsn_code, row.item_code, row.item_name,
      row.unit_price, row.purchase_qty, row.item_net_weight, row.purchase_value,
      row.gst_percent, row.purchase_value_with_tax, row.discount_percentage,
      row.discount_value, row.mrp, row.payment_method, row.product_sub_type,
    ])
    const csv = [headers, ...csvRows].map(r => r.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url; a.download = "Purchase_Invoice_Detail_Report.csv"; a.click()
  }

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="p-6 min-h-screen bg-gray-50">

      {/* ── HEADER ── */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Purchase Invoice Detail Report</h1>
          <p className="text-gray-500 text-sm">Vendor purchase invoice analysis</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowCharts(v => !v)}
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
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
          >
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      {/* ── ERROR ── */}
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-2 items-center mb-4">
          <AlertCircle size={18} className="text-red-500" />
          <span className="text-sm text-red-700">{errorMessage}</span>
        </div>
      )}

      {/* ── API FILTERS + GENERATE ── */}
      <div className="bg-white rounded-xl shadow p-4 flex flex-wrap gap-4 items-end mb-6">
        <div className="min-w-[200px]">
          <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Vendor</label>
          <select value={vendorId} onChange={e => setVendorId(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
            <option value="">All Vendors</option>
            {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">From Date</label>
          <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">To Date</label>
          <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <button
          onClick={fetchReport}
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium disabled:opacity-60 flex items-center gap-2"
        >
          {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
          {loading ? "Loading…" : "Generate"}
        </button>
      </div>

      {/* ── KPI CARDS ── */}
      {summary && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white shadow rounded-xl p-4 flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Total Invoices</p>
              <h2 className="text-2xl font-bold">{filteredData.length}</h2>
            </div>
            <FileText className="text-indigo-600" size={28} />
          </div>
          <div className="bg-white shadow rounded-xl p-4 flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Total Purchase Value</p>
              <h2 className="text-xl font-bold">{fmt(totals.purchase_value)}</h2>
            </div>
            <IndianRupee className="text-green-600" size={28} />
          </div>
          <div className="bg-white shadow rounded-xl p-4 flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Total with Tax</p>
              <h2 className="text-xl font-bold text-indigo-700">{fmt(totals.purchase_value_with_tax)}</h2>
            </div>
            <IndianRupee className="text-indigo-600" size={28} />
          </div>
          <div className="bg-white shadow rounded-xl p-4 flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Total Qty</p>
              <h2 className="text-2xl font-bold">{totals.purchase_qty.toLocaleString("en-IN")}</h2>
            </div>
            <Package className="text-orange-500" size={28} />
          </div>
        </div>
      )}

      {/* ── CHARTS ── */}
      {showCharts && filteredData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

          {/* Chart 1: Monthly Purchase Trend */}
          <div className="bg-white rounded-xl shadow p-4">
            <h3 className="text-sm font-semibold text-gray-600 mb-1 uppercase tracking-wide">Monthly Purchase Trend</h3>
            <p className="text-xs text-gray-400 mb-3">Taxable value vs GST vs total over time</p>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyTrend} margin={{ top: 4, right: 12, left: 0, bottom: 30 }}>
                <defs>
                  <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradTaxable" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} angle={-35} textAnchor="end" interval={0} />
                <YAxis tick={{ fontSize: 10 }} tickFormatter={rupeeK} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                <Area type="monotone" dataKey="total" stroke="#06b6d4" fill="url(#gradTotal)" strokeWidth={2} name="Total w/ Tax" dot={{ r: 3 }} />
                <Area type="monotone" dataKey="taxable" stroke="#f97316" fill="url(#gradTaxable)" strokeWidth={2} name="Taxable Value" dot={{ r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Chart 2: GST Slab Breakdown */}
          <div className="bg-white rounded-xl shadow p-4">
            <h3 className="text-sm font-semibold text-gray-600 mb-1 uppercase tracking-wide">GST Slab Breakdown</h3>
            <p className="text-xs text-gray-400 mb-3">Invoice count & GST collected per slab</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={gstSlabData} margin={{ top: 4, right: 12, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="slab" tick={{ fontSize: 11 }} />
                <YAxis yAxisId="left" tick={{ fontSize: 10 }} tickFormatter={rupeeK} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar yAxisId="left" dataKey="gst_amount" name="GST Amount" radius={[4, 4, 0, 0]}>
                  {gstSlabData.map((_, i) => <Cell key={i} fill={VIBRANT[i % VIBRANT.length]} />)}
                </Bar>
                <Bar yAxisId="right" dataKey="invoices" name="Invoices" radius={[4, 4, 0, 0]}>
                  {gstSlabData.map((_, i) => <Cell key={i} fill={VIBRANT[(i + 3) % VIBRANT.length] + "55"} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Chart 3: Top Items by Purchase Value */}
          <div className="bg-white rounded-xl shadow p-4">
            <h3 className="text-sm font-semibold text-gray-600 mb-1 uppercase tracking-wide">Top Items by Purchase Value</h3>
            <p className="text-xs text-gray-400 mb-3">Highest spend items (incl. tax)</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={topProducts} layout="vertical" margin={{ top: 4, right: 50, left: 10, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={rupeeK} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={110} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" name="Purchase Value" radius={[0, 4, 4, 0]}>
                  {topProducts.map((_, i) => <Cell key={i} fill={VIBRANT[i % VIBRANT.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Chart 4: Vendor Spend Split (Pie) */}
          <div className="bg-white rounded-xl shadow p-4">
            <h3 className="text-sm font-semibold text-gray-600 mb-1 uppercase tracking-wide">Vendor Spend Split</h3>
            <p className="text-xs text-gray-400 mb-3">Purchase value distribution by vendor (top 6)</p>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={vendorSplit}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  innerRadius={40}
                  paddingAngle={3}
                  label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {vendorSplit.map((_, i) => <Cell key={i} fill={VIBRANT[i % VIBRANT.length]} />)}
                </Pie>
                <Legend wrapperStyle={{ fontSize: 11 }} formatter={v => v.length > 18 ? v.slice(0, 18) + "…" : v} />
                <Tooltip formatter={(v: number) => [fmt(v), "Value"]} />
              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>
      )}

      {/* ── SEARCH + CLIENT FILTERS ── */}
      <div className="bg-white rounded-xl shadow p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
          {/* search */}
          <div className="relative max-w-md w-full">
            <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search vendor / invoice / item…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="border rounded-lg pl-9 py-2 px-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 px-3 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition"
              >
                <X size={13} /> Clear Filters
              </button>
            )}
            <button
              onClick={() => setShowFilters(v => !v)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition ${
                showFilters || hasActiveFilters
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
              }`}
            >
              <Filter size={14} />
              Filters
              {hasActiveFilters && (
                <span className="bg-white text-indigo-600 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">✓</span>
              )}
              <ChevronDown size={13} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        {/* expandable filter panel */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">GST %</label>
                <select value={gstPercent} onChange={e => setGstPercent(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  <option value="">All Slabs</option>
                  {gstSlabs.length > 0
                    ? gstSlabs.map(s => <option key={s} value={s}>{s}%</option>)
                    : [5, 12, 18, 28].map(s => <option key={s} value={s}>{s}%</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Product Name / Code</label>
                <input
                  type="text"
                  value={productSearch}
                  onChange={e => setProductSearch(e.target.value)}
                  placeholder="Filter by item…"
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Payment Method</label>
                <select value={paymentMethodFilter} onChange={e => setPaymentMethodFilter(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {uniquePaymentMethods.map(m => <option key={m} value={m}>{m === "ALL" ? "All Methods" : m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Product Sub Type</label>
                <select value={subTypeFilter} onChange={e => setSubTypeFilter(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {uniqueSubTypes.map(s => <option key={s} value={s}>{s === "ALL" ? "All Sub Types" : s}</option>)}
                </select>
              </div>
            </div>

            {/* active filter chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mt-3">
                {gstPercent && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    GST: {gstPercent}%
                    <button onClick={() => setGstPercent("")}><X size={10} /></button>
                  </span>
                )}
                {productSearch && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Item: {productSearch}
                    <button onClick={() => setProductSearch("")}><X size={10} /></button>
                  </span>
                )}
                {paymentMethodFilter !== "ALL" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Payment: {paymentMethodFilter}
                    <button onClick={() => setPaymentMethodFilter("ALL")}><X size={10} /></button>
                  </span>
                )}
                {subTypeFilter !== "ALL" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Sub Type: {subTypeFilter}
                    <button onClick={() => setSubTypeFilter("ALL")}><X size={10} /></button>
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── TABLE ── */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">Vendor Name</th>
              <th className="p-3 text-left">GST No</th>
              <th className="p-3 text-left">Invoice Date</th>
              <th className="p-3 text-left">Invoice Number</th>
              <th className="p-3 text-left">Company Invoice Number</th>
              <th className="p-3 text-left">HSN Code</th>
              <th className="p-3 text-left">Item Code</th>
              <th className="p-3 text-left">Item Name</th>
              <th className="p-3 text-right">Unit Price [in Kg]</th>
              <th className="p-3 text-right">Purchase Qty</th>
              <th className="p-3 text-right">Item Net Weight</th>
              <th className="p-3 text-right">Purchase Value</th>
              <th className="p-3 text-center">GST %</th>
              <th className="p-3 text-right">Purchase Value [with Tax]</th>
              <th className="p-3 text-center">Discount %</th>
              <th className="p-3 text-right">Discount Value</th>
              <th className="p-3 text-right">MRP</th>
              <th className="p-3 text-left">Payment Method</th>
              <th className="p-3 text-left">Product Sub Type</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={19} className="text-center p-8 text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    Loading…
                  </div>
                </td>
              </tr>
            ) : paginatedRows.length === 0 ? (
              <tr>
                <td colSpan={19} className="text-center p-8 text-gray-400">
                  {tableData.length === 0 ? "Click Generate to load data" : "No records match the current filters"}
                </td>
              </tr>
            ) : (
              paginatedRows.map((row, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3">{row.vendor_name}</td>
                  <td className="p-3">{row.gst_number}</td>
                  <td className="p-3">{row.invoice_date}</td>
                  <td className="p-3">{row.invoice_number}</td>
                  <td className="p-3">{row.company_invoice_number}</td>
                  <td className="p-3">{row.hsn_code}</td>
                  <td className="p-3">{row.item_code}</td>
                  <td className="p-3">{row.item_name}</td>
                  <td className="p-3 text-right">{fmt(row.unit_price)}</td>
                  <td className="p-3 text-right">{row.purchase_qty}</td>
                  <td className="p-3 text-right">{row.item_net_weight}</td>
                  <td className="p-3 text-right">{fmt(row.purchase_value)}</td>
                  <td className="p-3 text-center">{row.gst_percent}%</td>
                  <td className="p-3 text-right">{fmt(row.purchase_value_with_tax)}</td>
                  <td className="p-3 text-center">{row.discount_percentage}</td>
                  <td className="p-3 text-right">{fmt(row.discount_value)}</td>
                  <td className="p-3 text-right">{fmt(row.mrp)}</td>
                  <td className="p-3">{row.payment_method}</td>
                  <td className="p-3">{row.product_sub_type}</td>
                </tr>
              ))
            )}
          </tbody>

          {/* totals row */}
          {filteredData.length > 0 && (
            <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200">
              <tr>
                <td colSpan={9} className="p-3">Totals ({filteredData.length} records)</td>
                <td className="p-3 text-right">{totals.purchase_qty.toLocaleString("en-IN")}</td>
                <td />
                <td className="p-3 text-right">{fmt(totals.purchase_value)}</td>
                <td />
                <td className="p-3 text-right text-indigo-700">{fmt(totals.purchase_value_with_tax)}</td>
                <td /><td /><td /><td /><td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* ── PAGINATION ── */}
      {filteredData.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 bg-white rounded-xl shadow px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Rows per page:</span>
            <select
              value={pageSize}
              onChange={e => { setPageSize(Number(e.target.value)); setCurrentPage(1) }}
              className="border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {PAGE_SIZE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <span className="ml-2 text-gray-500">
              {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1} className="px-2 py-1 rounded border text-sm disabled:opacity-40 hover:bg-indigo-50 transition">«</button>
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-2 py-1 rounded border text-sm disabled:opacity-40 hover:bg-indigo-50 transition flex items-center gap-1">
              <ChevronLeft size={14} /> Prev
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let page: number
              if (totalPages <= 5) page = i + 1
              else if (currentPage <= 3) page = i + 1
              else if (currentPage >= totalPages - 2) page = totalPages - 4 + i
              else page = currentPage - 2 + i
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 rounded border text-sm transition ${
                    currentPage === page ? "bg-indigo-600 text-white border-indigo-600" : "hover:bg-indigo-50"
                  }`}
                >{page}</button>
              )
            })}

            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-2 py-1 rounded border text-sm disabled:opacity-40 hover:bg-indigo-50 transition flex items-center gap-1">
              Next <ChevronRight size={14} />
            </button>
            <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} className="px-2 py-1 rounded border text-sm disabled:opacity-40 hover:bg-indigo-50 transition">»</button>
          </div>
        </div>
      )}

    </div>
  )
}

export default PurchaseInvoiceDetailReport