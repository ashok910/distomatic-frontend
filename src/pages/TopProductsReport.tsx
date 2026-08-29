// // v1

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
//   CartesianGrid,
//   Cell
// } from "recharts"
// import {
//   Package,
//   IndianRupee,
//   ShoppingCart,
//   Layers3,
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   FileSpreadsheet
// } from "lucide-react"

// /* =====================================================
//    TYPES
// ===================================================== */

// interface ProductRow {
//   product_id: number
//   brand_name: string
//   product_category: string
//   product_sub_category: string
//   product_name: string
//   item_code: string
//   qty_sold: number
//   sales_value: number
//   avg_price: number
//   total_orders: number
// }

// interface Summary {
//   total_products: number
//   total_qty: number
//   total_sales: number
//   avg_order_value: number
// }

// interface Pagination {
//   total_records: number
//   limit: number
//   offset: number
// }

// interface ApiResponse {
//   summary: Summary
//   rows: ProductRow[]
//   pagination: Pagination
// }

// /* =====================================================
//    HELPERS
// ===================================================== */

// const fmt = (n: number) =>
//   "₹" + n.toLocaleString("en-IN")

// const timestamp = () =>
//   new Date()
//     .toISOString()
//     .slice(0, 16)
//     .replace("T", "_")
//     .replace(":", "-")

// // Gradient palette — top product gets richest colour
// const BAR_COLORS = [
//   "#6366f1", // indigo-500
//   "#818cf8", // indigo-400
//   "#a5b4fc", // indigo-300
//   "#c7d2fe", // indigo-200
//   "#e0e7ff", // indigo-100
//   "#ede9fe"  // violet-100
// ]

// /* =====================================================
//    CUSTOM TOOLTIP
// ===================================================== */

// const CustomTooltip = ({
//   active,
//   payload,
//   label
// }: any) => {
//   if (!active || !payload?.length) return null
//   const d = payload[0]
//   return (
//     <div className="bg-white border border-gray-100 shadow-lg rounded-xl px-4 py-3 text-sm min-w-[200px]">
//       <p className="font-semibold text-gray-800 mb-2 leading-snug">
//         {label}
//       </p>
//       <div className="flex items-center justify-between gap-6">
//         <span className="text-gray-400 text-[12px]">Sales Value</span>
//         <span className="font-bold text-indigo-600">
//           {"₹" + Number(d.value).toLocaleString("en-IN")}
//         </span>
//       </div>
//     </div>
//   )
// }

// /* =====================================================
//    PAGE
// ===================================================== */

// export default function TopProductsReport() {

//   /* =====================================================
//      STATES
//   ===================================================== */

//   const [loading, setLoading] = useState(true)
//   const [rows, setRows] = useState<ProductRow[]>([])
//   const [summary, setSummary] = useState<Summary | null>(null)
//   const [pagination, setPagination] = useState<Pagination | null>(null)
//   const [search, setSearch] = useState("")
//   const [brand, setBrand] = useState("")
//   const [fromDate, setFromDate] = useState("")
//   const [toDate, setToDate] = useState("")
//   const [offset, setOffset] = useState(0)

//   const limit = 20

//   /* =====================================================
//      API
//   ===================================================== */

//   const fetchReport = async () => {
//     setLoading(true)
//     try {
//       const params: any = { limit, offset }
//       if (search) params.search = search
//       if (brand) params.brand = brand
//       if (fromDate) params.from_date = fromDate
//       if (toDate) params.to_date = toDate

//       const res = await api.get("/reports/top-products", { params })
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

//   /* =====================================================
//      EFFECT
//   ===================================================== */

//   useEffect(() => {
//     fetchReport()
//   }, [offset])

//   /* =====================================================
//      CHART DATA
//      Top 8 products by sales, sorted descending so the
//      highest bar sits at the TOP of a horizontal chart.
//   ===================================================== */

//   const chartData = useMemo(() => {
//     return [...rows]
//       .sort((a, b) => b.sales_value - a.sales_value)
//       .slice(0, 8)
//       .reverse() // recharts horizontal: last item renders at top
//       .map((r) => ({
//         // Keep full name for tooltip; truncate only for Y-axis label
//         name: r.product_name,
//         label:
//           r.product_name.length > 28
//             ? r.product_name.slice(0, 28) + "…"
//             : r.product_name,
//         sales: r.sales_value,
//         qty: r.qty_sold
//       }))
//   }, [rows])

//   // Dynamic chart height: 52px per bar, minimum 260
//   const chartHeight = Math.max(260, chartData.length * 52)

//   /* =====================================================
//      EXPORT EXCEL
//   ===================================================== */

//   const exportExcel = () => {
//     if (rows.length === 0) return

//     const headers = [
//       "Brand", "Category", "Sub Category", "Product",
//       "Item Code", "Qty Sold", "Sales Value", "Average Price", "Total Orders"
//     ]
//     const data = rows.map((r) => [
//       r.brand_name, r.product_category, r.product_sub_category,
//       r.product_name, r.item_code, r.qty_sold,
//       r.sales_value, r.avg_price, r.total_orders
//     ])

//     const ws = XLSX.utils.aoa_to_sheet([headers, ...data])
//     ws["!cols"] = headers.map(() => ({ wch: 22 }))

//     const wb = XLSX.utils.book_new()
//     XLSX.utils.book_append_sheet(wb, ws, "Top Products")
//     XLSX.writeFile(wb, `top_products_${timestamp()}.xlsx`)
//   }

//   /* =====================================================
//      LOADING
//   ===================================================== */

//   if (loading && !summary) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500">Loading report...</p>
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
//       style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//     >

//       {/* =====================================================
//           HEADER
//       ===================================================== */}

//       <div>
//         <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
//           Top Products Report
//         </h1>
//         <p className="text-sm text-gray-500 mt-1">
//           Product sales analytics dashboard
//         </p>
//       </div>

//       {/* =====================================================
//           KPI CARDS
//       ===================================================== */}

//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
//         {[
//           {
//             label: "Total Products",
//             value: summary?.total_products || 0,
//             sub: "products sold",
//             icon: Layers3
//           },
//           {
//             label: "Total Quantity",
//             value: summary?.total_qty || 0,
//             sub: "units sold",
//             icon: Package
//           },
//           {
//             label: "Total Sales",
//             value: fmt(summary?.total_sales || 0),
//             sub: "gross sales",
//             icon: IndianRupee
//           },
//           {
//             label: "Avg Order Value",
//             value: fmt(summary?.avg_order_value || 0),
//             sub: "per product",
//             icon: ShoppingCart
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
//                   <Icon size={18} className="text-indigo-600" />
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

//         <div className="relative flex-1 min-w-[220px]">
//           <Search
//             size={15}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//           />
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search product..."
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
//           />
//         </div>

//         <input
//           value={brand}
//           onChange={(e) => setBrand(e.target.value)}
//           placeholder="Brand"
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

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

//         <button
//           onClick={() => { setOffset(0); fetchReport() }}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium"
//         >
//           Apply Filters
//         </button>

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
//           CHART — HORIZONTAL BAR
//           • Full product names on Y-axis (no truncation pain)
//           • Richest colour on the top bar, fading down
//           • Dynamic height grows with number of products
//           • Custom tooltip with formatted ₹ value
//       ===================================================== */}

//       {rows.length > 0 && (
//         <div className="bg-white border border-gray-100 rounded-xl p-5">

//           {/* Chart header */}
//           <div className="flex items-start justify-between mb-4">
//             <div>
//               <p className="text-[13px] font-semibold text-gray-700">
//                 Top Selling Products
//               </p>
//               <p className="text-[11px] text-gray-400 mt-0.5">
//                 Ranked by sales value (inc. tax) · top {chartData.length} products
//               </p>
//             </div>
//             {/* Rank badge legend */}
//             <div className="flex items-center gap-1.5">
//               <div className="w-3 h-3 rounded-sm bg-indigo-500" />
//               <span className="text-[11px] text-gray-400">#1 rank</span>
//               <div className="w-3 h-3 rounded-sm bg-indigo-200 ml-2" />
//               <span className="text-[11px] text-gray-400">lower rank</span>
//             </div>
//           </div>

//           <ResponsiveContainer width="100%" height={chartHeight}>
//             <BarChart
//               data={chartData}
//               layout="vertical"         // ← this makes it horizontal
//               margin={{ top: 0, right: 80, left: 8, bottom: 0 }}
//               barSize={22}
//             >
//               <CartesianGrid
//                 strokeDasharray="4 4"
//                 stroke="#f3f4f6"
//                 horizontal={false}      // only vertical grid lines for horizontal chart
//               />

//               {/* Y axis = product names */}
//               <YAxis
//                 dataKey="label"
//                 type="category"
//                 width={220}
//                 tick={{ fontSize: 12, fill: "#374151", fontWeight: 500 }}
//                 axisLine={false}
//                 tickLine={false}
//               />

//               {/* X axis = sales value */}
//               <XAxis
//                 type="number"
//                 tick={{ fontSize: 11, fill: "#9ca3af" }}
//                 axisLine={false}
//                 tickLine={false}
//                 tickFormatter={(v) =>
//                   v >= 100000
//                     ? "₹" + (v / 100000).toFixed(1) + "L"
//                     : v >= 1000
//                     ? "₹" + (v / 1000).toFixed(0) + "k"
//                     : "₹" + v
//                 }
//               />

//               <Tooltip
//                 content={<CustomTooltip />}
//                 cursor={{ fill: "#f5f3ff" }}
//               />

//               <Bar
//                 dataKey="sales"
//                 radius={[0, 6, 6, 0]}   // rounded right end only
//                 name="Sales Value"
//                 label={{
//                   position: "right",
//                   formatter: (v: number) =>
//                     "₹" + Number(v).toLocaleString("en-IN"),
//                   fontSize: 11,
//                   fontWeight: 600,
//                   fill: "#6366f1"
//                 }}
//               >
//                 {chartData.map((_, idx) => (
//                   <Cell
//                     key={idx}
//                     // reversed: last item = rank 1 → richest colour
//                     fill={
//                       BAR_COLORS[
//                         Math.min(
//                           BAR_COLORS.length - 1 - idx,
//                           BAR_COLORS.length - 1
//                         )
//                       ]
//                     }
//                   />
//                 ))}
//               </Bar>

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
//                   "Brand", "Category", "Sub Category", "Product",
//                   "Item Code", "Qty Sold", "Sales Value", "Avg Price", "Orders"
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
//                   <td colSpan={9} className="text-center py-16 text-gray-400">
//                     No data found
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
//                     <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-800">
//                       {r.brand_name}
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap">
//                       {r.product_category}
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap">
//                       {r.product_sub_category}
//                     </td>
//                     <td className="px-4 py-3 min-w-[220px]">
//                       <p className="font-medium text-indigo-600">
//                         {r.product_name}
//                       </p>
//                     </td>
//                     <td className="px-4 py-3 font-mono text-[12px] whitespace-nowrap">
//                       {r.item_code}
//                     </td>
//                     <td className="px-4 py-3 text-center font-semibold">
//                       {r.qty_sold}
//                     </td>
//                     <td className="px-4 py-3 text-right font-mono whitespace-nowrap text-green-700 font-semibold">
//                       {fmt(r.sales_value)}
//                     </td>
//                     <td className="px-4 py-3 text-right font-mono whitespace-nowrap">
//                       {fmt(r.avg_price)}
//                     </td>
//                     <td className="px-4 py-3 text-center">
//                       {r.total_orders}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>

//             {/* TOTALS ROW */}
//             {rows.length > 0 && (
//               <tfoot>
//                 <tr className="bg-amber-50 border-t-2 border-indigo-200">
//                   <td
//                     colSpan={5}
//                     className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500"
//                   >
//                     Page Total
//                   </td>
//                   <td className="px-4 py-3 text-center font-bold text-gray-900">
//                     {rows.reduce((sum, r) => sum + r.qty_sold, 0)}
//                   </td>
//                   <td className="px-4 py-3 text-right font-bold text-green-700 font-mono whitespace-nowrap">
//                     {fmt(rows.reduce((sum, r) => sum + r.sales_value, 0))}
//                   </td>
//                   <td />
//                   <td className="px-4 py-3 text-center font-bold text-gray-900">
//                     {rows.reduce((sum, r) => sum + r.total_orders, 0)}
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




// v2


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
  CartesianGrid,
  Cell
} from "recharts"
import {
  Package,
  IndianRupee,
  ShoppingCart,
  Layers3,
  Search,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet
} from "lucide-react"

/* =====================================================
   TYPES
===================================================== */

interface ProductRow {
  product_id: number
  brand_name: string
  product_category: string
  product_sub_category: string
  product_name: string
  item_code: string
  qty_sold: number
  sales_value: number
  avg_price: number
  total_orders: number
}

interface Summary {
  total_products: number
  total_qty: number
  total_sales: number
  avg_order_value: number
}

interface Pagination {
  total_records: number
  limit: number
  offset: number
}

interface ApiResponse {
  summary: Summary
  rows: ProductRow[]
  pagination: Pagination
}

/* =====================================================
   HELPERS
===================================================== */

const fmt = (n: number) =>
  "₹" + n.toLocaleString("en-IN")

const timestamp = () =>
  new Date()
    .toISOString()
    .slice(0, 16)
    .replace("T", "_")
    .replace(":", "-")

// Gradient palette — top product gets richest colour
const BAR_COLORS = [
  "#6366f1", // indigo-500
  "#818cf8", // indigo-400
  "#a5b4fc", // indigo-300
  "#c7d2fe", // indigo-200
  "#e0e7ff", // indigo-100
  "#ede9fe"  // violet-100
]

/* =====================================================
   CUSTOM TOOLTIP
===================================================== */

const CustomTooltip = ({
  active,
  payload,
  label
}: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div className="bg-white border border-gray-100 shadow-lg rounded-xl px-4 py-3 text-sm min-w-[200px]">
      <p className="font-semibold text-gray-800 mb-2 leading-snug">
        {label}
      </p>
      <div className="flex items-center justify-between gap-6">
        <span className="text-gray-400 text-[12px]">Sales Value</span>
        <span className="font-bold text-indigo-600">
          {"₹" + Number(d.value).toLocaleString("en-IN")}
        </span>
      </div>
    </div>
  )
}

/* =====================================================
   PAGE
===================================================== */

export default function TopProductsReport() {

  /* =====================================================
     STATES
  ===================================================== */

  const [loading, setLoading] = useState(true)
  const [rows, setRows] = useState<ProductRow[]>([])
  const [summary, setSummary] = useState<Summary | null>(null)
  const [pagination, setPagination] = useState<Pagination | null>(null)
  const [search, setSearch] = useState("")
  const [brand, setBrand] = useState("")
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")
  const [offset, setOffset] = useState(0)

  const limit = 20

  /* =====================================================
     API
  ===================================================== */

  const fetchReport = async () => {
    setLoading(true)
    try {
      const params: any = { limit, offset }
      if (search) params.search = search
      if (brand) params.brand = brand
      if (fromDate) params.from_date = fromDate
      if (toDate) params.to_date = toDate

      const res = await api.get("/reports/top-products", { params })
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

  /* =====================================================
     EFFECT
  ===================================================== */

  useEffect(() => {
    fetchReport()
  }, [offset])

  /* =====================================================
     CHART DATA
  ===================================================== */

  const chartData = useMemo(() => {
    return [...rows]
      .sort((a, b) => b.sales_value - a.sales_value)
      .slice(0, 8)
      .reverse()
      .map((r) => ({
        name: r.product_name,
        label:
          r.product_name.length > 28
            ? r.product_name.slice(0, 28) + "…"
            : r.product_name,
        sales: r.sales_value,
        qty: r.qty_sold
      }))
  }, [rows])

  const chartHeight = Math.max(260, chartData.length * 52)

  /* =====================================================
     EXPORT EXCEL (ExcelJS)
  ===================================================== */

  const exportExcel = async () => {
    if (rows.length === 0) return

    const workbook = new ExcelJS.Workbook()

    /* ---- Sheet 1: Top Products ---- */

    const worksheet = workbook.addWorksheet("Top Products")

    worksheet.views = [
      {
        state: "frozen",
        ySplit: 1,
      },
    ]

    const headers = [
      "Brand",
      "Category",
      "Sub Category",
      "Product",
      "Item Code",
      "Qty Sold",
      "Sales Value",
      "Average Price",
      "Total Orders",
    ]

    worksheet.addRow(headers)

    rows.forEach((r) => {
      worksheet.addRow([
        r.brand_name,
        r.product_category,
        r.product_sub_category,
        r.product_name,
        r.item_code,
        r.qty_sold,
        r.sales_value,
        r.avg_price,
        r.total_orders,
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
      vertical: "middle",
      horizontal: "center",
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

    // Currency format: Sales Value (col 7), Average Price (col 8)
    worksheet.getColumn(7).numFmt = '₹#,##0.00'
    worksheet.getColumn(8).numFmt = '₹#,##0.00'

    /* ---- Sheet 2: Summary ---- */

    const summarySheet = workbook.addWorksheet("Summary")

    summarySheet.columns = [
      { width: 28 },
      { width: 20 },
    ]

    summarySheet.addRow(["Metric", "Value"])
    summarySheet.addRow(["Total Products", summary?.total_products ?? 0])
    summarySheet.addRow(["Total Quantity", summary?.total_qty ?? 0])
    summarySheet.addRow(["Total Sales (₹)", summary?.total_sales ?? 0])
    summarySheet.addRow(["Average Order Value (₹)", summary?.avg_order_value ?? 0])

    const summaryHeader = summarySheet.getRow(1)

    summaryHeader.font = {
      bold: true,
      color: { argb: "FFFFFFFF" },
    }

    summaryHeader.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF16A34A" },
    }

    summarySheet.getColumn(4).numFmt = '₹#,##0.00'
    summarySheet.getColumn(5).numFmt = '₹#,##0.00'

    /* ---- Download ---- */

    const buffer = await workbook.xlsx.writeBuffer()

    saveAs(
      new Blob([buffer]),
      `top_products_${timestamp()}.xlsx`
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
          <p className="text-sm text-gray-500">Loading report...</p>
        </div>
      </div>
    )
  }

  /* =====================================================
     UI
  ===================================================== */

  return (
    <div
      className="min-h-screen bg-gray-50 p-6 space-y-5"
      style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
    >

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div>
        <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
          Top Products Report
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Product sales analytics dashboard
        </p>
      </div>

      {/* =====================================================
          KPI CARDS
      ===================================================== */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            label: "Total Products",
            value: summary?.total_products || 0,
            sub: "products sold",
            icon: Layers3
          },
          {
            label: "Total Quantity",
            value: summary?.total_qty || 0,
            sub: "units sold",
            icon: Package
          },
          {
            label: "Total Sales",
            value: fmt(summary?.total_sales || 0),
            sub: "gross sales",
            icon: IndianRupee
          },
          {
            label: "Avg Order Value",
            value: fmt(summary?.avg_order_value || 0),
            sub: "per product",
            icon: ShoppingCart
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
                  <p className="text-[11px] text-gray-400 mt-1">
                    {s.sub}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                  <Icon size={18} className="text-indigo-600" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* =====================================================
          FILTERS
      ===================================================== */}

      <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-wrap gap-3">

        <div className="relative flex-1 min-w-[220px]">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
        </div>

        <input
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Brand"
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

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

      {/* =====================================================
          CHART — HORIZONTAL BAR
      ===================================================== */}

      {rows.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-xl p-5">

          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[13px] font-semibold text-gray-700">
                Top Selling Products
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">
                Ranked by sales value (inc. tax) · top {chartData.length} products
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm bg-indigo-500" />
              <span className="text-[11px] text-gray-400">#1 rank</span>
              <div className="w-3 h-3 rounded-sm bg-indigo-200 ml-2" />
              <span className="text-[11px] text-gray-400">lower rank</span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={chartHeight}>
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 80, left: 8, bottom: 0 }}
              barSize={22}
            >
              <CartesianGrid
                strokeDasharray="4 4"
                stroke="#f3f4f6"
                horizontal={false}
              />

              <YAxis
                dataKey="label"
                type="category"
                width={220}
                tick={{ fontSize: 12, fill: "#374151", fontWeight: 500 }}
                axisLine={false}
                tickLine={false}
              />

              <XAxis
                type="number"
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) =>
                  v >= 100000
                    ? "₹" + (v / 100000).toFixed(1) + "L"
                    : v >= 1000
                    ? "₹" + (v / 1000).toFixed(0) + "k"
                    : "₹" + v
                }
              />

              <Tooltip
                content={<CustomTooltip />}
                cursor={{ fill: "#f5f3ff" }}
              />

              <Bar
                dataKey="sales"
                radius={[0, 6, 6, 0]}
                name="Sales Value"
                label={{
                  position: "right",
                  formatter: (v: number) =>
                    "₹" + Number(v).toLocaleString("en-IN"),
                  fontSize: 11,
                  fontWeight: 600,
                  fill: "#6366f1"
                }}
              >
                {chartData.map((_, idx) => (
                  <Cell
                    key={idx}
                    fill={
                      BAR_COLORS[
                        Math.min(
                          BAR_COLORS.length - 1 - idx,
                          BAR_COLORS.length - 1
                        )
                      ]
                    }
                  />
                ))}
              </Bar>

            </BarChart>
          </ResponsiveContainer>

        </div>
      )}

      {/* =====================================================
          TABLE
      ===================================================== */}

      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">

            <thead>
              <tr className="bg-indigo-600">
                {[
                  "Brand", "Category", "Sub Category", "Product",
                  "Item Code", "Qty Sold", "Sales Value", "Avg Price", "Orders"
                ].map((col) => (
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
                  <td colSpan={9} className="text-center py-16 text-gray-400">
                    No data found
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
                    <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-800">
                      {r.brand_name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {r.product_category}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {r.product_sub_category}
                    </td>
                    <td className="px-4 py-3 min-w-[220px]">
                      <p className="font-medium text-indigo-600">
                        {r.product_name}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-mono text-[12px] whitespace-nowrap">
                      {r.item_code}
                    </td>
                    <td className="px-4 py-3 text-center font-semibold">
                      {r.qty_sold}
                    </td>
                    <td className="px-4 py-3 text-right font-mono whitespace-nowrap text-green-700 font-semibold">
                      {fmt(r.sales_value)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono whitespace-nowrap">
                      {fmt(r.avg_price)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {r.total_orders}
                    </td>
                  </tr>
                ))
              )}
            </tbody>

            {/* TOTALS ROW */}
            {rows.length > 0 && (
              <tfoot>
                <tr className="bg-amber-50 border-t-2 border-indigo-200">
                  <td
                    colSpan={5}
                    className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500"
                  >
                    Page Total
                  </td>
                  <td className="px-4 py-3 text-center font-bold text-gray-900">
                    {rows.reduce((sum, r) => sum + r.qty_sold, 0)}
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-green-700 font-mono whitespace-nowrap">
                    {fmt(rows.reduce((sum, r) => sum + r.sales_value, 0))}
                  </td>
                  <td />
                  <td className="px-4 py-3 text-center font-bold text-gray-900">
                    {rows.reduce((sum, r) => sum + r.total_orders, 0)}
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