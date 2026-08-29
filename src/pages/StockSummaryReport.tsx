// "use client"

// import { useEffect, useMemo, useState } from "react"

// import { api } from "../lib/api"

// import * as XLSX from "xlsx"

// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid
// } from "recharts"

// import {
//   Package,
//   ArrowDownCircle,
//   ArrowUpCircle,
//   AlertTriangle,
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   FileSpreadsheet
// } from "lucide-react"

// /* =====================================================
//    TYPES
// ===================================================== */

// interface StockRow {

//   product_id: number

//   brand: string

//   category: string

//   product_name: string

//   item_code: string

//   inward_qty: number

//   outward_qty: number

//   closing_stock: number

// }

// interface Summary {

//   total_inward: number

//   total_outward: number

//   total_closing_stock: number

//   low_stock_items: number

// }

// interface Pagination {

//   total_records: number

//   limit: number

//   offset: number

// }

// interface ApiResponse {

//   summary: Summary

//   rows: StockRow[]

//   pagination: Pagination

// }

// /* =====================================================
//    HELPERS
// ===================================================== */

// const timestamp = () =>
//   new Date()
//     .toISOString()
//     .slice(0, 16)
//     .replace("T", "_")
//     .replace(":", "-")

// /* =====================================================
//    PAGE
// ===================================================== */

// export default function StockSummaryReport() {

//   /* =====================================================
//      STATES
//   ===================================================== */

//   const [loading, setLoading] = useState(true)

//   const [rows, setRows] = useState<StockRow[]>([])

//   const [summary, setSummary] =
//     useState<Summary | null>(null)

//   const [pagination, setPagination] =
//     useState<Pagination | null>(null)

//   const [search, setSearch] = useState("")

//   const [brand, setBrand] = useState("")

//   const [category, setCategory] = useState("")

//   const [offset, setOffset] = useState(0)

//   const limit = 20

//   /* =====================================================
//      API
//   ===================================================== */

//   const fetchReport = async () => {

//     setLoading(true)

//     try {

//       const params: any = {
//         limit,
//         offset
//       }

//       if (search)
//         params.search = search

//       if (brand)
//         params.brand = brand

//       if (category)
//         params.category = category

//       const res = await api.get(
//         "/reports/stock-summary",
//         { params }
//       )

//       const data: ApiResponse = res.data

//       setRows(data.rows || [])

//       setSummary(data.summary)

//       setPagination(data.pagination)

//     } catch (err) {

//       console.error(
//         "Failed to fetch stock summary",
//         err
//       )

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

//   const topStockProducts = useMemo(() => {

//     return [...rows]
//       .sort(
//         (a, b) =>
//           b.closing_stock -
//           a.closing_stock
//       )
//       .slice(0, 8)

//   }, [rows])

//   /* =====================================================
//      EXPORT
//   ===================================================== */

//   const exportExcel = () => {

//     if (rows.length === 0) return

//     const headers = [

//       "Brand",

//       "Category",

//       "Product",

//       "Item Code",

//       "Inward Qty",

//       "Outward Qty",

//       "Closing Stock"

//     ]

//     const data = rows.map((r) => [

//       r.brand,

//       r.category,

//       r.product_name,

//       r.item_code,

//       r.inward_qty,

//       r.outward_qty,

//       r.closing_stock

//     ])

//     const ws = XLSX.utils.aoa_to_sheet([
//       headers,
//       ...data
//     ])

//     ws["!cols"] = headers.map(() => ({
//       wch: 24
//     }))

//     const wb = XLSX.utils.book_new()

//     XLSX.utils.book_append_sheet(
//       wb,
//       ws,
//       "Stock Summary"
//     )

//     XLSX.writeFile(
//       wb,
//       `stock_summary_${timestamp()}.xlsx`
//     )

//   }

//   /* =====================================================
//      LOADING
//   ===================================================== */

//   if (loading && !summary) {

//     return (

//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">

//         <div className="flex flex-col items-center gap-3">

//           <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />

//           <p className="text-sm text-gray-500">

//             Loading stock summary...

//           </p>

//         </div>

//       </div>

//     )

//   }

//   /* =====================================================
//      UI
//   ===================================================== */

//   return (

//     <div
//       className="min-h-screen bg-gray-50 p-6 space-y-5"
//       style={{
//         fontFamily: "'Sora', 'Inter', sans-serif"
//       }}
//     >

//       {/* =====================================================
//           HEADER
//       ===================================================== */}

//       <div>

//         <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">

//           Stock Summary Report

//         </h1>

//         <p className="text-sm text-gray-500 mt-1">

//           Inventory inward / outward analytics

//         </p>

//       </div>

//       {/* =====================================================
//           KPI CARDS
//       ===================================================== */}

//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">

//         {[
//           {
//             label: "Total Inward",
//             value:
//               summary?.total_inward || 0,
//             sub: "purchase stock",
//             icon: ArrowDownCircle
//           },

//           {
//             label: "Total Outward",
//             value:
//               summary?.total_outward || 0,
//             sub: "sales stock",
//             icon: ArrowUpCircle
//           },

//           {
//             label: "Closing Stock",
//             value:
//               summary?.total_closing_stock || 0,
//             sub: "available inventory",
//             icon: Package
//           },

//           {
//             label: "Low Stock Items",
//             value:
//               summary?.low_stock_items || 0,
//             sub: "below threshold",
//             icon: AlertTriangle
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

//                   <p className="text-[11px] text-gray-400 mt-1">

//                     {s.sub}

//                   </p>

//                 </div>

//                 <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">

//                   <Icon
//                     size={18}
//                     className="text-indigo-600"
//                   />

//                 </div>

//               </div>

//             </div>

//           )

//         })}

//       </div>

//       {/* =====================================================
//           FILTERS
//       ===================================================== */}

//       <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-wrap gap-3">

//         {/* SEARCH */}

//         <div className="relative flex-1 min-w-[220px]">

//           <Search
//             size={15}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//           />

//           <input
//             value={search}
//             onChange={(e) =>
//               setSearch(e.target.value)
//             }
//             placeholder="Search product..."
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50"
//           />

//         </div>

//         {/* BRAND */}

//         <input
//           value={brand}
//           onChange={(e) =>
//             setBrand(e.target.value)
//           }
//           placeholder="Brand"
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

//         {/* CATEGORY */}

//         <input
//           value={category}
//           onChange={(e) =>
//             setCategory(e.target.value)
//           }
//           placeholder="Category"
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

//         {/* APPLY */}

//         <button
//           onClick={() => {

//             setOffset(0)

//             fetchReport()

//           }}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium"
//         >

//           Apply Filters

//         </button>

//         {/* EXPORT */}

//         <button
//           onClick={exportExcel}
//           disabled={rows.length === 0}
//           className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm px-4 py-2 rounded-lg font-medium disabled:opacity-40"
//         >

//           <FileSpreadsheet size={15} />

//           Export Excel

//         </button>

//       </div>

//       {/* =====================================================
//           CHART
//       ===================================================== */}

//       {rows.length > 0 && (

//         <div className="bg-white border border-gray-100 rounded-xl p-5">

//           <p className="text-[13px] font-semibold text-gray-700 mb-1">

//             Top Closing Stock Products

//           </p>

//           <p className="text-[11px] text-gray-400 mb-4">

//             Highest available inventory

//           </p>

//           <ResponsiveContainer width="100%" height={280}>

//             <BarChart data={topStockProducts}>

//               <CartesianGrid
//                 strokeDasharray="4 4"
//                 stroke="#e5e7eb"
//                 vertical={false}
//               />

//               <XAxis
//                 dataKey="product_name"
//                 tick={{
//                   fontSize: 10,
//                   fill: "#9ca3af"
//                 }}
//                 axisLine={false}
//                 tickLine={false}
//                 interval={0}
//                 tickFormatter={(v: string) =>
//                   v.length > 12
//                     ? v.slice(0, 12) + "…"
//                     : v
//                 }
//               />

//               <YAxis
//                 tick={{
//                   fontSize: 11,
//                   fill: "#9ca3af"
//                 }}
//                 axisLine={false}
//                 tickLine={false}
//               />

//               <Tooltip />

//               <Bar
//                 dataKey="closing_stock"
//                 fill="#6366f1"
//                 radius={[4, 4, 0, 0]}
//               />

//             </BarChart>

//           </ResponsiveContainer>

//         </div>

//       )}

//       {/* =====================================================
//           TABLE
//       ===================================================== */}

//       <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">

//         <div className="overflow-x-auto">

//           <table className="w-full text-sm border-collapse">

//             <thead>

//               <tr className="bg-indigo-600">

//                 {[
//                   "Brand",
//                   "Category",
//                   "Product",
//                   "Item Code",
//                   "Inward Qty",
//                   "Outward Qty",
//                   "Closing Stock"
//                 ].map((col) => (

//                   <th
//                     key={col}
//                     className="px-4 py-3 text-left text-[12px] font-bold text-white whitespace-nowrap"
//                   >

//                     {col}

//                   </th>

//                 ))}

//               </tr>

//             </thead>

//             <tbody>

//               {rows.length === 0 ? (

//                 <tr>

//                   <td
//                     colSpan={7}
//                     className="text-center py-16 text-gray-400"
//                   >

//                     No stock data found

//                   </td>

//                 </tr>

//               ) : (

//                 rows.map((r, idx) => (

//                   <tr
//                     key={idx}
//                     className={`border-b border-gray-50 hover:bg-indigo-50/40 ${
//                       idx % 2 === 0
//                         ? "bg-white"
//                         : "bg-gray-50/40"
//                     }`}
//                   >

//                     <td className="px-4 py-3 font-medium whitespace-nowrap">

//                       {r.brand}

//                     </td>

//                     <td className="px-4 py-3 whitespace-nowrap">

//                       {r.category}

//                     </td>

//                     <td className="px-4 py-3 min-w-[240px] text-indigo-600 font-medium">

//                       {r.product_name}

//                     </td>

//                     <td className="px-4 py-3 font-mono text-[12px] whitespace-nowrap">

//                       {r.item_code}

//                     </td>

//                     <td className="px-4 py-3 text-center font-semibold text-green-700">

//                       {r.inward_qty}

//                     </td>

//                     <td className="px-4 py-3 text-center font-semibold text-red-600">

//                       {r.outward_qty}

//                     </td>

//                     <td className="px-4 py-3 text-center font-bold text-indigo-700">

//                       {r.closing_stock}

//                     </td>

//                   </tr>

//                 ))

//               )}

//             </tbody>

//             {/* =====================================================
//                 TOTALS
//             ===================================================== */}

//             {rows.length > 0 && (

//               <tfoot>

//                 <tr className="bg-amber-50 border-t-2 border-indigo-200">

//                   <td
//                     colSpan={4}
//                     className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500"
//                   >

//                     Page Total

//                   </td>

//                   <td className="px-4 py-3 text-center font-bold text-green-700">

//                     {
//                       rows.reduce(
//                         (sum, r) =>
//                           sum + r.inward_qty,
//                         0
//                       )
//                     }

//                   </td>

//                   <td className="px-4 py-3 text-center font-bold text-red-600">

//                     {
//                       rows.reduce(
//                         (sum, r) =>
//                           sum + r.outward_qty,
//                         0
//                       )
//                     }

//                   </td>

//                   <td className="px-4 py-3 text-center font-bold text-indigo-700">

//                     {
//                       rows.reduce(
//                         (sum, r) =>
//                           sum +
//                           r.closing_stock,
//                         0
//                       )
//                     }

//                   </td>

//                 </tr>

//               </tfoot>

//             )}

//           </table>

//         </div>

//         {/* =====================================================
//             PAGINATION
//         ===================================================== */}

//         <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">

//           <p className="text-xs text-gray-400">

//             Showing {rows.length} of{" "}
//             {pagination?.total_records || 0} rows

//           </p>

//           <div className="flex items-center gap-1">

//             <button
//               disabled={offset === 0}
//               onClick={() =>
//                 setOffset(
//                   Math.max(0, offset - limit)
//                 )
//               }
//               className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40"
//             >

//               <ChevronLeft size={15} />

//             </button>

//             <button
//               disabled={
//                 rows.length < limit
//               }
//               onClick={() =>
//                 setOffset(offset + limit)
//               }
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



// V2
"use client"

import { useEffect, useMemo, useState } from "react"
import { api } from "../lib/api"
import ExcelJS from "exceljs"
import { saveAs } from "file-saver"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts"
import {
  Package,
  ArrowDownCircle,
  ArrowUpCircle,
  AlertTriangle,
  Search,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet
} from "lucide-react"

/* =====================================================
   TYPES
===================================================== */

interface StockRow {
  product_id: number
  brand: string
  category: string
  product_name: string
  item_code: string
  inward_qty: number
  outward_qty: number
  closing_stock: number
}

interface Summary {
  total_inward: number
  total_outward: number
  total_closing_stock: number
  low_stock_items: number
}

interface Pagination {
  total_records: number
  limit: number
  offset: number
}

interface ApiResponse {
  summary: Summary
  rows: StockRow[]
  pagination: Pagination
}

/* =====================================================
   HELPERS
===================================================== */

const timestamp = () =>
  new Date()
    .toISOString()
    .slice(0, 16)
    .replace("T", "_")
    .replace(":", "-")

/* =====================================================
   PAGE
===================================================== */

export default function StockSummaryReport() {

  const [loading, setLoading] = useState(true)
  const [rows, setRows] = useState<StockRow[]>([])
  const [summary, setSummary] = useState<Summary | null>(null)
  const [pagination, setPagination] = useState<Pagination | null>(null)
  const [search, setSearch] = useState("")
  const [brand, setBrand] = useState("")
  const [category, setCategory] = useState("")
  const [offset, setOffset] = useState(0)

  const limit = 20

  /* ── API ── */
  const fetchReport = async () => {
    setLoading(true)
    try {
      const params: any = { limit, offset }
      if (search) params.search = search
      if (brand) params.brand = brand
      if (category) params.category = category
      const res = await api.get("/reports/stock-summary", { params })
      const data: ApiResponse = res.data
      setRows(data.rows || [])
      setSummary(data.summary)
      setPagination(data.pagination)
    } catch (err) {
      console.error("Failed to fetch stock summary", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchReport() }, [offset])

  /* ── CHART DATA ── */
  const topStockProducts = useMemo(() =>
    [...rows]
      .sort((a, b) => b.closing_stock - a.closing_stock)
      .slice(0, 8),
    [rows]
  )

  /* ── EXPORT ── */
  const exportExcel = async () => {
    if (rows.length === 0) return

    const workbook = new ExcelJS.Workbook()

    /* =========================
       STOCK SUMMARY SHEET
    ========================= */

    const worksheet = workbook.addWorksheet("Stock Summary")

    worksheet.views = [{ state: "frozen", ySplit: 1 }]

    const headers = [
      "Brand",
      "Category",
      "Product",
      "Item Code",
      "Inward Qty",
      "Outward Qty",
      "Closing Stock",
    ]

    worksheet.addRow(headers)

    rows.forEach((r) => {
      worksheet.addRow([
        r.brand,
        r.category,
        r.product_name,
        r.item_code,
        r.inward_qty,
        r.outward_qty,
        r.closing_stock,
      ])
    })

    const headerRow = worksheet.getRow(1)

    headerRow.font = { bold: true, color: { argb: "FFFFFFFF" } }
    headerRow.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF4F46E5" } }
    headerRow.alignment = { horizontal: "center", vertical: "middle" }

    worksheet.columns.forEach((column) => {
      let maxLength = 20
      column.eachCell?.({ includeEmpty: true }, (cell) => {
        const len = cell.value ? cell.value.toString().length : 10
        if (len > maxLength) maxLength = len
      })
      column.width = maxLength + 3
    })

    /* =========================
       SUMMARY SHEET
    ========================= */

    const summarySheet = workbook.addWorksheet("Summary")

    summarySheet.addRow(["Metric", "Value"])
    summarySheet.addRow(["Total Inward", summary?.total_inward ?? 0])
    summarySheet.addRow(["Total Outward", summary?.total_outward ?? 0])
    summarySheet.addRow(["Closing Stock", summary?.total_closing_stock ?? 0])
    summarySheet.addRow(["Low Stock Items", summary?.low_stock_items ?? 0])

    const summaryHeader = summarySheet.getRow(1)
    summaryHeader.font = { bold: true, color: { argb: "FFFFFFFF" } }
    summaryHeader.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF059669" } }

    /* =========================
       ANALYTICS SHEET
    ========================= */

    const analyticsSheet = workbook.addWorksheet("Analytics")

    analyticsSheet.addRow(["Product", "Closing Stock"])

    topStockProducts.forEach((item) => {
      analyticsSheet.addRow([item.product_name, item.closing_stock])
    })

    /* =========================
       DOWNLOAD
    ========================= */

    const buffer = await workbook.xlsx.writeBuffer()

    saveAs(
      new Blob([buffer]),
      `stock_summary_${timestamp()}.xlsx`
    )
  }

  /* ── LOADING ── */
  if (loading && !summary) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500">Loading stock summary...</p>
        </div>
      </div>
    )
  }

  /* ── UI ── */
  return (
    <div
      className="min-h-screen bg-gray-50 p-6 space-y-5"
      style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
    >

      {/* ── HEADER ── */}
      <div>
        <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
          Stock Summary Report
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Inventory inward / outward analytics
        </p>
      </div>

      {/* ── KPI CARDS ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Inward",    value: summary?.total_inward || 0,         sub: "purchase stock",      icon: ArrowDownCircle },
          { label: "Total Outward",   value: summary?.total_outward || 0,        sub: "sales stock",         icon: ArrowUpCircle },
          { label: "Closing Stock",   value: summary?.total_closing_stock || 0,  sub: "available inventory", icon: Package },
          { label: "Low Stock Items", value: summary?.low_stock_items || 0,      sub: "below threshold",     icon: AlertTriangle },
        ].map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">
                    {s.label}
                  </p>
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

        <div className="relative flex-1 min-w-[220px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50"
          />
        </div>

        <input
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Brand"
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category"
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        <button
          onClick={() => { setOffset(0); fetchReport() }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium"
        >
          Apply Filters
        </button>

        <button
          onClick={exportExcel}
          disabled={rows.length === 0}
          className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm px-4 py-2 rounded-lg font-medium disabled:opacity-40"
        >
          <FileSpreadsheet size={15} />
          Export Excel
        </button>

      </div>

      {/* ── CHART ── */}
      {rows.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-xl p-5">
          <p className="text-[13px] font-semibold text-gray-700 mb-1">
            Top Closing Stock Products
          </p>
          <p className="text-[11px] text-gray-400 mb-4">
            Highest available inventory
          </p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={topStockProducts}>
              <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" vertical={false} />
              <XAxis
                dataKey="product_name"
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
              />
              <Tooltip />
              <Bar dataKey="closing_stock" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* ── TABLE ── */}
      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-600">
                {["Brand", "Category", "Product", "Item Code", "Inward Qty", "Outward Qty", "Closing Stock"].map((col) => (
                  <th
                    key={col}
                    className="px-4 py-3 text-left text-[12px] font-bold text-white whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-gray-400">
                    No stock data found
                  </td>
                </tr>
              ) : (
                rows.map((r, idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-gray-50 hover:bg-indigo-50/40 ${
                      idx % 2 === 0 ? "bg-white" : "bg-gray-50/40"
                    }`}
                  >
                    <td className="px-4 py-3 font-medium whitespace-nowrap">{r.brand}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{r.category}</td>
                    <td className="px-4 py-3 min-w-[240px] text-indigo-600 font-medium">{r.product_name}</td>
                    <td className="px-4 py-3 font-mono text-[12px] whitespace-nowrap">{r.item_code}</td>
                    <td className="px-4 py-3 text-center font-semibold text-green-700">{r.inward_qty}</td>
                    <td className="px-4 py-3 text-center font-semibold text-red-600">{r.outward_qty}</td>
                    <td className="px-4 py-3 text-center font-bold text-indigo-700">{r.closing_stock}</td>
                  </tr>
                ))
              )}
            </tbody>

            {rows.length > 0 && (
              <tfoot>
                <tr className="bg-amber-50 border-t-2 border-indigo-200">
                  <td colSpan={4} className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500">
                    Page Total
                  </td>
                  <td className="px-4 py-3 text-center font-bold text-green-700">
                    {rows.reduce((sum, r) => sum + r.inward_qty, 0)}
                  </td>
                  <td className="px-4 py-3 text-center font-bold text-red-600">
                    {rows.reduce((sum, r) => sum + r.outward_qty, 0)}
                  </td>
                  <td className="px-4 py-3 text-center font-bold text-indigo-700">
                    {rows.reduce((sum, r) => sum + r.closing_stock, 0)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* ── PAGINATION ── */}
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