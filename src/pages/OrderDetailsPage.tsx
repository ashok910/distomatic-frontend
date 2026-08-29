


// // v1



// // "use client"

// // import { useEffect, useState } from "react"
// // import { useNavigate, useParams } from "react-router-dom"
// // import { api } from "../lib/api"

// // /* ================= HELPERS ================= */

// // const formatDate = (date?: string) => {
// //   if (!date) return "-"
// //   const d = new Date(date)
// //   return isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-IN")
// // }

// // const formatMoney = (value?: number) => {
// //   if (typeof value !== "number") return "₹0.00"
// //   return `₹${value.toFixed(2)}`
// // }

// // /* ================= WORKFLOW ================= */

// // const workflowSteps = [
// //   "DRAFT",
// //   "RELEASED",
// //   "APPROVED",
// //   "INVOICED",
// //   "DISPATCHED",
// //   "DELIVERED",
// //   "PAID",
// //   "CLOSED",
// // ]

// // const getStatusColor = (status?: string) => {
// //   switch (status) {
// //     case "DRAFT":       return "bg-gray-200 text-gray-800"
// //     case "RELEASED":    return "bg-blue-100 text-blue-700"
// //     case "APPROVED":    return "bg-indigo-100 text-indigo-700"
// //     case "INVOICED":    return "bg-orange-100 text-orange-700"
// //     case "DISPATCHED":  return "bg-purple-100 text-purple-700"
// //     case "DELIVERED":   return "bg-teal-100 text-teal-700"
// //     case "PAID":        return "bg-green-100 text-green-700"
// //     case "REJECTED":    return "bg-red-100 text-red-700"
// //     case "CANCELLED":   return "bg-red-100 text-red-700"
// //     case "CLOSED":      return "bg-black text-white"
// //     default:            return "bg-gray-200 text-gray-700"
// //   }
// // }

// // /* ================= TYPES ================= */

// // interface OrderItem {
// //   product_name: string
// //   quantity: number
// //   price: number
// //   line_total: number
// //   uom?: string
// //   discount_percent?: number
// //   gst_percent?: number
// //   base_qty?: number
// // }

// // interface Order {
// //   id: number
// //   order_no: string
// //   customer_name: string
// //   status: string
// //   order_date?: string
// //   grand_total: number
// //   paid_amount?: number
// //   rejection_reason?: string
// //   invoice_id?: number
// //   invoice_no?: string
// //   invoiced_at?: string
// //   invoiced_by?: number
// //   dispatch_date?: string
// //   closed_at?: string
// //   items: OrderItem[]
// // }

// // /* ================= COMPONENT ================= */

// // export default function OrderDetailsPage() {
// //   const { id } = useParams()
// //   const navigate = useNavigate()

// //   const [order, setOrder] = useState<Order | null>(null)
// //   const [loading, setLoading] = useState(true)
// //   const [actionLoading, setActionLoading] = useState(false)

// //   const user = JSON.parse(localStorage.getItem("user") || "{}")
// //   const role = user?.role

// //   const isSales     = role === "SALES_AGENT"
// //   const isFinancial = role === "FINANCIAL_AGENT"
// //   const isOwner     = role === "OWNER_AGENT" || role === "OWNER"

// //   useEffect(() => { loadOrder() }, [id])

// //   const loadOrder = async () => {
// //     try {
// //       setLoading(true)
// //       const res = await api.get(`/orders/${id}`)
// //       setOrder(res.data)
// //     } catch (err: any) {
// //       alert(err?.response?.data?.detail || "Failed to load order")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   /* ================= ACTION HANDLER ================= */

// //   const changeStatus = async (action: string, payload?: any) => {
// //     try {
// //       setActionLoading(true)
// //       const res = await api.post(`/orders/${id}/${action}`, payload || {})
// //       console.log("SUCCESS:", res.data)
// //       await loadOrder()
// //     } catch (err: any) {
// //       console.log("ERROR FULL:", err.response)
// //       alert(err?.response?.data?.detail || "Action failed")
// //     } finally {
// //       setActionLoading(false)
// //     }
// //   }

// //   /* ================= ACTIONS ================= */

// //   const releaseOrder = () => {
// //     if (!confirm("Release this order?")) return
// //     changeStatus("release")
// //   }

// //   const approveOrder = () => {
// //     if (!confirm("Approve this order?")) return
// //     changeStatus("approve")
// //   }

// //   const rejectOrder = () => {
// //     const reason = prompt("Enter rejection reason")
// //     if (!reason) return
// //     changeStatus("reject", { reason })
// //   }

// //   const backToDraft = () => {
// //     if (!confirm("Move order back to draft?")) return
// //     changeStatus("back-to-draft")
// //   }

// //   const cancelOrder = () => {
// //     if (!confirm("Cancel this order? This cannot be undone.")) return
// //     changeStatus("cancel")
// //   }

// //   const generateInvoice = () => {
// //     navigate(`/invoices/new?orderId=${id}`)
// //   }

// //   const dispatchOrder = () => {
// //     if (!confirm("Mark this order as dispatched?")) return
// //     changeStatus("dispatch")
// //   }

// //   const deliverOrder = () => {
// //     if (!confirm("Mark this order as delivered?")) return
// //     changeStatus("deliver")
// //   }

// //   const goToPayment = () => {
// //     navigate(`/orders/payments?order_id=${id}`)
// //   }

// //   const closeOrder = () => {
// //     if (!confirm("Close this order?")) return
// //     changeStatus("close")
// //   }

// //   /* ================= RENDER ================= */

// //   if (loading) return <div className="p-6">Loading...</div>
// //   if (!order)  return <div className="p-6">Order not found</div>

// //   const paid      = order.paid_amount || 0
// //   const remaining = order.grand_total - paid
// //   const progress  = order.grand_total > 0 ? (paid / order.grand_total) * 100 : 0

// //   // REJECTED is treated as sitting at RELEASED step in the stepper
// //   const currentStepIndex =
// //     order.status === "REJECTED"
// //       ? workflowSteps.indexOf("RELEASED")
// //       : workflowSteps.indexOf(order.status)

// //   return (
// //     <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

// //       {/* ================= HEADER CARD ================= */}
// //       <div className="bg-white p-6 rounded-2xl shadow space-y-4">

// //         <button
// //           onClick={() => navigate(-1)}
// //           className="text-indigo-600 font-medium"
// //         >
// //           ← Back
// //         </button>

// //         <div className="flex justify-between flex-wrap gap-6">

// //           <div>
// //             <h1 className="text-2xl font-bold">Sales Order {order.order_no || `#${order.id}`}</h1>
// //             <p className="text-gray-600 mt-1">{order.customer_name}</p>

// //             <span
// //               className={`inline-block mt-3 px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}
// //             >
// //               {order.status}
// //             </span>

// //             {/* Invoice badge — shown once order is INVOICED or beyond */}
// //             {order.invoice_id && (
// //               <span className="inline-block mt-3 ml-2 px-4 py-1 rounded-full text-sm font-semibold bg-orange-50 text-orange-600 border border-orange-200">
// //                 {order.invoice_no || `Invoice #${order.invoice_id}`}
// //               </span>
// //             )}

// //             {order.status === "REJECTED" && order.rejection_reason && (
// //               <p className="mt-2 text-sm text-red-600">
// //                 Reason: {order.rejection_reason}
// //               </p>
// //             )}
// //           </div>

// //           {/* PAYMENT SUMMARY */}
// //           <div className="text-right space-y-1">
// //             <p className="font-semibold">Grand Total: {formatMoney(order.grand_total)}</p>
// //             <p className="text-green-600">Paid: {formatMoney(paid)}</p>
// //             <p className="text-red-600 font-medium">Remaining: {formatMoney(remaining)}</p>
// //           </div>
// //         </div>

// //         {/* PAYMENT PROGRESS BAR */}
// //         <div>
// //           <div className="flex justify-between text-sm mb-1">
// //             <span>Payment Progress</span>
// //             <span>{Math.round(progress)}%</span>
// //           </div>
// //           <div className="w-full bg-gray-200 rounded-full h-3">
// //             <div
// //               className="bg-emerald-500 h-3 rounded-full transition-all duration-500"
// //               style={{ width: `${progress}%` }}
// //             />
// //           </div>
// //         </div>

// //         {/* WORKFLOW STEPPER */}
// //         <div className="flex justify-between mt-6">
// //           {workflowSteps.map((step, idx) => {
// //             const active = idx <= currentStepIndex
// //             return (
// //               <div key={step} className="flex-1 text-center">
// //                 <div
// //                   className={`mx-auto w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
// //                     active ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-600"
// //                   }`}
// //                 >
// //                   {idx + 1}
// //                 </div>
// //                 <p className="text-xs mt-2">{step.replace(/_/g, " ")}</p>
// //               </div>
// //             )
// //           })}
// //         </div>

// //       </div>

// //       {/* ================= ACTION BAR ================= */}
// //       <div className="bg-white p-4 rounded-2xl shadow flex flex-wrap gap-3">

// //         {/* DRAFT — Edit + Release + Cancel */}
// //         {order.status === "DRAFT" && (isSales || isOwner) && (
// //           <>
// //             <button
// //               disabled={actionLoading}
// //               onClick={() => navigate(`/orders/edit/${id}`)}
// //               className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
// //             >
// //               Edit
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={releaseOrder}
// //               className="px-4 py-2 bg-indigo-600 text-white rounded disabled:opacity-50"
// //             >
// //               Release
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={cancelOrder}
// //               className="px-4 py-2 bg-red-600 text-white rounded disabled:opacity-50"
// //             >
// //               Cancel
// //             </button>
// //           </>
// //         )}

// //         {/* REJECTED — Back to Draft */}
// //         {order.status === "REJECTED" && (isSales || isOwner) && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={backToDraft}
// //             className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
// //           >
// //             Back To Draft
// //           </button>
// //         )}

// //         {/* RELEASED — Approve / Reject / Cancel */}
// //         {order.status === "RELEASED" && (isFinancial || isOwner) && (
// //           <>
// //             <button
// //               disabled={actionLoading}
// //               onClick={approveOrder}
// //               className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
// //             >
// //               Approve
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={rejectOrder}
// //               className="px-4 py-2 bg-red-600 text-white rounded disabled:opacity-50"
// //             >
// //               Reject
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={cancelOrder}
// //               className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
// //             >
// //               Cancel
// //             </button>
// //           </>
// //         )}

// //         {/* APPROVED — Generate Invoice / Cancel */}
// //         {order.status === "APPROVED" && (isFinancial || isOwner) && (
// //           <>
// //             <button
// //               disabled={actionLoading}
// //               onClick={generateInvoice}
// //               className="px-4 py-2 bg-orange-500 text-white rounded disabled:opacity-50"
// //             >
// //               Generate Invoice
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={cancelOrder}
// //               className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
// //             >
// //               Cancel
// //             </button>
// //           </>
// //         )}

// //         {/* INVOICED — Dispatch */}
// //         {order.status === "INVOICED" && (isFinancial || isOwner) && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={dispatchOrder}
// //             className="px-4 py-2 bg-purple-600 text-white rounded disabled:opacity-50"
// //           >
// //             Dispatch
// //           </button>
// //         )}

// //         {/* DISPATCHED — Record Payment */}
// //         {/* {order.status === "DISPATCHED" && remaining > 0 && (isFinancial || isOwner) && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={goToPayment}
// //             className="px-4 py-2 bg-emerald-600 text-white rounded disabled:opacity-50"
// //           >
// //             Record Payment
// //           </button>
// //         )} */}
// //         {/* DISPATCHED — Deliver */}
// //         {order.status === "DISPATCHED" && (isFinancial || isOwner) && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={deliverOrder}
// //             className="px-4 py-2 bg-teal-600 text-white rounded disabled:opacity-50"
// //           >
// //             Delivered
// //           </button>
// //         )}

// //         {/* DELIVERED — Record Payment */}
// //         {order.status === "DELIVERED" && remaining > 0 && (isFinancial || isOwner) && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={goToPayment}
// //             className="px-4 py-2 bg-emerald-600 text-white rounded disabled:opacity-50"
// //           >
// //             Record Payment
// //           </button>
// //         )}


// //         {/* PAID — Close Order */}
// //         {order.status === "PAID" && (isFinancial || isOwner) && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={closeOrder}
// //             className="px-4 py-2 bg-black text-white rounded disabled:opacity-50"
// //           >
// //             Close Order
// //           </button>
// //         )}

// //         {actionLoading && (
// //           <span className="px-3 py-2 text-sm text-gray-400 italic">
// //             Processing…
// //           </span>
// //         )}
// //       </div>

// //       {/* ================= ITEMS TABLE ================= */}
// //       <div className="bg-white rounded-2xl shadow overflow-hidden">
// //         <table className="w-full text-sm">
// //           <thead className="bg-gray-100">
// //             <tr>
// //               <th className="p-4 text-left">Product</th>
// //               <th className="p-4 text-right">Qty</th>
// //               <th className="p-4 text-right">UOM</th>
// //               <th className="p-4 text-right">Price</th>
// //               <th className="p-4 text-right">Discount</th>
// //               <th className="p-4 text-right">GST</th>
// //               <th className="p-4 text-right">Base Qty</th>
// //               <th className="p-4 text-right">Total</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {order.items.map((item, idx) => (
// //               <tr key={idx} className="border-b hover:bg-gray-50">
// //                 <td className="p-4">{item.product_name}</td>
// //                 <td className="p-4 text-right">{item.quantity}</td>
// //                 <td className="p-4 text-right">{item.uom || "-"}</td>
// //                 <td className="p-4 text-right">{formatMoney(item.price)}</td>
// //                 <td className="p-4 text-right">
// //                   {typeof item.discount_percent === "number" ? `${item.discount_percent}%` : "-"}
// //                 </td>
// //                 <td className="p-4 text-right">
// //                   {typeof item.gst_percent === "number" ? `${item.gst_percent}%` : "-"}
// //                 </td>
// //                 <td className="p-4 text-right">
// //                   {typeof item.base_qty === "number" ? `${item.base_qty} pcs` : "-"}
// //                 </td>
// //                 <td className="p-4 text-right font-semibold">{formatMoney(item.line_total)}</td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>

// //     </div>
// //   )
// // }












// // v2



// // "use client"

// // import { useEffect, useState } from "react"
// // import { useNavigate, useParams } from "react-router-dom"
// // import { api } from "../lib/api"

// // /* ================= HELPERS ================= */

// // const formatDate = (date?: string) => {
// //   if (!date) return "-"
// //   const d = new Date(date)
// //   return isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-IN")
// // }

// // const formatMoney = (value?: number) => {
// //   if (typeof value !== "number") return "₹0.00"
// //   return `₹${value.toFixed(2)}`
// // }

// // /* ================= WORKFLOW ================= */

// // const workflowSteps = [
// //   "DRAFT",
// //   "RELEASED",
// //   "APPROVED",
// //   "INVOICED",
// //   "DISPATCHED",
// //   "DELIVERED",
// //   "PAID",
// //   "CLOSED",
// // ]

// // const getStatusColor = (status?: string) => {
// //   switch (status) {
// //     case "DRAFT":       return "bg-gray-200 text-gray-800"
// //     case "RELEASED":    return "bg-blue-100 text-blue-700"
// //     case "APPROVED":    return "bg-indigo-100 text-indigo-700"
// //     case "INVOICED":    return "bg-orange-100 text-orange-700"
// //     case "DISPATCHED":  return "bg-purple-100 text-purple-700"
// //     case "DELIVERED":   return "bg-teal-100 text-teal-700"
// //     case "PAID":        return "bg-green-100 text-green-700"
// //     case "REJECTED":    return "bg-red-100 text-red-700"
// //     case "CANCELLED":   return "bg-red-100 text-red-700"
// //     case "CLOSED":      return "bg-black text-white"
// //     default:            return "bg-gray-200 text-gray-700"
// //   }
// // }

// // /* ================= TYPES ================= */

// // interface OrderItem {
// //   product_name: string
// //   quantity: number
// //   price: number
// //   line_total: number
// //   uom?: string
// //   discount_percent?: number
// //   gst_percent?: number
// //   base_qty?: number
// // }

// // interface Order {
// //   id: number
// //   order_no: string
// //   customer_name: string
// //   status: string
// //   order_date?: string
// //   grand_total: number
// //   paid_amount?: number
// //   rejection_reason?: string
// //   invoice_id?: number
// //   invoice_no?: string
// //   invoiced_at?: string
// //   invoiced_by?: number
// //   dispatch_date?: string
// //   closed_at?: string
// //   items: OrderItem[]
// // }

// // /* ================= COMPONENT ================= */

// // export default function OrderDetailsPage() {
// //   const { id } = useParams()
// //   const navigate = useNavigate()

// //   const [order, setOrder] = useState<Order | null>(null)
// //   const [loading, setLoading] = useState(true)
// //   const [actionLoading, setActionLoading] = useState(false)

// //   const user = JSON.parse(localStorage.getItem("user") || "{}")

// //   const permissions: string[] = JSON.parse(
// //     localStorage.getItem("permissions") || "[]"
// //   )

// //   const hasPermission = (permission: string) =>
// //     permissions.includes(permission)

// //   useEffect(() => { loadOrder() }, [id])

// //   const loadOrder = async () => {
// //     try {
// //       setLoading(true)
// //       const res = await api.get(`/orders/${id}`)
// //       setOrder(res.data)
// //     } catch (err: any) {
// //       alert(err?.response?.data?.detail || "Failed to load order")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   /* ================= ACTION HANDLER ================= */

// //   const changeStatus = async (action: string, payload?: any) => {
// //     try {
// //       setActionLoading(true)
// //       const res = await api.post(`/orders/${id}/${action}`, payload || {})
// //       console.log("SUCCESS:", res.data)
// //       await loadOrder()
// //     } catch (err: any) {
// //       console.log("ERROR FULL:", err.response)
// //       alert(err?.response?.data?.detail || "Action failed")
// //     } finally {
// //       setActionLoading(false)
// //     }
// //   }

// //   /* ================= ACTIONS ================= */

// //   const releaseOrder = () => {
// //     if (!confirm("Release this order?")) return
// //     changeStatus("release")
// //   }

// //   const approveOrder = () => {
// //     if (!confirm("Approve this order?")) return
// //     changeStatus("approve")
// //   }

// //   const rejectOrder = () => {
// //     const reason = prompt("Enter rejection reason")
// //     if (!reason) return
// //     changeStatus("reject", { reason })
// //   }

// //   const backToDraft = () => {
// //     if (!confirm("Move order back to draft?")) return
// //     changeStatus("back-to-draft")
// //   }

// //   const cancelOrder = () => {
// //     if (!confirm("Cancel this order? This cannot be undone.")) return
// //     changeStatus("cancel")
// //   }

// //   const generateInvoice = () => {
// //     navigate(`/invoices/new?orderId=${id}`)
// //   }

// //   const dispatchOrder = () => {
// //     if (!confirm("Mark this order as dispatched?")) return
// //     changeStatus("dispatch")
// //   }

// //   const deliverOrder = () => {
// //     if (!confirm("Mark this order as delivered?")) return
// //     changeStatus("deliver")
// //   }

// //   const goToPayment = () => {
// //     navigate(`/orders/payments?order_id=${id}`)
// //   }

// //   const closeOrder = () => {
// //     if (!confirm("Close this order?")) return
// //     changeStatus("close")
// //   }

// //   /* ================= RENDER ================= */

// //   if (loading) return <div className="p-6">Loading...</div>
// //   if (!order)  return <div className="p-6">Order not found</div>

// //   const paid      = order.paid_amount || 0
// //   const remaining = order.grand_total - paid
// //   const progress  = order.grand_total > 0 ? (paid / order.grand_total) * 100 : 0

// //   // REJECTED is treated as sitting at RELEASED step in the stepper
// //   const currentStepIndex =
// //     order.status === "REJECTED"
// //       ? workflowSteps.indexOf("RELEASED")
// //       : workflowSteps.indexOf(order.status)

// //   return (
// //     <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

// //       {/* ================= HEADER CARD ================= */}
// //       <div className="bg-white p-6 rounded-2xl shadow space-y-4">

// //         <button
// //           onClick={() => navigate(-1)}
// //           className="text-indigo-600 font-medium"
// //         >
// //           ← Back
// //         </button>

// //         <div className="flex justify-between flex-wrap gap-6">

// //           <div>
// //             <h1 className="text-2xl font-bold">Sales Order {order.order_no || `#${order.id}`}</h1>
// //             <p className="text-gray-600 mt-1">{order.customer_name}</p>

// //             <span
// //               className={`inline-block mt-3 px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}
// //             >
// //               {order.status}
// //             </span>

// //             {/* Invoice badge — shown once order is INVOICED or beyond */}
// //             {order.invoice_id && (
// //               <span className="inline-block mt-3 ml-2 px-4 py-1 rounded-full text-sm font-semibold bg-orange-50 text-orange-600 border border-orange-200">
// //                 {order.invoice_no || `Invoice #${order.invoice_id}`}
// //               </span>
// //             )}

// //             {order.status === "REJECTED" && order.rejection_reason && (
// //               <p className="mt-2 text-sm text-red-600">
// //                 Reason: {order.rejection_reason}
// //               </p>
// //             )}
// //           </div>

// //           {/* PAYMENT SUMMARY */}
// //           <div className="text-right space-y-1">
// //             <p className="font-semibold">Grand Total: {formatMoney(order.grand_total)}</p>
// //             <p className="text-green-600">Paid: {formatMoney(paid)}</p>
// //             <p className="text-red-600 font-medium">Remaining: {formatMoney(remaining)}</p>
// //           </div>
// //         </div>

// //         {/* PAYMENT PROGRESS BAR */}
// //         <div>
// //           <div className="flex justify-between text-sm mb-1">
// //             <span>Payment Progress</span>
// //             <span>{Math.round(progress)}%</span>
// //           </div>
// //           <div className="w-full bg-gray-200 rounded-full h-3">
// //             <div
// //               className="bg-emerald-500 h-3 rounded-full transition-all duration-500"
// //               style={{ width: `${progress}%` }}
// //             />
// //           </div>
// //         </div>

// //         {/* WORKFLOW STEPPER */}
// //         <div className="flex justify-between mt-6">
// //           {workflowSteps.map((step, idx) => {
// //             const active = idx <= currentStepIndex
// //             return (
// //               <div key={step} className="flex-1 text-center">
// //                 <div
// //                   className={`mx-auto w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
// //                     active ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-600"
// //                   }`}
// //                 >
// //                   {idx + 1}
// //                 </div>
// //                 <p className="text-xs mt-2">{step.replace(/_/g, " ")}</p>
// //               </div>
// //             )
// //           })}
// //         </div>

// //       </div>

// //       {/* ================= ACTION BAR ================= */}
// //       <div className="bg-white p-4 rounded-2xl shadow flex flex-wrap gap-3">

// //         {/* DRAFT — Edit + Release + Cancel */}
// //         {order.status === "DRAFT" && (
// //           <>
// //             <button
// //               disabled={actionLoading}
// //               onClick={() => navigate(`/orders/edit/${id}`)}
// //               className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
// //             >
// //               Edit
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={releaseOrder}
// //               className="px-4 py-2 bg-indigo-600 text-white rounded disabled:opacity-50"
// //             >
// //               Release
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={cancelOrder}
// //               className="px-4 py-2 bg-red-600 text-white rounded disabled:opacity-50"
// //             >
// //               Cancel
// //             </button>
// //           </>
// //         )}

// //         {/* REJECTED — Back to Draft */}
// //         {order.status === "REJECTED" && (isSales || isOwner) && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={backToDraft}
// //             className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
// //           >
// //             Back To Draft
// //           </button>
// //         )}

// //         {/* RELEASED — Approve / Reject / Cancel */}
// //         {order.status === "RELEASED" && hasPermission("APPROVE_ORDER") && (
// //           <>
// //             <button
// //               disabled={actionLoading}
// //               onClick={approveOrder}
// //               className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
// //             >
// //               Approve
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={rejectOrder}
// //               className="px-4 py-2 bg-red-600 text-white rounded disabled:opacity-50"
// //             >
// //               Reject
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={cancelOrder}
// //               className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
// //             >
// //               Cancel
// //             </button>
// //           </>
// //         )}

// //         {/* APPROVED — Generate Invoice / Cancel */}
// //         {order.status === "APPROVED" && hasPermission("CREATE_INVOICE") && (
// //           <>
// //             <button
// //               disabled={actionLoading}
// //               onClick={generateInvoice}
// //               className="px-4 py-2 bg-orange-500 text-white rounded disabled:opacity-50"
// //             >
// //               Generate Invoice
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={cancelOrder}
// //               className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
// //             >
// //               Cancel
// //             </button>
// //           </>
// //         )}

// //         {/* INVOICED — Dispatch */}
// //         {order.status === "INVOICED" && hasPermission("DISPATCH_ORDER") && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={dispatchOrder}
// //             className="px-4 py-2 bg-purple-600 text-white rounded disabled:opacity-50"
// //           >
// //             Dispatch
// //           </button>
// //         )}

// //         {/* DISPATCHED — Record Payment */}
// //         {/* {order.status === "DISPATCHED" && remaining > 0 && (isFinancial || isOwner) && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={goToPayment}
// //             className="px-4 py-2 bg-emerald-600 text-white rounded disabled:opacity-50"
// //           >
// //             Record Payment
// //           </button>
// //         )} */}
// //         {/* DISPATCHED — Deliver */}
// //         {order.status === "DISPATCHED" && hasPermission("DELIVER_ORDER") && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={deliverOrder}
// //             className="px-4 py-2 bg-teal-600 text-white rounded disabled:opacity-50"
// //           >
// //             Delivered
// //           </button>
// //         )}

// //         {/* DELIVERED — Record Payment */}
// //         {order.status === "DELIVERED" &&
// //   remaining > 0 &&
// //   hasPermission("CREATE_PAYMENT") && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={goToPayment}
// //             className="px-4 py-2 bg-emerald-600 text-white rounded disabled:opacity-50"
// //           >
// //             Record Payment
// //           </button>
// //         )}


// //         {/* PAID — Close Order */}
// //         {order.status === "PAID" && hasPermission("CLOSE_ORDER") && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={closeOrder}
// //             className="px-4 py-2 bg-black text-white rounded disabled:opacity-50"
// //           >
// //             Close Order
// //           </button>
// //         )}

// //         {actionLoading && (
// //           <span className="px-3 py-2 text-sm text-gray-400 italic">
// //             Processing…
// //           </span>
// //         )}
// //       </div>

// //       {/* ================= ITEMS TABLE ================= */}
// //       <div className="bg-white rounded-2xl shadow overflow-hidden">
// //         <table className="w-full text-sm">
// //           <thead className="bg-gray-100">
// //             <tr>
// //               <th className="p-4 text-left">Product</th>
// //               <th className="p-4 text-right">Qty</th>
// //               <th className="p-4 text-right">UOM</th>
// //               <th className="p-4 text-right">Price</th>
// //               <th className="p-4 text-right">Discount</th>
// //               <th className="p-4 text-right">GST</th>
// //               <th className="p-4 text-right">Base Qty</th>
// //               <th className="p-4 text-right">Total</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {order.items.map((item, idx) => (
// //               <tr key={idx} className="border-b hover:bg-gray-50">
// //                 <td className="p-4">{item.product_name}</td>
// //                 <td className="p-4 text-right">{item.quantity}</td>
// //                 <td className="p-4 text-right">{item.uom || "-"}</td>
// //                 <td className="p-4 text-right">{formatMoney(item.price)}</td>
// //                 <td className="p-4 text-right">
// //                   {typeof item.discount_percent === "number" ? `${item.discount_percent}%` : "-"}
// //                 </td>
// //                 <td className="p-4 text-right">
// //                   {typeof item.gst_percent === "number" ? `${item.gst_percent}%` : "-"}
// //                 </td>
// //                 <td className="p-4 text-right">
// //                   {typeof item.base_qty === "number" ? `${item.base_qty} pcs` : "-"}
// //                 </td>
// //                 <td className="p-4 text-right font-semibold">{formatMoney(item.line_total)}</td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>

// //     </div>
// //   )
// // }








// // v3



// // "use client"

// // import { useEffect, useState } from "react"
// // import { useNavigate, useParams } from "react-router-dom"
// // import { api } from "../lib/api"

// // /* ================= HELPERS ================= */

// // const formatDate = (date?: string) => {
// //   if (!date) return "-"
// //   const d = new Date(date)
// //   return isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-IN")
// // }

// // const formatMoney = (value?: number) => {
// //   if (typeof value !== "number") return "₹0.00"
// //   return `₹${value.toFixed(2)}`
// // }

// // const getGstPercent = (item: OrderItem) => {
// //   const cgst = Number(item.cgst_percent || 0)
// //   const sgst = Number(item.sgst_percent || 0)

// //   return cgst + sgst
// // }

// // /* ================= WORKFLOW ================= */

// // const workflowSteps = [
// //   "DRAFT",
// //   "RELEASED",
// //   "APPROVED",
// //   "INVOICED",
// //   "DISPATCHED",
// //   "DELIVERED",
// //   "PAID",
// //   "CLOSED",
// // ]

// // const getStatusColor = (status?: string) => {
// //   switch (status) {
// //     case "DRAFT":       return "bg-gray-200 text-gray-800"
// //     case "RELEASED":    return "bg-blue-100 text-blue-700"
// //     case "APPROVED":    return "bg-indigo-100 text-indigo-700"
// //     case "INVOICED":    return "bg-orange-100 text-orange-700"
// //     case "DISPATCHED":  return "bg-purple-100 text-purple-700"
// //     case "DELIVERED":   return "bg-teal-100 text-teal-700"
// //     case "PAID":        return "bg-green-100 text-green-700"
// //     case "REJECTED":    return "bg-red-100 text-red-700"
// //     case "CANCELLED":   return "bg-red-100 text-red-700"
// //     case "CLOSED":      return "bg-black text-white"
// //     default:            return "bg-gray-200 text-gray-700"
// //   }
// // }

// // /* ================= TYPES ================= */

// // interface OrderItem {
// //   id: number
// //   product_id: number
// //   product_name: string

// //   // Scheme
// //   scheme_id?: number | null
// //   scheme_name?: string | null
// //   is_free_item?: boolean
// //   parent_order_item_id?: number | null

// //   // Quantity
// //   box_qty?: number
// //   pcs_qty?: number
// //   pcs_per_box?: number
// //   quantity: number

// //   // Pricing
// //   price: number
// //   discount_percent?: number
// //   discount_amount?: number
// //   taxable_amount?: number

// //   // GST
// //   cgst_percent?: number
// //   sgst_percent?: number
// //   cgst_amount?: number
// //   sgst_amount?: number

// //   // Total
// //   line_total: number
// // }

// // interface Order {
// //   id: number
// //   order_no: string
// //   customer_name: string
// //   status: string
// //   order_date?: string
// //   grand_total: number
// //   paid_amount?: number
// //   rejection_reason?: string
// //   invoice_id?: number
// //   invoice_no?: string
// //   invoiced_at?: string
// //   invoiced_by?: number
// //   dispatch_date?: string
// //   closed_at?: string
// //   items: OrderItem[]
// // }

// // /* ================= COMPONENT ================= */

// // export default function OrderDetailsPage() {
// //   const { id } = useParams()
// //   const navigate = useNavigate()

// //   const [order, setOrder] = useState<Order | null>(null)
// //   const [loading, setLoading] = useState(true)
// //   const [actionLoading, setActionLoading] = useState(false)

// //   const user = JSON.parse(localStorage.getItem("user") || "{}")

// //   const permissions: string[] = JSON.parse(
// //     localStorage.getItem("permissions") || "[]"
// //   )

// //   const hasPermission = (permission: string) =>
// //     permissions.includes(permission)

// //   useEffect(() => { loadOrder() }, [id])

// //   const loadOrder = async () => {
// //     try {
// //       setLoading(true)
// //       const res = await api.get(`/orders/${id}`)
// //       setOrder(res.data)
// //     } catch (err: any) {
// //       alert(err?.response?.data?.detail || "Failed to load order")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   /* ================= ACTION HANDLER ================= */

// //   const changeStatus = async (action: string, payload?: any) => {
// //     try {
// //       setActionLoading(true)
// //       const res = await api.post(`/orders/${id}/${action}`, payload || {})
// //       console.log("SUCCESS:", res.data)
// //       await loadOrder()
// //     } catch (err: any) {
// //       console.log("ERROR FULL:", err.response)
// //       alert(err?.response?.data?.detail || "Action failed")
// //     } finally {
// //       setActionLoading(false)
// //     }
// //   }

// //   /* ================= ACTIONS ================= */

// //   const releaseOrder = () => {
// //     if (!confirm("Release this order?")) return
// //     changeStatus("release")
// //   }

// //   const approveOrder = () => {
// //     if (!confirm("Approve this order?")) return
// //     changeStatus("approve")
// //   }

// //   const rejectOrder = () => {
// //     const reason = prompt("Enter rejection reason")
// //     if (!reason) return
// //     changeStatus("reject", { reason })
// //   }

// //   const backToDraft = () => {
// //     if (!confirm("Move order back to draft?")) return
// //     changeStatus("back-to-draft")
// //   }

// //   const cancelOrder = () => {
// //     if (!confirm("Cancel this order? This cannot be undone.")) return
// //     changeStatus("cancel")
// //   }

// //   const generateInvoice = () => {
// //     navigate(`/invoices/new?orderId=${id}`)
// //   }

// //   const dispatchOrder = () => {
// //     if (!confirm("Mark this order as dispatched?")) return
// //     changeStatus("dispatch")
// //   }

// //   const deliverOrder = () => {
// //     if (!confirm("Mark this order as delivered?")) return
// //     changeStatus("deliver")
// //   }

// //   const goToPayment = () => {
// //     navigate(`/orders/payments?order_id=${id}`)
// //   }

// //   const closeOrder = () => {
// //     if (!confirm("Close this order?")) return
// //     changeStatus("close")
// //   }

// //   /* ================= RENDER ================= */

// //   if (loading) return <div className="p-6">Loading...</div>
// //   if (!order)  return <div className="p-6">Order not found</div>

// //   const paid      = order.paid_amount || 0
// //   const remaining = order.grand_total - paid
// //   const progress  = order.grand_total > 0 ? (paid / order.grand_total) * 100 : 0

// //   // REJECTED is treated as sitting at RELEASED step in the stepper
// //   const currentStepIndex =
// //     order.status === "REJECTED"
// //       ? workflowSteps.indexOf("RELEASED")
// //       : workflowSteps.indexOf(order.status)

// //   return (
// //     <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

// //       {/* ================= HEADER CARD ================= */}
// //       <div className="bg-white p-6 rounded-2xl shadow space-y-4">

// //         <button
// //           onClick={() => navigate(-1)}
// //           className="text-indigo-600 font-medium"
// //         >
// //           ← Back
// //         </button>

// //         <div className="flex justify-between flex-wrap gap-6">

// //           <div>
// //             <h1 className="text-2xl font-bold">Sales Order {order.order_no || `#${order.id}`}</h1>
// //             <p className="text-gray-600 mt-1">{order.customer_name}</p>

// //             <span
// //               className={`inline-block mt-3 px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}
// //             >
// //               {order.status}
// //             </span>

// //             {/* Invoice badge — shown once order is INVOICED or beyond */}
// //             {order.invoice_id && (
// //               <span className="inline-block mt-3 ml-2 px-4 py-1 rounded-full text-sm font-semibold bg-orange-50 text-orange-600 border border-orange-200">
// //                 {order.invoice_no || `Invoice #${order.invoice_id}`}
// //               </span>
// //             )}

// //             {order.status === "REJECTED" && order.rejection_reason && (
// //               <p className="mt-2 text-sm text-red-600">
// //                 Reason: {order.rejection_reason}
// //               </p>
// //             )}
// //           </div>

// //           {/* PAYMENT SUMMARY */}
// //           <div className="text-right space-y-1">
// //             <p className="font-semibold">Grand Total: {formatMoney(order.grand_total)}</p>
// //             <p className="text-green-600">Paid: {formatMoney(paid)}</p>
// //             <p className="text-red-600 font-medium">Remaining: {formatMoney(remaining)}</p>
// //           </div>
// //         </div>

// //         {/* PAYMENT PROGRESS BAR */}
// //         <div>
// //           <div className="flex justify-between text-sm mb-1">
// //             <span>Payment Progress</span>
// //             <span>{Math.round(progress)}%</span>
// //           </div>
// //           <div className="w-full bg-gray-200 rounded-full h-3">
// //             <div
// //               className="bg-emerald-500 h-3 rounded-full transition-all duration-500"
// //               style={{ width: `${progress}%` }}
// //             />
// //           </div>
// //         </div>

// //         {/* WORKFLOW STEPPER */}
// //         <div className="flex justify-between mt-6">
// //           {workflowSteps.map((step, idx) => {
// //             const active = idx <= currentStepIndex
// //             return (
// //               <div key={step} className="flex-1 text-center">
// //                 <div
// //                   className={`mx-auto w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
// //                     active ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-600"
// //                   }`}
// //                 >
// //                   {idx + 1}
// //                 </div>
// //                 <p className="text-xs mt-2">{step.replace(/_/g, " ")}</p>
// //               </div>
// //             )
// //           })}
// //         </div>

// //       </div>

// //       {/* ================= ACTION BAR ================= */}
// //       <div className="bg-white p-4 rounded-2xl shadow flex flex-wrap gap-3">

// //         {/* DRAFT — Edit + Release + Cancel */}
// //         {order.status === "DRAFT" && (
// //           <>
// //             <button
// //               disabled={actionLoading}
// //               onClick={() => navigate(`/orders/edit/${id}`)}
// //               className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
// //             >
// //               Edit
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={releaseOrder}
// //               className="px-4 py-2 bg-indigo-600 text-white rounded disabled:opacity-50"
// //             >
// //               Release
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={cancelOrder}
// //               className="px-4 py-2 bg-red-600 text-white rounded disabled:opacity-50"
// //             >
// //               Cancel
// //             </button>
// //           </>
// //         )}

// //         {/* REJECTED — Back to Draft */}
// //         {order.status === "REJECTED" &&
// //   hasPermission("RELEASE_ORDER") && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={backToDraft}
// //             className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
// //           >
// //             Back To Draft
// //           </button>
// //         )}

// //         {/* RELEASED — Approve / Reject / Cancel */}
// //         {order.status === "RELEASED" && hasPermission("APPROVE_ORDER") && (
// //           <>
// //             <button
// //               disabled={actionLoading}
// //               onClick={approveOrder}
// //               className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
// //             >
// //               Approve
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={rejectOrder}
// //               className="px-4 py-2 bg-red-600 text-white rounded disabled:opacity-50"
// //             >
// //               Reject
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={cancelOrder}
// //               className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
// //             >
// //               Cancel
// //             </button>
// //           </>
// //         )}

// //         {/* APPROVED — Generate Invoice / Cancel */}
// //         {order.status === "APPROVED" && hasPermission("CREATE_INVOICE") && (
// //           <>
// //             <button
// //               disabled={actionLoading}
// //               onClick={generateInvoice}
// //               className="px-4 py-2 bg-orange-500 text-white rounded disabled:opacity-50"
// //             >
// //               Generate Invoice
// //             </button>
// //             <button
// //               disabled={actionLoading}
// //               onClick={cancelOrder}
// //               className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
// //             >
// //               Cancel
// //             </button>
// //           </>
// //         )}

// //         {/* INVOICED — Dispatch */}
// //         {order.status === "INVOICED" && hasPermission("DISPATCH_ORDER") && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={dispatchOrder}
// //             className="px-4 py-2 bg-purple-600 text-white rounded disabled:opacity-50"
// //           >
// //             Dispatch
// //           </button>
// //         )}

// //         {/* DISPATCHED — Record Payment */}
// //         {/* {order.status === "DISPATCHED" && remaining > 0 && (isFinancial || isOwner) && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={goToPayment}
// //             className="px-4 py-2 bg-emerald-600 text-white rounded disabled:opacity-50"
// //           >
// //             Record Payment
// //           </button>
// //         )} */}
// //         {/* DISPATCHED — Deliver */}
// //         {order.status === "DISPATCHED" && hasPermission("DELIVER_ORDER") && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={deliverOrder}
// //             className="px-4 py-2 bg-teal-600 text-white rounded disabled:opacity-50"
// //           >
// //             Delivered
// //           </button>
// //         )}

// //         {/* DELIVERED — Record Payment */}
// //         {order.status === "DELIVERED" &&
// //   remaining > 0 &&
// //   hasPermission("CREATE_PAYMENT") && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={goToPayment}
// //             className="px-4 py-2 bg-emerald-600 text-white rounded disabled:opacity-50"
// //           >
// //             Record Payment
// //           </button>
// //         )}


// //         {/* PAID — Close Order */}
// //         {order.status === "PAID" && hasPermission("CLOSE_ORDER") && (
// //           <button
// //             disabled={actionLoading}
// //             onClick={closeOrder}
// //             className="px-4 py-2 bg-black text-white rounded disabled:opacity-50"
// //           >
// //             Close Order
// //           </button>
// //         )}

// //         {actionLoading && (
// //           <span className="px-3 py-2 text-sm text-gray-400 italic">
// //             Processing…
// //           </span>
// //         )}
// //       </div>

// //       {/*  */}
// //       {/* ================= ITEMS TABLE ================= */}
// //       <div className="bg-white rounded-2xl shadow overflow-hidden">

// //       <div className="px-5 py-4 border-b">
// //         <h2 className="text-lg font-semibold text-gray-800">
// //           Order Items
// //         </h2>

// //         <p className="text-sm text-gray-500 mt-1">
// //           {order.items.length} item{order.items.length !== 1 ? "s" : ""}
// //         </p>
// //       </div>

// //       <div className="overflow-x-auto">
// //         <table className="w-full text-sm">

// //           <thead className="bg-gray-100">
// //             <tr>
// //               <th className="p-4 text-left whitespace-nowrap">
// //                 Product
// //               </th>

// //               <th className="p-4 text-right whitespace-nowrap">
// //                 Box
// //               </th>

// //               <th className="p-4 text-right whitespace-nowrap">
// //                 PCS
// //               </th>

// //               <th className="p-4 text-right whitespace-nowrap">
// //                 Qty
// //               </th>

// //               <th className="p-4 text-right whitespace-nowrap">
// //                 Price
// //               </th>

// //               <th className="p-4 text-right whitespace-nowrap">
// //                 Discount
// //               </th>

// //               <th className="p-4 text-right whitespace-nowrap">
// //                 GST
// //               </th>

// //               <th className="p-4 text-left whitespace-nowrap">
// //                 Scheme
// //               </th>

// //               <th className="p-4 text-right whitespace-nowrap">
// //                 Taxable
// //               </th>

// //               <th className="p-4 text-right whitespace-nowrap">
// //                 Total
// //               </th>
// //             </tr>
// //           </thead>

// //           <tbody>

// //             {order.items.map((item) => {

// //               const gstPercent = getGstPercent(item)

// //               return (
// //                 <tr
// //                   key={item.id}
// //                   className={`border-b hover:bg-gray-50 ${
// //                     item.is_free_item ? "bg-green-50" : ""
// //                   }`}
// //                 >

// //                   {/* PRODUCT */}
// //                   <td className="p-4 min-w-[220px]">
// //                     <div className="font-medium text-gray-800">
// //                       {item.product_name || "-"}
// //                     </div>

// //                     {item.is_free_item && (
// //                       <span className="inline-block mt-1 px-2 py-0.5 text-xs font-semibold rounded bg-green-100 text-green-700">
// //                         FREE ITEM
// //                       </span>
// //                     )}
// //                   </td>

// //                   {/* BOX */}
// //                   <td className="p-4 text-right">
// //                     {item.box_qty ?? 0}
// //                   </td>

// //                   {/* PCS */}
// //                   <td className="p-4 text-right">
// //                     {item.pcs_qty ?? 0}
// //                   </td>

// //                   {/* QTY */}
// //                   <td className="p-4 text-right font-medium">
// //                     {item.quantity ?? 0}

// //                     {item.pcs_per_box && item.pcs_per_box > 1 && (
// //                       <div className="text-xs text-gray-400">
// //                         {item.pcs_per_box} pcs/box
// //                       </div>
// //                     )}
// //                   </td>

// //                   {/* PRICE */}
// //                   <td className="p-4 text-right">
// //                     {formatMoney(Number(item.price || 0))}
// //                   </td>

// //                   {/* DISCOUNT */}
// //                   <td className="p-4 text-right">
// //                     {Number(item.discount_percent || 0)}%

// //                     {Number(item.discount_amount || 0) > 0 && (
// //                       <div className="text-xs text-gray-400">
// //                         -{formatMoney(Number(item.discount_amount))}
// //                       </div>
// //                     )}
// //                   </td>

// //                   {/* GST */}
// //                   <td className="p-4 text-right">
// //                     {gstPercent}%

// //                     <div className="text-xs text-gray-400">
// //                       CGST {Number(item.cgst_percent || 0)}%
// //                       {" + "}
// //                       SGST {Number(item.sgst_percent || 0)}%
// //                     </div>
// //                   </td>

// //                   {/* SCHEME */}
// //                   <td className="p-4">

// //                     {item.scheme_name ? (
// //                       <div>
// //                         <div className="font-medium text-indigo-600">
// //                           {item.scheme_name}
// //                         </div>

// //                         {item.is_free_item && (
// //                           <div className="text-xs text-green-600 mt-1">
// //                             Free item
// //                           </div>
// //                         )}
// //                       </div>
// //                     ) : (
// //                       <span className="text-gray-400">
// //                         No scheme
// //                       </span>
// //                     )}

// //                   </td>

// //                   {/* TAXABLE */}
// //                   <td className="p-4 text-right">
// //                     {formatMoney(Number(item.taxable_amount || 0))}
// //                   </td>

// //                   {/* TOTAL */}
// //                   <td className="p-4 text-right font-semibold">
// //                     {formatMoney(Number(item.line_total || 0))}
// //                   </td>

// //                 </tr>
// //               )
// //             })}

// //           </tbody>

// //         </table>
// //       </div>

// //       </div>

// //     </div>
// //   )
// // }









// // v4


// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate, useParams } from "react-router-dom"
// import { api } from "../lib/api"

// /* ================= HELPERS ================= */

// const formatDate = (date?: string) => {
//   if (!date) return "-"
//   const d = new Date(date)
//   return isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-IN")
// }

// const formatDateTime = (date?: string) => {
//   if (!date) return "-"
//   const d = new Date(date)
//   if (isNaN(d.getTime())) return "-"
//   return `${d.toLocaleDateString("en-IN")} · ${d.toLocaleTimeString("en-IN", {
//     hour: "2-digit",
//     minute: "2-digit",
//   })}`
// }

// const formatMoney = (value?: number) => {
//   if (typeof value !== "number") return "₹0.00"
//   return `₹${value.toFixed(2)}`
// }

// const getGstPercent = (item: OrderItem) => {
//   const cgst = Number(item.cgst_percent || 0)
//   const sgst = Number(item.sgst_percent || 0)

//   return cgst + sgst
// }

// const getInitials = (name?: string) => {
//   if (!name) return "?"
//   const parts = name.trim().split(/\s+/)
//   const initials = parts.slice(0, 2).map((p) => p[0]?.toUpperCase() || "")
//   return initials.join("") || "?"
// }

// /* ================= WORKFLOW ================= */

// const workflowSteps = [
//   "DRAFT",
//   "RELEASED",
//   "APPROVED",
//   "INVOICED",
//   "DISPATCHED",
//   "DELIVERED",
//   "PAID",
//   "CLOSED",
// ]

// const getStatusColor = (status?: string) => {
//   switch (status) {
//     case "DRAFT":       return "bg-gray-200 text-gray-800"
//     case "RELEASED":    return "bg-blue-100 text-blue-700"
//     case "APPROVED":    return "bg-indigo-100 text-indigo-700"
//     case "INVOICED":    return "bg-orange-100 text-orange-700"
//     case "DISPATCHED":  return "bg-purple-100 text-purple-700"
//     case "DELIVERED":   return "bg-teal-100 text-teal-700"
//     case "PAID":        return "bg-green-100 text-green-700"
//     case "REJECTED":    return "bg-red-100 text-red-700"
//     case "CANCELLED":   return "bg-red-100 text-red-700"
//     case "CLOSED":      return "bg-black text-white"
//     default:            return "bg-gray-200 text-gray-700"
//   }
// }

// // Solid dot colors used in the activity timeline (mirrors getStatusColor family)
// const getStatusDotColor = (status?: string) => {
//   switch (status) {
//     case "DRAFT":       return "bg-gray-400"
//     case "RELEASED":    return "bg-blue-500"
//     case "APPROVED":    return "bg-indigo-500"
//     case "INVOICED":    return "bg-orange-500"
//     case "DISPATCHED":  return "bg-purple-500"
//     case "DELIVERED":   return "bg-teal-500"
//     case "PAID":        return "bg-green-500"
//     case "REJECTED":    return "bg-red-500"
//     case "CANCELLED":   return "bg-red-500"
//     case "CLOSED":      return "bg-black"
//     case "BACK_TO_DRAFT": return "bg-gray-500"
//     default:            return "bg-gray-400"
//   }
// }

// // Human readable default label if `action` isn't provided by the API
// const getActivityLabel = (status?: string) => {
//   switch (status) {
//     case "DRAFT":       return "Order created"
//     case "RELEASED":    return "Order released"
//     case "APPROVED":    return "Order approved"
//     case "REJECTED":    return "Order rejected"
//     case "INVOICED":    return "Invoice generated"
//     case "DISPATCHED":  return "Order dispatched"
//     case "DELIVERED":   return "Order delivered"
//     case "PAID":        return "Payment recorded"
//     case "CLOSED":      return "Order closed"
//     case "CANCELLED":   return "Order cancelled"
//     case "BACK_TO_DRAFT": return "Moved back to draft"
//     default:            return status?.replace(/_/g, " ") || "Status updated"
//   }
// }

// /* ================= ICONS ================= */

// const CheckIcon = () => (
//   <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
//     <path
//       d="M4 10.5L8 14.5L16 6"
//       stroke="currentColor"
//       strokeWidth="2.2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     />
//   </svg>
// )

// const ClockIcon = () => (
//   <svg viewBox="0 0 20 20" fill="none" className="w-3.5 h-3.5">
//     <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
//     <path d="M10 6v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
//   </svg>
// )

// /* ================= TYPES ================= */

// interface OrderItem {
//   id: number
//   product_id: number
//   product_name: string

//   // Scheme
//   scheme_id?: number | null
//   scheme_name?: string | null
//   is_free_item?: boolean
//   parent_order_item_id?: number | null

//   // Quantity
//   box_qty?: number
//   pcs_qty?: number
//   pcs_per_box?: number
//   quantity: number

//   // Pricing
//   price: number
//   discount_percent?: number
//   discount_amount?: number
//   taxable_amount?: number

//   // GST
//   cgst_percent?: number
//   sgst_percent?: number
//   cgst_amount?: number
//   sgst_amount?: number

//   // Total
//   line_total: number
// }

// interface OrderActivity {
//   id: number
//   status: string
//   action?: string | null
//   remarks?: string | null
//   performed_by_name?: string | null
//   performed_by_role?: string | null
//   created_at: string
// }

// interface Order {
//   id: number
//   order_no: string
//   customer_name: string
//   status: string
//   order_date?: string
//   grand_total: number
//   paid_amount?: number
//   rejection_reason?: string
//   invoice_id?: number
//   invoice_no?: string
//   invoiced_at?: string
//   invoiced_by?: number
//   dispatch_date?: string
//   closed_at?: string
//   items: OrderItem[]
//   activities?: OrderActivity[]
// }

// /* ================= ACTIVITY TIMELINE ================= */

// function ActivityTimeline({ activities }: { activities?: OrderActivity[] }) {
//   const sorted = [...(activities || [])].sort(
//     (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
//   )

//   return (
//     <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
//       <div className="px-5 py-4 border-b flex items-center justify-between">
//         <div>
//           <h2 className="text-lg font-semibold text-gray-800">Activity Tracker</h2>
//           <p className="text-sm text-gray-500 mt-1">
//             Who did what, and when
//           </p>
//         </div>
//         <span className="text-xs font-medium text-gray-400">
//           {sorted.length} event{sorted.length !== 1 ? "s" : ""}
//         </span>
//       </div>

//       <div className="px-5 py-5">
//         {sorted.length === 0 ? (
//           <p className="text-sm text-gray-400 py-6 text-center">
//             No activity recorded yet.
//           </p>
//         ) : (
//           <ol className="relative">
//             {sorted.map((activity, idx) => {
//               const isLast = idx === sorted.length - 1
//               return (
//                 <li key={activity.id} className="relative pl-9 pb-7 last:pb-0">
//                   {/* connecting line */}
//                   {!isLast && (
//                     <span
//                       className="absolute left-[9px] top-6 bottom-0 w-px bg-gray-200"
//                       aria-hidden
//                     />
//                   )}

//                   {/* dot */}
//                   <span
//                     className={`absolute left-0 top-0.5 w-[19px] h-[19px] rounded-full ring-4 ring-white ${getStatusDotColor(
//                       activity.status
//                     )}`}
//                     aria-hidden
//                   />

//                   <div className="flex flex-wrap items-center gap-2">
//                     <p className="font-medium text-gray-800 text-sm">
//                       {activity.action || getActivityLabel(activity.status)}
//                     </p>
//                     <span
//                       className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${getStatusColor(
//                         activity.status
//                       )}`}
//                     >
//                       {activity.status.replace(/_/g, " ")}
//                     </span>
//                   </div>

//                   <div className="flex items-center gap-2 mt-1.5">
//                     <span className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold flex items-center justify-center">
//                       {getInitials(activity.performed_by_name || undefined)}
//                     </span>
//                     <span className="text-sm text-gray-700">
//                       {activity.performed_by_name || "Unknown user"}
//                     </span>
//                     {activity.performed_by_role && (
//                       <span className="text-xs text-gray-400">
//                         · {activity.performed_by_role}
//                       </span>
//                     )}
//                   </div>

//                   <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
//                     <ClockIcon />
//                     {formatDateTime(activity.created_at)}
//                   </div>

//                   {activity.remarks && (
//                     <p className="mt-2 text-sm text-gray-600 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2">
//                       {activity.remarks}
//                     </p>
//                   )}
//                 </li>
//               )
//             })}
//           </ol>
//         )}
//       </div>
//     </div>
//   )
// }

// /* ================= COMPONENT ================= */

// export default function OrderDetailsPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [order, setOrder] = useState<Order | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [actionLoading, setActionLoading] = useState(false)

//   const user = JSON.parse(localStorage.getItem("user") || "{}")

//   const permissions: string[] = JSON.parse(
//     localStorage.getItem("permissions") || "[]"
//   )

//   const hasPermission = (permission: string) =>
//     permissions.includes(permission)

//   useEffect(() => { loadOrder() }, [id])

//   const loadOrder = async () => {
//     try {
//       setLoading(true)
//       const res = await api.get(`/orders/${id}`)
//       setOrder(res.data)
//     } catch (err: any) {
//       alert(err?.response?.data?.detail || "Failed to load order")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= ACTION HANDLER ================= */

//   const changeStatus = async (action: string, payload?: any) => {
//     try {
//       setActionLoading(true)
//       const res = await api.post(`/orders/${id}/${action}`, payload || {})
//       console.log("SUCCESS:", res.data)
//       await loadOrder()
//     } catch (err: any) {
//       console.log("ERROR FULL:", err.response)
//       alert(err?.response?.data?.detail || "Action failed")
//     } finally {
//       setActionLoading(false)
//     }
//   }

//   /* ================= ACTIONS ================= */

//   const releaseOrder = () => {
//     if (!confirm("Release this order?")) return
//     changeStatus("release")
//   }

//   const approveOrder = () => {
//     if (!confirm("Approve this order?")) return
//     changeStatus("approve")
//   }

//   const rejectOrder = () => {
//     const reason = prompt("Enter rejection reason")
//     if (!reason) return
//     changeStatus("reject", { reason })
//   }

//   const backToDraft = () => {
//     if (!confirm("Move order back to draft?")) return
//     changeStatus("back-to-draft")
//   }

//   const cancelOrder = () => {
//     if (!confirm("Cancel this order? This cannot be undone.")) return
//     changeStatus("cancel")
//   }

//   const generateInvoice = () => {
//     navigate(`/invoices/new?orderId=${id}`)
//   }

//   const dispatchOrder = () => {
//     if (!confirm("Mark this order as dispatched?")) return
//     changeStatus("dispatch")
//   }

//   const deliverOrder = () => {
//     if (!confirm("Mark this order as delivered?")) return
//     changeStatus("deliver")
//   }

//   const goToPayment = () => {
//     navigate(`/orders/payments?order_id=${id}`)
//   }

//   const closeOrder = () => {
//     if (!confirm("Close this order?")) return
//     changeStatus("close")
//   }

//   /* ================= RENDER ================= */

//   if (loading) {
//     return (
//       <div className="p-6 min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="flex items-center gap-3 text-gray-500">
//           <span className="w-5 h-5 border-2 border-gray-300 border-t-indigo-600 rounded-full animate-spin" />
//           Loading order…
//         </div>
//       </div>
//     )
//   }

//   if (!order) {
//     return (
//       <div className="p-6 min-h-screen bg-gray-50 flex items-center justify-center">
//         <p className="text-gray-500">Order not found</p>
//       </div>
//     )
//   }

//   const paid      = order.paid_amount || 0
//   const remaining = order.grand_total - paid
//   const progress  = order.grand_total > 0 ? (paid / order.grand_total) * 100 : 0

//   // REJECTED is treated as sitting at RELEASED step in the stepper
//   const currentStepIndex =
//     order.status === "REJECTED"
//       ? workflowSteps.indexOf("RELEASED")
//       : workflowSteps.indexOf(order.status)

//   return (
//     <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

//       {/* ================= HEADER CARD ================= */}
//       <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-5">

//         <button
//           onClick={() => navigate(-1)}
//           className="text-indigo-600 font-medium text-sm hover:text-indigo-700 transition-colors flex items-center gap-1"
//         >
//           ← Back
//         </button>

//         <div className="flex justify-between flex-wrap gap-6">

//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">
//               Sales Order {order.order_no || `#${order.id}`}
//             </h1>
//             <p className="text-gray-500 mt-1">{order.customer_name}</p>

//             <div className="flex flex-wrap items-center gap-2 mt-3">
//               <span
//                 className={`inline-block px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}
//               >
//                 {order.status}
//               </span>

//               {/* Invoice badge — shown once order is INVOICED or beyond */}
//               {order.invoice_id && (
//                 <span className="inline-block px-4 py-1 rounded-full text-sm font-semibold bg-orange-50 text-orange-600 border border-orange-200">
//                   {order.invoice_no || `Invoice #${order.invoice_id}`}
//                 </span>
//               )}
//             </div>

//             {order.status === "REJECTED" && order.rejection_reason && (
//               <p className="mt-2 text-sm text-red-600">
//                 Reason: {order.rejection_reason}
//               </p>
//             )}
//           </div>

//           {/* PAYMENT SUMMARY */}
//           <div className="text-right space-y-1 min-w-[180px]">
//             <p className="text-gray-500 text-sm">Grand Total</p>
//             <p className="font-semibold text-lg text-gray-900">{formatMoney(order.grand_total)}</p>
//             <div className="flex justify-end gap-4 text-sm pt-1">
//               <span className="text-green-600 font-medium">Paid {formatMoney(paid)}</span>
//               <span className="text-red-500 font-medium">Due {formatMoney(remaining)}</span>
//             </div>
//           </div>
//         </div>

//         {/* PAYMENT PROGRESS BAR */}
//         <div>
//           <div className="flex justify-between text-xs text-gray-500 mb-1.5">
//             <span>Payment Progress</span>
//             <span className="font-medium text-gray-700">{Math.round(progress)}%</span>
//           </div>
//           <div className="w-full bg-gray-100 rounded-full h-2.5">
//             <div
//               className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500"
//               style={{ width: `${progress}%` }}
//             />
//           </div>
//         </div>

//         {/* WORKFLOW STEPPER */}
//         <div className="relative flex justify-between mt-6 pt-2">
//           {/* background connecting line */}
//           <div className="absolute top-[26px] left-0 right-0 h-0.5 bg-gray-200 mx-8" aria-hidden />
//           <div
//             className="absolute top-[26px] left-0 h-0.5 bg-indigo-600 mx-8 transition-all duration-500"
//             style={{
//               width:
//                 currentStepIndex > 0
//                   ? `calc(${(currentStepIndex / (workflowSteps.length - 1)) * 100}% - 4rem + ${(currentStepIndex / (workflowSteps.length - 1)) * 64}px)`
//                   : "0%",
//             }}
//             aria-hidden
//           />

//           {workflowSteps.map((step, idx) => {
//             const completed = idx < currentStepIndex
//             const active = idx === currentStepIndex
//             return (
//               <div key={step} className="relative flex-1 text-center z-10">
//                 <div
//                   className={`mx-auto w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold border-4 border-gray-50 transition-colors ${
//                     completed
//                       ? "bg-indigo-600 text-white"
//                       : active
//                       ? "bg-white text-indigo-600 ring-2 ring-indigo-600"
//                       : "bg-gray-200 text-gray-500"
//                   }`}
//                 >
//                   {completed ? <CheckIcon /> : idx + 1}
//                 </div>
//                 <p
//                   className={`text-xs mt-2 ${
//                     active ? "font-semibold text-indigo-700" : "text-gray-500"
//                   }`}
//                 >
//                   {step.replace(/_/g, " ")}
//                 </p>
//               </div>
//             )
//           })}
//         </div>

//       </div>

//       {/* ================= ACTION BAR ================= */}
//       <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap items-center gap-3">

//         {/* DRAFT — Edit + Release + Cancel */}
//         {order.status === "DRAFT" && (
//           <>
//             <button
//               disabled={actionLoading}
//               onClick={() => navigate(`/orders/edit/${id}`)}
//               className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
//             >
//               Edit
//             </button>
//             <button
//               disabled={actionLoading}
//               onClick={releaseOrder}
//               className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
//             >
//               Release
//             </button>
//             <button
//               disabled={actionLoading}
//               onClick={cancelOrder}
//               className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
//             >
//               Cancel
//             </button>
//           </>
//         )}

//         {/* REJECTED — Back to Draft */}
//         {order.status === "REJECTED" &&
//   hasPermission("RELEASE_ORDER") && (
//           <button
//             disabled={actionLoading}
//             onClick={backToDraft}
//             className="px-4 py-2 bg-gray-700 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
//           >
//             Back To Draft
//           </button>
//         )}

//         {/* RELEASED — Approve / Reject / Cancel */}
//         {order.status === "RELEASED" && hasPermission("APPROVE_ORDER") && (
//           <>
//             <button
//               disabled={actionLoading}
//               onClick={approveOrder}
//               className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
//             >
//               Approve
//             </button>
//             <button
//               disabled={actionLoading}
//               onClick={rejectOrder}
//               className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
//             >
//               Reject
//             </button>
//             <button
//               disabled={actionLoading}
//               onClick={cancelOrder}
//               className="px-4 py-2 bg-gray-700 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
//             >
//               Cancel
//             </button>
//           </>
//         )}

//         {/* APPROVED — Generate Invoice / Cancel */}
//         {order.status === "APPROVED" && hasPermission("CREATE_INVOICE") && (
//           <>
//             <button
//               disabled={actionLoading}
//               onClick={generateInvoice}
//               className="px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
//             >
//               Generate Invoice
//             </button>
//             <button
//               disabled={actionLoading}
//               onClick={cancelOrder}
//               className="px-4 py-2 bg-gray-700 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
//             >
//               Cancel
//             </button>
//           </>
//         )}

//         {/* INVOICED — Dispatch */}
//         {order.status === "INVOICED" && hasPermission("DISPATCH_ORDER") && (
//           <button
//             disabled={actionLoading}
//             onClick={dispatchOrder}
//             className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
//           >
//             Dispatch
//           </button>
//         )}

//         {/* DISPATCHED — Record Payment */}
//         {/* {order.status === "DISPATCHED" && remaining > 0 && (isFinancial || isOwner) && (
//           <button
//             disabled={actionLoading}
//             onClick={goToPayment}
//             className="px-4 py-2 bg-emerald-600 text-white rounded disabled:opacity-50"
//           >
//             Record Payment
//           </button>
//         )} */}
//         {/* DISPATCHED — Deliver */}
//         {order.status === "DISPATCHED" && hasPermission("DELIVER_ORDER") && (
//           <button
//             disabled={actionLoading}
//             onClick={deliverOrder}
//             className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-lg hover:bg-teal-700 transition-colors disabled:opacity-50"
//           >
//             Delivered
//           </button>
//         )}

//         {/* DELIVERED — Record Payment */}
//         {order.status === "DELIVERED" &&
//   remaining > 0 &&
//   hasPermission("CREATE_PAYMENT") && (
//           <button
//             disabled={actionLoading}
//             onClick={goToPayment}
//             className="px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50"
//           >
//             Record Payment
//           </button>
//         )}


//         {/* PAID — Close Order */}
//         {order.status === "PAID" && hasPermission("CLOSE_ORDER") && (
//           <button
//             disabled={actionLoading}
//             onClick={closeOrder}
//             className="px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-900 transition-colors disabled:opacity-50"
//           >
//             Close Order
//           </button>
//         )}

//         {actionLoading && (
//           <span className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 italic">
//             <span className="w-3.5 h-3.5 border-2 border-gray-300 border-t-indigo-500 rounded-full animate-spin" />
//             Processing…
//           </span>
//         )}
//       </div>

//       {/* ================= ITEMS + ACTIVITY LAYOUT ================= */}
//       <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">

//         {/* ================= ITEMS TABLE ================= */}
//         <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

//         <div className="px-5 py-4 border-b">
//           <h2 className="text-lg font-semibold text-gray-800">
//             Order Items
//           </h2>

//           <p className="text-sm text-gray-500 mt-1">
//             {order.items.length} item{order.items.length !== 1 ? "s" : ""}
//           </p>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">

//             <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wide">
//               <tr>
//                 <th className="p-4 text-left whitespace-nowrap">
//                   Product
//                 </th>

//                 <th className="p-4 text-right whitespace-nowrap">
//                   Box
//                 </th>

//                 <th className="p-4 text-right whitespace-nowrap">
//                   PCS
//                 </th>

//                 <th className="p-4 text-right whitespace-nowrap">
//                   Qty
//                 </th>

//                 <th className="p-4 text-right whitespace-nowrap">
//                   Price
//                 </th>

//                 <th className="p-4 text-right whitespace-nowrap">
//                   Discount
//                 </th>

//                 <th className="p-4 text-right whitespace-nowrap">
//                   GST
//                 </th>

//                 <th className="p-4 text-left whitespace-nowrap">
//                   Scheme
//                 </th>

//                 <th className="p-4 text-right whitespace-nowrap">
//                   Taxable
//                 </th>

//                 <th className="p-4 text-right whitespace-nowrap">
//                   Total
//                 </th>
//               </tr>
//             </thead>

//             <tbody>

//               {order.items.map((item) => {

//                 const gstPercent = getGstPercent(item)

//                 return (
//                   <tr
//                     key={item.id}
//                     className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
//                       item.is_free_item ? "bg-green-50/60" : ""
//                     }`}
//                   >

//                     {/* PRODUCT */}
//                     <td className="p-4 min-w-[220px]">
//                       <div className="font-medium text-gray-800">
//                         {item.product_name || "-"}
//                       </div>

//                       {item.is_free_item && (
//                         <span className="inline-block mt-1 px-2 py-0.5 text-xs font-semibold rounded bg-green-100 text-green-700">
//                           FREE ITEM
//                         </span>
//                       )}
//                     </td>

//                     {/* BOX */}
//                     <td className="p-4 text-right">
//                       {item.box_qty ?? 0}
//                     </td>

//                     {/* PCS */}
//                     <td className="p-4 text-right">
//                       {item.pcs_qty ?? 0}
//                     </td>

//                     {/* QTY */}
//                     <td className="p-4 text-right font-medium">
//                       {item.quantity ?? 0}

//                       {item.pcs_per_box && item.pcs_per_box > 1 && (
//                         <div className="text-xs text-gray-400">
//                           {item.pcs_per_box} pcs/box
//                         </div>
//                       )}
//                     </td>

//                     {/* PRICE */}
//                     <td className="p-4 text-right">
//                       {formatMoney(Number(item.price || 0))}
//                     </td>

//                     {/* DISCOUNT */}
//                     <td className="p-4 text-right">
//                       {Number(item.discount_percent || 0)}%

//                       {Number(item.discount_amount || 0) > 0 && (
//                         <div className="text-xs text-gray-400">
//                           -{formatMoney(Number(item.discount_amount))}
//                         </div>
//                       )}
//                     </td>

//                     {/* GST */}
//                     <td className="p-4 text-right">
//                       {gstPercent}%

//                       <div className="text-xs text-gray-400">
//                         CGST {Number(item.cgst_percent || 0)}%
//                         {" + "}
//                         SGST {Number(item.sgst_percent || 0)}%
//                       </div>
//                     </td>

//                     {/* SCHEME */}
//                     <td className="p-4">

//                       {item.scheme_name ? (
//                         <div>
//                           <div className="font-medium text-indigo-600">
//                             {item.scheme_name}
//                           </div>

//                           {item.is_free_item && (
//                             <div className="text-xs text-green-600 mt-1">
//                               Free item
//                             </div>
//                           )}
//                         </div>
//                       ) : (
//                         <span className="text-gray-400">
//                           No scheme
//                         </span>
//                       )}

//                     </td>

//                     {/* TAXABLE */}
//                     <td className="p-4 text-right">
//                       {formatMoney(Number(item.taxable_amount || 0))}
//                     </td>

//                     {/* TOTAL */}
//                     <td className="p-4 text-right font-semibold text-gray-900">
//                       {formatMoney(Number(item.line_total || 0))}
//                     </td>

//                   </tr>
//                 )
//               })}

//             </tbody>

//           </table>
//         </div>

//         </div>

//         {/* ================= ACTIVITY TRACKER ================= */}
//         <ActivityTimeline activities={order.activities} />

//       </div>

//     </div>
//   )
// }











"use client"

import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { api } from "../lib/api"

/* ================= HELPERS ================= */

const formatDate = (date?: string) => {
  if (!date) return "-"
  const d = new Date(date)
  return isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-IN")
}

const formatDateTime = (date?: string) => {
  if (!date) return "-"
  const d = new Date(date)
  if (isNaN(d.getTime())) return "-"
  return `${d.toLocaleDateString("en-IN")} · ${d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  })}`
}

const formatMoney = (value?: number) => {
  if (typeof value !== "number") return "₹0.00"
  return `₹${value.toFixed(2)}`
}

const getGstPercent = (item: OrderItem) => {
  const cgst = Number(item.cgst_percent || 0)
  const sgst = Number(item.sgst_percent || 0)

  return cgst + sgst
}

const getInitials = (name?: string) => {
  if (!name) return "?"
  const parts = name.trim().split(/\s+/)
  const initials = parts.slice(0, 2).map((p) => p[0]?.toUpperCase() || "")
  return initials.join("") || "?"
}

/* ================= WORKFLOW ================= */

const workflowSteps = [
  "DRAFT",
  "RELEASED",
  "APPROVED",
  "INVOICED",
  "DISPATCHED",
  "DELIVERED",
  "PAID",
  "CLOSED",
]

const getStatusColor = (status?: string) => {
  switch (status) {
    case "DRAFT":       return "bg-gray-200 text-gray-800"
    case "RELEASED":    return "bg-blue-100 text-blue-700"
    case "APPROVED":    return "bg-indigo-100 text-indigo-700"
    case "INVOICED":    return "bg-orange-100 text-orange-700"
    case "DISPATCHED":  return "bg-purple-100 text-purple-700"
    case "DELIVERED":   return "bg-teal-100 text-teal-700"
    case "PAID":        return "bg-green-100 text-green-700"
    case "REJECTED":    return "bg-red-100 text-red-700"
    case "CANCELLED":   return "bg-red-100 text-red-700"
    case "CLOSED":      return "bg-black text-white"
    default:            return "bg-gray-200 text-gray-700"
  }
}

// Solid dot colors used in the activity timeline (mirrors getStatusColor family)
const getStatusDotColor = (status?: string) => {
  switch (status) {
    case "DRAFT":       return "bg-gray-400"
    case "RELEASED":    return "bg-blue-500"
    case "APPROVED":    return "bg-indigo-500"
    case "INVOICED":    return "bg-orange-500"
    case "DISPATCHED":  return "bg-purple-500"
    case "DELIVERED":   return "bg-teal-500"
    case "PAID":        return "bg-green-500"
    case "REJECTED":    return "bg-red-500"
    case "CANCELLED":   return "bg-red-500"
    case "CLOSED":      return "bg-black"
    case "BACK_TO_DRAFT": return "bg-gray-500"
    default:            return "bg-gray-400"
  }
}

// Human readable default label if `action` isn't provided by the API
const getActivityLabel = (status?: string) => {
  switch (status) {
    case "DRAFT":       return "Order created"
    case "RELEASED":    return "Order released"
    case "APPROVED":    return "Order approved"
    case "REJECTED":    return "Order rejected"
    case "INVOICED":    return "Invoice generated"
    case "DISPATCHED":  return "Order dispatched"
    case "DELIVERED":   return "Order delivered"
    case "PAID":        return "Payment recorded"
    case "CLOSED":      return "Order closed"
    case "CANCELLED":   return "Order cancelled"
    case "BACK_TO_DRAFT": return "Moved back to draft"
    default:            return status?.replace(/_/g, " ") || "Status updated"
  }
}

/* ================= ICONS ================= */

const CheckIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
    <path
      d="M4 10.5L8 14.5L16 6"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const ClockIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" className="w-3.5 h-3.5">
    <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10 6v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

/* ================= TYPES ================= */

interface OrderItem {
  id: number
  product_id: number
  product_name: string

  // Scheme
  scheme_id?: number | null
  scheme_name?: string | null
  is_free_item?: boolean
  parent_order_item_id?: number | null

  // Quantity
  box_qty?: number
  pcs_qty?: number
  pcs_per_box?: number
  quantity: number

  // Pricing
  price: number
  discount_percent?: number
  discount_amount?: number
  taxable_amount?: number

  // GST
  cgst_percent?: number
  sgst_percent?: number
  cgst_amount?: number
  sgst_amount?: number

  // Total
  line_total: number
}

interface OrderActivity {
  id: number
  status: string
  action?: string | null
  remarks?: string | null
  performed_by_name?: string | null
  performed_by_role?: string | null
  created_at: string
}

interface Order {
  id: number
  order_no: string
  customer_name: string
  status: string
  order_date?: string
  grand_total: number
  paid_amount?: number
  rejection_reason?: string
  invoice_id?: number
  invoice_no?: string
  invoiced_at?: string
  invoiced_by?: number
  dispatch_date?: string
  closed_at?: string
  items: OrderItem[]
  activities?: OrderActivity[]
}

/* ================= ACTIVITY TIMELINE ================= */

// Short relative time for the collapsed row ("2h ago", "3d ago")
const getRelativeTime = (date?: string) => {
  if (!date) return "-"
  const d = new Date(date)
  if (isNaN(d.getTime())) return "-"

  const diffMs = Date.now() - d.getTime()
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHr = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHr / 24)

  if (diffSec < 60) return "just now"
  if (diffMin < 60) return `${diffMin}m ago`
  if (diffHr < 24) return `${diffHr}h ago`
  if (diffDay < 30) return `${diffDay}d ago`
  return formatDate(date)
}

function ActivityTimeline({ activities }: { activities?: OrderActivity[] }) {
  const sorted = [...(activities || [])].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-shadow duration-300 hover:shadow-md">
      <div className="px-5 py-4 border-b flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Activity Tracker</h2>
          <p className="text-sm text-gray-500 mt-1 transition-opacity duration-200 group-hover:opacity-0 group-hover:h-0 group-hover:mt-0 overflow-hidden">
            Hover to see full detail
          </p>
        </div>
        <span className="text-xs font-medium text-gray-400 shrink-0">
          {sorted.length} event{sorted.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="px-5 py-5">
        {sorted.length === 0 ? (
          <p className="text-sm text-gray-400 py-6 text-center">
            No activity recorded yet.
          </p>
        ) : (
          <ol className="relative">
            {sorted.map((activity, idx) => {
              const isLast = idx === sorted.length - 1
              return (
                <li
                  key={activity.id}
                  className="relative pl-9 pb-3 group-hover:pb-7 last:pb-0 transition-[padding] duration-300 ease-out"
                >
                  {/* connecting line */}
                  {!isLast && (
                    <span
                      className="absolute left-[9px] top-6 bottom-0 w-px bg-gray-200"
                      aria-hidden
                    />
                  )}

                  {/* dot */}
                  <span
                    className={`absolute left-0 top-0.5 w-[19px] h-[19px] rounded-full ring-4 ring-white ${getStatusDotColor(
                      activity.status
                    )}`}
                    aria-hidden
                  />

                  {/* Always-visible compact row */}
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-gray-800 text-sm">
                      {activity.action || getActivityLabel(activity.status)}
                    </p>
                    <span className="text-xs text-gray-400 group-hover:hidden">
                      · {getRelativeTime(activity.created_at)}
                    </span>
                    <span
                      className={`hidden group-hover:inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold ${getStatusColor(
                        activity.status
                      )}`}
                    >
                      {activity.status.replace(/_/g, " ")}
                    </span>
                  </div>

                  {/* Detail block — collapsed by default, expands on hover of the card */}
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
                    <div className="overflow-hidden">
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold flex items-center justify-center">
                          {getInitials(activity.performed_by_name || undefined)}
                        </span>
                        <span className="text-sm text-gray-700">
                          {activity.performed_by_name || "Unknown user"}
                        </span>
                        {activity.performed_by_role && (
                          <span className="text-xs text-gray-400">
                            · {activity.performed_by_role}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                        <ClockIcon />
                        {formatDateTime(activity.created_at)}
                      </div>

                      {activity.remarks && (
                        <p className="mt-2 text-sm text-gray-600 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2">
                          {activity.remarks}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </div>
  )
}

/* ================= COMPONENT ================= */

export default function OrderDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  const user = JSON.parse(localStorage.getItem("user") || "{}")

  const permissions: string[] = JSON.parse(
    localStorage.getItem("permissions") || "[]"
  )

  const hasPermission = (permission: string) =>
    permissions.includes(permission)

  useEffect(() => { loadOrder() }, [id])

  const loadOrder = async () => {
    try {
      setLoading(true)
      const res = await api.get(`/orders/${id}`)
      setOrder(res.data)
    } catch (err: any) {
      alert(err?.response?.data?.detail || "Failed to load order")
    } finally {
      setLoading(false)
    }
  }

  /* ================= ACTION HANDLER ================= */

  const changeStatus = async (action: string, payload?: any) => {
    try {
      setActionLoading(true)
      const res = await api.post(`/orders/${id}/${action}`, payload || {})
      console.log("SUCCESS:", res.data)
      await loadOrder()
    } catch (err: any) {
      console.log("ERROR FULL:", err.response)
      alert(err?.response?.data?.detail || "Action failed")
    } finally {
      setActionLoading(false)
    }
  }

  /* ================= ACTIONS ================= */

  const releaseOrder = () => {
    if (!confirm("Release this order?")) return
    changeStatus("release")
  }

  const approveOrder = () => {
    if (!confirm("Approve this order?")) return
    changeStatus("approve")
  }

  const rejectOrder = () => {
    const reason = prompt("Enter rejection reason")
    if (!reason) return
    changeStatus("reject", { reason })
  }

  const backToDraft = () => {
    if (!confirm("Move order back to draft?")) return
    changeStatus("back-to-draft")
  }

  const cancelOrder = () => {
    if (!confirm("Cancel this order? This cannot be undone.")) return
    changeStatus("cancel")
  }

  const generateInvoice = () => {
    navigate(`/invoices/new?orderId=${id}`)
  }

  const dispatchOrder = () => {
    if (!confirm("Mark this order as dispatched?")) return
    changeStatus("dispatch")
  }

  const deliverOrder = () => {
    if (!confirm("Mark this order as delivered?")) return
    changeStatus("deliver")
  }

  const goToPayment = () => {
    navigate(`/orders/payments?order_id=${id}`)
  }

  const closeOrder = () => {
    if (!confirm("Close this order?")) return
    changeStatus("close")
  }

  /* ================= RENDER ================= */

  if (loading) {
    return (
      <div className="p-6 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-500">
          <span className="w-5 h-5 border-2 border-gray-300 border-t-indigo-600 rounded-full animate-spin" />
          Loading order…
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="p-6 min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Order not found</p>
      </div>
    )
  }

  const paid      = order.paid_amount || 0
  const remaining = order.grand_total - paid
  const progress  = order.grand_total > 0 ? (paid / order.grand_total) * 100 : 0

  // REJECTED is treated as sitting at RELEASED step in the stepper
  const currentStepIndex =
    order.status === "REJECTED"
      ? workflowSteps.indexOf("RELEASED")
      : workflowSteps.indexOf(order.status)

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

      {/* ================= HEADER CARD ================= */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-5">

        <button
          onClick={() => navigate(-1)}
          className="text-indigo-600 font-medium text-sm hover:text-indigo-700 transition-colors flex items-center gap-1"
        >
          ← Back
        </button>

        <div className="flex justify-between flex-wrap gap-6">

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Sales Order {order.order_no || `#${order.id}`}
            </h1>
            <p className="text-gray-500 mt-1">{order.customer_name}</p>

            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span
                className={`inline-block px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}
              >
                {order.status}
              </span>

              {/* Invoice badge — shown once order is INVOICED or beyond */}
              {order.invoice_id && (
                <span className="inline-block px-4 py-1 rounded-full text-sm font-semibold bg-orange-50 text-orange-600 border border-orange-200">
                  {order.invoice_no || `Invoice #${order.invoice_id}`}
                </span>
              )}
            </div>

            {order.status === "REJECTED" && order.rejection_reason && (
              <p className="mt-2 text-sm text-red-600">
                Reason: {order.rejection_reason}
              </p>
            )}
          </div>

          {/* PAYMENT SUMMARY */}
          <div className="text-right space-y-1 min-w-[180px]">
            <p className="text-gray-500 text-sm">Grand Total</p>
            <p className="font-semibold text-lg text-gray-900">{formatMoney(order.grand_total)}</p>
            <div className="flex justify-end gap-4 text-sm pt-1">
              <span className="text-green-600 font-medium">Paid {formatMoney(paid)}</span>
              <span className="text-red-500 font-medium">Due {formatMoney(remaining)}</span>
            </div>
          </div>
        </div>

        {/* PAYMENT PROGRESS BAR */}
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1.5">
            <span>Payment Progress</span>
            <span className="font-medium text-gray-700">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2.5">
            <div
              className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* WORKFLOW STEPPER */}
        <div className="relative flex justify-between mt-6 pt-2">
          {/* background connecting line */}
          <div className="absolute top-[26px] left-0 right-0 h-0.5 bg-gray-200 mx-8" aria-hidden />
          <div
            className="absolute top-[26px] left-0 h-0.5 bg-indigo-600 mx-8 transition-all duration-500"
            style={{
              width:
                currentStepIndex > 0
                  ? `calc(${(currentStepIndex / (workflowSteps.length - 1)) * 100}% - 4rem + ${(currentStepIndex / (workflowSteps.length - 1)) * 64}px)`
                  : "0%",
            }}
            aria-hidden
          />

          {workflowSteps.map((step, idx) => {
            const completed = idx < currentStepIndex
            const active = idx === currentStepIndex
            return (
              <div key={step} className="relative flex-1 text-center z-10">
                <div
                  className={`mx-auto w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold border-4 border-gray-50 transition-colors ${
                    completed
                      ? "bg-indigo-600 text-white"
                      : active
                      ? "bg-white text-indigo-600 ring-2 ring-indigo-600"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {completed ? <CheckIcon /> : idx + 1}
                </div>
                <p
                  className={`text-xs mt-2 ${
                    active ? "font-semibold text-indigo-700" : "text-gray-500"
                  }`}
                >
                  {step.replace(/_/g, " ")}
                </p>
              </div>
            )
          })}
        </div>

      </div>

      {/* ================= ACTION BAR ================= */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap items-center gap-3">

        {/* DRAFT — Edit + Release + Cancel */}
        {order.status === "DRAFT" && (
          <>
            <button
              disabled={actionLoading}
              onClick={() => navigate(`/orders/edit/${id}`)}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              Edit
            </button>
            <button
              disabled={actionLoading}
              onClick={releaseOrder}
              className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              Release
            </button>
            <button
              disabled={actionLoading}
              onClick={cancelOrder}
              className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
          </>
        )}

        {/* REJECTED — Back to Draft */}
        {order.status === "REJECTED" &&
  hasPermission("RELEASE_ORDER") && (
          <button
            disabled={actionLoading}
            onClick={backToDraft}
            className="px-4 py-2 bg-gray-700 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            Back To Draft
          </button>
        )}

        {/* RELEASED — Approve / Reject / Cancel */}
        {order.status === "RELEASED" && hasPermission("APPROVE_ORDER") && (
          <>
            <button
              disabled={actionLoading}
              onClick={approveOrder}
              className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              Approve
            </button>
            <button
              disabled={actionLoading}
              onClick={rejectOrder}
              className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
            >
              Reject
            </button>
            <button
              disabled={actionLoading}
              onClick={cancelOrder}
              className="px-4 py-2 bg-gray-700 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
          </>
        )}

        {/* APPROVED — Generate Invoice / Cancel */}
        {order.status === "APPROVED" && hasPermission("CREATE_INVOICE") && (
          <>
            <button
              disabled={actionLoading}
              onClick={generateInvoice}
              className="px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
            >
              Generate Invoice
            </button>
            <button
              disabled={actionLoading}
              onClick={cancelOrder}
              className="px-4 py-2 bg-gray-700 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
          </>
        )}

        {/* INVOICED — Dispatch */}
        {order.status === "INVOICED" && hasPermission("DISPATCH_ORDER") && (
          <button
            disabled={actionLoading}
            onClick={dispatchOrder}
            className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
          >
            Dispatch
          </button>
        )}

        {/* DISPATCHED — Record Payment */}
        {/* {order.status === "DISPATCHED" && remaining > 0 && (isFinancial || isOwner) && (
          <button
            disabled={actionLoading}
            onClick={goToPayment}
            className="px-4 py-2 bg-emerald-600 text-white rounded disabled:opacity-50"
          >
            Record Payment
          </button>
        )} */}
        {/* DISPATCHED — Deliver */}
        {order.status === "DISPATCHED" && hasPermission("DELIVER_ORDER") && (
          <button
            disabled={actionLoading}
            onClick={deliverOrder}
            className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-lg hover:bg-teal-700 transition-colors disabled:opacity-50"
          >
            Delivered
          </button>
        )}

        {/* DELIVERED — Record Payment */}
        {order.status === "DELIVERED" &&
  remaining > 0 &&
  hasPermission("CREATE_PAYMENT") && (
          <button
            disabled={actionLoading}
            onClick={goToPayment}
            className="px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50"
          >
            Record Payment
          </button>
        )}


        {/* PAID — Close Order */}
        {order.status === "PAID" && hasPermission("CLOSE_ORDER") && (
          <button
            disabled={actionLoading}
            onClick={closeOrder}
            className="px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-900 transition-colors disabled:opacity-50"
          >
            Close Order
          </button>
        )}

        {actionLoading && (
          <span className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 italic">
            <span className="w-3.5 h-3.5 border-2 border-gray-300 border-t-indigo-500 rounded-full animate-spin" />
            Processing…
          </span>
        )}
      </div>

      {/* ================= ITEMS + ACTIVITY LAYOUT ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">

        {/* ================= ITEMS TABLE ================= */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

        <div className="px-5 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Order Items
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            {order.items.length} item{order.items.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">

            <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wide">
              <tr>
                <th className="p-4 text-left whitespace-nowrap">
                  Product
                </th>

                <th className="p-4 text-right whitespace-nowrap">
                  Box
                </th>

                <th className="p-4 text-right whitespace-nowrap">
                  PCS
                </th>

                <th className="p-4 text-right whitespace-nowrap">
                  Qty
                </th>

                <th className="p-4 text-right whitespace-nowrap">
                  Price
                </th>

                <th className="p-4 text-right whitespace-nowrap">
                  Discount
                </th>

                <th className="p-4 text-right whitespace-nowrap">
                  GST
                </th>

                <th className="p-4 text-left whitespace-nowrap">
                  Scheme
                </th>

                <th className="p-4 text-right whitespace-nowrap">
                  Taxable
                </th>

                <th className="p-4 text-right whitespace-nowrap">
                  Total
                </th>
              </tr>
            </thead>

            <tbody>

              {order.items.map((item) => {

                const gstPercent = getGstPercent(item)

                return (
                  <tr
                    key={item.id}
                    className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                      item.is_free_item ? "bg-green-50/60" : ""
                    }`}
                  >

                    {/* PRODUCT */}
                    <td className="p-4 min-w-[220px]">
                      <div className="font-medium text-gray-800">
                        {item.product_name || "-"}
                      </div>

                      {item.is_free_item && (
                        <span className="inline-block mt-1 px-2 py-0.5 text-xs font-semibold rounded bg-green-100 text-green-700">
                          FREE ITEM
                        </span>
                      )}
                    </td>

                    {/* BOX */}
                    <td className="p-4 text-right">
                      {item.box_qty ?? 0}
                    </td>

                    {/* PCS */}
                    <td className="p-4 text-right">
                      {item.pcs_qty ?? 0}
                    </td>

                    {/* QTY */}
                    <td className="p-4 text-right font-medium">
                      {item.quantity ?? 0}

                      {item.pcs_per_box && item.pcs_per_box > 1 && (
                        <div className="text-xs text-gray-400">
                          {item.pcs_per_box} pcs/box
                        </div>
                      )}
                    </td>

                    {/* PRICE */}
                    <td className="p-4 text-right">
                      {formatMoney(Number(item.price || 0))}
                    </td>

                    {/* DISCOUNT */}
                    <td className="p-4 text-right">
                      {Number(item.discount_percent || 0)}%

                      {Number(item.discount_amount || 0) > 0 && (
                        <div className="text-xs text-gray-400">
                          -{formatMoney(Number(item.discount_amount))}
                        </div>
                      )}
                    </td>

                    {/* GST */}
                    <td className="p-4 text-right">
                      {gstPercent}%

                      <div className="text-xs text-gray-400">
                        CGST {Number(item.cgst_percent || 0)}%
                        {" + "}
                        SGST {Number(item.sgst_percent || 0)}%
                      </div>
                    </td>

                    {/* SCHEME */}
                    <td className="p-4">

                      {item.scheme_name ? (
                        <div>
                          <div className="font-medium text-indigo-600">
                            {item.scheme_name}
                          </div>

                          {item.is_free_item && (
                            <div className="text-xs text-green-600 mt-1">
                              Free item
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-400">
                          No scheme
                        </span>
                      )}

                    </td>

                    {/* TAXABLE */}
                    <td className="p-4 text-right">
                      {formatMoney(Number(item.taxable_amount || 0))}
                    </td>

                    {/* TOTAL */}
                    <td className="p-4 text-right font-semibold text-gray-900">
                      {formatMoney(Number(item.line_total || 0))}
                    </td>

                  </tr>
                )
              })}

            </tbody>

          </table>
        </div>

        </div>

        {/* ================= ACTIVITY TRACKER ================= */}
        <ActivityTimeline activities={order.activities} />

      </div>

    </div>
  )
}