// import { useEffect, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { api } from "../lib/api"

// export default function SalesReturnDetailsPage() {

//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [data, setData] = useState<any>(null)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     load()
//   }, [])

//   const load = async () => {
//     try {
//       const res = await api.get(`/sales-returns/${id}`)
//       setData(res.data)
//     } catch (err) {
//       console.error("Failed to load sales return")
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading) return <div className="p-6">Loading...</div>
//   if (!data) return <div className="p-6">Sales Return Not Found</div>

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">

//       <div className="bg-white p-8 rounded-2xl shadow-lg">

//         {/* HEADER */}
//         <div className="flex justify-between items-center mb-6">

//           <h2 className="text-2xl font-bold text-indigo-700">
//             Sales Return Details
//           </h2>

//           <button
//             onClick={() => navigate(-1)}
//             className="bg-gray-200 px-4 py-2 rounded"
//           >
//             Back
//           </button>
//         </div>

//         {/* BASIC INFO */}
//         <div className="grid md:grid-cols-2 gap-6 mb-8">

//           <div className="space-y-2">
//             <p><b>Return No:</b> {data.return_no}</p>
//             <p><b>Date:</b> {new Date(data.return_date).toLocaleString()}</p>
//             <p><b>Invoice ID:</b> {data.sales_order_id}</p>
//             <p><b>Customer ID:</b> {data.customer_id}</p>
//             <p><b>Status:</b> {data.status}</p>
//           </div>

//           <div className="text-right space-y-1">
//             <p><b>Subtotal:</b> ₹{data.subtotal?.toFixed(2)}</p>
//             <p><b>Discount:</b> ₹{data.discount_total?.toFixed(2)}</p>
//             <p><b>CGST:</b> ₹{data.cgst_total?.toFixed(2)}</p>
//             <p><b>SGST:</b> ₹{data.sgst_total?.toFixed(2)}</p>
//             <p className="text-lg font-bold">
//               Grand Total: ₹{data.grand_total?.toFixed(2)}
//             </p>
//           </div>

//         </div>

//         {/* ITEMS TABLE */}
//         <div className="bg-white rounded-2xl shadow overflow-hidden">

//           <table className="w-full text-sm">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="p-4 text-left">Product</th>
//                 <th className="p-4 text-right">Qty</th>
//                 <th className="p-4 text-right">Price</th>
//                 <th className="p-4 text-right">Total</th>
//               </tr>
//             </thead>

//             <tbody>
//               {data.items?.map((item: any, index: number) => (
//                 <tr key={index} className="border-b">
//                   <td className="p-4">
//                     {item.product?.product}
//                   </td>
//                   <td className="p-4 text-right">
//                     {item.quantity}
//                   </td>
//                   <td className="p-4 text-right">
//                     ₹{item.price}
//                   </td>
//                   <td className="p-4 text-right font-semibold">
//                     ₹{(
//                       (item.taxable_amount || 0) +
//                       (item.cgst_amount || 0) +
//                       (item.sgst_amount || 0)
//                     ).toFixed(2)}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>

//           </table>
//         </div>

//       </div>
//     </div>
//   )
// }






// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"

// export default function SalesReturnsPage() {
//   const [returns, setReturns] = useState<any[]>([])
//   const navigate = useNavigate()

//   useEffect(() => {
//     const fetchSalesReturns = async () => {
//       try {
//         const res = await api.get("/sales-returns")
//         setReturns(Array.isArray(res.data) ? res.data : [])
//       } catch (error) {
//         console.error("Failed to load sales returns", error)
//         alert("Failed to load sales returns")
//       }
//     }

//     fetchSalesReturns()
//   }, [])

//   return (
//     <div>
//       {/* HEADER */}
//       <div className="flex justify-between mb-4">
//         <h1 className="text-2xl font-bold">Sales Returns 10</h1>
//       </div>

//       {/* TABLE */}
//       <table className="w-full border">
//         <thead className="bg-indigo-600 text-white">
//           <tr>
//             <th className="p-2 text-left">SR No</th>
//             <th className="p-2 text-left">Customer</th>
//             <th className="p-2 text-left">Order ID</th>
//             <th className="p-2 text-left">Date</th>
//             <th className="p-2 text-left">Status</th>
//           </tr>
//         </thead>

//         <tbody>
//           {returns.length === 0 && (
//             <tr>
//               <td colSpan={5} className="text-center p-4">
//                 No sales returns found
//               </td>
//             </tr>
//           )}

//           {returns.map(sr => (
//             <tr key={sr.id} className="border-t hover:bg-gray-50">
              
//               {/* CLICKABLE SR NO */}
//               <td
//                 className="p-2 text-indigo-600 underline cursor-pointer"
//                 onClick={() => navigate(`/sales-returns/${sr.id}`)}
//               >
//                 {sr.return_no}
//               </td>

//               <td className="p-2">{sr.customer_name}</td>
//               <td className="p-2">{sr.sales_order_id}</td>
//               <td className="p-2">
//                 {new Date(sr.created_at).toLocaleString()}
//               </td>

//               <td className="p-2">
//                 <span className="bg-yellow-100 px-2 py-1 rounded text-sm">
//                   {sr.status}
//                 </span>
//               </td>

//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )
// }























// import { useEffect, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { api } from "../lib/api"

// export default function SalesReturnDetailsPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [sr, setSr] = useState<any>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")

//   useEffect(() => {
//     if (!id) return

//     api
//       .get(`/sales-returns/${id}`)
//       .then(res => {
//         setSr(res.data)
//         setLoading(false)
//       })
//       .catch(() => {
//         setError("Failed to load sales return")
//         setLoading(false)
//       })
//   }, [id])

//   if (loading) return <p>Loading...</p>
//   if (error) return <p className="text-red-600">{error}</p>
//   if (!sr) return <p>No data found</p>

//   const statusColor =
//     sr.status === "CREATED"
//       ? "bg-yellow-100 text-yellow-800"
//       : "bg-green-100 text-green-800"

//   return (
//     <div>
//       {/* HEADER */}
//       <div className="flex justify-between mb-6">
//         <h1 className="text-2xl font-bold">
//           Sales Return — {sr.sr_no}
//         </h1>

//         <button
//           onClick={() => navigate(-1)}
//           className="bg-indigo-600 text-white px-4 py-2 rounded"
//         >
//           Back
//         </button>
//       </div>

//       {/* SUMMARY */}
//       <div className="bg-white p-6 rounded shadow mb-8 space-y-2">
//         <p>
//           <b>Status:</b>{" "}
//           <span className={`px-3 py-1 rounded ${statusColor}`}>
//             {sr.status}
//           </span>
//         </p>

//         <p>
//           <b>Customer:</b> {sr.customer_name}
//         </p>

//         <p>
//           <b>Sales Order ID:</b> {sr.sales_order_id}
//         </p>

//         <p>
//           <b>Date:</b>{" "}
//           {new Date(sr.created_at).toLocaleString()}
//         </p>
//       </div>

//       {/* ITEMS */}
//       <h2 className="text-lg font-semibold mb-3">
//         Returned Items
//       </h2>

//       <div className="bg-white rounded shadow overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="p-3 text-left">Product</th>
//               <th className="p-3 text-left">Qty</th>
//               <th className="p-3 text-left">Reason</th>
//             </tr>
//           </thead>

//           <tbody>
//             {sr.items?.map((item: any) => (
//               <tr key={item.product_id} className="border-t">
//                 <td className="p-3">{item.product_name}</td>
//                 <td className="p-3">
//                   <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-medium">
//                     {item.quantity}
//                   </span>
//                 </td>

//                 <td className="p-3">
//                   <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded text-sm font-medium">
//                     {item.reason}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }












// import { useEffect, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"

// export default function SalesReturnDetailsPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [sr, setSr] = useState<any>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")
//   const [receiving, setReceiving] = useState(false)

//   useEffect(() => {
//     if (!id) return

//     api
//       .get(`/sales-returns/${id}`)
//       .then(res => {
//         setSr(res.data)
//         setLoading(false)
//       })
//       .catch(() => {
//         setError("Failed to load sales return")
//         setLoading(false)
//       })
//   }, [id])

//   /* ================= RECEIVE STOCK ================= */

//   const receiveStock = async () => {
//     if (receiving) return

//     try {
//       setReceiving(true)

//       await api.post(`/sales-returns/${id}/receive`)

//       toast.success("Stock Updated ✅")

//       // ✅ Update UI instantly
//       setSr((prev: any) => ({
//         ...prev,
//         status: "RECEIVED",
//         received_at: new Date().toISOString()
//       }))

//     } catch (err: any) {
//       toast.error(err.response?.data?.detail || "Failed")
//     } finally {
//       setReceiving(false)
//     }
//   }

//   if (loading) return <p>Loading...</p>
//   if (error) return <p className="text-red-600">{error}</p>
//   if (!sr) return <p>No data found</p>

//   const statusColor =
//     sr.status === "CREATED"
//       ? "bg-yellow-100 text-yellow-800"
//       : "bg-green-100 text-green-800"

//   return (
//     <div>
//       {/* HEADER */}
//       <div className="flex justify-between mb-6 items-center">
//         <h1 className="text-2xl font-bold">
//           Sales Return — {sr.return_no}
//         </h1>

//         <div className="flex gap-3">
//           {/* 🔥 RECEIVE BUTTON */}
//           {sr.status === "CREATED" && (
//             <button
//               onClick={receiveStock}
//               disabled={receiving}
//               className={`px-4 py-2 rounded text-white ${
//                 receiving
//                   ? "bg-gray-400 cursor-not-allowed"
//                   : "bg-green-600 hover:bg-green-700"
//               }`}
//             >
//               {receiving ? "Receiving..." : "Receive Stock"}
//             </button>
//           )}

//           <button
//             onClick={() => navigate(-1)}
//             className="bg-indigo-600 text-white px-4 py-2 rounded"
//           >
//             Back
//           </button>
//         </div>
//       </div>

//       {/* SUMMARY */}
//       <div className="bg-white p-6 rounded shadow mb-8 space-y-2">
//         <p>
//           <b>Status:</b>{" "}
//           <span className={`px-3 py-1 rounded ${statusColor}`}>
//             {sr.status}
//           </span>
//         </p>

//         <p>
//           <b>Customer:</b> {sr.customer_name}
//         </p>

//         <p>
//           <b>Sales Order ID:</b> {sr.sales_order_id}
//         </p>

//         <p>
//           <b>Date:</b>{" "}
//           {new Date(sr.created_at).toLocaleString()}
//         </p>

//         {/* 🔥 RECEIVED TIME */}
//         {sr.received_at && (
//           <p>
//             <b>Received At:</b>{" "}
//             {new Date(sr.received_at).toLocaleString()}
//           </p>
//         )}
//       </div>

//       {/* ITEMS */}
//       <h2 className="text-lg font-semibold mb-3">
//         Returned Items
//       </h2>

//       <div className="bg-white rounded shadow overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="p-3 text-left">Product</th>
//               <th className="p-3 text-left">Qty</th>
//               <th className="p-3 text-left">Reason</th>
//             </tr>
//           </thead>

//           <tbody>
//             {sr.items?.map((item: any) => (
//               <tr key={item.product_id} className="border-t">
//                 <td className="p-3">{item.product_name}</td>

//                 <td className="p-3">
//                   <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-medium">
//                     {item.quantity}
//                   </span>
//                 </td>

//                 <td className="p-3">
//                   <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded text-sm font-medium">
//                     {item.reason}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }




// import { useEffect, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"
// import {
//   ArrowLeft,
//   FileDown,
//   ChevronRight,
//   RotateCcw,
//   Package,
//   Hash,
//   User,
//   ShoppingBag,
//   CalendarDays,
//   CheckCircle2,
//   Layers,
//   Clock,
//   XCircle,
//   AlertCircle,
//   BoxSelect,
//   PackageCheck,
// } from "lucide-react"

// /* =====================================================
//    TYPES
// ===================================================== */

// interface ReturnItem {
//   product_id?: string | number
//   product_name?: string
//   quantity?: number
//   reason?: string
// }

// interface SalesReturn {
//   id?: string | number
//   return_no?: string
//   customer_name?: string
//   sales_order_id?: string | number
//   status?: string
//   created_at?: string
//   received_at?: string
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
//   RECEIVED: {
//     label: "Received",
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
//   DAMAGE:   "bg-rose-50   text-rose-700   border-rose-200",
//   DAMAGED:  "bg-rose-50   text-rose-700   border-rose-200",
//   EXPIR:    "bg-orange-50 text-orange-700 border-orange-200",
//   WRONG:    "bg-violet-50 text-violet-700 border-violet-200",
//   UNSOLD:   "bg-sky-50    text-sky-700    border-sky-200",
// }

// const reasonStyle = (r?: string) => {
//   const key = Object.keys(REASON_PALETTE).find((k) =>
//     (r || "").toUpperCase().includes(k)
//   )
//   return REASON_PALETTE[key || ""] || "bg-slate-50 text-slate-600 border-slate-200"
// }

// /* =====================================================
//    INFO ROW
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

// export default function SalesReturnDetailsPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [sr, setSr] = useState<SalesReturn | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")
//   const [receiving, setReceiving] = useState(false)

//   useEffect(() => {
//     if (!id) return
//     api
//       .get(`/sales-returns/${id}`)
//       .then((res) => {
//         setSr(res.data)
//         setLoading(false)
//       })
//       .catch(() => {
//         setError("Failed to load sales return")
//         setLoading(false)
//       })
//   }, [id])

//   /* ── RECEIVE STOCK ── */
//   const receiveStock = async () => {
//     if (receiving) return
//     setReceiving(true)
//     try {
//       await api.post(`/sales-returns/${id}/receive`)
//       toast.success("Stock Updated ✅")
//       setSr((prev) =>
//         prev
//           ? { ...prev, status: "RECEIVED", received_at: new Date().toISOString() }
//           : prev
//       )
//     } catch (err: any) {
//       toast.error(err.response?.data?.detail || "Failed to receive stock")
//     } finally {
//       setReceiving(false)
//     }
//   }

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
//           Loading sales return…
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
//   if (!sr) {
//     return (
//       <div
//         className="min-h-[300px] flex items-center justify-center p-6"
//         style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
//       >
//         <div className="max-w-md w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">
//           <BoxSelect className="text-slate-300 mx-auto mb-3" size={36} />
//           <p className="text-slate-500 font-medium">No sales return found</p>
//         </div>
//       </div>
//     )
//   }

//   /* ── DATA ── */
//   const items = sr.items || []
//   const totalQty = items.reduce((s, item) => s + Number(item.quantity || 0), 0)
//   const status = getStatus(sr.status)
//   const StatusIcon = status.icon
//   const returnNo = sr.return_no || `SR-${sr.id || "—"}`

//   return (
//     <div
//       className="min-h-screen bg-[#f8f9fc] pb-16"
//       style={{ fontFamily: "'DM Sans', 'Sora', sans-serif" }}
//     >
//       {/* Top accent strip */}
//       <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400" />

//       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">

//         {/* ── BREADCRUMB ── */}
//         <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
//           <span
//             className="hover:text-indigo-600 cursor-pointer transition-colors"
//             onClick={() => navigate(-1)}
//           >
//             Sales Returns
//           </span>
//           <ChevronRight size={13} />
//           <span className="text-slate-600">{returnNo}</span>
//         </div>

//         {/* ── HERO HEADER ── */}
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

//           <div className="flex items-center gap-4">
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
//                 Sales Return · {items.length} item{items.length !== 1 ? "s" : ""}
//               </p>
//             </div>
//           </div>

//           {/* Action buttons */}
//           <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">

//             {/* RECEIVE STOCK */}
//             {sr.status === "CREATED" && (
//               <button
//                 onClick={receiveStock}
//                 disabled={receiving}
//                 className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.97] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow shadow-emerald-200 transition-all"
//               >
//                 {receiving ? (
//                   <>
//                     <RotateCcw size={15} className="animate-spin" />
//                     Receiving…
//                   </>
//                 ) : (
//                   <>
//                     <PackageCheck size={15} />
//                     Receive Stock
//                   </>
//                 )}
//               </button>
//             )}

//             {/* PDF */}
//             <button
//               onClick={() =>
//                 window.open(
//                   `${import.meta.env.VITE_API_URL}/sales-returns/${id}/pdf`,
//                   "_blank"
//                 )
//               }
//               className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 active:scale-[0.97] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow transition-all"
//             >
//               <FileDown size={15} />
//               Download PDF
//             </button>

//             {/* BACK */}
//             <button
//               onClick={() => navigate(-1)}
//               className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 active:scale-[0.97] text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm transition-all"
//             >
//               <ArrowLeft size={15} />
//               Back
//             </button>

//           </div>
//         </div>

//         {/* ── SUMMARY STAT CARDS ── */}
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

//           {/* Total Qty */}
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
//               icon={User}
//               label="Customer"
//               value={sr.customer_name || "Not available"}
//             />

//             <InfoRow
//               icon={ShoppingBag}
//               label="Sales Order ID"
//               value={sr.sales_order_id || "—"}
//             />

//             <InfoRow
//               icon={CalendarDays}
//               label="Created At"
//               value={
//                 sr.created_at
//                   ? new Date(sr.created_at).toLocaleString("en-IN", {
//                       day: "2-digit",
//                       month: "short",
//                       year: "numeric",
//                       hour: "2-digit",
//                       minute: "2-digit",
//                     })
//                   : "Not available"
//               }
//             />

//             {sr.received_at && (
//               <InfoRow
//                 icon={PackageCheck}
//                 label="Received At"
//                 value={new Date(sr.received_at).toLocaleString("en-IN", {
//                   day: "2-digit",
//                   month: "short",
//                   year: "numeric",
//                   hour: "2-digit",
//                   minute: "2-digit",
//                 })}
//               />
//             )}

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
//               <table className="w-full min-w-[520px]">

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
//                           {item.product_name || "Product not available"}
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
//                           {item.quantity || 0}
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















"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { api } from "../lib/api"
import toast from "react-hot-toast"

import {
  ArrowLeft,
  FileDown,
  ChevronRight,
  RotateCcw,
  Package,
  Hash,
  User,
  ShoppingBag,
  CalendarDays,
  CheckCircle2,
  Layers,
  Clock,
  XCircle,
  AlertCircle,
  BoxSelect,
  PackageCheck,
  IndianRupee,
} from "lucide-react"

// =====================================================
// TYPES
// =====================================================

interface ReturnItem {
  id?: number
  order_item_id?: number
  product_id?: number
  product_name?: string

  quantity?: number

  return_condition?: string
  reason?: string

  price?: number
  discount_percent?: number
  discount_amount?: number

  taxable_amount?: number

  cgst_percent?: number
  sgst_percent?: number

  cgst_amount?: number
  sgst_amount?: number
}

interface SalesReturn {
  id?: number
  return_no?: string

  customer_id?: number
  customer_name?: string

  sales_order_id?: number

  status?: string

  subtotal?: number
  discount_total?: number

  cgst_total?: number
  sgst_total?: number

  grand_total?: number

  reason?: string

  created_at?: string
  received_at?: string

  items?: ReturnItem[]
}

// =====================================================
// STATUS CONFIG
// =====================================================

const STATUS_CONFIG: Record<
  string,
  {
    label: string
    icon: React.ElementType
    dot: string
    badge: string
    text: string
  }
> = {
  CREATED: {
    label: "Created",
    icon: Clock,
    dot: "#f59e0b",
    badge:
      "bg-amber-50 border border-amber-200",
    text: "text-amber-700",
  },

  RECEIVED: {
    label: "Received",
    icon: CheckCircle2,
    dot: "#10b981",
    badge:
      "bg-emerald-50 border border-emerald-200",
    text: "text-emerald-700",
  },

  CANCELLED: {
    label: "Cancelled",
    icon: XCircle,
    dot: "#ef4444",
    badge:
      "bg-red-50 border border-red-200",
    text: "text-red-700",
  },
}

const getStatus = (status?: string) =>
  STATUS_CONFIG[status || ""] || {
    label: status || "Unknown",
    icon: AlertCircle,
    dot: "#94a3b8",
    badge:
      "bg-slate-50 border border-slate-200",
    text: "text-slate-600",
  }

// =====================================================
// CONDITION COLORS
// =====================================================

const CONDITION_PALETTE: Record<
  string,
  string
> = {
  GOOD:
    "bg-emerald-50 text-emerald-700 border-emerald-200",

  DAMAGED:
    "bg-rose-50 text-rose-700 border-rose-200",

  EXPIRED:
    "bg-orange-50 text-orange-700 border-orange-200",

  WRONG_PRODUCT:
    "bg-violet-50 text-violet-700 border-violet-200",

  QUALITY_ISSUE:
    "bg-yellow-50 text-yellow-700 border-yellow-200",

  OTHER:
    "bg-slate-50 text-slate-600 border-slate-200",
}

const conditionStyle = (
  condition?: string
) => {
  const key = String(
    condition || "GOOD"
  ).toUpperCase()

  return (
    CONDITION_PALETTE[key] ||
    "bg-slate-50 text-slate-600 border-slate-200"
  )
}

// =====================================================
// REASON COLORS
// =====================================================

const REASON_PALETTE: Record<
  string,
  string
> = {
  DAMAGED:
    "bg-rose-50 text-rose-700 border-rose-200",

  EXPIRED:
    "bg-orange-50 text-orange-700 border-orange-200",

  WRONG_PRODUCT:
    "bg-violet-50 text-violet-700 border-violet-200",

  QUALITY_ISSUE:
    "bg-yellow-50 text-yellow-700 border-yellow-200",

  OTHER:
    "bg-slate-50 text-slate-600 border-slate-200",
}

const reasonStyle = (
  reason?: string
) => {
  const key = String(
    reason || ""
  ).toUpperCase()

  return (
    REASON_PALETTE[key] ||
    "bg-slate-50 text-slate-600 border-slate-200"
  )
}

// =====================================================
// FORMAT MONEY
// =====================================================

const formatMoney = (
  value?: number
) => {
  return Number(
    value || 0
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

// =====================================================
// INFO ROW
// =====================================================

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

      <Icon
        size={16}
        className="text-slate-500 group-hover:text-indigo-500 transition-colors"
      />

    </div>

    <div className="min-w-0">

      <p className="text-[11px] uppercase tracking-widest font-semibold text-slate-400 mb-0.5">
        {label}
      </p>

      <p
        className={`font-semibold leading-snug ${
          accent
            ? "text-2xl text-indigo-600"
            : "text-[15px] text-slate-800"
        }`}
      >
        {value}
      </p>

    </div>

  </div>
)

// =====================================================
// PAGE
// =====================================================

export default function SalesReturnDetailsPage() {

  const { id } = useParams()

  const navigate = useNavigate()

  const [sr, setSr] =
    useState<SalesReturn | null>(
      null
    )

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState("")

  const [receiving, setReceiving] =
    useState(false)

  // ===================================================
  // LOAD SALES RETURN
  // ===================================================

  useEffect(() => {

    if (!id) {
      setError(
        "Sales Return ID is missing."
      )

      setLoading(false)

      return
    }

    setLoading(true)

    api
      .get(
        `/sales-returns/${id}`
      )
      .then((response) => {

        setSr(response.data)

        setError("")

      })
      .catch((err) => {

        console.error(
          "Failed to load sales return:",
          err
        )

        setError(
          err?.response?.data?.detail ||
            "Failed to load sales return."
        )

      })
      .finally(() => {

        setLoading(false)

      })

  }, [id])

  // ===================================================
  // RECEIVE STOCK
  // ===================================================

  const receiveStock = async () => {

    if (!id || receiving) {
      return
    }

    if (
      sr?.status ===
      "RECEIVED"
    ) {
      toast.error(
        "Sales Return is already received."
      )

      return
    }

    setReceiving(true)

    try {

      const response =
        await api.post(
          `/sales-returns/${id}/receive`
        )

      toast.success(
        response?.data?.message ||
          "Stock received successfully."
      )

      // -----------------------------------------------
      // Reload exact backend state
      // -----------------------------------------------

      const refreshed =
        await api.get(
          `/sales-returns/${id}`
        )

      setSr(
        refreshed.data
      )

    } catch (err: any) {

      console.error(
        "Failed to receive stock:",
        err
      )

      toast.error(
        err?.response?.data?.detail ||
          "Failed to receive stock."
      )

    } finally {

      setReceiving(false)

    }
  }

  // ===================================================
  // LOADING
  // ===================================================

  if (loading) {

    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-4"
        style={{
          fontFamily:
            "'DM Sans', 'Sora', sans-serif",
        }}
      >

        <div className="relative w-14 h-14">

          <div className="absolute inset-0 rounded-2xl bg-indigo-100 animate-pulse" />

          <div className="absolute inset-0 flex items-center justify-center">

            <RotateCcw
              size={24}
              className="text-indigo-500 animate-spin"
            />

          </div>

        </div>

        <p className="text-slate-500 text-sm font-medium tracking-wide">
          Loading sales return…
        </p>

      </div>
    )
  }

  // ===================================================
  // ERROR
  // ===================================================

  if (error) {

    return (
      <div
        className="min-h-[300px] flex items-center justify-center p-6"
        style={{
          fontFamily:
            "'DM Sans', 'Sora', sans-serif",
        }}
      >

        <div className="max-w-md w-full bg-red-50 border border-red-200 rounded-2xl p-6 flex gap-4 items-start">

          <XCircle
            className="text-red-500 mt-0.5 flex-shrink-0"
            size={20}
          />

          <div>

            <p className="font-semibold text-red-700 mb-1">
              Failed to load
            </p>

            <p className="text-sm text-red-600">
              {error}
            </p>

          </div>

        </div>

      </div>
    )
  }

  // ===================================================
  // NO DATA
  // ===================================================

  if (!sr) {

    return (
      <div
        className="min-h-[300px] flex items-center justify-center p-6"
        style={{
          fontFamily:
            "'DM Sans', 'Sora', sans-serif",
        }}
      >

        <div className="max-w-md w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">

          <BoxSelect
            className="text-slate-300 mx-auto mb-3"
            size={36}
          />

          <p className="text-slate-500 font-medium">
            No sales return found
          </p>

        </div>

      </div>
    )
  }

  // ===================================================
  // DATA
  // ===================================================

  const items =
    sr.items || []

  const totalQty =
    items.reduce(
      (sum, item) =>
        sum +
        Number(
          item.quantity || 0
        ),
      0
    )

  const status =
    getStatus(
      sr.status
    )

  const StatusIcon =
    status.icon

  const returnNo =
    sr.return_no ||
    `SR-${sr.id || "—"}`

  // ===================================================
  // RENDER
  // ===================================================

  return (

    <div
      className="min-h-screen bg-[#f8f9fc] pb-16"
      style={{
        fontFamily:
          "'DM Sans', 'Sora', sans-serif",
      }}
    >

      {/* =================================================
          TOP ACCENT
      ================================================= */}

      <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">

        {/* =================================================
            BREADCRUMB
        ================================================= */}

        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">

          <span
            className="hover:text-indigo-600 cursor-pointer transition-colors"
            onClick={() =>
              navigate(
                "/sales-returns"
              )
            }
          >
            Sales Returns
          </span>

          <ChevronRight
            size={13}
          />

          <span className="text-slate-600">
            {returnNo}
          </span>

        </div>

        {/* =================================================
            HERO HEADER
        ================================================= */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-200 flex-shrink-0">

              <RotateCcw
                size={26}
                className="text-white"
              />

            </div>

            <div>

              <div className="flex items-center gap-3 flex-wrap">

                <h1
                  className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
                  style={{
                    fontFamily:
                      "'Sora', sans-serif",
                  }}
                >
                  {returnNo}
                </h1>

                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${status.badge} ${status.text}`}
                >

                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background:
                        status.dot,
                    }}
                  />

                  {status.label}

                </span>

              </div>

              <p className="text-slate-400 text-sm mt-0.5">
                Sales Return ·{" "}
                {items.length}{" "}
                {items.length ===
                1
                  ? "item"
                  : "items"}
              </p>

            </div>

          </div>

          {/* =================================================
              ACTIONS
          ================================================= */}

          <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">

            {/* RECEIVE STOCK */}

            {sr.status ===
              "CREATED" && (

              <button
                onClick={
                  receiveStock
                }
                disabled={
                  receiving
                }
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow shadow-emerald-200 transition-all"
              >

                {receiving ? (

                  <>
                    <RotateCcw
                      size={15}
                      className="animate-spin"
                    />

                    Receiving…
                  </>

                ) : (

                  <>
                    <PackageCheck
                      size={15}
                    />

                    Receive Stock
                  </>

                )}

              </button>

            )}

            {/* PDF */}

            <button
              onClick={() =>
                window.open(
                  `${import.meta.env.VITE_API_URL}/sales-returns/${id}/pdf`,
                  "_blank"
                )
              }
              className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow transition-all"
            >

              <FileDown
                size={15}
              />

              Download PDF

            </button>

            {/* BACK */}

            <button
              onClick={() =>
                navigate(
                  "/sales-returns"
                )
              }
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm transition-all"
            >

              <ArrowLeft
                size={15}
              />

              Back

            </button>

          </div>

        </div>

        {/* =================================================
            SUMMARY CARDS
        ================================================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* TOTAL ITEMS */}

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">

            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">

              <Layers
                size={18}
                className="text-indigo-500"
              />

            </div>

            <div>

              <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
                Total Items
              </p>

              <p className="text-2xl font-bold text-slate-800">
                {items.length}
              </p>

            </div>

          </div>

          {/* TOTAL QTY */}

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">

            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center">

              <Package
                size={18}
                className="text-violet-500"
              />

            </div>

            <div>

              <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
                Total Qty Returned
              </p>

              <p className="text-2xl font-bold text-violet-600">
                {totalQty}
              </p>

            </div>

          </div>

          {/* GRAND TOTAL */}

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">

            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">

              <IndianRupee
                size={18}
                className="text-emerald-500"
              />

            </div>

            <div>

              <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
                Return Value
              </p>

              <p className="text-xl font-bold text-emerald-600">
                ₹{formatMoney(
                  sr.grand_total
                )}
              </p>

            </div>

          </div>

          {/* STATUS */}

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center gap-4">

            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background:
                  status.dot +
                  "18",
              }}
            >

              <StatusIcon
                size={18}
                style={{
                  color:
                    status.dot,
                }}
              />

            </div>

            <div>

              <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
                Current Status
              </p>

              <p
                className="text-lg font-bold"
                style={{
                  color:
                    status.dot,
                }}
              >
                {status.label}
              </p>

            </div>

          </div>

        </div>

        {/* =================================================
            RETURN INFORMATION
        ================================================= */}

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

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
              icon={User}
              label="Customer"
              value={
                sr.customer_name ||
                "Not available"
              }
            />

            <InfoRow
              icon={ShoppingBag}
              label="Sales Order ID"
              value={
                sr.sales_order_id ||
                "—"
              }
            />

            <InfoRow
              icon={CalendarDays}
              label="Created At"
              value={
                sr.created_at
                  ? new Date(
                      sr.created_at
                    ).toLocaleString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )
                  : "Not available"
              }
            />

            {sr.received_at && (

              <InfoRow
                icon={PackageCheck}
                label="Received At"
                value={new Date(
                  sr.received_at
                ).toLocaleString(
                  "en-IN",
                  {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }
                )}
              />

            )}

            <InfoRow
              icon={Layers}
              label="Total Qty Returned"
              value={totalQty}
              accent
            />

          </div>

        </div>

        {/* =================================================
            FINANCIAL SUMMARY
        ================================================= */}

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

          <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">

            <div className="w-1 h-5 rounded-full bg-emerald-500" />

            <h2 className="text-[13px] font-bold text-slate-700 uppercase tracking-widest">
              Financial Summary
            </h2>

          </div>

          <div className="p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">

            <div>
              <p className="text-xs text-slate-400">
                Subtotal
              </p>

              <p className="mt-1 text-lg font-bold text-slate-800">
                ₹
                {formatMoney(
                  sr.subtotal
                )}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Discount
              </p>

              <p className="mt-1 text-lg font-bold text-slate-800">
                ₹
                {formatMoney(
                  sr.discount_total
                )}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                CGST
              </p>

              <p className="mt-1 text-lg font-bold text-slate-800">
                ₹
                {formatMoney(
                  sr.cgst_total
                )}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                SGST
              </p>

              <p className="mt-1 text-lg font-bold text-slate-800">
                ₹
                {formatMoney(
                  sr.sgst_total
                )}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Grand Total
              </p>

              <p className="mt-1 text-xl font-bold text-indigo-600">
                ₹
                {formatMoney(
                  sr.grand_total
                )}
              </p>
            </div>

          </div>

        </div>

        {/* =================================================
            HEADER REASON
        ================================================= */}

        {sr.reason && (

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">

              <div className="w-1 h-5 rounded-full bg-amber-500" />

              <h2 className="text-[13px] font-bold text-slate-700 uppercase tracking-widest">
                Return Reason
              </h2>

            </div>

            <div className="p-6">

              <p className="text-sm text-slate-700">
                {sr.reason}
              </p>

            </div>

          </div>

        )}

        {/* =================================================
            RETURNED ITEMS
        ================================================= */}

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">

            <div className="flex items-center gap-2">

              <div className="w-1 h-5 rounded-full bg-violet-500" />

              <h2 className="text-[13px] font-bold text-slate-700 uppercase tracking-widest">
                Returned Items
              </h2>

            </div>

            <span className="bg-slate-100 text-slate-500 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {items.length}{" "}
              {items.length ===
              1
                ? "item"
                : "items"}
            </span>

          </div>

          {items.length ===
          0 ? (

            <div className="flex flex-col items-center justify-center py-16 gap-3">

              <BoxSelect
                className="text-slate-200"
                size={40}
              />

              <p className="text-slate-400 text-sm font-medium">
                No returned items found
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[1100px]">

                <thead>

                  <tr className="bg-slate-50 border-b border-slate-100">

                    <th className="px-5 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      #
                    </th>

                    <th className="px-5 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      Product
                    </th>

                    <th className="px-5 py-3.5 text-center text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      Qty
                    </th>

                    <th className="px-5 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      Condition
                    </th>

                    <th className="px-5 py-3.5 text-left text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      Reason
                    </th>

                    <th className="px-5 py-3.5 text-right text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      Price
                    </th>

                    <th className="px-5 py-3.5 text-right text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      Discount
                    </th>

                    <th className="px-5 py-3.5 text-right text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      Taxable
                    </th>

                    <th className="px-5 py-3.5 text-right text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      CGST
                    </th>

                    <th className="px-5 py-3.5 text-right text-[11px] uppercase tracking-widest font-bold text-slate-400">
                      SGST
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {items.map(
                    (
                      item,
                      index
                    ) => (

                      <tr
                        key={
                          item.id ||
                          `${item.order_item_id}-${index}`
                        }
                        className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors"
                      >

                        {/* # */}

                        <td className="px-5 py-4">

                          <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-500 text-xs font-bold flex items-center justify-center">

                            {index + 1}

                          </span>

                        </td>

                        {/* PRODUCT */}

                        <td className="px-5 py-4">

                          <p className="font-semibold text-slate-800 text-sm">

                            {
                              item.product_name ||
                              "Product not available"
                            }

                          </p>

                          <div className="mt-1 space-y-0.5">

                            {item.product_id && (
                              <p className="text-[11px] text-slate-400 font-mono">
                                Product ID:{" "}
                                {
                                  item.product_id
                                }
                              </p>
                            )}

                            {item.order_item_id && (
                              <p className="text-[11px] text-slate-400 font-mono">
                                Order Item:{" "}
                                {
                                  item.order_item_id
                                }
                              </p>
                            )}

                          </div>

                        </td>

                        {/* QTY */}

                        <td className="px-5 py-4 text-center">

                          <span className="inline-flex items-center justify-center min-w-[48px] px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-bold tabular-nums">

                            {
                              item.quantity ||
                              0
                            }

                          </span>

                        </td>

                        {/* CONDITION */}

                        <td className="px-5 py-4">

                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold ${conditionStyle(
                              item.return_condition
                            )}`}
                          >

                            <Package
                              size={11}
                            />

                            {
                              item.return_condition ||
                              "GOOD"
                            }

                          </span>

                        </td>

                        {/* REASON */}

                        <td className="px-5 py-4">

                          {item.reason ? (

                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold ${reasonStyle(
                                item.reason
                              )}`}
                            >

                              <AlertCircle
                                size={11}
                              />

                              {
                                item.reason
                              }

                            </span>

                          ) : (

                            <span className="text-slate-300 text-sm">
                              —
                            </span>

                          )}

                        </td>

                        {/* PRICE */}

                        <td className="px-5 py-4 text-right">

                          <span className="text-sm font-medium text-slate-700">

                            ₹
                            {formatMoney(
                              item.price
                            )}

                          </span>

                        </td>

                        {/* DISCOUNT */}

                        <td className="px-5 py-4 text-right">

                          <div className="text-sm text-slate-700">

                            ₹
                            {formatMoney(
                              item.discount_amount
                            )}

                          </div>

                          {Number(
                            item.discount_percent ||
                              0
                          ) > 0 && (

                            <div className="text-[11px] text-slate-400">

                              {
                                item.discount_percent
                              }
                              %

                            </div>

                          )}

                        </td>

                        {/* TAXABLE */}

                        <td className="px-5 py-4 text-right">

                          <span className="text-sm font-semibold text-slate-700">

                            ₹
                            {formatMoney(
                              item.taxable_amount
                            )}

                          </span>

                        </td>

                        {/* CGST */}

                        <td className="px-5 py-4 text-right">

                          <div className="text-sm font-medium text-slate-700">

                            ₹
                            {formatMoney(
                              item.cgst_amount
                            )}

                          </div>

                          <div className="text-[11px] text-slate-400">

                            {
                              item.cgst_percent ||
                              0
                            }
                            %

                          </div>

                        </td>

                        {/* SGST */}

                        <td className="px-5 py-4 text-right">

                          <div className="text-sm font-medium text-slate-700">

                            ₹
                            {formatMoney(
                              item.sgst_amount
                            )}

                          </div>

                          <div className="text-[11px] text-slate-400">

                            {
                              item.sgst_percent ||
                              0
                            }
                            %

                          </div>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

                {/* =================================================
                    FOOTER
                ================================================= */}

                <tfoot>

                  <tr className="bg-slate-50 border-t-2 border-slate-200">

                    <td
                      colSpan={2}
                      className="px-5 py-4"
                    >

                      <span className="text-[11px] uppercase tracking-widest font-bold text-slate-400">
                        Totals
                      </span>

                    </td>

                    <td className="px-5 py-4 text-center">

                      <span className="inline-flex items-center justify-center min-w-[48px] px-3 py-1.5 rounded-xl bg-violet-100 border border-violet-200 text-violet-700 text-sm font-bold">

                        {totalQty}

                      </span>

                    </td>

                    <td colSpan={2} />

                    <td
                      colSpan={2}
                      className="px-5 py-4 text-right"
                    >

                      <span className="text-xs text-slate-400">
                        Taxable
                      </span>

                      <p className="font-bold text-slate-700">

                        ₹
                        {formatMoney(
                          items.reduce(
                            (
                              sum,
                              item
                            ) =>
                              sum +
                              Number(
                                item.taxable_amount ||
                                  0
                              ),
                            0
                          )
                        )}

                      </p>

                    </td>

                    <td className="px-5 py-4 text-right">

                      <span className="text-xs text-slate-400">
                        CGST
                      </span>

                      <p className="font-bold text-slate-700">

                        ₹
                        {formatMoney(
                          items.reduce(
                            (
                              sum,
                              item
                            ) =>
                              sum +
                              Number(
                                item.cgst_amount ||
                                  0
                              ),
                            0
                          )
                        )}

                      </p>

                    </td>

                    <td className="px-5 py-4 text-right">

                      <span className="text-xs text-slate-400">
                        SGST
                      </span>

                      <p className="font-bold text-slate-700">

                        ₹
                        {formatMoney(
                          items.reduce(
                            (
                              sum,
                              item
                            ) =>
                              sum +
                              Number(
                                item.sgst_amount ||
                                  0
                              ),
                            0
                          )
                        )}

                      </p>

                    </td>

                  </tr>

                </tfoot>

              </table>

            </div>

          )}

        </div>

        {/* =================================================
            BOTTOM TOTAL
        ================================================= */}

        <div className="flex justify-end">

          <div className="w-full sm:w-96 bg-white rounded-2xl border border-slate-100 shadow-sm p-5">

            <div className="flex justify-between py-2 text-sm">

              <span className="text-slate-500">
                Subtotal
              </span>

              <span className="font-medium text-slate-800">

                ₹
                {formatMoney(
                  sr.subtotal
                )}

              </span>

            </div>

            <div className="flex justify-between py-2 text-sm">

              <span className="text-slate-500">
                Discount
              </span>

              <span className="font-medium text-slate-800">

                ₹
                {formatMoney(
                  sr.discount_total
                )}

              </span>

            </div>

            <div className="flex justify-between py-2 text-sm">

              <span className="text-slate-500">
                CGST
              </span>

              <span className="font-medium text-slate-800">

                ₹
                {formatMoney(
                  sr.cgst_total
                )}

              </span>

            </div>

            <div className="flex justify-between py-2 text-sm">

              <span className="text-slate-500">
                SGST
              </span>

              <span className="font-medium text-slate-800">

                ₹
                {formatMoney(
                  sr.sgst_total
                )}

              </span>

            </div>

            <div className="mt-3 pt-3 border-t border-slate-200 flex justify-between items-center">

              <span className="font-bold text-slate-700">
                Grand Total
              </span>

              <span className="text-2xl font-bold text-indigo-600">

                ₹
                {formatMoney(
                  sr.grand_total
                )}

              </span>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}