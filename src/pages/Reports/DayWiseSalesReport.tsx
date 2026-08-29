// // v1


// "use client"
// import axios from "axios"
// import { useEffect, useState, useMemo } from "react"
// import ExcelJS from "exceljs"
// import { saveAs } from "file-saver"
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts"
// import {
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   IndianRupee,
//   ShoppingCart,
//   TrendingDown,
//   Wallet,
//   FileText,
//   FileSpreadsheet,
// } from "lucide-react"

// /* =====================================================
//    TYPES
// ===================================================== */

// interface MetricCell {
//   count: number
//   amount: number
// }

// interface DayWiseRow {
//   date: string
//   total_count: number
//   sales_invoice:          MetricCell
//   sales_returns:          MetricCell
//   sales_credit:           MetricCell
//   total_collections:      MetricCell
//   cumulative_collection:  MetricCell
//   past_collection:        MetricCell
//   cash:                   MetricCell
//   bank_transfer:          MetricCell
//   cheque_settlement:      MetricCell
//   cheque_received:        MetricCell
//   cheque_deposited:       MetricCell
//   cheque_cleared:         MetricCell
//   cheque_bounced:         MetricCell
//   return_good:            MetricCell
//   return_expiry:          MetricCell
//   return_damage:          MetricCell
//   return_qc:              MetricCell
//   p2p:                    MetricCell
//   purchase_invoice:       MetricCell
//   purchase_return:        MetricCell
//   purchase_payment:       MetricCell
//   expense:                MetricCell
//   credit_note:            MetricCell
//   debit_note:             MetricCell
// }

// /* =====================================================
//    METRIC COLUMN CONFIG
// ===================================================== */

// const METRIC_COLS: {
//   key: keyof Omit<DayWiseRow, "date" | "total_count">
//   label: string
//   group: string
//   groupColor: string
//   groupBg: string
// }[] = [
//   { key: "sales_invoice",         label: "Sales Invoice",         group: "Sales",      groupColor: "#4f46e5", groupBg: "#eef2ff" },
//   { key: "sales_returns",         label: "Sales Returns",         group: "Sales",      groupColor: "#4f46e5", groupBg: "#eef2ff" },
//   { key: "sales_credit",          label: "Sales Credit",          group: "Sales",      groupColor: "#4f46e5", groupBg: "#eef2ff" },
//   { key: "total_collections",     label: "Total Collections",     group: "Collection", groupColor: "#059669", groupBg: "#ecfdf5" },
//   { key: "cumulative_collection", label: "Cumulative Collection", group: "Collection", groupColor: "#059669", groupBg: "#ecfdf5" },
//   { key: "past_collection",       label: "Past Collection",       group: "Collection", groupColor: "#059669", groupBg: "#ecfdf5" },
//   { key: "cash",                  label: "Cash",                  group: "Collection", groupColor: "#059669", groupBg: "#ecfdf5" },
//   { key: "bank_transfer",         label: "Bank Transfer",         group: "Collection", groupColor: "#059669", groupBg: "#ecfdf5" },
//   { key: "cheque_settlement",     label: "Cheque Settlement",     group: "Cheque",     groupColor: "#d97706", groupBg: "#fffbeb" },
//   { key: "cheque_received",       label: "Cheque Received",       group: "Cheque",     groupColor: "#d97706", groupBg: "#fffbeb" },
//   { key: "cheque_deposited",      label: "Cheque Deposited",      group: "Cheque",     groupColor: "#d97706", groupBg: "#fffbeb" },
//   { key: "cheque_cleared",        label: "Cheque Cleared",        group: "Cheque",     groupColor: "#d97706", groupBg: "#fffbeb" },
//   { key: "cheque_bounced",        label: "Cheque Bounced",        group: "Cheque",     groupColor: "#d97706", groupBg: "#fffbeb" },
//   { key: "return_good",           label: "Return Good",           group: "Returns",    groupColor: "#e11d48", groupBg: "#fff1f2" },
//   { key: "return_expiry",         label: "Return Expiry",         group: "Returns",    groupColor: "#e11d48", groupBg: "#fff1f2" },
//   { key: "return_damage",         label: "Return Damage",         group: "Returns",    groupColor: "#e11d48", groupBg: "#fff1f2" },
//   { key: "return_qc",             label: "Return QC",             group: "Returns",    groupColor: "#e11d48", groupBg: "#fff1f2" },
//   { key: "p2p",                   label: "P2P",                   group: "Purchase",   groupColor: "#7c3aed", groupBg: "#f5f3ff" },
//   { key: "purchase_invoice",      label: "Purchase Invoice",      group: "Purchase",   groupColor: "#7c3aed", groupBg: "#f5f3ff" },
//   { key: "purchase_return",       label: "Purchase Return",       group: "Purchase",   groupColor: "#7c3aed", groupBg: "#f5f3ff" },
//   { key: "purchase_payment",      label: "Purchase Payment",      group: "Purchase",   groupColor: "#7c3aed", groupBg: "#f5f3ff" },
//   { key: "expense",               label: "Expense",               group: "Others",     groupColor: "#0891b2", groupBg: "#ecfeff" },
//   { key: "credit_note",           label: "Credit Note",           group: "Others",     groupColor: "#0891b2", groupBg: "#ecfeff" },
//   { key: "debit_note",            label: "Debit Note",            group: "Others",     groupColor: "#0891b2", groupBg: "#ecfeff" },
// ]

// /* =====================================================
//    HELPERS
// ===================================================== */

// const fmt = (n: number) =>
//   "₹" + Number(n || 0).toLocaleString("en-IN", {
//     minimumFractionDigits: 2, maximumFractionDigits: 2,
//   })

// const fmtShort = (n: number) => {
//   if (n >= 10000000) return "₹" + (n / 10000000).toFixed(1) + "Cr"
//   if (n >= 100000)   return "₹" + (n / 100000).toFixed(1) + "L"
//   if (n >= 1000)     return "₹" + (n / 1000).toFixed(1) + "k"
//   return "₹" + n.toFixed(0)
// }

// const fmtDate = (iso: string) =>
//   new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })

// const todayISO    = () => new Date().toISOString().split("T")[0]
// const sevenAgoISO = () => {
//   const d = new Date(); d.setDate(d.getDate() - 6)
//   return d.toISOString().split("T")[0]
// }
// const timestamp = () =>
//   new Date().toISOString().slice(0, 16).replace("T", "_").replace(":", "-")

// /* =====================================================
//    EXPORT HELPERS
// ===================================================== */

// const buildHeaders = () => [
//   "Date", "Total Count",
//   ...METRIC_COLS.flatMap(m => [`${m.label} Count`, `${m.label} Amount`]),
// ]

// const rowToArr = (r: DayWiseRow) => [
//   fmtDate(r.date),
//   r.total_count,
//   ...METRIC_COLS.flatMap(m => {
//     const c = r[m.key] as MetricCell
//     return [c.count, c.amount.toFixed(2)]
//   }),
// ]

// const doExportCSV = (rows: DayWiseRow[]) => {
//   if (!rows.length) return
//   const lines = [
//     buildHeaders().join(","),
//     ...rows.map(r =>
//       rowToArr(r).map(v =>
//         typeof v === "string" && (v.includes(",") || v.includes("\n"))
//           ? `"${v.replace(/"/g, '""')}"` : v
//       ).join(",")
//     ),
//   ]
//   const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" })
//   const a = document.createElement("a")
//   a.href = URL.createObjectURL(blob)
//   a.download = `daywise_report_${timestamp()}.csv`
//   document.body.appendChild(a); a.click(); document.body.removeChild(a)
// }

// const doExportXLSX = async (
//   rows: DayWiseRow[],
//   summary: {
//     totalSales: number
//     totalCollections: number
//     totalPurchase: number
//     totalExpense: number
//     totalCount: number
//   }
// ) => {
//   if (!rows.length) return

//   const workbook = new ExcelJS.Workbook()

//   /* =========================
//      DAY WISE DATA
//   ========================= */

//   const worksheet =
//     workbook.addWorksheet("Day Wise Data")

//   const headers = buildHeaders()

//   worksheet.addRow(headers)

//   rows.forEach((r) => {
//     worksheet.addRow(rowToArr(r))
//   })

//   const grandRow = [
//     "GRAND TOTAL",
//     rows.reduce((s, r) => s + r.total_count, 0),
//     ...METRIC_COLS.flatMap((m) => [
//       rows.reduce(
//         (s, r) => s + (r[m.key] as MetricCell).count,
//         0
//       ),
//       rows
//         .reduce(
//           (s, r) => s + (r[m.key] as MetricCell).amount,
//           0
//         )
//         .toFixed(2),
//     ]),
//   ]

//   worksheet.addRow(grandRow)

//   const headerRow = worksheet.getRow(1)

//   headerRow.font = {
//     bold: true,
//     color: { argb: "FFFFFFFF" },
//   }

//   headerRow.fill = {
//     type: "pattern",
//     pattern: "solid",
//     fgColor: { argb: "FF4F46E5" },
//   }

//   worksheet.columns.forEach((column) => {
//     let maxLength = 18

//     column.eachCell?.(
//       { includeEmpty: true },
//       (cell) => {
//         const len = cell.value
//           ? cell.value.toString().length
//           : 10

//         if (len > maxLength) {
//           maxLength = len
//         }
//       }
//     )

//     column.width = maxLength + 2
//   })

//   /* =========================
//      SUMMARY
//   ========================= */

//   const summarySheet =
//     workbook.addWorksheet("Summary")

//   summarySheet.addRow([
//     "Day Wise Report Summary",
//   ])

//   summarySheet.addRow([
//     "Generated At",
//     new Date().toLocaleString("en-IN"),
//   ])

//   summarySheet.addRow([])

//   summarySheet.addRow([
//     "Metric",
//     "Value",
//   ])

//   summarySheet.addRow([
//     "Total Sales (₹)",
//     summary.totalSales,
//   ])

//   summarySheet.addRow([
//     "Total Collections (₹)",
//     summary.totalCollections,
//   ])

//   summarySheet.addRow([
//     "Total Purchase (₹)",
//     summary.totalPurchase,
//   ])

//   summarySheet.addRow([
//     "Total Expense (₹)",
//     summary.totalExpense,
//   ])

//   summarySheet.addRow([
//     "Total Invoice Count",
//     summary.totalCount,
//   ])

//   const buffer =
//     await workbook.xlsx.writeBuffer()

//   saveAs(
//     new Blob([buffer]),
//     `daywise_report_${timestamp()}.xlsx`
//   )
// }

// /* =====================================================
//    PAGE
// ===================================================== */

// export default function DayWiseReport() {
//   const [loading, setLoading]   = useState(false)
//   const [rows, setRows]         = useState<DayWiseRow[]>([])
//   const [fromDate, setFromDate] = useState(sevenAgoISO())
//   const [toDate, setToDate]     = useState(todayISO())
//   const [search, setSearch]     = useState("")
//   const [offset, setOffset]     = useState(0)
//   const limit = 20

//   /* ── FETCH ── */
//   const fetchReport = async () => {
//     setLoading(true)
//     try {
//       // ── REAL API ──────────────────────────────────────────
//       // const res = await api.get("/reports/daywise-report", {
//       //   params: { from_date: fromDate, to_date: toDate }
//       // })
//       // setRows(res.data || [])
//       // setOffset(0)

//       // TODO: Remove the line below once backend is connected
//       const res = await axios.get(
//         "http://127.0.0.1:8000/reports/daywise-report",
//         {
//           params: {
//             from_date: fromDate,
//             to_date: toDate,
//           },
//         }
//       )

//       setRows(res.data || [])
//       setOffset(0)
//     } catch (err) {
//       console.error("Failed to fetch day wise report", err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => { fetchReport() }, [])

//   /* ── SEARCH FILTER (by date string) ── */
//   const filtered = useMemo(() =>
//     rows.filter(r => fmtDate(r.date).toLowerCase().includes(search.toLowerCase())),
//   [rows, search])

//   /* ── PAGED ── */
//   const paged = useMemo(() => filtered.slice(offset, offset + limit), [filtered, offset])

//   /* ── KPI SUMMARY ── */
//   const totalSales       = useMemo(() => filtered.reduce((s, r) => s + r.sales_invoice.amount, 0),       [filtered])
//   const totalCollections = useMemo(() => filtered.reduce((s, r) => s + r.total_collections.amount, 0),   [filtered])
//   const totalPurchase    = useMemo(() => filtered.reduce((s, r) => s + r.purchase_invoice.amount, 0),    [filtered])
//   const totalExpense     = useMemo(() => filtered.reduce((s, r) => s + r.expense.amount, 0),             [filtered])
//   const totalCount       = useMemo(() => filtered.reduce((s, r) => s + r.total_count, 0),                [filtered])

//   /* ── CHART: Sales trend ── */
//   const salesByDate = useMemo(() =>
//     filtered.map(r => ({
//       date:  new Date(r.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
//       sales: r.sales_invoice.amount,
//     })),
//   [filtered])

//   /* ── CHART: Top collection days ── */
//   const topDays = useMemo(() =>
//     [...filtered]
//       .sort((a, b) => b.total_collections.amount - a.total_collections.amount)
//       .slice(0, 6)
//       .map(r => ({
//         date:        new Date(r.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
//         collections: r.total_collections.amount,
//       })),
//   [filtered])

//   const chartTooltipFmt = (v: number) => fmt(v)

//   /* ── PAGE TOTALS (tfoot) ── */
//   const pageTotals = useMemo(() => {
//     const t: Record<string, MetricCell> = {}
//     METRIC_COLS.forEach(({ key }) => { t[key] = { count: 0, amount: 0 } })
//     paged.forEach(r => {
//       METRIC_COLS.forEach(({ key }) => {
//         const c = r[key] as MetricCell
//         t[key].count  += c.count
//         t[key].amount += c.amount
//       })
//     })
//     return t
//   }, [paged])
//   const pageTotalCount = useMemo(() => paged.reduce((s, r) => s + r.total_count, 0), [paged])

//   /* ── GROUP SPANS for merged header row ── */
//   const groupSpans = useMemo(() => {
//     const out: { group: string; color: string; bg: string; span: number }[] = []
//     METRIC_COLS.forEach(m => {
//       const last = out[out.length - 1]
//       if (last && last.group === m.group) last.span += 2
//       else out.push({ group: m.group, color: m.groupColor, bg: m.groupBg, span: 2 })
//     })
//     return out
//   }, [])

//   /* ── LOADING SCREEN ── */
//   if (loading && !rows.length) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500 font-medium">Loading day wise report...</p>
//         </div>
//       </div>
//     )
//   }

//   /* =====================================================
//      UI
//   ===================================================== */

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 space-y-5"
//       style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}>

//       {/* ── HEADER ── */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
//             Day Wise Report
//           </h1>
//           <p className="text-sm text-gray-500 mt-0.5">
//             Daily sales, collections &amp; purchase analytics
//           </p>
//         </div>
//       </div>

//       {/* ── KPI CARDS ── */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
//         {[
//           { label: "Total Sales",       value: fmt(totalSales),       sub: "gross sales value",   icon: IndianRupee },
//           { label: "Total Collections", value: fmt(totalCollections), sub: "payments received",    icon: Wallet },
//           { label: "Total Purchase",    value: fmt(totalPurchase),    sub: "purchase invoices",    icon: ShoppingCart },
//           { label: "Total Expense",     value: fmt(totalExpense),     sub: "operational expenses", icon: TrendingDown },
//         ].map(s => {
//           const Icon = s.icon
//           return (
//             <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-4">
//               <div className="flex items-start justify-between">
//                 <div>
//                   <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
//                   <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
//                   <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
//                 </div>
//                 <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
//                   <Icon size={18} className="text-indigo-600" />
//                 </div>
//               </div>
//             </div>
//           )
//         })}
//       </div>

//       {/* ── FILTERS ── */}
//       <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-wrap gap-3">

//         {/* SEARCH */}
//         <div className="relative flex-1 min-w-[220px]">
//           <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//           <input
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//             placeholder="Search by date..."
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
//           />
//         </div>

//         {/* FROM DATE */}
//         <input type="date" value={fromDate}
//           onChange={e => setFromDate(e.target.value)}
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30" />

//         {/* TO DATE */}
//         <input type="date" value={toDate}
//           onChange={e => setToDate(e.target.value)}
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30" />

//         {/* APPLY */}
//         <button
//           onClick={() => { setOffset(0); fetchReport() }}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors">
//           Apply Filters
//         </button>

//         {/* DIVIDER */}
//         <div className="w-px bg-gray-200 self-stretch" />

//         {/* CSV */}
//         <button onClick={() => doExportCSV(filtered)} disabled={!filtered.length}
//           title="Download as CSV"
//           className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors">
//           <FileText size={15} /> Export CSV
//         </button>

//         {/* XLSX */}
//         <button
//           onClick={() => doExportXLSX(filtered, { totalSales, totalCollections, totalPurchase, totalExpense, totalCount })}
//           disabled={!filtered.length}
//           title="Download Excel workbook with Summary sheet"
//           className="flex items-center gap-2 bg-green-700 hover:bg-green-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors">
//           <FileSpreadsheet size={15} /> Export Excel
//         </button>
//       </div>

//       {/* ── CHARTS ── */}
//       {filtered.length > 0 && (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

//           {/* LINE — Sales Trend */}
//           <div className="bg-white border border-gray-100 rounded-xl p-5">
//             <p className="text-[13px] font-semibold text-gray-700 mb-1">Sales Trend</p>
//             <p className="text-[11px] text-gray-400 mb-4">Daily sales invoice amount by date</p>
//             <ResponsiveContainer width="100%" height={220}>
//               <LineChart data={salesByDate} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
//                 <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" vertical={false} />
//                 <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={56}
//                   tickFormatter={v => v >= 100000 ? "₹"+(v/100000).toFixed(1)+"L" : v >= 1000 ? "₹"+(v/1000).toFixed(0)+"k" : "₹"+v} />
//                 <Tooltip formatter={chartTooltipFmt}
//                   contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }} />
//                 <Line type="monotone" dataKey="sales" stroke="#22c55e" strokeWidth={2.5}
//                   dot={{ r: 4, fill: "#22c55e", strokeWidth: 0 }} activeDot={{ r: 6 }} name="Sales" />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>

//           {/* BAR — Top Collection Days */}
//           <div className="bg-white border border-gray-100 rounded-xl p-5">
//             <p className="text-[13px] font-semibold text-gray-700 mb-1">Top Collection Days</p>
//             <p className="text-[11px] text-gray-400 mb-4">Highest total collections by date</p>
//             <ResponsiveContainer width="100%" height={220}>
//               <BarChart data={topDays} margin={{ top: 4, right: 16, left: 0, bottom: 4 }} barSize={32}>
//                 <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" vertical={false} />
//                 <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={56}
//                   tickFormatter={v => v >= 100000 ? "₹"+(v/100000).toFixed(1)+"L" : v >= 1000 ? "₹"+(v/1000).toFixed(0)+"k" : "₹"+v} />
//                 <Tooltip formatter={chartTooltipFmt}
//                   contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }} />
//                 <Bar dataKey="collections" fill="#6366f1" radius={[4, 4, 0, 0]} name="Collections" />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       )}

//       {/* ── TABLE ── */}
//       <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="text-xs border-collapse" style={{ minWidth: "100%" }}>

//             <thead>
//               {/* ROW 1 — Group bands */}
//               <tr className="bg-indigo-600">
//                 <th rowSpan={3}
//                   className="px-4 py-3 text-left text-[12px] font-bold text-white whitespace-nowrap border-r border-indigo-500"
//                   style={{ minWidth: 140, position: "sticky", left: 0, zIndex: 10, background: "#4f46e5" }}>
//                   Date
//                 </th>
//                 <th rowSpan={3}
//                   className="px-3 py-3 text-center text-[12px] font-bold text-white whitespace-nowrap border-r border-indigo-500"
//                   style={{ minWidth: 72, position: "sticky", left: 140, zIndex: 10, background: "#4f46e5" }}>
//                   Total Count
//                 </th>
//                 {groupSpans.map(({ group, color, bg, span }) => (
//                   <th key={group} colSpan={span}
//                     className="px-2 py-2 text-center font-bold whitespace-nowrap border-r"
//                     style={{ background: bg, color, borderColor: color + "44", fontSize: 11 }}>
//                     {group}
//                   </th>
//                 ))}
//               </tr>

//               {/* ROW 2 — Metric labels */}
//               <tr>
//                 {METRIC_COLS.map((m, i) => {
//                   const isEnd = METRIC_COLS[i + 1]?.group !== m.group
//                   return (
//                     <th key={m.key} colSpan={2}
//                       className="px-2 py-1.5 text-center font-semibold whitespace-nowrap"
//                       style={{
//                         background: m.groupBg, color: m.groupColor, fontSize: 10, minWidth: 130,
//                         borderRight: isEnd ? `2px solid ${m.groupColor}44` : `1px solid ${m.groupColor}22`,
//                         borderBottom: `1px solid ${m.groupColor}33`,
//                       }}>
//                       {m.label}
//                     </th>
//                   )
//                 })}
//               </tr>

//               {/* ROW 3 — Count / Amount */}
//               <tr>
//                 {METRIC_COLS.map((m, i) => {
//                   const isEnd = METRIC_COLS[i + 1]?.group !== m.group
//                   return [
//                     <th key={m.key + "_c"}
//                       className="px-2 py-1 text-center font-semibold whitespace-nowrap"
//                       style={{
//                         background: m.groupBg, color: m.groupColor + "bb", fontSize: 10, minWidth: 52,
//                         borderRight: `1px solid ${m.groupColor}22`,
//                         borderBottom: `2px solid ${m.groupColor}44`,
//                       }}>
//                       Count
//                     </th>,
//                     <th key={m.key + "_a"}
//                       className="px-2 py-1 text-right font-semibold whitespace-nowrap"
//                       style={{
//                         background: m.groupBg, color: m.groupColor + "bb", fontSize: 10, minWidth: 90,
//                         borderRight: isEnd ? `2px solid ${m.groupColor}44` : `1px solid ${m.groupColor}22`,
//                         borderBottom: `2px solid ${m.groupColor}44`,
//                       }}>
//                       Amount
//                     </th>,
//                   ]
//                 })}
//               </tr>
//             </thead>

//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={2 + METRIC_COLS.length * 2} className="text-center py-16 text-gray-400">
//                     <div className="w-6 h-6 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
//                     Loading data…
//                   </td>
//                 </tr>
//               ) : paged.length === 0 ? (
//                 <tr>
//                   <td colSpan={2 + METRIC_COLS.length * 2} className="text-center py-16 text-gray-400">
//                     No data found
//                   </td>
//                 </tr>
//               ) : (
//                 paged.map((row, ri) => (
//                   <tr key={row.date}
//                     className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${ri % 2 === 0 ? "bg-white" : "bg-gray-50/40"}`}>

//                     {/* DATE */}
//                     <td className="px-4 py-2.5 font-medium text-gray-700 whitespace-nowrap border-r border-gray-100"
//                       style={{ position: "sticky", left: 0, zIndex: 2, background: ri % 2 === 0 ? "#fff" : "#fafbfc" }}>
//                       {fmtDate(row.date)}
//                     </td>

//                     {/* TOTAL COUNT */}
//                     <td className="px-3 py-2.5 text-center font-bold text-indigo-600 border-r border-gray-100"
//                       style={{ position: "sticky", left: 140, zIndex: 2, background: ri % 2 === 0 ? "#fff" : "#fafbfc" }}>
//                       {row.total_count}
//                     </td>

//                     {/* METRIC CELLS */}
//                     {METRIC_COLS.map((m, ci) => {
//                       const c = row[m.key] as MetricCell
//                       const isEnd = METRIC_COLS[ci + 1]?.group !== m.group
//                       return [
//                         <td key={m.key + "_c"}
//                           className="px-2 py-2.5 text-center text-gray-500"
//                           style={{ borderRight: `1px solid ${m.groupColor}14` }}>
//                           {c.count > 0 ? c.count : <span className="text-gray-200">—</span>}
//                         </td>,
//                         <td key={m.key + "_a"}
//                           className="px-2 py-2.5 text-right font-mono whitespace-nowrap"
//                           style={{
//                             color: c.amount > 0 ? m.groupColor : "#d1d5db",
//                             fontWeight: c.amount > 0 ? 600 : 400,
//                             fontSize: 11,
//                             borderRight: isEnd ? `2px solid ${m.groupColor}30` : `1px solid ${m.groupColor}14`,
//                           }}>
//                           {c.amount > 0 ? fmtShort(c.amount) : "—"}
//                         </td>,
//                       ]
//                     })}
//                   </tr>
//                 ))
//               )}
//             </tbody>

//             {/* ── TFOOT — PAGE TOTALS ── */}
//             {paged.length > 0 && (
//               <tfoot>
//                 <tr className="border-t-2 border-indigo-200 bg-amber-50">

//                   <td className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500 whitespace-nowrap border-r border-gray-200"
//                     style={{ position: "sticky", left: 0, zIndex: 2, background: "#fffbeb" }}>
//                     Page Total
//                   </td>

//                   <td className="px-3 py-3 text-center font-bold text-indigo-700 border-r border-gray-200"
//                     style={{ position: "sticky", left: 140, zIndex: 2, background: "#fffbeb" }}>
//                     {pageTotalCount}
//                   </td>

//                   {METRIC_COLS.map((m, ci) => {
//                     const t = pageTotals[m.key]
//                     const isEnd = METRIC_COLS[ci + 1]?.group !== m.group
//                     return [
//                       <td key={m.key + "_tc"}
//                         className="px-2 py-3 text-center font-bold text-gray-700"
//                         style={{ borderRight: `1px solid ${m.groupColor}22` }}>
//                         {t.count}
//                       </td>,
//                       <td key={m.key + "_ta"}
//                         className="px-2 py-3 text-right font-bold font-mono whitespace-nowrap"
//                         style={{
//                           color: m.groupColor,
//                           fontSize: 11,
//                           borderRight: isEnd ? `2px solid ${m.groupColor}40` : `1px solid ${m.groupColor}22`,
//                         }}>
//                         {fmtShort(t.amount)}
//                       </td>,
//                     ]
//                   })}
//                 </tr>
//               </tfoot>
//             )}
//           </table>
//         </div>

//         {/* ── PAGINATION ── */}
//         <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
//           <p className="text-xs text-gray-400">
//             Showing {paged.length} of {filtered.length} rows
//           </p>
//           <div className="flex items-center gap-1">
//             <button disabled={offset === 0}
//               onClick={() => setOffset(Math.max(0, offset - limit))}
//               className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40">
//               <ChevronLeft size={15} />
//             </button>
//             <button disabled={offset + limit >= filtered.length}
//               onClick={() => setOffset(offset + limit)}
//               className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40">
//               <ChevronRight size={15} />
//             </button>
//           </div>
//         </div>
//       </div>

//     </div>
//   )
// }






// v1


"use client"
import { api } from "../../lib/api"
import { useEffect, useState, useMemo } from "react"
import ExcelJS from "exceljs"
import { saveAs } from "file-saver"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import {
  Search,
  ChevronLeft,
  ChevronRight,
  IndianRupee,
  ShoppingCart,
  TrendingDown,
  Wallet,
  FileText,
  FileSpreadsheet,
} from "lucide-react"

/* =====================================================
   TYPES
===================================================== */

interface MetricCell {
  count: number
  amount: number
}

interface DayWiseRow {
  date: string
  total_count: number
  sales_invoice:          MetricCell
  sales_returns:          MetricCell
  sales_credit:           MetricCell
  total_collections:      MetricCell
  cumulative_collection:  MetricCell
  past_collection:        MetricCell
  cash:                   MetricCell
  bank_transfer:          MetricCell
  cheque_settlement:      MetricCell
  cheque_received:        MetricCell
  cheque_deposited:       MetricCell
  cheque_cleared:         MetricCell
  cheque_bounced:         MetricCell
  return_good:            MetricCell
  return_expiry:          MetricCell
  return_damage:          MetricCell
  return_qc:              MetricCell
  p2p:                    MetricCell
  purchase_invoice:       MetricCell
  purchase_return:        MetricCell
  purchase_payment:       MetricCell
  expense:                MetricCell
  credit_note:            MetricCell
  debit_note:             MetricCell
}

/* =====================================================
   METRIC COLUMN CONFIG
===================================================== */

const METRIC_COLS: {
  key: keyof Omit<DayWiseRow, "date" | "total_count">
  label: string
  group: string
  groupColor: string
  groupBg: string
}[] = [
  { key: "sales_invoice",         label: "Sales Invoice",         group: "Sales",      groupColor: "#4f46e5", groupBg: "#eef2ff" },
  { key: "sales_returns",         label: "Sales Returns",         group: "Sales",      groupColor: "#4f46e5", groupBg: "#eef2ff" },
  { key: "sales_credit",          label: "Sales Credit",          group: "Sales",      groupColor: "#4f46e5", groupBg: "#eef2ff" },
  { key: "total_collections",     label: "Total Collections",     group: "Collection", groupColor: "#059669", groupBg: "#ecfdf5" },
  { key: "cumulative_collection", label: "Cumulative Collection", group: "Collection", groupColor: "#059669", groupBg: "#ecfdf5" },
  { key: "past_collection",       label: "Past Collection",       group: "Collection", groupColor: "#059669", groupBg: "#ecfdf5" },
  { key: "cash",                  label: "Cash",                  group: "Collection", groupColor: "#059669", groupBg: "#ecfdf5" },
  { key: "bank_transfer",         label: "Bank Transfer",         group: "Collection", groupColor: "#059669", groupBg: "#ecfdf5" },
  { key: "cheque_settlement",     label: "Cheque Settlement",     group: "Cheque",     groupColor: "#d97706", groupBg: "#fffbeb" },
  { key: "cheque_received",       label: "Cheque Received",       group: "Cheque",     groupColor: "#d97706", groupBg: "#fffbeb" },
  { key: "cheque_deposited",      label: "Cheque Deposited",      group: "Cheque",     groupColor: "#d97706", groupBg: "#fffbeb" },
  { key: "cheque_cleared",        label: "Cheque Cleared",        group: "Cheque",     groupColor: "#d97706", groupBg: "#fffbeb" },
  { key: "cheque_bounced",        label: "Cheque Bounced",        group: "Cheque",     groupColor: "#d97706", groupBg: "#fffbeb" },
  { key: "return_good",           label: "Return Good",           group: "Returns",    groupColor: "#e11d48", groupBg: "#fff1f2" },
  { key: "return_expiry",         label: "Return Expiry",         group: "Returns",    groupColor: "#e11d48", groupBg: "#fff1f2" },
  { key: "return_damage",         label: "Return Damage",         group: "Returns",    groupColor: "#e11d48", groupBg: "#fff1f2" },
  { key: "return_qc",             label: "Return QC",             group: "Returns",    groupColor: "#e11d48", groupBg: "#fff1f2" },
  { key: "p2p",                   label: "P2P",                   group: "Purchase",   groupColor: "#7c3aed", groupBg: "#f5f3ff" },
  { key: "purchase_invoice",      label: "Purchase Invoice",      group: "Purchase",   groupColor: "#7c3aed", groupBg: "#f5f3ff" },
  { key: "purchase_return",       label: "Purchase Return",       group: "Purchase",   groupColor: "#7c3aed", groupBg: "#f5f3ff" },
  { key: "purchase_payment",      label: "Purchase Payment",      group: "Purchase",   groupColor: "#7c3aed", groupBg: "#f5f3ff" },
  { key: "expense",               label: "Expense",               group: "Others",     groupColor: "#0891b2", groupBg: "#ecfeff" },
  { key: "credit_note",           label: "Credit Note",           group: "Others",     groupColor: "#0891b2", groupBg: "#ecfeff" },
  { key: "debit_note",            label: "Debit Note",            group: "Others",     groupColor: "#0891b2", groupBg: "#ecfeff" },
]

/* =====================================================
   HELPERS
===================================================== */

const fmt = (n: number) =>
  "₹" + Number(n || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  })

const fmtShort = (n: number) => {
  if (n >= 10000000) return "₹" + (n / 10000000).toFixed(1) + "Cr"
  if (n >= 100000)   return "₹" + (n / 100000).toFixed(1) + "L"
  if (n >= 1000)     return "₹" + (n / 1000).toFixed(1) + "k"
  return "₹" + n.toFixed(0)
}

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })

const todayISO    = () => new Date().toISOString().split("T")[0]
const sevenAgoISO = () => {
  const d = new Date(); d.setDate(d.getDate() - 6)
  return d.toISOString().split("T")[0]
}
const timestamp = () =>
  new Date().toISOString().slice(0, 16).replace("T", "_").replace(":", "-")

/* =====================================================
   EXPORT HELPERS
===================================================== */

const buildHeaders = () => [
  "Date", "Total Count",
  ...METRIC_COLS.flatMap(m => [`${m.label} Count`, `${m.label} Amount`]),
]

const rowToArr = (r: DayWiseRow) => [
  fmtDate(r.date),
  r.total_count,
  ...METRIC_COLS.flatMap(m => {
    const c = r[m.key] as MetricCell
    return [c.count, c.amount.toFixed(2)]
  }),
]

const doExportCSV = (rows: DayWiseRow[]) => {
  if (!rows.length) return
  const lines = [
    buildHeaders().join(","),
    ...rows.map(r =>
      rowToArr(r).map(v =>
        typeof v === "string" && (v.includes(",") || v.includes("\n"))
          ? `"${v.replace(/"/g, '""')}"` : v
      ).join(",")
    ),
  ]
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" })
  const a = document.createElement("a")
  a.href = URL.createObjectURL(blob)
  a.download = `daywise_report_${timestamp()}.csv`
  document.body.appendChild(a); a.click(); document.body.removeChild(a)
}

const doExportXLSX = async (
  rows: DayWiseRow[],
  summary: {
    totalSales: number
    totalCollections: number
    totalPurchase: number
    totalExpense: number
    totalCount: number
  }
) => {
  if (!rows.length) return

  const workbook = new ExcelJS.Workbook()

  /* =========================
     DAY WISE DATA
  ========================= */

  const worksheet =
    workbook.addWorksheet("Day Wise Data")

  const headers = buildHeaders()

  worksheet.addRow(headers)

  rows.forEach((r) => {
    worksheet.addRow(rowToArr(r))
  })

  const grandRow = [
    "GRAND TOTAL",
    rows.reduce((s, r) => s + r.total_count, 0),
    ...METRIC_COLS.flatMap((m) => [
      rows.reduce(
        (s, r) => s + (r[m.key] as MetricCell).count,
        0
      ),
      rows
        .reduce(
          (s, r) => s + (r[m.key] as MetricCell).amount,
          0
        )
        .toFixed(2),
    ]),
  ]

  worksheet.addRow(grandRow)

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
    let maxLength = 18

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

    column.width = maxLength + 2
  })

  /* =========================
     SUMMARY
  ========================= */

  const summarySheet =
    workbook.addWorksheet("Summary")

  summarySheet.addRow([
    "Day Wise Report Summary",
  ])

  summarySheet.addRow([
    "Generated At",
    new Date().toLocaleString("en-IN"),
  ])

  summarySheet.addRow([])

  summarySheet.addRow([
    "Metric",
    "Value",
  ])

  summarySheet.addRow([
    "Total Sales (₹)",
    summary.totalSales,
  ])

  summarySheet.addRow([
    "Total Collections (₹)",
    summary.totalCollections,
  ])

  summarySheet.addRow([
    "Total Purchase (₹)",
    summary.totalPurchase,
  ])

  summarySheet.addRow([
    "Total Expense (₹)",
    summary.totalExpense,
  ])

  summarySheet.addRow([
    "Total Invoice Count",
    summary.totalCount,
  ])

  const buffer =
    await workbook.xlsx.writeBuffer()

  saveAs(
    new Blob([buffer]),
    `daywise_report_${timestamp()}.xlsx`
  )
}

/* =====================================================
   PAGE
===================================================== */

export default function DayWiseReport() {
  const [loading, setLoading]   = useState(false)
  const [rows, setRows]         = useState<DayWiseRow[]>([])
  const [fromDate, setFromDate] = useState(sevenAgoISO())
  const [toDate, setToDate]     = useState(todayISO())
  const [search, setSearch]     = useState("")
  const [offset, setOffset]     = useState(0)
  const limit = 20

  /* ── FETCH ── */
  const fetchReport = async () => {
    setLoading(true)
    try {
      const res = await api.get("/reports/daywise-report", {
        params: {
          from_date: fromDate,
          to_date: toDate,
        },
      })
      
      setRows(res.data || [])
      setOffset(0)
    } catch (err) {
      console.error("Failed to fetch day wise report", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchReport() }, [])

  /* ── SEARCH FILTER (by date string) ── */
  const filtered = useMemo(() =>
    rows.filter(r => fmtDate(r.date).toLowerCase().includes(search.toLowerCase())),
  [rows, search])

  /* ── PAGED ── */
  const paged = useMemo(() => filtered.slice(offset, offset + limit), [filtered, offset])

  /* ── KPI SUMMARY ── */
  const totalSales       = useMemo(() => filtered.reduce((s, r) => s + r.sales_invoice.amount, 0),       [filtered])
  const totalCollections = useMemo(() => filtered.reduce((s, r) => s + r.total_collections.amount, 0),   [filtered])
  const totalPurchase    = useMemo(() => filtered.reduce((s, r) => s + r.purchase_invoice.amount, 0),    [filtered])
  const totalExpense     = useMemo(() => filtered.reduce((s, r) => s + r.expense.amount, 0),             [filtered])
  const totalCount       = useMemo(() => filtered.reduce((s, r) => s + r.total_count, 0),                [filtered])

  /* ── CHART: Sales trend ── */
  const salesByDate = useMemo(() =>
    filtered.map(r => ({
      date:  new Date(r.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
      sales: r.sales_invoice.amount,
    })),
  [filtered])

  /* ── CHART: Top collection days ── */
  const topDays = useMemo(() =>
    [...filtered]
      .sort((a, b) => b.total_collections.amount - a.total_collections.amount)
      .slice(0, 6)
      .map(r => ({
        date:        new Date(r.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
        collections: r.total_collections.amount,
      })),
  [filtered])

  const chartTooltipFmt = (v: number) => fmt(v)

  /* ── PAGE TOTALS (tfoot) ── */
  const pageTotals = useMemo(() => {
    const t: Record<string, MetricCell> = {}
    METRIC_COLS.forEach(({ key }) => { t[key] = { count: 0, amount: 0 } })
    paged.forEach(r => {
      METRIC_COLS.forEach(({ key }) => {
        const c = r[key] as MetricCell
        t[key].count  += c.count
        t[key].amount += c.amount
      })
    })
    return t
  }, [paged])
  const pageTotalCount = useMemo(() => paged.reduce((s, r) => s + r.total_count, 0), [paged])

  /* ── GROUP SPANS for merged header row ── */
  const groupSpans = useMemo(() => {
    const out: { group: string; color: string; bg: string; span: number }[] = []
    METRIC_COLS.forEach(m => {
      const last = out[out.length - 1]
      if (last && last.group === m.group) last.span += 2
      else out.push({ group: m.group, color: m.groupColor, bg: m.groupBg, span: 2 })
    })
    return out
  }, [])

  /* ── LOADING SCREEN ── */
  if (loading && !rows.length) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 font-medium">Loading day wise report...</p>
        </div>
      </div>
    )
  }

  /* =====================================================
     UI
  ===================================================== */

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-5"
      style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}>

      {/* ── HEADER ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
            Day Wise Report
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Daily sales, collections &amp; purchase analytics
          </p>
        </div>
      </div>

      {/* ── KPI CARDS ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Sales",       value: fmt(totalSales),       sub: "gross sales value",   icon: IndianRupee },
          { label: "Total Collections", value: fmt(totalCollections), sub: "payments received",    icon: Wallet },
          { label: "Total Purchase",    value: fmt(totalPurchase),    sub: "purchase invoices",    icon: ShoppingCart },
          { label: "Total Expense",     value: fmt(totalExpense),     sub: "operational expenses", icon: TrendingDown },
        ].map(s => {
          const Icon = s.icon
          return (
            <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
                  <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
                  <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                  <Icon size={18} className="text-indigo-600" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── FILTERS ── */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-wrap gap-3">

        {/* SEARCH */}
        <div className="relative flex-1 min-w-[220px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by date..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
        </div>

        {/* FROM DATE */}
        <input type="date" value={fromDate}
          onChange={e => setFromDate(e.target.value)}
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30" />

        {/* TO DATE */}
        <input type="date" value={toDate}
          onChange={e => setToDate(e.target.value)}
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30" />

        {/* APPLY */}
        <button
          onClick={() => { setOffset(0); fetchReport() }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors">
          Apply Filters
        </button>

        {/* DIVIDER */}
        <div className="w-px bg-gray-200 self-stretch" />

        {/* CSV */}
        <button onClick={() => doExportCSV(filtered)} disabled={!filtered.length}
          title="Download as CSV"
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors">
          <FileText size={15} /> Export CSV
        </button>

        {/* XLSX */}
        <button
          onClick={() => doExportXLSX(filtered, { totalSales, totalCollections, totalPurchase, totalExpense, totalCount })}
          disabled={!filtered.length}
          title="Download Excel workbook with Summary sheet"
          className="flex items-center gap-2 bg-green-700 hover:bg-green-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors">
          <FileSpreadsheet size={15} /> Export Excel
        </button>
      </div>

      {/* ── CHARTS ── */}
      {filtered.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* LINE — Sales Trend */}
          <div className="bg-white border border-gray-100 rounded-xl p-5">
            <p className="text-[13px] font-semibold text-gray-700 mb-1">Sales Trend</p>
            <p className="text-[11px] text-gray-400 mb-4">Daily sales invoice amount by date</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={salesByDate} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={56}
                  tickFormatter={v => v >= 100000 ? "₹"+(v/100000).toFixed(1)+"L" : v >= 1000 ? "₹"+(v/1000).toFixed(0)+"k" : "₹"+v} />
                <Tooltip formatter={chartTooltipFmt}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }} />
                <Line type="monotone" dataKey="sales" stroke="#22c55e" strokeWidth={2.5}
                  dot={{ r: 4, fill: "#22c55e", strokeWidth: 0 }} activeDot={{ r: 6 }} name="Sales" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* BAR — Top Collection Days */}
          <div className="bg-white border border-gray-100 rounded-xl p-5">
            <p className="text-[13px] font-semibold text-gray-700 mb-1">Top Collection Days</p>
            <p className="text-[11px] text-gray-400 mb-4">Highest total collections by date</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={topDays} margin={{ top: 4, right: 16, left: 0, bottom: 4 }} barSize={32}>
                <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={56}
                  tickFormatter={v => v >= 100000 ? "₹"+(v/100000).toFixed(1)+"L" : v >= 1000 ? "₹"+(v/1000).toFixed(0)+"k" : "₹"+v} />
                <Tooltip formatter={chartTooltipFmt}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }} />
                <Bar dataKey="collections" fill="#6366f1" radius={[4, 4, 0, 0]} name="Collections" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── TABLE ── */}
      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="text-xs border-collapse" style={{ minWidth: "100%" }}>

            <thead>
              {/* ROW 1 — Group bands */}
              <tr className="bg-indigo-600">
                <th rowSpan={3}
                  className="px-4 py-3 text-left text-[12px] font-bold text-white whitespace-nowrap border-r border-indigo-500"
                  style={{ minWidth: 140, position: "sticky", left: 0, zIndex: 10, background: "#4f46e5" }}>
                  Date
                </th>
                <th rowSpan={3}
                  className="px-3 py-3 text-center text-[12px] font-bold text-white whitespace-nowrap border-r border-indigo-500"
                  style={{ minWidth: 72, position: "sticky", left: 140, zIndex: 10, background: "#4f46e5" }}>
                  Total Count
                </th>
                {groupSpans.map(({ group, color, bg, span }) => (
                  <th key={group} colSpan={span}
                    className="px-2 py-2 text-center font-bold whitespace-nowrap border-r"
                    style={{ background: bg, color, borderColor: color + "44", fontSize: 11 }}>
                    {group}
                  </th>
                ))}
              </tr>

              {/* ROW 2 — Metric labels */}
              <tr>
                {METRIC_COLS.map((m, i) => {
                  const isEnd = METRIC_COLS[i + 1]?.group !== m.group
                  return (
                    <th key={m.key} colSpan={2}
                      className="px-2 py-1.5 text-center font-semibold whitespace-nowrap"
                      style={{
                        background: m.groupBg, color: m.groupColor, fontSize: 10, minWidth: 130,
                        borderRight: isEnd ? `2px solid ${m.groupColor}44` : `1px solid ${m.groupColor}22`,
                        borderBottom: `1px solid ${m.groupColor}33`,
                      }}>
                      {m.label}
                    </th>
                  )
                })}
              </tr>

              {/* ROW 3 — Count / Amount */}
              <tr>
                {METRIC_COLS.map((m, i) => {
                  const isEnd = METRIC_COLS[i + 1]?.group !== m.group
                  return [
                    <th key={m.key + "_c"}
                      className="px-2 py-1 text-center font-semibold whitespace-nowrap"
                      style={{
                        background: m.groupBg, color: m.groupColor + "bb", fontSize: 10, minWidth: 52,
                        borderRight: `1px solid ${m.groupColor}22`,
                        borderBottom: `2px solid ${m.groupColor}44`,
                      }}>
                      Count
                    </th>,
                    <th key={m.key + "_a"}
                      className="px-2 py-1 text-right font-semibold whitespace-nowrap"
                      style={{
                        background: m.groupBg, color: m.groupColor + "bb", fontSize: 10, minWidth: 90,
                        borderRight: isEnd ? `2px solid ${m.groupColor}44` : `1px solid ${m.groupColor}22`,
                        borderBottom: `2px solid ${m.groupColor}44`,
                      }}>
                      Amount
                    </th>,
                  ]
                })}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={2 + METRIC_COLS.length * 2} className="text-center py-16 text-gray-400">
                    <div className="w-6 h-6 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    Loading data…
                  </td>
                </tr>
              ) : paged.length === 0 ? (
                <tr>
                  <td colSpan={2 + METRIC_COLS.length * 2} className="text-center py-16 text-gray-400">
                    No data found
                  </td>
                </tr>
              ) : (
                paged.map((row, ri) => (
                  <tr key={row.date}
                    className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${ri % 2 === 0 ? "bg-white" : "bg-gray-50/40"}`}>

                    {/* DATE */}
                    <td className="px-4 py-2.5 font-medium text-gray-700 whitespace-nowrap border-r border-gray-100"
                      style={{ position: "sticky", left: 0, zIndex: 2, background: ri % 2 === 0 ? "#fff" : "#fafbfc" }}>
                      {fmtDate(row.date)}
                    </td>

                    {/* TOTAL COUNT */}
                    <td className="px-3 py-2.5 text-center font-bold text-indigo-600 border-r border-gray-100"
                      style={{ position: "sticky", left: 140, zIndex: 2, background: ri % 2 === 0 ? "#fff" : "#fafbfc" }}>
                      {row.total_count}
                    </td>

                    {/* METRIC CELLS */}
                    {METRIC_COLS.map((m, ci) => {
                      const c = row[m.key] as MetricCell
                      const isEnd = METRIC_COLS[ci + 1]?.group !== m.group
                      return [
                        <td key={m.key + "_c"}
                          className="px-2 py-2.5 text-center text-gray-500"
                          style={{ borderRight: `1px solid ${m.groupColor}14` }}>
                          {c.count > 0 ? c.count : <span className="text-gray-200">—</span>}
                        </td>,
                        <td key={m.key + "_a"}
                          className="px-2 py-2.5 text-right font-mono whitespace-nowrap"
                          style={{
                            color: c.amount > 0 ? m.groupColor : "#d1d5db",
                            fontWeight: c.amount > 0 ? 600 : 400,
                            fontSize: 11,
                            borderRight: isEnd ? `2px solid ${m.groupColor}30` : `1px solid ${m.groupColor}14`,
                          }}>
                          {c.amount > 0 ? fmtShort(c.amount) : "—"}
                        </td>,
                      ]
                    })}
                  </tr>
                ))
              )}
            </tbody>

            {/* ── TFOOT — PAGE TOTALS ── */}
            {paged.length > 0 && (
              <tfoot>
                <tr className="border-t-2 border-indigo-200 bg-amber-50">

                  <td className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500 whitespace-nowrap border-r border-gray-200"
                    style={{ position: "sticky", left: 0, zIndex: 2, background: "#fffbeb" }}>
                    Page Total
                  </td>

                  <td className="px-3 py-3 text-center font-bold text-indigo-700 border-r border-gray-200"
                    style={{ position: "sticky", left: 140, zIndex: 2, background: "#fffbeb" }}>
                    {pageTotalCount}
                  </td>

                  {METRIC_COLS.map((m, ci) => {
                    const t = pageTotals[m.key]
                    const isEnd = METRIC_COLS[ci + 1]?.group !== m.group
                    return [
                      <td key={m.key + "_tc"}
                        className="px-2 py-3 text-center font-bold text-gray-700"
                        style={{ borderRight: `1px solid ${m.groupColor}22` }}>
                        {t.count}
                      </td>,
                      <td key={m.key + "_ta"}
                        className="px-2 py-3 text-right font-bold font-mono whitespace-nowrap"
                        style={{
                          color: m.groupColor,
                          fontSize: 11,
                          borderRight: isEnd ? `2px solid ${m.groupColor}40` : `1px solid ${m.groupColor}22`,
                        }}>
                        {fmtShort(t.amount)}
                      </td>,
                    ]
                  })}
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* ── PAGINATION ── */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            Showing {paged.length} of {filtered.length} rows
          </p>
          <div className="flex items-center gap-1">
            <button disabled={offset === 0}
              onClick={() => setOffset(Math.max(0, offset - limit))}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40">
              <ChevronLeft size={15} />
            </button>
            <button disabled={offset + limit >= filtered.length}
              onClick={() => setOffset(offset + limit)}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40">
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}