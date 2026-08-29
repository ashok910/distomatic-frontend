

// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"

// /* ================= TYPES ================= */

// interface Vendor {
//   id: number
//   name: string
// }

// interface PurchaseOrder {
//   id: number
//   vendor_id: number
//   po_no: string
//   status: "CREATED" | "RECEIVED" | "CANCELLED"
//   total_amount: number
//   created_at: string
// }

// /* ================= PAGE ================= */

// export default function PurchaseOrdersPage() {
//   const navigate = useNavigate()

//   const [orders, setOrders] = useState<PurchaseOrder[]>([])
//   const [vendors, setVendors] = useState<Vendor[]>([])
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     loadAll()
//   }, [])

//   const loadAll = async () => {
//     try {
//       setLoading(true)
//       const [poRes, vendorRes] = await Promise.all([
//         api.get("/purchase-orders/"),
//         api.get("/vendors/"),
//       ])
//       setOrders(poRes.data)
//       setVendors(vendorRes.data)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const vendorName = (id: number) =>
//     vendors.find(v => v.id === id)?.name || "—"

//   /* ================= ACTIONS ================= */

//   const cancelPO = async (id: number) => {
//     if (!confirm("Cancel this purchase order?")) return
//     await api.post(`/purchase-orders/${id}/cancel`)
//     alert("Purchase Order cancelled")
//     loadAll()
//   }

//   const deletePO = async (id: number) => {
//     if (!confirm("Delete this purchase order permanently?")) return
//     await api.delete(`/purchase-orders/${id}`)
//     alert("Purchase Order deleted")
//     loadAll()
//   }

//   const statusBadge = (status: string) => {
//     const map: Record<string, string> = {
//       CREATED: "bg-yellow-100 text-yellow-700",
//       RECEIVED: "bg-green-100 text-green-700",
//       CANCELLED: "bg-red-100 text-red-700",
//     }
//     return (
//       <span className={`px-2 py-1 rounded text-xs font-semibold ${map[status]}`}>
//         {status}
//       </span>
//     )
//   }

//   if (loading) return <div className="p-6">Loading purchase orders…</div>

//   return (
//     <div className="p-6 space-y-6">

//       {/* ================= HEADER ================= */}
//       <div className="flex justify-between items-center">
//         {/* <h1 className="text-3xl font-bold">Purchase Orders</h1> */}
//         <h1 className="text-3xl font-bold text-indigo-700">Purchase Orders</h1>
//         <button
//           onClick={() => navigate("/purchase-orders/new")}
//           className="bg-indigo-600 text-white px-4 py-2 rounded"
//         >
//           + Create PO
//         </button>
//       </div>

//       {/* ================= TABLE ================= */}
//       <div className="bg-white rounded shadow overflow-auto">
//         <table className="w-full text-sm">
//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="p-3">PO ID</th>
//               <th className="p-3 text-left">Vendor</th>
//               {/* <th className="p-3">PO ID</th>        ✅ ADDED */}
//               <th className="p-3">PO No</th>
//               <th className="p-3">Date</th>
//               <th className="p-3 text-right">Amount</th>
//               <th className="p-3">Status</th>
//               {/* <th className="p-3">Actions</th> */}
//             </tr>
//           </thead>

//           <tbody>
//             {orders.map(po => (
//               <tr key={po.id} className="border-b hover:bg-gray-50">
//                 {/* ✅ PO ID */}
//                 <td className="p-3 font-medium text-gray-700">
//                   {po.id}
//                 </td>
//                 {/* Vendor */}
//                 <td
//                   className="p-3 text-indigo-600 underline cursor-pointer"
//                   onClick={() => navigate(`/purchase-orders/${po.id}`)}
//                 >
//                   {vendorName(po.vendor_id)}
//                 </td>

//                 {/* ✅ PO ID */}
//                 {/* <td className="p-3 font-medium text-gray-700">
//                   #{po.id}
//                 </td> */}

//                 {/* PO No */}
//                 <td
//                   className="p-3 cursor-pointer"
//                   onClick={() => navigate(`/purchase-orders/${po.id}`)}
//                 >
//                   {po.po_no}
//                 </td>

//                 {/* Date */}
//                 <td className="p-3">
//                   {new Date(po.created_at).toLocaleString("en-IN")}
//                 </td>

//                 {/* Amount */}
//                 <td className="p-3 text-right font-semibold">
//                   ₹{po.total_amount}
//                 </td>

//                 {/* Status */}
//                 <td className="p-3">
//                   {statusBadge(po.status)}
//                 </td>

//                 {/* Actions */}
//                 <td className="p-3 space-x-3">
//                   {po.status === "CREATED" && (
//                     <>
//                       <button
//                         onClick={() => cancelPO(po.id)}
//                         className="text-orange-600 hover:underline"
//                       >
//                         Cancel
//                       </button>

//                       <button
//                         onClick={() => deletePO(po.id)}
//                         className="text-red-600 hover:underline"
//                       >
//                         Delete
//                       </button>
//                     </>
//                   )}
//                 </td>
//               </tr>
//             ))}

//             {orders.length === 0 && (
//               <tr>
//                 <td colSpan={7} className="p-6 text-center text-gray-500">
//                   No purchase orders found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   )
// }






"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"

/* ================= TYPES ================= */

interface Vendor {
  id: number
  name: string
}

interface PurchaseOrder {
  id: number
  vendor_id: number
  po_no: string
  status: "CREATED" | "RECEIVED" | "CANCELLED"
  total_amount: number
  created_at: string
}

/* ================= PAGE ================= */

export default function PurchaseOrdersPage() {
  const navigate = useNavigate()

  const [orders, setOrders] = useState<PurchaseOrder[]>([])
  const [vendors, setVendors] = useState<Vendor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAll()
  }, [])

  const loadAll = async () => {
    try {
      setLoading(true)
      const [poRes, vendorRes] = await Promise.all([
        api.get("/purchase-orders/"),
        api.get("/vendors/"),
      ])
      setOrders(poRes.data)
      setVendors(vendorRes.data)
    } finally {
      setLoading(false)
    }
  }

  const vendorName = (id: number) =>
    vendors.find(v => v.id === id)?.name || "—"

  /* ================= ACTIONS ================= */

  const cancelPO = async (id: number) => {
    if (!confirm("Cancel this purchase order?")) return
    await api.post(`/purchase-orders/${id}/cancel`)
    alert("Purchase Order cancelled")
    loadAll()
  }

  const deletePO = async (id: number) => {
    if (!confirm("Delete this purchase order permanently?")) return
    await api.delete(`/purchase-orders/${id}`)
    alert("Purchase Order deleted")
    loadAll()
  }

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      CREATED: "bg-yellow-100 text-yellow-700",
      RECEIVED: "bg-green-100 text-green-700",
      CANCELLED: "bg-red-100 text-red-700",
    }
    return (
      <span className={`px-2 py-1 rounded text-xs font-semibold ${map[status]}`}>
        {status}
      </span>
    )
  }

  if (loading) return <div className="p-6">Loading purchase orders…</div>

  return (
    <div className="p-6 space-y-6">

      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-indigo-700">
          Purchase Orders
        </h1>

        <button
          onClick={() => navigate("/purchase-orders/new")}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          + Create PO
        </button>
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">

          {/* HEADER */}
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">PO ID</th>
              <th className="p-3 text-left">Vendor</th>
              <th className="p-3 text-left">PO No</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-right">Amount</th>
              <th className="p-3 text-center">Status</th>
              {/* <th className="p-3 text-center">Actions</th> */}
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {orders.map(po => (
              <tr key={po.id} className="border-b hover:bg-gray-50">

                <td className="p-3 text-left font-medium text-gray-700">
                  {po.id}
                </td>

                <td
                  className="p-3 text-left text-indigo-600 underline cursor-pointer"
                  onClick={() => navigate(`/purchase-orders/${po.id}`)}
                >
                  {vendorName(po.vendor_id)}
                </td>

                <td
                  className="p-3 text-left cursor-pointer"
                  onClick={() => navigate(`/purchase-orders/${po.id}`)}
                >
                  {po.po_no}
                </td>

                <td className="p-3 text-left">
                  {new Date(po.created_at).toLocaleString("en-IN")}
                </td>

                <td className="p-3 text-right font-semibold">
                  ₹{po.total_amount}
                </td>

                <td className="p-3 text-center">
                  {statusBadge(po.status)}
                </td>

                {/* <td className="p-3 text-center space-x-3">
                  {po.status === "CREATED" && (
                    <>
                      <button
                        onClick={() => cancelPO(po.id)}
                        className="text-orange-600 hover:underline"
                      >
                        Cancel
                      </button>

                      <button
                        onClick={() => deletePO(po.id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td> */}

              </tr>
            ))}

            {orders.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-500">
                  No purchase orders found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  )
}