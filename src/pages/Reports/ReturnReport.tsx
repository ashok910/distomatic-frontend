// "use client"

// import { useEffect, useState, useMemo } from "react"
// import { api } from "../../lib/api"
// import * as XLSX from "xlsx"
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   Legend
// } from "recharts"

// import {
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   IndianRupee,
//   Package,
//   RotateCcw,
//   AlertTriangle,
//   Clock,
//   CheckCircle,
//   FileText,
//   FileSpreadsheet
// } from "lucide-react"

// /* =====================================================
//    TYPES
// ===================================================== */

// interface ReturnRow {
//   date: string
//   beat_name: string
//   outlet: string
//   outlet_code: string
//   product: string
//   return_type: "Sales" | "Purchase"
//   damage_qty: number
//   expiry_qty: number
//   good_qty: number
//   // Sales return amounts
//   sales_damage_amt_exc_tax: number
//   sales_expiry_amt_exc_tax: number
//   sales_good_amt_exc_tax: number
//   sales_damage_amt_inc_tax: number
//   sales_expiry_amt_inc_tax: number
//   sales_good_amt_inc_tax: number
//   // Purchase return amounts
//   purchase_damage_amt_exc_tax: number
//   purchase_expiry_amt_exc_tax: number
//   purchase_good_amt_exc_tax: number
//   purchase_damage_amt_inc_tax: number
//   purchase_expiry_amt_inc_tax: number
//   purchase_good_amt_inc_tax: number
// }

// interface ReturnSummary {
//   total_damage_qty: number
//   total_expiry_qty: number
//   total_good_qty: number
//   total_sales_return_inc_tax: number
//   total_purchase_return_inc_tax: number
//   total_records: number
// }

// interface Pagination {
//   total_records: number
//   limit: number
//   offset: number
// }

// interface ReturnResponse {
//   summary: ReturnSummary
//   rows: ReturnRow[]
//   pagination: Pagination
// }

// /* =====================================================
//    HELPERS
// ===================================================== */

// const fmt = (n: number) => "₹" + n.toLocaleString("en-IN")

// const HEADERS = [
//   "Date",
//   "Beat Name",
//   "Outlet",
//   "Outlet Code",
//   "Product",
//   "Return Type",
//   "Damage Qty",
//   "Expiry Qty",
//   "Good Qty",
//   // Sales
//   "Sales Damage Amt (Exc Tax)",
//   "Sales Expiry Amt (Exc Tax)",
//   "Sales Good Amt (Exc Tax)",
//   "Sales Damage Amt (Inc Tax)",
//   "Sales Expiry Amt (Inc Tax)",
//   "Sales Good Amt (Inc Tax)",
//   // Purchase
//   "Purchase Damage Amt (Exc Tax)",
//   "Purchase Expiry Amt (Exc Tax)",
//   "Purchase Good Amt (Exc Tax)",
//   "Purchase Damage Amt (Inc Tax)",
//   "Purchase Expiry Amt (Inc Tax)",
//   "Purchase Good Amt (Inc Tax)"
// ]

// const rowToArray = (r: ReturnRow) => [
//   new Date(r.date).toLocaleDateString("en-IN"),
//   r.beat_name,
//   r.outlet,
//   r.outlet_code,
//   r.product,
//   r.return_type,
//   r.damage_qty,
//   r.expiry_qty,
//   r.good_qty,
//   r.sales_damage_amt_exc_tax,
//   r.sales_expiry_amt_exc_tax,
//   r.sales_good_amt_exc_tax,
//   r.sales_damage_amt_inc_tax,
//   r.sales_expiry_amt_inc_tax,
//   r.sales_good_amt_inc_tax,
//   r.purchase_damage_amt_exc_tax,
//   r.purchase_expiry_amt_exc_tax,
//   r.purchase_good_amt_exc_tax,
//   r.purchase_damage_amt_inc_tax,
//   r.purchase_expiry_amt_inc_tax,
//   r.purchase_good_amt_inc_tax
// ]

// const timestamp = () =>
//   new Date()
//     .toISOString()
//     .slice(0, 16)
//     .replace("T", "_")
//     .replace(":", "-")

// /* =====================================================
//    PAGE
// ===================================================== */

// export default function ReturnReportPage() {

//   /* =====================================================
//      STATES
//   ===================================================== */

//   const [loading, setLoading] = useState(true)
//   const [rows, setRows] = useState<ReturnRow[]>([])
//   const [summary, setSummary] = useState<ReturnSummary | null>(null)
//   const [pagination, setPagination] = useState<Pagination | null>(null)
//   const [search, setSearch] = useState("")
//   const [beat, setBeat] = useState("")
//   const [outlet, setOutlet] = useState("")
//   const [returnType, setReturnType] = useState("")
//   const [fromDate, setFromDate] = useState("")
//   const [toDate, setToDate] = useState("")
//   const [offset, setOffset] = useState(0)

//   const limit = 20

//   /* =====================================================
//      API CALL
//   ===================================================== */

//   const fetchReport = async () => {
//     setLoading(true)
//     try {
//       const params: any = { limit, offset }
//       if (search) params.search = search
//       if (beat) params.beat = beat
//       if (outlet) params.outlet = outlet
//       if (returnType) params.return_type = returnType
//       if (fromDate) params.from_date = fromDate
//       if (toDate) params.to_date = toDate

//       const res = await api.get("/reports/return-report", { params })
//       const data: ReturnResponse = res.data

//       setRows(data.rows || [])
//       setSummary(data.summary)
//       setPagination(data.pagination)
//     } catch (err) {
//       console.error("Failed to fetch return report", err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* =====================================================
//      EFFECT
//   ===================================================== */

//   useEffect(() => {
//     fetchReport()
//   }, [offset])

//   /* =====================================================
//      CHART DATA
//   ===================================================== */

//   // Bar chart: Qty breakdown by return type (Damage / Expiry / Good)
//   const qtyByType = useMemo(() => {
//     const sales = { type: "Sales", damage: 0, expiry: 0, good: 0 }
//     const purchase = { type: "Purchase", damage: 0, expiry: 0, good: 0 }
//     rows.forEach((r) => {
//       const target = r.return_type === "Sales" ? sales : purchase
//       target.damage += r.damage_qty
//       target.expiry += r.expiry_qty
//       target.good += r.good_qty
//     })
//     return [sales, purchase]
//   }, [rows])

//   // Bar chart: Top 6 outlets by total return value (inc tax, sales + purchase)
//   const topOutlets = useMemo(() => {
//     const map: Record<string, number> = {}
//     rows.forEach((r) => {
//       const name = r.outlet || "Unknown"
//       const total =
//         r.sales_damage_amt_inc_tax +
//         r.sales_expiry_amt_inc_tax +
//         r.sales_good_amt_inc_tax +
//         r.purchase_damage_amt_inc_tax +
//         r.purchase_expiry_amt_inc_tax +
//         r.purchase_good_amt_inc_tax
//       map[name] = (map[name] || 0) + total
//     })
//     return Object.entries(map)
//       .sort(([, a], [, b]) => b - a)
//       .slice(0, 6)
//       .map(([outlet, value]) => ({ outlet, value }))
//   }, [rows])

//   /* =====================================================
//      TOOLTIP FORMATTER
//   ===================================================== */

//   const chartTooltipFmt = (value: number) =>
//     "₹" + value.toLocaleString("en-IN")

//   /* =====================================================
//      EXPORT — CSV
//   ===================================================== */

//   const exportCSV = () => {
//     if (rows.length === 0) return

//     const csvContent = [
//       HEADERS.join(","),
//       ...rows.map((r) =>
//         rowToArray(r)
//           .map((v) =>
//             typeof v === "string" && (v.includes(",") || v.includes("\n"))
//               ? `"${v.replace(/"/g, '""')}"`
//               : v
//           )
//           .join(",")
//       )
//     ].join("\n")

//     const blob = new Blob(["\uFEFF" + csvContent], {
//       type: "text/csv;charset=utf-8;"
//     })
//     const url = URL.createObjectURL(blob)
//     const link = document.createElement("a")
//     link.href = url
//     link.setAttribute("download", `return_report_${timestamp()}.csv`)
//     document.body.appendChild(link)
//     link.click()
//     document.body.removeChild(link)
//     URL.revokeObjectURL(url)
//   }

//   /* =====================================================
//      EXPORT — XLSX
//   ===================================================== */

//   const exportXLSX = () => {
//     if (rows.length === 0) return

//     const wb = XLSX.utils.book_new()

//     /* Sheet 1: Return Data */
//     const dataSheet = XLSX.utils.aoa_to_sheet([
//       HEADERS,
//       ...rows.map(rowToArray)
//     ])
//     const colWidths = HEADERS.map((h, colIdx) => {
//       const maxDataLen = rows.reduce((max, r) => {
//         const cell = rowToArray(r)[colIdx]
//         return Math.max(max, String(cell ?? "").length)
//       }, 0)
//       return { wch: Math.max(h.length, maxDataLen) + 2 }
//     })
//     dataSheet["!cols"] = colWidths
//     XLSX.utils.book_append_sheet(wb, dataSheet, "Return Data")

//     /* Sheet 2: Summary KPIs */
//     const summaryData = [
//       ["Return Report Summary"],
//       ["Generated At", new Date().toLocaleString("en-IN")],
//       [],
//       ["Metric", "Value"],
//       ["Total Damage Qty", summary?.total_damage_qty ?? 0],
//       ["Total Expiry Qty", summary?.total_expiry_qty ?? 0],
//       ["Total Good Qty", summary?.total_good_qty ?? 0],
//       ["Total Sales Return (Inc Tax, ₹)", summary?.total_sales_return_inc_tax ?? 0],
//       ["Total Purchase Return (Inc Tax, ₹)", summary?.total_purchase_return_inc_tax ?? 0],
//       ["Total Records", summary?.total_records ?? 0]
//     ]
//     const summarySheet = XLSX.utils.aoa_to_sheet(summaryData)
//     summarySheet["!cols"] = [{ wch: 38 }, { wch: 20 }]
//     XLSX.utils.book_append_sheet(wb, summarySheet, "Summary")

//     XLSX.writeFile(wb, `return_report_${timestamp()}.xlsx`)
//   }

//   /* =====================================================
//      LOADING
//   ===================================================== */

//   if (loading && !summary) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500 font-medium">
//             Loading return report...
//           </p>
//         </div>
//       </div>
//     )
//   }

//   /* =====================================================
//      HELPERS — per-row totals
//   ===================================================== */

//   const salesTotalIncTax = (r: ReturnRow) =>
//     r.sales_damage_amt_inc_tax +
//     r.sales_expiry_amt_inc_tax +
//     r.sales_good_amt_inc_tax

//   const purchaseTotalIncTax = (r: ReturnRow) =>
//     r.purchase_damage_amt_inc_tax +
//     r.purchase_expiry_amt_inc_tax +
//     r.purchase_good_amt_inc_tax

//   /* =====================================================
//      UI
//   ===================================================== */

//   return (
//     <div
//       className="min-h-screen bg-gray-50 p-6 space-y-5"
//       style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//     >

//       {/* HEADER */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
//             Return Report
//           </h1>
//           <p className="text-sm text-gray-500 mt-0.5">
//             Sales &amp; purchase return analytics dashboard
//           </p>
//         </div>
//       </div>

//       {/* KPI CARDS */}
//       <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
//         {[
//           {
//             label: "Damage Qty",
//             value: summary?.total_damage_qty ?? 0,
//             sub: "damaged units returned",
//             icon: AlertTriangle,
//             accent: "bg-red-50",
//             iconColor: "text-red-500"
//           },
//           {
//             label: "Expiry Qty",
//             value: summary?.total_expiry_qty ?? 0,
//             sub: "expired units returned",
//             icon: Clock,
//             accent: "bg-orange-50",
//             iconColor: "text-orange-500"
//           },
//           {
//             label: "Good Qty",
//             value: summary?.total_good_qty ?? 0,
//             sub: "good units returned",
//             icon: CheckCircle,
//             accent: "bg-green-50",
//             iconColor: "text-green-600"
//           },
//           {
//             label: "Sales Return",
//             value: fmt(summary?.total_sales_return_inc_tax ?? 0),
//             sub: "inc. tax",
//             icon: RotateCcw,
//             accent: "bg-indigo-50",
//             iconColor: "text-indigo-600"
//           },
//           {
//             label: "Purchase Return",
//             value: fmt(summary?.total_purchase_return_inc_tax ?? 0),
//             sub: "inc. tax",
//             icon: IndianRupee,
//             accent: "bg-purple-50",
//             iconColor: "text-purple-600"
//           }
//         ].map((s) => {
//           const Icon = s.icon
//           return (
//             <div
//               key={s.label}
//               className="bg-white border border-gray-100 rounded-xl px-4 py-4"
//             >
//               <div className="flex items-start justify-between">
//                 <div>
//                   <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">
//                     {s.label}
//                   </p>
//                   <p className="text-2xl font-semibold text-gray-900">
//                     {s.value}
//                   </p>
//                   <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
//                 </div>
//                 <div className={`w-10 h-10 rounded-xl ${s.accent} flex items-center justify-center`}>
//                   <Icon size={18} className={s.iconColor} />
//                 </div>
//               </div>
//             </div>
//           )
//         })}
//       </div>

//       {/* FILTERS */}
//       <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-wrap gap-3">

//         {/* SEARCH */}
//         <div className="relative flex-1 min-w-[220px]">
//           <Search
//             size={15}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//           />
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search outlet, beat, product..."
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
//           />
//         </div>

//         {/* BEAT */}
//         <input
//           value={beat}
//           onChange={(e) => setBeat(e.target.value)}
//           placeholder="Beat Name"
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

//         {/* OUTLET */}
//         <input
//           value={outlet}
//           onChange={(e) => setOutlet(e.target.value)}
//           placeholder="Outlet"
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

//         {/* RETURN TYPE */}
//         <select
//           value={returnType}
//           onChange={(e) => setReturnType(e.target.value)}
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700"
//         >
//           <option value="">All Types</option>
//           <option value="Sales">Sales Return</option>
//           <option value="Purchase">Purchase Return</option>
//         </select>

//         {/* DATE RANGE */}
//         <input
//           type="date"
//           value={fromDate}
//           onChange={(e) => setFromDate(e.target.value)}
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />
//         <input
//           type="date"
//           value={toDate}
//           onChange={(e) => setToDate(e.target.value)}
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

//         {/* APPLY */}
//         <button
//           onClick={() => { setOffset(0); fetchReport() }}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium"
//         >
//           Apply Filters
//         </button>

//         <div className="w-px bg-gray-200 self-stretch" />

//         {/* EXPORT CSV */}
//         <button
//           onClick={exportCSV}
//           disabled={rows.length === 0}
//           title="Download as CSV"
//           className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors"
//         >
//           <FileText size={15} />
//           Export CSV
//         </button>

//         {/* EXPORT XLSX */}
//         <button
//           onClick={exportXLSX}
//           disabled={rows.length === 0}
//           title="Download as Excel workbook with Summary sheet"
//           className="flex items-center gap-2 bg-green-700 hover:bg-green-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors"
//         >
//           <FileSpreadsheet size={15} />
//           Export Excel
//         </button>

//       </div>

//       {/* CHARTS */}
//       {rows.length > 0 && (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

//           {/* BAR: Qty Breakdown — Damage / Expiry / Good by Return Type */}
//           <div className="bg-white border border-gray-100 rounded-xl p-5">
//             <p className="text-[13px] font-semibold text-gray-700 mb-1">
//               Quantity Breakdown
//             </p>
//             <p className="text-[11px] text-gray-400 mb-4">
//               Damage / Expiry / Good units by return type
//             </p>
//             <ResponsiveContainer width="100%" height={220}>
//               <BarChart
//                 data={qtyByType}
//                 margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
//                 barSize={28}
//               >
//                 <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" vertical={false} />
//                 <XAxis
//                   dataKey="type"
//                   tick={{ fontSize: 11, fill: "#9ca3af" }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <YAxis
//                   tick={{ fontSize: 11, fill: "#9ca3af" }}
//                   axisLine={false}
//                   tickLine={false}
//                   width={40}
//                 />
//                 <Tooltip
//                   contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
//                 />
//                 <Legend wrapperStyle={{ fontSize: 11 }} />
//                 <Bar dataKey="damage" fill="#ef4444" radius={[4, 4, 0, 0]} name="Damage" />
//                 <Bar dataKey="expiry" fill="#f97316" radius={[4, 4, 0, 0]} name="Expiry" />
//                 <Bar dataKey="good" fill="#22c55e" radius={[4, 4, 0, 0]} name="Good" />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>

//           {/* BAR: Top Outlets by Return Value */}
//           <div className="bg-white border border-gray-100 rounded-xl p-5">
//             <p className="text-[13px] font-semibold text-gray-700 mb-1">
//               Top Outlets by Return Value
//             </p>
//             <p className="text-[11px] text-gray-400 mb-4">
//               Total return value (inc. tax) — sales + purchase
//             </p>
//             <ResponsiveContainer width="100%" height={220}>
//               <BarChart
//                 data={topOutlets}
//                 margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
//                 barSize={32}
//               >
//                 <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" vertical={false} />
//                 <XAxis
//                   dataKey="outlet"
//                   tick={{ fontSize: 10, fill: "#9ca3af" }}
//                   axisLine={false}
//                   tickLine={false}
//                   interval={0}
//                   tickFormatter={(v: string) => v.length > 12 ? v.slice(0, 12) + "…" : v}
//                 />
//                 <YAxis
//                   tick={{ fontSize: 11, fill: "#9ca3af" }}
//                   axisLine={false}
//                   tickLine={false}
//                   tickFormatter={(v) =>
//                     v >= 100000 ? "₹" + (v / 100000).toFixed(1) + "L"
//                       : v >= 1000 ? "₹" + (v / 1000).toFixed(0) + "k"
//                       : "₹" + v
//                   }
//                   width={56}
//                 />
//                 <Tooltip
//                   formatter={chartTooltipFmt}
//                   contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
//                 />
//                 <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} name="Return Value" />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>

//         </div>
//       )}

//       {/* TABLE */}
//       <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse">
//             <thead>
//               {/* ── Group header row ── */}
//               <tr className="bg-indigo-700">
//                 <th colSpan={6} className="px-4 py-2 text-left text-[11px] font-bold text-white/80 border-r border-indigo-500">
//                   &nbsp;
//                 </th>
//                 <th colSpan={3} className="px-4 py-2 text-center text-[11px] font-bold text-white/80 border-r border-indigo-500">
//                   Quantity
//                 </th>
//                 <th colSpan={6} className="px-4 py-2 text-center text-[11px] font-bold text-white/80 border-r border-indigo-500 bg-indigo-600">
//                   Sales Return Amounts
//                 </th>
//                 <th colSpan={6} className="px-4 py-2 text-center text-[11px] font-bold text-white/80 bg-purple-600">
//                   Purchase Return Amounts
//                 </th>
//               </tr>

//               {/* ── Column header row ── */}
//               <tr className="bg-indigo-600">
//                 {[
//                   "Date",
//                   "Beat Name",
//                   "Outlet",
//                   "Outlet Code",
//                   "Product",
//                   "Return Type",
//                   // qty
//                   "Damage Qty",
//                   "Expiry Qty",
//                   "Good Qty",
//                   // sales
//                   "Dmg Amt (Exc Tax)",
//                   "Exp Amt (Exc Tax)",
//                   "Good Amt (Exc Tax)",
//                   "Dmg Amt (Inc Tax)",
//                   "Exp Amt (Inc Tax)",
//                   "Good Amt (Inc Tax)",
//                   // purchase
//                   "Dmg Amt (Exc Tax)",
//                   "Exp Amt (Exc Tax)",
//                   "Good Amt (Exc Tax)",
//                   "Dmg Amt (Inc Tax)",
//                   "Exp Amt (Inc Tax)",
//                   "Good Amt (Inc Tax)"
//                 ].map((col, i) => (
//                   <th
//                     key={i}
//                     className="px-3 py-2.5 text-left text-[11px] font-bold text-white whitespace-nowrap"
//                   >
//                     {col}
//                   </th>
//                 ))}
//               </tr>
//             </thead>

//             <tbody>
//               {rows.length === 0 ? (
//                 <tr>
//                   <td colSpan={21} className="text-center py-16 text-gray-400">
//                     No return data found
//                   </td>
//                 </tr>
//               ) : (
//                 rows.map((r, idx) => (
//                   <tr
//                     key={idx}
//                     className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
//                       idx % 2 === 0 ? "bg-white" : "bg-gray-50/40"
//                     }`}
//                   >
//                     <td className="px-3 py-2.5 whitespace-nowrap text-gray-500 text-[12px]">
//                       {new Date(r.date).toLocaleDateString("en-IN")}
//                     </td>
//                     <td className="px-3 py-2.5 whitespace-nowrap text-gray-700 text-[12px]">
//                       {r.beat_name}
//                     </td>
//                     <td className="px-3 py-2.5 whitespace-nowrap font-medium text-gray-800 text-[12px]">
//                       {r.outlet}
//                     </td>
//                     <td className="px-3 py-2.5 whitespace-nowrap font-mono text-[11px] text-gray-500">
//                       {r.outlet_code}
//                     </td>
//                     <td className="px-3 py-2.5 min-w-[200px] text-[12px]">
//                       <p className="font-medium text-indigo-600">{r.product}</p>
//                     </td>
//                     <td className="px-3 py-2.5 whitespace-nowrap">
//                       <span
//                         className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
//                           r.return_type === "Sales"
//                             ? "bg-blue-50 text-blue-700"
//                             : "bg-purple-50 text-purple-700"
//                         }`}
//                       >
//                         {r.return_type}
//                       </span>
//                     </td>

//                     {/* QTY */}
//                     <td className="px-3 py-2.5 text-center text-[12px] font-semibold text-red-600">
//                       {r.damage_qty}
//                     </td>
//                     <td className="px-3 py-2.5 text-center text-[12px] font-semibold text-orange-500">
//                       {r.expiry_qty}
//                     </td>
//                     <td className="px-3 py-2.5 text-center text-[12px] font-semibold text-green-600">
//                       {r.good_qty}
//                     </td>

//                     {/* SALES RETURN AMOUNTS */}
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-600 whitespace-nowrap">
//                       {fmt(r.sales_damage_amt_exc_tax)}
//                     </td>
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-600 whitespace-nowrap">
//                       {fmt(r.sales_expiry_amt_exc_tax)}
//                     </td>
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-600 whitespace-nowrap">
//                       {fmt(r.sales_good_amt_exc_tax)}
//                     </td>
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-red-600 whitespace-nowrap">
//                       {fmt(r.sales_damage_amt_inc_tax)}
//                     </td>
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-orange-500 whitespace-nowrap">
//                       {fmt(r.sales_expiry_amt_inc_tax)}
//                     </td>
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-green-600 whitespace-nowrap">
//                       {fmt(r.sales_good_amt_inc_tax)}
//                     </td>

//                     {/* PURCHASE RETURN AMOUNTS */}
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-500 whitespace-nowrap">
//                       {fmt(r.purchase_damage_amt_exc_tax)}
//                     </td>
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-500 whitespace-nowrap">
//                       {fmt(r.purchase_expiry_amt_exc_tax)}
//                     </td>
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-500 whitespace-nowrap">
//                       {fmt(r.purchase_good_amt_exc_tax)}
//                     </td>
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-purple-600 whitespace-nowrap">
//                       {fmt(r.purchase_damage_amt_inc_tax)}
//                     </td>
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-purple-500 whitespace-nowrap">
//                       {fmt(r.purchase_expiry_amt_inc_tax)}
//                     </td>
//                     <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-purple-700 whitespace-nowrap">
//                       {fmt(r.purchase_good_amt_inc_tax)}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>

//             {/* TFOOT — PAGE TOTALS */}
//             {rows.length > 0 && (
//               <tfoot>
//                 <tr className="bg-amber-50 border-t-2 border-indigo-200">
//                   <td
//                     colSpan={6}
//                     className="px-3 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500"
//                   >
//                     Page Total
//                   </td>

//                   {/* QTY TOTALS */}
//                   <td className="px-3 py-3 text-center font-bold text-red-600">
//                     {rows.reduce((s, r) => s + r.damage_qty, 0)}
//                   </td>
//                   <td className="px-3 py-3 text-center font-bold text-orange-500">
//                     {rows.reduce((s, r) => s + r.expiry_qty, 0)}
//                   </td>
//                   <td className="px-3 py-3 text-center font-bold text-green-600">
//                     {rows.reduce((s, r) => s + r.good_qty, 0)}
//                   </td>

//                   {/* SALES TOTALS */}
//                   <td className="px-3 py-3 text-right font-bold font-mono text-gray-700 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.sales_damage_amt_exc_tax, 0))}
//                   </td>
//                   <td className="px-3 py-3 text-right font-bold font-mono text-gray-700 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.sales_expiry_amt_exc_tax, 0))}
//                   </td>
//                   <td className="px-3 py-3 text-right font-bold font-mono text-gray-700 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.sales_good_amt_exc_tax, 0))}
//                   </td>
//                   <td className="px-3 py-3 text-right font-bold font-mono text-red-600 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.sales_damage_amt_inc_tax, 0))}
//                   </td>
//                   <td className="px-3 py-3 text-right font-bold font-mono text-orange-500 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.sales_expiry_amt_inc_tax, 0))}
//                   </td>
//                   <td className="px-3 py-3 text-right font-bold font-mono text-green-600 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.sales_good_amt_inc_tax, 0))}
//                   </td>

//                   {/* PURCHASE TOTALS */}
//                   <td className="px-3 py-3 text-right font-bold font-mono text-gray-600 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.purchase_damage_amt_exc_tax, 0))}
//                   </td>
//                   <td className="px-3 py-3 text-right font-bold font-mono text-gray-600 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.purchase_expiry_amt_exc_tax, 0))}
//                   </td>
//                   <td className="px-3 py-3 text-right font-bold font-mono text-gray-600 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.purchase_good_amt_exc_tax, 0))}
//                   </td>
//                   <td className="px-3 py-3 text-right font-bold font-mono text-purple-600 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.purchase_damage_amt_inc_tax, 0))}
//                   </td>
//                   <td className="px-3 py-3 text-right font-bold font-mono text-purple-500 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.purchase_expiry_amt_inc_tax, 0))}
//                   </td>
//                   <td className="px-3 py-3 text-right font-bold font-mono text-purple-700 whitespace-nowrap text-[12px]">
//                     {fmt(rows.reduce((s, r) => s + r.purchase_good_amt_inc_tax, 0))}
//                   </td>
//                 </tr>
//               </tfoot>
//             )}
//           </table>
//         </div>

//         {/* PAGINATION */}
//         <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
//           <p className="text-xs text-gray-400">
//             Showing {rows.length} of {pagination?.total_records || 0} rows
//           </p>
//           <div className="flex items-center gap-1">
//             <button
//               disabled={offset === 0}
//               onClick={() => setOffset(Math.max(0, offset - limit))}
//               className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40"
//             >
//               <ChevronLeft size={15} />
//             </button>
//             <button
//               disabled={rows.length < limit}
//               onClick={() => setOffset(offset + limit)}
//               className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40"
//             >
//               <ChevronRight size={15} />
//             </button>
//           </div>
//         </div>
//       </div>

//     </div>
//   )
// }



"use client"

import { useEffect, useState, useMemo } from "react"
import { api } from "../../lib/api"
import ExcelJS from "exceljs"
import { saveAs } from "file-saver"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts"

import {
  Search,
  ChevronLeft,
  ChevronRight,
  IndianRupee,
  Package,
  RotateCcw,
  AlertTriangle,
  Clock,
  CheckCircle,
  FileText,
  FileSpreadsheet
} from "lucide-react"

/* =====================================================
   TYPES
===================================================== */

interface ReturnRow {
  date: string
  beat_name: string
  outlet: string
  outlet_code: string
  product: string
  return_type: "Sales" | "Purchase"
  damage_qty: number
  expiry_qty: number
  good_qty: number
  // Sales return amounts
  sales_damage_amt_exc_tax: number
  sales_expiry_amt_exc_tax: number
  sales_good_amt_exc_tax: number
  sales_damage_amt_inc_tax: number
  sales_expiry_amt_inc_tax: number
  sales_good_amt_inc_tax: number
  // Purchase return amounts
  purchase_damage_amt_exc_tax: number
  purchase_expiry_amt_exc_tax: number
  purchase_good_amt_exc_tax: number
  purchase_damage_amt_inc_tax: number
  purchase_expiry_amt_inc_tax: number
  purchase_good_amt_inc_tax: number
}

interface ReturnSummary {
  total_damage_qty: number
  total_expiry_qty: number
  total_good_qty: number
  total_sales_return_inc_tax: number
  total_purchase_return_inc_tax: number
  total_records: number
}

interface Pagination {
  total_records: number
  limit: number
  offset: number
}

interface ReturnResponse {
  summary: ReturnSummary
  rows: ReturnRow[]
  pagination: Pagination
}

/* =====================================================
   HELPERS
===================================================== */

const fmt = (n: number) => "₹" + n.toLocaleString("en-IN")

const HEADERS = [
  "Date",
  "Beat Name",
  "Outlet",
  "Outlet Code",
  "Product",
  "Return Type",
  "Damage Qty",
  "Expiry Qty",
  "Good Qty",
  // Sales
  "Sales Damage Amt (Exc Tax)",
  "Sales Expiry Amt (Exc Tax)",
  "Sales Good Amt (Exc Tax)",
  "Sales Damage Amt (Inc Tax)",
  "Sales Expiry Amt (Inc Tax)",
  "Sales Good Amt (Inc Tax)",
  // Purchase
  "Purchase Damage Amt (Exc Tax)",
  "Purchase Expiry Amt (Exc Tax)",
  "Purchase Good Amt (Exc Tax)",
  "Purchase Damage Amt (Inc Tax)",
  "Purchase Expiry Amt (Inc Tax)",
  "Purchase Good Amt (Inc Tax)"
]

const rowToArray = (r: ReturnRow) => [
  new Date(r.date).toLocaleDateString("en-IN"),
  r.beat_name,
  r.outlet,
  r.outlet_code,
  r.product,
  r.return_type,
  r.damage_qty,
  r.expiry_qty,
  r.good_qty,
  r.sales_damage_amt_exc_tax,
  r.sales_expiry_amt_exc_tax,
  r.sales_good_amt_exc_tax,
  r.sales_damage_amt_inc_tax,
  r.sales_expiry_amt_inc_tax,
  r.sales_good_amt_inc_tax,
  r.purchase_damage_amt_exc_tax,
  r.purchase_expiry_amt_exc_tax,
  r.purchase_good_amt_exc_tax,
  r.purchase_damage_amt_inc_tax,
  r.purchase_expiry_amt_inc_tax,
  r.purchase_good_amt_inc_tax
]

const timestamp = () =>
  new Date()
    .toISOString()
    .slice(0, 16)
    .replace("T", "_")
    .replace(":", "-")

/* =====================================================
   PAGE
===================================================== */

export default function ReturnReportPage() {

  /* =====================================================
     STATES
  ===================================================== */

  const [loading, setLoading] = useState(true)
  const [rows, setRows] = useState<ReturnRow[]>([])
  const [summary, setSummary] = useState<ReturnSummary | null>(null)
  const [pagination, setPagination] = useState<Pagination | null>(null)
  const [search, setSearch] = useState("")
  const [beat, setBeat] = useState("")
  const [outlet, setOutlet] = useState("")
  const [returnType, setReturnType] = useState("")
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")
  const [offset, setOffset] = useState(0)

  const limit = 20

  /* =====================================================
     API CALL
  ===================================================== */

  const fetchReport = async () => {
    setLoading(true)
    try {
      const params: any = { limit, offset }
      if (search) params.search = search
      if (beat) params.beat = beat
      if (outlet) params.outlet = outlet
      if (returnType) params.return_type = returnType
      if (fromDate) params.from_date = fromDate
      if (toDate) params.to_date = toDate

      const res = await api.get("/reports/return-report", { params })
      const data: ReturnResponse = res.data

      setRows(data.rows || [])
      setSummary(data.summary)
      setPagination(data.pagination)
    } catch (err) {
      console.error("Failed to fetch return report", err)
    } finally {
      setLoading(false)
    }
  }

  /* =====================================================
     EFFECT
  ===================================================== */

  useEffect(() => {
    fetchReport()
  }, [offset])

  /* =====================================================
     CHART DATA
  ===================================================== */

  // Bar chart: Qty breakdown by return type (Damage / Expiry / Good)
  const qtyByType = useMemo(() => {
    const sales = { type: "Sales", damage: 0, expiry: 0, good: 0 }
    const purchase = { type: "Purchase", damage: 0, expiry: 0, good: 0 }
    rows.forEach((r) => {
      const target = r.return_type === "Sales" ? sales : purchase
      target.damage += r.damage_qty
      target.expiry += r.expiry_qty
      target.good += r.good_qty
    })
    return [sales, purchase]
  }, [rows])

  // Bar chart: Top 6 outlets by total return value (inc tax, sales + purchase)
  const topOutlets = useMemo(() => {
    const map: Record<string, number> = {}
    rows.forEach((r) => {
      const name = r.outlet || "Unknown"
      const total =
        r.sales_damage_amt_inc_tax +
        r.sales_expiry_amt_inc_tax +
        r.sales_good_amt_inc_tax +
        r.purchase_damage_amt_inc_tax +
        r.purchase_expiry_amt_inc_tax +
        r.purchase_good_amt_inc_tax
      map[name] = (map[name] || 0) + total
    })
    return Object.entries(map)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6)
      .map(([outlet, value]) => ({ outlet, value }))
  }, [rows])

  /* =====================================================
     TOOLTIP FORMATTER
  ===================================================== */

  const chartTooltipFmt = (value: number) =>
    "₹" + value.toLocaleString("en-IN")

  /* =====================================================
     EXPORT — CSV
  ===================================================== */

  const exportCSV = () => {
    if (rows.length === 0) return

    const csvContent = [
      HEADERS.join(","),
      ...rows.map((r) =>
        rowToArray(r)
          .map((v) =>
            typeof v === "string" && (v.includes(",") || v.includes("\n"))
              ? `"${v.replace(/"/g, '""')}"`
              : v
          )
          .join(",")
      )
    ].join("\n")

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;"
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.setAttribute("download", `return_report_${timestamp()}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  /* =====================================================
     EXPORT — XLSX
  ===================================================== */

  const exportXLSX = async () => {
    if (rows.length === 0) return

    const workbook = new ExcelJS.Workbook()

    /* =========================
       RETURN DATA
    ========================= */

    const worksheet =
      workbook.addWorksheet("Return Data")

    worksheet.views = [
      {
        state: "frozen",
        ySplit: 1,
      },
    ]

    worksheet.addRow(HEADERS)

    rows.forEach((r) => {
      worksheet.addRow(rowToArray(r))
    })

    const headerRow = worksheet.getRow(1)

    headerRow.font = {
      bold: true,
      color: { argb: "FFFFFFFF" },
    }

    headerRow.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF4F46E5" },
    }

    worksheet.columns.forEach((column) => {
      let maxLength = 20

      column.eachCell?.(
        { includeEmpty: true },
        (cell) => {
          const len = cell.value
            ? cell.value.toString().length
            : 10

          if (len > maxLength) {
            maxLength = len
          }
        }
      )

      column.width = maxLength + 3
    })

    /* =========================
       SUMMARY
    ========================= */

    const summarySheet =
      workbook.addWorksheet("Summary")

    summarySheet.addRow([
      "Metric",
      "Value",
    ])

    summarySheet.addRow([
      "Total Damage Qty",
      summary?.total_damage_qty ?? 0,
    ])

    summarySheet.addRow([
      "Total Expiry Qty",
      summary?.total_expiry_qty ?? 0,
    ])

    summarySheet.addRow([
      "Total Good Qty",
      summary?.total_good_qty ?? 0,
    ])

    summarySheet.addRow([
      "Sales Return Value",
      summary?.total_sales_return_inc_tax ?? 0,
    ])

    summarySheet.addRow([
      "Purchase Return Value",
      summary?.total_purchase_return_inc_tax ?? 0,
    ])

    summarySheet.addRow([
      "Total Records",
      summary?.total_records ?? 0,
    ])

    const summaryHeader =
      summarySheet.getRow(1)

    summaryHeader.font = {
      bold: true,
      color: { argb: "FFFFFFFF" },
    }

    summaryHeader.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF059669" },
    }

    /* =========================
       ANALYTICS
    ========================= */

    const analyticsSheet =
      workbook.addWorksheet("Analytics")

    analyticsSheet.addRow([
      "Outlet",
      "Return Value",
    ])

    topOutlets.forEach((item) => {
      analyticsSheet.addRow([
        item.outlet,
        item.value,
      ])
    })

    /* =========================
       DOWNLOAD
    ========================= */

    const buffer =
      await workbook.xlsx.writeBuffer()

    saveAs(
      new Blob([buffer]),
      `return_report_${timestamp()}.xlsx`
    )
  }

  /* =====================================================
     LOADING
  ===================================================== */

  if (loading && !summary) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 font-medium">
            Loading return report...
          </p>
        </div>
      </div>
    )
  }

  /* =====================================================
     HELPERS — per-row totals
  ===================================================== */

  const salesTotalIncTax = (r: ReturnRow) =>
    r.sales_damage_amt_inc_tax +
    r.sales_expiry_amt_inc_tax +
    r.sales_good_amt_inc_tax

  const purchaseTotalIncTax = (r: ReturnRow) =>
    r.purchase_damage_amt_inc_tax +
    r.purchase_expiry_amt_inc_tax +
    r.purchase_good_amt_inc_tax

  /* =====================================================
     UI
  ===================================================== */

  return (
    <div
      className="min-h-screen bg-gray-50 p-6 space-y-5"
      style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
    >

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
            Return Report
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Sales &amp; purchase return analytics dashboard
          </p>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          {
            label: "Damage Qty",
            value: summary?.total_damage_qty ?? 0,
            sub: "damaged units returned",
            icon: AlertTriangle,
            accent: "bg-red-50",
            iconColor: "text-red-500"
          },
          {
            label: "Expiry Qty",
            value: summary?.total_expiry_qty ?? 0,
            sub: "expired units returned",
            icon: Clock,
            accent: "bg-orange-50",
            iconColor: "text-orange-500"
          },
          {
            label: "Good Qty",
            value: summary?.total_good_qty ?? 0,
            sub: "good units returned",
            icon: CheckCircle,
            accent: "bg-green-50",
            iconColor: "text-green-600"
          },
          {
            label: "Sales Return",
            value: fmt(summary?.total_sales_return_inc_tax ?? 0),
            sub: "inc. tax",
            icon: RotateCcw,
            accent: "bg-indigo-50",
            iconColor: "text-indigo-600"
          },
          {
            label: "Purchase Return",
            value: fmt(summary?.total_purchase_return_inc_tax ?? 0),
            sub: "inc. tax",
            icon: IndianRupee,
            accent: "bg-purple-50",
            iconColor: "text-purple-600"
          }
        ].map((s) => {
          const Icon = s.icon
          return (
            <div
              key={s.label}
              className="bg-white border border-gray-100 rounded-xl px-4 py-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">
                    {s.label}
                  </p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {s.value}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl ${s.accent} flex items-center justify-center`}>
                  <Icon size={18} className={s.iconColor} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* FILTERS */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-wrap gap-3">

        {/* SEARCH */}
        <div className="relative flex-1 min-w-[220px]">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search outlet, beat, product..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
        </div>

        {/* BEAT */}
        <input
          value={beat}
          onChange={(e) => setBeat(e.target.value)}
          placeholder="Beat Name"
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        {/* OUTLET */}
        <input
          value={outlet}
          onChange={(e) => setOutlet(e.target.value)}
          placeholder="Outlet"
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        {/* RETURN TYPE */}
        <select
          value={returnType}
          onChange={(e) => setReturnType(e.target.value)}
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700"
        >
          <option value="">All Types</option>
          <option value="Sales">Sales Return</option>
          <option value="Purchase">Purchase Return</option>
        </select>

        {/* DATE RANGE */}
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        {/* APPLY */}
        <button
          onClick={() => { setOffset(0); fetchReport() }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium"
        >
          Apply Filters
        </button>

        <div className="w-px bg-gray-200 self-stretch" />

        {/* EXPORT CSV */}
        <button
          onClick={exportCSV}
          disabled={rows.length === 0}
          title="Download as CSV"
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <FileText size={15} />
          Export CSV
        </button>

        {/* EXPORT XLSX */}
        <button
          onClick={exportXLSX}
          disabled={rows.length === 0}
          title="Download as Excel workbook with Summary sheet"
          className="flex items-center gap-2 bg-green-700 hover:bg-green-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <FileSpreadsheet size={15} />
          Export Excel
        </button>

      </div>

      {/* CHARTS */}
      {rows.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* BAR: Qty Breakdown — Damage / Expiry / Good by Return Type */}
          <div className="bg-white border border-gray-100 rounded-xl p-5">
            <p className="text-[13px] font-semibold text-gray-700 mb-1">
              Quantity Breakdown
            </p>
            <p className="text-[11px] text-gray-400 mb-4">
              Damage / Expiry / Good units by return type
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={qtyByType}
                margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
                barSize={28}
              >
                <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" vertical={false} />
                <XAxis
                  dataKey="type"
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  width={40}
                />
                <Tooltip
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="damage" fill="#ef4444" radius={[4, 4, 0, 0]} name="Damage" />
                <Bar dataKey="expiry" fill="#f97316" radius={[4, 4, 0, 0]} name="Expiry" />
                <Bar dataKey="good" fill="#22c55e" radius={[4, 4, 0, 0]} name="Good" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* BAR: Top Outlets by Return Value */}
          <div className="bg-white border border-gray-100 rounded-xl p-5">
            <p className="text-[13px] font-semibold text-gray-700 mb-1">
              Top Outlets by Return Value
            </p>
            <p className="text-[11px] text-gray-400 mb-4">
              Total return value (inc. tax) — sales + purchase
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={topOutlets}
                margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
                barSize={32}
              >
                <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" vertical={false} />
                <XAxis
                  dataKey="outlet"
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  tickFormatter={(v: string) => v.length > 12 ? v.slice(0, 12) + "…" : v}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) =>
                    v >= 100000 ? "₹" + (v / 100000).toFixed(1) + "L"
                      : v >= 1000 ? "₹" + (v / 1000).toFixed(0) + "k"
                      : "₹" + v
                  }
                  width={56}
                />
                <Tooltip
                  formatter={chartTooltipFmt}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
                />
                <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} name="Return Value" />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>
      )}

      {/* TABLE */}
      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              {/* ── Group header row ── */}
              <tr className="bg-indigo-700">
                <th colSpan={6} className="px-4 py-2 text-left text-[11px] font-bold text-white/80 border-r border-indigo-500">
                  &nbsp;
                </th>
                <th colSpan={3} className="px-4 py-2 text-center text-[11px] font-bold text-white/80 border-r border-indigo-500">
                  Quantity
                </th>
                <th colSpan={6} className="px-4 py-2 text-center text-[11px] font-bold text-white/80 border-r border-indigo-500 bg-indigo-600">
                  Sales Return Amounts
                </th>
                <th colSpan={6} className="px-4 py-2 text-center text-[11px] font-bold text-white/80 bg-purple-600">
                  Purchase Return Amounts
                </th>
              </tr>

              {/* ── Column header row ── */}
              <tr className="bg-indigo-600">
                {[
                  "Date",
                  "Beat Name",
                  "Outlet",
                  "Outlet Code",
                  "Product",
                  "Return Type",
                  // qty
                  "Damage Qty",
                  "Expiry Qty",
                  "Good Qty",
                  // sales
                  "Dmg Amt (Exc Tax)",
                  "Exp Amt (Exc Tax)",
                  "Good Amt (Exc Tax)",
                  "Dmg Amt (Inc Tax)",
                  "Exp Amt (Inc Tax)",
                  "Good Amt (Inc Tax)",
                  // purchase
                  "Dmg Amt (Exc Tax)",
                  "Exp Amt (Exc Tax)",
                  "Good Amt (Exc Tax)",
                  "Dmg Amt (Inc Tax)",
                  "Exp Amt (Inc Tax)",
                  "Good Amt (Inc Tax)"
                ].map((col, i) => (
                  <th
                    key={i}
                    className="px-3 py-2.5 text-left text-[11px] font-bold text-white whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={21} className="text-center py-16 text-gray-400">
                    No return data found
                  </td>
                </tr>
              ) : (
                rows.map((r, idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
                      idx % 2 === 0 ? "bg-white" : "bg-gray-50/40"
                    }`}
                  >
                    <td className="px-3 py-2.5 whitespace-nowrap text-gray-500 text-[12px]">
                      {new Date(r.date).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap text-gray-700 text-[12px]">
                      {r.beat_name}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap font-medium text-gray-800 text-[12px]">
                      {r.outlet}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap font-mono text-[11px] text-gray-500">
                      {r.outlet_code}
                    </td>
                    <td className="px-3 py-2.5 min-w-[200px] text-[12px]">
                      <p className="font-medium text-indigo-600">{r.product}</p>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          r.return_type === "Sales"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-purple-50 text-purple-700"
                        }`}
                      >
                        {r.return_type}
                      </span>
                    </td>

                    {/* QTY */}
                    <td className="px-3 py-2.5 text-center text-[12px] font-semibold text-red-600">
                      {r.damage_qty}
                    </td>
                    <td className="px-3 py-2.5 text-center text-[12px] font-semibold text-orange-500">
                      {r.expiry_qty}
                    </td>
                    <td className="px-3 py-2.5 text-center text-[12px] font-semibold text-green-600">
                      {r.good_qty}
                    </td>

                    {/* SALES RETURN AMOUNTS */}
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-600 whitespace-nowrap">
                      {fmt(r.sales_damage_amt_exc_tax)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-600 whitespace-nowrap">
                      {fmt(r.sales_expiry_amt_exc_tax)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-600 whitespace-nowrap">
                      {fmt(r.sales_good_amt_exc_tax)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-red-600 whitespace-nowrap">
                      {fmt(r.sales_damage_amt_inc_tax)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-orange-500 whitespace-nowrap">
                      {fmt(r.sales_expiry_amt_inc_tax)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-green-600 whitespace-nowrap">
                      {fmt(r.sales_good_amt_inc_tax)}
                    </td>

                    {/* PURCHASE RETURN AMOUNTS */}
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-500 whitespace-nowrap">
                      {fmt(r.purchase_damage_amt_exc_tax)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-500 whitespace-nowrap">
                      {fmt(r.purchase_expiry_amt_exc_tax)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] text-gray-500 whitespace-nowrap">
                      {fmt(r.purchase_good_amt_exc_tax)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-purple-600 whitespace-nowrap">
                      {fmt(r.purchase_damage_amt_inc_tax)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-purple-500 whitespace-nowrap">
                      {fmt(r.purchase_expiry_amt_inc_tax)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-[12px] font-semibold text-purple-700 whitespace-nowrap">
                      {fmt(r.purchase_good_amt_inc_tax)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>

            {/* TFOOT — PAGE TOTALS */}
            {rows.length > 0 && (
              <tfoot>
                <tr className="bg-amber-50 border-t-2 border-indigo-200">
                  <td
                    colSpan={6}
                    className="px-3 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500"
                  >
                    Page Total
                  </td>

                  {/* QTY TOTALS */}
                  <td className="px-3 py-3 text-center font-bold text-red-600">
                    {rows.reduce((s, r) => s + r.damage_qty, 0)}
                  </td>
                  <td className="px-3 py-3 text-center font-bold text-orange-500">
                    {rows.reduce((s, r) => s + r.expiry_qty, 0)}
                  </td>
                  <td className="px-3 py-3 text-center font-bold text-green-600">
                    {rows.reduce((s, r) => s + r.good_qty, 0)}
                  </td>

                  {/* SALES TOTALS */}
                  <td className="px-3 py-3 text-right font-bold font-mono text-gray-700 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.sales_damage_amt_exc_tax, 0))}
                  </td>
                  <td className="px-3 py-3 text-right font-bold font-mono text-gray-700 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.sales_expiry_amt_exc_tax, 0))}
                  </td>
                  <td className="px-3 py-3 text-right font-bold font-mono text-gray-700 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.sales_good_amt_exc_tax, 0))}
                  </td>
                  <td className="px-3 py-3 text-right font-bold font-mono text-red-600 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.sales_damage_amt_inc_tax, 0))}
                  </td>
                  <td className="px-3 py-3 text-right font-bold font-mono text-orange-500 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.sales_expiry_amt_inc_tax, 0))}
                  </td>
                  <td className="px-3 py-3 text-right font-bold font-mono text-green-600 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.sales_good_amt_inc_tax, 0))}
                  </td>

                  {/* PURCHASE TOTALS */}
                  <td className="px-3 py-3 text-right font-bold font-mono text-gray-600 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.purchase_damage_amt_exc_tax, 0))}
                  </td>
                  <td className="px-3 py-3 text-right font-bold font-mono text-gray-600 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.purchase_expiry_amt_exc_tax, 0))}
                  </td>
                  <td className="px-3 py-3 text-right font-bold font-mono text-gray-600 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.purchase_good_amt_exc_tax, 0))}
                  </td>
                  <td className="px-3 py-3 text-right font-bold font-mono text-purple-600 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.purchase_damage_amt_inc_tax, 0))}
                  </td>
                  <td className="px-3 py-3 text-right font-bold font-mono text-purple-500 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.purchase_expiry_amt_inc_tax, 0))}
                  </td>
                  <td className="px-3 py-3 text-right font-bold font-mono text-purple-700 whitespace-nowrap text-[12px]">
                    {fmt(rows.reduce((s, r) => s + r.purchase_good_amt_inc_tax, 0))}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            Showing {rows.length} of {pagination?.total_records || 0} rows
          </p>
          <div className="flex items-center gap-1">
            <button
              disabled={offset === 0}
              onClick={() => setOffset(Math.max(0, offset - limit))}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              disabled={rows.length < limit}
              onClick={() => setOffset(offset + limit)}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}