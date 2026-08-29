// "use client"

// import { useState } from "react"
// import { api } from "../../lib/api"
// import {
//   Calendar,
//   AlertCircle,
//   Package,
//   TrendingUp,
//   Percent,
//   Layers,
//   FileSpreadsheet,
// } from "lucide-react"

// /* =====================================================
//    HELPERS
// ===================================================== */
// const fmt = (n: any) => {
//   const num = Number(n || 0)
//   return "₹" + num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
// }

// const fmtInt = (n: any) => {
//   const num = Number(n || 0)
//   return "₹" + num.toLocaleString("en-IN", { maximumFractionDigits: 0 })
// }

// /* =====================================================
//    PAGE
// ===================================================== */
// export default function MarginDifferenceReport() {
//   const [fromDate, setFromDate] = useState<string>("")
//   const [toDate, setToDate] = useState<string>("")
//   const [rows, setRows] = useState<any[]>([])
//   const [summary, setSummary] = useState<any>({})
  
//   const [loading, setLoading] = useState<boolean>(false)
//   const [error, setError] = useState<string | null>(null)

//   const loadReport = async () => {
//     if (!fromDate || !toDate) {
//       setError("Please select both From and To dates")
//       return
//     }

//     setError(null)
//     setLoading(true)

//     try {
//       const response = await api.get("/reports/margin-difference", {
//         params: {
//           from_date: fromDate,
//           to_date: toDate,
//         },
//       })

//       setRows(response.data.data || [])
//       setSummary(response.data.summary || {})
//     } catch (err) {
//       console.error(err)
//       setError("Failed to load margin difference report")
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div
//       className="min-h-screen bg-gray-50 p-6 space-y-5"
//       style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//     >
//       {/* ── HEADER ── */}
//       <div>
//         <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
//           Margin Difference Report
//         </h1>
//         <p className="text-sm text-gray-500 mt-0.5">Item-level base price vs actual selling deviation analysis</p>
//       </div>

//       {/* ── ERROR MESSAGE BANNER ── */}
//       {error && (
//         <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3 text-red-600 text-sm">
//           <AlertCircle size={16} className="shrink-0" />
//           <p className="font-medium">{error}</p>
//         </div>
//       )}

//       {/* ── FILTERS ── */}
//       <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-wrap gap-4 items-end shadow-sm">
//         <div className="w-full sm:w-auto min-w-[180px] space-y-1.5">
//           <label className="text-[11px] text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1">
//             <Calendar size={12} /> From Date
//           </label>
//           <input
//             type="date"
//             value={fromDate}
//             onChange={(e) => setFromDate(e.target.value)}
//             className="w-full py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
//           />
//         </div>

//         <div className="w-full sm:w-auto min-w-[180px] space-y-1.5">
//           <label className="text-[11px] text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1">
//             <Calendar size={12} /> To Date
//           </label>
//           <input
//             type="date"
//             value={toDate}
//             onChange={(e) => setToDate(e.target.value)}
//             className="w-full py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
//           />
//         </div>

//         <button
//           onClick={loadReport}
//           disabled={loading}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors disabled:opacity-50 h-[40px] flex items-center justify-center gap-2 ml-auto sm:ml-0"
//         >
//           {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
//           Load Report
//         </button>
//       </div>

//       {/* ── REPORT DASHBOARD METRICS ── */}
//       {Object.keys(summary).length > 0 && (
//         <>
//           {/* ── KPI CARDS ── */}
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//             {[
//               {
//                 label: "Total Quantity",
//                 value: Number(summary.total_qty || 0).toLocaleString("en-IN"),
//                 sub: "units processed",
//                 icon: Package,
//                 color: "bg-blue-50 text-blue-600",
//                 isCurrency: false,
//               },
//               {
//                 label: "Total Base Value",
//                 value: fmtInt(summary.total_base_value),
//                 sub: "aggregated floor cost",
//                 icon: Layers,
//                 color: "bg-indigo-50 text-indigo-600",
//                 isCurrency: true,
//               },
//               {
//                 label: "Total Selling Value",
//                 value: fmtInt(summary.total_selling_value),
//                 sub: "realized invoice value",
//                 icon: TrendingUp,
//                 color: "bg-emerald-50 text-emerald-600",
//                 isCurrency: true,
//               },
//               {
//                 label: "Total Margin",
//                 value: fmtInt(summary.total_margin_difference),
//                 sub: "variance delta payout",
//                 icon: Percent,
//                 color: "bg-purple-50 text-purple-600",
//                 isCurrency: true,
//               },
//             ].map((s) => {
//               const Icon = s.icon
//               return (
//                 <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-5 py-4 shadow-sm">
//                   <div className="flex items-start justify-between">
//                     <div>
//                       <p className="text-[11px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">{s.label}</p>
//                       <p className={`text-2xl font-bold text-gray-900 tracking-tight ${s.isCurrency ? "font-mono" : ""}`}>
//                         {s.value}
//                       </p>
//                       <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
//                     </div>
//                     <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
//                       <Icon size={18} />
//                     </div>
//                   </div>
//                 </div>
//               )
//             })}
//           </div>

//           {/* ── HIGH DENSITY BREAKDOWN TABLE ── */}
//           <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
//             <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
//               <h3 className="text-sm font-semibold text-gray-800">Transactional Item Margins</h3>
//               <span className="text-xs bg-indigo-50 text-indigo-600 font-medium px-2.5 py-1 rounded-full">
//                 {rows.length} Items Listed
//               </span>
//             </div>

//             <div className="overflow-x-auto">
//               <table className="w-full text-sm border-collapse">
//                 <thead>
//                   <tr className="bg-indigo-600 text-white">
//                     {[
//                       { label: "Date", align: "left" },
//                       { label: "Invoice No", align: "left" },
//                       { label: "Beat", align: "left" },
//                       { label: "Outlet", align: "left" },
//                       { label: "Outlet Code", align: "left" },
//                       { label: "Item Code", align: "left" },
//                       { label: "Product", align: "left" },
//                       { label: "Qty", align: "center" },
//                       { label: "Base Price/U", align: "right" },
//                       { label: "Selling Price/U", align: "right" },
//                       { label: "Diff/Unit", align: "right" },
//                       { label: "Total Base", align: "right" },
//                       { label: "Total Selling", align: "right" },
//                       { label: "Diff Value", align: "right" },
//                     ].map((col) => (
//                       <th
//                         key={col.label}
//                         className={`px-4 py-3.5 text-[11px] font-bold tracking-wide text-${col.align} whitespace-nowrap uppercase`}
//                       >
//                         {col.label}
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {rows.length === 0 ? (
//                     <tr>
//                       <td colSpan={14} className="text-center py-16 text-gray-400 text-sm">
//                         No localized records fetched within this range parameters.
//                       </td>
//                     </tr>
//                   ) : (
//                     rows.map((row, index) => (
//                       <tr
//                         key={index}
//                         className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
//                           index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
//                         }`}
//                       >
//                         <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{row.date || "-"}</td>
//                         <td className="px-4 py-3 font-medium text-gray-700 whitespace-nowrap">{row.invoice_no || "-"}</td>
//                         <td className="px-4 py-3 text-indigo-600 font-medium whitespace-nowrap">{row.beat || "-"}</td>
//                         <td className="px-4 py-3 text-gray-800 font-medium min-w-[150px]">{row.outlet || "-"}</td>
//                         <td className="px-4 py-3 text-gray-400 font-mono text-xs">{row.outlet_code || "-"}</td>
//                         <td className="px-4 py-3 text-gray-400 font-mono text-xs">{row.item_code || "-"}</td>
//                         <td className="px-4 py-3 text-gray-900 font-medium min-w-[180px]">{row.product || "-"}</td>
//                         <td className="px-4 py-3 text-center font-semibold text-gray-600">{row.qty || 0}</td>
//                         <td className="px-4 py-3 text-right font-mono text-gray-600">{fmt(row.base_price_unit)}</td>
//                         <td className="px-4 py-3 text-right font-mono text-gray-600">{fmt(row.selling_price_unit)}</td>
//                         <td className={`px-4 py-3 text-right font-mono font-medium ${Number(row.diff_unit) < 0 ? 'text-rose-600' : 'text-slate-700'}`}>
//                           {fmt(row.diff_unit)}
//                         </td>
//                         <td className="px-4 py-3 text-right font-mono text-gray-500">{fmt(row.total_base_value)}</td>
//                         <td className="px-4 py-3 text-right font-mono text-gray-900">{fmt(row.total_selling_value)}</td>
//                         <td className="px-4 py-3 text-right font-mono font-bold text-emerald-600 bg-indigo-50/20 whitespace-nowrap">
//                           {fmt(row.diff_value)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   )
// }




"use client"

import { useState, useMemo } from "react"
import { api } from "../../lib/api"
import {
  Calendar,
  AlertCircle,
  Package,
  TrendingUp,
  Percent,
  Layers,
} from "lucide-react"

/* =====================================================
   HELPERS
===================================================== */
const fmt = (n: any) => {
  const num = Number(n || 0)
  return "₹" + num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const fmtInt = (n: any) => {
  const num = Number(n || 0)
  return "₹" + num.toLocaleString("en-IN", { maximumFractionDigits: 0 })
}

/* =====================================================
   PAGE
===================================================== */
export default function MarginDifferenceReport() {
  const [fromDate, setFromDate] = useState<string>("")
  const [toDate, setToDate] = useState<string>("")
  const [rows, setRows] = useState<any[]>([])
  const [summary, setSummary] = useState<any>({})
  
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const loadReport = async () => {
    if (!fromDate || !toDate) {
      setError("Please select both From and To dates")
      return
    }

    setError(null)
    setLoading(true)

    try {
      const response = await api.get("/reports/margin-difference", {
        params: {
          from_date: fromDate,
          to_date: toDate,
        },
      })

      setRows(response.data.data || [])
      setSummary(response.data.summary || {})
    } catch (err) {
      console.error(err)
      setError("Failed to load margin difference report")
    } finally {
      setLoading(false)
    }
  }

  /* ── CALCULATE ROW FOOTER TOTALS ── */
  const pageTotals = useMemo(() => {
    return rows.reduce(
      (acc, r) => {
        acc.qty += Number(r.qty || 0)
        acc.totalBase += Number(r.total_base_value || 0)
        acc.totalSelling += Number(r.total_selling_value || 0)
        acc.diffValue += Number(r.diff_value || 0)
        return acc
      },
      { qty: 0, totalBase: 0, totalSelling: 0, diffValue: 0 }
    )
  }, [rows])

  return (
    <div
      className="min-h-screen bg-gray-50 p-6 space-y-5"
      style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
    >
      {/* ── HEADER ── */}
      <div>
        <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
          Margin Difference Report
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">Item-level base price vs actual selling deviation analysis</p>
      </div>

      {/* ── ERROR MESSAGE BANNER ── */}
      {error && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3 text-red-600 text-sm">
          <AlertCircle size={16} className="shrink-0" />
          <p className="font-medium">{error}</p>
        </div>
      )}

      {/* ── FILTERS ── */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-wrap gap-4 items-end shadow-sm">
        <div className="w-full sm:w-auto min-w-[180px] space-y-1.5">
          <label className="text-[11px] text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1">
            <Calendar size={12} /> From Date
          </label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="w-full py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <div className="w-full sm:w-auto min-w-[180px] space-y-1.5">
          <label className="text-[11px] text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1">
            <Calendar size={12} /> To Date
          </label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="w-full py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <button
          onClick={loadReport}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors disabled:opacity-50 h-[40px] flex items-center justify-center gap-2 ml-auto sm:ml-0"
        >
          {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
          Load Report
        </button>
      </div>

      {/* ── REPORT DASHBOARD METRICS ── */}
      {Object.keys(summary).length > 0 && (
        <>
          {/* ── KPI CARDS ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: "Total Quantity",
                value: Number(summary.total_qty || 0).toLocaleString("en-IN"),
                sub: "units processed",
                icon: Package,
                color: "bg-blue-50 text-blue-600",
                isCurrency: false,
              },
              {
                label: "Total Base Value",
                value: fmtInt(summary.total_base_value),
                sub: "aggregated floor cost",
                icon: Layers,
                color: "bg-indigo-50 text-indigo-600",
                isCurrency: true,
              },
              {
                label: "Total Selling Value",
                value: fmtInt(summary.total_selling_value),
                sub: "realized invoice value",
                icon: TrendingUp,
                color: "bg-emerald-50 text-emerald-600",
                isCurrency: true,
              },
              {
                label: "Total Margin",
                value: fmtInt(summary.total_margin_difference),
                sub: "variance delta payout",
                icon: Percent,
                color: "bg-purple-50 text-purple-600",
                isCurrency: true,
              },
            ].map((s) => {
              const Icon = s.icon
              return (
                <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-5 py-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">{s.label}</p>
                      <p className={`text-2xl font-bold text-gray-900 tracking-tight ${s.isCurrency ? "font-mono" : ""}`}>
                        {s.value}
                      </p>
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

          {/* ── HIGH DENSITY BREAKDOWN TABLE ── */}
          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
            <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-800">Transactional Item Margins</h3>
              <span className="text-xs bg-indigo-50 text-indigo-600 font-medium px-2.5 py-1 rounded-full">
                {rows.length} Items Listed
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-indigo-600 text-white">
                    {[
                      { label: "Date", align: "left" },
                      { label: "Invoice No", align: "left" },
                      { label: "Beat", align: "left" },
                      { label: "Outlet", align: "left" },
                      { label: "Outlet Code", align: "left" },
                      { label: "Item Code", align: "left" },
                      { label: "Product", align: "left" },
                      { label: "Qty", align: "center" },
                      { label: "Base Price/U", align: "right" },
                      { label: "Selling Price/U", align: "right" },
                      { label: "Diff/Unit", align: "right" },
                      { label: "Total Base", align: "right" },
                      { label: "Total Selling", align: "right" },
                      { label: "Diff Value", align: "right" },
                    ].map((col) => (
                      <th
                        key={col.label}
                        className={`px-4 py-3.5 text-[11px] font-bold tracking-wide text-${col.align} whitespace-nowrap uppercase`}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={14} className="text-center py-16 text-gray-400 text-sm">
                        No localized records fetched within this range parameters.
                      </td>
                    </tr>
                  ) : (
                    rows.map((row, index) => (
                      <tr
                        key={index}
                        className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
                          index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                        }`}
                      >
                        <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{row.date || "-"}</td>
                        <td className="px-4 py-3 font-medium text-gray-700 whitespace-nowrap">{row.invoice_no || "-"}</td>
                        <td className="px-4 py-3 text-indigo-600 font-medium whitespace-nowrap">{row.beat || "-"}</td>
                        <td className="px-4 py-3 text-gray-800 font-medium min-w-[150px]">{row.outlet || "-"}</td>
                        <td className="px-4 py-3 text-gray-400 font-mono text-xs">{row.outlet_code || "-"}</td>
                        <td className="px-4 py-3 text-gray-400 font-mono text-xs">{row.item_code || "-"}</td>
                        <td className="px-4 py-3 text-gray-900 font-medium min-w-[180px]">{row.product || "-"}</td>
                        <td className="px-4 py-3 text-center font-semibold text-gray-600">{row.qty || 0}</td>
                        <td className="px-4 py-3 text-right font-mono text-gray-600">{fmt(row.base_price_unit)}</td>
                        <td className="px-4 py-3 text-right font-mono text-gray-600">{fmt(row.selling_price_unit)}</td>
                        <td className={`px-4 py-3 text-right font-mono font-medium ${Number(row.diff_unit) < 0 ? 'text-rose-600' : 'text-slate-700'}`}>
                          {fmt(row.diff_unit)}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-gray-500">{fmt(row.total_base_value)}</td>
                        <td className="px-4 py-3 text-right font-mono text-gray-900">{fmt(row.total_selling_value)}</td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-emerald-600 bg-indigo-50/20 whitespace-nowrap">
                          {fmt(row.diff_value)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

                {/* ── TABLE TOTALS ROW FOOTER ── */}
                {rows.length > 0 && (
                  <tfoot>
                    <tr className="bg-indigo-50/80 border-t-2 border-indigo-100 font-semibold text-gray-900">
                      <td colSpan={7} className="px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-indigo-600">
                        Total Summary
                      </td>
                      <td className="px-4 py-3 text-center font-bold font-mono text-gray-800">
                        {pageTotals.qty.toLocaleString("en-IN")}
                      </td>
                      {/* Empty spaces matching unit rates */}
                      <td colSpan={3} className="bg-indigo-50/40"></td>
                      <td className="px-4 py-3 text-right font-mono text-gray-700">
                        {fmt(pageTotals.totalBase)}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-gray-900">
                        {fmt(pageTotals.totalSelling)}
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-bold text-emerald-700 bg-emerald-100/30 whitespace-nowrap">
                        {fmt(pageTotals.diffValue)}
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}