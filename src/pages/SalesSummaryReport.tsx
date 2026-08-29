
// // VERSION 


// "use client"

// import { useEffect, useState, useMemo } from "react"
// import { api } from "../lib/api"
// import * as XLSX from "xlsx"
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer
// } from "recharts"

// import {
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   IndianRupee,
//   Package,
//   ShoppingCart,
//   Receipt,
//   FileText,
//   FileSpreadsheet
// } from "lucide-react"

// /* =====================================================
//    TYPES
// ===================================================== */

// interface SalesRow {
//   brand_name: string
//   product_category: string
//   product_sub_category: string
//   product_name: string
//   item_code: string
//   beat: string | null
//   shop: string | null
//   shop_code: string | null
//   mrp: number
//   package_qty: number
//   unit_qty: number
//   total_qty: number
//   tax_percent: number
//   sales_value_exc_tax: number
//   sales_value_inc_tax: number
//   invoice_total: number
//   invoice_date: string
// }

// interface Summary {
//   total_sales: number
//   total_qty: number
//   total_orders: number
//   total_gst: number
//   today_sales: number
//   monthly_sales: number
// }

// interface Pagination {
//   total_records: number
//   limit: number
//   offset: number
// }

// interface SalesResponse {
//   summary: Summary
//   rows: SalesRow[]
//   pagination: Pagination
// }

// /* =====================================================
//    HELPERS
// ===================================================== */

// const fmt = (n: number) =>
//   "₹" + n.toLocaleString("en-IN")

// const HEADERS = [
//   "Invoice Date",
//   "Brand Name",
//   "Product Category",
//   "Product Sub-Category",
//   "Product Name",
//   "Item Code",
//   "Beat",
//   "Shop",
//   "Shop Code",
//   "MRP",
//   "Package Qty",
//   "Unit Qty",
//   "Total Qty",
//   "Tax %",
//   "Sales Value Exc Tax",
//   "Sales Value Inc Tax",
//   "Total Amount"
// ]

// const rowToArray = (r: SalesRow) => [
//   new Date(r.invoice_date).toLocaleDateString("en-IN"),
//   r.brand_name,
//   r.product_category,
//   r.product_sub_category,
//   r.product_name,
//   r.item_code,
//   r.beat || "",
//   r.shop || "",
//   r.shop_code || "",
//   r.mrp,
//   r.package_qty,
//   r.unit_qty,
//   r.total_qty,
//   r.tax_percent,
//   r.sales_value_exc_tax,
//   r.sales_value_inc_tax,
//   r.invoice_total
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

// export default function SalesSummaryPage() {

//   /* =====================================================
//      STATES
//   ===================================================== */

//   const [loading, setLoading] = useState(true)
//   const [rows, setRows] = useState<SalesRow[]>([])
//   const [summary, setSummary] = useState<Summary | null>(null)
//   const [pagination, setPagination] = useState<Pagination | null>(null)
//   const [search, setSearch] = useState("")
//   const [brand, setBrand] = useState("")
//   const [beat, setBeat] = useState("")
//   const [shop, setShop] = useState("")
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
//       if (brand) params.brand = brand
//       if (beat) params.beat = beat
//       if (shop) params.shop = shop
//       if (fromDate) params.from_date = fromDate
//       if (toDate) params.to_date = toDate

//       const res = await api.get("/reports/sales-summary", { params })
//       const data: SalesResponse = res.data

//       setRows(data.rows || [])
//       setSummary(data.summary)
//       setPagination(data.pagination)
//     } catch (err) {
//       console.error("Failed to fetch sales report", err)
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
//      CHART DATA — derived from table rows, no extra API needed
//   ===================================================== */

//   // Line chart: Sales (inc tax) grouped by invoice date, sorted chronologically
//   const salesByDate = useMemo(() => {
//     const map: Record<string, number> = {}
//     rows.forEach((r) => {
//       const label = new Date(r.invoice_date).toLocaleDateString("en-IN", {
//         day: "2-digit",
//         month: "short"
//       })
//       map[label] = (map[label] || 0) + r.sales_value_inc_tax
//     })
//     return Object.entries(map)
//       .sort(([a], [b]) => {
//         // sort by original date to keep chronological order
//         const dateA = rows.find(
//           (r) =>
//             new Date(r.invoice_date).toLocaleDateString("en-IN", {
//               day: "2-digit",
//               month: "short"
//             }) === a
//         )?.invoice_date
//         const dateB = rows.find(
//           (r) =>
//             new Date(r.invoice_date).toLocaleDateString("en-IN", {
//               day: "2-digit",
//               month: "short"
//             }) === b
//         )?.invoice_date
//         return new Date(dateA || 0).getTime() - new Date(dateB || 0).getTime()
//       })
//       .map(([date, sales]) => ({ date, sales }))
//   }, [rows])

//   // Bar chart: Top 6 shops by total sales (inc tax)
//   const topShops = useMemo(() => {
//     const map: Record<string, number> = {}
//     rows.forEach((r) => {
//       const name = r.shop || "Unknown"
//       map[name] = (map[name] || 0) + r.sales_value_inc_tax
//     })
//     return Object.entries(map)
//       .sort(([, a], [, b]) => b - a)
//       .slice(0, 6)
//       .map(([shop, sales]) => ({ shop, sales }))
//   }, [rows])

//   /* =====================================================
//      CHART TOOLTIP FORMATTER
//   ===================================================== */

//   const chartTooltipFmt = (value: number) =>
//   "₹" + value.toLocaleString("en-IN")

// /* =====================================================
//    EXPORT — CSV
//    Exports only the current page rows
//    (respects filters).
//    Opens directly in Excel / Google Sheets / Numbers.
// ===================================================== */

//   const exportCSV = () => {
//     if (rows.length === 0) return

//     const csvContent = [
//       HEADERS.join(","),
//       ...rows.map((r) =>
//         rowToArray(r)
//           .map((v) =>
//             // Wrap in quotes if the value contains a comma or newline
//             typeof v === "string" && (v.includes(",") || v.includes("\n"))
//               ? `"${v.replace(/"/g, '""')}"`
//               : v
//           )
//           .join(",")
//       )
//     ].join("\n")

//     const blob = new Blob(
//       ["\uFEFF" + csvContent], // BOM for Excel UTF-8 recognition
//       { type: "text/csv;charset=utf-8;" }
//     )
//     const url = URL.createObjectURL(blob)
//     const link = document.createElement("a")
//     link.href = url
//     link.setAttribute("download", `sales_summary_${timestamp()}.csv`)
//     document.body.appendChild(link)
//     link.click()
//     document.body.removeChild(link)
//     URL.revokeObjectURL(url)
//   }

//   /* =====================================================
//      EXPORT — XLSX
//      Produces a styled .xlsx workbook with:
//        • Sheet 1 — Data table (bold header row, auto column widths)
//        • Sheet 2 — Summary KPIs
//      Uses the "xlsx" (SheetJS) library.
//   ===================================================== */

//   const exportXLSX = () => {
//     if (rows.length === 0) return

//     const wb = XLSX.utils.book_new()

//     /* ---- Sheet 1: Sales Data ---- */

//     const dataSheet = XLSX.utils.aoa_to_sheet([
//       HEADERS,
//       ...rows.map(rowToArray)
//     ])

//     // Auto column widths based on header + data length
//     const colWidths = HEADERS.map((h, colIdx) => {
//       const maxDataLen = rows.reduce((max, r) => {
//         const cell = rowToArray(r)[colIdx]
//         return Math.max(max, String(cell ?? "").length)
//       }, 0)
//       return { wch: Math.max(h.length, maxDataLen) + 2 }
//     })
//     dataSheet["!cols"] = colWidths

//     XLSX.utils.book_append_sheet(wb, dataSheet, "Sales Data")

//     /* ---- Sheet 2: Summary KPIs ---- */

//     const summaryData = [
//       ["Sales Summary Report"],
//       ["Generated At", new Date().toLocaleString("en-IN")],
//       [],
//       ["Metric", "Value"],
//       ["Total Sales (₹)", summary?.total_sales ?? 0],
//       ["Total Quantity", summary?.total_qty ?? 0],
//       ["Total Orders", summary?.total_orders ?? 0],
//       ["Total GST Collected (₹)", summary?.total_gst ?? 0],
//       ["Today's Sales (₹)", summary?.today_sales ?? 0],
//       ["Monthly Sales (₹)", summary?.monthly_sales ?? 0],
//     ]

//     const summarySheet = XLSX.utils.aoa_to_sheet(summaryData)
//     summarySheet["!cols"] = [{ wch: 28 }, { wch: 20 }]

//     XLSX.utils.book_append_sheet(wb, summarySheet, "Summary")

//     /* ---- Download ---- */

//     XLSX.writeFile(wb, `sales_summary_${timestamp()}.xlsx`)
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
//             Loading sales report...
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
//       style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//     >

//       {/* =====================================================
//           HEADER
//       ===================================================== */}

//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
//             Sales Summary Report
//           </h1>
//           <p className="text-sm text-gray-500 mt-0.5">
//             Enterprise sales analytics dashboard
//           </p>
//         </div>
//       </div>

//       {/* =====================================================
//           KPI CARDS
//       ===================================================== */}

//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
//         {[
//           {
//             label: "Total Sales",
//             value: fmt(summary?.total_sales || 0),
//             sub: "gross sales value",
//             icon: IndianRupee
//           },
//           {
//             label: "Total Quantity",
//             value: summary?.total_qty || 0,
//             sub: "units sold",
//             icon: Package
//           },
//           {
//             label: "Total Orders",
//             value: summary?.total_orders || 0,
//             sub: "invoice count",
//             icon: ShoppingCart
//           },
//           {
//             label: "GST Collected",
//             value: fmt(summary?.total_gst || 0),
//             sub: "tax analytics",
//             icon: Receipt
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

//         {/* SEARCH */}
//         <div className="relative flex-1 min-w-[220px]">
//           <Search
//             size={15}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//           />
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search brand, product, code..."
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
//           />
//         </div>

//         {/* BRAND */}
//         <input
//           value={brand}
//           onChange={(e) => setBrand(e.target.value)}
//           placeholder="Brand"
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

//         {/* BEAT */}
//         <input
//           value={beat}
//           onChange={(e) => setBeat(e.target.value)}
//           placeholder="Beat"
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

//         {/* SHOP */}
//         <input
//           value={shop}
//           onChange={(e) => setShop(e.target.value)}
//           placeholder="Shop"
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

//         {/* DATES */}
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

//         {/* APPLY FILTERS */}
//         <button
//           onClick={() => {
//             setOffset(0)
//             fetchReport()
//           }}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium"
//         >
//           Apply Filters
//         </button>

//         {/* DIVIDER */}
//         <div className="w-px bg-gray-200 self-stretch" />

//         {/* EXPORT CSV */}
//         <button
//           onClick={exportCSV}
//           disabled={rows.length === 0}
//           title="Download as CSV (opens in Excel)"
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

//       {/* =====================================================
//           CHARTS — derived from current filtered rows
//       ===================================================== */}

//       {rows.length > 0 && (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

//           {/* LINE CHART — Sales Trend by Date */}
//           <div className="bg-white border border-gray-100 rounded-xl p-5">
//             <p className="text-[13px] font-semibold text-gray-700 mb-1">
//               Sales Trend
//             </p>
//             <p className="text-[11px] text-gray-400 mb-4">
//               Sales value (inc. tax) by invoice date
//             </p>
//             <ResponsiveContainer width="100%" height={220}>
//               <LineChart
//                 data={salesByDate}
//                 margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
//               >
//                 <CartesianGrid
//                   strokeDasharray="4 4"
//                   stroke="#e5e7eb"
//                   vertical={false}
//                 />
//                 <XAxis
//                   dataKey="date"
//                   tick={{ fontSize: 11, fill: "#9ca3af" }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <YAxis
//                   tick={{ fontSize: 11, fill: "#9ca3af" }}
//                   axisLine={false}
//                   tickLine={false}
//                   tickFormatter={(v) =>
//                     v >= 100000
//                       ? "₹" + (v / 100000).toFixed(1) + "L"
//                       : v >= 1000
//                       ? "₹" + (v / 1000).toFixed(0) + "k"
//                       : "₹" + v
//                   }
//                   width={56}
//                 />
//                 <Tooltip
//                   formatter={chartTooltipFmt}
//                   contentStyle={{
//                     fontSize: 12,
//                     borderRadius: 8,
//                     border: "1px solid #e5e7eb"
//                   }}
//                 />
//                 <Line
//                   type="monotone"
//                   dataKey="sales"
//                   stroke="#22c55e"
//                   strokeWidth={2.5}
//                   dot={{ r: 4, fill: "#22c55e", strokeWidth: 0 }}
//                   activeDot={{ r: 6 }}
//                   name="Sales (Inc Tax)"
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>

//           {/* BAR CHART — Top Shops by Sales */}
//           <div className="bg-white border border-gray-100 rounded-xl p-5">
//             <p className="text-[13px] font-semibold text-gray-700 mb-1">
//               Top Shops
//             </p>
//             <p className="text-[11px] text-gray-400 mb-4">
//               Highest sales value (inc. tax) by shop
//             </p>
//             <ResponsiveContainer width="100%" height={220}>
//               <BarChart
//                 data={topShops}
//                 margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
//                 barSize={32}
//               >
//                 <CartesianGrid
//                   strokeDasharray="4 4"
//                   stroke="#e5e7eb"
//                   vertical={false}
//                 />
//                 <XAxis
//                   dataKey="shop"
//                   tick={{ fontSize: 10, fill: "#9ca3af" }}
//                   axisLine={false}
//                   tickLine={false}
//                   interval={0}
//                   // Truncate long shop names on axis
//                   tickFormatter={(v: string) =>
//                     v.length > 12 ? v.slice(0, 12) + "…" : v
//                   }
//                 />
//                 <YAxis
//                   tick={{ fontSize: 11, fill: "#9ca3af" }}
//                   axisLine={false}
//                   tickLine={false}
//                   tickFormatter={(v) =>
//                     v >= 100000
//                       ? "₹" + (v / 100000).toFixed(1) + "L"
//                       : v >= 1000
//                       ? "₹" + (v / 1000).toFixed(0) + "k"
//                       : "₹" + v
//                   }
//                   width={56}
//                 />
//                 <Tooltip
//                   formatter={chartTooltipFmt}
//                   contentStyle={{
//                     fontSize: 12,
//                     borderRadius: 8,
//                     border: "1px solid #e5e7eb"
//                   }}
//                 />
//                 <Bar
//                   dataKey="sales"
//                   fill="#6366f1"
//                   radius={[4, 4, 0, 0]}
//                   name="Sales (Inc Tax)"
//                 />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>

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
//                   "Invoice Date",
//                   "Brand Name",
//                   "Product Category",
//                   "Product Sub-Category",
//                   "Product Name",
//                   "Item Code",
//                   "Beat",
//                   "Shop",
//                   "Shop Code",
//                   "MRP",
//                   "Package Qty",
//                   "Unit Qty",
//                   "Total Qty",
//                   "Tax %",
//                   "Sales Value [Exc Tax]",
//                   "Sales Value [Inc Tax]",
//                   "Total Amount"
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
//                     colSpan={17}
//                     className="text-center py-16 text-gray-400"
//                   >
//                     No sales data found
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
//                     <td className="px-4 py-3 whitespace-nowrap text-gray-500">
//                       {new Date(r.invoice_date).toLocaleDateString("en-IN")}
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-800">
//                       {r.brand_name}
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap">
//                       {r.product_category}
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap">
//                       {r.product_sub_category}
//                     </td>
//                     <td className="px-4 py-3 min-w-[240px]">
//                       <p className="font-medium text-indigo-600">
//                         {r.product_name}
//                       </p>
//                     </td>
//                     <td className="px-4 py-3 font-mono text-[12px] whitespace-nowrap">
//                       {r.item_code}
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap">
//                       {r.beat || "-"}
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap">
//                       {r.shop || "-"}
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap">
//                       {r.shop_code || "-"}
//                     </td>
//                     <td className="px-4 py-3 text-right font-mono whitespace-nowrap">
//                       {fmt(r.mrp)}
//                     </td>
//                     <td className="px-4 py-3 text-center">
//                       {r.package_qty}
//                     </td>
//                     <td className="px-4 py-3 text-center">
//                       {r.unit_qty}
//                     </td>
//                     <td className="px-4 py-3 text-center font-semibold">
//                       {r.total_qty}
//                     </td>
//                     <td className="px-4 py-3 text-center">
//                       {r.tax_percent}%
//                     </td>
//                     <td className="px-4 py-3 text-right font-mono whitespace-nowrap">
//                       {fmt(r.sales_value_exc_tax)}
//                     </td>
//                     <td className="px-4 py-3 text-right font-mono whitespace-nowrap font-semibold text-green-700">
//                       {fmt(r.sales_value_inc_tax)}
//                     </td>
//                     <td className="px-4 py-3 text-right font-mono whitespace-nowrap font-bold text-indigo-700">
//                       {fmt(r.invoice_total)}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>

//             {/* =====================================================
//                 TFOOT — TOTALS ROW (like Distomatic ERP)
//             ===================================================== */}

//             {rows.length > 0 && (
//               <tfoot>
//                 <tr className="bg-amber-50 border-t-2 border-indigo-200">

//                   {/* LABEL */}
//                   <td
//                     colSpan={12}
//                     className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500"
//                   >
//                     Page Total
//                   </td>

//                   {/* TOTAL QTY */}
//                   <td className="px-4 py-3 text-center font-bold text-gray-900">
//                     {rows.reduce((sum, r) => sum + r.total_qty, 0)}
//                   </td>

//                   {/* TAX % — empty */}
//                   <td />

//                   {/* SALES EXC GST TOTAL */}
//                   <td className="px-4 py-3 text-right font-bold text-gray-900 font-mono whitespace-nowrap">
//                     {fmt(rows.reduce((sum, r) => sum + r.sales_value_exc_tax, 0))}
//                   </td>

//                   {/* SALES INC GST TOTAL */}
//                   <td className="px-4 py-3 text-right font-bold text-green-700 font-mono whitespace-nowrap">
//                     {fmt(rows.reduce((sum, r) => sum + r.sales_value_inc_tax, 0))}
//                   </td>

//                   {/* INVOICE TOTAL */}
//                   <td className="px-4 py-3 text-right font-bold text-indigo-700 font-mono whitespace-nowrap">
//                     {fmt(rows.reduce((sum, r) => sum + r.invoice_total, 0))}
//                   </td>

//                 </tr>
//               </tfoot>
//             )}
//           </table>
//         </div>

//         {/* =====================================================
//             FOOTER / PAGINATION
//         ===================================================== */}

//         <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
//           <p className="text-xs text-gray-400">
//             Showing {rows.length} of{" "}
//             {pagination?.total_records || 0} rows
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










// v2 with exceljs


"use client"

import { useEffect, useState, useMemo } from "react"
import { api } from "../lib/api"
import ExcelJS from "exceljs"
import { saveAs } from "file-saver"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts"

import {
  Search,
  ChevronLeft,
  ChevronRight,
  IndianRupee,
  Package,
  ShoppingCart,
  Receipt,
  FileText,
  FileSpreadsheet
} from "lucide-react"

/* =====================================================
   TYPES
===================================================== */

interface SalesRow {
  brand_name: string
  product_category: string
  product_sub_category: string
  product_name: string
  item_code: string
  beat: string | null
  shop: string | null
  shop_code: string | null
  mrp: number
  package_qty: number
  unit_qty: number
  total_qty: number
  tax_percent: number
  sales_value_exc_tax: number
  sales_value_inc_tax: number
  invoice_total: number
  invoice_date: string
}

interface Summary {
  total_sales: number
  total_qty: number
  total_orders: number
  total_gst: number
  today_sales: number
  monthly_sales: number
}

interface Pagination {
  total_records: number
  limit: number
  offset: number
}

interface SalesResponse {
  summary: Summary
  rows: SalesRow[]
  pagination: Pagination
}

/* =====================================================
   HELPERS
===================================================== */

const fmt = (n: number) =>
  "₹" + n.toLocaleString("en-IN")

const HEADERS = [
  "Invoice Date",
  "Brand Name",
  "Product Category",
  "Product Sub-Category",
  "Product Name",
  "Item Code",
  "Beat",
  "Shop",
  "Shop Code",
  "MRP",
  "Package Qty",
  "Unit Qty",
  "Total Qty",
  "Tax %",
  "Sales Value Exc Tax",
  "Sales Value Inc Tax",
  "Total Amount"
]

const rowToArray = (r: SalesRow) => [
  new Date(r.invoice_date).toLocaleDateString("en-IN"),
  r.brand_name,
  r.product_category,
  r.product_sub_category,
  r.product_name,
  r.item_code,
  r.beat || "",
  r.shop || "",
  r.shop_code || "",
  r.mrp,
  r.package_qty,
  r.unit_qty,
  r.total_qty,
  r.tax_percent,
  r.sales_value_exc_tax,
  r.sales_value_inc_tax,
  r.invoice_total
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

export default function SalesSummaryPage() {

  /* =====================================================
     STATES
  ===================================================== */

  const [loading, setLoading] = useState(true)
  const [rows, setRows] = useState<SalesRow[]>([])
  const [summary, setSummary] = useState<Summary | null>(null)
  const [pagination, setPagination] = useState<Pagination | null>(null)
  const [search, setSearch] = useState("")
  const [brand, setBrand] = useState("")
  const [beat, setBeat] = useState("")
  const [shop, setShop] = useState("")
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
      if (brand) params.brand = brand
      if (beat) params.beat = beat
      if (shop) params.shop = shop
      if (fromDate) params.from_date = fromDate
      if (toDate) params.to_date = toDate

      const res = await api.get("/reports/sales-summary", { params })
      const data: SalesResponse = res.data

      setRows(data.rows || [])
      setSummary(data.summary)
      setPagination(data.pagination)
    } catch (err) {
      console.error("Failed to fetch sales report", err)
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
     CHART DATA — derived from table rows, no extra API needed
  ===================================================== */

  // Line chart: Sales (inc tax) grouped by invoice date, sorted chronologically
  const salesByDate = useMemo(() => {
    const map: Record<string, number> = {}
    rows.forEach((r) => {
      const label = new Date(r.invoice_date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short"
      })
      map[label] = (map[label] || 0) + r.sales_value_inc_tax
    })
    return Object.entries(map)
      .sort(([a], [b]) => {
        const dateA = rows.find(
          (r) =>
            new Date(r.invoice_date).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short"
            }) === a
        )?.invoice_date
        const dateB = rows.find(
          (r) =>
            new Date(r.invoice_date).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short"
            }) === b
        )?.invoice_date
        return new Date(dateA || 0).getTime() - new Date(dateB || 0).getTime()
      })
      .map(([date, sales]) => ({ date, sales }))
  }, [rows])

  // Bar chart: Top 6 shops by total sales (inc tax)
  const topShops = useMemo(() => {
    const map: Record<string, number> = {}
    rows.forEach((r) => {
      const name = r.shop || "Unknown"
      map[name] = (map[name] || 0) + r.sales_value_inc_tax
    })
    return Object.entries(map)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6)
      .map(([shop, sales]) => ({ shop, sales }))
  }, [rows])

  /* =====================================================
     CHART TOOLTIP FORMATTER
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

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    )
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.setAttribute("download", `sales_summary_${timestamp()}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  /* =====================================================
     EXPORT — XLSX (ExcelJS)
  ===================================================== */

  const exportXLSX = async () => {
    if (rows.length === 0) return

    const workbook = new ExcelJS.Workbook()

    /* ==========================================
       SHEET 1 — SALES DATA
    ========================================== */

    const worksheet = workbook.addWorksheet("Sales Data")

    worksheet.views = [
      {
        state: "frozen",
        ySplit: 1,
      },
    ]

    worksheet.addRow(HEADERS)

    rows.forEach((row) => {
      worksheet.addRow(rowToArray(row))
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
      let maxLength = 15

      column.eachCell?.({ includeEmpty: true }, (cell) => {
        const length = cell.value
          ? cell.value.toString().length
          : 10

        if (length > maxLength) {
          maxLength = length
        }
      })

      column.width = maxLength + 3
    })

    // Currency columns: MRP (col 10), Sales Exc Tax (col 15), Sales Inc Tax (col 16), Total Amount (col 17)
    ;[10, 15, 16, 17].forEach((colNumber) => {
      worksheet.getColumn(colNumber).numFmt = '₹#,##0.00'
    })

    /* ==========================================
       SHEET 2 — SUMMARY
    ========================================== */

    const summarySheet = workbook.addWorksheet("Summary")

    summarySheet.columns = [
      { width: 35 },
      { width: 25 },
    ]

    summarySheet.addRow(["Sales Summary Report"])
    summarySheet.addRow(["Generated At", new Date().toLocaleString("en-IN")])
    summarySheet.addRow([])
    summarySheet.addRow(["Metric", "Value"])
    summarySheet.addRow(["Total Sales (₹)", summary?.total_sales ?? 0])
    summarySheet.addRow(["Total Quantity", summary?.total_qty ?? 0])
    summarySheet.addRow(["Total Orders", summary?.total_orders ?? 0])
    summarySheet.addRow(["Total GST Collected (₹)", summary?.total_gst ?? 0])
    summarySheet.addRow(["Today's Sales (₹)", summary?.today_sales ?? 0])
    summarySheet.addRow(["Monthly Sales (₹)", summary?.monthly_sales ?? 0])

    const titleRow = summarySheet.getRow(1)
    titleRow.font = { bold: true, size: 16 }

    const metricHeader = summarySheet.getRow(4)
    metricHeader.font = {
      bold: true,
      color: { argb: "FFFFFFFF" },
    }
    metricHeader.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF16A34A" },
    }

    /* ==========================================
       SHEET 3 — ANALYTICS
    ========================================== */

    const analyticsSheet = workbook.addWorksheet("Analytics")

    analyticsSheet.columns = [
      { width: 30 },
      { width: 20 },
    ]

    analyticsSheet.addRow(["Top Shops", "Sales"])

    topShops.forEach((item) => {
      analyticsSheet.addRow([item.shop, item.sales])
    })

    analyticsSheet.addRow([])
    analyticsSheet.addRow([])
    analyticsSheet.addRow(["Sales Trend", "Sales"])

    salesByDate.forEach((item) => {
      analyticsSheet.addRow([item.date, item.sales])
    })

    /* ==========================================
       DOWNLOAD
    ========================================== */

    const buffer = await workbook.xlsx.writeBuffer()

    saveAs(
      new Blob([buffer]),
      `sales_summary_${timestamp()}.xlsx`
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
            Loading sales report...
          </p>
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

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
            Sales Summary Report
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Enterprise sales analytics dashboard
          </p>
        </div>
      </div>

      {/* =====================================================
          KPI CARDS
      ===================================================== */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            label: "Total Sales",
            value: fmt(summary?.total_sales || 0),
            sub: "gross sales value",
            icon: IndianRupee
          },
          {
            label: "Total Quantity",
            value: summary?.total_qty || 0,
            sub: "units sold",
            icon: Package
          },
          {
            label: "Total Orders",
            value: summary?.total_orders || 0,
            sub: "invoice count",
            icon: ShoppingCart
          },
          {
            label: "GST Collected",
            value: fmt(summary?.total_gst || 0),
            sub: "tax analytics",
            icon: Receipt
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

        {/* SEARCH */}
        <div className="relative flex-1 min-w-[220px]">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search brand, product, code..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
        </div>

        {/* BRAND */}
        <input
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Brand"
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        {/* BEAT */}
        <input
          value={beat}
          onChange={(e) => setBeat(e.target.value)}
          placeholder="Beat"
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        {/* SHOP */}
        <input
          value={shop}
          onChange={(e) => setShop(e.target.value)}
          placeholder="Shop"
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        {/* DATES */}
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

        {/* APPLY FILTERS */}
        <button
          onClick={() => {
            setOffset(0)
            fetchReport()
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium"
        >
          Apply Filters
        </button>

        {/* DIVIDER */}
        <div className="w-px bg-gray-200 self-stretch" />

        {/* EXPORT CSV */}
        <button
          onClick={exportCSV}
          disabled={rows.length === 0}
          title="Download as CSV (opens in Excel)"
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

      {/* =====================================================
          CHARTS
      ===================================================== */}

      {rows.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* LINE CHART — Sales Trend by Date */}
          <div className="bg-white border border-gray-100 rounded-xl p-5">
            <p className="text-[13px] font-semibold text-gray-700 mb-1">
              Sales Trend
            </p>
            <p className="text-[11px] text-gray-400 mb-4">
              Sales value (inc. tax) by invoice date
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart
                data={salesByDate}
                margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="4 4"
                  stroke="#e5e7eb"
                  vertical={false}
                />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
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
                  width={56}
                />
                <Tooltip
                  formatter={chartTooltipFmt}
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 8,
                    border: "1px solid #e5e7eb"
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#22c55e"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#22c55e", strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                  name="Sales (Inc Tax)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* BAR CHART — Top Shops by Sales */}
          <div className="bg-white border border-gray-100 rounded-xl p-5">
            <p className="text-[13px] font-semibold text-gray-700 mb-1">
              Top Shops
            </p>
            <p className="text-[11px] text-gray-400 mb-4">
              Highest sales value (inc. tax) by shop
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={topShops}
                margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
                barSize={32}
              >
                <CartesianGrid
                  strokeDasharray="4 4"
                  stroke="#e5e7eb"
                  vertical={false}
                />
                <XAxis
                  dataKey="shop"
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  tickFormatter={(v: string) =>
                    v.length > 12 ? v.slice(0, 12) + "…" : v
                  }
                />
                <YAxis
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
                  width={56}
                />
                <Tooltip
                  formatter={chartTooltipFmt}
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 8,
                    border: "1px solid #e5e7eb"
                  }}
                />
                <Bar
                  dataKey="sales"
                  fill="#6366f1"
                  radius={[4, 4, 0, 0]}
                  name="Sales (Inc Tax)"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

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
                  "Invoice Date",
                  "Brand Name",
                  "Product Category",
                  "Product Sub-Category",
                  "Product Name",
                  "Item Code",
                  "Beat",
                  "Shop",
                  "Shop Code",
                  "MRP",
                  "Package Qty",
                  "Unit Qty",
                  "Total Qty",
                  "Tax %",
                  "Sales Value [Exc Tax]",
                  "Sales Value [Inc Tax]",
                  "Total Amount"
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
                  <td
                    colSpan={17}
                    className="text-center py-16 text-gray-400"
                  >
                    No sales data found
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
                    <td className="px-4 py-3 whitespace-nowrap text-gray-500">
                      {new Date(r.invoice_date).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-800">
                      {r.brand_name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {r.product_category}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {r.product_sub_category}
                    </td>
                    <td className="px-4 py-3 min-w-[240px]">
                      <p className="font-medium text-indigo-600">
                        {r.product_name}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-mono text-[12px] whitespace-nowrap">
                      {r.item_code}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {r.beat || "-"}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {r.shop || "-"}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {r.shop_code || "-"}
                    </td>
                    <td className="px-4 py-3 text-right font-mono whitespace-nowrap">
                      {fmt(r.mrp)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {r.package_qty}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {r.unit_qty}
                    </td>
                    <td className="px-4 py-3 text-center font-semibold">
                      {r.total_qty}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {r.tax_percent}%
                    </td>
                    <td className="px-4 py-3 text-right font-mono whitespace-nowrap">
                      {fmt(r.sales_value_exc_tax)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono whitespace-nowrap font-semibold text-green-700">
                      {fmt(r.sales_value_inc_tax)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono whitespace-nowrap font-bold text-indigo-700">
                      {fmt(r.invoice_total)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>

            {/* =====================================================
                TFOOT — TOTALS ROW
            ===================================================== */}

            {rows.length > 0 && (
              <tfoot>
                <tr className="bg-amber-50 border-t-2 border-indigo-200">

                  <td
                    colSpan={12}
                    className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500"
                  >
                    Page Total
                  </td>

                  <td className="px-4 py-3 text-center font-bold text-gray-900">
                    {rows.reduce((sum, r) => sum + r.total_qty, 0)}
                  </td>

                  <td />

                  <td className="px-4 py-3 text-right font-bold text-gray-900 font-mono whitespace-nowrap">
                    {fmt(rows.reduce((sum, r) => sum + r.sales_value_exc_tax, 0))}
                  </td>

                  <td className="px-4 py-3 text-right font-bold text-green-700 font-mono whitespace-nowrap">
                    {fmt(rows.reduce((sum, r) => sum + r.sales_value_inc_tax, 0))}
                  </td>

                  <td className="px-4 py-3 text-right font-bold text-indigo-700 font-mono whitespace-nowrap">
                    {fmt(rows.reduce((sum, r) => sum + r.invoice_total, 0))}
                  </td>

                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* =====================================================
            FOOTER / PAGINATION
        ===================================================== */}

        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            Showing {rows.length} of{" "}
            {pagination?.total_records || 0} rows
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