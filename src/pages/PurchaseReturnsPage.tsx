// // v1

// "use client"

// import { useEffect, useState, useMemo } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import {
//   Plus,
//   RotateCcw,
//   Search,
//   ChevronRight,
//   Building2,
//   FileText,
//   CalendarDays,
//   IndianRupee,
//   Clock,
//   CheckCircle2,
//   XCircle,
//   AlertCircle,
//   BoxSelect,
//   ArrowUpDown,
//   ExternalLink,
// } from "lucide-react"

// /* =====================================================
//    TYPES
// ===================================================== */

// interface PurchaseReturn {
//   id: number
//   pr_no?: string
//   vendor_name?: string
//   vendor_id?: number
//   purchase_invoice_id?: number
//   return_date?: string
//   total_amount?: number
//   status?: string
// }

// /* =====================================================
//    STATUS CONFIG
// ===================================================== */

// const STATUS_CONFIG: Record<
//   string,
//   { dot: string; badge: string; text: string; icon: React.ElementType }
// > = {
//   CREATED: {
//     dot: "#f59e0b",
//     badge: "bg-amber-50 border border-amber-200",
//     text: "text-amber-700",
//     icon: Clock,
//   },
//   APPROVED: {
//     dot: "#10b981",
//     badge: "bg-emerald-50 border border-emerald-200",
//     text: "text-emerald-700",
//     icon: CheckCircle2,
//   },
//   CANCELLED: {
//     dot: "#ef4444",
//     badge: "bg-red-50 border border-red-200",
//     text: "text-red-700",
//     icon: XCircle,
//   },
// }

// const getStatus = (s?: string) =>
//   STATUS_CONFIG[s || ""] || {
//     dot: "#94a3b8",
//     badge: "bg-slate-50 border border-slate-200",
//     text: "text-slate-600",
//     icon: AlertCircle,
//   }

// /* =====================================================
//    HELPERS
// ===================================================== */

// const fmt = (n: number) =>
//   "₹" +
//   Number(n || 0).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })

// const fmtDate = (d?: string) =>
//   d
//     ? new Date(d).toLocaleDateString("en-IN", {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//       })
//     : "—"

// /* =====================================================
//    PAGE
// ===================================================== */

// export default function PurchaseReturnsPage() {
//   const navigate = useNavigate()

//   const [returns, setReturns] = useState<PurchaseReturn[]>([])
//   const [loading, setLoading] = useState(false)
//   const [search, setSearch] = useState("")
//   const [statusFilter, setStatusFilter] = useState("ALL")
//   const [sortDesc, setSortDesc] = useState(true)

//   /* ── FETCH ── */
//   useEffect(() => {
//     const fetchPurchaseReturns = async () => {
//       try {
//         setLoading(true)
//         const res = await api.get("/purchase-returns")
//         setReturns(Array.isArray(res.data?.data) ? res.data.data : [])
//       } catch (error) {
//         console.error("Failed to load purchase returns", error)
//         alert("Failed to load purchase returns")
//       } finally {
//         setLoading(false)
//       }
//     }
//     fetchPurchaseReturns()
//   }, [])

//   /* ── FILTER + SORT ── */
//   const filtered = useMemo(() => {
//     let data = [...returns]

//     if (search.trim()) {
//       const q = search.toLowerCase()
//       data = data.filter(
//         (pr) =>
//           `pr-${pr.id}`.includes(q) ||
//           (pr.pr_no || "").toLowerCase().includes(q) ||
//           (pr.vendor_name || "").toLowerCase().includes(q) ||
//           String(pr.purchase_invoice_id || "").includes(q)
//       )
//     }

//     if (statusFilter !== "ALL") {
//       data = data.filter((pr) => pr.status === statusFilter)
//     }

//     data.sort((a, b) => {
//       const da = new Date(a.return_date || 0).getTime()
//       const db = new Date(b.return_date || 0).getTime()
//       return sortDesc ? db - da : da - db
//     })

//     return data
//   }, [returns, search, statusFilter, sortDesc])

//   /* ── KPI ── */
//   const totalAmount = returns.reduce((s, r) => s + Number(r.total_amount || 0), 0)
//   const createdCount = returns.filter((r) => r.status === "CREATED").length
//   const approvedCount = returns.filter((r) => r.status === "APPROVED").length

//   /* ── UNIQUE STATUSES ── */
//   const statuses = ["ALL", ...Array.from(new Set(returns.map((r) => r.status || "")))]

//   /* =====================================================
//      RENDER
//   ===================================================== */

//   return (
//     <div
//       className="min-h-screen bg-[#f8f9fc] pb-16"
//       style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
//     >
//       {/* Top accent strip */}
//       <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400" />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">

//         {/* ── BREADCRUMB ── */}
//         <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
//           <span className="hover:text-indigo-600 cursor-pointer transition-colors">
//             Dashboard
//           </span>
//           <ChevronRight size={13} />
//           <span className="text-slate-600">Purchase Returns</span>
//         </div>

//         {/* ── HERO HEADER ── */}
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//           <div className="flex items-center gap-4">
//             <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-200 flex-shrink-0">
//               <RotateCcw size={26} className="text-white" />
//             </div>
//             <div>
//               <h1
//                 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
//                 style={{ fontFamily: "'Sora', sans-serif" }}
//               >
//                 Purchase Returns
//               </h1>
//               <p className="text-slate-400 text-sm mt-0.5">
//                 {returns.length} total return{returns.length !== 1 ? "s" : ""}
//               </p>
//             </div>
//           </div>

//           <button
//             onClick={() => navigate("/purchase-returns/new")}
//             className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.97] text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md shadow-indigo-200 transition-all self-start sm:self-auto"
//           >
//             <Plus size={16} />
//             Create PR
//           </button>
//         </div>

//         {/* ── KPI CARDS ── */}
//         <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//           {[
//             {
//               label: "Total Returns",
//               value: returns.length,
//               icon: RotateCcw,
//               bg: "bg-indigo-50",
//               color: "text-indigo-500",
//               val: "text-slate-800",
//             },
//             {
//               label: "Total Amount",
//               value: fmt(totalAmount),
//               icon: IndianRupee,
//               bg: "bg-violet-50",
//               color: "text-violet-500",
//               val: "text-slate-800",
//             },
//             {
//               label: "Pending",
//               value: createdCount,
//               icon: Clock,
//               bg: "bg-amber-50",
//               color: "text-amber-500",
//               val: "text-amber-600",
//             },
//             {
//               label: "Approved",
//               value: approvedCount,
//               icon: CheckCircle2,
//               bg: "bg-emerald-50",
//               color: "text-emerald-500",
//               val: "text-emerald-600",
//             },
//           ].map((card) => {
//             const Icon = card.icon
//             return (
//               <div
//                 key={card.label}
//                 className="bg-white rounded-2xl border border-slate-100 shadow-sm px-4 py-4 flex items-center gap-3"
//               >
//                 <div
//                   className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center flex-shrink-0`}
//                 >
//                   <Icon size={18} className={card.color} />
//                 </div>
//                 <div className="min-w-0">
//                   <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold truncate">
//                     {card.label}
//                   </p>
//                   <p className={`text-xl font-bold ${card.val} truncate`}>
//                     {card.value}
//                   </p>
//                 </div>
//               </div>
//             )
//           })}
//         </div>

//         {/* ── FILTERS BAR ── */}
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-4 py-3 flex flex-wrap gap-3 items-center">

//           {/* Search */}
//           <div className="relative flex-1 min-w-[200px]">
//             <Search
//               size={14}
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
//             />
//             <input
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search by PR no, vendor, invoice..."
//               className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 transition"
//             />
//           </div>

//           {/* Status filter pills */}
//           <div className="flex items-center gap-1.5 flex-wrap">
//             {statuses.map((s) => {
//               const cfg = s === "ALL" ? null : getStatus(s)
//               const active = statusFilter === s
//               return (
//                 <button
//                   key={s}
//                   onClick={() => setStatusFilter(s)}
//                   className={`text-[11px] font-bold px-3 py-1.5 rounded-xl border transition-all ${
//                     active
//                       ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
//                       : "bg-slate-50 border-slate-200 text-slate-500 hover:border-indigo-300 hover:text-indigo-600"
//                   }`}
//                 >
//                   {s === "ALL" ? "All" : s}
//                   {cfg && !active && (
//                     <span
//                       className="inline-block w-1.5 h-1.5 rounded-full ml-1.5 mb-px"
//                       style={{ background: cfg.dot }}
//                     />
//                   )}
//                 </button>
//               )
//             })}
//           </div>

//           {/* Sort toggle */}
//           <button
//             onClick={() => setSortDesc((p) => !p)}
//             className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-indigo-600 border border-slate-200 hover:border-indigo-300 px-3 py-1.5 rounded-xl bg-slate-50 transition-all ml-auto"
//           >
//             <ArrowUpDown size={12} />
//             {sortDesc ? "Newest first" : "Oldest first"}
//           </button>
//         </div>

//         {/* ── TABLE ── */}
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

//           {/* Table header row count */}
//           <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <div className="w-1 h-5 rounded-full bg-indigo-500" />
//               <h2 className="text-[13px] font-bold text-slate-700 uppercase tracking-widest">
//                 All Returns
//               </h2>
//             </div>
//             <span className="bg-slate-100 text-slate-500 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
//               {filtered.length} result{filtered.length !== 1 ? "s" : ""}
//             </span>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[720px]">

//               <thead>
//                 <tr className="bg-slate-50 border-b border-slate-100">
//                   {["PR No", "Vendor", "Purchase Invoice", "Date", "Amount", "Status", ""].map(
//                     (h) => (
//                       <th
//                         key={h}
//                         className="px-6 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400"
//                       >
//                         {h}
//                       </th>
//                     )
//                   )}
//                 </tr>
//               </thead>

//               <tbody>
//                 {/* LOADING */}
//                 {loading && (
//                   <tr>
//                     <td colSpan={7} className="text-center py-16">
//                       <div className="flex flex-col items-center gap-3">
//                         <div className="w-8 h-8 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
//                         <p className="text-sm text-slate-400 font-medium">
//                           Loading purchase returns…
//                         </p>
//                       </div>
//                     </td>
//                   </tr>
//                 )}

//                 {/* EMPTY */}
//                 {!loading && filtered.length === 0 && (
//                   <tr>
//                     <td colSpan={7} className="text-center py-16">
//                       <div className="flex flex-col items-center gap-3">
//                         <BoxSelect className="text-slate-200" size={40} />
//                         <p className="text-slate-400 text-sm font-medium">
//                           No purchase returns found
//                         </p>
//                       </div>
//                     </td>
//                   </tr>
//                 )}

//                 {/* DATA */}
//                 {!loading &&
//                   filtered.map((pr, ri) => {
//                     const status = getStatus(pr.status)
//                     const StatusIcon = status.icon
//                     const returnNo = pr.pr_no || `PR-${pr.id}`

//                     return (
//                       <tr
//                         key={pr.id}
//                         className={`border-b border-slate-50 hover:bg-indigo-50/30 transition-colors group cursor-pointer ${
//                           ri % 2 === 0 ? "bg-white" : "bg-slate-50/30"
//                         }`}
//                         onClick={() => navigate(`/purchase-returns/${pr.id}`)}
//                       >

//                         {/* PR NO */}
//                         <td className="px-6 py-4">
//                           <div className="flex items-center gap-2">
//                             <div className="w-7 h-7 rounded-lg bg-indigo-50 group-hover:bg-indigo-100 flex items-center justify-center flex-shrink-0 transition-colors">
//                               <RotateCcw size={12} className="text-indigo-500" />
//                             </div>
//                             <span className="font-bold text-indigo-600 text-sm group-hover:text-indigo-700">
//                               {returnNo}
//                             </span>
//                           </div>
//                         </td>

//                         {/* VENDOR */}
//                         <td className="px-6 py-4">
//                           <div className="flex items-center gap-2">
//                             <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
//                               <Building2 size={12} className="text-slate-400" />
//                             </div>
//                             <div>
//                               <p className="text-sm font-semibold text-slate-800 leading-tight">
//                                 {pr.vendor_name || `Vendor ${pr.vendor_id || "—"}`}
//                               </p>
//                               {pr.vendor_id && (
//                                 <p className="text-[11px] text-slate-400 font-mono">
//                                   ID: {pr.vendor_id}
//                                 </p>
//                               )}
//                             </div>
//                           </div>
//                         </td>

//                         {/* PURCHASE INVOICE */}
//                         <td className="px-6 py-4">
//                           {pr.purchase_invoice_id ? (
//                             <button
//                               onClick={(e) => {
//                                 e.stopPropagation()
//                                 navigate(`/purchase-invoices/${pr.purchase_invoice_id}`)
//                               }}
//                               className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-100 text-sky-700 text-xs font-bold hover:bg-sky-100 hover:border-sky-200 transition-colors group/pi"
//                             >
//                               <FileText size={11} />
//                               PI-{pr.purchase_invoice_id}
//                               <ExternalLink
//                                 size={10}
//                                 className="opacity-0 group-hover/pi:opacity-100 transition-opacity"
//                               />
//                             </button>
//                           ) : (
//                             <span className="text-slate-300 text-sm">—</span>
//                           )}
//                         </td>

//                         {/* DATE */}
//                         <td className="px-6 py-4">
//                           <div className="flex items-center gap-1.5 text-sm text-slate-600">
//                             <CalendarDays size={13} className="text-slate-300 flex-shrink-0" />
//                             {fmtDate(pr.return_date)}
//                           </div>
//                         </td>

//                         {/* AMOUNT */}
//                         <td className="px-6 py-4">
//                           <span className="font-bold text-slate-800 text-sm tabular-nums">
//                             {fmt(Number(pr.total_amount || 0))}
//                           </span>
//                         </td>

//                         {/* STATUS */}
//                         <td className="px-6 py-4">
//                           <span
//                             className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${status.badge} ${status.text}`}
//                           >
//                             <span
//                               className="w-1.5 h-1.5 rounded-full flex-shrink-0"
//                               style={{ background: status.dot }}
//                             />
//                             {pr.status || "—"}
//                           </span>
//                         </td>

//                         {/* ARROW */}
//                         <td className="px-4 py-4">
//                           <ChevronRight
//                             size={16}
//                             className="text-slate-300 group-hover:text-indigo-400 transition-colors"
//                           />
//                         </td>

//                       </tr>
//                     )
//                   })}
//               </tbody>
//             </table>
//           </div>

//           {/* Footer count */}
//           {!loading && filtered.length > 0 && (
//             <div className="px-6 py-3 border-t border-slate-100 bg-slate-50/50">
//               <p className="text-xs text-slate-400">
//                 Showing{" "}
//                 <span className="font-bold text-slate-600">{filtered.length}</span> of{" "}
//                 <span className="font-bold text-slate-600">{returns.length}</span> purchase returns
//               </p>
//             </div>
//           )}
//         </div>

//       </div>
//     </div>
//   )
// }














// v2


"use client"

import { useEffect, useState, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"
import {
  Plus,
  RotateCcw,
  Search,
  ChevronRight,
  Building2,
  FileText,
  CalendarDays,
  IndianRupee,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  BoxSelect,
  ArrowUpDown,
  ExternalLink,
} from "lucide-react"

/* =====================================================
   TYPES
===================================================== */

interface PurchaseReturn {
  id: number
  return_no: string
  vendor_id?: number
  vendor_name?: string
  purchase_order_id?: number
  purchase_invoice_id?: number | null
  return_date?: string
  total_amount?: number
  status?: string
}

/* =====================================================
   STATUS CONFIG
===================================================== */

const STATUS_CONFIG: Record<
  string,
  { dot: string; badge: string; text: string; icon: React.ElementType }
> = {
  CREATED: {
    dot: "#f59e0b",
    badge: "bg-amber-50 border border-amber-200",
    text: "text-amber-700",
    icon: Clock,
  },
  APPROVED: {
    dot: "#10b981",
    badge: "bg-emerald-50 border border-emerald-200",
    text: "text-emerald-700",
    icon: CheckCircle2,
  },
  COMPLETED: {
    dot: "#10b981",
    badge: "bg-emerald-50 border border-emerald-200",
    text: "text-emerald-700",
    icon: CheckCircle2,
  },
  CANCELLED: {
    dot: "#ef4444",
    badge: "bg-red-50 border border-red-200",
    text: "text-red-700",
    icon: XCircle,
  },
}

const getStatus = (s?: string) =>
  STATUS_CONFIG[s || ""] || {
    dot: "#94a3b8",
    badge: "bg-slate-50 border border-slate-200",
    text: "text-slate-600",
    icon: AlertCircle,
  }

/* =====================================================
   HELPERS
===================================================== */

const fmt = (n: number) =>
  "₹" +
  Number(n || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

const fmtDate = (d?: string) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—"

/* =====================================================
   PAGE
===================================================== */

export default function PurchaseReturnsPage() {
  const navigate = useNavigate()

  const [returns, setReturns] = useState<PurchaseReturn[]>([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("ALL")
  const [sortDesc, setSortDesc] = useState(true)

  /* ── FETCH ── */
  useEffect(() => {
    const fetchPurchaseReturns = async () => {
      try {
        setLoading(true)
        const res = await api.get("/purchase-returns")
        // Backend returns a plain array (response_model=list[PurchaseReturnResponse]),
        // not { data: [...] }
        setReturns(Array.isArray(res.data) ? res.data : [])
      } catch (error) {
        console.error("Failed to load purchase returns", error)
        alert("Failed to load purchase returns")
      } finally {
        setLoading(false)
      }
    }
    fetchPurchaseReturns()
  }, [])

  /* ── FILTER + SORT ── */
  const filtered = useMemo(() => {
    let data = [...returns]

    if (search.trim()) {
      const q = search.toLowerCase()
      data = data.filter(
        (pr) =>
          `pr-${pr.id}`.includes(q) ||
          (pr.return_no || "").toLowerCase().includes(q) ||
          (pr.vendor_name || "").toLowerCase().includes(q) ||
          String(pr.purchase_invoice_id || "").includes(q)
      )
    }

    if (statusFilter !== "ALL") {
      data = data.filter((pr) => pr.status === statusFilter)
    }

    data.sort((a, b) => {
      const da = new Date(a.return_date || 0).getTime()
      const db = new Date(b.return_date || 0).getTime()
      return sortDesc ? db - da : da - db
    })

    return data
  }, [returns, search, statusFilter, sortDesc])

  /* ── KPI ── */
  const totalAmount = returns.reduce((s, r) => s + Number(r.total_amount || 0), 0)
  const completedCount = returns.filter((r) => r.status === "COMPLETED").length
  const cancelledCount = returns.filter((r) => r.status === "CANCELLED").length

  /* ── UNIQUE STATUSES ── */
  const statuses = ["ALL", ...Array.from(new Set(returns.map((r) => r.status || "")))]

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div
      className="min-h-screen bg-[#f8f9fc] pb-16"
      style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
    >
      {/* Top accent strip */}
      <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">

        {/* ── BREADCRUMB ── */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
          <span className="hover:text-indigo-600 cursor-pointer transition-colors">
            Dashboard
          </span>
          <ChevronRight size={13} />
          <span className="text-slate-600">Purchase Returns</span>
        </div>

        {/* ── HERO HEADER ── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-200 flex-shrink-0">
              <RotateCcw size={26} className="text-white" />
            </div>
            <div>
              <h1
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                Purchase Returns
              </h1>
              <p className="text-slate-400 text-sm mt-0.5">
                {returns.length} total return{returns.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/purchase-returns/new")}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.97] text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md shadow-indigo-200 transition-all self-start sm:self-auto"
          >
            <Plus size={16} />
            Create PR
          </button>
        </div>

        {/* ── KPI CARDS ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              label: "Total Returns",
              value: returns.length,
              icon: RotateCcw,
              bg: "bg-indigo-50",
              color: "text-indigo-500",
              val: "text-slate-800",
            },
            {
              label: "Total Amount",
              value: fmt(totalAmount),
              icon: IndianRupee,
              bg: "bg-violet-50",
              color: "text-violet-500",
              val: "text-slate-800",
            },
            {
              label: "Completed",
              value: completedCount,
              icon: CheckCircle2,
              bg: "bg-emerald-50",
              color: "text-emerald-500",
              val: "text-emerald-600",
            },
            {
              label: "Cancelled",
              value: cancelledCount,
              icon: XCircle,
              bg: "bg-red-50",
              color: "text-red-500",
              val: "text-red-600",
            },
          ].map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.label}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm px-4 py-4 flex items-center gap-3"
              >
                <div
                  className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center flex-shrink-0`}
                >
                  <Icon size={18} className={card.color} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold truncate">
                    {card.label}
                  </p>
                  <p className={`text-xl font-bold ${card.val} truncate`}>
                    {card.value}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── FILTERS BAR ── */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-4 py-3 flex flex-wrap gap-3 items-center">

          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by PR no, vendor, invoice..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 transition"
            />
          </div>

          {/* Status filter pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {statuses.map((s) => {
              const cfg = s === "ALL" ? null : getStatus(s)
              const active = statusFilter === s
              return (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`text-[11px] font-bold px-3 py-1.5 rounded-xl border transition-all ${
                    active
                      ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-500 hover:border-indigo-300 hover:text-indigo-600"
                  }`}
                >
                  {s === "ALL" ? "All" : s}
                  {cfg && !active && (
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full ml-1.5 mb-px"
                      style={{ background: cfg.dot }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Sort toggle */}
          <button
            onClick={() => setSortDesc((p) => !p)}
            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-indigo-600 border border-slate-200 hover:border-indigo-300 px-3 py-1.5 rounded-xl bg-slate-50 transition-all ml-auto"
          >
            <ArrowUpDown size={12} />
            {sortDesc ? "Newest first" : "Oldest first"}
          </button>
        </div>

        {/* ── TABLE ── */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

          {/* Table header row count */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1 h-5 rounded-full bg-indigo-500" />
              <h2 className="text-[13px] font-bold text-slate-700 uppercase tracking-widest">
                All Returns
              </h2>
            </div>
            <span className="bg-slate-100 text-slate-500 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px]">

              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {["PR No", "Vendor", "Purchase Invoice", "Date", "Amount", "Status", ""].map(
                    (h) => (
                      <th
                        key={h}
                        className="px-6 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400"
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {/* LOADING */}
                {loading && (
                  <tr>
                    <td colSpan={7} className="text-center py-16">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-8 h-8 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                        <p className="text-sm text-slate-400 font-medium">
                          Loading purchase returns…
                        </p>
                      </div>
                    </td>
                  </tr>
                )}

                {/* EMPTY */}
                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-16">
                      <div className="flex flex-col items-center gap-3">
                        <BoxSelect className="text-slate-200" size={40} />
                        <p className="text-slate-400 text-sm font-medium">
                          No purchase returns found
                        </p>
                      </div>
                    </td>
                  </tr>
                )}

                {/* DATA */}
                {!loading &&
                  filtered.map((pr, ri) => {
                    const status = getStatus(pr.status)
                    const StatusIcon = status.icon
                    const returnNo = pr.return_no || `PR-${pr.id}`

                    return (
                      <tr
                        key={pr.id}
                        className={`border-b border-slate-50 hover:bg-indigo-50/30 transition-colors group cursor-pointer ${
                          ri % 2 === 0 ? "bg-white" : "bg-slate-50/30"
                        }`}
                        onClick={() => navigate(`/purchase-returns/${pr.id}`)}
                      >

                        {/* PR NO */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-indigo-50 group-hover:bg-indigo-100 flex items-center justify-center flex-shrink-0 transition-colors">
                              <RotateCcw size={12} className="text-indigo-500" />
                            </div>
                            <span className="font-bold text-indigo-600 text-sm group-hover:text-indigo-700">
                              {returnNo}
                            </span>
                          </div>
                        </td>

                        {/* VENDOR */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                              <Building2 size={12} className="text-slate-400" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-800 leading-tight">
                                {pr.vendor_name || `Vendor ${pr.vendor_id || "—"}`}
                              </p>
                              {pr.vendor_id && (
                                <p className="text-[11px] text-slate-400 font-mono">
                                  ID: {pr.vendor_id}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* PURCHASE INVOICE */}
                        <td className="px-6 py-4">
                          {pr.purchase_invoice_id ? (
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                navigate(`/purchase-invoices/${pr.purchase_invoice_id}`)
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-100 text-sky-700 text-xs font-bold hover:bg-sky-100 hover:border-sky-200 transition-colors group/pi"
                            >
                              <FileText size={11} />
                              PI-{pr.purchase_invoice_id}
                              <ExternalLink
                                size={10}
                                className="opacity-0 group-hover/pi:opacity-100 transition-opacity"
                              />
                            </button>
                          ) : (
                            <span className="text-slate-300 text-sm">—</span>
                          )}
                        </td>

                        {/* DATE */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 text-sm text-slate-600">
                            <CalendarDays size={13} className="text-slate-300 flex-shrink-0" />
                            {fmtDate(pr.return_date)}
                          </div>
                        </td>

                        {/* AMOUNT */}
                        <td className="px-6 py-4">
                          <span className="font-bold text-slate-800 text-sm tabular-nums">
                            {fmt(Number(pr.total_amount || 0))}
                          </span>
                        </td>

                        {/* STATUS */}
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${status.badge} ${status.text}`}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                              style={{ background: status.dot }}
                            />
                            {pr.status || "—"}
                          </span>
                        </td>

                        {/* ARROW */}
                        <td className="px-4 py-4">
                          <ChevronRight
                            size={16}
                            className="text-slate-300 group-hover:text-indigo-400 transition-colors"
                          />
                        </td>

                      </tr>
                    )
                  })}
              </tbody>
            </table>
          </div>

          {/* Footer count */}
          {!loading && filtered.length > 0 && (
            <div className="px-6 py-3 border-t border-slate-100 bg-slate-50/50">
              <p className="text-xs text-slate-400">
                Showing{" "}
                <span className="font-bold text-slate-600">{filtered.length}</span> of{" "}
                <span className="font-bold text-slate-600">{returns.length}</span> purchase returns
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}