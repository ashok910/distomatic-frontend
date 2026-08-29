// // "use client"

// import { Volume2 } from "lucide-react";

// // import { useEffect, useMemo, useState } from "react"

// // import { api } from "../lib/api"

// // import * as XLSX from "xlsx"

// // import {
// //   ResponsiveContainer,
// //   BarChart,
// //   Bar,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   CartesianGrid
// // } from "recharts"

// // import {
// //   Map,
// //   IndianRupee,
// //   ShoppingCart,
// //   Package,
// //   Search,
// //   ChevronLeft,
// //   ChevronRight,
// //   FileSpreadsheet,
// //   Store
// // } from "lucide-react"

// // /* =====================================================
// //    TYPES
// // ===================================================== */

// // interface BeatRow {

// //   beat_id: number

// //   beat_name: string

// //   shops_covered: number

// //   total_orders: number

// //   qty_sold: number

// //   sales_value: number

// // }

// // interface Summary {

// //   total_beats: number

// //   total_sales: number

// //   total_qty: number

// //   total_orders: number

// //   avg_sales_per_beat: number

// // }

// // interface Pagination {

// //   total_records: number

// //   limit: number

// //   offset: number

// // }

// // interface ApiResponse {

// //   summary: Summary

// //   rows: BeatRow[]

// //   pagination: Pagination

// // }

// // /* =====================================================
// //    HELPERS
// // ===================================================== */

// // const fmt = (n: number) =>
// //   "₹" + n.toLocaleString("en-IN")

// // const timestamp = () =>
// //   new Date()
// //     .toISOString()
// //     .slice(0, 16)
// //     .replace("T", "_")
// //     .replace(":", "-")

// // /* =====================================================
// //    PAGE
// // ===================================================== */

// // export default function BeatWiseSalesReport() {

// //   /* =====================================================
// //      STATES
// //   ===================================================== */

// //   const [loading, setLoading] = useState(true)

// //   const [rows, setRows] = useState<BeatRow[]>([])

// //   const [summary, setSummary] =
// //     useState<Summary | null>(null)

// //   const [pagination, setPagination] =
// //     useState<Pagination | null>(null)

// //   const [search, setSearch] = useState("")

// //   const [fromDate, setFromDate] = useState("")

// //   const [toDate, setToDate] = useState("")

// //   const [offset, setOffset] = useState(0)

// //   const limit = 20

// //   /* =====================================================
// //      API
// //   ===================================================== */

// //   const fetchReport = async () => {

// //     setLoading(true)

// //     try {

// //       const params: any = {
// //         limit,
// //         offset
// //       }

// //       if (search)
// //         params.search = search

// //       if (fromDate)
// //         params.from_date = fromDate

// //       if (toDate)
// //         params.to_date = toDate

// //       const res = await api.get(
// //         "/reports/beat-wise-sales",
// //         { params }
// //       )

// //       const data: ApiResponse = res.data

// //       setRows(data.rows || [])

// //       setSummary(data.summary)

// //       setPagination(data.pagination)

// //     } catch (err) {

// //       console.error(
// //         "Failed to fetch report",
// //         err
// //       )

// //     } finally {

// //       setLoading(false)

// //     }

// //   }

// //   /* =====================================================
// //      EFFECT
// //   ===================================================== */

// //   useEffect(() => {

// //     fetchReport()

// //   }, [offset])

// //   /* =====================================================
// //      CHART DATA
// //   ===================================================== */

// //   const chartData = useMemo(() => {

// //     return [...rows]
// //       .sort(
// //         (a, b) =>
// //           b.sales_value - a.sales_value
// //       )
// //       .slice(0, 6)
// //       .map((r) => ({

// //         beat:
// //           r.beat_name.length > 14
// //             ? r.beat_name.slice(0, 14) + "..."
// //             : r.beat_name,

// //         sales: r.sales_value

// //       }))

// //   }, [rows])

// //   /* =====================================================
// //      EXPORT EXCEL
// //   ===================================================== */

// //   const exportExcel = () => {

// //     if (rows.length === 0) return

// //     const headers = [

// //       "Beat",

// //       "Shops Covered",

// //       "Total Orders",

// //       "Qty Sold",

// //       "Sales Value"

// //     ]

// //     const data = rows.map((r) => [

// //       r.beat_name,

// //       r.shops_covered,

// //       r.total_orders,

// //       r.qty_sold,

// //       r.sales_value

// //     ])

// //     const ws = XLSX.utils.aoa_to_sheet([
// //       headers,
// //       ...data
// //     ])

// //     ws["!cols"] = headers.map(() => ({
// //       wch: 22
// //     }))

// //     const wb = XLSX.utils.book_new()

// //     XLSX.utils.book_append_sheet(
// //       wb,
// //       ws,
// //       "Beat Wise Sales"
// //     )

// //     XLSX.writeFile(
// //       wb,
// //       `beat_wise_sales_${timestamp()}.xlsx`
// //     )

// //   }

// //   /* =====================================================
// //      LOADING
// //   ===================================================== */

// //   if (loading && !summary) {

// //     return (

// //       <div className="min-h-screen bg-gray-50 flex items-center justify-center">

// //         <div className="flex flex-col items-center gap-3">

// //           <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />

// //           <p className="text-sm text-gray-500">
// //             Loading report...
// //           </p>

// //         </div>

// //       </div>

// //     )

// //   }

// //   /* =====================================================
// //      UI
// //   ===================================================== */

// //   return (

// //     <div
// //       className="min-h-screen bg-gray-50 p-6 space-y-5"
// //       style={{
// //         fontFamily: "'Sora', 'Inter', sans-serif"
// //       }}
// //     >

// //       {/* =====================================================
// //           HEADER
// //       ===================================================== */}

// //       <div>

// //         <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">

// //           Beat Wise Sales Report

// //         </h1>

// //         <p className="text-sm text-gray-500 mt-1">

// //           Territory performance analytics dashboard

// //         </p>

// //       </div>

// //       {/* =====================================================
// //           KPI CARDS
// //       ===================================================== */}

// //       <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">

// //         {[
// //           {
// //             label: "Total Beats",
// //             value:
// //               summary?.total_beats || 0,
// //             sub: "active territories",
// //             icon: Map
// //           },

// //           {
// //             label: "Total Sales",
// //             value: fmt(
// //               summary?.total_sales || 0
// //             ),
// //             sub: "territory sales",
// //             icon: IndianRupee
// //           },

// //           {
// //             label: "Total Quantity",
// //             value:
// //               summary?.total_qty || 0,
// //             sub: "units sold",
// //             icon: Package
// //           },

// //           {
// //             label: "Orders",
// //             value:
// //               summary?.total_orders || 0,
// //             sub: "invoice count",
// //             icon: ShoppingCart
// //           },

// //           {
// //             label: "Avg Sales / Beat",
// //             value: fmt(
// //               summary?.avg_sales_per_beat || 0
// //             ),
// //             sub: "territory average",
// //             icon: Store
// //           }

// //         ].map((s) => {

// //           const Icon = s.icon

// //           return (

// //             <div
// //               key={s.label}
// //               className="bg-white border border-gray-100 rounded-xl px-4 py-4"
// //             >

// //               <div className="flex items-start justify-between">

// //                 <div>

// //                   <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">

// //                     {s.label}

// //                   </p>

// //                   <p className="text-2xl font-semibold text-gray-900">

// //                     {s.value}

// //                   </p>

// //                   <p className="text-[11px] text-gray-400 mt-1">

// //                     {s.sub}

// //                   </p>

// //                 </div>

// //                 <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">

// //                   <Icon
// //                     size={18}
// //                     className="text-indigo-600"
// //                   />

// //                 </div>

// //               </div>

// //             </div>

// //           )

// //         })}

// //       </div>

// //       {/* =====================================================
// //           FILTERS
// //       ===================================================== */}

// //       <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-wrap gap-3">

// //         {/* SEARCH */}

// //         <div className="relative flex-1 min-w-[220px]">

// //           <Search
// //             size={15}
// //             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
// //           />

// //           <input
// //             value={search}
// //             onChange={(e) =>
// //               setSearch(e.target.value)
// //             }
// //             placeholder="Search beat..."
// //             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50"
// //           />

// //         </div>

// //         {/* DATES */}

// //         <input
// //           type="date"
// //           value={fromDate}
// //           onChange={(e) =>
// //             setFromDate(e.target.value)
// //           }
// //           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
// //         />

// //         <input
// //           type="date"
// //           value={toDate}
// //           onChange={(e) =>
// //             setToDate(e.target.value)
// //           }
// //           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
// //         />

// //         {/* APPLY */}

// //         <button
// //           onClick={() => {

// //             setOffset(0)

// //             fetchReport()

// //           }}
// //           className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium"
// //         >

// //           Apply Filters

// //         </button>

// //         {/* EXPORT */}

// //         <button
// //           onClick={exportExcel}
// //           disabled={rows.length === 0}
// //           className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm px-4 py-2 rounded-lg font-medium disabled:opacity-40"
// //         >

// //           <FileSpreadsheet size={15} />

// //           Export Excel

// //         </button>

// //       </div>

// //       {/* =====================================================
// //           CHART
// //       ===================================================== */}

// //       {rows.length > 0 && (

// //         <div className="bg-white border border-gray-100 rounded-xl p-5">

// //           <p className="text-[13px] font-semibold text-gray-700 mb-1">

// //             Top Performing Beats

// //           </p>

// //           <p className="text-[11px] text-gray-400 mb-4">

// //             Territory sales comparison

// //           </p>

// //           <ResponsiveContainer width="100%" height={260}>

// //             <BarChart data={chartData}>

// //               <CartesianGrid
// //                 strokeDasharray="4 4"
// //                 stroke="#e5e7eb"
// //                 vertical={false}
// //               />

// //               <XAxis
// //                 dataKey="beat"
// //                 tick={{
// //                   fontSize: 11,
// //                   fill: "#9ca3af"
// //                 }}
// //                 axisLine={false}
// //                 tickLine={false}
// //               />

// //               <YAxis
// //                 tick={{
// //                   fontSize: 11,
// //                   fill: "#9ca3af"
// //                 }}
// //                 axisLine={false}
// //                 tickLine={false}
// //               />

// //               <Tooltip />

// //               <Bar
// //                 dataKey="sales"
// //                 fill="#6366f1"
// //                 radius={[4, 4, 0, 0]}
// //               />

// //             </BarChart>

// //           </ResponsiveContainer>

// //         </div>

// //       )}

// //       {/* =====================================================
// //           TABLE
// //       ===================================================== */}

// //       <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">

// //         <div className="overflow-x-auto">

// //           <table className="w-full text-sm border-collapse">

// //             <thead>

// //               <tr className="bg-indigo-600">

// //                 {[
// //                   "Beat",

// //                   "Shops Covered",

// //                   "Orders",

// //                   "Qty Sold",

// //                   "Sales Value"

// //                 ].map((col) => (

// //                   <th
// //                     key={col}
// //                     className="px-4 py-3 text-left text-[12px] font-bold text-white whitespace-nowrap"
// //                   >

// //                     {col}

// //                   </th>

// //                 ))}

// //               </tr>

// //             </thead>

// //             <tbody>

// //               {rows.length === 0 ? (

// //                 <tr>

// //                   <td
// //                     colSpan={5}
// //                     className="text-center py-16 text-gray-400"
// //                   >

// //                     No data found

// //                   </td>

// //                 </tr>

// //               ) : (

// //                 rows.map((r, idx) => (

// //                   <tr
// //                     key={idx}
// //                     className={`border-b border-gray-50 hover:bg-indigo-50/40 ${
// //                       idx % 2 === 0
// //                         ? "bg-white"
// //                         : "bg-gray-50/40"
// //                     }`}
// //                   >

// //                     <td className="px-4 py-3 font-medium text-indigo-600 whitespace-nowrap">

// //                       {r.beat_name}

// //                     </td>

// //                     <td className="px-4 py-3 text-center">

// //                       {r.shops_covered}

// //                     </td>

// //                     <td className="px-4 py-3 text-center">

// //                       {r.total_orders}

// //                     </td>

// //                     <td className="px-4 py-3 text-center font-semibold">

// //                       {r.qty_sold}

// //                     </td>

// //                     <td className="px-4 py-3 text-right font-mono whitespace-nowrap text-green-700 font-semibold">

// //                       {fmt(r.sales_value)}

// //                     </td>

// //                   </tr>

// //                 ))

// //               )}

// //             </tbody>

// //             {/* =====================================================
// //                 TOTAL ROW
// //             ===================================================== */}

// //             {rows.length > 0 && (

// //               <tfoot>

// //                 <tr className="bg-amber-50 border-t-2 border-indigo-200">

// //                   <td className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500">

// //                     Page Total

// //                   </td>

// //                   <td className="px-4 py-3 text-center font-bold">

// //                     {
// //                       rows.reduce(
// //                         (sum, r) =>
// //                           sum + r.shops_covered,
// //                         0
// //                       )
// //                     }

// //                   </td>

// //                   <td className="px-4 py-3 text-center font-bold">

// //                     {
// //                       rows.reduce(
// //                         (sum, r) =>
// //                           sum + r.total_orders,
// //                         0
// //                       )
// //                     }

// //                   </td>

// //                   <td className="px-4 py-3 text-center font-bold">

// //                     {
// //                       rows.reduce(
// //                         (sum, r) =>
// //                           sum + r.qty_sold,
// //                         0
// //                       )
// //                     }

// //                   </td>

// //                   <td className="px-4 py-3 text-right font-bold text-green-700 whitespace-nowrap">

// //                     {
// //                       fmt(
// //                         rows.reduce(
// //                           (sum, r) =>
// //                             sum + r.sales_value,
// //                           0
// //                         )
// //                       )
// //                     }

// //                   </td>

// //                 </tr>

// //               </tfoot>

// //             )}

// //           </table>

// //         </div>

// //         {/* =====================================================
// //             PAGINATION
// //         ===================================================== */}

// //         <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">

// //           <p className="text-xs text-gray-400">

// //             Showing {rows.length} of{" "}
// //             {pagination?.total_records || 0} rows

// //           </p>

// //           <div className="flex items-center gap-1">

// //             <button
// //               disabled={offset === 0}
// //               onClick={() =>
// //                 setOffset(
// //                   Math.max(0, offset - limit)
// //                 )
// //               }
// //               className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40"
// //             >

// //               <ChevronLeft size={15} />

// //             </button>

// //             <button
// //               disabled={
// //                 rows.length < limit
// //               }
// //               onClick={() =>
// //                 setOffset(offset + limit)
// //               }
// //               className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40"
// //             >

// //               <ChevronRight size={15} />

// //             </button>

// //           </div>

// //         </div>

// //       </div>

// //     </div>

// //   )

// // }








// // v2


// "use client"

// import { useEffect, useMemo, useState } from "react"
// import { api } from "../lib/api"
// import * as XLSX from "xlsx"
// import {
//   ResponsiveContainer,
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   RadarChart,
//   PolarGrid,
//   PolarAngleAxis,
//   Radar,
//   PolarRadiusAxis,
// } from "recharts"
// import {
//   Map,
//   IndianRupee,
//   ShoppingCart,
//   Package,
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   FileSpreadsheet,
//   Store,
//   LayoutGrid,
//   Activity,
// } from "lucide-react"

// /* =====================================================
//    TYPES
// ===================================================== */

// interface BeatRow {
//   beat_id: number
//   beat_name: string
//   shops_covered: number
//   total_orders: number
//   qty_sold: number
//   sales_value: number
// }

// interface Summary {
//   total_beats: number
//   total_sales: number
//   total_qty: number
//   total_orders: number
//   avg_sales_per_beat: number
// }

// interface Pagination {
//   total_records: number
//   limit: number
//   offset: number
// }

// interface ApiResponse {
//   summary: Summary
//   rows: BeatRow[]
//   pagination: Pagination
// }

// /* =====================================================
//    HELPERS
// ===================================================== */

// const fmt = (n: number) => "₹" + n.toLocaleString("en-IN")

// const timestamp = () =>
//   new Date().toISOString().slice(0, 16).replace("T", "_").replace(":", "-")

// /* =====================================================
//    CUSTOM TOOLTIP
// ===================================================== */

// const CustomTooltip = ({ active, payload, label }: any) => {
//   if (!active || !payload?.length) return null
//   return (
//     <div
//       className="bg-white border border-gray-100 rounded-xl shadow-lg px-4 py-3"
//       style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//     >
//       <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">{label}</p>
//       {payload.map((p: any) => (
//         <p key={p.dataKey} className="text-[13px] font-semibold text-indigo-600">
//           {fmt(p.value)}
//         </p>
//       ))}
//     </div>
//   )
// }

// const RadarTooltip = ({ active, payload }: any) => {
//   if (!active || !payload?.length) return null
//   return (
//     <div
//       className="bg-white border border-gray-100 rounded-xl shadow-lg px-3 py-2"
//       style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//     >
//       <p className="text-[12px] font-semibold text-gray-700">{payload[0]?.payload?.beat}</p>
//       <p className="text-[11px] text-indigo-600 font-mono">{fmt(payload[0]?.value ?? 0)}</p>
//     </div>
//   )
// }

// /* =====================================================
//    PAGE
// ===================================================== */

// export default function BeatWiseSalesReport() {

//   const [loading, setLoading] = useState(true)
//   const [rows, setRows] = useState<BeatRow[]>([])
//   const [summary, setSummary] = useState<Summary | null>(null)
//   const [pagination, setPagination] = useState<Pagination | null>(null)
//   const [search, setSearch] = useState("")
//   const [fromDate, setFromDate] = useState("")
//   const [toDate, setToDate] = useState("")
//   const [offset, setOffset] = useState(0)
//   const [activeChart, setActiveChart] = useState<"area" | "radar">("area")

//   const limit = 20

//   /* ── API ── */
//   const fetchReport = async () => {
//     setLoading(true)
//     try {
//       const params: any = { limit, offset }
//       if (search) params.search = search
//       if (fromDate) params.from_date = fromDate
//       if (toDate) params.to_date = toDate
//       const res = await api.get("/reports/beat-wise-sales", { params })
//       const data: ApiResponse = res.data
//       setRows(data.rows || [])
//       setSummary(data.summary)
//       setPagination(data.pagination)
//     } catch (err) {
//       console.error("Failed to fetch report", err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => { fetchReport() }, [offset])

//   /* ── AREA CHART DATA ── */
//   const areaData = useMemo(() =>
//     [...rows]
//       .sort((a, b) => b.sales_value - a.sales_value)
//       .slice(0, 8)
//       .map((r) => ({
//         beat: r.beat_name.length > 12 ? r.beat_name.slice(0, 12) + "…" : r.beat_name,
//         sales: r.sales_value,
//         orders: r.total_orders,
//       })),
//     [rows]
//   )

//   /* ── RADAR CHART DATA ── */
//   const radarData = useMemo(() =>
//     [...rows]
//       .sort((a, b) => b.sales_value - a.sales_value)
//       .slice(0, 6)
//       .map((r) => ({
//         beat: r.beat_name.length > 10 ? r.beat_name.slice(0, 10) + "…" : r.beat_name,
//         sales: r.sales_value,
//         orders: r.total_orders,
//         qty: r.qty_sold,
//       })),
//     [rows]
//   )

//   /* ── EXPORT ── */
//   const exportExcel = () => {
//     if (!rows.length) return
//     const headers = ["Beat", "Shops Covered", "Total Orders", "Qty Sold", "Sales Value"]
//     const data = rows.map((r) => [r.beat_name, r.shops_covered, r.total_orders, r.qty_sold, r.sales_value])
//     const ws = XLSX.utils.aoa_to_sheet([headers, ...data])
//     ws["!cols"] = headers.map(() => ({ wch: 22 }))
//     const wb = XLSX.utils.book_new()
//     XLSX.utils.book_append_sheet(wb, ws, "Beat Wise Sales")
//     XLSX.writeFile(wb, `beat_wise_sales_${timestamp()}.xlsx`)
//   }

//   /* ── LOADING ── */
//   if (loading && !summary) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500 font-medium">Loading report…</p>
//         </div>
//       </div>
//     )
//   }

//   const pageTotals = {
//     shops: rows.reduce((s, r) => s + r.shops_covered, 0),
//     orders: rows.reduce((s, r) => s + r.total_orders, 0),
//     qty: rows.reduce((s, r) => s + r.qty_sold, 0),
//     sales: rows.reduce((s, r) => s + r.sales_value, 0),
//   }

//   /* ── UI ── */
//   return (
//     <div
//       className="min-h-screen bg-gray-50 p-6 space-y-5"
//       style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//     >

//       {/* ── HEADER ── */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
//             Beat Wise Sales Report
//           </h1>
//           <p className="text-sm text-gray-500 mt-0.5">Territory performance analytics dashboard</p>
//         </div>
//         <button
//           onClick={exportExcel}
//           disabled={rows.length === 0}
//           className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-40"
//         >
//           <FileSpreadsheet size={15} />
//           Export Excel
//         </button>
//       </div>

//       {/* ── KPI CARDS ── */}
//       <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
//         {[
//           { label: "Total Beats",      value: summary?.total_beats ?? 0,          sub: "active territories",  icon: Map,          color: "bg-indigo-50 text-indigo-600" },
//           { label: "Total Sales",      value: fmt(summary?.total_sales ?? 0),      sub: "territory sales",     icon: IndianRupee,  color: "bg-emerald-50 text-emerald-600" },
//           { label: "Total Quantity",   value: summary?.total_qty ?? 0,             sub: "units sold",          icon: Package,      color: "bg-amber-50 text-amber-600" },
//           { label: "Orders",           value: summary?.total_orders ?? 0,          sub: "invoice count",       icon: ShoppingCart, color: "bg-blue-50 text-blue-600" },
//           { label: "Avg / Beat",       value: fmt(summary?.avg_sales_per_beat ?? 0), sub: "territory average", icon: Store,        color: "bg-purple-50 text-purple-600" },
//         ].map((s) => {
//           const Icon = s.icon
//           return (
//             <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-4">
//               <div className="flex items-start justify-between">
//                 <div>
//                   <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
//                   <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
//                   <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
//                 </div>
//                 <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
//                   <Icon size={18} />
//                 </div>
//               </div>
//             </div>
//           )
//         })}
//       </div>

//       {/* ── FILTERS ── */}
//       <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
//         <div className="relative flex-1 min-w-[180px]">
//           <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search beat…"
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
//           />
//         </div>

//         <div className="flex items-center gap-2">
//           <span className="text-[11px] text-gray-400 font-medium">From</span>
//           <input
//             type="date"
//             value={fromDate}
//             onChange={(e) => setFromDate(e.target.value)}
//             className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
//           />
//         </div>

//         <div className="flex items-center gap-2">
//           <span className="text-[11px] text-gray-400 font-medium">To</span>
//           <input
//             type="date"
//             value={toDate}
//             onChange={(e) => setToDate(e.target.value)}
//             className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
//           />
//         </div>

//         <button
//           onClick={() => { setOffset(0); fetchReport() }}
//           className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
//         >
//           Apply
//         </button>

//         {(search || fromDate || toDate) && (
//           <button
//             onClick={() => { setSearch(""); setFromDate(""); setToDate(""); setOffset(0); fetchReport() }}
//             className="text-[12px] text-gray-400 hover:text-gray-600 transition-colors underline underline-offset-2"
//           >
//             Clear
//           </button>
//         )}
//       </div>

//       {/* ── CHARTS ── */}
//       {rows.length > 0 && (
//         <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">

//           {/* Chart header + toggle */}
//           <div className="flex items-center justify-between px-5 pt-5 pb-3">
//             <div>
//               <p className="text-[13px] font-semibold text-gray-800">Top Performing Beats</p>
//               <p className="text-[11px] text-gray-400 mt-0.5">Territory sales comparison</p>
//             </div>
//             <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
//               <button
//                 onClick={() => setActiveChart("area")}
//                 className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-medium transition-colors ${
//                   activeChart === "area"
//                     ? "bg-white text-indigo-600 shadow-sm"
//                     : "text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 <Activity size={12} />
//                 Area
//               </button>
//               <button
//                 onClick={() => setActiveChart("radar")}
//                 className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-medium transition-colors ${
//                   activeChart === "radar"
//                     ? "bg-white text-indigo-600 shadow-sm"
//                     : "text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 <LayoutGrid size={12} />
//                 Radar
//               </button>
//             </div>
//           </div>

//           <div className="px-5 pb-5">
//             {/* AREA CHART */}
//             {activeChart === "area" && (
//               <ResponsiveContainer width="100%" height={260}>
//                 <AreaChart data={areaData} margin={{ top: 4, right: 8, left: 8, bottom: 0 }}>
//                   <defs>
//                     <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
//                       <stop offset="5%" stopColor="#6366f1" stopOpacity={0.18} />
//                       <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
//                     </linearGradient>
//                   </defs>
//                   <CartesianGrid strokeDasharray="4 4" stroke="#f3f4f6" vertical={false} />
//                   <XAxis
//                     dataKey="beat"
//                     tick={{ fontSize: 11, fill: "#9ca3af", fontFamily: "'Sora','Inter',sans-serif" }}
//                     axisLine={false}
//                     tickLine={false}
//                   />
//                   <YAxis
//                     tick={{ fontSize: 11, fill: "#9ca3af", fontFamily: "'Sora','Inter',sans-serif" }}
//                     axisLine={false}
//                     tickLine={false}
//                     tickFormatter={(v) => "₹" + (v >= 100000 ? (v / 100000).toFixed(1) + "L" : v >= 1000 ? (v / 1000).toFixed(0) + "K" : v)}
//                   />
//                   <Tooltip content={<CustomTooltip />} />
//                   <Area
//                     type="monotone"
//                     dataKey="sales"
//                     stroke="#6366f1"
//                     strokeWidth={2.5}
//                     fill="url(#salesGrad)"
//                     dot={{ fill: "#6366f1", strokeWidth: 0, r: 4 }}
//                     activeDot={{ r: 6, fill: "#4338ca" }}
//                   />
//                 </AreaChart>
//               </ResponsiveContainer>
//             )}

//             {/* RADAR CHART */}
//             {activeChart === "radar" && (
//               <ResponsiveContainer width="100%" height={280}>
//                 <RadarChart data={radarData} margin={{ top: 10, right: 30, left: 30, bottom: 10 }}>
//                   <PolarGrid stroke="#e5e7eb" />
//                   <PolarAngleAxis
//                     dataKey="beat"
//                     tick={{ fontSize: 11, fill: "#6b7280", fontFamily: "'Sora','Inter',sans-serif" }}
//                   />
//                   <PolarRadiusAxis
//                     angle={30}
//                     tick={{ fontSize: 10, fill: "#9ca3af" }}
//                     tickFormatter={(v) => "₹" + (v >= 100000 ? (v / 100000).toFixed(1) + "L" : v >= 1000 ? (v / 1000).toFixed(0) + "K" : v)}
//                   />
//                   <Tooltip content={<RadarTooltip />} />
//                   <Radar
//                     name="Sales"
//                     dataKey="sales"
//                     stroke="#6366f1"
//                     fill="#6366f1"
//                     fillOpacity={0.15}
//                     strokeWidth={2}
//                     dot={{ fill: "#6366f1", r: 4 }}
//                   />
//                 </RadarChart>
//               </ResponsiveContainer>
//             )}
//           </div>
//         </div>
//       )}

//       {/* ── TABLE ── */}
//       <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse">
//             <thead>
//               <tr className="bg-indigo-600">
//                 {[
//                   { label: "Beat",          align: "left" },
//                   { label: "Shops Covered", align: "center" },
//                   { label: "Orders",        align: "center" },
//                   { label: "Qty Sold",      align: "center" },
//                   { label: "Sales Value",   align: "right" },
//                 ].map((col) => (
//                   <th
//                     key={col.label}
//                     className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide text-${col.align}`}
//                   >
//                     {col.label}
//                   </th>
//                 ))}
//               </tr>
//             </thead>

//             <tbody>
//               {rows.length === 0 ? (
//                 <tr>
//                   <td colSpan={5} className="text-center py-16 text-gray-400 text-sm">
//                     No data found
//                   </td>
//                 </tr>
//               ) : (
//                 rows.map((r, idx) => (
//                   <tr
//                     key={idx}
//                     className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
//                       idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
//                     }`}
//                   >
//                     <td className="px-4 py-3 font-medium text-indigo-600 whitespace-nowrap">{r.beat_name}</td>
//                     <td className="px-4 py-3 text-center text-gray-600">{r.shops_covered}</td>
//                     <td className="px-4 py-3 text-center text-gray-600">{r.total_orders}</td>
//                     <td className="px-4 py-3 text-center font-semibold text-gray-700">{r.qty_sold}</td>
//                     <td className="px-4 py-3 text-right font-mono font-semibold text-emerald-600 whitespace-nowrap">
//                       {fmt(r.sales_value)}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>

//             {/* Page Total Row */}
//             {rows.length > 0 && (
//               <tfoot>
//                 <tr className="bg-indigo-50 border-t-2 border-indigo-100">
//                   <td className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-indigo-400">
//                     Page Total
//                   </td>
//                   <td className="px-4 py-3 text-center font-bold text-gray-700">{pageTotals.shops}</td>
//                   <td className="px-4 py-3 text-center font-bold text-gray-700">{pageTotals.orders}</td>
//                   <td className="px-4 py-3 text-center font-bold text-gray-700">{pageTotals.qty}</td>
//                   <td className="px-4 py-3 text-right font-bold font-mono text-emerald-600 whitespace-nowrap">
//                     {fmt(pageTotals.sales)}
//                   </td>
//                 </tr>
//               </tfoot>
//             )}
//           </table>
//         </div>

//         {/* Pagination */}
//         <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
//           <p className="text-xs text-gray-400">
//             Showing {rows.length} of {pagination?.total_records ?? 0} rows
//           </p>
//           <div className="flex items-center gap-1">
//             <button
//               disabled={offset === 0}
//               onClick={() => setOffset(Math.max(0, offset - limit))}
//               className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 transition-colors"
//             >
//               <ChevronLeft size={14} />
//             </button>
//             <span className="px-3 text-[12px] text-gray-500 font-medium">
//               Page {Math.floor(offset / limit) + 1}
//             </span>
//             <button
//               disabled={rows.length < limit}
//               onClick={() => setOffset(offset + limit)}
//               className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 transition-colors"
//             >
//               <ChevronRight size={14} />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }






// v2


"use client"

import { useEffect, useMemo, useState } from "react"
import { api } from "../lib/api"
import ExcelJS from "exceljs"
import { saveAs } from "file-saver"
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  PolarRadiusAxis,
} from "recharts"
import {
  Map,
  IndianRupee,
  ShoppingCart,
  Package,
  Search,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  Store,
  LayoutGrid,
  Activity,
} from "lucide-react"

/* =====================================================
   TYPES
===================================================== */

interface BeatRow {
  beat_id: number
  beat_name: string
  shops_covered: number
  total_orders: number
  qty_sold: number
  sales_value: number
}

interface Summary {
  total_beats: number
  total_sales: number
  total_qty: number
  total_orders: number
  avg_sales_per_beat: number
}

interface Pagination {
  total_records: number
  limit: number
  offset: number
}

interface ApiResponse {
  summary: Summary
  rows: BeatRow[]
  pagination: Pagination
}

/* =====================================================
   HELPERS
===================================================== */

const fmt = (n: number) => "₹" + n.toLocaleString("en-IN")

const timestamp = () =>
  new Date().toISOString().slice(0, 16).replace("T", "_").replace(":", "-")

/* =====================================================
   CUSTOM TOOLTIP
===================================================== */

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div
      className="bg-white border border-gray-100 rounded-xl shadow-lg px-4 py-3"
      style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
    >
      <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="text-[13px] font-semibold text-indigo-600">
          {fmt(p.value)}
        </p>
      ))}
    </div>
  )
}

const RadarTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div
      className="bg-white border border-gray-100 rounded-xl shadow-lg px-3 py-2"
      style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
    >
      <p className="text-[12px] font-semibold text-gray-700">{payload[0]?.payload?.beat}</p>
      <p className="text-[11px] text-indigo-600 font-mono">{fmt(payload[0]?.value ?? 0)}</p>
    </div>
  )
}

/* =====================================================
   PAGE
===================================================== */

export default function BeatWiseSalesReport() {

  const [loading, setLoading] = useState(true)
  const [rows, setRows] = useState<BeatRow[]>([])
  const [summary, setSummary] = useState<Summary | null>(null)
  const [pagination, setPagination] = useState<Pagination | null>(null)
  const [search, setSearch] = useState("")
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")
  const [offset, setOffset] = useState(0)
  const [activeChart, setActiveChart] = useState<"area" | "radar">("area")

  const limit = 20

  /* ── API ── */
  const fetchReport = async () => {
    setLoading(true)
    try {
      const params: any = { limit, offset }
      if (search) params.search = search
      if (fromDate) params.from_date = fromDate
      if (toDate) params.to_date = toDate
      const res = await api.get("/reports/beat-wise-sales", { params })
      const data: ApiResponse = res.data
      setRows(data.rows || [])
      setSummary(data.summary)
      setPagination(data.pagination)
    } catch (err) {
      console.error("Failed to fetch report", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchReport() }, [offset])

  /* ── AREA CHART DATA ── */
  const areaData = useMemo(() =>
    [...rows]
      .sort((a, b) => b.sales_value - a.sales_value)
      .slice(0, 8)
      .map((r) => ({
        beat: r.beat_name.length > 12 ? r.beat_name.slice(0, 12) + "…" : r.beat_name,
        sales: r.sales_value,
        orders: r.total_orders,
      })),
    [rows]
  )

  /* ── RADAR CHART DATA ── */
  const radarData = useMemo(() =>
    [...rows]
      .sort((a, b) => b.sales_value - a.sales_value)
      .slice(0, 6)
      .map((r) => ({
        beat: r.beat_name.length > 10 ? r.beat_name.slice(0, 10) + "…" : r.beat_name,
        sales: r.sales_value,
        orders: r.total_orders,
        qty: r.qty_sold,
      })),
    [rows]
  )

  /* ── EXPORT ── */
  const exportExcel = async () => {
    if (!rows.length) return

    const workbook = new ExcelJS.Workbook()

    /* =========================
       SHEET 1 - BEAT SALES
    ========================= */

    const worksheet = workbook.addWorksheet("Beat Wise Sales")

    worksheet.views = [
      {
        state: "frozen",
        ySplit: 1,
      },
    ]

    const headers = [
      "Beat",
      "Shops Covered",
      "Total Orders",
      "Qty Sold",
      "Sales Value",
    ]

    worksheet.addRow(headers)

    rows.forEach((r) => {
      worksheet.addRow([
        r.beat_name,
        r.shops_covered,
        r.total_orders,
        r.qty_sold,
        r.sales_value,
      ])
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

    headerRow.alignment = {
      horizontal: "center",
      vertical: "middle",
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

    worksheet.getColumn(5).numFmt = '₹#,##0.00'

    /* =========================
       SHEET 2 - SUMMARY
    ========================= */

    const summarySheet = workbook.addWorksheet("Summary")

    summarySheet.addRow(["Metric", "Value"])

    summarySheet.addRow(["Total Beats", summary?.total_beats ?? 0])
    summarySheet.addRow(["Total Sales", summary?.total_sales ?? 0])
    summarySheet.addRow(["Total Quantity", summary?.total_qty ?? 0])
    summarySheet.addRow(["Total Orders", summary?.total_orders ?? 0])
    summarySheet.addRow(["Average Sales Per Beat", summary?.avg_sales_per_beat ?? 0])

    const summaryHeader = summarySheet.getRow(1)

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
       SHEET 3 - CHART DATA
    ========================= */

    const analyticsSheet = workbook.addWorksheet("Analytics")

    analyticsSheet.addRow(["Beat", "Sales", "Orders"])

    areaData.forEach((item) => {
      analyticsSheet.addRow([item.beat, item.sales, item.orders])
    })

    /* =========================
       DOWNLOAD
    ========================= */

    const buffer = await workbook.xlsx.writeBuffer()

    saveAs(
      new Blob([buffer]),
      `beat_wise_sales_${timestamp()}.xlsx`
    )
  }

  /* ── LOADING ── */
  if (loading && !summary) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 font-medium">Loading report…</p>
        </div>
      </div>
    )
  }

  const pageTotals = {
    shops: rows.reduce((s, r) => s + r.shops_covered, 0),
    orders: rows.reduce((s, r) => s + r.total_orders, 0),
    qty: rows.reduce((s, r) => s + r.qty_sold, 0),
    sales: rows.reduce((s, r) => s + r.sales_value, 0),
  }

  /* ── UI ── */
  return (
    <div
      className="min-h-screen bg-gray-50 p-6 space-y-5"
      style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
    >

      {/* ── HEADER ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
            Beat Wise Sales Report
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Territory performance analytics dashboard</p>
        </div>
        <button
          onClick={exportExcel}
          disabled={rows.length === 0}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-40"
        >
          <FileSpreadsheet size={15} />
          Export Excel
        </button>
      </div>

      {/* ── KPI CARDS ── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          { label: "Total Beats",      value: summary?.total_beats ?? 0,             sub: "active territories",  icon: Map,          color: "bg-indigo-50 text-indigo-600" },
          { label: "Total Sales",      value: fmt(summary?.total_sales ?? 0),         sub: "territory sales",     icon: IndianRupee,  color: "bg-emerald-50 text-emerald-600" },
          { label: "Total Quantity",   value: summary?.total_qty ?? 0,                sub: "units sold",          icon: Package,      color: "bg-amber-50 text-amber-600" },
          { label: "Orders",           value: summary?.total_orders ?? 0,             sub: "invoice count",       icon: ShoppingCart, color: "bg-blue-50 text-blue-600" },
          { label: "Avg / Beat",       value: fmt(summary?.avg_sales_per_beat ?? 0),  sub: "territory average",   icon: Store,        color: "bg-purple-50 text-purple-600" },
        ].map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
                  <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
                  <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
                  <Icon size={18} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── FILTERS ── */}
      <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search beat…"
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-gray-400 font-medium">From</span>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-gray-400 font-medium">To</span>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <button
          onClick={() => { setOffset(0); fetchReport() }}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Apply
        </button>

        {(search || fromDate || toDate) && (
          <button
            onClick={() => { setSearch(""); setFromDate(""); setToDate(""); setOffset(0); fetchReport() }}
            className="text-[12px] text-gray-400 hover:text-gray-600 transition-colors underline underline-offset-2"
          >
            Clear
          </button>
        )}
      </div>

      {/* ── CHARTS ── */}
      {rows.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">

          {/* Chart header + toggle */}
          <div className="flex items-center justify-between px-5 pt-5 pb-3">
            <div>
              <p className="text-[13px] font-semibold text-gray-800">Top Performing Beats</p>
              <p className="text-[11px] text-gray-400 mt-0.5">Territory sales comparison</p>
            </div>
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActiveChart("area")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-medium transition-colors ${
                  activeChart === "area"
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <Activity size={12} />
                Area
              </button>
              <button
                onClick={() => setActiveChart("radar")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-medium transition-colors ${
                  activeChart === "radar"
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <LayoutGrid size={12} />
                Radar
              </button>
            </div>
          </div>

          <div className="px-5 pb-5">
            {/* AREA CHART */}
            {activeChart === "area" && (
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={areaData} margin={{ top: 4, right: 8, left: 8, bottom: 0 }}>
                  <defs>
                    <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="4 4" stroke="#f3f4f6" vertical={false} />
                  <XAxis
                    dataKey="beat"
                    tick={{ fontSize: 11, fill: "#9ca3af", fontFamily: "'Sora','Inter',sans-serif" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#9ca3af", fontFamily: "'Sora','Inter',sans-serif" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => "₹" + (v >= 100000 ? (v / 100000).toFixed(1) + "L" : v >= 1000 ? (v / 1000).toFixed(0) + "K" : v)}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    fill="url(#salesGrad)"
                    dot={{ fill: "#6366f1", strokeWidth: 0, r: 4 }}
                    activeDot={{ r: 6, fill: "#4338ca" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}

            {/* RADAR CHART */}
            {activeChart === "radar" && (
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={radarData} margin={{ top: 10, right: 30, left: 30, bottom: 10 }}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis
                    dataKey="beat"
                    tick={{ fontSize: 11, fill: "#6b7280", fontFamily: "'Sora','Inter',sans-serif" }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    tick={{ fontSize: 10, fill: "#9ca3af" }}
                    tickFormatter={(v) => "₹" + (v >= 100000 ? (v / 100000).toFixed(1) + "L" : v >= 1000 ? (v / 1000).toFixed(0) + "K" : v)}
                  />
                  <Tooltip content={<RadarTooltip />} />
                  <Radar
                    name="Sales"
                    dataKey="sales"
                    stroke="#6366f1"
                    fill="#6366f1"
                    fillOpacity={0.15}
                    strokeWidth={2}
                    dot={{ fill: "#6366f1", r: 4 }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      )}

      {/* ── TABLE ── */}
      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-600">
                {[
                  { label: "Beat",          align: "left" },
                  { label: "Shops Covered", align: "center" },
                  { label: "Orders",        align: "center" },
                  { label: "Qty Sold",      align: "center" },
                  { label: "Sales Value",   align: "right" },
                ].map((col) => (
                  <th
                    key={col.label}
                    className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide text-${col.align}`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-16 text-gray-400 text-sm">
                    No data found
                  </td>
                </tr>
              ) : (
                rows.map((r, idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
                      idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                    }`}
                  >
                    <td className="px-4 py-3 font-medium text-indigo-600 whitespace-nowrap">{r.beat_name}</td>
                    <td className="px-4 py-3 text-center text-gray-600">{r.shops_covered}</td>
                    <td className="px-4 py-3 text-center text-gray-600">{r.total_orders}</td>
                    <td className="px-4 py-3 text-center font-semibold text-gray-700">{r.qty_sold}</td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-emerald-600 whitespace-nowrap">
                      {fmt(r.sales_value)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>

            {/* Page Total Row */}
            {rows.length > 0 && (
              <tfoot>
                <tr className="bg-indigo-50 border-t-2 border-indigo-100">
                  <td className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-indigo-400">
                    Page Total
                  </td>
                  <td className="px-4 py-3 text-center font-bold text-gray-700">{pageTotals.shops}</td>
                  <td className="px-4 py-3 text-center font-bold text-gray-700">{pageTotals.orders}</td>
                  <td className="px-4 py-3 text-center font-bold text-gray-700">{pageTotals.qty}</td>
                  <td className="px-4 py-3 text-right font-bold font-mono text-emerald-600 whitespace-nowrap">
                    {fmt(pageTotals.sales)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            Showing {rows.length} of {pagination?.total_records ?? 0} rows
          </p>
          <div className="flex items-center gap-1">
            <button
              disabled={offset === 0}
              onClick={() => setOffset(Math.max(0, offset - limit))}
              className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 transition-colors"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="px-3 text-[12px] text-gray-500 font-medium">
              Page {Math.floor(offset / limit) + 1}
            </span>
            <button
              disabled={rows.length < limit}
              onClick={() => setOffset(offset + limit)}
              className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 transition-colors"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}