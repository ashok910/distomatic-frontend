// // // // // "use client"

// // // // // import { useEffect, useState } from "react"
// // // // // import { useParams, useNavigate } from "react-router-dom"
// // // // // import { api } from "../lib/api"

// // // // // interface Item {
// // // // //   product_name: string
// // // // //   quantity: number
// // // // //   purchase_price: number
// // // // //   total: number
// // // // // }

// // // // // interface PurchaseOrder {
// // // // //   id: number
// // // // //   supplier_name: string
// // // // //   order_date: string
// // // // //   status: string
// // // // //   subtotal: number
// // // // //   cgst: number
// // // // //   sgst: number
// // // // //   total_amount: number
// // // // //   items: Item[]
// // // // // }

// // // // // export default function PurchaseOrderDetailsPage() {
// // // // //   const { id } = useParams()
// // // // //   const navigate = useNavigate()
// // // // //   const [po, setPo] = useState<PurchaseOrder | null>(null)

// // // // //   useEffect(() => {
// // // // //     api.get(`/purchase-orders/${id}`).then(res => {
// // // // //       setPo(res.data)
// // // // //     })
// // // // //   }, [id])

// // // // //   if (!po) return <div className="p-6">Loading...</div>

// // // // //   return (
// // // // //     <div className="p-6 max-w-5xl mx-auto space-y-6">
// // // // //       <button
// // // // //         onClick={() => navigate("/purchase-orders")}
// // // // //         className="text-indigo-600 underline"
// // // // //       >
// // // // //         ← Back to Purchase Orders
// // // // //       </button>

// // // // //       {/* HEADER LABELS */}
// // // // //       <div className="bg-white shadow rounded p-6 grid grid-cols-2 gap-4">
// // // // //         <div>
// // // // //           <label className="text-sm text-gray-500">Supplier</label>
// // // // //           <p className="font-semibold">{po.supplier_name}</p>
// // // // //         </div>

// // // // //         <div>
// // // // //           <label className="text-sm text-gray-500">PO Number</label>
// // // // //           <p className="font-semibold">#{po.id}</p>
// // // // //         </div>

// // // // //         <div>
// // // // //           <label className="text-sm text-gray-500">Status</label>
// // // // //           <p className="font-semibold">{po.status}</p>
// // // // //         </div>

// // // // //         <div>
// // // // //           <label className="text-sm text-gray-500">Order Date</label>
// // // // //           <p className="font-semibold">
// // // // //             {new Date(po.order_date).toLocaleDateString()}
// // // // //           </p>
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* ITEMS */}
// // // // //       <div className="bg-white shadow rounded p-6">
// // // // //         <h2 className="text-xl font-bold mb-4">Items</h2>

// // // // //         <table className="w-full">
// // // // //           <thead>
// // // // //             <tr className="border-b">
// // // // //               <th className="text-left py-2">Product</th>
// // // // //               <th className="text-center py-2">Qty</th>
// // // // //               <th className="text-right py-2">Price</th>
// // // // //               <th className="text-right py-2">Total</th>
// // // // //             </tr>
// // // // //           </thead>
// // // // //           <tbody>
// // // // //             {po.items.map((i, idx) => (
// // // // //               <tr key={idx} className="border-b">
// // // // //                 <td>{i.product_name}</td>
// // // // //                 <td className="text-center">{i.quantity}</td>
// // // // //                 <td className="text-right">₹{i.purchase_price}</td>
// // // // //                 <td className="text-right">₹{i.total}</td>
// // // // //               </tr>
// // // // //             ))}
// // // // //           </tbody>
// // // // //         </table>
// // // // //       </div>

// // // // //       {/* TOTALS */}
// // // // //       <div className="bg-white shadow rounded p-6 space-y-2">
// // // // //         <div className="flex justify-between">
// // // // //           <span>Subtotal</span>
// // // // //           <span>₹{po.subtotal}</span>
// // // // //         </div>
// // // // //         <div className="flex justify-between">
// // // // //           <span>CGST</span>
// // // // //           <span>₹{po.cgst}</span>
// // // // //         </div>
// // // // //         <div className="flex justify-between">
// // // // //           <span>SGST</span>
// // // // //           <span>₹{po.sgst}</span>
// // // // //         </div>
// // // // //         <div className="flex justify-between font-bold text-lg">
// // // // //           <span>Grand Total</span>
// // // // //           <span>₹{po.total_amount}</span>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   )
// // // // // }




// // // // "use client"

// // // // import { useEffect, useState } from "react"
// // // // import { useParams, useNavigate } from "react-router-dom"
// // // // import { api } from "../lib/api"

// // // // /* ================= TYPES ================= */

// // // // interface POItem {
// // // //   product_name: string
// // // //   qty: number
// // // //   unit_price: number
// // // //   line_total: number
// // // // }

// // // // interface PurchaseOrder {
// // // //   id: number
// // // //   vendor_name: string
// // // //   po_no: string
// // // //   po_date: string
// // // //   status: "CREATED" | "APPROVED" | "RECEIVED" | "CANCELLED"
// // // //   total_amount: number
// // // //   items: POItem[]
// // // // }

// // // // /* ================= PAGE ================= */

// // // // export default function PurchaseOrderDetailPage() {
// // // //   const { id } = useParams()
// // // //   const navigate = useNavigate()

// // // //   const [po, setPo] = useState<PurchaseOrder | null>(null)
// // // //   const [loading, setLoading] = useState(true)
// // // //   const [actionLoading, setActionLoading] = useState(false)

// // // //   /* ================= LOAD PO ================= */

// // // //   useEffect(() => {
// // // //     fetchPO()
// // // //     // eslint-disable-next-line
// // // //   }, [id])

// // // //   const fetchPO = async () => {
// // // //     try {
// // // //       const res = await api.get(`/purchase-orders/${id}`)
// // // //       setPo(res.data)
// // // //     } catch (err) {
// // // //       alert("Purchase Order not found")
// // // //       navigate("/purchase-orders")
// // // //     } finally {
// // // //       setLoading(false)
// // // //     }
// // // //   }

// // // //   /* ================= ACTIONS ================= */

// // // //   const receivePO = async () => {
// // // //     if (!window.confirm("Receive this Purchase Order and update stock?")) return

// // // //     try {
// // // //       setActionLoading(true)
// // // //       await api.post(`/purchase-orders/${id}/receive`)
// // // //       alert("Purchase Order received & stock updated")
// // // //       fetchPO()
// // // //     } catch {
// // // //       alert("Failed to receive Purchase Order")
// // // //     } finally {
// // // //       setActionLoading(false)
// // // //     }
// // // //   }

// // // //   const cancelPO = async () => {
// // // //     if (!window.confirm("Cancel this Purchase Order?")) return

// // // //     try {
// // // //       setActionLoading(true)
// // // //       await api.post(`/purchase-orders/${id}/cancel`)
// // // //       alert("Purchase Order cancelled")
// // // //       fetchPO()
// // // //     } catch {
// // // //       alert("Failed to cancel Purchase Order")
// // // //     } finally {
// // // //       setActionLoading(false)
// // // //     }
// // // //   }

// // // //   /* ================= HELPERS ================= */

// // // //   const statusBadge = (status: string) => {
// // // //     const map: Record<string, string> = {
// // // //       CREATED: "bg-yellow-100 text-yellow-700",
// // // //       APPROVED: "bg-blue-100 text-blue-700",
// // // //       RECEIVED: "bg-green-100 text-green-700",
// // // //       CANCELLED: "bg-red-100 text-red-700",
// // // //     }

// // // //     return (
// // // //       <span
// // // //         className={`px-3 py-1 rounded text-sm font-semibold ${map[status]}`}
// // // //       >
// // // //         {status}
// // // //       </span>
// // // //     )
// // // //   }

// // // //   /* ================= RENDER ================= */

// // // //   if (loading) {
// // // //     return <div className="p-6">Loading purchase order...</div>
// // // //   }

// // // //   if (!po) return null

// // // //   return (
// // // //     <div className="p-6 max-w-6xl mx-auto space-y-6">

// // // //       {/* BACK */}
// // // //       <button
// // // //         onClick={() => navigate("/purchase-orders")}
// // // //         className="text-indigo-600 underline"
// // // //       >
// // // //         ← Back to Purchase Orders
// // // //       </button>

// // // //       {/* HEADER */}
// // // //       <div className="bg-white rounded shadow p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
// // // //         <div>
// // // //           <label className="text-xs text-gray-500">Vendor</label>
// // // //           <p className="font-semibold">{po.vendor_name}</p>
// // // //         </div>

// // // //         <div>
// // // //           <label className="text-xs text-gray-500">PO Number</label>
// // // //           <p className="font-semibold">{po.po_no}</p>
// // // //         </div>

// // // //         <div>
// // // //           <label className="text-xs text-gray-500">PO Date</label>
// // // //           <p className="font-semibold">
// // // //             {new Date(po.po_date).toLocaleDateString("en-IN")}
// // // //           </p>
// // // //         </div>

// // // //         <div>
// // // //           <label className="text-xs text-gray-500">Status</label>
// // // //           <div>{statusBadge(po.status)}</div>
// // // //         </div>
// // // //       </div>

// // // //       {/* ACTION BUTTONS */}
// // // //       <div className="flex justify-end gap-3">
// // // //         {po.status === "CREATED" && (
// // // //           <>
// // // //             <button
// // // //               onClick={receivePO}
// // // //               disabled={actionLoading}
// // // //               className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700 disabled:opacity-50"
// // // //             >
// // // //               Receive PO
// // // //             </button>

// // // //             <button
// // // //               onClick={cancelPO}
// // // //               disabled={actionLoading}
// // // //               className="bg-red-600 text-white px-5 py-2 rounded hover:bg-red-700 disabled:opacity-50"
// // // //             >
// // // //               Cancel PO
// // // //             </button>
// // // //           </>
// // // //         )}

// // // //         {po.status === "RECEIVED" && (
// // // //           <span className="text-green-700 font-semibold">
// // // //             ✔ Stock Updated
// // // //           </span>
// // // //         )}
// // // //       </div>

// // // //       {/* ITEMS */}
// // // //       <div className="bg-white rounded shadow p-6">
// // // //         <h2 className="text-xl font-bold mb-4">Purchase Items</h2>

// // // //         <table className="w-full text-sm">
// // // //           <thead className="bg-gray-100">
// // // //             <tr>
// // // //               <th className="p-2 text-left">Product</th>
// // // //               <th className="p-2 text-center">Qty</th>
// // // //               <th className="p-2 text-right">Unit Price</th>
// // // //               <th className="p-2 text-right">Line Total</th>
// // // //             </tr>
// // // //           </thead>

// // // //           <tbody>
// // // //             {po.items.map((item, idx) => (
// // // //               <tr key={idx} className="border-b">
// // // //                 <td className="p-2">{item.product_name}</td>
// // // //                 <td className="p-2 text-center">{item.qty}</td>
// // // //                 <td className="p-2 text-right">₹{item.unit_price}</td>
// // // //                 <td className="p-2 text-right font-medium">
// // // //                   ₹{item.line_total}
// // // //                 </td>
// // // //               </tr>
// // // //             ))}
// // // //           </tbody>
// // // //         </table>
// // // //       </div>

// // // //       {/* TOTAL */}
// // // //       <div className="bg-white rounded shadow p-6 flex justify-end">
// // // //         <div className="text-right">
// // // //           <p className="text-sm text-gray-500">Grand Total</p>
// // // //           <p className="text-2xl font-bold text-indigo-700">
// // // //             ₹{po.total_amount}
// // // //           </p>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   )
// // // // }




// // // "use client"

// // // import { useEffect, useState } from "react"
// // // import { useParams, useNavigate } from "react-router-dom"
// // // import { api } from "../lib/api"

// // // /* ================= TYPES ================= */

// // // interface POItem {
// // //   product_id: number
// // //   quantity: number
// // //   price: number
// // //   total: number
// // // }

// // // interface PurchaseOrder {
// // //   id: number
// // //   vendor_id: number
// // //   po_no: string
// // //   status: "CREATED" | "RECEIVED" | "CANCELLED"
// // //   total_amount: number
// // //   created_at: string
// // //   items: POItem[]
// // // }

// // // interface Vendor {
// // //   id: number
// // //   name: string
// // // }

// // // interface Product {
// // //   id: number
// // //   product: string
// // // }

// // // /* ================= PAGE ================= */

// // // export default function PurchaseOrderDetailPage() {
// // //   const { id } = useParams()
// // //   const navigate = useNavigate()

// // //   const [po, setPo] = useState<PurchaseOrder | null>(null)
// // //   const [vendors, setVendors] = useState<Vendor[]>([])
// // //   const [products, setProducts] = useState<Product[]>([])
// // //   const [loading, setLoading] = useState(true)

// // //   /* ================= LOAD DATA ================= */

// // //   useEffect(() => {
// // //     loadAll()
// // //   }, [id])

// // //   const loadAll = async () => {
// // //     try {
// // //       setLoading(true)

// // //       const [poRes, vendorRes, productRes] = await Promise.all([
// // //         api.get(`/purchase-orders/${id}`),
// // //         api.get("/vendors/"),
// // //         api.get("/products/"),
// // //       ])

// // //       setPo(poRes.data)
// // //       setVendors(vendorRes.data)
// // //       setProducts(productRes.data)
// // //     } catch {
// // //       alert("Purchase Order not found")
// // //       navigate("/purchase-orders")
// // //     } finally {
// // //       setLoading(false)
// // //     }
// // //   }

// // //   /* ================= HELPERS ================= */

// // //   const vendorName = po
// // //     ? vendors.find(v => v.id === po.vendor_id)?.name || "—"
// // //     : "—"

// // //   const productName = (productId: number) =>
// // //     products.find(p => p.id === productId)?.product || "—"

// // //   const statusBadge = (status: PurchaseOrder["status"]) => {
// // //     const map: Record<string, string> = {
// // //       CREATED: "bg-yellow-100 text-yellow-700",
// // //       RECEIVED: "bg-green-100 text-green-700",
// // //       CANCELLED: "bg-red-100 text-red-700",
// // //     }

// // //     return (
// // //       <span className={`px-3 py-1 rounded text-sm font-semibold ${map[status]}`}>
// // //         {status}
// // //       </span>
// // //     )
// // //   }

// // //   /* ================= ACTIONS ================= */

// // //   const receivePO = async () => {
// // //     if (!window.confirm("Receive PO and update stock?")) return
// // //     await api.post(`/purchase-orders/${id}/receive`)
// // //     alert("Stock updated successfully")
// // //     loadAll()
// // //   }

// // //   /* ================= UI ================= */

// // //   if (loading) return <div className="p-6">Loading purchase order…</div>
// // //   if (!po) return null

// // //   return (
// // //     <div className="p-6 max-w-6xl mx-auto space-y-6">

// // //       {/* BACK */}
// // //       <button
// // //         onClick={() => navigate("/purchase-orders")}
// // //         className="text-indigo-600 underline"
// // //       >
// // //         ← Back to Purchase Orders
// // //       </button>

// // //       {/* HEADER */}
// // //       <div className="bg-white rounded shadow p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
// // //         <div>
// // //           <label className="text-xs text-gray-500">Vendor</label>
// // //           <p className="font-semibold">{vendorName}</p>
// // //         </div>

// // //         <div>
// // //           <label className="text-xs text-gray-500">PO Number</label>
// // //           <p className="font-semibold">{po.po_no}</p>
// // //         </div>

// // //         <div>
// // //           <label className="text-xs text-gray-500">PO Date</label>
// // //           <p className="font-semibold">
// // //             {new Date(po.created_at).toLocaleDateString("en-IN")}
// // //           </p>
// // //         </div>

// // //         <div>
// // //           <label className="text-xs text-gray-500">Status</label>
// // //           {statusBadge(po.status)}
// // //         </div>
// // //       </div>

// // //       {/* ACTION */}
// // //       {po.status === "CREATED" && (
// // //         <div className="flex justify-end gap-3">
// // //           <button
// // //             onClick={receivePO}
// // //             className="bg-green-600 text-white px-5 py-2 rounded"
// // //           >
// // //             Receive Purchase Order
// // //           </button>
// // //         </div>
// // //       )}

// // //       {/* ITEMS */}
// // //       <div className="bg-white rounded shadow p-6">
// // //         <h2 className="text-xl font-bold mb-4">Purchase Items</h2>

// // //         <table className="w-full text-sm">
// // //           <thead className="bg-gray-100">
// // //             <tr>
// // //               <th className="p-2 text-left">Product</th>
// // //               <th className="p-2 text-center">Qty</th>
// // //               <th className="p-2 text-right">Unit Price</th>
// // //               <th className="p-2 text-right">Line Total</th>
// // //             </tr>
// // //           </thead>

// // //           <tbody>
// // //             {po.items.length === 0 && (
// // //               <tr>
// // //                 <td colSpan={4} className="p-4 text-center text-gray-500">
// // //                   No items found
// // //                 </td>
// // //               </tr>
// // //             )}

// // //             {po.items.map((item, idx) => (
// // //               <tr key={idx} className="border-b">
// // //                 <td className="p-2">{productName(item.product_id)}</td>
// // //                 <td className="p-2 text-center">{item.quantity}</td>
// // //                 <td className="p-2 text-right">₹{item.price}</td>
// // //                 <td className="p-2 text-right font-semibold">
// // //                   ₹{item.total}
// // //                 </td>
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>
// // //       </div>

// // //       {/* TOTAL */}
// // //       <div className="bg-white rounded shadow p-6 flex justify-end">
// // //         <div className="text-right">
// // //           <p className="text-sm text-gray-500">Grand Total</p>
// // //           <p className="text-2xl font-bold text-indigo-700">
// // //             ₹{po.total_amount}
// // //           </p>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   )
// // // }










// // // // // all working above version 1
// // // "use client"

// // // import { useEffect, useState } from "react"
// // // import { useParams, useNavigate } from "react-router-dom"
// // // import { api } from "../lib/api"
// // // import { useLocation } from "react-router-dom"



// // // /* ================= TYPES ================= */

// // // interface POItem {

// // //   id: number

// // //   product_id: number

// // //   qty: number

// // //   uom: string

// // //   pcs_per_box: number

// // //   box_per_crate: number

// // //   pcs_price: number

// // //   box_price: number

// // //   crate_price: number

// // //   gst_percent: number

// // //   base_qty: number

// // //   base_price: number

// // //   amount: number
// // // }

// // // interface PurchaseOrder {
// // //   id: number
// // //   vendor_id: number
// // //   po_no: string
// // //   status: "CREATED" | "RECEIVED" | "CANCELLED"
// // //   subtotal?: number
// // //   cgst?: number
// // //   sgst?: number
// // //   total_amount?: number
// // //   created_at: string
// // //   items?: POItem[]
// // // }

// // // interface Vendor {
// // //   id: number
// // //   name: string
// // // }

// // // interface Product {
// // //   id: number
// // //   product: string
// // // }

// // // /* ================= PAGE ================= */

// // // export default function PurchaseOrderDetailPage() {
// // //   const { id } = useParams()
// // //   const navigate = useNavigate()

// // //   const [po, setPo] = useState<PurchaseOrder | null>(null)
// // //   const [vendors, setVendors] = useState<Vendor[]>([])
// // //   const [products, setProducts] = useState<Product[]>([])
// // //   const [loading, setLoading] = useState(true)

// // //   const location = useLocation()
// // //   const from = location.state?.from
// // //   /* ================= LOAD DATA ================= */

// // //   useEffect(() => {
// // //     loadAll()
// // //   }, [id])

// // //   const loadAll = async () => {
// // //     try {
// // //       setLoading(true)

// // //       const [poRes, vendorRes, productRes] = await Promise.all([
// // //         api.get(`/purchase-orders/${id}`),
// // //         api.get("/vendors/"),
// // //         api.get("/products/"),
// // //       ])

// // //       setPo(poRes.data)
// // //       setVendors(vendorRes.data)
// // //       setProducts(productRes.data)

// // //     } catch (err) {
// // //       alert("Purchase Order not found")
// // //       navigate("/purchase-orders")
// // //     } finally {
// // //       setLoading(false)
// // //     }
// // //   }

// // //   /* ================= HELPERS ================= */

// // //   const vendorName =
// // //     vendors.find(v => v.id === po?.vendor_id)?.name || "—"

// // //   const productName = (pid: number) =>
// // //     products.find(p => p.id === pid)?.product || "—"

// // //   /* ================= ACTIONS ================= */

// // //   const receivePO = async () => {
// // //     if (!confirm("Receive this PO and update stock?")) return
// // //     await api.post(`/purchase-orders/${id}/receive`)
// // //     alert("Purchase Order received")
// // //     navigate("/purchase-orders")
// // //   }

// // //   const cancelPO = async () => {
// // //     if (!confirm("Cancel this Purchase Order?")) return
// // //     await api.post(`/purchase-orders/${id}/cancel`)
// // //     alert("Purchase Order cancelled")
// // //     navigate("/purchase-orders")
// // //   }

// // //   const deletePO = async () => {
// // //     if (!confirm("Delete this Purchase Order permanently?")) return
// // //     await api.delete(`/purchase-orders/${id}`)
// // //     alert("Purchase Order deleted")
// // //     navigate("/purchase-orders")
// // //   }

// // //   /* ================= UI ================= */

// // //   if (loading) return <div className="p-6">Loading purchase order…</div>

// // //   if (!po) {
// // //     return <div className="p-6 text-red-500">No Purchase Order found</div>
// // //   }

// // //   return (
// // //     <div className="p-6 max-w-6xl mx-auto space-y-6">

// // //       {/* BACK */}
// // //       {/* <button
// // //         onClick={() => navigate("/purchase-orders")}
// // //         className="text-indigo-600 underline"
// // //       >
// // //         ← Back to Purchase Orders
// // //       </button> */}
// // //       <button
// // //         onClick={() => {
// // //           if (from === "purchase-returns") {
// // //             navigate("/purchase-returns")
// // //           } else {
// // //             navigate("/purchase-orders")
// // //           }
// // //         }}
// // //         className="text-indigo-600 underline"
// // //       >
// // //         ← Back 
// // //       </button>

// // //       {/* HEADER */}
// // //       <div className="bg-white rounded shadow p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
// // //         <div>
// // //           <p className="text-xs text-gray-500">Vendor</p>
// // //           <p className="font-semibold">{vendorName}</p>
// // //         </div>

// // //         <div>
// // //           <p className="text-xs text-gray-500">PO Number</p>
// // //           <p className="font-semibold">{po.po_no}</p>
// // //         </div>

// // //         <div>
// // //           <p className="text-xs text-gray-500">PO Date</p>
// // //           <p className="font-semibold">
// // //             {new Date(po.created_at).toLocaleDateString("en-IN")}
// // //           </p>

          
// // //         </div>

// // //         <div>
// // //           <p className="text-xs text-gray-500">Status</p>
// // //           <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded text-sm">
// // //             {po.status}
// // //           </span>
// // //         </div>
// // //       </div>

// // //       {/* ACTION BUTTONS */}
// // //       {po.status === "CREATED" && (
// // //         <div className="flex justify-end gap-3">
// // //           <button
// // //             onClick={receivePO}
// // //             className="bg-green-600 text-white px-5 py-2 rounded"
// // //           >
// // //             Receive PO
// // //           </button>

// // //           <button
// // //             onClick={cancelPO}
// // //             className="bg-orange-500 text-white px-5 py-2 rounded"
// // //           >
// // //             Cancel PO
// // //           </button>

// // //           <button
// // //             onClick={deletePO}
// // //             className="bg-red-600 text-white px-5 py-2 rounded"
// // //           >
// // //             Delete PO
// // //           </button>
// // //         </div>
// // //       )}

// // //       {/* ITEMS */}
// // //       {/* ITEMS */}
// // //       <div className="bg-white rounded shadow p-6">

// // //       <h2 className="text-2xl font-bold mb-6">
// // //         Purchase Items
// // //       </h2>

// // //       <div className="overflow-x-auto">

// // //         <table className="w-full border text-sm">

// // //           <thead className="bg-gray-100 text-gray-700">

// // //             <tr>

// // //               <th className="p-3 text-left">PRODUCT</th>

// // //               <th className="p-3 text-center">PCS / BOX</th>

// // //               <th className="p-3 text-center">BOX / CRATE</th>

// // //               <th className="p-3 text-right">PCS PRICE</th>

// // //               <th className="p-3 text-right">BOX PRICE</th>

// // //               <th className="p-3 text-right">CRATE PRICE</th>

// // //               <th className="p-3 text-center">QTY</th>

// // //               <th className="p-3 text-center">UOM</th>

// // //               <th className="p-3 text-center">GST%</th>

// // //               <th className="p-3 text-right">AMOUNT</th>

// // //             </tr>

// // //           </thead>

// // //           <tbody>

// // //             {po?.items?.length ? (

// // //               po.items.map((item) => {

// // //                 const boxCount =
// // //                   Math.floor(item.base_qty / item.pcs_per_box)

// // //                 const remainingPcs =
// // //                   item.base_qty % item.pcs_per_box

// // //                 return (

// // //                   <tr
// // //                     key={item.id}
// // //                     className="border-b hover:bg-gray-50"
// // //                   >

// // //                     <td className="p-3">

// // //                       <div className="font-medium">
// // //                         {productName(item.product_id)}
// // //                       </div>

// // //                       <div className="text-xs text-gray-500 mt-1">

// // //                         {boxCount} Box {remainingPcs} Pcs

// // //                       </div>

// // //                     </td>

// // //                     <td className="p-3 text-center">
// // //                       {item.pcs_per_box}
// // //                     </td>

// // //                     <td className="p-3 text-center">
// // //                       {item.box_per_crate}
// // //                     </td>

// // //                     <td className="p-3 text-right">
// // //                       ₹{item.pcs_price.toFixed(2)}
// // //                     </td>

// // //                     <td className="p-3 text-right">
// // //                       ₹{item.box_price.toFixed(2)}
// // //                     </td>

// // //                     <td className="p-3 text-right">
// // //                       ₹{item.crate_price.toFixed(2)}
// // //                     </td>

// // //                     <td className="p-3 text-center font-semibold">
// // //                       {item.qty}
// // //                     </td>

// // //                     <td className="p-3 text-center">
// // //                       {item.uom}
// // //                     </td>

// // //                     <td className="p-3 text-center">
// // //                       {item.gst_percent}%
// // //                     </td>

// // //                     <td className="p-3 text-right font-bold text-indigo-700">
// // //                       ₹{item.amount.toFixed(2)}
// // //                     </td>

// // //                   </tr>
// // //                 )
// // //               })

// // //             ) : (

// // //               <tr>
// // //                 <td
// // //                   colSpan={10}
// // //                   className="p-6 text-center text-gray-500"
// // //                 >
// // //                   No items found
// // //                 </td>
// // //               </tr>

// // //             )}

// // //           </tbody>

// // //         </table>

// // //       </div>

// // //       </div>

// // //       {/* TOTAL */}
// // //       <div className="bg-white rounded shadow p-6 max-w-md ml-auto">
// // //         <div className="flex justify-between mb-2">
// // //           <span>Subtotal</span>
// // //           <span>₹{(po.subtotal ?? 0).toFixed(2)}</span>
// // //         </div>

// // //         <div className="flex justify-between mb-2">
// // //           <span>CGST</span>
// // //           <span>₹{(po.cgst ?? 0).toFixed(2)}</span>
// // //         </div>

// // //         <div className="flex justify-between mb-2">
// // //           <span>SGST</span>
// // //           <span>₹{(po.sgst ?? 0).toFixed(2)}</span>
// // //         </div>

// // //         <hr className="my-2" />

// // //         <div className="flex justify-between font-bold text-lg text-indigo-700">
// // //           <span>Grand Total</span>
// // //           <span>₹{(po.total_amount ?? 0).toFixed(2)}</span>
// // //         </div>
// // //       </div>

// // //     </div>
// // //   )
// // // }




// // // PIR IN PO 
// // "use client"

// // import { useEffect, useState } from "react"
// // import { useParams, useNavigate, useLocation } from "react-router-dom"
// // import { api } from "../lib/api"

// // /* ================= TYPES ================= */

// // interface POItem {
// //   id: number
// //   product_id: number
// //   qty: number
// //   uom: string
// //   pcs_per_box: number
// //   box_per_crate: number
// //   pcs_price: number
// //   box_price: number
// //   crate_price: number
// //   gst_percent: number
// //   discount_percent: number
// //   cess_percent: number
// //   base_qty: number
// //   base_price: number
// //   amount: number
// // }

// // interface PurchaseOrder {
// //   id: number
// //   vendor_id: number
// //   po_no: string
// //   status: "CREATED" | "RECEIVED" | "CANCELLED"
// //   subtotal?: number
// //   cgst?: number
// //   sgst?: number
// //   discount?: number
// //   cess?: number
// //   total_amount?: number
// //   created_at: string
// //   items?: POItem[]
// // }

// // interface Vendor {
// //   id: number
// //   name: string
// // }

// // interface Product {
// //   id: number
// //   product: string
// // }

// // /* ================= STATUS CONFIG ================= */

// // const STATUS_STYLES: Record<string, { bg: string; color: string; dot: string; label: string }> = {
// //   CREATED:   { bg: "#fff8ec", color: "#b35d00", dot: "#c47209", label: "Created"   },
// //   RECEIVED:  { bg: "#e9f5ee", color: "#1e4d38", dot: "#2d6a4f", label: "Received"  },
// //   CANCELLED: { bg: "#fff1f0", color: "#c0392b", dot: "#e53e3e", label: "Cancelled" },
// // }

// // /* ================= PAGE ================= */

// // export default function PurchaseOrderDetailPage() {
// //   const { id } = useParams()
// //   const navigate = useNavigate()
// //   const location = useLocation()
// //   const from = location.state?.from

// //   const [po, setPo] = useState<PurchaseOrder | null>(null)
// //   const [vendors, setVendors] = useState<Vendor[]>([])
// //   const [products, setProducts] = useState<Product[]>([])
// //   const [loading, setLoading] = useState(true)

// //   /* ================= LOAD DATA ================= */

// //   useEffect(() => { loadAll() }, [id])

// //   const loadAll = async () => {
// //     try {
// //       setLoading(true)
// //       const [poRes, vendorRes, productRes] = await Promise.all([
// //         api.get(`/purchase-orders/${id}`),
// //         api.get("/vendors/"),
// //         api.get("/products/"),
// //       ])
// //       setPo(poRes.data)
// //       setVendors(vendorRes.data)
// //       setProducts(productRes.data)
// //     } catch {
// //       alert("Purchase Order not found")
// //       navigate("/purchase-orders")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   /* ================= HELPERS ================= */

// //   const vendorName = vendors.find(v => v.id === po?.vendor_id)?.name || "—"
// //   const productName = (pid: number) => products.find(p => p.id === pid)?.product || "—"

// //   const totalLines = po?.items?.length ?? 0
// //   const totalBasePCS = po?.items?.reduce((s, i) => s + (i.base_qty || 0), 0) ?? 0
// //   const totalGST = ((po?.cgst ?? 0) + (po?.sgst ?? 0))

// //   /* ================= ACTIONS ================= */

// //   const receivePO = async () => {
// //     if (!confirm("Receive this PO and update stock?")) return
// //     await api.post(`/purchase-orders/${id}/receive`)
// //     alert("Purchase Order received")
// //     navigate("/purchase-orders")
// //   }

// //   const cancelPO = async () => {
// //     if (!confirm("Cancel this Purchase Order?")) return
// //     await api.post(`/purchase-orders/${id}/cancel`)
// //     alert("Purchase Order cancelled")
// //     navigate("/purchase-orders")
// //   }

// //   const deletePO = async () => {
// //     if (!confirm("Delete this Purchase Order permanently?")) return
// //     await api.delete(`/purchase-orders/${id}`)
// //     alert("Purchase Order deleted")
// //     navigate("/purchase-orders")
// //   }

// //   /* ================= UI ================= */

// //   if (loading) {
// //     return (
// //       <div style={{ fontFamily: "'DM Sans', sans-serif", padding: "48px 32px", color: "#aaa", fontSize: 14 }}>
// //         Loading purchase order…
// //       </div>
// //     )
// //   }

// //   if (!po) {
// //     return (
// //       <div style={{ fontFamily: "'DM Sans', sans-serif", padding: "48px 32px", color: "#e53e3e", fontSize: 14 }}>
// //         No Purchase Order found
// //       </div>
// //     )
// //   }

// //   const statusCfg = STATUS_STYLES[po.status] ?? STATUS_STYLES.CREATED

// //   return (
// //     <>
// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

// //         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

// //         .pod-root {
// //           font-family: 'DM Sans', sans-serif;
// //           background: #f4f3f0;
// //           min-height: 100vh;
// //           padding: 36px 32px 64px;
// //           color: #1a1a18;
// //         }

// //         /* ── NAV ── */
// //         .pod-back {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 6px;
// //           font-size: 12px;
// //           font-weight: 600;
// //           color: #888;
// //           background: none;
// //           border: none;
// //           cursor: pointer;
// //           padding: 0;
// //           margin-bottom: 24px;
// //           letter-spacing: 0.02em;
// //           transition: color 0.15s;
// //         }
// //         .pod-back:hover { color: #1a1a18; }
// //         .pod-back-arrow { font-size: 15px; }

// //         /* ── PAGE HEADER ── */
// //         .pod-page-header {
// //           display: flex;
// //           align-items: flex-start;
// //           justify-content: space-between;
// //           margin-bottom: 24px;
// //           flex-wrap: wrap;
// //           gap: 16px;
// //         }
// //         .pod-eyebrow {
// //           font-size: 10px;
// //           font-weight: 700;
// //           letter-spacing: 0.14em;
// //           text-transform: uppercase;
// //           color: #2d6a4f;
// //           margin-bottom: 5px;
// //         }
// //         .pod-title {
// //           font-size: 26px;
// //           font-weight: 700;
// //           letter-spacing: -0.6px;
// //           line-height: 1;
// //         }
// //         .pod-title-mono {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 18px;
// //           font-weight: 700;
// //           color: #2d6a4f;
// //           letter-spacing: -0.3px;
// //         }
// //         .pod-actions {
// //           display: flex;
// //           align-items: center;
// //           gap: 10px;
// //           flex-wrap: wrap;
// //         }

// //         /* ── BUTTONS ── */
// //         .btn {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 6px;
// //           border: none;
// //           border-radius: 9px;
// //           padding: 9px 18px;
// //           font-size: 13px;
// //           font-weight: 700;
// //           font-family: 'DM Sans', sans-serif;
// //           cursor: pointer;
// //           transition: opacity 0.15s, transform 0.1s;
// //           letter-spacing: 0.01em;
// //         }
// //         .btn:hover { opacity: 0.88; }
// //         .btn:active { transform: scale(0.97); }
// //         .btn-receive  { background: #2d6a4f; color: #fff; box-shadow: 0 2px 8px rgba(45,106,79,0.25); }
// //         .btn-cancel   { background: #fff8ec; color: #b35d00; border: 1.5px solid #f0d898; }
// //         .btn-delete   { background: #fff1f0; color: #c0392b; border: 1.5px solid #f5c5c0; }
// //         .btn-print    { background: #fff; color: #555; border: 1.5px solid #e4e2dc; }

// //         /* ── CARDS ── */
// //         .pod-card {
// //           background: #fff;
// //           border: 1.5px solid #e4e2dc;
// //           border-radius: 14px;
// //           overflow: hidden;
// //           margin-bottom: 16px;
// //           box-shadow: 0 2px 8px rgba(0,0,0,0.04);
// //         }
// //         .pod-card-header {
// //           display: flex;
// //           align-items: center;
// //           justify-content: space-between;
// //           padding: 13px 20px;
// //           border-bottom: 1px solid #f0ede8;
// //           background: #fafaf8;
// //         }
// //         .pod-card-label {
// //           font-size: 10px;
// //           font-weight: 700;
// //           letter-spacing: 0.12em;
// //           text-transform: uppercase;
// //           color: #aaa;
// //         }

// //         /* ── SUMMARY TOP CARD ── */
// //         .pod-summary-grid {
// //           display: grid;
// //           grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
// //           gap: 0;
// //         }
// //         .pod-summary-cell {
// //           padding: 18px 22px;
// //           border-right: 1px solid #f0ede8;
// //         }
// //         .pod-summary-cell:last-child { border-right: none; }
// //         .pod-summary-label {
// //           font-size: 9.5px;
// //           font-weight: 700;
// //           letter-spacing: 0.1em;
// //           text-transform: uppercase;
// //           color: #b0aca4;
// //           margin-bottom: 6px;
// //         }
// //         .pod-summary-value {
// //           font-size: 15px;
// //           font-weight: 700;
// //           color: #1a1a18;
// //           line-height: 1.2;
// //         }
// //         .pod-summary-value.mono {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 14px;
// //           letter-spacing: -0.3px;
// //         }
// //         .pod-summary-value.green { color: #2d6a4f; }

// //         /* ── STATUS PILL ── */
// //         .status-pill {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 6px;
// //           padding: 5px 12px;
// //           border-radius: 20px;
// //           font-size: 11px;
// //           font-weight: 700;
// //           letter-spacing: 0.06em;
// //           text-transform: uppercase;
// //         }
// //         .status-dot {
// //           width: 6px; height: 6px;
// //           border-radius: 50%;
// //         }

// //         /* ── TABLE ── */
// //         .pod-table-wrap { overflow-x: auto; }
// //         .pod-table { width: 100%; border-collapse: collapse; font-size: 13px; }
// //         .pod-table thead th {
// //           background: #f7f6f3;
// //           padding: 9px 14px;
// //           font-size: 10px;
// //           font-weight: 700;
// //           letter-spacing: 0.1em;
// //           text-transform: uppercase;
// //           color: #b0aca4;
// //           border-bottom: 1px solid #eceae5;
// //           white-space: nowrap;
// //           text-align: left;
// //         }
// //         .pod-table thead th.r { text-align: right; }
// //         .pod-table thead th.c { text-align: center; }
// //         .pod-table tbody tr {
// //           border-bottom: 1px solid #f3f1ed;
// //           transition: background 0.1s;
// //         }
// //         .pod-table tbody tr:last-child { border-bottom: none; }
// //         .pod-table tbody tr:hover { background: #faf9f7; }
// //         .pod-table tbody td { padding: 11px 14px; vertical-align: middle; }

// //         .product-name { font-weight: 600; font-size: 13px; color: #1a1a18; }
// //         .product-sub  { font-size: 11px; color: #aaa; margin-top: 3px; }

// //         .ratio-badge {
// //           display: inline-flex;
// //           align-items: center;
// //           justify-content: center;
// //           background: #f0f0ec;
// //           border: 1px solid #e4e2dc;
// //           border-radius: 6px;
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 11px;
// //           font-weight: 600;
// //           color: #888;
// //           padding: 3px 9px;
// //           min-width: 32px;
// //         }

// //         .uom-pill {
// //           display: inline-block;
// //           border-radius: 6px;
// //           padding: 3px 9px;
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 11px;
// //           font-weight: 700;
// //           letter-spacing: 0.04em;
// //         }
// //         .uom-pcs   { background: #eef4ff; color: #2557c7; }
// //         .uom-box   { background: #fff7e6; color: #b35d00; }
// //         .uom-crate { background: #f5eeff; color: #6e30b8; }

// //         .price-cell {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 12px;
// //           color: #666;
// //           text-align: right;
// //         }
// //         .amount-cell {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 13px;
// //           font-weight: 700;
// //           color: #1a1a18;
// //           text-align: right;
// //         }
// //         .qty-cell {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 14px;
// //           font-weight: 700;
// //           text-align: center;
// //           color: #1a1a18;
// //         }
// //         .gst-tag {
// //           display: inline-block;
// //           background: #f4f3f0;
// //           border: 1px solid #e4e2dc;
// //           border-radius: 5px;
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 11px;
// //           color: #888;
// //           padding: 2px 6px;
// //           font-weight: 600;
// //         }
// //         .dash { color: #d8d5cf; }

// //         /* ── TOTALS CARD ── */
// //         .pod-totals {
// //           max-width: 420px;
// //           margin-left: auto;
// //         }
// //         .totals-inner { padding: 22px 24px; }
// //         .totals-row {
// //           display: flex;
// //           align-items: center;
// //           justify-content: space-between;
// //           padding: 6px 0;
// //           font-size: 13px;
// //         }
// //         .totals-label { color: #777; font-weight: 500; }
// //         .totals-value {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 13px;
// //           font-weight: 600;
// //           color: #1a1a18;
// //         }
// //         .totals-value.red { color: #c0392b; }
// //         .totals-value.muted { color: #b0aca4; }
// //         .totals-divider {
// //           border: none;
// //           border-top: 1.5px solid #e8e6e1;
// //           margin: 10px 0;
// //         }
// //         .totals-grand {
// //           display: flex;
// //           align-items: center;
// //           justify-content: space-between;
// //           padding: 8px 0 0;
// //         }
// //         .totals-grand-label {
// //           font-size: 15px;
// //           font-weight: 700;
// //           color: #1a1a18;
// //         }
// //         .totals-grand-value {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 22px;
// //           font-weight: 700;
// //           color: #2d6a4f;
// //           letter-spacing: -0.5px;
// //         }

// //         .empty-state {
// //           text-align: center;
// //           padding: 52px 20px;
// //           color: #c0bdb8;
// //           font-size: 13px;
// //         }
// //       `}</style>

// //       <div className="pod-root">

// //         {/* ── BACK ── */}
// //         <button
// //           className="pod-back"
// //           onClick={() => navigate(from === "purchase-returns" ? "/purchase-returns" : "/purchase-orders")}
// //         >
// //           <span className="pod-back-arrow">←</span>
// //           {from === "purchase-returns" ? "Back to Purchase Returns" : "Back to Purchase Orders"}
// //         </button>

// //         {/* ── PAGE HEADER ── */}
// //         <div className="pod-page-header">
// //           <div>
// //             <div className="pod-eyebrow">Procurement · PO Detail</div>
// //             <div className="pod-title">
// //               Purchase Order{" "}
// //               <span className="pod-title-mono">{po.po_no}</span>
// //             </div>
// //           </div>
// //           <div className="pod-actions">
// //             <button className="btn btn-print" onClick={() => window.print()}>
// //               ⎙ Print PO
// //             </button>
// //             {po.status === "CREATED" && (
// //               <>
// //                 <button className="btn btn-receive" onClick={receivePO}>✓ Receive PO</button>
// //                 <button className="btn btn-cancel"  onClick={cancelPO}>⊘ Cancel PO</button>
// //                 <button className="btn btn-delete"  onClick={deletePO}>✕ Delete PO</button>
// //               </>
// //             )}
// //           </div>
// //         </div>

// //         {/* ── SUMMARY CARD ── */}
// //         <div className="pod-card" style={{ marginBottom: 16 }}>
// //           <div className="pod-summary-grid">
// //             <div className="pod-summary-cell">
// //               <div className="pod-summary-label">Vendor</div>
// //               <div className="pod-summary-value">{vendorName}</div>
// //             </div>
// //             <div className="pod-summary-cell">
// //               <div className="pod-summary-label">PO Number</div>
// //               <div className="pod-summary-value mono">{po.po_no}</div>
// //             </div>
// //             <div className="pod-summary-cell">
// //               <div className="pod-summary-label">PO Date</div>
// //               <div className="pod-summary-value">
// //                 {new Date(po.created_at).toLocaleDateString("en-IN", {
// //                   day: "2-digit", month: "short", year: "numeric"
// //                 })}
// //               </div>
// //             </div>
// //             <div className="pod-summary-cell">
// //               <div className="pod-summary-label">Status</div>
// //               <div
// //                 className="status-pill"
// //                 style={{ background: statusCfg.bg, color: statusCfg.color }}
// //               >
// //                 <span className="status-dot" style={{ background: statusCfg.dot }} />
// //                 {statusCfg.label}
// //               </div>
// //             </div>
// //             <div className="pod-summary-cell">
// //               <div className="pod-summary-label">Line Items</div>
// //               <div className="pod-summary-value mono">{totalLines}</div>
// //             </div>
// //             <div className="pod-summary-cell">
// //               <div className="pod-summary-label">Total Base PCS</div>
// //               <div className="pod-summary-value mono">{totalBasePCS} pcs</div>
// //             </div>
// //             <div className="pod-summary-cell">
// //               <div className="pod-summary-label">Total GST</div>
// //               <div className="pod-summary-value mono">₹{totalGST.toFixed(2)}</div>
// //             </div>
// //             <div className="pod-summary-cell">
// //               <div className="pod-summary-label">Net Amount</div>
// //               <div className="pod-summary-value mono green">₹{(po.total_amount ?? 0).toFixed(2)}</div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* ── LINE ITEMS ── */}
// //         <div className="pod-card">
// //           <div className="pod-card-header">
// //             <span className="pod-card-label">Purchase Items · {totalLines} line{totalLines !== 1 ? "s" : ""}</span>
// //           </div>
// //           <div className="pod-table-wrap">
// //             <table className="pod-table">
// //               <thead>
// //                 <tr>
// //                   <th style={{ minWidth: 180 }}>Product</th>
// //                   <th className="c">PCS / BOX</th>
// //                   <th className="c">BOX / CRATE</th>
// //                   <th className="r">PCS Price</th>
// //                   <th className="r">BOX Price</th>
// //                   <th className="r">CRATE Price</th>
// //                   <th className="c">Qty</th>
// //                   <th className="c">UOM</th>
// //                   <th className="c">GST%</th>
// //                   <th className="c">Base PCS</th>
// //                   <th className="r">Amount</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {po.items?.length ? po.items.map(item => {
// //                   const boxCount      = Math.floor(item.base_qty / item.pcs_per_box)
// //                   const remainingPcs  = item.base_qty % item.pcs_per_box
// //                   const uomKey        = item.uom?.toUpperCase()
// //                   const uomClass      = uomKey === "BOX" ? "uom-box" : uomKey === "CRATE" ? "uom-crate" : "uom-pcs"

// //                   return (
// //                     <tr key={item.id}>

// //                       {/* Product */}
// //                       <td>
// //                         <div className="product-name">{productName(item.product_id)}</div>
// //                         <div className="product-sub">{boxCount} Box · {remainingPcs} Pcs</div>
// //                       </td>

// //                       {/* PCS/BOX */}
// //                       <td style={{ textAlign: "center" }}>
// //                         <span className="ratio-badge">{item.pcs_per_box}</span>
// //                       </td>

// //                       {/* BOX/CRATE */}
// //                       <td style={{ textAlign: "center" }}>
// //                         <span className="ratio-badge">{item.box_per_crate}</span>
// //                       </td>

// //                       {/* Prices */}
// //                       <td className="price-cell">₹{item.pcs_price.toFixed(2)}</td>
// //                       <td className="price-cell">₹{item.box_price.toFixed(2)}</td>
// //                       <td className="price-cell">₹{item.crate_price.toFixed(2)}</td>

// //                       {/* Qty */}
// //                       <td className="qty-cell">{item.qty}</td>

// //                       {/* UOM */}
// //                       <td style={{ textAlign: "center" }}>
// //                         <span className={`uom-pill ${uomClass}`}>{item.uom}</span>
// //                       </td>

// //                       {/* GST */}
// //                       <td style={{ textAlign: "center" }}>
// //                         <span className="gst-tag">{item.gst_percent}%</span>
// //                       </td>

// //                       {/* Base PCS */}
// //                       <td style={{ textAlign: "center" }}>
// //                         <span style={{
// //                           fontFamily: "'JetBrains Mono', monospace",
// //                           fontSize: 12,
// //                           fontWeight: 600,
// //                           color: "#2557c7",
// //                         }}>
// //                           {item.base_qty} pcs
// //                         </span>
// //                       </td>

// //                       {/* Amount */}
// //                       <td className="amount-cell">₹{item.amount.toFixed(2)}</td>

// //                     </tr>
// //                   )
// //                 }) : (
// //                   <tr>
// //                     <td colSpan={11}>
// //                       <div className="empty-state">No items found</div>
// //                     </td>
// //                   </tr>
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>

// //         {/* ── ERP TOTALS ── */}
// //         <div className="pod-card pod-totals">
// //           <div className="pod-card-header">
// //             <span className="pod-card-label">Order Summary</span>
// //           </div>
// //           <div className="totals-inner">

// //             <div className="totals-row">
// //               <span className="totals-label">Gross Amount</span>
// //               <span className="totals-value">₹{(po.subtotal ?? 0).toFixed(2)}</span>
// //             </div>

// //             <div className="totals-row">
// //               <span className="totals-label">Total Discount</span>
// //               <span className="totals-value red">
// //                 {(po.discount ?? 0) > 0 ? `− ₹${(po.discount ?? 0).toFixed(2)}` : <span className="muted">₹0.00</span>}
// //               </span>
// //             </div>

// //             <div className="totals-row">
// //               <span className="totals-label">CGST</span>
// //               <span className="totals-value">₹{(po.cgst ?? 0).toFixed(2)}</span>
// //             </div>

// //             <div className="totals-row">
// //               <span className="totals-label">SGST</span>
// //               <span className="totals-value">₹{(po.sgst ?? 0).toFixed(2)}</span>
// //             </div>

// //             <div className="totals-row">
// //               <span className="totals-label">IGST</span>
// //               <span className="totals-value muted">₹0.00</span>
// //             </div>

// //             <div className="totals-row">
// //               <span className="totals-label">Cess</span>
// //               <span className="totals-value muted">₹{(po.cess ?? 0).toFixed(2)}</span>
// //             </div>

// //             <div className="totals-row">
// //               <span className="totals-label">Promotional Discount</span>
// //               <span className="totals-value muted">(−) 0 (0%)</span>
// //             </div>

// //             <div className="totals-row">
// //               <span className="totals-label">Roundoff Adjustment</span>
// //               <span className="totals-value muted">₹0.00</span>
// //             </div>

// //             <hr className="totals-divider" />

// //             <div className="totals-grand">
// //               <span className="totals-grand-label">Net Amount</span>
// //               <span className="totals-grand-value">₹{(po.total_amount ?? 0).toFixed(2)}</span>
// //             </div>

// //           </div>
// //         </div>

// //       </div>
// //     </>
// //   )
// // }




// "use client"

// import { useEffect, useState } from "react"
// import { useParams, useNavigate, useLocation } from "react-router-dom"
// import { api } from "../lib/api"

// /* ================= TYPES ================= */

// interface POItem {
//   id: number
//   product_id: number
//   qty: number
//   uom: string
//   pcs_per_box: number
//   box_per_crate: number
//   pcs_price: number
//   box_price: number
//   crate_price: number
//   gst_percent: number
//   discount_percent: number
//   cess_percent: number
//   base_qty: number
//   base_price: number
//   amount: number
// }

// interface PurchaseOrder {
//   id: number
//   vendor_id: number
//   po_no: string
//   status: "CREATED" | "RECEIVED" | "CANCELLED"
//   subtotal?: number
//   cgst?: number
//   sgst?: number
//   discount?: number
//   cess?: number
//   total_amount?: number
//   created_at: string
//   items?: POItem[]
// }

// interface Vendor {
//   id: number
//   name: string
// }

// interface Product {
//   id: number
//   product: string
// }

// /* ================= PAGE ================= */

// export default function PurchaseOrderDetailPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()
//   const location = useLocation()
//   const from = location.state?.from

//   const [po, setPo] = useState<PurchaseOrder | null>(null)
//   const [vendors, setVendors] = useState<Vendor[]>([])
//   const [products, setProducts] = useState<Product[]>([])
//   const [loading, setLoading] = useState(true)

//   /* ================= LOAD DATA ================= */

//   useEffect(() => { loadAll() }, [id])

//   const loadAll = async () => {
//     try {
//       setLoading(true)
//       const [poRes, vendorRes, productRes] = await Promise.all([
//         api.get(`/purchase-orders/${id}`),
//         api.get("/vendors/"),
//         api.get("/products/"),
//       ])
//       setPo(poRes.data)
//       setVendors(vendorRes.data)
//       setProducts(productRes.data)
//     // } catch {
//     //   alert("Purchase Order not found")
//     //   navigate("/purchase-orders")
//     // } finally {
//     } catch (error: any) {
//       console.error("❌ PURCHASE ORDER DETAILS ERROR:", error)
//       console.error("❌ STATUS:", error?.response?.status)
//       console.error("❌ RESPONSE:", error?.response?.data)
    
//       alert(
//         `PO ${id} failed: ${
//           error?.response?.data?.detail ||
//           error?.message ||
//           "Unknown error"
//         }`
//       )
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= HELPERS ================= */

//   const vendorName = vendors.find(v => v.id === po?.vendor_id)?.name || "—"
//   const productName = (pid: number) => products.find(p => p.id === pid)?.product || "—"

//   const totalLines = po?.items?.length ?? 0
//   const totalBasePCS = po?.items?.reduce((s, i) => s + (i.base_qty || 0), 0) ?? 0
//   const totalGST = ((po?.cgst ?? 0) + (po?.sgst ?? 0))

//   /* ================= ACTIONS ================= */

//   const receivePO = async () => {
//     if (!confirm("Receive this PO and update stock?")) return
//     await api.post(`/purchase-orders/${id}/receive`)
//     alert("Purchase Order received")
//     navigate("/purchase-orders")
//   }

//   const cancelPO = async () => {
//     if (!confirm("Cancel this Purchase Order?")) return
//     await api.post(`/purchase-orders/${id}/cancel`)
//     alert("Purchase Order cancelled")
//     navigate("/purchase-orders")
//   }

//   const deletePO = async () => {
//     if (!confirm("Delete this Purchase Order permanently?")) return
//     await api.delete(`/purchase-orders/${id}`)
//     alert("Purchase Order deleted")
//     navigate("/purchase-orders")
//   }

//   /* ================= UI ================= */

//   if (loading) return <div className="p-6">Loading purchase order…</div>

//   if (!po) return <div className="p-6 text-red-500">No Purchase Order found</div>

//   const statusStyles: Record<string, string> = {
//     CREATED:   "bg-yellow-100 text-yellow-700",
//     RECEIVED:  "bg-green-100 text-green-700",
//     CANCELLED: "bg-red-100 text-red-700",
//   }
//   const statusClass = statusStyles[po.status] ?? statusStyles.CREATED

//   return (
//     <div className="p-6 max-w-6xl mx-auto space-y-6">

//       {/* BACK */}
//       <button
//         onClick={() => navigate(from === "purchase-returns" ? "/purchase-returns" : "/purchase-orders")}
//         className="text-indigo-600 underline"
//       >
//         ← {from === "purchase-returns" ? "Back to Purchase Returns" : "Back to Purchase Orders"}
//       </button>

//       {/* SUMMARY HEADER */}
//       <div className="bg-white rounded shadow p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
//         <div>
//           <p className="text-xs text-gray-500">Vendor</p>
//           <p className="font-semibold">{vendorName}</p>
//         </div>
//         <div>
//           <p className="text-xs text-gray-500">PO Number</p>
//           <p className="font-semibold">{po.po_no}</p>
//         </div>
//         <div>
//           <p className="text-xs text-gray-500">PO Date</p>
//           <p className="font-semibold">
//             {new Date(po.created_at).toLocaleDateString("en-IN", {
//               day: "2-digit", month: "short", year: "numeric"
//             })}
//           </p>
//         </div>
//         <div>
//           <p className="text-xs text-gray-500">Status</p>
//           <span className={`px-3 py-1 rounded text-sm font-semibold ${statusClass}`}>
//             {po.status}
//           </span>
//         </div>
//         <div>
//           <p className="text-xs text-gray-500">Line Items</p>
//           <p className="font-semibold">{totalLines}</p>
//         </div>
//         <div>
//           <p className="text-xs text-gray-500">Total Base PCS</p>
//           <p className="font-semibold">{totalBasePCS} pcs</p>
//         </div>
//         <div>
//           <p className="text-xs text-gray-500">Total GST</p>
//           <p className="font-semibold">₹{totalGST.toFixed(2)}</p>
//         </div>
//         <div>
//           <p className="text-xs text-gray-500">Net Amount</p>
//           <p className="font-semibold text-green-700">₹{(po.total_amount ?? 0).toFixed(2)}</p>
//         </div>
//       </div>

//       {/* ACTION BUTTONS */}
//       <div className="flex justify-between items-center">
//         <div />
//         <div className="flex gap-3 flex-wrap">
//           <button
//             onClick={() => window.print()}
//             className="px-5 py-2 rounded border border-gray-300 text-gray-600 hover:bg-gray-50"
//           >
//             ⎙ Print PO
//           </button>
//           {po.status === "CREATED" && (
//             <>
//               <button onClick={receivePO} className="bg-green-600 text-white px-5 py-2 rounded">
//                 ✓ Receive PO
//               </button>
//               <button onClick={cancelPO} className="bg-orange-500 text-white px-5 py-2 rounded">
//                 ⊘ Cancel PO
//               </button>
//               <button onClick={deletePO} className="bg-red-600 text-white px-5 py-2 rounded">
//                 ✕ Delete PO
//               </button>
//             </>
//           )}
//         </div>
//       </div>

//       {/* LINE ITEMS */}
//       <div className="bg-white rounded shadow p-6">
//         <h2 className="text-2xl font-bold mb-6">
//           Purchase Items · {totalLines} line{totalLines !== 1 ? "s" : ""}
//         </h2>
//         <div className="overflow-x-auto">
//           <table className="w-full border text-sm">
//             <thead className="bg-gray-100 text-gray-700">
//               <tr>
//                 <th className="p-3 text-left">Product</th>
//                 <th className="p-3 text-center">PCS / BOX</th>
//                 <th className="p-3 text-center">BOX / CRATE</th>
//                 <th className="p-3 text-right">PCS Price</th>
//                 <th className="p-3 text-right">BOX Price</th>
//                 <th className="p-3 text-right">CRATE Price</th>
//                 <th className="p-3 text-center">Qty</th>
//                 <th className="p-3 text-center">UOM</th>
//                 <th className="p-3 text-center">GST%</th>
//                 <th className="p-3 text-center">Base PCS</th>
//                 <th className="p-3 text-right">Amount</th>
//               </tr>
//             </thead>
//             <tbody>
//               {po.items?.length ? po.items.map(item => {
//                 const boxCount     = Math.floor(item.base_qty / item.pcs_per_box)
//                 const remainingPcs = item.base_qty % item.pcs_per_box
//                 const uomKey       = item.uom?.toUpperCase()
//                 const uomClass     =
//                   uomKey === "BOX"   ? "bg-orange-100 text-orange-700" :
//                   uomKey === "CRATE" ? "bg-purple-100 text-purple-700" :
//                                        "bg-blue-100 text-blue-700"

//                 return (
//                   <tr key={item.id} className="border-b hover:bg-gray-50">
//                     <td className="p-3">
//                       <div className="font-medium">{productName(item.product_id)}</div>
//                       <div className="text-xs text-gray-500 mt-1">{boxCount} Box · {remainingPcs} Pcs</div>
//                     </td>
//                     <td className="p-3 text-center">{item.pcs_per_box}</td>
//                     <td className="p-3 text-center">{item.box_per_crate}</td>
//                     <td className="p-3 text-right">₹{item.pcs_price.toFixed(2)}</td>
//                     <td className="p-3 text-right">₹{item.box_price.toFixed(2)}</td>
//                     <td className="p-3 text-right">₹{item.crate_price.toFixed(2)}</td>
//                     <td className="p-3 text-center font-semibold">{item.qty}</td>
//                     <td className="p-3 text-center">
//                       <span className={`px-2 py-1 rounded text-xs font-bold ${uomClass}`}>
//                         {item.uom}
//                       </span>
//                     </td>
//                     <td className="p-3 text-center">
//                       <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
//                         {item.gst_percent}%
//                       </span>
//                     </td>
//                     <td className="p-3 text-center text-blue-700 font-semibold text-xs">
//                       {item.base_qty} pcs
//                     </td>
//                     <td className="p-3 text-right font-bold text-indigo-700">
//                       ₹{item.amount.toFixed(2)}
//                     </td>
//                   </tr>
//                 )
//               }) : (
//                 <tr>
//                   <td colSpan={11} className="p-6 text-center text-gray-500">No items found</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* ERP TOTALS */}
//       <div className="bg-white rounded shadow p-6 max-w-md ml-auto">
//         <h3 className="font-bold text-sm text-gray-500 uppercase tracking-wide mb-4">Order Summary</h3>

//         <div className="flex justify-between mb-2 text-sm">
//           <span className="text-gray-600">Gross Amount</span>
//           <span>₹{(po.subtotal ?? 0).toFixed(2)}</span>
//         </div>
//         <div className="flex justify-between mb-2 text-sm">
//           <span className="text-gray-600">Total Discount</span>
//           <span className={(po.discount ?? 0) > 0 ? "text-red-600" : "text-gray-400"}>
//             {(po.discount ?? 0) > 0 ? `− ₹${(po.discount ?? 0).toFixed(2)}` : "₹0.00"}
//           </span>
//         </div>
//         <div className="flex justify-between mb-2 text-sm">
//           <span className="text-gray-600">CGST</span>
//           <span>₹{(po.cgst ?? 0).toFixed(2)}</span>
//         </div>
//         <div className="flex justify-between mb-2 text-sm">
//           <span className="text-gray-600">SGST</span>
//           <span>₹{(po.sgst ?? 0).toFixed(2)}</span>
//         </div>
//         <div className="flex justify-between mb-2 text-sm">
//           <span className="text-gray-600">IGST</span>
//           <span className="text-gray-400">₹0.00</span>
//         </div>
//         <div className="flex justify-between mb-2 text-sm">
//           <span className="text-gray-600">Cess</span>
//           <span className="text-gray-400">₹{(po.cess ?? 0).toFixed(2)}</span>
//         </div>
//         <div className="flex justify-between mb-2 text-sm">
//           <span className="text-gray-600">Promotional Discount</span>
//           <span className="text-gray-400">(−) 0 (0%)</span>
//         </div>
//         <div className="flex justify-between mb-2 text-sm">
//           <span className="text-gray-600">Roundoff Adjustment</span>
//           <span className="text-gray-400">₹0.00</span>
//         </div>

//         <hr className="my-3" />

//         <div className="flex justify-between font-bold text-lg text-indigo-700">
//           <span>Net Amount</span>
//           <span>₹{(po.total_amount ?? 0).toFixed(2)}</span>
//         </div>
//       </div>

//     </div>
//   )
// }






"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom"
import { api } from "../lib/api"

/* ================= TYPES ================= */

interface POItem {
  id: number
  product_id: number
  product_name?: string
  qty: number
  uom: string
  pcs_per_box: number
  box_per_crate: number
  pcs_price: number
  box_price: number
  crate_price: number
  gst_percent: number
  discount_percent: number
  cess_percent: number
  base_qty: number
  base_price: number
  amount: number
}

interface PurchaseOrder {
  id: number
  vendor_id: number
  po_no: string
  status: "CREATED" | "RECEIVED" | "CANCELLED"
  subtotal?: number
  cgst?: number
  sgst?: number
  discount?: number
  cess?: number
  total_amount?: number
  created_at: string
  items?: POItem[]
}

interface Vendor {
  id: number
  name: string
}

/* ================= PAGE ================= */

export default function PurchaseOrderDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from

  const [po, setPo] = useState<PurchaseOrder | null>(null)
  const [vendors, setVendors] = useState<Vendor[]>([])
  const [loading, setLoading] = useState(true)

  /* ================= LOAD DATA ================= */

  useEffect(() => { loadAll() }, [id])

  const loadAll = async () => {
    try {
      setLoading(true)
      const [poRes, vendorRes] = await Promise.all([
        api.get(`/purchase-orders/${id}`),
        api.get("/vendors/"),
      ])
      setPo(poRes.data)
      setVendors(vendorRes.data)
    } catch (error: any) {
      console.error("❌ PURCHASE ORDER DETAILS ERROR:", error)
      console.error("❌ STATUS:", error?.response?.status)
      console.error("❌ RESPONSE:", error?.response?.data)

      alert(
        `PO ${id} failed: ${
          error?.response?.data?.detail ||
          error?.message ||
          "Unknown error"
        }`
      )
    } finally {
      setLoading(false)
    }
  }

  /* ================= HELPERS ================= */

  const vendorName = vendors.find(v => v.id === po?.vendor_id)?.name || "—"

  const totalLines = po?.items?.length ?? 0
  const totalBasePCS = po?.items?.reduce((s, i) => s + (i.base_qty || 0), 0) ?? 0
  const totalGST = ((po?.cgst ?? 0) + (po?.sgst ?? 0))

  /* ================= ACTIONS ================= */

  const receivePO = async () => {
    if (!confirm("Receive this PO and update stock?")) return
    await api.post(`/purchase-orders/${id}/receive`)
    alert("Purchase Order received")
    navigate("/purchase-orders")
  }

  const cancelPO = async () => {
    if (!confirm("Cancel this Purchase Order?")) return
    await api.post(`/purchase-orders/${id}/cancel`)
    alert("Purchase Order cancelled")
    navigate("/purchase-orders")
  }

  const deletePO = async () => {
    if (!confirm("Delete this Purchase Order permanently?")) return
    await api.delete(`/purchase-orders/${id}`)
    alert("Purchase Order deleted")
    navigate("/purchase-orders")
  }

  /* ================= UI ================= */

  if (loading) return <div className="p-6">Loading purchase order…</div>

  if (!po) return <div className="p-6 text-red-500">No Purchase Order found</div>

  const statusStyles: Record<string, string> = {
    CREATED:   "bg-yellow-100 text-yellow-700",
    RECEIVED:  "bg-green-100 text-green-700",
    CANCELLED: "bg-red-100 text-red-700",
  }
  const statusClass = statusStyles[po.status] ?? statusStyles.CREATED

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">

      {/* BACK */}
      <button
        onClick={() => navigate(from === "purchase-returns" ? "/purchase-returns" : "/purchase-orders")}
        className="text-indigo-600 underline"
      >
        ← {from === "purchase-returns" ? "Back to Purchase Returns" : "Back to Purchase Orders"}
      </button>

      {/* SUMMARY HEADER */}
      <div className="bg-white rounded shadow p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <p className="text-xs text-gray-500">Vendor</p>
          <p className="font-semibold">{vendorName}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">PO Number</p>
          <p className="font-semibold">{po.po_no}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">PO Date</p>
          <p className="font-semibold">
            {new Date(po.created_at).toLocaleDateString("en-IN", {
              day: "2-digit", month: "short", year: "numeric"
            })}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Status</p>
          <span className={`px-3 py-1 rounded text-sm font-semibold ${statusClass}`}>
            {po.status}
          </span>
        </div>
        <div>
          <p className="text-xs text-gray-500">Line Items</p>
          <p className="font-semibold">{totalLines}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Total Base PCS</p>
          <p className="font-semibold">{totalBasePCS} pcs</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Total GST</p>
          <p className="font-semibold">₹{totalGST.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Net Amount</p>
          <p className="font-semibold text-green-700">₹{(po.total_amount ?? 0).toFixed(2)}</p>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex justify-between items-center">
        <div />
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => window.print()}
            className="px-5 py-2 rounded border border-gray-300 text-gray-600 hover:bg-gray-50"
          >
            ⎙ Print PO
          </button>
          {po.status === "CREATED" && (
            <>
              <button onClick={receivePO} className="bg-green-600 text-white px-5 py-2 rounded">
                ✓ Receive PO
              </button>
              <button onClick={cancelPO} className="bg-orange-500 text-white px-5 py-2 rounded">
                ⊘ Cancel PO
              </button>
              <button onClick={deletePO} className="bg-red-600 text-white px-5 py-2 rounded">
                ✕ Delete PO
              </button>
            </>
          )}
        </div>
      </div>

      {/* LINE ITEMS */}
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-2xl font-bold mb-6">
          Purchase Items · {totalLines} line{totalLines !== 1 ? "s" : ""}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-3 text-left">Product</th>
                <th className="p-3 text-center">PCS / BOX</th>
                <th className="p-3 text-center">BOX / CRATE</th>
                <th className="p-3 text-right">PCS Price</th>
                <th className="p-3 text-right">BOX Price</th>
                <th className="p-3 text-right">CRATE Price</th>
                <th className="p-3 text-center">Qty</th>
                <th className="p-3 text-center">UOM</th>
                <th className="p-3 text-center">GST%</th>
                <th className="p-3 text-center">Base PCS</th>
                <th className="p-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {po.items?.length ? po.items.map(item => {
                const boxCount     = Math.floor(item.base_qty / item.pcs_per_box)
                const remainingPcs = item.base_qty % item.pcs_per_box
                const uomKey       = item.uom?.toUpperCase()
                const uomClass     =
                  uomKey === "BOX"   ? "bg-orange-100 text-orange-700" :
                  uomKey === "CRATE" ? "bg-purple-100 text-purple-700" :
                                       "bg-blue-100 text-blue-700"

                return (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">
                      <div className="font-medium">{item.product_name || "—"}</div>
                      <div className="text-xs text-gray-500 mt-1">{boxCount} Box · {remainingPcs} Pcs</div>
                    </td>
                    <td className="p-3 text-center">{item.pcs_per_box}</td>
                    <td className="p-3 text-center">{item.box_per_crate}</td>
                    <td className="p-3 text-right">₹{item.pcs_price.toFixed(2)}</td>
                    <td className="p-3 text-right">₹{item.box_price.toFixed(2)}</td>
                    <td className="p-3 text-right">₹{item.crate_price.toFixed(2)}</td>
                    <td className="p-3 text-center font-semibold">{item.qty}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${uomClass}`}>
                        {item.uom}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                        {item.gst_percent}%
                      </span>
                    </td>
                    <td className="p-3 text-center text-blue-700 font-semibold text-xs">
                      {item.base_qty} pcs
                    </td>
                    <td className="p-3 text-right font-bold text-indigo-700">
                      ₹{item.amount.toFixed(2)}
                    </td>
                  </tr>
                )
              }) : (
                <tr>
                  <td colSpan={11} className="p-6 text-center text-gray-500">No items found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ERP TOTALS */}
      <div className="bg-white rounded shadow p-6 max-w-md ml-auto">
        <h3 className="font-bold text-sm text-gray-500 uppercase tracking-wide mb-4">Order Summary</h3>

        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-600">Gross Amount</span>
          <span>₹{(po.subtotal ?? 0).toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-600">Total Discount</span>
          <span className={(po.discount ?? 0) > 0 ? "text-red-600" : "text-gray-400"}>
            {(po.discount ?? 0) > 0 ? `− ₹${(po.discount ?? 0).toFixed(2)}` : "₹0.00"}
          </span>
        </div>
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-600">CGST</span>
          <span>₹{(po.cgst ?? 0).toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-600">SGST</span>
          <span>₹{(po.sgst ?? 0).toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-600">IGST</span>
          <span className="text-gray-400">₹0.00</span>
        </div>
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-600">Cess</span>
          <span className="text-gray-400">₹{(po.cess ?? 0).toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-600">Promotional Discount</span>
          <span className="text-gray-400">(−) 0 (0%)</span>
        </div>
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-600">Roundoff Adjustment</span>
          <span className="text-gray-400">₹0.00</span>
        </div>

        <hr className="my-3" />

        <div className="flex justify-between font-bold text-lg text-indigo-700">
          <span>Net Amount</span>
          <span>₹{(po.total_amount ?? 0).toFixed(2)}</span>
        </div>
      </div>

    </div>
  )
}