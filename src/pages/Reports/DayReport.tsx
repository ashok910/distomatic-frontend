// import { useEffect, useState, useMemo } from "react"
// import axios from "axios"
// import { Search, Download, Calendar, RefreshCw, TrendingUp } from "lucide-react"

// /* ─── TYPES ─────────────────────────────────────────────────── */
// interface DayReportData {
//   sales_invoice: number
//   total_count: number
//   sales_returns: number
//   sales_credit: number
//   total_collections: number
//   cumulative_collection: number
//   past_collection: number
//   cash: number
//   bank_transfer: number
//   cheque_settlement: number
//   cheque_received: number
//   cheque_deposited: number
//   cheque_cleared: number
//   cheque_bounced: number
//   return_good: number
//   return_expiry: number
//   return_damage: number
//   return_qc: number
//   pcp: number
//   purchase_invoice: number
//   purchase_return: number
//   purchase_payment: number
//   expense: number
//   credit_note: number
//   debit_note: number
// }

// /* ─── SECTION CONFIG ─────────────────────────────────────────── */
// const SECTIONS = [
//   {
//     title: "Sales",
//     color: "#4f46e5",
//     bg: "#eef2ff",
//     keys: [
//       ["Sales Invoice",          "sales_invoice"],
//       ["Total Count",            "total_count"],
//       ["Sales Returns",          "sales_returns"],
//       ["Sales Credit",           "sales_credit"],
//     ],
//   },
//   {
//     title: "Collections",
//     color: "#059669",
//     bg: "#ecfdf5",
//     keys: [
//       ["Total Collections",      "total_collections"],
//       ["Cumulative Collection",  "cumulative_collection"],
//       ["Past Collection",        "past_collection"],
//       ["Cash",                   "cash"],
//       ["Bank Transfer",          "bank_transfer"],
//     ],
//   },
//   {
//     title: "Cheque",
//     color: "#d97706",
//     bg: "#fffbeb",
//     keys: [
//       ["Cheque Settlement",      "cheque_settlement"],
//       ["Cheque Received",        "cheque_received"],
//       ["Cheque Deposited",       "cheque_deposited"],
//       ["Cheque Cleared",         "cheque_cleared"],
//       ["Cheque Bounced",         "cheque_bounced"],
//     ],
//   },
//   {
//     title: "Returns",
//     color: "#e11d48",
//     bg: "#fff1f2",
//     keys: [
//       ["Return Good",            "return_good"],
//       ["Return Expiry",          "return_expiry"],
//       ["Return Damage",          "return_damage"],
//       ["Return QC",              "return_qc"],
//     ],
//   },
//   {
//     title: "Purchase & Others",
//     color: "#7c3aed",
//     bg: "#f5f3ff",
//     keys: [
//       ["PCP",                    "pcp"],
//       ["Purchase Invoice",       "purchase_invoice"],
//       ["Purchase Return",        "purchase_return"],
//       ["Purchase Payment",       "purchase_payment"],
//       ["Expense",                "expense"],
//       ["Credit Note",            "credit_note"],
//       ["Debit Note",             "debit_note"],
//     ],
//   },
// ]

// /* ─── FORMAT ─────────────────────────────────────────────────── */
// const fmt = (v: number) =>
//   `₹${Number(v || 0).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`

// const fmtDate = (iso: string) => {
//   const [y, m, d] = iso.split("-")
//   return `${d}/${m}/${y}`
// }

// const todayISO = () => new Date().toISOString().split("T")[0]

// /* ─── EXPORT CSV ─────────────────────────────────────────────── */
// const exportCSV = (rows: [string, number][], dateLabel: string) => {
//   const lines = [
//     "Metric,Amount",
//     ...rows.map(([label, val]) => `"${label}",${val}`),
//   ]
//   const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" })
//   const a = document.createElement("a")
//   a.href = URL.createObjectURL(blob)
//   a.download = `Day_Report_${dateLabel}.csv`
//   a.click()
// }

// /* ══════════════════════ MAIN COMPONENT ══════════════════════ */
// export default function DayReport() {
//   const [loading, setLoading]   = useState(true)
//   const [refreshing, setRefreshing] = useState(false)
//   const [date, setDate]         = useState(todayISO())
//   const [search, setSearch]     = useState("")
//   const [activeSection, setActiveSection] = useState<string | null>(null)

//   const [report, setReport] = useState<DayReportData>({
//     sales_invoice: 0, total_count: 0, sales_returns: 0, sales_credit: 0,
//     total_collections: 0, cumulative_collection: 0, past_collection: 0,
//     cash: 0, bank_transfer: 0, cheque_settlement: 0, cheque_received: 0,
//     cheque_deposited: 0, cheque_cleared: 0, cheque_bounced: 0,
//     return_good: 0, return_expiry: 0, return_damage: 0, return_qc: 0,
//     pcp: 0, purchase_invoice: 0, purchase_return: 0, purchase_payment: 0,
//     expense: 0, credit_note: 0, debit_note: 0,
//   })

//   /* FETCH */
//   const fetchDayReport = async (showRefresh = false) => {
//     try {
//       showRefresh ? setRefreshing(true) : setLoading(true)
//       const response = await axios.get("http://127.0.0.1:8000/reports/day-report", {
//         params: { date },
//       })
//       setReport(response.data)
//     } catch (error) {
//       console.error(error)
//     } finally {
//       setLoading(false)
//       setRefreshing(false)
//     }
//   }

//   useEffect(() => { fetchDayReport() }, [date])

//   /* ALL ROWS flat */
//   const allRows: [string, number][] = SECTIONS.flatMap(s =>
//     s.keys.map(([label, key]) => [label, report[key as keyof DayReportData]] as [string, number])
//   )

//   /* SEARCH FILTER */
//   const searchLower = search.toLowerCase()
//   const filteredSections = useMemo(() => {
//     if (!searchLower && !activeSection) return SECTIONS
//     return SECTIONS
//       .filter(s => !activeSection || s.title === activeSection)
//       .map(s => ({
//         ...s,
//         keys: s.keys.filter(([label]) =>
//           label.toLowerCase().includes(searchLower)
//         ),
//       }))
//       .filter(s => s.keys.length > 0)
//   }, [searchLower, activeSection])

//   /* SUMMARY STATS */
//   const totalSales       = report.sales_invoice
//   const totalCollections = report.total_collections
//   const totalReturns     = report.sales_returns + report.return_good + report.return_expiry + report.return_damage + report.return_qc
//   const netFlow          = totalCollections - totalReturns

//   return (
//     <>
//       {/* ── GOOGLE FONT ── */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');

//         .day-report * { font-family: 'Sora', sans-serif; }
//         .day-report .mono { font-family: 'JetBrains Mono', monospace; }

//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(12px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes spin { to { transform: rotate(360deg); } }

//         .fade-up { animation: fadeUp 0.35s ease both; }
//         .spin     { animation: spin 0.7s linear infinite; }

//         .section-card { transition: box-shadow 0.2s, transform 0.2s; }
//         .section-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.10); transform: translateY(-1px); }

//         .row-item { transition: background 0.15s; }
//         .row-item:hover { background: #f0f4ff !important; }

//         .pill-btn { transition: all 0.15s; }
//         .pill-btn.active { box-shadow: 0 2px 12px rgba(0,0,0,0.15); }

//         .stat-card { transition: transform 0.2s, box-shadow 0.2s; }
//         .stat-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.10); }
//       `}</style>

//       <div className="day-report p-6 min-h-screen" style={{ background: "#f0f2f8" }}>

//         {/* ── HEADER ── */}
//         <div className="fade-up mb-6" style={{ animationDelay: "0ms" }}>
//           <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center justify-between flex-wrap gap-4"
//             style={{ borderLeft: "5px solid #4f46e5" }}>
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-xl flex items-center justify-center"
//                 style={{ background: "#eef2ff" }}>
//                 <TrendingUp size={20} color="#4f46e5" />
//               </div>
//               <div>
//                 <h1 className="text-xl font-bold text-gray-800 leading-none">Day Report</h1>
//                 <p className="text-gray-400 text-xs mt-0.5 font-medium">
//                   Daily financial analytics & collections
//                 </p>
//               </div>
//             </div>
//             <div className="mono text-xs font-semibold px-3 py-1.5 rounded-lg"
//               style={{ background: "#eef2ff", color: "#4f46e5" }}>
//               {fmtDate(date)}
//             </div>
//           </div>
//         </div>

//         {/* ── STAT CARDS ── */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 fade-up" style={{ animationDelay: "60ms" }}>
//           {[
//             { label: "Sales Invoice",    value: totalSales,       color: "#4f46e5", bg: "#eef2ff" },
//             { label: "Collections",      value: totalCollections, color: "#059669", bg: "#ecfdf5" },
//             { label: "Total Returns",    value: totalReturns,     color: "#e11d48", bg: "#fff1f2" },
//             { label: "Net Cash Flow",    value: netFlow,          color: netFlow >= 0 ? "#059669" : "#e11d48", bg: netFlow >= 0 ? "#ecfdf5" : "#fff1f2" },
//           ].map(({ label, value, color, bg }) => (
//             <div key={label} className="stat-card bg-white rounded-2xl p-4 shadow-sm"
//               style={{ borderTop: `3px solid ${color}` }}>
//               <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{label}</p>
//               <p className="mono text-lg font-bold leading-none" style={{ color }}>
//                 {fmt(value)}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* ── FILTERS ── */}
//         <div className="fade-up mb-5 flex flex-wrap gap-3 items-end" style={{ animationDelay: "100ms" }}>

//           {/* Date */}
//           <div className="relative">
//             <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//             <input
//               type="date"
//               value={date}
//               onChange={e => setDate(e.target.value)}
//               className="h-[44px] pl-9 pr-4 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 shadow-sm"
//             />
//           </div>

//           {/* Search */}
//           <div className="flex shadow-sm rounded-xl overflow-hidden border border-gray-200">
//             <input
//               type="text"
//               placeholder="Search metric…"
//               value={search}
//               onChange={e => setSearch(e.target.value)}
//               className="h-[44px] w-[240px] px-4 bg-white text-sm text-gray-700 focus:outline-none"
//             />
//             <button className="h-[44px] px-4 flex items-center justify-center"
//               style={{ background: "#4f46e5" }}>
//               <Search size={16} color="white" />
//             </button>
//           </div>

//           {/* Refresh */}
//           <button
//             onClick={() => fetchDayReport(true)}
//             className="h-[44px] px-4 rounded-xl border border-gray-200 bg-white shadow-sm flex items-center gap-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
//           >
//             <RefreshCw size={15} className={refreshing ? "spin" : ""} />
//             Refresh
//           </button>

//           {/* Export */}
//           <button
//             onClick={() => exportCSV(allRows, date)}
//             className="h-[44px] px-5 rounded-xl text-white font-semibold flex items-center gap-2 text-sm shadow-sm transition hover:opacity-90"
//             style={{ background: "linear-gradient(135deg, #059669, #10b981)" }}
//           >
//             <Download size={16} />
//             Export CSV
//           </button>
//         </div>

//         {/* ── SECTION PILLS ── */}
//         <div className="fade-up flex flex-wrap gap-2 mb-5" style={{ animationDelay: "120ms" }}>
//           <button
//             onClick={() => setActiveSection(null)}
//             className={`pill-btn text-xs font-semibold px-4 py-1.5 rounded-full border transition ${
//               !activeSection
//                 ? "active text-white border-transparent"
//                 : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
//             }`}
//             style={!activeSection ? { background: "#4f46e5", borderColor: "#4f46e5" } : {}}
//           >
//             All
//           </button>
//           {SECTIONS.map(s => (
//             <button
//               key={s.title}
//               onClick={() => setActiveSection(activeSection === s.title ? null : s.title)}
//               className={`pill-btn text-xs font-semibold px-4 py-1.5 rounded-full border transition ${
//                 activeSection === s.title
//                   ? "active border-transparent text-white"
//                   : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
//               }`}
//               style={activeSection === s.title
//                 ? { background: s.color, borderColor: s.color }
//                 : {}}
//             >
//               {s.title}
//             </button>
//           ))}
//         </div>

//         {/* ── REPORT TABLE ── */}
//         <div className="fade-up max-w-[700px]" style={{ animationDelay: "150ms" }}>

//           {/* Table Header */}
//           <div className="rounded-t-2xl overflow-hidden">
//             <div className="text-white text-center text-base font-bold py-3.5"
//               style={{ background: "linear-gradient(135deg, #4f46e5, #6366f1)" }}>
//               Day Report &nbsp;[ {fmtDate(date)} ]
//             </div>
//           </div>

//           {/* Table Body */}
//           <div className="bg-white rounded-b-2xl overflow-hidden shadow-md border border-gray-100">
//             {loading ? (
//               <div className="py-16 text-center text-gray-400 text-sm font-medium">
//                 <div className="w-6 h-6 border-2 border-indigo-400 border-t-transparent rounded-full spin mx-auto mb-3" />
//                 Loading report…
//               </div>
//             ) : filteredSections.length === 0 ? (
//               <div className="py-16 text-center text-gray-400 text-sm font-medium">
//                 No results for "{search}"
//               </div>
//             ) : (
//               filteredSections.map((section, si) => (
//                 <div key={section.title}>
//                   {/* Section Label */}
//                   <div className="px-4 py-2 flex items-center gap-2 border-b border-gray-100"
//                     style={{ background: section.bg }}>
//                     <span className="w-2 h-2 rounded-full flex-shrink-0"
//                       style={{ background: section.color }} />
//                     <span className="text-[11px] font-bold uppercase tracking-widest"
//                       style={{ color: section.color }}>
//                       {section.title}
//                     </span>
//                   </div>

//                   {/* Rows */}
//                   {section.keys.map(([label, key], ri) => {
//                     const val = report[key as keyof DayReportData]
//                     const isEven = ri % 2 === 0
//                     return (
//                       <div
//                         key={label}
//                         className="row-item grid grid-cols-2 border-b border-gray-50"
//                         style={{ background: isEven ? "#fafbff" : "#ffffff" }}
//                       >
//                         <div className="px-4 py-2.5 text-gray-700 font-medium text-sm">
//                           {label}
//                         </div>
//                         <div className="px-4 py-2.5 text-right mono font-semibold text-sm"
//                           style={{ color: section.color }}>
//                           {fmt(val)}
//                         </div>
//                       </div>
//                     )
//                   })}
//                 </div>
//               ))
//             )}

//             {/* Grand Total */}
//             {!loading && filteredSections.length > 0 && (
//               <div className="grid grid-cols-2 px-4 py-3"
//                 style={{ background: "#4f46e5"}}>
//                 <div className="text-white font-bold text-sm">Grand Total</div>
//                 <div className="text-right mono font-bold text-sm text-amber-300">
//                   {fmt(
//                     filteredSections
//                       .flatMap(s => s.keys)
//                       .reduce((sum, [, key]) => sum + (report[key as keyof DayReportData] || 0), 0)
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//       </div>
//     </>
//   )
// }




// v2


// import { useEffect, useState, useMemo } from "react"
// import { api } from "../../lib/api"
// import { Search, Download, Calendar, RefreshCw, TrendingUp } from "lucide-react"

// /* ─── TYPES ─────────────────────────────────────────────────── */
// interface DayReportData {
//   sales_invoice: number
//   total_count: number
//   sales_returns: number
//   sales_credit: number
//   total_collections: number
//   cumulative_collection: number
//   past_collection: number
//   cash: number
//   bank_transfer: number
//   cheque_settlement: number
//   cheque_received: number
//   cheque_deposited: number
//   cheque_cleared: number
//   cheque_bounced: number
//   return_good: number
//   return_expiry: number
//   return_damage: number
//   return_qc: number
//   pcp: number
//   purchase_invoice: number
//   purchase_return: number
//   purchase_payment: number
//   expense: number
//   credit_note: number
//   debit_note: number
// }

// /* ─── SECTION CONFIG ─────────────────────────────────────────── */
// const SECTIONS = [
//   {
//     title: "Sales",
//     color: "#4f46e5",
//     bg: "#eef2ff",
//     keys: [
//       ["Sales Invoice",          "sales_invoice"],
//       ["Total Count",            "total_count"],
//       ["Sales Returns",          "sales_returns"],
//       ["Sales Credit",           "sales_credit"],
//     ],
//   },
//   {
//     title: "Collections",
//     color: "#059669",
//     bg: "#ecfdf5",
//     keys: [
//       ["Total Collections",      "total_collections"],
//       ["Cumulative Collection",  "cumulative_collection"],
//       ["Past Collection",        "past_collection"],
//       ["Cash",                   "cash"],
//       ["Bank Transfer",          "bank_transfer"],
//     ],
//   },
//   {
//     title: "Cheque",
//     color: "#d97706",
//     bg: "#fffbeb",
//     keys: [
//       ["Cheque Settlement",      "cheque_settlement"],
//       ["Cheque Received",        "cheque_received"],
//       ["Cheque Deposited",       "cheque_deposited"],
//       ["Cheque Cleared",         "cheque_cleared"],
//       ["Cheque Bounced",         "cheque_bounced"],
//     ],
//   },
//   {
//     title: "Returns",
//     color: "#e11d48",
//     bg: "#fff1f2",
//     keys: [
//       ["Return Good",            "return_good"],
//       ["Return Expiry",          "return_expiry"],
//       ["Return Damage",          "return_damage"],
//       ["Return QC",              "return_qc"],
//     ],
//   },
//   {
//     title: "Purchase & Others",
//     color: "#7c3aed",
//     bg: "#f5f3ff",
//     keys: [
//       ["PCP",                    "pcp"],
//       ["Purchase Invoice",       "purchase_invoice"],
//       ["Purchase Return",        "purchase_return"],
//       ["Purchase Payment",       "purchase_payment"],
//       ["Expense",                "expense"],
//       ["Credit Note",            "credit_note"],
//       ["Debit Note",             "debit_note"],
//     ],
//   },
// ]

// /* ─── FORMAT ─────────────────────────────────────────────────── */
// const fmt = (v: number) =>
//   `₹${Number(v || 0).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`

// const fmtDate = (iso: string) => {
//   const [y, m, d] = iso.split("-")
//   return `${d}/${m}/${y}`
// }

// const todayISO = () => new Date().toISOString().split("T")[0]

// /* ─── EXPORT CSV ─────────────────────────────────────────────── */
// const exportCSV = (rows: [string, number][], dateLabel: string) => {
//   const lines = [
//     "Metric,Amount",
//     ...rows.map(([label, val]) => `"${label}",${val}`),
//   ]
//   const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" })
//   const a = document.createElement("a")
//   a.href = URL.createObjectURL(blob)
//   a.download = `Day_Report_${dateLabel}.csv`
//   a.click()
// }

// /* ══════════════════════ MAIN COMPONENT ══════════════════════ */
// export default function DayReport() {
//   const [loading, setLoading]   = useState(true)
//   const [refreshing, setRefreshing] = useState(false)
//   const [date, setDate]         = useState(todayISO())
//   const [search, setSearch]     = useState("")
//   const [activeSection, setActiveSection] = useState<string | null>(null)

//   const [report, setReport] = useState<DayReportData>({
//     sales_invoice: 0, total_count: 0, sales_returns: 0, sales_credit: 0,
//     total_collections: 0, cumulative_collection: 0, past_collection: 0,
//     cash: 0, bank_transfer: 0, cheque_settlement: 0, cheque_received: 0,
//     cheque_deposited: 0, cheque_cleared: 0, cheque_bounced: 0,
//     return_good: 0, return_expiry: 0, return_damage: 0, return_qc: 0,
//     pcp: 0, purchase_invoice: 0, purchase_return: 0, purchase_payment: 0,
//     expense: 0, credit_note: 0, debit_note: 0,
//   })

//   /* FETCH */
//   const fetchDayReport = async (showRefresh = false) => {
//     try {
//       showRefresh ? setRefreshing(true) : setLoading(true)
//       const response = await api.get(
//         "/reports/day-report",
//         {
//           params: { date },
//         }
//       )
//       setReport(response.data)
//     } catch (error) {
//       console.error(error)
//     } finally {
//       setLoading(false)
//       setRefreshing(false)
//     }
//   }

//   useEffect(() => { fetchDayReport() }, [date])

//   /* ALL ROWS flat */
//   const allRows: [string, number][] = SECTIONS.flatMap(s =>
//     s.keys.map(([label, key]) => [label, report[key as keyof DayReportData]] as [string, number])
//   )

//   /* SEARCH FILTER */
//   const searchLower = search.toLowerCase()
//   const filteredSections = useMemo(() => {
//     if (!searchLower && !activeSection) return SECTIONS
//     return SECTIONS
//       .filter(s => !activeSection || s.title === activeSection)
//       .map(s => ({
//         ...s,
//         keys: s.keys.filter(([label]) =>
//           label.toLowerCase().includes(searchLower)
//         ),
//       }))
//       .filter(s => s.keys.length > 0)
//   }, [searchLower, activeSection])

//   /* SUMMARY STATS */
//   const totalSales       = report.sales_invoice
//   const totalCollections = report.total_collections
//   const totalReturns     = report.sales_returns + report.return_good + report.return_expiry + report.return_damage + report.return_qc
//   const netFlow          = totalCollections - totalReturns

//   return (
//     <>
//       {/* ── GOOGLE FONT ── */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');

//         .day-report * { font-family: 'Sora', sans-serif; }
//         .day-report .mono { font-family: 'JetBrains Mono', monospace; }

//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(12px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes spin { to { transform: rotate(360deg); } }

//         .fade-up { animation: fadeUp 0.35s ease both; }
//         .spin     { animation: spin 0.7s linear infinite; }

//         .section-card { transition: box-shadow 0.2s, transform 0.2s; }
//         .section-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.10); transform: translateY(-1px); }

//         .row-item { transition: background 0.15s; }
//         .row-item:hover { background: #f0f4ff !important; }

//         .pill-btn { transition: all 0.15s; }
//         .pill-btn.active { box-shadow: 0 2px 12px rgba(0,0,0,0.15); }

//         .stat-card { transition: transform 0.2s, box-shadow 0.2s; }
//         .stat-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.10); }
//       `}</style>

//       <div className="day-report p-6 min-h-screen" style={{ background: "#f0f2f8" }}>

//         {/* ── HEADER ── */}
//         <div className="fade-up mb-6" style={{ animationDelay: "0ms" }}>
//           <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center justify-between flex-wrap gap-4"
//             style={{ borderLeft: "5px solid #4f46e5" }}>
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-xl flex items-center justify-center"
//                 style={{ background: "#eef2ff" }}>
//                 <TrendingUp size={20} color="#4f46e5" />
//               </div>
//               <div>
//                 <h1 className="text-xl font-bold text-gray-800 leading-none">Day Report</h1>
//                 <p className="text-gray-400 text-xs mt-0.5 font-medium">
//                   Daily financial analytics & collections
//                 </p>
//               </div>
//             </div>
//             <div className="mono text-xs font-semibold px-3 py-1.5 rounded-lg"
//               style={{ background: "#eef2ff", color: "#4f46e5" }}>
//               {fmtDate(date)}
//             </div>
//           </div>
//         </div>

//         {/* ── STAT CARDS ── */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 fade-up" style={{ animationDelay: "60ms" }}>
//           {[
//             { label: "Sales Invoice",    value: totalSales,       color: "#4f46e5", bg: "#eef2ff" },
//             { label: "Collections",      value: totalCollections, color: "#059669", bg: "#ecfdf5" },
//             { label: "Total Returns",    value: totalReturns,     color: "#e11d48", bg: "#fff1f2" },
//             { label: "Net Cash Flow",    value: netFlow,          color: netFlow >= 0 ? "#059669" : "#e11d48", bg: netFlow >= 0 ? "#ecfdf5" : "#fff1f2" },
//           ].map(({ label, value, color, bg }) => (
//             <div key={label} className="stat-card bg-white rounded-2xl p-4 shadow-sm"
//               style={{ borderTop: `3px solid ${color}` }}>
//               <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{label}</p>
//               <p className="mono text-lg font-bold leading-none" style={{ color }}>
//                 {fmt(value)}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* ── FILTERS ── */}
//         <div className="fade-up mb-5 flex flex-wrap gap-3 items-end" style={{ animationDelay: "100ms" }}>

//           {/* Date */}
//           <div className="relative">
//             <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//             <input
//               type="date"
//               value={date}
//               onChange={e => setDate(e.target.value)}
//               className="h-[44px] pl-9 pr-4 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 shadow-sm"
//             />
//           </div>

//           {/* Search */}
//           <div className="flex shadow-sm rounded-xl overflow-hidden border border-gray-200">
//             <input
//               type="text"
//               placeholder="Search metric…"
//               value={search}
//               onChange={e => setSearch(e.target.value)}
//               className="h-[44px] w-[240px] px-4 bg-white text-sm text-gray-700 focus:outline-none"
//             />
//             <button className="h-[44px] px-4 flex items-center justify-center"
//               style={{ background: "#4f46e5" }}>
//               <Search size={16} color="white" />
//             </button>
//           </div>

//           {/* Refresh */}
//           <button
//             onClick={() => fetchDayReport(true)}
//             className="h-[44px] px-4 rounded-xl border border-gray-200 bg-white shadow-sm flex items-center gap-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
//           >
//             <RefreshCw size={15} className={refreshing ? "spin" : ""} />
//             Refresh
//           </button>

//           {/* Export */}
//           <button
//             onClick={() => exportCSV(allRows, date)}
//             className="h-[44px] px-5 rounded-xl text-white font-semibold flex items-center gap-2 text-sm shadow-sm transition hover:opacity-90"
//             style={{ background: "linear-gradient(135deg, #059669, #10b981)" }}
//           >
//             <Download size={16} />
//             Export CSV
//           </button>
//         </div>

//         {/* ── SECTION PILLS ── */}
//         <div className="fade-up flex flex-wrap gap-2 mb-5" style={{ animationDelay: "120ms" }}>
//           <button
//             onClick={() => setActiveSection(null)}
//             className={`pill-btn text-xs font-semibold px-4 py-1.5 rounded-full border transition ${
//               !activeSection
//                 ? "active text-white border-transparent"
//                 : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
//             }`}
//             style={!activeSection ? { background: "#4f46e5", borderColor: "#4f46e5" } : {}}
//           >
//             All
//           </button>
//           {SECTIONS.map(s => (
//             <button
//               key={s.title}
//               onClick={() => setActiveSection(activeSection === s.title ? null : s.title)}
//               className={`pill-btn text-xs font-semibold px-4 py-1.5 rounded-full border transition ${
//                 activeSection === s.title
//                   ? "active border-transparent text-white"
//                   : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
//               }`}
//               style={activeSection === s.title
//                 ? { background: s.color, borderColor: s.color }
//                 : {}}
//             >
//               {s.title}
//             </button>
//           ))}
//         </div>

//         {/* ── REPORT TABLE ── */}
//         <div className="fade-up max-w-[700px]" style={{ animationDelay: "150ms" }}>

//           {/* Table Header */}
//           <div className="rounded-t-2xl overflow-hidden">
//             <div className="text-white text-center text-base font-bold py-3.5"
//               style={{ background: "linear-gradient(135deg, #4f46e5, #6366f1)" }}>
//               Day Report &nbsp;[ {fmtDate(date)} ]
//             </div>
//           </div>

//           {/* Table Body */}
//           <div className="bg-white rounded-b-2xl overflow-hidden shadow-md border border-gray-100">
//             {loading ? (
//               <div className="py-16 text-center text-gray-400 text-sm font-medium">
//                 <div className="w-6 h-6 border-2 border-indigo-400 border-t-transparent rounded-full spin mx-auto mb-3" />
//                 Loading report…
//               </div>
//             ) : filteredSections.length === 0 ? (
//               <div className="py-16 text-center text-gray-400 text-sm font-medium">
//                 No results for "{search}"
//               </div>
//             ) : (
//               filteredSections.map((section, si) => (
//                 <div key={section.title}>
//                   {/* Section Label */}
//                   <div className="px-4 py-2 flex items-center gap-2 border-b border-gray-100"
//                     style={{ background: section.bg }}>
//                     <span className="w-2 h-2 rounded-full flex-shrink-0"
//                       style={{ background: section.color }} />
//                     <span className="text-[11px] font-bold uppercase tracking-widest"
//                       style={{ color: section.color }}>
//                       {section.title}
//                     </span>
//                   </div>

//                   {/* Rows */}
//                   {section.keys.map(([label, key], ri) => {
//                     const val = report[key as keyof DayReportData]
//                     const isEven = ri % 2 === 0
//                     return (
//                       <div
//                         key={label}
//                         className="row-item grid grid-cols-2 border-b border-gray-50"
//                         style={{ background: isEven ? "#fafbff" : "#ffffff" }}
//                       >
//                         <div className="px-4 py-2.5 text-gray-700 font-medium text-sm">
//                           {label}
//                         </div>
//                         <div className="px-4 py-2.5 text-right mono font-semibold text-sm"
//                           style={{ color: section.color }}>
//                           {fmt(val)}
//                         </div>
//                       </div>
//                     )
//                   })}
//                 </div>
//               ))
//             )}

//             {/* Grand Total */}
//             {!loading && filteredSections.length > 0 && (
//               <div className="grid grid-cols-2 px-4 py-3"
//                 style={{ background: "#4f46e5"}}>
//                 <div className="text-white font-bold text-sm">Grand Total</div>
//                 <div className="text-right mono font-bold text-sm text-amber-300">
//                   {fmt(
//                     filteredSections
//                       .flatMap(s => s.keys)
//                       .reduce((sum, [, key]) => sum + (report[key as keyof DayReportData] || 0), 0)
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//       </div>
//     </>
//   )
// }









// v3
import { useEffect, useState, useMemo } from "react"
import { api } from "../../lib/api"
import { Search, Download, Calendar, RefreshCw, TrendingUp } from "lucide-react"

/* ─── TYPES ─────────────────────────────────────────────────── */
interface DayReportData {
  sales_invoice: number
  total_count: number
  sales_returns: number
  sales_credit: number
  total_collections: number
  cumulative_collection: number
  past_collection: number
  cash: number
  bank_transfer: number
  cheque_settlement: number
  cheque_received: number
  cheque_deposited: number
  cheque_cleared: number
  cheque_bounced: number
  return_good: number
  return_expiry: number
  return_damage: number
  return_qc: number
  pcp: number
  purchase_invoice: number
  purchase_return: number
  purchase_payment: number
  expense: number
  credit_note: number
  debit_note: number
}

/* ─── SECTION CONFIG ─────────────────────────────────────────── */
const SECTIONS = [
  {
    title: "Sales",
    color: "#4f46e5",
    bg: "#eef2ff",
    keys: [
      ["Sales Invoice",          "sales_invoice"],
      ["Total Count",            "total_count"],
      ["Sales Returns",          "sales_returns"],
      ["Sales Credit",           "sales_credit"],
    ],
  },
  {
    title: "Collections",
    color: "#059669",
    bg: "#ecfdf5",
    keys: [
      ["Total Collections",      "total_collections"],
      ["Cumulative Collection",  "cumulative_collection"],
      ["Past Collection",        "past_collection"],
      ["Cash",                   "cash"],
      ["Bank Transfer",          "bank_transfer"],
    ],
  },
  {
    title: "Cheque",
    color: "#d97706",
    bg: "#fffbeb",
    keys: [
      ["Cheque Settlement",      "cheque_settlement"],
      ["Cheque Received",        "cheque_received"],
      ["Cheque Deposited",       "cheque_deposited"],
      ["Cheque Cleared",         "cheque_cleared"],
      ["Cheque Bounced",         "cheque_bounced"],
    ],
  },
  {
    title: "Returns",
    color: "#e11d48",
    bg: "#fff1f2",
    keys: [
      ["Return Good",            "return_good"],
      ["Return Expiry",          "return_expiry"],
      ["Return Damage",          "return_damage"],
      ["Return QC",              "return_qc"],
    ],
  },
  {
    title: "Purchase & Others",
    color: "#7c3aed",
    bg: "#f5f3ff",
    keys: [
      ["PCP",                    "pcp"],
      ["Purchase Invoice",       "purchase_invoice"],
      ["Purchase Return",        "purchase_return"],
      ["Purchase Payment",       "purchase_payment"],
      ["Expense",                "expense"],
      ["Credit Note",            "credit_note"],
      ["Debit Note",             "debit_note"],
    ],
  },
]

/* Keys that represent a plain count rather than a currency amount.
   These should NOT be rendered with the ₹ / 2-decimal money format. */
const NON_CURRENCY_KEYS = new Set<string>(["total_count"])

/* ─── FORMAT ─────────────────────────────────────────────────── */
const fmt = (v: number) =>
  `₹${Number(v || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`

const fmtCount = (v: number) => Number(v || 0).toLocaleString("en-IN")

/* Picks the right formatter based on the metric key */
const fmtValue = (key: string, v: number) =>
  NON_CURRENCY_KEYS.has(key) ? fmtCount(v) : fmt(v)

const fmtDate = (iso: string) => {
  const [y, m, d] = iso.split("-")
  return `${d}/${m}/${y}`
}

const todayISO = () => new Date().toISOString().split("T")[0]

/* ─── EXPORT CSV ─────────────────────────────────────────────── */
const exportCSV = (rows: [string, number][], dateLabel: string) => {
  const lines = [
    "Metric,Amount",
    ...rows.map(([label, val]) => `"${label}",${val}`),
  ]
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" })
  const a = document.createElement("a")
  a.href = URL.createObjectURL(blob)
  a.download = `Day_Report_${dateLabel}.csv`
  a.click()
}

/* ══════════════════════ MAIN COMPONENT ══════════════════════ */
export default function DayReport() {
  const [loading, setLoading]   = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [date, setDate]         = useState(todayISO())
  const [search, setSearch]     = useState("")
  const [activeSection, setActiveSection] = useState<string | null>(null)

  const [report, setReport] = useState<DayReportData>({
    sales_invoice: 0, total_count: 0, sales_returns: 0, sales_credit: 0,
    total_collections: 0, cumulative_collection: 0, past_collection: 0,
    cash: 0, bank_transfer: 0, cheque_settlement: 0, cheque_received: 0,
    cheque_deposited: 0, cheque_cleared: 0, cheque_bounced: 0,
    return_good: 0, return_expiry: 0, return_damage: 0, return_qc: 0,
    pcp: 0, purchase_invoice: 0, purchase_return: 0, purchase_payment: 0,
    expense: 0, credit_note: 0, debit_note: 0,
  })

  /* FETCH */
  const fetchDayReport = async (showRefresh = false) => {
    try {
      showRefresh ? setRefreshing(true) : setLoading(true)
      const response = await api.get(
        "/reports/day-report",
        {
          params: { date },
        }
      )
      setReport(response.data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => { fetchDayReport() }, [date])

  /* ALL ROWS flat */
  const allRows: [string, number][] = SECTIONS.flatMap(s =>
    s.keys.map(([label, key]) => [label, report[key as keyof DayReportData]] as [string, number])
  )

  /* SEARCH FILTER */
  const searchLower = search.toLowerCase()
  const filteredSections = useMemo(() => {
    if (!searchLower && !activeSection) return SECTIONS
    return SECTIONS
      .filter(s => !activeSection || s.title === activeSection)
      .map(s => ({
        ...s,
        keys: s.keys.filter(([label]) =>
          label.toLowerCase().includes(searchLower)
        ),
      }))
      .filter(s => s.keys.length > 0)
  }, [searchLower, activeSection])

  /* SUMMARY STATS */
  const totalSales       = report.sales_invoice
  const totalCollections = report.total_collections
  const totalReturns     = report.sales_returns + report.return_good + report.return_expiry + report.return_damage + report.return_qc
  const netFlow          = totalCollections - totalReturns

  return (
    <>
      {/* ── GOOGLE FONT ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');

        .day-report * { font-family: 'Sora', sans-serif; }
        .day-report .mono { font-family: 'JetBrains Mono', monospace; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .fade-up { animation: fadeUp 0.35s ease both; }
        .spin     { animation: spin 0.7s linear infinite; }

        .section-card { transition: box-shadow 0.2s, transform 0.2s; }
        .section-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.10); transform: translateY(-1px); }

        .row-item { transition: background 0.15s; }
        .row-item:hover { background: #f0f4ff !important; }

        .pill-btn { transition: all 0.15s; }
        .pill-btn.active { box-shadow: 0 2px 12px rgba(0,0,0,0.15); }

        .stat-card { transition: transform 0.2s, box-shadow 0.2s; }
        .stat-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.10); }
      `}</style>

      <div className="day-report p-6 min-h-screen" style={{ background: "#f0f2f8" }}>

        {/* ── HEADER ── */}
        <div className="fade-up mb-6" style={{ animationDelay: "0ms" }}>
          <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center justify-between flex-wrap gap-4"
            style={{ borderLeft: "5px solid #4f46e5" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "#eef2ff" }}>
                <TrendingUp size={20} color="#4f46e5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800 leading-none">Day Report</h1>
                <p className="text-gray-400 text-xs mt-0.5 font-medium">
                  Daily financial analytics & collections
                </p>
              </div>
            </div>
            <div className="mono text-xs font-semibold px-3 py-1.5 rounded-lg"
              style={{ background: "#eef2ff", color: "#4f46e5" }}>
              {fmtDate(date)}
            </div>
          </div>
        </div>

        {/* ── STAT CARDS ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 fade-up" style={{ animationDelay: "60ms" }}>
          {[
            { label: "Sales Invoice",    value: totalSales,       color: "#4f46e5", bg: "#eef2ff" },
            { label: "Collections",      value: totalCollections, color: "#059669", bg: "#ecfdf5" },
            { label: "Total Returns",    value: totalReturns,     color: "#e11d48", bg: "#fff1f2" },
            { label: "Net Cash Flow",    value: netFlow,          color: netFlow >= 0 ? "#059669" : "#e11d48", bg: netFlow >= 0 ? "#ecfdf5" : "#fff1f2" },
          ].map(({ label, value, color, bg }) => (
            <div key={label} className="stat-card bg-white rounded-2xl p-4 shadow-sm"
              style={{ borderTop: `3px solid ${color}` }}>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{label}</p>
              <p className="mono text-lg font-bold leading-none" style={{ color }}>
                {fmt(value)}
              </p>
            </div>
          ))}
        </div>

        {/* ── FILTERS ── */}
        <div className="fade-up mb-5 flex flex-wrap gap-3 items-end" style={{ animationDelay: "100ms" }}>

          {/* Date */}
          <div className="relative">
            <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="h-[44px] pl-9 pr-4 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 shadow-sm"
            />
          </div>

          {/* Search */}
          <div className="flex shadow-sm rounded-xl overflow-hidden border border-gray-200">
            <input
              type="text"
              placeholder="Search metric…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="h-[44px] w-[240px] px-4 bg-white text-sm text-gray-700 focus:outline-none"
            />
            <button className="h-[44px] px-4 flex items-center justify-center"
              style={{ background: "#4f46e5" }}>
              <Search size={16} color="white" />
            </button>
          </div>

          {/* Refresh */}
          <button
            onClick={() => fetchDayReport(true)}
            className="h-[44px] px-4 rounded-xl border border-gray-200 bg-white shadow-sm flex items-center gap-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
          >
            <RefreshCw size={15} className={refreshing ? "spin" : ""} />
            Refresh
          </button>

          {/* Export */}
          <button
            onClick={() => exportCSV(allRows, date)}
            className="h-[44px] px-5 rounded-xl text-white font-semibold flex items-center gap-2 text-sm shadow-sm transition hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #059669, #10b981)" }}
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>

        {/* ── SECTION PILLS ── */}
        <div className="fade-up flex flex-wrap gap-2 mb-5" style={{ animationDelay: "120ms" }}>
          <button
            onClick={() => setActiveSection(null)}
            className={`pill-btn text-xs font-semibold px-4 py-1.5 rounded-full border transition ${
              !activeSection
                ? "active text-white border-transparent"
                : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
            style={!activeSection ? { background: "#4f46e5", borderColor: "#4f46e5" } : {}}
          >
            All
          </button>
          {SECTIONS.map(s => (
            <button
              key={s.title}
              onClick={() => setActiveSection(activeSection === s.title ? null : s.title)}
              className={`pill-btn text-xs font-semibold px-4 py-1.5 rounded-full border transition ${
                activeSection === s.title
                  ? "active border-transparent text-white"
                  : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
              style={activeSection === s.title
                ? { background: s.color, borderColor: s.color }
                : {}}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* ── REPORT TABLE ── */}
        <div className="fade-up max-w-[700px]" style={{ animationDelay: "150ms" }}>

          {/* Table Header */}
          <div className="rounded-t-2xl overflow-hidden">
            <div className="text-white text-center text-base font-bold py-3.5"
              style={{ background: "linear-gradient(135deg, #4f46e5, #6366f1)" }}>
              Day Report &nbsp;[ {fmtDate(date)} ]
            </div>
          </div>

          {/* Table Body */}
          <div className="bg-white rounded-b-2xl overflow-hidden shadow-md border border-gray-100">
            {loading ? (
              <div className="py-16 text-center text-gray-400 text-sm font-medium">
                <div className="w-6 h-6 border-2 border-indigo-400 border-t-transparent rounded-full spin mx-auto mb-3" />
                Loading report…
              </div>
            ) : filteredSections.length === 0 ? (
              <div className="py-16 text-center text-gray-400 text-sm font-medium">
                No results for "{search}"
              </div>
            ) : (
              filteredSections.map((section, si) => (
                <div key={section.title}>
                  {/* Section Label */}
                  <div className="px-4 py-2 flex items-center gap-2 border-b border-gray-100"
                    style={{ background: section.bg }}>
                    <span className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: section.color }} />
                    <span className="text-[11px] font-bold uppercase tracking-widest"
                      style={{ color: section.color }}>
                      {section.title}
                    </span>
                  </div>

                  {/* Rows */}
                  {section.keys.map(([label, key], ri) => {
                    const val = report[key as keyof DayReportData]
                    const isEven = ri % 2 === 0
                    return (
                      <div
                        key={label}
                        className="row-item grid grid-cols-2 border-b border-gray-50"
                        style={{ background: isEven ? "#fafbff" : "#ffffff" }}
                      >
                        <div className="px-4 py-2.5 text-gray-700 font-medium text-sm">
                          {label}
                        </div>
                        <div className="px-4 py-2.5 text-right mono font-semibold text-sm"
                          style={{ color: section.color }}>
                          {fmtValue(key, val)}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))
            )}

            {/* Grand Total */}
            {!loading && filteredSections.length > 0 && (
              <div className="grid grid-cols-2 px-4 py-3"
                style={{ background: "#4f46e5"}}>
                <div className="text-white font-bold text-sm">Grand Total</div>
                <div className="text-right mono font-bold text-sm text-amber-300">
                  {fmt(
                    filteredSections
                      .flatMap(s => s.keys)
                      .reduce((sum, [, key]) => sum + (report[key as keyof DayReportData] || 0), 0)
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </>
  )
}