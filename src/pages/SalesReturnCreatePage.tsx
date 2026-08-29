// // import { useEffect, useState } from "react"
// // import { useNavigate } from "react-router-dom"
// // import { api } from "../lib/api"

// // export default function SalesReturnCreatePage() {
// //   const navigate = useNavigate()

// //   const [orders, setOrders] = useState<any[]>([])
// //   const [selectedOrder, setSelectedOrder] = useState<any>(null)
// //   const [items, setItems] = useState<any[]>([])

// //   const [loading, setLoading] = useState(false)

// //   /* ================= LOAD ORDERS ================= */

// //   useEffect(() => {
// //     loadOrders()
// //   }, [])

// //   const loadOrders = async () => {
// //     try {
// //       const res = await api.get("/orders")
// //       setOrders(res.data || [])
// //     } catch {
// //       alert("Failed to load orders")
// //     }
// //   }

// //   /* ================= HANDLE ORDER SELECT ================= */

// //   const handleSelectOrder = async (orderId: number) => {
// //     try {
// //       setLoading(true)

// //       const res = await api.get(`/orders/${orderId}`)
// //       setSelectedOrder(res.data)

// //       setItems(
// //         res.data.items.map((item: any) => ({
// //           product_id: item.product_id,
// //           product_name: item.product_name,
// //           sold_qty: item.quantity,
// //           return_qty: 0,
// //           reason: ""
// //         }))
// //       )

// //     } catch {
// //       alert("Failed to load order")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   /* ================= HANDLE INPUT ================= */

// //   const handleChange = (index: number, field: string, value: any) => {
// //     const updated = [...items]
// //     updated[index][field] = value
// //     setItems(updated)
// //   }

// //   /* ================= SUBMIT ================= */

// //   const handleSubmit = async () => {
// //     const filtered = items.filter(i => i.return_qty > 0)

// //     if (filtered.length === 0) {
// //       alert("Enter at least one return item")
// //       return
// //     }

// //     try {
// //       await api.post("/sales-returns", {
// //         sales_order_id: selectedOrder.id,
// //         items: filtered.map(i => ({
// //           product_id: i.product_id,
// //           quantity: Number(i.return_qty),
// //           reason: i.reason
// //         }))
// //       })

// //       alert("Sales Return Created")
// //       navigate("/sales-returns")

// //     } catch (err: any) {
// //       alert(err.response?.data?.detail || "Error")
// //     }
// //   }

// //   /* ================= UI ================= */

// //   return (
// //     <div className="p-6 space-y-6">

// //       <h1 className="text-2xl font-bold">
// //         Create Sales Return
// //       </h1>

// //       {/* SELECT ORDER */}
// //       <div className="bg-white p-4 rounded shadow">
// //         <label className="block mb-2 font-medium">
// //           Select Order
// //         </label>

// //         <select
// //           className="border p-2 w-full"
// //           onChange={(e) => handleSelectOrder(Number(e.target.value))}
// //         >
// //           <option value="">-- Select Order --</option>

// //           {orders.map(o => (
// //             <option key={o.id} value={o.id}>
// //               Order #{o.id} - {o.customer_name}
// //             </option>
// //           ))}
// //         </select>
// //       </div>

// //       {/* ITEMS TABLE */}
// //       {selectedOrder && (
// //         <div className="bg-white rounded shadow overflow-hidden">

// //           <table className="w-full">
// //             <thead className="bg-indigo-600 text-white">
// //               <tr>
// //                 <th className="p-3 text-left">Product</th>
// //                 <th className="p-3 text-left">Sold</th>
// //                 <th className="p-3 text-left">Return Qty</th>
// //                 <th className="p-3 text-left">Reason</th>
// //               </tr>
// //             </thead>

// //             <tbody>
// //               {items.map((item, idx) => (
// //                 <tr key={idx} className="border-t">

// //                   <td className="p-3">{item.product_name}</td>

// //                   <td className="p-3">{item.sold_qty}</td>

// //                   <td className="p-3">
// //                     <input
// //                       type="number"
// //                       min={0}
// //                       max={item.sold_qty}
// //                       value={item.return_qty}
// //                       onChange={(e) =>
// //                         handleChange(idx, "return_qty", e.target.value)
// //                       }
// //                       className="border p-1 w-20"
// //                     />
// //                   </td>

// //                   <td className="p-3">
// //                     <input
// //                       type="text"
// //                       placeholder="Reason"
// //                       value={item.reason}
// //                       onChange={(e) =>
// //                         handleChange(idx, "reason", e.target.value)
// //                       }
// //                       className="border p-1 w-full"
// //                     />
// //                   </td>

// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>

// //           <div className="p-4">
// //             <button
// //               onClick={handleSubmit}
// //               className="bg-green-600 text-white px-4 py-2 rounded"
// //             >
// //               Submit Return
// //             </button>
// //           </div>

// //         </div>
// //       )}

// //     </div>
// //   )
// // }












// // "use client"

// // import { useEffect, useState } from "react"
// // import { useNavigate } from "react-router-dom"
// // import { api } from "../lib/api"
// // import toast from "react-hot-toast"

// // interface Customer {
// //   id: number
// //   name: string
// // }

// // interface Order {
// //   id: number
// //   customer_id: number
// //   customer_name: string
// // }

// // interface OrderItem {
// //   product_id: number
// //   product_name: string
// //   quantity: number
// // }

// // export default function SalesReturnCreatePage() {

// //   const navigate = useNavigate()

// //   const [customers, setCustomers] = useState<Customer[]>([])
// //   const [orders, setOrders] = useState<Order[]>([])
// //   const [items, setItems] = useState<any[]>([])

// //   const [customerId, setCustomerId] = useState<number | "">("")
// //   const [orderId, setOrderId] = useState<number | "">("")

// //   /* ================= LOAD ================= */

// //   useEffect(() => {
// //     loadData()
// //   }, [])

// //   const loadData = async () => {
// //     try {
// //       const [c, o] = await Promise.all([
// //         api.get("/customers/"),
// //         api.get("/orders/")
// //       ])
// //       setCustomers(c.data)
// //       setOrders(o.data)
// //     } catch {
// //       toast.error("Failed to load data")
// //     }
// //   }

// //   /* ================= LOAD ITEMS ================= */

// //   const loadOrderItems = async (id: number) => {
// //     try {
// //       const res = await api.get(`/orders/${id}`)

// //       const formatted = res.data.items.map((i: OrderItem) => ({
// //         product_id: i.product_id,
// //         product_name: i.product_name,
// //         sold_qty: i.quantity,
// //         return_qty: 0,
// //         reason: ""
// //       }))

// //       setItems(formatted)

// //     } catch {
// //       toast.error("Failed to load items")
// //     }
// //   }

// //   /* ================= HANDLE ================= */

// //   const updateQty = (index: number, value: number) => {
// //     const updated = [...items]

// //     if (value > updated[index].sold_qty) {
// //       toast.error("Cannot exceed sold qty")
// //       return
// //     }

// //     updated[index].return_qty = value
// //     setItems(updated)
// //   }

// //   const updateReason = (index: number, value: string) => {
// //     const updated = [...items]
// //     updated[index].reason = value
// //     setItems(updated)
// //   }

// //   /* ================= CREATE ================= */

// //   const createReturn = async () => {

// //     const filtered = items.filter(i => i.return_qty > 0)

// //     if (!customerId) return toast.error("Select customer")
// //     if (!orderId) return toast.error("Select order")
// //     if (filtered.length === 0) return toast.error("Enter return qty")

// //     try {
// //       await api.post("/sales-returns/", {
// //         customer_id: customerId,
// //         sales_order_id: orderId,
// //         items: filtered.map(i => ({
// //           product_id: i.product_id,
// //           quantity: i.return_qty,
// //           reason: i.reason
// //         }))
// //       })

// //       toast.success("Sales Return Created")
// //       navigate("/sales-returns")

// //     } catch {
// //       toast.error("Failed to create")
// //     }
// //   }

// //   /* ================= UI ================= */

// //   return (
// //     <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

// //       {/* HEADER */}
// //       <div className="flex justify-between items-center">
// //         <h1 className="text-2xl font-bold">Create Sales Return</h1>

// //         <button
// //           onClick={() => navigate("/sales-returns")}
// //           className="bg-gray-600 text-white px-4 py-2 rounded"
// //         >
// //           Back
// //         </button>
// //       </div>

// //       {/* FORM */}
// //       <div className="bg-white p-6 rounded shadow space-y-4">

// //         {/* CUSTOMER */}
// //         <select
// //           className="border p-2 w-full"
// //           value={customerId}
// //           onChange={(e) => setCustomerId(Number(e.target.value))}
// //         >
// //           <option value="">Select Customer</option>
// //           {customers.map(c => (
// //             <option key={c.id} value={c.id}>{c.name}</option>
// //           ))}
// //         </select>

// //         {/* ORDER */}
// //         <select
// //           className="border p-2 w-full"
// //           value={orderId}
// //           onChange={(e) => {
// //             const id = Number(e.target.value)
// //             setOrderId(id)
// //             loadOrderItems(id)
// //           }}
// //         >
// //           <option value="">Select Order</option>
// //           {orders
// //             .filter(o => o.customer_id === customerId)
// //             .map(o => (
// //               <option key={o.id} value={o.id}>
// //                 Order #{o.id} - {o.customer_name}
// //               </option>
// //             ))}
// //         </select>

// //       </div>

// //       {/* ITEMS TABLE */}
// //       {items.length > 0 && (
// //         <div className="bg-white rounded shadow overflow-hidden">

// //           <table className="w-full">

// //             <thead className="bg-indigo-600 text-white">
// //               <tr>
// //                 <th className="p-3 text-left">Product</th>
// //                 <th className="p-3 text-left">Sold Qty</th>
// //                 <th className="p-3 text-left">Return Qty</th>
// //                 <th className="p-3 text-left">Reason</th>
// //               </tr>
// //             </thead>

// //             <tbody>
// //               {items.map((item, idx) => (
// //                 <tr key={idx} className="border-t">

// //                   <td className="p-3">{item.product_name}</td>

// //                   <td className="p-3">
// //                     <span className="bg-blue-100 px-2 py-1 rounded text-sm">
// //                       {item.sold_qty}
// //                     </span>
// //                   </td>

// //                   <td className="p-3">
// //                     <input
// //                       type="number"
// //                       min={0}
// //                       max={item.sold_qty}
// //                       value={item.return_qty}
// //                       onChange={(e) =>
// //                         updateQty(idx, Number(e.target.value))
// //                       }
// //                       className="border p-1 w-24"
// //                     />
// //                   </td>

// //                   <td className="p-3">
// //                     <input
// //                       type="text"
// //                       placeholder="Reason"
// //                       value={item.reason}
// //                       onChange={(e) =>
// //                         updateReason(idx, e.target.value)
// //                       }
// //                       className="border p-1 w-full"
// //                     />
// //                   </td>

// //                 </tr>
// //               ))}
// //             </tbody>

// //           </table>

// //           <div className="p-4">
// //             <button
// //               onClick={createReturn}
// //               className="bg-green-600 text-white px-6 py-2 rounded"
// //             >
// //               Submit Return
// //             </button>
// //           </div>

// //         </div>
// //       )}

// //     </div>
// //   )
// // }



// // ABOVE IS WORKING AND STABLE 






// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"

// interface Customer {
//   id: number
//   name: string
// }

// interface Order {
//   id: number
//   customer_id: number
//   customer_name: string
// }

// interface OrderItem {
//   product_id: number
//   product_name: string
//   quantity: number
// }

// export default function SalesReturnCreatePage() {

//   const navigate = useNavigate()

//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [orders, setOrders] = useState<Order[]>([])
//   const [items, setItems] = useState<any[]>([])

//   const [customerId, setCustomerId] = useState<number | "">("")
//   const [orderId, setOrderId] = useState<number | "">("")

//   const [customerSearch, setCustomerSearch] = useState("")
//   const [orderSearch, setOrderSearch] = useState("")

//   /* ================= LOAD ================= */

//   useEffect(() => {
//     loadData()
//   }, [])

//   const loadData = async () => {
//     try {
//       const [c, o] = await Promise.all([
//         api.get("/customers/"),
//         api.get("/orders/")
//       ])
//       setCustomers(c.data)
//       setOrders(o.data)
//     } catch {
//       toast.error("Failed to load data")
//     }
//   }

//   /* ================= LOAD ITEMS ================= */

//   const loadOrderItems = async (id: number) => {
//     try {
//       const res = await api.get(`/orders/${id}`)

//       const formatted = res.data.items.map((i: OrderItem) => ({
//         product_id: i.product_id,
//         product_name: i.product_name,
//         sold_qty: i.quantity,
//         return_qty: 0,
//         reason: ""
//       }))

//       setItems(formatted)

//     } catch {
//       toast.error("Failed to load items")
//     }
//   }

//   /* ================= HANDLE ================= */

//   const updateQty = (index: number, value: number) => {
//     const updated = [...items]

//     if (value > updated[index].sold_qty) {
//       toast.error("Cannot exceed sold qty")
//       return
//     }

//     updated[index].return_qty = value
//     setItems(updated)
//   }

//   const updateReason = (index: number, value: string) => {
//     const updated = [...items]
//     updated[index].reason = value
//     setItems(updated)
//   }

//   /* ================= CREATE ================= */

//   const createReturn = async () => {

//     const filtered = items.filter(i => i.return_qty > 0)

//     if (!customerId) return toast.error("Select customer")
//     if (!orderId) return toast.error("Select order")
//     if (filtered.length === 0) return toast.error("Enter return qty")

//     try {
//       const res = await api.post("/sales-returns/", {
//         customer_id: customerId,
//         sales_order_id: orderId,
//         items: filtered.map(i => ({
//           product_id: i.product_id,
//           quantity: i.return_qty,
//           reason: i.reason
//         }))
//       })

//       toast.success("Sales Return Created 🚀")
//       navigate(`/sales-returns/${res.data.id}`)

//     } catch {
//       toast.error("Failed to create")
//     }
//   }

//   /* ================= CALCULATE ================= */

//   const totalQty = items.reduce((sum, i) => sum + i.return_qty, 0)

//   /* ================= UI ================= */

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen space-y-6">

//       {/* HEADER */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-2xl font-semibold">Create Sales  Return</h1>
//           <p className="text-sm text-gray-500">
//             Select customer → order → return items
//           </p>
//         </div>

//         <button
//           onClick={() => navigate("/sales-returns")}
//           className="bg-gray-800 text-white px-5 py-2 rounded-lg shadow hover:bg-gray-900 transition"
//         >
//           ← Back
//         </button>
//       </div>

//       {/* CARD */}
//       <div className="bg-white rounded-xl shadow-sm border p-6 space-y-6">

//         <h2 className="text-lg font-medium text-gray-700">
//           Basic Information
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           {/* CUSTOMER SEARCH */}
//           <div>
//             <label className="text-sm text-gray-600">Customer</label>

//             <input
//               placeholder="Search customer..."
//               className="w-full border rounded-lg px-3 py-2 mt-1"
//               value={customerSearch}
//               onChange={(e) => setCustomerSearch(e.target.value)}
//             />

//             <div className="border rounded-lg mt-2 max-h-40 overflow-y-auto">
//               {customers
//                 .filter(c => c.name.toLowerCase().includes(customerSearch.toLowerCase()))
//                 .map(c => (
//                   <div
//                     key={c.id}
//                     onClick={() => {
//                       setCustomerId(c.id)
//                       setCustomerSearch(c.name)
//                       setOrderId("")
//                       setItems([])
//                     }}
//                     className="p-2 hover:bg-indigo-50 cursor-pointer"
//                   >
//                     {c.name}
//                   </div>
//                 ))}
//             </div>
//           </div>

//           {/* ORDER SEARCH */}
//           <div>
//             <label className="text-sm text-gray-600">Order</label>

//             <input
//               placeholder="Search order..."
//               className="w-full border rounded-lg px-3 py-2 mt-1"
//               value={orderSearch}
//               onChange={(e) => setOrderSearch(e.target.value)}
//             />

//             <div className="border rounded-lg mt-2 max-h-40 overflow-y-auto">
//               {orders
//                 .filter(o => o.customer_id === customerId)
//                 .filter(o => o.id.toString().includes(orderSearch))
//                 .map(o => (
//                   <div
//                     key={o.id}
//                     onClick={() => {
//                       setOrderId(o.id)
//                       setOrderSearch(`Order #${o.id}`)
//                       loadOrderItems(o.id)
//                     }}
//                     className="p-2 hover:bg-indigo-50 cursor-pointer"
//                   >
//                     Order #{o.id}
//                   </div>
//                 ))}
//             </div>
//           </div>

//         </div>

//         {/* SUMMARY */}
//         {orderId && (
//           <div className="bg-indigo-50 border rounded-lg p-4 text-sm">
//             Selected Order: <b>#{orderId}</b>
//           </div>
//         )}

//       </div>

//       {/* ITEMS */}
//       {items.length > 0 && (
//         <div className="space-y-4">

//           <h2 className="text-lg font-semibold">Return Items</h2>

//           <div className="bg-white rounded-xl shadow border overflow-hidden">

//             <table className="w-full">
//               <thead className="bg-indigo-600 text-white">
//                 <tr>
//                   <th className="p-3 text-left">Product</th>
//                   <th className="p-3">Sold</th>
//                   <th className="p-3">Return</th>
//                   <th className="p-3">Reason</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {items.map((item, idx) => (
//                   <tr key={idx} className="border-t hover:bg-gray-50">

//                     <td className="p-3 font-medium">{item.product_name}</td>

//                     <td className="p-3 text-center">
//                       <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
//                         {item.sold_qty}
//                       </span>
//                     </td>

//                     <td className="p-3 text-center">
//                       <input
//                         type="number"
//                         value={item.return_qty}
//                         onChange={(e) => updateQty(idx, Number(e.target.value))}
//                         className="border rounded w-20 text-center"
//                       />
//                     </td>

//                     <td className="p-3">
//                       <select
//                         value={item.reason}
//                         onChange={(e) => updateReason(idx, e.target.value)}
//                         className="border rounded px-2 py-1 w-full"
//                       >
//                         <option value="">Select</option>
//                         <option value="damaged">Damaged</option>
//                         <option value="expired">Expired</option>
//                         <option value="wrong item">Wrong Item</option>
//                         <option value="Unsold stocks">Unsold Stocks</option>
//                       </select>
//                     </td>

//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//             {/* FOOTER */}
//             <div className="p-4 flex justify-between items-center border-t bg-gray-50">
//               <span className="text-sm text-gray-600">
//                 Total Return Qty: <b>{totalQty}</b>
//               </span>

//               <button
//                 onClick={createReturn}
//                 className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
//               >
//                 Create Sales Return
//               </button>
//             </div>

//           </div>

//         </div>
//       )}

//     </div>
//   )
// }













// "use client"

// import { useEffect, useMemo, useRef, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"
// import {
//   Search,
//   ChevronLeft,
//   ChevronDown,
//   Loader2,
//   PackageX,
//   X,
//   User,
//   Receipt,
//   Check,
// } from "lucide-react"

// // =====================================================
// // TYPES
// // =====================================================

// interface Customer {
//   id: number
//   name: string
// }

// interface Order {
//   id: number
//   customer_id: number
//   customer_name: string
// }

// interface OrderItem {
//   product_id: number
//   product_name: string
//   quantity: number
// }

// interface ReturnItem {
//   product_id: number
//   product_name: string
//   sold_qty: number
//   return_qty: number | ""
//   reason: string
// }

// const RETURN_REASONS = [
//   { value: "damaged", label: "Damaged" },
//   { value: "expired", label: "Expired" },
//   { value: "wrong item", label: "Wrong Item" },
//   { value: "Unsold stocks", label: "Unsold Stocks" },
// ]

// export default function SalesReturnCreatePage() {
//   const navigate = useNavigate()

//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [orders, setOrders] = useState<Order[]>([])
//   const [items, setItems] = useState<ReturnItem[]>([])

//   const [customerId, setCustomerId] = useState<number | "">("")
//   const [orderId, setOrderId] = useState<number | "">("")

//   const [customerSearch, setCustomerSearch] = useState("")
//   const [orderSearch, setOrderSearch] = useState("")
//   const [customerOpen, setCustomerOpen] = useState(false)
//   const [orderOpen, setOrderOpen] = useState(false)

//   const [loadingData, setLoadingData] = useState(true)
//   const [loadingItems, setLoadingItems] = useState(false)
//   const [submitting, setSubmitting] = useState(false)

//   const customerBoxRef = useRef<HTMLDivElement>(null)
//   const orderBoxRef = useRef<HTMLDivElement>(null)

//   // =====================================================
//   // LOAD CUSTOMERS + ORDERS
//   // =====================================================

//   useEffect(() => {
//     loadData()
//   }, [])

//   const loadData = async () => {
//     setLoadingData(true)
//     try {
//       const [c, o] = await Promise.all([
//         api.get("/customers/"),
//         api.get("/orders/"),
//       ])
//       setCustomers(c.data)
//       setOrders(o.data)
//     } catch (error) {
//       console.error("Failed to load customers/orders:", error)
//       toast.error("Failed to load data. Please refresh and try again.")
//     } finally {
//       setLoadingData(false)
//     }
//   }

//   // =====================================================
//   // CLOSE DROPDOWNS ON OUTSIDE CLICK / ESCAPE
//   // =====================================================

//   useEffect(() => {
//     function handleClickOutside(e: MouseEvent) {
//       if (
//         customerBoxRef.current &&
//         !customerBoxRef.current.contains(e.target as Node)
//       ) {
//         setCustomerOpen(false)
//       }
//       if (
//         orderBoxRef.current &&
//         !orderBoxRef.current.contains(e.target as Node)
//       ) {
//         setOrderOpen(false)
//       }
//     }

//     function handleEscape(e: KeyboardEvent) {
//       if (e.key === "Escape") {
//         setCustomerOpen(false)
//         setOrderOpen(false)
//       }
//     }

//     document.addEventListener("mousedown", handleClickOutside)
//     document.addEventListener("keydown", handleEscape)
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside)
//       document.removeEventListener("keydown", handleEscape)
//     }
//   }, [])

//   // =====================================================
//   // LOAD ORDER ITEMS
//   // =====================================================

//   const loadOrderItems = async (id: number) => {
//     setLoadingItems(true)
//     setItems([])
//     try {
//       const res = await api.get(`/orders/${id}`)

//       const formatted: ReturnItem[] = res.data.items.map((i: OrderItem) => ({
//         product_id: i.product_id,
//         product_name: i.product_name,
//         sold_qty: i.quantity,
//         return_qty: 0,
//         reason: "",
//       }))

//       setItems(formatted)
//     } catch (error) {
//       console.error("Failed to load order items:", error)
//       toast.error("Failed to load items for this order.")
//     } finally {
//       setLoadingItems(false)
//     }
//   }

//   // =====================================================
//   // ITEM HANDLERS (immutable updates)
//   // =====================================================

//   const updateQty = (index: number, rawValue: string) => {
//     setItems((prev) => {
//       const target = prev[index]

//       if (rawValue === "") {
//         return prev.map((item, i) =>
//           i === index ? { ...item, return_qty: "" } : item
//         )
//       }

//       const value = Number(rawValue)

//       if (Number.isNaN(value) || value < 0) {
//         return prev
//       }

//       if (value > target.sold_qty) {
//         toast.error(`Cannot exceed sold quantity (${target.sold_qty}).`)
//         return prev.map((item, i) =>
//           i === index ? { ...item, return_qty: target.sold_qty } : item
//         )
//       }

//       return prev.map((item, i) =>
//         i === index ? { ...item, return_qty: value } : item
//       )
//     })
//   }

//   const updateReason = (index: number, value: string) => {
//     setItems((prev) =>
//       prev.map((item, i) => (i === index ? { ...item, reason: value } : item))
//     )
//   }

//   // =====================================================
//   // DERIVED DATA
//   // =====================================================

//   const filteredCustomers = useMemo(
//     () =>
//       customers.filter((c) =>
//         c.name.toLowerCase().includes(customerSearch.toLowerCase())
//       ),
//     [customers, customerSearch]
//   )

//   const customerOrders = useMemo(
//     () =>
//       orders
//         .filter((o) => o.customer_id === customerId)
//         .filter((o) => o.id.toString().includes(orderSearch)),
//     [orders, customerId, orderSearch]
//   )

//   const itemsToReturn = useMemo(
//     () => items.filter((i) => Number(i.return_qty) > 0),
//     [items]
//   )

//   const totalQty = useMemo(
//     () => items.reduce((sum, i) => sum + (Number(i.return_qty) || 0), 0),
//     [items]
//   )

//   const missingReason = itemsToReturn.some((i) => !i.reason)

//   const canSubmit =
//     Boolean(customerId) &&
//     Boolean(orderId) &&
//     itemsToReturn.length > 0 &&
//     !missingReason &&
//     !submitting

//   // =====================================================
//   // SELECTION HANDLERS
//   // =====================================================

//   const selectCustomer = (c: Customer) => {
//     setCustomerId(c.id)
//     setCustomerSearch(c.name)
//     setCustomerOpen(false)
//     setOrderId("")
//     setOrderSearch("")
//     setItems([])
//   }

//   const selectOrder = (o: Order) => {
//     setOrderId(o.id)
//     setOrderSearch(`Order #${o.id}`)
//     setOrderOpen(false)
//     loadOrderItems(o.id)
//   }

//   const clearCustomer = () => {
//     setCustomerId("")
//     setCustomerSearch("")
//     setOrderId("")
//     setOrderSearch("")
//     setItems([])
//   }

//   const clearOrder = () => {
//     setOrderId("")
//     setOrderSearch("")
//     setItems([])
//   }

//   // =====================================================
//   // CREATE
//   // =====================================================

//   const createReturn = async () => {
//     if (!customerId) return toast.error("Select a customer.")
//     if (!orderId) return toast.error("Select an order.")
//     if (itemsToReturn.length === 0)
//       return toast.error("Enter a return quantity for at least one item.")
//     if (missingReason)
//       return toast.error("Select a reason for every item being returned.")

//     setSubmitting(true)

//     try {
//       const res = await api.post("/sales-returns/", {
//         customer_id: customerId,
//         sales_order_id: orderId,
//         items: itemsToReturn.map((i) => ({
//           product_id: i.product_id,
//           quantity: Number(i.return_qty),
//           reason: i.reason,
//         })),
//       })

//       toast.success("Sales return created.")
//       navigate(`/sales-returns/${res.data.id}`)
//     } catch (error) {
//       console.error("Failed to create sales return:", error)
//       toast.error("Failed to create sales return. Please try again.")
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   // =====================================================
//   // UI
//   // =====================================================

//   return (
//     <div className="min-h-screen space-y-6 bg-gray-50 p-6">
//       {/* =================================================
//           HEADER
//       ================================================= */}

//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-semibold text-gray-900">
//             Create Sales Return
//           </h1>
//           <p className="text-sm text-gray-500">
//             Select customer → order → return items
//           </p>
//         </div>

//         <button
//           onClick={() => navigate("/sales-returns")}
//           className="flex items-center gap-1.5 rounded-lg bg-gray-800 px-5 py-2 text-white shadow transition hover:bg-gray-900"
//         >
//           <ChevronLeft size={16} />
//           Back
//         </button>
//       </div>

//       {/* =================================================
//           BASIC INFORMATION
//       ================================================= */}

//       <div className="space-y-6 rounded-xl border bg-white p-6 shadow-sm">
//         <h2 className="text-lg font-medium text-gray-700">
//           Basic Information
//         </h2>

//         {loadingData ? (
//           <div className="flex items-center gap-2 py-6 text-sm text-gray-500">
//             <Loader2 size={16} className="animate-spin text-indigo-600" />
//             Loading customers and orders...
//           </div>
//         ) : (
//           <div className="grid gap-6 md:grid-cols-2">
//             {/* =============================================
//                 CUSTOMER SEARCH
//             ============================================= */}

//             <div ref={customerBoxRef} className="relative">
//               <label
//                 htmlFor="customer-search"
//                 className="mb-1 flex items-center gap-1.5 text-sm font-medium text-gray-600"
//               >
//                 <User size={13} className="text-gray-400" />
//                 Customer
//               </label>

//               <div className="relative">
//                 <Search
//                   size={16}
//                   className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
//                     customerOpen ? "text-indigo-600" : "text-gray-400"
//                   }`}
//                 />
//                 <input
//                   id="customer-search"
//                   placeholder="Search customer..."
//                   className={`w-full rounded-lg border py-2 pl-9 pr-16 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-indigo-600 ${
//                     customerId
//                       ? "border-indigo-200 bg-indigo-50/30 font-medium text-indigo-900"
//                       : "border-gray-200"
//                   } focus:border-indigo-600`}
//                   value={customerSearch}
//                   onFocus={() => setCustomerOpen(true)}
//                   onChange={(e) => {
//                     setCustomerSearch(e.target.value)
//                     setCustomerOpen(true)
//                     if (customerId) {
//                       // typing again after a selection starts a new search
//                       setCustomerId("")
//                       setOrderId("")
//                       setOrderSearch("")
//                       setItems([])
//                     }
//                   }}
//                 />

//                 <div className="absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-1">
//                   {customerSearch && (
//                     <button
//                       type="button"
//                       onClick={clearCustomer}
//                       aria-label="Clear customer"
//                       className="rounded p-0.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
//                     >
//                       <X size={15} />
//                     </button>
//                   )}
//                   <ChevronDown
//                     size={15}
//                     className={`pointer-events-none text-gray-400 transition-transform ${
//                       customerOpen ? "rotate-180 text-indigo-600" : ""
//                     }`}
//                   />
//                 </div>
//               </div>

//               {customerOpen && (
//                 <div className="absolute z-10 mt-1.5 max-h-56 w-full overflow-y-auto rounded-lg border border-gray-100 bg-white py-1 shadow-lg ring-1 ring-black/5">
//                   {filteredCustomers.length === 0 ? (
//                     <div className="flex flex-col items-center gap-1.5 p-5 text-center text-sm text-gray-400">
//                       <User size={18} className="text-gray-300" />
//                       No customers found.
//                     </div>
//                   ) : (
//                     filteredCustomers.map((c) => {
//                       const selected = c.id === customerId
//                       return (
//                         <div
//                           key={c.id}
//                           onClick={() => selectCustomer(c)}
//                           className={`flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-sm transition ${
//                             selected
//                               ? "bg-indigo-50 font-medium text-indigo-700"
//                               : "text-gray-700 hover:bg-indigo-50/60 hover:text-indigo-700"
//                           }`}
//                         >
//                           <span className="truncate">{c.name}</span>
//                           {selected && (
//                             <Check size={14} className="flex-shrink-0 text-indigo-600" />
//                           )}
//                         </div>
//                       )
//                     })
//                   )}
//                 </div>
//               )}
//             </div>

//             {/* =============================================
//                 ORDER SEARCH
//             ============================================= */}

//             <div ref={orderBoxRef} className="relative">
//               <label
//                 htmlFor="order-search"
//                 className="mb-1 flex items-center gap-1.5 text-sm font-medium text-gray-600"
//               >
//                 <Receipt size={13} className="text-gray-400" />
//                 Order
//               </label>

//               <div className="relative">
//                 <Search
//                   size={16}
//                   className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
//                     orderOpen ? "text-indigo-600" : "text-gray-400"
//                   }`}
//                 />
//                 <input
//                   id="order-search"
//                   placeholder={
//                     customerId ? "Search order..." : "Select a customer first"
//                   }
//                   disabled={!customerId}
//                   className={`w-full rounded-lg border py-2 pl-9 pr-16 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-indigo-600 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400 ${
//                     orderId
//                       ? "border-indigo-200 bg-indigo-50/30 font-medium text-indigo-900"
//                       : "border-gray-200"
//                   } focus:border-indigo-600`}
//                   value={orderSearch}
//                   onFocus={() => customerId && setOrderOpen(true)}
//                   onChange={(e) => {
//                     setOrderSearch(e.target.value)
//                     setOrderOpen(true)
//                   }}
//                 />

//                 <div className="absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-1">
//                   {orderId && (
//                     <button
//                       type="button"
//                       onClick={clearOrder}
//                       aria-label="Clear order"
//                       className="rounded p-0.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
//                     >
//                       <X size={15} />
//                     </button>
//                   )}
//                   {customerId && (
//                     <ChevronDown
//                       size={15}
//                       className={`pointer-events-none text-gray-400 transition-transform ${
//                         orderOpen ? "rotate-180 text-indigo-600" : ""
//                       }`}
//                     />
//                   )}
//                 </div>
//               </div>

//               {orderOpen && customerId && (
//                 <div className="absolute z-10 mt-1.5 max-h-56 w-full overflow-y-auto rounded-lg border border-gray-100 bg-white py-1 shadow-lg ring-1 ring-black/5">
//                   {customerOrders.length === 0 ? (
//                     <div className="flex flex-col items-center gap-1.5 p-5 text-center text-sm text-gray-400">
//                       <Receipt size={18} className="text-gray-300" />
//                       No orders found for this customer.
//                     </div>
//                   ) : (
//                     customerOrders.map((o) => {
//                       const selected = o.id === orderId
//                       return (
//                         <div
//                           key={o.id}
//                           onClick={() => selectOrder(o)}
//                           className={`flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-sm transition ${
//                             selected
//                               ? "bg-indigo-50 font-medium text-indigo-700"
//                               : "text-gray-700 hover:bg-indigo-50/60 hover:text-indigo-700"
//                           }`}
//                         >
//                           <span className="truncate">Order #{o.id}</span>
//                           {selected && (
//                             <Check size={14} className="flex-shrink-0 text-indigo-600" />
//                           )}
//                         </div>
//                       )
//                     })
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         {orderId && (
//           <div className="flex items-center gap-2 rounded-lg border border-indigo-100 bg-indigo-50 p-4 text-sm text-indigo-900">
//             <Receipt size={15} className="text-indigo-600" />
//             Selected order: <b>#{orderId}</b>
//           </div>
//         )}
//       </div>

//       {/* =================================================
//           ITEMS
//       ================================================= */}

//       {loadingItems && (
//         <div className="flex items-center gap-2 rounded-xl border bg-white p-6 text-sm text-gray-500 shadow-sm">
//           <Loader2 size={16} className="animate-spin text-indigo-600" />
//           Loading order items...
//         </div>
//       )}

//       {!loadingItems && orderId && items.length === 0 && (
//         <div className="flex flex-col items-center gap-2 rounded-xl border bg-white p-10 text-center text-sm text-gray-500 shadow-sm">
//           <PackageX size={22} className="text-gray-300" />
//           This order has no items to return.
//         </div>
//       )}

//       {!loadingItems && items.length > 0 && (
//         <div className="space-y-4">
//           <h2 className="text-lg font-semibold text-gray-900">
//             Return Items
//           </h2>

//           <div className="overflow-hidden rounded-xl border bg-white shadow">
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead className="bg-indigo-600 text-white">
//                   <tr>
//                     <th className="p-3 text-left text-sm font-medium">
//                       Product
//                     </th>
//                     <th className="p-3 text-sm font-medium">Sold</th>
//                     <th className="p-3 text-sm font-medium">Return</th>
//                     <th className="p-3 text-left text-sm font-medium">
//                       Reason
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {items.map((item, idx) => {
//                     const active = Number(item.return_qty) > 0
//                     const reasonMissing = active && !item.reason

//                     return (
//                       <tr
//                         key={item.product_id}
//                         className={`border-t transition ${
//                           active ? "bg-indigo-50/40" : "hover:bg-gray-50"
//                         }`}
//                       >
//                         <td className="p-3 font-medium text-gray-800">
//                           {item.product_name}
//                         </td>

//                         <td className="p-3 text-center">
//                           <span className="rounded bg-blue-100 px-2 py-1 text-blue-800">
//                             {item.sold_qty}
//                           </span>
//                         </td>

//                         <td className="p-3 text-center">
//                           <input
//                             type="number"
//                             min={0}
//                             max={item.sold_qty}
//                             value={item.return_qty}
//                             onChange={(e) =>
//                               updateQty(idx, e.target.value)
//                             }
//                             className="w-20 rounded border px-2 py-1 text-center transition focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600"
//                           />
//                         </td>

//                         <td className="p-3">
//                           <select
//                             value={item.reason}
//                             onChange={(e) =>
//                               updateReason(idx, e.target.value)
//                             }
//                             className={`w-full rounded border px-2 py-1 transition focus:outline-none focus:ring-2 ${
//                               reasonMissing
//                                 ? "border-red-300 focus:ring-red-500"
//                                 : "focus:border-indigo-600 focus:ring-indigo-600"
//                             }`}
//                           >
//                             <option value="">Select</option>
//                             {RETURN_REASONS.map((r) => (
//                               <option key={r.value} value={r.value}>
//                                 {r.label}
//                               </option>
//                             ))}
//                           </select>
//                           {reasonMissing && (
//                             <p className="mt-1 text-xs text-red-600">
//                               Reason required
//                             </p>
//                           )}
//                         </td>
//                       </tr>
//                     )
//                   })}
//                 </tbody>
//               </table>
//             </div>

//             {/* =============================================
//                 FOOTER
//             ============================================= */}

//             <div className="flex items-center justify-between border-t bg-gray-50 p-4">
//               <span className="text-sm text-gray-600">
//                 Total Return Qty: <b>{totalQty}</b>
//               </span>

//               <button
//                 onClick={createReturn}
//                 disabled={!canSubmit}
//                 className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-2 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {submitting && <Loader2 size={16} className="animate-spin" />}
//                 {submitting ? "Creating..." : "Create Sales Return"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }








"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"
import toast from "react-hot-toast"
import {
  Search,
  ChevronLeft,
  ChevronDown,
  Loader2,
  PackageX,
  X,
  User,
  Receipt,
  Check,
} from "lucide-react"

// =====================================================
// TYPES
// =====================================================

interface Customer {
  id: number
  name: string
}

interface Order {
  id: number
  customer_id: number
  customer_name?: string
}

interface ReturnableOrderItem {
  order_item_id: number
  product_id: number
  product_name?: string

  sold_quantity: number
  returned_quantity: number
  remaining_quantity: number

  price: number
  discount_percent: number
  cgst_percent: number
  sgst_percent: number
}

interface ReturnItem {
  order_item_id: number
  product_id: number
  product_name: string

  sold_qty: number
  returned_qty: number
  remaining_qty: number

  return_qty: number | ""
  reason: string
}

// =====================================================
// RETURN REASONS
// =====================================================

const RETURN_REASONS = [
  {
    value: "DAMAGED",
    label: "Damaged",
  },
  {
    value: "EXPIRED",
    label: "Expired",
  },
  {
    value: "WRONG_PRODUCT",
    label: "Wrong Product",
  },
  {
    value: "QUALITY_ISSUE",
    label: "Quality Issue",
  },
  {
    value: "GOOD",
    label: "Good",
  },
  {
    value: "OTHER",
    label: "Other",
  },
]

// =====================================================
// PAGE
// =====================================================

export default function SalesReturnCreatePage() {
  const navigate = useNavigate()

  // ===================================================
  // STATE
  // ===================================================

  const [customers, setCustomers] =
    useState<Customer[]>([])

  const [orders, setOrders] =
    useState<Order[]>([])

  const [items, setItems] =
    useState<ReturnItem[]>([])

  const [customerId, setCustomerId] =
    useState<number | "">("")

  const [orderId, setOrderId] =
    useState<number | "">("")

  const [customerSearch, setCustomerSearch] =
    useState("")

  const [orderSearch, setOrderSearch] =
    useState("")

  const [customerOpen, setCustomerOpen] =
    useState(false)

  const [orderOpen, setOrderOpen] =
    useState(false)

  const [loadingData, setLoadingData] =
    useState(true)

  const [loadingItems, setLoadingItems] =
    useState(false)

  const [submitting, setSubmitting] =
    useState(false)

  const customerBoxRef =
    useRef<HTMLDivElement>(null)

  const orderBoxRef =
    useRef<HTMLDivElement>(null)

  // =====================================================
  // LOAD CUSTOMERS + ORDERS
  // =====================================================

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoadingData(true)

    try {
      const [
        customersResponse,
        ordersResponse,
      ] = await Promise.all([
        api.get("/customers/"),
        api.get("/orders/"),
      ])

      setCustomers(
        customersResponse.data || []
      )

      setOrders(
        ordersResponse.data || []
      )
    } catch (error) {
      console.error(
        "Failed to load customers/orders:",
        error
      )

      toast.error(
        "Failed to load customers and orders."
      )
    } finally {
      setLoadingData(false)
    }
  }

  // =====================================================
  // CLOSE DROPDOWNS
  // =====================================================

  useEffect(() => {
    const handleClickOutside = (
      event: MouseEvent
    ) => {
      if (
        customerBoxRef.current &&
        !customerBoxRef.current.contains(
          event.target as Node
        )
      ) {
        setCustomerOpen(false)
      }

      if (
        orderBoxRef.current &&
        !orderBoxRef.current.contains(
          event.target as Node
        )
      ) {
        setOrderOpen(false)
      }
    }

    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setCustomerOpen(false)
        setOrderOpen(false)
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    )

    document.addEventListener(
      "keydown",
      handleEscape
    )

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      )

      document.removeEventListener(
        "keydown",
        handleEscape
      )
    }
  }, [])

  // =====================================================
  // LOAD RETURNABLE ITEMS
  // =====================================================

  const loadOrderItems = async (
    salesOrderId: number
  ) => {
    setLoadingItems(true)
    setItems([])

    try {
      const response =
        await api.get(
          `/sales-returns/order/${salesOrderId}/returnable-items`
        )

      const data =
        response.data

      const orderStatus =
        String(
          data.order_status || ""
        ).toUpperCase()

      // =================================================
      // ORDER STATUS VALIDATION
      // =================================================

      if (
        orderStatus !== "DELIVERED" &&
        orderStatus !== "PAID" &&
        orderStatus !== "CLOSED"
      ) {
        toast.error(
          `Sales returns are not allowed for order #${salesOrderId}. Current status: ${orderStatus}`
        )

        setItems([])
        return
      }

      // =================================================
      // FORMAT ITEMS
      // =================================================

      const formattedItems: ReturnItem[] =
        (
          data.items || []
        ).map(
          (
            item: ReturnableOrderItem
          ) => ({
            order_item_id:
              Number(
                item.order_item_id
              ),

            product_id:
              Number(
                item.product_id
              ),

            product_name:
              item.product_name ||
              "Unknown Product",

            sold_qty:
              Number(
                item.sold_quantity
              ) || 0,

            returned_qty:
              Number(
                item.returned_quantity
              ) || 0,

            remaining_qty:
              Math.max(
                0,
                Number(
                  item.remaining_quantity
                ) || 0
              ),

            return_qty: "",

            reason: "",
          })
        )

      setItems(
        formattedItems
      )

      if (
        formattedItems.length ===
        0
      ) {
        toast.success(
          "No items are available for return."
        )
      }
    } catch (error: any) {
      console.error(
        "Failed to load returnable items:",
        error
      )

      const message =
        error?.response?.data
          ?.detail ||
        "Failed to load returnable items."

      toast.error(message)

      setItems([])
    } finally {
      setLoadingItems(false)
    }
  }

  // =====================================================
  // UPDATE RETURN QUANTITY
  // =====================================================

  const updateQty = (
    index: number,
    rawValue: string
  ) => {
    setItems((prev) => {
      const target =
        prev[index]

      if (!target) {
        return prev
      }

      // =================================================
      // ALLOW EMPTY FIELD
      // =================================================

      if (
        rawValue === ""
      ) {
        return prev.map(
          (item, i) =>
            i === index
              ? {
                  ...item,
                  return_qty: "",
                }
              : item
        )
      }

      // =================================================
      // ONLY INTEGER VALUES
      // =================================================

      const cleaned =
        rawValue.replace(
          /[^0-9]/g,
          ""
        )

      if (!cleaned) {
        return prev
      }

      const numericValue =
        Number(cleaned)

      if (
        !Number.isFinite(
          numericValue
        )
      ) {
        return prev
      }

      // =================================================
      // BACKEND CALCULATED LIMIT
      // =================================================

      const remainingQty =
        Math.max(
          0,
          Number(
            target.remaining_qty
          ) || 0
        )

      // =================================================
      // HARD FRONTEND LIMIT
      //
      // If remaining = 15
      //
      // User types 21
      // Final value = 15
      //
      // User types 100
      // Final value = 15
      // =================================================

      const finalQty =
        Math.min(
          Math.max(
            Math.floor(
              numericValue
            ),
            0
          ),
          remainingQty
        )

      return prev.map(
        (item, i) =>
          i === index
            ? {
                ...item,
                return_qty:
                  finalQty,
              }
            : item
      )
    })
  }

  // =====================================================
  // UPDATE REASON
  // =====================================================

  const updateReason = (
    index: number,
    reason: string
  ) => {
    setItems((prev) =>
      prev.map(
        (item, i) =>
          i === index
            ? {
                ...item,
                reason,
              }
            : item
      )
    )
  }

  // =====================================================
  // FILTER CUSTOMERS
  // =====================================================

  const filteredCustomers =
    useMemo(() => {
      const search =
        customerSearch
          .toLowerCase()
          .trim()

      return customers.filter(
        (customer) =>
          customer.name
            .toLowerCase()
            .includes(search)
      )
    }, [
      customers,
      customerSearch,
    ])

  // =====================================================
  // FILTER ORDERS
  // =====================================================

  const customerOrders =
    useMemo(() => {
      const search =
        orderSearch
          .toLowerCase()
          .replace(
            "order #",
            ""
          )
          .trim()

      return orders
        .filter(
          (order) =>
            order.customer_id ===
            customerId
        )
        .filter(
          (order) =>
            order.id
              .toString()
              .includes(
                search
              )
        )
    }, [
      orders,
      customerId,
      orderSearch,
    ])

  // =====================================================
  // ITEMS SELECTED FOR RETURN
  // =====================================================

  const itemsToReturn =
    useMemo(
      () =>
        items.filter(
          (item) =>
            Number(
              item.return_qty
            ) > 0
        ),
      [items]
    )

  // =====================================================
  // TOTAL RETURN QTY
  // =====================================================

  const totalQty =
    useMemo(
      () =>
        items.reduce(
          (
            total,
            item
          ) =>
            total +
            (Number(
              item.return_qty
            ) || 0),
          0
        ),
      [items]
    )

  // =====================================================
  // VALIDATION
  // =====================================================

  const missingReason =
    itemsToReturn.some(
      (item) =>
        !item.reason.trim()
    )

  const invalidQuantity =
    itemsToReturn.some(
      (item) =>
        Number(
          item.return_qty
        ) >
        Number(
          item.remaining_qty
        )
    )

  const invalidZeroQuantity =
    itemsToReturn.some(
      (item) =>
        Number(
          item.return_qty
        ) <= 0
    )

  const canSubmit =
    Boolean(customerId) &&
    Boolean(orderId) &&
    itemsToReturn.length >
      0 &&
    !missingReason &&
    !invalidQuantity &&
    !invalidZeroQuantity &&
    !submitting

  // =====================================================
  // SELECT CUSTOMER
  // =====================================================

  const selectCustomer = (
    customer: Customer
  ) => {
    setCustomerId(
      customer.id
    )

    setCustomerSearch(
      customer.name
    )

    setCustomerOpen(
      false
    )

    setOrderId("")
    setOrderSearch("")
    setItems([])
  }

  // =====================================================
  // SELECT ORDER
  // =====================================================

  const selectOrder = (
    order: Order
  ) => {
    setOrderId(
      order.id
    )

    setOrderSearch(
      `Order #${order.id}`
    )

    setOrderOpen(
      false
    )

    loadOrderItems(
      order.id
    )
  }

  // =====================================================
  // CLEAR CUSTOMER
  // =====================================================

  const clearCustomer =
    () => {
      setCustomerId("")
      setCustomerSearch("")

      setOrderId("")
      setOrderSearch("")

      setItems([])
    }

  // =====================================================
  // CLEAR ORDER
  // =====================================================

  const clearOrder =
    () => {
      setOrderId("")
      setOrderSearch("")
      setItems([])
    }

  // =====================================================
  // CREATE SALES RETURN
  // =====================================================

  const createReturn =
    async () => {
      if (!customerId) {
        toast.error(
          "Please select a customer."
        )
        return
      }

      if (!orderId) {
        toast.error(
          "Please select an order."
        )
        return
      }

      if (
        itemsToReturn.length ===
        0
      ) {
        toast.error(
          "Enter a return quantity for at least one item."
        )
        return
      }

      if (missingReason) {
        toast.error(
          "Please select a reason for every returned item."
        )
        return
      }

      if (invalidQuantity) {
        toast.error(
          "Return quantity cannot exceed remaining quantity."
        )
        return
      }

      if (
        invalidZeroQuantity
      ) {
        toast.error(
          "Return quantity must be greater than zero."
        )
        return
      }

      // =================================================
      // FINAL CLIENT-SIDE SAFETY CHECK
      // =================================================

      for (const item of itemsToReturn) {
        const qty =
          Number(
            item.return_qty
          )

        const remaining =
          Number(
            item.remaining_qty
          )

        if (
          qty <= 0 ||
          qty > remaining
        ) {
          toast.error(
            `Invalid return quantity for ${item.product_name}. Maximum allowed: ${remaining}`
          )

          return
        }
      }

      setSubmitting(true)

      try {
        const response =
          await api.post(
            "/sales-returns/",
            {
              sales_order_id:
                Number(
                  orderId
                ),

              items:
                itemsToReturn.map(
                  (item) => ({
                    order_item_id:
                      item.order_item_id,

                    quantity:
                      Number(
                        item.return_qty
                      ),

                    reason:
                      item.reason,
                  })
                ),

              reason:
                "Customer Sales Return",
            }
          )

        toast.success(
          "Sales return created successfully."
        )

        navigate(
          `/sales-returns/${response.data.id}`
        )
      } catch (error: any) {
        console.error(
          "Failed to create Sales Return:",
          error
        )

        const message =
          error?.response
            ?.data?.detail ||
          "Failed to create Sales Return."

        toast.error(
          message
        )
      } finally {
        setSubmitting(false)
      }
    }

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-6">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-2xl font-semibold text-gray-900">
            Create Sales Return
          </h1>

          <p className="text-sm text-gray-500">
            Select customer → order → return items
          </p>

        </div>

        <button
          type="button"
          onClick={() =>
            navigate(
              "/sales-returns"
            )
          }
          className="flex items-center gap-1.5 rounded-lg bg-gray-800 px-5 py-2 text-white shadow transition hover:bg-gray-900"
        >

          <ChevronLeft
            size={16}
          />

          Back

        </button>

      </div>

      {/* =================================================
          BASIC INFORMATION
      ================================================= */}

      <div className="space-y-6 rounded-xl border bg-white p-6 shadow-sm">

        <h2 className="text-lg font-medium text-gray-700">
          Basic Information
        </h2>

        {loadingData ? (

          <div className="flex items-center gap-2 py-6 text-sm text-gray-500">

            <Loader2
              size={16}
              className="animate-spin text-indigo-600"
            />

            Loading customers and orders...

          </div>

        ) : (

          <div className="grid gap-6 md:grid-cols-2">

            {/* =================================================
                CUSTOMER
            ================================================= */}

            <div
              ref={
                customerBoxRef
              }
              className="relative"
            >

              <label
                htmlFor="customer-search"
                className="mb-1 flex items-center gap-1.5 text-sm font-medium text-gray-600"
              >

                <User
                  size={13}
                  className="text-gray-400"
                />

                Customer

              </label>

              <div className="relative">

                <Search
                  size={16}
                  className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${
                    customerOpen
                      ? "text-indigo-600"
                      : "text-gray-400"
                  }`}
                />

                <input
                  id="customer-search"
                  placeholder="Search customer..."
                  value={
                    customerSearch
                  }
                  onFocus={() =>
                    setCustomerOpen(
                      true
                    )
                  }
                  onChange={(e) => {
                    setCustomerSearch(
                      e.target.value
                    )

                    setCustomerOpen(
                      true
                    )

                    if (
                      customerId
                    ) {
                      setCustomerId(
                        ""
                      )

                      setOrderId(
                        ""
                      )

                      setOrderSearch(
                        ""
                      )

                      setItems(
                        []
                      )
                    }
                  }}
                  className={`w-full rounded-lg border py-2 pl-9 pr-16 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 ${
                    customerId
                      ? "border-indigo-200 bg-indigo-50/30 font-medium text-indigo-900"
                      : "border-gray-200"
                  }`}
                />

                <div className="absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-1">

                  {customerSearch && (
                    <button
                      type="button"
                      onClick={
                        clearCustomer
                      }
                      className="rounded p-0.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                    >
                      <X
                        size={15}
                      />
                    </button>
                  )}

                  <ChevronDown
                    size={15}
                    className={`pointer-events-none text-gray-400 ${
                      customerOpen
                        ? "rotate-180 text-indigo-600"
                        : ""
                    }`}
                  />

                </div>

              </div>

              {customerOpen && (

                <div className="absolute z-20 mt-1.5 max-h-56 w-full overflow-y-auto rounded-lg border border-gray-100 bg-white py-1 shadow-lg">

                  {filteredCustomers.length ===
                  0 ? (

                    <div className="p-5 text-center text-sm text-gray-400">
                      No customers found.
                    </div>

                  ) : (

                    filteredCustomers.map(
                      (
                        customer
                      ) => {

                        const selected =
                          customer.id ===
                          customerId

                        return (
                          <button
                            type="button"
                            key={
                              customer.id
                            }
                            onClick={() =>
                              selectCustomer(
                                customer
                              )
                            }
                            className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm ${
                              selected
                                ? "bg-indigo-50 font-medium text-indigo-700"
                                : "text-gray-700 hover:bg-indigo-50/60"
                            }`}
                          >

                            <span>
                              {
                                customer.name
                              }
                            </span>

                            {selected && (
                              <Check
                                size={
                                  14
                                }
                                className="text-indigo-600"
                              />
                            )}

                          </button>
                        )
                      }
                    )
                  )}

                </div>

              )}

            </div>

            {/* =================================================
                ORDER
            ================================================= */}

            <div
              ref={
                orderBoxRef
              }
              className="relative"
            >

              <label
                htmlFor="order-search"
                className="mb-1 flex items-center gap-1.5 text-sm font-medium text-gray-600"
              >

                <Receipt
                  size={13}
                  className="text-gray-400"
                />

                Order

              </label>

              <div className="relative">

                <Search
                  size={16}
                  className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${
                    orderOpen
                      ? "text-indigo-600"
                      : "text-gray-400"
                  }`}
                />

                <input
                  id="order-search"
                  placeholder={
                    customerId
                      ? "Search order..."
                      : "Select a customer first"
                  }
                  disabled={
                    !customerId
                  }
                  value={
                    orderSearch
                  }
                  onFocus={() => {
                    if (
                      customerId
                    ) {
                      setOrderOpen(
                        true
                      )
                    }
                  }}
                  onChange={(e) => {
                    setOrderSearch(
                      e.target.value
                    )

                    setOrderOpen(
                      true
                    )
                  }}
                  className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-16 shadow-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600 disabled:cursor-not-allowed disabled:bg-gray-50"
                />

                <div className="absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-1">

                  {orderId && (
                    <button
                      type="button"
                      onClick={
                        clearOrder
                      }
                      className="rounded p-0.5 text-gray-400 hover:bg-gray-100"
                    >
                      <X
                        size={15}
                      />
                    </button>
                  )}

                  {customerId && (
                    <ChevronDown
                      size={15}
                      className={`pointer-events-none text-gray-400 ${
                        orderOpen
                          ? "rotate-180 text-indigo-600"
                          : ""
                      }`}
                    />
                  )}

                </div>

              </div>

              {orderOpen &&
                customerId && (

                  <div className="absolute z-20 mt-1.5 max-h-56 w-full overflow-y-auto rounded-lg border border-gray-100 bg-white py-1 shadow-lg">

                    {customerOrders.length ===
                    0 ? (

                      <div className="p-5 text-center text-sm text-gray-400">
                        No orders found.
                      </div>

                    ) : (

                      customerOrders.map(
                        (
                          order
                        ) => {

                          const selected =
                            order.id ===
                            orderId

                          return (
                            <button
                              type="button"
                              key={
                                order.id
                              }
                              onClick={() =>
                                selectOrder(
                                  order
                                )
                              }
                              className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm ${
                                selected
                                  ? "bg-indigo-50 font-medium text-indigo-700"
                                  : "text-gray-700 hover:bg-indigo-50/60"
                              }`}
                            >

                              <span>
                                Order #
                                {
                                  order.id
                                }
                              </span>

                              {selected && (
                                <Check
                                  size={
                                    14
                                  }
                                  className="text-indigo-600"
                                />
                              )}

                            </button>
                          )
                        }
                      )
                    )}

                  </div>
                )}

            </div>

          </div>
        )}

        {/* =================================================
            SELECTED ORDER
        ================================================= */}

        {orderId && (

          <div className="flex items-center gap-2 rounded-lg border border-indigo-100 bg-indigo-50 p-4 text-sm text-indigo-900">

            <Receipt
              size={15}
              className="text-indigo-600"
            />

            Selected Order:

            <strong>
              #{orderId}
            </strong>

          </div>

        )}

      </div>

      {/* =================================================
          LOADING
      ================================================= */}

      {loadingItems && (

        <div className="flex items-center gap-2 rounded-xl border bg-white p-6 text-sm text-gray-500 shadow-sm">

          <Loader2
            size={16}
            className="animate-spin text-indigo-600"
          />

          Loading returnable items...

        </div>

      )}

      {/* =================================================
          NO ITEMS
      ================================================= */}

      {!loadingItems &&
        orderId &&
        items.length ===
          0 && (

          <div className="flex flex-col items-center gap-2 rounded-xl border bg-white p-10 text-center text-sm text-gray-500 shadow-sm">

            <PackageX
              size={22}
              className="text-gray-300"
            />

            No items available for return.

          </div>

        )}

      {/* =================================================
          RETURN ITEMS
      ================================================= */}

      {!loadingItems &&
        items.length > 0 && (

          <div className="space-y-4">

            <h2 className="text-lg font-semibold text-gray-900">
              Return Items
            </h2>

            <div className="overflow-hidden rounded-xl border bg-white shadow">

              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead className="bg-indigo-600 text-white">

                    <tr>

                      <th className="p-3 text-left text-sm font-medium">
                        Product
                      </th>

                      <th className="p-3 text-center text-sm font-medium">
                        Sold
                      </th>

                      <th className="p-3 text-center text-sm font-medium">
                        Already Returned
                      </th>

                      <th className="p-3 text-center text-sm font-medium">
                        Remaining
                      </th>

                      <th className="p-3 text-center text-sm font-medium">
                        Return Qty
                      </th>

                      <th className="p-3 text-left text-sm font-medium">
                        Reason
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {items.map(
                      (
                        item,
                        index
                      ) => {

                        const returnQty =
                          Number(
                            item.return_qty
                          ) || 0

                        const active =
                          returnQty >
                          0

                        const invalid =
                          returnQty >
                          item.remaining_qty

                        const reasonMissing =
                          active &&
                          !item.reason.trim()

                        return (

                          <tr
                            key={
                              item.order_item_id
                            }
                            className={`border-t ${
                              active
                                ? "bg-indigo-50/40"
                                : "hover:bg-gray-50"
                            }`}
                          >

                            {/* PRODUCT */}

                            <td className="p-3">

                              <div className="font-medium text-gray-800">
                                {
                                  item.product_name
                                }
                              </div>

                              <div className="text-xs text-gray-400">
                                Order Item #
                                {
                                  item.order_item_id
                                }
                              </div>

                            </td>

                            {/* SOLD */}

                            <td className="p-3 text-center">

                              <span className="rounded bg-blue-100 px-2 py-1 text-blue-800">
                                {
                                  item.sold_qty
                                }
                              </span>

                            </td>

                            {/* RETURNED */}

                            <td className="p-3 text-center">

                              <span className="rounded bg-orange-100 px-2 py-1 text-orange-800">
                                {
                                  item.returned_qty
                                }
                              </span>

                            </td>

                            {/* REMAINING */}

                            <td className="p-3 text-center">

                              <span
                                className={`rounded px-2 py-1 ${
                                  item.remaining_qty >
                                  0
                                    ? "bg-green-100 text-green-800"
                                    : "bg-gray-100 text-gray-500"
                                }`}
                              >
                                {
                                  item.remaining_qty
                                }
                              </span>

                            </td>

                            {/* RETURN QUANTITY */}

                            <td className="p-3 text-center">

                              <input
                                type="number"
                                min={0}
                                max={
                                  item.remaining_qty
                                }
                                step={1}
                                value={
                                  item.return_qty
                                }
                                disabled={
                                  item.remaining_qty <=
                                  0
                                }
                                onChange={(
                                  event
                                ) =>
                                  updateQty(
                                    index,
                                    event
                                      .target
                                      .value
                                  )
                                }
                                onKeyDown={(
                                  event
                                ) => {

                                  if (
                                    event.key ===
                                      "-" ||
                                    event.key ===
                                      "+" ||
                                    event.key ===
                                      "e" ||
                                    event.key ===
                                      "E" ||
                                    event.key ===
                                      "." ||
                                    event.key ===
                                      ","
                                  ) {
                                    event.preventDefault()
                                  }

                                }}
                                className={`w-24 rounded border px-2 py-1 text-center focus:outline-none focus:ring-2 ${
                                  invalid
                                    ? "border-red-400 focus:border-red-500 focus:ring-red-500"
                                    : "border-gray-200 focus:border-indigo-600 focus:ring-indigo-600"
                                } disabled:cursor-not-allowed disabled:bg-gray-100`}
                              />

                              <div className="mt-1 text-xs text-gray-400">

                                Max:
                                {" "}
                                {
                                  item.remaining_qty
                                }

                              </div>

                            </td>

                            {/* REASON */}

                            <td className="p-3">

                              <select
                                value={
                                  item.reason
                                }
                                disabled={
                                  !active ||
                                  item.remaining_qty <=
                                    0
                                }
                                onChange={(
                                  event
                                ) =>
                                  updateReason(
                                    index,
                                    event
                                      .target
                                      .value
                                  )
                                }
                                className={`w-full rounded border px-2 py-1 focus:outline-none focus:ring-2 ${
                                  reasonMissing
                                    ? "border-red-400 focus:border-red-500 focus:ring-red-500"
                                    : "border-gray-200 focus:border-indigo-600 focus:ring-indigo-600"
                                } disabled:cursor-not-allowed disabled:bg-gray-100`}
                              >

                                <option value="">
                                  Select Reason
                                </option>

                                {RETURN_REASONS.map(
                                  (
                                    reason
                                  ) => (
                                    <option
                                      key={
                                        reason.value
                                      }
                                      value={
                                        reason.value
                                      }
                                    >
                                      {
                                        reason.label
                                      }
                                    </option>
                                  )
                                )}

                              </select>

                              {reasonMissing && (

                                <p className="mt-1 text-xs text-red-600">
                                  Reason required
                                </p>

                              )}

                            </td>

                          </tr>
                        )
                      }
                    )}

                  </tbody>

                </table>

              </div>

              {/* =================================================
                  FOOTER
              ================================================= */}

              <div className="flex items-center justify-between border-t bg-gray-50 p-4">

                <div className="text-sm text-gray-600">

                  Total Return Qty:

                  <strong className="ml-1 text-gray-900">
                    {
                      totalQty
                    }
                  </strong>

                </div>

                <button
                  type="button"
                  onClick={
                    createReturn
                  }
                  disabled={
                    !canSubmit
                  }
                  className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-2 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >

                  {submitting && (
                    <Loader2
                      size={16}
                      className="animate-spin"
                    />
                  )}

                  {submitting
                    ? "Creating..."
                    : "Create Sales Return"}

                </button>

              </div>

            </div>

          </div>

        )}

    </div>
  )
}