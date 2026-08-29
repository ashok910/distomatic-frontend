// // // // import { useEffect, useState } from "react"
// // // // import { useParams, useNavigate } from "react-router-dom"
// // // // import { api } from "../lib/api"

// // // // export default function PurchaseReturnDetailsPage() {
// // // //   const { id } = useParams()
// // // //   const navigate = useNavigate()

// // // //   const [pr, setPr] = useState<any>(null)
// // // //   const [loading, setLoading] = useState(true)
// // // //   const [error, setError] = useState("")

// // // //   useEffect(() => {
// // // //     if (!id) return

// // // //     api
// // // //       .get(`/purchase-returns/${id}`)
// // // //       .then(res => {
// // // //         setPr(res.data)
// // // //         setLoading(false)
// // // //       })
// // // //       .catch(() => {
// // // //         setError("Failed to load purchase return")
// // // //         setLoading(false)
// // // //       })
// // // //   }, [id])

// // // //   if (loading) return <p>Loading...</p>

// // // //   if (error) return <p className="text-red-600">{error}</p>

// // // //   if (!pr) return <p>No data found</p>

// // // //   return (
// // // //     <div>
// // // //       {/* Header */}
// // // //       <div className="flex justify-between mb-4">
// // // //         <h1 className="text-2xl font-bold">
// // // //           Purchase Return — {pr.pr_no}
// // // //         </h1>

// // // //         <button
// // // //           className="border px-4 py-2 rounded"
// // // //           onClick={() => navigate(-1)}
// // // //         >
// // // //           Back
// // // //         </button>
// // // //       </div>

// // // //       {/* Summary */}
// // // //       <div className="bg-white p-4 rounded shadow mb-6 space-y-2">
// // // //         <p><b>Status:</b> {pr.status}</p>
// // // //         <p><b>Vendor:</b> {pr.vendor_name || pr.vendor_id}</p>
// // // //         <p><b>Purchase Order ID:</b> {pr.purchase_order_id}</p>
// // // //         <p>
// // // //           <b>Date:</b>{" "}
// // // //           {new Date(pr.created_at).toLocaleString()}
// // // //         </p>
// // // //       </div>

// // // //       {/* Items */}
// // // //       <h2 className="text-lg font-semibold mb-2">Returned Items</h2>

// // // //       <table className="w-full border">
// // // //         <thead className="bg-gray-100">
// // // //           <tr>
// // // //             <th className="p-2 text-left">Product</th>
// // // //             <th className="p-2 text-left">Quantity</th>
// // // //             <th className="p-2 text-left">Reason</th>
// // // //           </tr>
// // // //         </thead>

// // // //         <tbody>
// // // //           {pr.items?.length === 0 && (
// // // //             <tr>
// // // //               <td colSpan={3} className="p-4 text-center">
// // // //                 No items
// // // //               </td>
// // // //             </tr>
// // // //           )}

// // // //           {pr.items?.map((item: any) => (
// // // //             <tr key={item.id} className="border-t">
// // // //               <td className="p-2">
// // // //                 {item.product_name || item.product_id}
// // // //               </td>
// // // //               <td className="p-2">{item.quantity}</td>
// // // //               <td className="p-2">{item.reason}</td>
// // // //             </tr>
// // // //           ))}
// // // //         </tbody>
// // // //       </table>
// // // //     </div>
// // // //   )
// // // // }
















// // // import { useEffect, useState } from "react"
// // // import { useParams, useNavigate } from "react-router-dom"
// // // import { api } from "../lib/api"

// // // export default function PurchaseReturnDetailsPage() {
// // //   const { id } = useParams()
// // //   const navigate = useNavigate()

// // //   const [pr, setPr] = useState<any>(null)
// // //   const [loading, setLoading] = useState(true)
// // //   const [error, setError] = useState("")

// // //   useEffect(() => {
// // //     if (!id) return

// // //     api
// // //       .get(`/purchase-returns/${id}`)
// // //       .then(res => {
// // //         setPr(res.data)
// // //         setLoading(false)
// // //       })
// // //       .catch(() => {
// // //         setError("Failed to load purchase return")
// // //         setLoading(false)
// // //       })
// // //   }, [id])

// // //   if (loading) return <p>Loading...</p>
// // //   if (error) return <p className="text-red-600">{error}</p>
// // //   if (!pr) return <p>No data found</p>

// // //   return (
// // //     <div>
// // //       {/* ================= HEADER ================= */}
// // //       <div className="flex justify-between mb-4">
// // //         <h1 className="text-2xl font-bold">
// // //           Purchase Return — {pr.pr_no}
// // //         </h1>

// // //         <button
// // //           className="border px-4 py-2 rounded"
// // //           onClick={() => navigate(-1)}
// // //         >
// // //           Back
// // //         </button>
// // //       </div>

// // //       {/* ================= SUMMARY ================= */}
// // //       <div className="bg-white p-4 rounded shadow mb-6 space-y-2">
// // //         <p><b>Status:</b> {pr.status}</p>
// // //         <p><b>Vendor ID:</b> {pr.vendor_id}</p>
// // //         <p><b>Vendor:</b> {pr.vendor_name} <span className="text-gray-500">(ID: {pr.vendor_id})</span></p>

// // //         <p><b>Purchase Order ID:</b> {pr.purchase_order_id}</p>
// // //         <p>
// // //           <b>Date:</b>{" "}
// // //           {new Date(pr.created_at).toLocaleString()}
// // //         </p>
// // //       </div>

// // //       {/* ================= ITEMS ================= */}
// // //       <h2 className="text-lg font-semibold mb-2">Returned Items</h2>

// // //       <table className="w-full border">
// // //         <thead className="bg-gray-100">
// // //           <tr>
// // //             <th className="p-2 text-left">Product</th>
// // //             <th className="p-2 text-left">Quantity</th>
// // //             <th className="p-2 text-left">Reason</th>
// // //           </tr>
// // //         </thead>

// // //         <tbody>
// // //           {!pr.items || pr.items.length === 0 ? (
// // //             <tr>
// // //               <td colSpan={3} className="p-4 text-center">
// // //                 No items
// // //               </td>
// // //             </tr>
// // //           ) : (
// // //             pr.items.map((item: any, index: number) => (
// // //               <tr key={index} className="border-t">
// // //                 <td className="p-2">
// // //                   <div className="font-medium">
// // //                     {item.product_name}
// // //                   </div>
// // //                   <div className="text-xs text-gray-500">
// // //                     ID: {item.product_id}
// // //                   </div>
// // //                 </td>
// // //                 <td className="p-2">{item.quantity}</td>
// // //                 <td className="p-2">{item.reason}</td>
// // //               </tr>
// // //             ))
// // //           )}
// // //         </tbody>
// // //       </table>
// // //     </div>
// // //   )
// // // }











// // import { useEffect, useState } from "react"
// // import { useParams, useNavigate } from "react-router-dom"
// // import { api } from "../lib/api"

// // export default function PurchaseReturnDetailsPage() {
// //   const { id } = useParams()
// //   const navigate = useNavigate()

// //   const [pr, setPr] = useState<any>(null)
// //   const [loading, setLoading] = useState(true)
// //   const [error, setError] = useState("")

// //   useEffect(() => {
// //     if (!id) return

// //     api
// //       .get(`/purchase-returns/${id}`)
// //       .then(res => {
// //         setPr(res.data)
// //         setLoading(false)
// //       })
// //       .catch(() => {
// //         setError("Failed to load purchase return")
// //         setLoading(false)
// //       })
// //   }, [id])

// //   if (loading) return <p>Loading...</p>
// //   if (error) return <p className="text-red-600">{error}</p>
// //   if (!pr) return <p>No data found</p>

// //   /* ================= STATUS COLOR ================= */
// //   const statusColor =
// //     pr.status === "CREATED"
// //       ? "bg-yellow-100 text-yellow-800"
// //       : "bg-green-100 text-green-800"

// //   return (
// //     <div>
// //       {/* ================= HEADER ================= */}
// //       <div className="flex justify-between items-center mb-6">
// //         <h1 className="text-2xl font-bold">
// //           Purchase Return — {pr.pr_no}
// //         </h1>

// //         <button
// //             className="bg-indigo-600 text-white px-4 py-2 rounded font-medium hover:bg-indigo-700 transition"
// //             onClick={() => navigate(-1)}
// //         >
// //             Back
// //         </button>



// //       </div>

// //       {/* ================= SUMMARY CARD ================= */}
// //       <div className="bg-white p-6 rounded shadow mb-8 space-y-2">
// //         <p>
// //           <b>Status:</b>{" "}
// //           <span
// //             className={`inline-block px-3 py-1 rounded text-sm font-medium ${statusColor}`}
// //           >
// //             {pr.status}
// //           </span>
// //         </p>

// //         <p>
// //           <b>Vendor:</b>{" "}
// //           {pr.vendor_name}{" "}
// //           <span className="text-gray-500 text-sm">
// //             (ID: {pr.vendor_id})
// //           </span>
// //         </p>

// //         <p>
// //           <b>Purchase Order ID:</b> {pr.purchase_order_id}
// //         </p>

// //         <p>
// //           <b>Date:</b>{" "}
// //           {new Date(pr.created_at).toLocaleString()}
// //         </p>
// //       </div>

// //       {/* ================= ITEMS TABLE ================= */}
// //       {/* ================= ITEMS TABLE ================= */}
// //         <h2 className="text-lg font-semibold mb-3">
// //         Returned Items
// //         </h2>

// //         <div className="bg-white rounded shadow overflow-hidden">
// //         <table className="w-full border-collapse">
// //             {/* 🔵 PURPLE HEADER (same as PO table) */}
// //             <thead className="bg-indigo-600 text-white">
// //             <tr>
// //                 <th className="p-3 text-left">Product</th>
// //                 <th className="p-3 text-left">Quantity</th>
// //                 <th className="p-3 text-left">Reason</th>
// //             </tr>
// //             </thead>

// //             <tbody>
// //             {pr.items?.length === 0 && (
// //                 <tr>
// //                 <td colSpan={3} className="p-4 text-center text-gray-500">
// //                     No items
// //                 </td>
// //                 </tr>
// //             )}

// //             {pr.items?.map((item: any) => (
// //                 <tr
// //                 key={item.product_id}
// //                 className="border-t hover:bg-gray-50"
// //                 >
// //                 {/* Product */}
// //                 <td className="p-3">
// //                     <div className="font-medium">
// //                     {item.product_name}
// //                     </div>
// //                     <div className="text-sm text-gray-400">
// //                     ID: {item.product_id}
// //                     </div>
// //                 </td>

// //                 {/* Quantity */}
// //                 <td className="p-3">
// //                     <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-medium">
// //                     {item.quantity}
// //                     </span>
// //                 </td>

// //                 {/* Reason */}
// //                 <td className="p-3">
// //                     <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded text-sm font-medium">
// //                     {item.reason}
// //                     </span>
// //                 </td>
// //                 </tr>
// //             ))}
// //             </tbody>
// //         </table>
// //         </div>      
// //     </div>
// //   )
// // }











// import { useEffect, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import {
//   ArrowLeft,
//   FileDown,
//   Package,
//   Hash,
//   Building2,
//   ShoppingBag,
//   CalendarDays,
//   Layers,
//   AlertCircle,
//   CheckCircle2,
//   XCircle,
//   Clock,
//   RotateCcw,
//   ChevronRight,
//   BoxSelect,
// } from "lucide-react"

// /* =====================================================
//    TYPES
// ===================================================== */

// interface ReturnItem {
//   product_id?: string | number
//   product_name?: string
//   product?: string
//   quantity?: number
//   qty?: number
//   reason?: string
// }

// interface PurchaseReturn {
//   id?: string | number
//   pr_no?: string
//   vendor_name?: string
//   vendor_id?: string | number
//   purchase_order_id?: string | number
//   status?: string
//   created_at?: string
//   items?: ReturnItem[]
// }

// /* =====================================================
//    STATUS CONFIG
// ===================================================== */

// const STATUS_CONFIG: Record<
//   string,
//   { label: string; icon: React.ElementType; dot: string; badge: string; text: string }
// > = {
//   CREATED: {
//     label: "Created",
//     icon: Clock,
//     dot: "#f59e0b",
//     badge: "bg-amber-50 border border-amber-200",
//     text: "text-amber-700",
//   },
//   APPROVED: {
//     label: "Approved",
//     icon: CheckCircle2,
//     dot: "#10b981",
//     badge: "bg-emerald-50 border border-emerald-200",
//     text: "text-emerald-700",
//   },
//   CANCELLED: {
//     label: "Cancelled",
//     icon: XCircle,
//     dot: "#ef4444",
//     badge: "bg-red-50 border border-red-200",
//     text: "text-red-700",
//   },
// }

// const getStatus = (s?: string) =>
//   STATUS_CONFIG[s || ""] || {
//     label: s || "Unknown",
//     icon: AlertCircle,
//     dot: "#94a3b8",
//     badge: "bg-slate-50 border border-slate-200",
//     text: "text-slate-600",
//   }

// /* =====================================================
//    REASON COLOR
// ===================================================== */

// const REASON_PALETTE: Record<string, string> = {
//   DAMAGE:  "bg-rose-50   text-rose-700   border-rose-200",
//   EXPIRY:  "bg-orange-50 text-orange-700 border-orange-200",
//   QUALITY: "bg-violet-50 text-violet-700 border-violet-200",
//   EXCESS:  "bg-sky-50    text-sky-700    border-sky-200",
//   OTHER:   "bg-slate-50  text-slate-600  border-slate-200",
// }

// const reasonStyle = (r?: string) => {
//   const key = Object.keys(REASON_PALETTE).find(k =>
//     (r || "").toUpperCase().includes(k)
//   )
//   return REASON_PALETTE[key || "OTHER"]
// }

// /* =====================================================
//    SMALL HELPERS
// ===================================================== */

// const InfoRow = ({
//   icon: Icon,
//   label,
//   value,
//   accent = false,
// }: {
//   icon: React.ElementType
//   label: string
//   value: React.ReactNode
//   accent?: boolean
// }) => (
//   <div className="flex items-start gap-4 group">
//     <div className="mt-0.5 w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-50 transition-colors">
//       <Icon size={16} className="text-slate-500 group-hover:text-indigo-500 transition-colors" />
//     </div>
//     <div className="min-w-0">
//       <p className="text-[11px] uppercase tracking-widest font-semibold text-slate-400 mb-0.5">
//         {label}
//       </p>
//       <p
//         className={`font-semibold leading-snug truncate ${
//           accent ? "text-2xl text-indigo-600" : "text-[15px] text-slate-800"
//         }`}
//       >
//         {value}
//       </p>
//     </div>
//   </div>
// )

// /* =====================================================
//    PAGE
// ===================================================== */

// export default function PurchaseReturnDetailsPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [pr, setPr] = useState<PurchaseReturn | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")

//   useEffect(() => {
//     if (!id) return
//     setLoading(true)
//     api
//       .get(`/purchase-returns/${id}`)
//       .then((res) => {
//         setPr(res.data)
//         setLoading(false)
//       })
//       .catch((err) => {
//         setError(err?.response?.data?.detail || "Failed to load purchase return")
//         setLoading(false)
//       })
//   }, [id])

//   /* ── LOADING ── */
//   if (loading) {
//     return (
//       <div
//         className="min-h-screen flex flex-col items-center justify-center gap-4"
//         style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
//       >
//         <div className="relative w-14 h-14">
//           <div className="absolute inset-0 rounded-2xl bg-indigo-100 animate-pulse" />
//           <div className="absolute inset-0 flex items-center justify-center">
//             <RotateCcw size={24} className="text-indigo-500 animate-spin" />
//           </div>
//         </div>
//         <p className="text-slate-500 text-sm font-medium tracking-wide">
//           Loading purchase return…
//         </p>
//       </div>
//     )
//   }

//   /* ── ERROR ── */
//   if (error) {
//     return (
//       <div
//         className="min-h-[300px] flex items-center justify-center p-6"
//         style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
//       >
//         <div className="max-w-md w-full bg-red-50 border border-red-200 rounded-2xl p-6 flex gap-4 items-start">
//           <XCircle className="text-red-500 mt-0.5 flex-shrink-0" size={20} />
//           <div>
//             <p className="font-semibold text-red-700 mb-1">Failed to load</p>
//             <p className="text-sm text-red-600">{error}</p>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   /* ── NO DATA ── */
//   if (!pr) {
//     return (
//       <div
//         className="min-h-[300px] flex items-center justify-center p-6"
//         style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
//       >
//         <div className="max-w-md w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">
//           <BoxSelect className="text-slate-300 mx-auto mb-3" size={36} />
//           <p className="text-slate-500 font-medium">No purchase return found</p>
//         </div>
//       </div>
//     )
//   }

//   /* ── DATA ── */
//   const items = pr.items || []
//   const totalQty = items.reduce((s, item) => s + Number(item.quantity || item.qty || 0), 0)
//   const status = getStatus(pr.status)
//   const StatusIcon = status.icon
//   const returnNo = pr.pr_no || `PR-${pr.id || "—"}`

//   return (
//     <div
//       className="min-h-screen bg-[#f8f9fc] pb-16"
//       style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
//     >

//       {/* ── TOP ACCENT STRIP ── */}
//       <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400" />

//       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">

//         {/* ── BREADCRUMB ── */}
//         <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
//           <span
//             className="hover:text-indigo-600 cursor-pointer transition-colors"
//             onClick={() => navigate(-1)}
//           >
//             Purchase Returns
//           </span>
//           <ChevronRight size={13} />
//           <span className="text-slate-600">{returnNo}</span>
//         </div>

//         {/* ── HERO HEADER ── */}
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

//           <div className="flex items-center gap-4">

//             {/* Icon block */}
//             <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-200 flex-shrink-0">
//               <RotateCcw size={26} className="text-white" />
//             </div>

//             <div>
//               <div className="flex items-center gap-3 flex-wrap">
//                 <h1
//                   className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
//                   style={{ fontFamily: "'Sora', sans-serif" }}
//                 >
//                   {returnNo}
//                 </h1>

//                 {/* Status badge */}
//                 <span
//                   className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${status.badge} ${status.text}`}
//                 >
//                   <span
//                     className="w-1.5 h-1.5 rounded-full"
//                     style={{ background: status.dot }}
//                   />
//                   {status.label}
//                 </span>
//               </div>

//               <p className="text-slate-400 text-sm mt-0.5">
//                 Purchase Return · {items.length} item{items.length !== 1 ? "s" : ""}
//               </p>
//             </div>

//           </div>

//           {/* Action buttons */}
//           <div className="flex items-center gap-2 flex-shrink-0">

//             <button
//               onClick={() =>
//                 window.open(
//                   `${import.meta.env.VITE_API_URL}/purchase-returns/${id}/pdf`,
//                   "_blank"
//                 )
//               }
//               className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 active:scale-[0.97] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow transition-all"
//             >
//               <FileDown size={15} />
//               Download PDF
//             </button>

//             <button
//               onClick={() => navigate(-1)}
//               className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 active:scale-[0.97] text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm transition-all"
//             >
//               <ArrowLeft size={15} />
//               Back
//             </button>

//           </div>

//         </div>

//         {/* ── SUMMARY CARDS ── */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

//           {/* Total Items */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">
//             <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
//               <Layers size={18} className="text-indigo-500" />
//             </div>
//             <div>
//               <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//                 Total Items
//               </p>
//               <p className="text-2xl font-bold text-slate-800">{items.length}</p>
//             </div>
//           </div>

//           {/* Total Quantity */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">
//             <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center flex-shrink-0">
//               <Package size={18} className="text-violet-500" />
//             </div>
//             <div>
//               <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//                 Total Qty Returned
//               </p>
//               <p className="text-2xl font-bold text-violet-600">{totalQty}</p>
//             </div>
//           </div>

//           {/* Status */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">
//             <div
//               className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
//               style={{ background: status.dot + "18" }}
//             >
//               <StatusIcon size={18} style={{ color: status.dot }} />
//             </div>
//             <div>
//               <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//                 Current Status
//               </p>
//               <p className="text-lg font-bold" style={{ color: status.dot }}>
//                 {status.label}
//               </p>
//             </div>
//           </div>

//         </div>

//         {/* ── INFO PANEL ── */}
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

//           {/* Panel header */}
//           <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
//             <div className="w-1 h-5 rounded-full bg-indigo-500" />
//             <h2 className="text-[13px] font-bold text-slate-700 uppercase tracking-widest">
//               Return Information
//             </h2>
//           </div>

//           <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

//             <InfoRow
//               icon={Hash}
//               label="Return Number"
//               value={returnNo}
//             />

//             <InfoRow
//               icon={Building2}
//               label="Vendor"
//               value={
//                 <span>
//                   {pr.vendor_name || "Not available"}
//                   {pr.vendor_id && (
//                     <span className="block text-[11px] font-normal text-slate-400 mt-0.5">
//                       ID: {pr.vendor_id}
//                     </span>
//                   )}
//                 </span>
//               }
//             />

//             <InfoRow
//               icon={ShoppingBag}
//               label="Purchase Order ID"
//               value={pr.purchase_order_id || "—"}
//             />

//             <InfoRow
//               icon={CalendarDays}
//               label="Created At"
//               value={
//                 pr.created_at
//                   ? new Date(pr.created_at).toLocaleString("en-IN", {
//                       day: "2-digit",
//                       month: "short",
//                       year: "numeric",
//                       hour: "2-digit",
//                       minute: "2-digit",
//                     })
//                   : "Not available"
//               }
//             />

//             <InfoRow
//               icon={Layers}
//               label="Total Qty Returned"
//               value={totalQty}
//               accent
//             />

//           </div>

//         </div>

//         {/* ── ITEMS TABLE ── */}
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

//           {/* Panel header */}
//           <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <div className="w-1 h-5 rounded-full bg-violet-500" />
//               <h2 className="text-[13px] font-bold text-slate-700 uppercase tracking-widest">
//                 Returned Items
//               </h2>
//             </div>
//             <span className="bg-slate-100 text-slate-500 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
//               {items.length} {items.length === 1 ? "item" : "items"}
//             </span>
//           </div>

//           {items.length === 0 ? (
//             <div className="flex flex-col items-center justify-center py-16 gap-3">
//               <BoxSelect className="text-slate-200" size={40} />
//               <p className="text-slate-400 text-sm font-medium">
//                 No returned items found
//               </p>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full min-w-[620px]">

//                 <thead>
//                   <tr className="bg-slate-50 border-b border-slate-100">
//                     <th className="px-6 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400 w-12">
//                       #
//                     </th>
//                     <th className="px-6 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400">
//                       Product
//                     </th>
//                     <th className="px-6 py-3.5 text-center text-[11px] uppercase tracking-widest font-bold text-slate-400 w-28">
//                       Qty
//                     </th>
//                     <th className="px-6 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400">
//                       Reason
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {items.map((item, index) => (
//                     <tr
//                       key={`${item.product_id}-${index}`}
//                       className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors group"
//                     >

//                       {/* # */}
//                       <td className="px-6 py-4">
//                         <span className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-indigo-100 text-slate-500 group-hover:text-indigo-600 text-xs font-bold flex items-center justify-center transition-colors">
//                           {index + 1}
//                         </span>
//                       </td>

//                       {/* PRODUCT */}
//                       <td className="px-6 py-4">
//                         <p className="font-semibold text-slate-800 text-[14px] leading-tight">
//                           {item.product_name || item.product || "Product not available"}
//                         </p>
//                         {item.product_id && (
//                           <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
//                             ID: {item.product_id}
//                           </p>
//                         )}
//                       </td>

//                       {/* QTY */}
//                       <td className="px-6 py-4 text-center">
//                         <span className="inline-flex items-center justify-center min-w-[48px] px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-bold tabular-nums">
//                           {item.quantity || item.qty || 0}
//                         </span>
//                       </td>

//                       {/* REASON */}
//                       <td className="px-6 py-4">
//                         {item.reason ? (
//                           <span
//                             className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold ${reasonStyle(item.reason)}`}
//                           >
//                             <AlertCircle size={11} />
//                             {item.reason}
//                           </span>
//                         ) : (
//                           <span className="text-slate-300 text-sm">—</span>
//                         )}
//                       </td>

//                     </tr>
//                   ))}
//                 </tbody>

//                 {/* FOOTER TOTAL */}
//                 <tfoot>
//                   <tr className="bg-slate-50 border-t-2 border-slate-200">
//                     <td colSpan={2} className="px-6 py-3.5">
//                       <span className="text-[11px] uppercase tracking-widest font-bold text-slate-400">
//                         Grand Total
//                       </span>
//                     </td>
//                     <td className="px-6 py-3.5 text-center">
//                       <span className="inline-flex items-center justify-center min-w-[48px] px-3 py-1.5 rounded-xl bg-violet-100 border border-violet-200 text-violet-700 text-sm font-bold tabular-nums">
//                         {totalQty}
//                       </span>
//                     </td>
//                     <td />
//                   </tr>
//                 </tfoot>

//               </table>
//             </div>
//           )}

//         </div>

//       </div>
//     </div>
//   )
// }









// import { useEffect, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import {
//   ArrowLeft,
//   FileDown,
//   Package,
//   Hash,
//   Building2,
//   ShoppingBag,
//   CalendarDays,
//   Layers,
//   AlertCircle,
//   CheckCircle2,
//   XCircle,
//   Clock,
//   RotateCcw,
//   ChevronRight,
//   BoxSelect,
//   IndianRupee,
// } from "lucide-react"

// /* =====================================================
//    TYPES
// ===================================================== */

// interface ReturnItem {
//   product_id?: string | number
//   product_name?: string
//   product?: string
//   quantity?: number
//   qty?: number
//   reason?: string
//   unit_price?: number
//   gst_percent?: number
//   amount?: number
// }

// interface PurchaseReturn {
//   id?: string | number
//   return_no?: string
//   vendor_name?: string
//   vendor_id?: string | number
//   purchase_invoice_id?: string | number
//   return_date?: string
//   status?: string
//   total_amount?: number
//   items?: ReturnItem[]
// }

// /* =====================================================
//    STATUS CONFIG
// ===================================================== */

// const STATUS_CONFIG: Record<
//   string,
//   { label: string; icon: React.ElementType; dot: string; badge: string; text: string }
// > = {
//   CREATED: {
//     label: "Created",
//     icon: Clock,
//     dot: "#f59e0b",
//     badge: "bg-amber-50 border border-amber-200",
//     text: "text-amber-700",
//   },
//   APPROVED: {
//     label: "Approved",
//     icon: CheckCircle2,
//     dot: "#10b981",
//     badge: "bg-emerald-50 border border-emerald-200",
//     text: "text-emerald-700",
//   },
//   CANCELLED: {
//     label: "Cancelled",
//     icon: XCircle,
//     dot: "#ef4444",
//     badge: "bg-red-50 border border-red-200",
//     text: "text-red-700",
//   },
// }

// const getStatus = (s?: string) =>
//   STATUS_CONFIG[s || ""] || {
//     label: s || "Unknown",
//     icon: AlertCircle,
//     dot: "#94a3b8",
//     badge: "bg-slate-50 border border-slate-200",
//     text: "text-slate-600",
//   }

// /* =====================================================
//    REASON COLOR
// ===================================================== */

// const REASON_PALETTE: Record<string, string> = {
//   DAMAGE:  "bg-rose-50   text-rose-700   border-rose-200",
//   EXPIRY:  "bg-orange-50 text-orange-700 border-orange-200",
//   QUALITY: "bg-violet-50 text-violet-700 border-violet-200",
//   EXCESS:  "bg-sky-50    text-sky-700    border-sky-200",
//   OTHER:   "bg-slate-50  text-slate-600  border-slate-200",
// }

// const reasonStyle = (r?: string) => {
//   const key = Object.keys(REASON_PALETTE).find(k =>
//     (r || "").toUpperCase().includes(k)
//   )
//   return REASON_PALETTE[key || "OTHER"]
// }

// /* =====================================================
//    SMALL HELPERS
// ===================================================== */

// const InfoRow = ({
//   icon: Icon,
//   label,
//   value,
//   accent = false,
// }: {
//   icon: React.ElementType
//   label: string
//   value: React.ReactNode
//   accent?: boolean
// }) => (
//   <div className="flex items-start gap-4 group">
//     <div className="mt-0.5 w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-50 transition-colors">
//       <Icon size={16} className="text-slate-500 group-hover:text-indigo-500 transition-colors" />
//     </div>
//     <div className="min-w-0">
//       <p className="text-[11px] uppercase tracking-widest font-semibold text-slate-400 mb-0.5">
//         {label}
//       </p>
//       <p
//         className={`font-semibold leading-snug truncate ${
//           accent ? "text-2xl text-indigo-600" : "text-[15px] text-slate-800"
//         }`}
//       >
//         {value}
//       </p>
//     </div>
//   </div>
// )

// const fmt = (n?: number) =>
//   n !== undefined && n !== null
//     ? `₹${Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
//     : "—"

// /* =====================================================
//    PAGE
// ===================================================== */

// export default function PurchaseReturnDetailsPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [pr, setPr] = useState<PurchaseReturn | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")

//   useEffect(() => {
//     if (!id) return
//     setLoading(true)
//     api
//       .get(`/purchase-returns/${id}`)
//       .then((res) => {
//         setPr(res.data)
//         setLoading(false)
//       })
//       .catch((err) => {
//         setError(err?.response?.data?.detail || "Failed to load purchase return")
//         setLoading(false)
//       })
//   }, [id])

//   /* ── LOADING ── */
//   if (loading) {
//     return (
//       <div
//         className="min-h-screen flex flex-col items-center justify-center gap-4"
//         style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
//       >
//         <div className="relative w-14 h-14">
//           <div className="absolute inset-0 rounded-2xl bg-indigo-100 animate-pulse" />
//           <div className="absolute inset-0 flex items-center justify-center">
//             <RotateCcw size={24} className="text-indigo-500 animate-spin" />
//           </div>
//         </div>
//         <p className="text-slate-500 text-sm font-medium tracking-wide">
//           Loading purchase return…
//         </p>
//       </div>
//     )
//   }

//   /* ── ERROR ── */
//   if (error) {
//     return (
//       <div
//         className="min-h-[300px] flex items-center justify-center p-6"
//         style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
//       >
//         <div className="max-w-md w-full bg-red-50 border border-red-200 rounded-2xl p-6 flex gap-4 items-start">
//           <XCircle className="text-red-500 mt-0.5 flex-shrink-0" size={20} />
//           <div>
//             <p className="font-semibold text-red-700 mb-1">Failed to load</p>
//             <p className="text-sm text-red-600">{error}</p>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   /* ── NO DATA ── */
//   if (!pr) {
//     return (
//       <div
//         className="min-h-[300px] flex items-center justify-center p-6"
//         style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
//       >
//         <div className="max-w-md w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">
//           <BoxSelect className="text-slate-300 mx-auto mb-3" size={36} />
//           <p className="text-slate-500 font-medium">No purchase return found</p>
//         </div>
//       </div>
//     )
//   }

//   /* ── DATA ── */
//   const items = pr.items || []
//   const totalQty = items.reduce((s, item) => s + Number(item.quantity || item.qty || 0), 0)
//   const status = getStatus(pr.status)
//   const StatusIcon = status.icon
//   const returnNo = pr.return_no || `PR-${pr.id || "—"}`

//   return (
//     <div
//       className="min-h-screen bg-[#f8f9fc] pb-16"
//       style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
//     >

//       {/* ── TOP ACCENT STRIP ── */}
//       <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400" />

//       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">

//         {/* ── BREADCRUMB ── */}
//         <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
//           <span
//             className="hover:text-indigo-600 cursor-pointer transition-colors"
//             onClick={() => navigate(-1)}
//           >
//             Purchase Returns
//           </span>
//           <ChevronRight size={13} />
//           <span className="text-slate-600">{returnNo}</span>
//         </div>

//         {/* ── HERO HEADER ── */}
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

//           <div className="flex items-center gap-4">

//             {/* Icon block */}
//             <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-200 flex-shrink-0">
//               <RotateCcw size={26} className="text-white" />
//             </div>

//             <div>
//               <div className="flex items-center gap-3 flex-wrap">
//                 <h1
//                   className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
//                   style={{ fontFamily: "'Sora', sans-serif" }}
//                 >
//                   {returnNo}
//                 </h1>

//                 {/* Status badge */}
//                 <span
//                   className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${status.badge} ${status.text}`}
//                 >
//                   <span
//                     className="w-1.5 h-1.5 rounded-full"
//                     style={{ background: status.dot }}
//                   />
//                   {status.label}
//                 </span>
//               </div>

//               <p className="text-slate-400 text-sm mt-0.5">
//                 Purchase Return · {items.length} item{items.length !== 1 ? "s" : ""}
//               </p>
//             </div>

//           </div>

//           {/* Action buttons */}
//           <div className="flex items-center gap-2 flex-shrink-0">

//             <button
//               onClick={() =>
//                 window.open(
//                   `${import.meta.env.VITE_API_URL}/purchase-returns/${id}/pdf`,
//                   "_blank"
//                 )
//               }
//               className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 active:scale-[0.97] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow transition-all"
//             >
//               <FileDown size={15} />
//               Download PDF
//             </button>

//             <button
//               onClick={() => navigate(-1)}
//               className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 active:scale-[0.97] text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm transition-all"
//             >
//               <ArrowLeft size={15} />
//               Back
//             </button>

//           </div>

//         </div>

//         {/* ── SUMMARY CARDS ── */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

//           {/* Total Items */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">
//             <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
//               <Layers size={18} className="text-indigo-500" />
//             </div>
//             <div>
//               <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//                 Total Items
//               </p>
//               <p className="text-2xl font-bold text-slate-800">{items.length}</p>
//             </div>
//           </div>

//           {/* Total Quantity */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">
//             <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center flex-shrink-0">
//               <Package size={18} className="text-violet-500" />
//             </div>
//             <div>
//               <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//                 Total Qty Returned
//               </p>
//               <p className="text-2xl font-bold text-violet-600">{totalQty}</p>
//             </div>
//           </div>

//           {/* Status */}
//           <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">
//             <div
//               className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
//               style={{ background: status.dot + "18" }}
//             >
//               <StatusIcon size={18} style={{ color: status.dot }} />
//             </div>
//             <div>
//               <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//                 Current Status
//               </p>
//               <p className="text-lg font-bold" style={{ color: status.dot }}>
//                 {status.label}
//               </p>
//             </div>
//           </div>

//         </div>

//         {/* ── INFO PANEL ── */}
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

//           {/* Panel header */}
//           <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
//             <div className="w-1 h-5 rounded-full bg-indigo-500" />
//             <h2 className="text-[13px] font-bold text-slate-700 uppercase tracking-widest">
//               Return Information
//             </h2>
//           </div>

//           <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

//             <InfoRow
//               icon={Hash}
//               label="Return Number"
//               value={returnNo}
//             />

//             <InfoRow
//               icon={Building2}
//               label="Vendor"
//               value={
//                 <span>
//                   {pr.vendor_name || "Not available"}
//                   {pr.vendor_id && (
//                     <span className="block text-[11px] font-normal text-slate-400 mt-0.5">
//                       ID: {pr.vendor_id}
//                     </span>
//                   )}
//                 </span>
//               }
//             />

//             {/* Changed: Purchase Order ID → Purchase Invoice ID */}
//             <InfoRow
//               icon={ShoppingBag}
//               label="Purchase Invoice ID"
//               value={pr.purchase_invoice_id || "—"}
//             />

//             {/* Changed: created_at → return_date */}
//             <InfoRow
//               icon={CalendarDays}
//               label="Return Date"
//               value={
//                 pr.return_date
//                   ? new Date(pr.return_date).toLocaleString("en-IN", {
//                       day: "2-digit",
//                       month: "short",
//                       year: "numeric",
//                       hour: "2-digit",
//                       minute: "2-digit",
//                     })
//                   : "Not available"
//               }
//             />

//             <InfoRow
//               icon={Layers}
//               label="Total Qty Returned"
//               value={totalQty}
//               accent
//             />

//             {pr.total_amount !== undefined && (
//               <InfoRow
//                 icon={IndianRupee}
//                 label="Total Amount"
//                 value={fmt(pr.total_amount)}
//               />
//             )}

//           </div>

//         </div>

//         {/* ── ITEMS TABLE ── */}
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

//           {/* Panel header */}
//           <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <div className="w-1 h-5 rounded-full bg-violet-500" />
//               <h2 className="text-[13px] font-bold text-slate-700 uppercase tracking-widest">
//                 Returned Items
//               </h2>
//             </div>
//             <span className="bg-slate-100 text-slate-500 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
//               {items.length} {items.length === 1 ? "item" : "items"}
//             </span>
//           </div>

//           {items.length === 0 ? (
//             <div className="flex flex-col items-center justify-center py-16 gap-3">
//               <BoxSelect className="text-slate-200" size={40} />
//               <p className="text-slate-400 text-sm font-medium">
//                 No returned items found
//               </p>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full min-w-[820px]">

//                 <thead>
//                   <tr className="bg-slate-50 border-b border-slate-100">
//                     <th className="px-6 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400 w-12">
//                       #
//                     </th>
//                     <th className="px-6 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400">
//                       Product
//                     </th>
//                     <th className="px-6 py-3.5 text-center text-[11px] uppercase tracking-widest font-bold text-slate-400 w-24">
//                       Qty
//                     </th>
//                     <th className="px-6 py-3.5 text-right text-[11px] uppercase tracking-widest font-bold text-slate-400 w-32">
//                       Unit Price
//                     </th>
//                     <th className="px-6 py-3.5 text-center text-[11px] uppercase tracking-widest font-bold text-slate-400 w-24">
//                       GST %
//                     </th>
//                     <th className="px-6 py-3.5 text-right text-[11px] uppercase tracking-widest font-bold text-slate-400 w-32">
//                       Amount
//                     </th>
//                     <th className="px-6 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400">
//                       Reason
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {items.map((item, index) => (
//                     <tr
//                       key={`${item.product_id}-${index}`}
//                       className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors group"
//                     >

//                       {/* # */}
//                       <td className="px-6 py-4">
//                         <span className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-indigo-100 text-slate-500 group-hover:text-indigo-600 text-xs font-bold flex items-center justify-center transition-colors">
//                           {index + 1}
//                         </span>
//                       </td>

//                       {/* PRODUCT */}
//                       <td className="px-6 py-4">
//                         <p className="font-semibold text-slate-800 text-[14px] leading-tight">
//                           {item.product_name || item.product || "Product not available"}
//                         </p>
//                         {item.product_id && (
//                           <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
//                             ID: {item.product_id}
//                           </p>
//                         )}
//                       </td>

//                       {/* QTY */}
//                       <td className="px-6 py-4 text-center">
//                         <span className="inline-flex items-center justify-center min-w-[48px] px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-bold tabular-nums">
//                           {item.quantity || item.qty || 0}
//                         </span>
//                       </td>

//                       {/* UNIT PRICE */}
//                       <td className="px-6 py-4 text-right">
//                         <span className="text-slate-700 text-sm font-semibold tabular-nums">
//                           {fmt(item.unit_price)}
//                         </span>
//                       </td>

//                       {/* GST % */}
//                       <td className="px-6 py-4 text-center">
//                         {item.gst_percent !== undefined && item.gst_percent !== null ? (
//                           <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-100 text-amber-700 text-xs font-bold tabular-nums">
//                             {item.gst_percent}%
//                           </span>
//                         ) : (
//                           <span className="text-slate-300 text-sm">—</span>
//                         )}
//                       </td>

//                       {/* AMOUNT */}
//                       <td className="px-6 py-4 text-right">
//                         <span className="text-slate-800 text-sm font-bold tabular-nums">
//                           {fmt(item.amount)}
//                         </span>
//                       </td>

//                       {/* REASON */}
//                       <td className="px-6 py-4">
//                         {item.reason ? (
//                           <span
//                             className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold ${reasonStyle(item.reason)}`}
//                           >
//                             <AlertCircle size={11} />
//                             {item.reason}
//                           </span>
//                         ) : (
//                           <span className="text-slate-300 text-sm">—</span>
//                         )}
//                       </td>

//                     </tr>
//                   ))}
//                 </tbody>

//                 {/* FOOTER TOTAL */}
//                 <tfoot>
//                   <tr className="bg-slate-50 border-t-2 border-slate-200">
//                     <td colSpan={2} className="px-6 py-3.5">
//                       <span className="text-[11px] uppercase tracking-widest font-bold text-slate-400">
//                         Grand Total
//                       </span>
//                     </td>
//                     <td className="px-6 py-3.5 text-center">
//                       <span className="inline-flex items-center justify-center min-w-[48px] px-3 py-1.5 rounded-xl bg-violet-100 border border-violet-200 text-violet-700 text-sm font-bold tabular-nums">
//                         {totalQty}
//                       </span>
//                     </td>
//                     {/* Unit Price & GST % — no grand total for those columns */}
//                     <td colSpan={2} />
//                     {/* Total Amount */}
//                     <td className="px-6 py-3.5 text-right">
//                       {pr.total_amount !== undefined ? (
//                         <span className="text-slate-900 text-sm font-bold tabular-nums">
//                           {fmt(pr.total_amount)}
//                         </span>
//                       ) : (
//                         <span className="text-slate-800 text-sm font-bold tabular-nums">
//                           {fmt(items.reduce((s, i) => s + Number(i.amount || 0), 0))}
//                         </span>
//                       )}
//                     </td>
//                     <td />
//                   </tr>
//                 </tfoot>

//               </table>
//             </div>
//           )}

//         </div>

//       </div>
//     </div>
//   )
// }



















import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { api } from "../lib/api"
import {
  ArrowLeft,
  FileDown,
  Package,
  Hash,
  Building2,
  ShoppingBag,
  CalendarDays,
  Layers,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  ChevronRight,
  BoxSelect,
  IndianRupee,
} from "lucide-react"

/* =====================================================
   TYPES
===================================================== */

interface ReturnItem {
  purchase_invoice_item_id?: string | number
  product_id?: string | number
  product_name?: string
  product?: string
  quantity?: number
  qty?: number
  reason?: string
  unit_price?: number
  gst_percent?: number
  amount?: number
}

interface PurchaseReturn {
  id?: string | number
  return_no?: string
  vendor_name?: string
  vendor_id?: string | number
  purchase_invoice_id?: string | number
  return_date?: string
  status?: string
  total_amount?: number
  items?: ReturnItem[]
}

/* =====================================================
   STATUS CONFIG
===================================================== */

const STATUS_CONFIG: Record<
  string,
  { label: string; icon: React.ElementType; dot: string; badge: string; text: string }
> = {
  CREATED: {
    label: "Created",
    icon: Clock,
    dot: "#f59e0b",
    badge: "bg-amber-50 border border-amber-200",
    text: "text-amber-700",
  },
  APPROVED: {
    label: "Approved",
    icon: CheckCircle2,
    dot: "#10b981",
    badge: "bg-emerald-50 border border-emerald-200",
    text: "text-emerald-700",
  },
  COMPLETED: {
    label: "Completed",
    icon: CheckCircle2,
    dot: "#10b981",
    badge: "bg-emerald-50 border border-emerald-200",
    text: "text-emerald-700",
  },
  CANCELLED: {
    label: "Cancelled",
    icon: XCircle,
    dot: "#ef4444",
    badge: "bg-red-50 border border-red-200",
    text: "text-red-700",
  },
}

const getStatus = (s?: string) =>
  STATUS_CONFIG[s || ""] || {
    label: s || "Unknown",
    icon: AlertCircle,
    dot: "#94a3b8",
    badge: "bg-slate-50 border border-slate-200",
    text: "text-slate-600",
  }

/* =====================================================
   REASON COLOR
===================================================== */

const REASON_PALETTE: Record<string, string> = {
  DAMAGE:  "bg-rose-50   text-rose-700   border-rose-200",
  EXPIRY:  "bg-orange-50 text-orange-700 border-orange-200",
  QUALITY: "bg-violet-50 text-violet-700 border-violet-200",
  EXCESS:  "bg-sky-50    text-sky-700    border-sky-200",
  OTHER:   "bg-slate-50  text-slate-600  border-slate-200",
}

const reasonStyle = (r?: string) => {
  const key = Object.keys(REASON_PALETTE).find(k =>
    (r || "").toUpperCase().includes(k)
  )
  return REASON_PALETTE[key || "OTHER"]
}

/* =====================================================
   SMALL HELPERS
===================================================== */

const InfoRow = ({
  icon: Icon,
  label,
  value,
  accent = false,
}: {
  icon: React.ElementType
  label: string
  value: React.ReactNode
  accent?: boolean
}) => (
  <div className="flex items-start gap-4 group">
    <div className="mt-0.5 w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-50 transition-colors">
      <Icon size={16} className="text-slate-500 group-hover:text-indigo-500 transition-colors" />
    </div>
    <div className="min-w-0">
      <p className="text-[11px] uppercase tracking-widest font-semibold text-slate-400 mb-0.5">
        {label}
      </p>
      <p
        className={`font-semibold leading-snug truncate ${
          accent ? "text-2xl text-indigo-600" : "text-[15px] text-slate-800"
        }`}
      >
        {value}
      </p>
    </div>
  </div>
)

const fmt = (n?: number) =>
  n !== undefined && n !== null
    ? `₹${Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : "—"

/* =====================================================
   PAGE
===================================================== */

export default function PurchaseReturnDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [pr, setPr] = useState<PurchaseReturn | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!id) return
    setLoading(true)
    api
      .get(`/purchase-returns/${id}`)
      .then((res) => {
        setPr(res.data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err?.response?.data?.detail || "Failed to load purchase return")
        setLoading(false)
      })
  }, [id])

  /* ── LOADING ── */
  if (loading) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-4"
        style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
      >
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-2xl bg-indigo-100 animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <RotateCcw size={24} className="text-indigo-500 animate-spin" />
          </div>
        </div>
        <p className="text-slate-500 text-sm font-medium tracking-wide">
          Loading purchase return…
        </p>
      </div>
    )
  }

  /* ── ERROR ── */
  if (error) {
    return (
      <div
        className="min-h-[300px] flex items-center justify-center p-6"
        style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
      >
        <div className="max-w-md w-full bg-red-50 border border-red-200 rounded-2xl p-6 flex gap-4 items-start">
          <XCircle className="text-red-500 mt-0.5 flex-shrink-0" size={20} />
          <div>
            <p className="font-semibold text-red-700 mb-1">Failed to load</p>
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  /* ── NO DATA ── */
  if (!pr) {
    return (
      <div
        className="min-h-[300px] flex items-center justify-center p-6"
        style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
      >
        <div className="max-w-md w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">
          <BoxSelect className="text-slate-300 mx-auto mb-3" size={36} />
          <p className="text-slate-500 font-medium">No purchase return found</p>
        </div>
      </div>
    )
  }

  /* ── DATA ── */
  const items = pr.items || []
  const totalQty = items.reduce((s, item) => s + Number(item.quantity || item.qty || 0), 0)
  const status = getStatus(pr.status)
  const StatusIcon = status.icon
  const returnNo = pr.return_no || `PR-${pr.id || "—"}`

  return (
    <div
      className="min-h-screen bg-[#f8f9fc] pb-16"
      style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
    >

      {/* ── TOP ACCENT STRIP ── */}
      <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">

        {/* ── BREADCRUMB ── */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
          <span
            className="hover:text-indigo-600 cursor-pointer transition-colors"
            onClick={() => navigate(-1)}
          >
            Purchase Returns
          </span>
          <ChevronRight size={13} />
          <span className="text-slate-600">{returnNo}</span>
        </div>

        {/* ── HERO HEADER ── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div className="flex items-center gap-4">

            {/* Icon block */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-200 flex-shrink-0">
              <RotateCcw size={26} className="text-white" />
            </div>

            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1
                  className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  {returnNo}
                </h1>

                {/* Status badge */}
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${status.badge} ${status.text}`}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: status.dot }}
                  />
                  {status.label}
                </span>
              </div>

              <p className="text-slate-400 text-sm mt-0.5">
                Purchase Return · {items.length} item{items.length !== 1 ? "s" : ""}
              </p>
            </div>

          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 flex-shrink-0">

            <button
              onClick={() =>
                window.open(
                  `${import.meta.env.VITE_API_URL}/purchase-returns/${id}/pdf`,
                  "_blank"
                )
              }
              className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 active:scale-[0.97] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow transition-all"
            >
              <FileDown size={15} />
              Download PDF
            </button>

            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 active:scale-[0.97] text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm transition-all"
            >
              <ArrowLeft size={15} />
              Back
            </button>

          </div>

        </div>

        {/* ── SUMMARY CARDS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          {/* Total Items */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
              <Layers size={18} className="text-indigo-500" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
                Total Items
              </p>
              <p className="text-2xl font-bold text-slate-800">{items.length}</p>
            </div>
          </div>

          {/* Total Quantity */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center flex-shrink-0">
              <Package size={18} className="text-violet-500" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
                Total Qty Returned
              </p>
              <p className="text-2xl font-bold text-violet-600">{totalQty}</p>
            </div>
          </div>

          {/* Status */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: status.dot + "18" }}
            >
              <StatusIcon size={18} style={{ color: status.dot }} />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
                Current Status
              </p>
              <p className="text-lg font-bold" style={{ color: status.dot }}>
                {status.label}
              </p>
            </div>
          </div>

        </div>

        {/* ── INFO PANEL ── */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

          {/* Panel header */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
            <div className="w-1 h-5 rounded-full bg-indigo-500" />
            <h2 className="text-[13px] font-bold text-slate-700 uppercase tracking-widest">
              Return Information
            </h2>
          </div>

          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            <InfoRow
              icon={Hash}
              label="Return Number"
              value={returnNo}
            />

            <InfoRow
              icon={Building2}
              label="Vendor"
              value={
                <span>
                  {pr.vendor_name || "Not available"}
                  {pr.vendor_id && (
                    <span className="block text-[11px] font-normal text-slate-400 mt-0.5">
                      ID: {pr.vendor_id}
                    </span>
                  )}
                </span>
              }
            />

            {/* Changed: Purchase Order ID → Purchase Invoice ID */}
            <InfoRow
              icon={ShoppingBag}
              label="Purchase Invoice ID"
              value={pr.purchase_invoice_id || "—"}
            />

            {/* Changed: created_at → return_date */}
            <InfoRow
              icon={CalendarDays}
              label="Return Date"
              value={
                pr.return_date
                  ? new Date(pr.return_date).toLocaleString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Not available"
              }
            />

            <InfoRow
              icon={Layers}
              label="Total Qty Returned"
              value={totalQty}
              accent
            />

            {pr.total_amount !== undefined && (
              <InfoRow
                icon={IndianRupee}
                label="Total Amount"
                value={fmt(pr.total_amount)}
              />
            )}

          </div>

        </div>

        {/* ── ITEMS TABLE ── */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

          {/* Panel header */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1 h-5 rounded-full bg-violet-500" />
              <h2 className="text-[13px] font-bold text-slate-700 uppercase tracking-widest">
                Returned Items
              </h2>
            </div>
            <span className="bg-slate-100 text-slate-500 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {items.length} {items.length === 1 ? "item" : "items"}
            </span>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <BoxSelect className="text-slate-200" size={40} />
              <p className="text-slate-400 text-sm font-medium">
                No returned items found
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px]">

                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-6 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400 w-12">
                      #
                    </th>
                    <th className="px-6 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      Product
                    </th>
                    <th className="px-6 py-3.5 text-center text-[11px] uppercase tracking-widest font-bold text-slate-400 w-24">
                      Qty
                    </th>
                    <th className="px-6 py-3.5 text-right text-[11px] uppercase tracking-widest font-bold text-slate-400 w-32">
                      Unit Price
                    </th>
                    <th className="px-6 py-3.5 text-center text-[11px] uppercase tracking-widest font-bold text-slate-400 w-24">
                      GST %
                    </th>
                    <th className="px-6 py-3.5 text-right text-[11px] uppercase tracking-widest font-bold text-slate-400 w-32">
                      Amount
                    </th>
                    <th className="px-6 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      Reason
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {items.map((item, index) => (
                    <tr
                      key={`${item.product_id}-${index}`}
                      className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors group"
                    >

                      {/* # */}
                      <td className="px-6 py-4">
                        <span className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-indigo-100 text-slate-500 group-hover:text-indigo-600 text-xs font-bold flex items-center justify-center transition-colors">
                          {index + 1}
                        </span>
                      </td>

                      {/* PRODUCT */}
                      <td className="px-6 py-4">
                        <p className="font-semibold text-slate-800 text-[14px] leading-tight">
                          {item.product_name || item.product || "Product not available"}
                        </p>
                        {item.product_id && (
                          <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
                            Product ID: {item.product_id}
                          </p>
                        )}
                        {item.purchase_invoice_item_id && (
                          <p className="text-[11px] text-slate-400 font-mono">
                            Invoice Item: {item.purchase_invoice_item_id}
                          </p>
                        )}
                      </td>

                      {/* QTY */}
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center justify-center min-w-[48px] px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-bold tabular-nums">
                          {item.quantity || item.qty || 0}
                        </span>
                      </td>

                      {/* UNIT PRICE */}
                      <td className="px-6 py-4 text-right">
                        <span className="text-slate-700 text-sm font-semibold tabular-nums">
                          {fmt(item.unit_price)}
                        </span>
                      </td>

                      {/* GST % */}
                      <td className="px-6 py-4 text-center">
                        {item.gst_percent !== undefined && item.gst_percent !== null ? (
                          <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-100 text-amber-700 text-xs font-bold tabular-nums">
                            {item.gst_percent}%
                          </span>
                        ) : (
                          <span className="text-slate-300 text-sm">—</span>
                        )}
                      </td>

                      {/* AMOUNT */}
                      <td className="px-6 py-4 text-right">
                        <span className="text-slate-800 text-sm font-bold tabular-nums">
                          {fmt(item.amount)}
                        </span>
                      </td>

                      {/* REASON */}
                      <td className="px-6 py-4">
                        {item.reason ? (
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold ${reasonStyle(item.reason)}`}
                          >
                            <AlertCircle size={11} />
                            {item.reason}
                          </span>
                        ) : (
                          <span className="text-slate-300 text-sm">—</span>
                        )}
                      </td>

                    </tr>
                  ))}
                </tbody>

                {/* FOOTER TOTAL */}
                <tfoot>
                  <tr className="bg-slate-50 border-t-2 border-slate-200">
                    <td colSpan={2} className="px-6 py-3.5">
                      <span className="text-[11px] uppercase tracking-widest font-bold text-slate-400">
                        Grand Total
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <span className="inline-flex items-center justify-center min-w-[48px] px-3 py-1.5 rounded-xl bg-violet-100 border border-violet-200 text-violet-700 text-sm font-bold tabular-nums">
                        {totalQty}
                      </span>
                    </td>
                    {/* Unit Price & GST % — no grand total for those columns */}
                    <td colSpan={2} />
                    {/* Total Amount */}
                    <td className="px-6 py-3.5 text-right">
                      {pr.total_amount !== undefined ? (
                        <span className="text-slate-900 text-sm font-bold tabular-nums">
                          {fmt(pr.total_amount)}
                        </span>
                      ) : (
                        <span className="text-slate-800 text-sm font-bold tabular-nums">
                          {fmt(items.reduce((s, i) => s + Number(i.amount || 0), 0))}
                        </span>
                      )}
                    </td>
                    <td />
                  </tr>
                </tfoot>

              </table>
            </div>
          )}

        </div>

      </div>
    </div>
  )
}