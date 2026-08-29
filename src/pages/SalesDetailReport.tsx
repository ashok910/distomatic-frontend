// "use client"

// import { useEffect, useMemo, useState } from "react"

// import { api } from "../lib/api"

// import * as XLSX from "xlsx"

// import {
//   ResponsiveContainer,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid
// } from "recharts"

// import {
//   IndianRupee,
//   ShoppingCart,
//   Package,
//   Receipt,
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   FileSpreadsheet
// } from "lucide-react"

// /* =====================================================
//    TYPES
// ===================================================== */

// interface SalesRow {

//   invoice_id: number

//   invoice_date: string

//   invoice_total: number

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

// }

// interface Summary {

//   total_sales: number

//   total_qty: number

//   total_orders: number

//   total_gst: number

//   avg_invoice_value: number

// }

// interface Pagination {

//   total_records: number

//   limit: number

//   offset: number

// }

// interface ApiResponse {

//   summary: Summary

//   rows: SalesRow[]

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

// /* =====================================================
//    PAGE
// ===================================================== */

// export default function SalesDetailReport() {

//   /* =====================================================
//      STATES
//   ===================================================== */

//   const [loading, setLoading] = useState(true)

//   const [rows, setRows] = useState<SalesRow[]>([])

//   const [summary, setSummary] =
//     useState<Summary | null>(null)

//   const [pagination, setPagination] =
//     useState<Pagination | null>(null)

//   const [search, setSearch] = useState("")

//   const [beat, setBeat] = useState("")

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

//       const params: any = {
//         limit,
//         offset
//       }

//       if (search)
//         params.search = search

//       if (beat)
//         params.beat = beat

//       if (brand)
//         params.brand = brand

//       if (fromDate)
//         params.from_date = fromDate

//       if (toDate)
//         params.to_date = toDate

//       const res = await api.get(
//         "/reports/sales-detail",
//         { params }
//       )

//       const data: ApiResponse = res.data

//       setRows(data.rows || [])

//       setSummary(data.summary)

//       setPagination(data.pagination)

//     } catch (err) {

//       console.error(
//         "Failed to fetch sales detail report",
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

//   const salesTrend = useMemo(() => {

//     const map: Record<string, number> = {}

//     rows.forEach((r) => {

//       const label = new Date(
//         r.invoice_date
//       ).toLocaleDateString(
//         "en-IN",
//         {
//           day: "2-digit",
//           month: "short"
//         }
//       )

//       map[label] =
//         (map[label] || 0) +
//         r.sales_value_inc_tax

//     })

//     return Object.entries(map).map(
//       ([date, sales]) => ({
//         date,
//         sales
//       })
//     )

//   }, [rows])

//   /* =====================================================
//      EXPORT
//   ===================================================== */

//   const exportExcel = () => {

//     if (rows.length === 0) return

//     const headers = [

//       "Invoice Date",

//       "Brand",

//       "Product",

//       "Beat",

//       "Shop",

//       "Qty",

//       "GST %",

//       "Sales Excl GST",

//       "Sales Incl GST"

//     ]

//     const data = rows.map((r) => [

//       new Date(
//         r.invoice_date
//       ).toLocaleDateString("en-IN"),

//       r.brand_name,

//       r.product_name,

//       r.beat || "",

//       r.shop || "",

//       r.total_qty,

//       r.tax_percent,

//       r.sales_value_exc_tax,

//       r.sales_value_inc_tax

//     ])

//     const ws = XLSX.utils.aoa_to_sheet([
//       headers,
//       ...data
//     ])

//     ws["!cols"] = headers.map(() => ({
//       wch: 22
//     }))

//     const wb = XLSX.utils.book_new()

//     XLSX.utils.book_append_sheet(
//       wb,
//       ws,
//       "Sales Detail"
//     )

//     XLSX.writeFile(
//       wb,
//       `sales_detail_${timestamp()}.xlsx`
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

//             Loading sales detail report...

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

//           Sales Detail Report

//         </h1>

//         <p className="text-sm text-gray-500 mt-1">

//           Complete invoice-level sales analytics

//         </p>

//       </div>

//       {/* =====================================================
//           KPI CARDS
//       ===================================================== */}

//       <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">

//         {[
//           {
//             label: "Total Sales",
//             value: fmt(
//               summary?.total_sales || 0
//             ),
//             sub: "gross sales",
//             icon: IndianRupee
//           },

//           {
//             label: "Total Qty",
//             value:
//               summary?.total_qty || 0,
//             sub: "units sold",
//             icon: Package
//           },

//           {
//             label: "Orders",
//             value:
//               summary?.total_orders || 0,
//             sub: "invoice count",
//             icon: ShoppingCart
//           },

//           {
//             label: "GST Collected",
//             value: fmt(
//               summary?.total_gst || 0
//             ),
//             sub: "tax analytics",
//             icon: Receipt
//           },

//           {
//             label: "Avg Invoice",
//             value: fmt(
//               summary?.avg_invoice_value || 0
//             ),
//             sub: "billing average",
//             icon: IndianRupee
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

//         {/* BEAT */}

//         <input
//           value={beat}
//           onChange={(e) =>
//             setBeat(e.target.value)
//           }
//           placeholder="Beat"
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

//         {/* BRAND */}

//         <input
//           value={brand}
//           onChange={(e) =>
//             setBrand(e.target.value)
//           }
//           placeholder="Brand"
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

//         {/* DATES */}

//         <input
//           type="date"
//           value={fromDate}
//           onChange={(e) =>
//             setFromDate(e.target.value)
//           }
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
//         />

//         <input
//           type="date"
//           value={toDate}
//           onChange={(e) =>
//             setToDate(e.target.value)
//           }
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

//             Sales Trend

//           </p>

//           <p className="text-[11px] text-gray-400 mb-4">

//             Invoice sales over time

//           </p>

//           <ResponsiveContainer width="100%" height={250}>

//             <LineChart data={salesTrend}>

//               <CartesianGrid
//                 strokeDasharray="4 4"
//                 stroke="#e5e7eb"
//                 vertical={false}
//               />

//               <XAxis
//                 dataKey="date"
//                 tick={{
//                   fontSize: 11,
//                   fill: "#9ca3af"
//                 }}
//                 axisLine={false}
//                 tickLine={false}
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

//               <Line
//                 type="monotone"
//                 dataKey="sales"
//                 stroke="#22c55e"
//                 strokeWidth={2.5}
//                 dot={{ r: 4 }}
//               />

//             </LineChart>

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
//                   "Invoice Date",
//                   "Brand",
//                   "Product",
//                   "Beat",
//                   "Shop",
//                   "Qty",
//                   "GST %",
//                   "Sales Excl GST",
//                   "Sales Incl GST"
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
//                     colSpan={9}
//                     className="text-center py-16 text-gray-400"
//                   >

//                     No data found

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

//                     <td className="px-4 py-3 whitespace-nowrap text-gray-500">

//                       {
//                         new Date(
//                           r.invoice_date
//                         ).toLocaleDateString(
//                           "en-IN"
//                         )
//                       }

//                     </td>

//                     <td className="px-4 py-3 font-medium whitespace-nowrap">

//                       {r.brand_name}

//                     </td>

//                     <td className="px-4 py-3 min-w-[220px] text-indigo-600 font-medium">

//                       {r.product_name}

//                     </td>

//                     <td className="px-4 py-3 whitespace-nowrap">

//                       {r.beat || "-"}

//                     </td>

//                     <td className="px-4 py-3 whitespace-nowrap">

//                       {r.shop || "-"}

//                     </td>

//                     <td className="px-4 py-3 text-center font-semibold">

//                       {r.total_qty}

//                     </td>

//                     <td className="px-4 py-3 text-center">

//                       {r.tax_percent}%

//                     </td>

//                     <td className="px-4 py-3 text-right font-mono whitespace-nowrap">

//                       {fmt(
//                         r.sales_value_exc_tax
//                       )}

//                     </td>

//                     <td className="px-4 py-3 text-right font-mono whitespace-nowrap font-semibold text-green-700">

//                       {fmt(
//                         r.sales_value_inc_tax
//                       )}

//                     </td>

//                   </tr>

//                 ))

//               )}

//             </tbody>

//             {/* =====================================================
//                 TOTAL ROW
//             ===================================================== */}

//             {rows.length > 0 && (

//               <tfoot>

//                 <tr className="bg-amber-50 border-t-2 border-indigo-200">

//                   <td
//                     colSpan={5}
//                     className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500"
//                   >

//                     Page Total

//                   </td>

//                   <td className="px-4 py-3 text-center font-bold">

//                     {
//                       rows.reduce(
//                         (sum, r) =>
//                           sum + r.total_qty,
//                         0
//                       )
//                     }

//                   </td>

//                   <td />

//                   <td className="px-4 py-3 text-right font-bold whitespace-nowrap">

//                     {
//                       fmt(
//                         rows.reduce(
//                           (sum, r) =>
//                             sum +
//                             r.sales_value_exc_tax,
//                           0
//                         )
//                       )
//                     }

//                   </td>

//                   <td className="px-4 py-3 text-right font-bold text-green-700 whitespace-nowrap">

//                     {
//                       fmt(
//                         rows.reduce(
//                           (sum, r) =>
//                             sum +
//                             r.sales_value_inc_tax,
//                           0
//                         )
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




// v2
"use client"

import { useEffect, useMemo, useState } from "react"

import { api } from "../lib/api"

import ExcelJS from "exceljs"
import { saveAs } from "file-saver"

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts"

import {
  IndianRupee,
  ShoppingCart,
  Package,
  Receipt,
  Search,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet
} from "lucide-react"

/* =====================================================
   TYPES
===================================================== */

interface SalesRow {

  invoice_id: number

  invoice_date: string

  invoice_total: number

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

}

interface Summary {

  total_sales: number

  total_qty: number

  total_orders: number

  total_gst: number

  avg_invoice_value: number

}

interface Pagination {

  total_records: number

  limit: number

  offset: number

}

interface ApiResponse {

  summary: Summary

  rows: SalesRow[]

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

/* =====================================================
   PAGE
===================================================== */

export default function SalesDetailReport() {

  /* =====================================================
     STATES
  ===================================================== */

  const [loading, setLoading] = useState(true)

  const [rows, setRows] = useState<SalesRow[]>([])

  const [summary, setSummary] =
    useState<Summary | null>(null)

  const [pagination, setPagination] =
    useState<Pagination | null>(null)

  const [search, setSearch] = useState("")

  const [beat, setBeat] = useState("")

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

      const params: any = {
        limit,
        offset
      }

      if (search)
        params.search = search

      if (beat)
        params.beat = beat

      if (brand)
        params.brand = brand

      if (fromDate)
        params.from_date = fromDate

      if (toDate)
        params.to_date = toDate

      const res = await api.get(
        "/reports/sales-detail",
        { params }
      )

      const data: ApiResponse = res.data

      setRows(data.rows || [])

      setSummary(data.summary)

      setPagination(data.pagination)

    } catch (err) {

      console.error(
        "Failed to fetch sales detail report",
        err
      )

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

  const salesTrend = useMemo(() => {

    const map: Record<string, number> = {}

    rows.forEach((r) => {

      const label = new Date(
        r.invoice_date
      ).toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short"
        }
      )

      map[label] =
        (map[label] || 0) +
        r.sales_value_inc_tax

    })

    return Object.entries(map).map(
      ([date, sales]) => ({
        date,
        sales
      })
    )

  }, [rows])

  /* =====================================================
     EXPORT
  ===================================================== */

  const exportExcel = async () => {
    if (rows.length === 0) return

    const workbook = new ExcelJS.Workbook()

    /* ==========================================
       SHEET 1 - SALES DETAIL
    ========================================== */

    const worksheet =
      workbook.addWorksheet("Sales Detail")

    worksheet.views = [
      {
        state: "frozen",
        ySplit: 1,
      },
    ]

    const headers = [
      "Invoice Date",
      "Brand",
      "Product",
      "Beat",
      "Shop",
      "Qty",
      "GST %",
      "Sales Excl GST",
      "Sales Incl GST",
    ]

    worksheet.addRow(headers)

    rows.forEach((r) => {
      worksheet.addRow([
        new Date(r.invoice_date)
          .toLocaleDateString("en-IN"),
        r.brand_name,
        r.product_name,
        r.beat || "",
        r.shop || "",
        r.total_qty,
        r.tax_percent,
        r.sales_value_exc_tax,
        r.sales_value_inc_tax,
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

    worksheet.getColumn(8).numFmt =
      '₹#,##0.00'

    worksheet.getColumn(9).numFmt =
      '₹#,##0.00'

    /* ==========================================
       SHEET 2 - SUMMARY
    ========================================== */

    const summarySheet =
      workbook.addWorksheet("Summary")

    summarySheet.addRow([
      "Metric",
      "Value",
    ])

    summarySheet.addRow([
      "Total Sales",
      summary?.total_sales ?? 0,
    ])

    summarySheet.addRow([
      "Total Quantity",
      summary?.total_qty ?? 0,
    ])

    summarySheet.addRow([
      "Total Orders",
      summary?.total_orders ?? 0,
    ])

    summarySheet.addRow([
      "GST Collected",
      summary?.total_gst ?? 0,
    ])

    summarySheet.addRow([
      "Average Invoice Value",
      summary?.avg_invoice_value ?? 0,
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

    /* ==========================================
       SHEET 3 - SALES TREND
    ========================================== */

    const trendSheet =
      workbook.addWorksheet("Sales Trend")

    trendSheet.addRow([
      "Date",
      "Sales",
    ])

    salesTrend.forEach((item) => {
      trendSheet.addRow([
        item.date,
        item.sales,
      ])
    })

    /* ==========================================
       DOWNLOAD
    ========================================== */

    const buffer =
      await workbook.xlsx.writeBuffer()

    saveAs(
      new Blob([buffer]),
      `sales_detail_${timestamp()}.xlsx`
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

          <p className="text-sm text-gray-500">

            Loading sales detail report...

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
      style={{
        fontFamily: "'Sora', 'Inter', sans-serif"
      }}
    >

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div>

        <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">

          Sales Detail Report

        </h1>

        <p className="text-sm text-gray-500 mt-1">

          Complete invoice-level sales analytics

        </p>

      </div>

      {/* =====================================================
          KPI CARDS
      ===================================================== */}

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">

        {[
          {
            label: "Total Sales",
            value: fmt(
              summary?.total_sales || 0
            ),
            sub: "gross sales",
            icon: IndianRupee
          },

          {
            label: "Total Qty",
            value:
              summary?.total_qty || 0,
            sub: "units sold",
            icon: Package
          },

          {
            label: "Orders",
            value:
              summary?.total_orders || 0,
            sub: "invoice count",
            icon: ShoppingCart
          },

          {
            label: "GST Collected",
            value: fmt(
              summary?.total_gst || 0
            ),
            sub: "tax analytics",
            icon: Receipt
          },

          {
            label: "Avg Invoice",
            value: fmt(
              summary?.avg_invoice_value || 0
            ),
            sub: "billing average",
            icon: IndianRupee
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

                  <Icon
                    size={18}
                    className="text-indigo-600"
                  />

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
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search product..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50"
          />

        </div>

        {/* BEAT */}

        <input
          value={beat}
          onChange={(e) =>
            setBeat(e.target.value)
          }
          placeholder="Beat"
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        {/* BRAND */}

        <input
          value={brand}
          onChange={(e) =>
            setBrand(e.target.value)
          }
          placeholder="Brand"
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        {/* DATES */}

        <input
          type="date"
          value={fromDate}
          onChange={(e) =>
            setFromDate(e.target.value)
          }
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        <input
          type="date"
          value={toDate}
          onChange={(e) =>
            setToDate(e.target.value)
          }
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50"
        />

        {/* APPLY */}

        <button
          onClick={() => {

            setOffset(0)

            fetchReport()

          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium"
        >

          Apply Filters

        </button>

        {/* EXPORT */}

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
          CHART
      ===================================================== */}

      {rows.length > 0 && (

        <div className="bg-white border border-gray-100 rounded-xl p-5">

          <p className="text-[13px] font-semibold text-gray-700 mb-1">

            Sales Trend

          </p>

          <p className="text-[11px] text-gray-400 mb-4">

            Invoice sales over time

          </p>

          <ResponsiveContainer width="100%" height={250}>

            <LineChart data={salesTrend}>

              <CartesianGrid
                strokeDasharray="4 4"
                stroke="#e5e7eb"
                vertical={false}
              />

              <XAxis
                dataKey="date"
                tick={{
                  fontSize: 11,
                  fill: "#9ca3af"
                }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{
                  fontSize: 11,
                  fill: "#9ca3af"
                }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="sales"
                stroke="#22c55e"
                strokeWidth={2.5}
                dot={{ r: 4 }}
              />

            </LineChart>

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
                  "Invoice Date",
                  "Brand",
                  "Product",
                  "Beat",
                  "Shop",
                  "Qty",
                  "GST %",
                  "Sales Excl GST",
                  "Sales Incl GST"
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
                    colSpan={9}
                    className="text-center py-16 text-gray-400"
                  >

                    No data found

                  </td>

                </tr>

              ) : (

                rows.map((r, idx) => (

                  <tr
                    key={idx}
                    className={`border-b border-gray-50 hover:bg-indigo-50/40 ${
                      idx % 2 === 0
                        ? "bg-white"
                        : "bg-gray-50/40"
                    }`}
                  >

                    <td className="px-4 py-3 whitespace-nowrap text-gray-500">

                      {
                        new Date(
                          r.invoice_date
                        ).toLocaleDateString(
                          "en-IN"
                        )
                      }

                    </td>

                    <td className="px-4 py-3 font-medium whitespace-nowrap">

                      {r.brand_name}

                    </td>

                    <td className="px-4 py-3 min-w-[220px] text-indigo-600 font-medium">

                      {r.product_name}

                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">

                      {r.beat || "-"}

                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">

                      {r.shop || "-"}

                    </td>

                    <td className="px-4 py-3 text-center font-semibold">

                      {r.total_qty}

                    </td>

                    <td className="px-4 py-3 text-center">

                      {r.tax_percent}%

                    </td>

                    <td className="px-4 py-3 text-right font-mono whitespace-nowrap">

                      {fmt(
                        r.sales_value_exc_tax
                      )}

                    </td>

                    <td className="px-4 py-3 text-right font-mono whitespace-nowrap font-semibold text-green-700">

                      {fmt(
                        r.sales_value_inc_tax
                      )}

                    </td>

                  </tr>

                ))

              )}

            </tbody>

            {/* =====================================================
                TOTAL ROW
            ===================================================== */}

            {rows.length > 0 && (

              <tfoot>

                <tr className="bg-amber-50 border-t-2 border-indigo-200">

                  <td
                    colSpan={5}
                    className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-gray-500"
                  >

                    Page Total

                  </td>

                  <td className="px-4 py-3 text-center font-bold">

                    {
                      rows.reduce(
                        (sum, r) =>
                          sum + r.total_qty,
                        0
                      )
                    }

                  </td>

                  <td />

                  <td className="px-4 py-3 text-right font-bold whitespace-nowrap">

                    {
                      fmt(
                        rows.reduce(
                          (sum, r) =>
                            sum +
                            r.sales_value_exc_tax,
                          0
                        )
                      )
                    }

                  </td>

                  <td className="px-4 py-3 text-right font-bold text-green-700 whitespace-nowrap">

                    {
                      fmt(
                        rows.reduce(
                          (sum, r) =>
                            sum +
                            r.sales_value_inc_tax,
                          0
                        )
                      )
                    }

                  </td>

                </tr>

              </tfoot>

            )}

          </table>

        </div>

        {/* =====================================================
            PAGINATION
        ===================================================== */}

        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">

          <p className="text-xs text-gray-400">

            Showing {rows.length} of{" "}
            {pagination?.total_records || 0} rows

          </p>

          <div className="flex items-center gap-1">

            <button
              disabled={offset === 0}
              onClick={() =>
                setOffset(
                  Math.max(0, offset - limit)
                )
              }
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40"
            >

              <ChevronLeft size={15} />

            </button>

            <button
              disabled={
                rows.length < limit
              }
              onClick={() =>
                setOffset(offset + limit)
              }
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