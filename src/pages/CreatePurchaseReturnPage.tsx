// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"

// export default function CreatePurchaseReturnPage() {
//   const navigate = useNavigate()

//   const [vendors, setVendors] = useState<any[]>([])
//   const [purchaseOrders, setPurchaseOrders] = useState<any[]>([])
//   const [products, setProducts] = useState<any[]>([])

//   const [form, setForm] = useState({
//     vendor_id: "",
//     purchase_order_id: "",
//     items: [{ product_id: "", quantity: "", reason: "" }]
//   })

//   useEffect(() => {
//     api.get("/vendors").then(res => setVendors(res.data))
//     api.get("/purchase-orders").then(res => setPurchaseOrders(res.data))
//     api.get("/products").then(res => setProducts(res.data))
//   }, [])

//   const handleItemChange = (i: number, field: string, value: any) => {
//     const items = [...form.items]
//     items[i][field] = value
//     setForm({ ...form, items })
//   }

//   const addItem = () =>
//     setForm({
//       ...form,
//       items: [...form.items, { product_id: "", quantity: "", reason: "" }]
//     })

//   const submit = async () => {
//     await api.post("/purchase-returns/", {
//       vendor_id: Number(form.vendor_id),
//       purchase_order_id: Number(form.purchase_order_id),
//       items: form.items.map(i => ({
//         product_id: Number(i.product_id),
//         quantity: Number(i.quantity),
//         reason: i.reason
//       }))
//     })

//     navigate("/purchase-returns")
//   }

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4">Create Purchase Return</h1>

//       <div className="grid grid-cols-2 gap-4 mb-4">
//         <select
//           className="border p-2"
//           onChange={e => setForm({ ...form, vendor_id: e.target.value })}
//         >
//           <option value="">Select Vendor</option>
//           {vendors.map(v => (
//             <option key={v.id} value={v.id}>{v.name}</option>
//           ))}
//         </select>

//         <select
//           className="border p-2"
//           onChange={e => setForm({ ...form, purchase_order_id: e.target.value })}
//         >
//           <option value="">Select Purchase Order</option>
//           {purchaseOrders.map(po => (
//             <option key={po.id} value={po.id}>{po.po_no}</option>
//           ))}
//         </select>
//       </div>

//       {form.items.map((item, i) => (
//         <div key={i} className="grid grid-cols-4 gap-2 mb-2">
//           <select
//             className="border p-2"
//             onChange={e => handleItemChange(i, "product_id", e.target.value)}
//           >
//             <option value="">Product</option>
//             {products.map(p => (
//               <option key={p.id} value={p.id}>{p.product}</option>
//             ))}
//           </select>

//           <input
//             type="number"
//             placeholder="Quantity"
//             className="border p-2"
//             onChange={e => handleItemChange(i, "quantity", e.target.value)}
//           />

//           <input
//             placeholder="Reason"
//             className="border p-2"
//             onChange={e => handleItemChange(i, "reason", e.target.value)}
//           />
//         </div>
//       ))}

//       <button className="text-blue-600 mb-4" onClick={addItem}>
//         + Add Item
//       </button>

//       <div>
//         <button
//           className="bg-indigo-600 text-white px-4 py-2 rounded"
//           onClick={submit}
//         >
//           Create Purchase Return
//         </button>
//       </div>
//     </div>
//   )
// }








// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import { Button } from "../components/ui/button"

// export default function CreatePurchaseReturnPage() {
//   const navigate = useNavigate()

//   const [vendors, setVendors] = useState<any[]>([])
//   const [orders, setOrders] = useState<any[]>([])
//   const [products, setProducts] = useState<any[]>([])

//   const [vendorId, setVendorId] = useState("")
//   const [purchaseOrderId, setPurchaseOrderId] = useState("")
//   const [items, setItems] = useState([
//     { product_id: "", quantity: 1, reason: "" },
//   ])

//   // ================= LOAD DATA =================
//   useEffect(() => {
//     api.get("/vendors").then(res => setVendors(res.data))
//     api.get("/purchase-orders").then(res => setOrders(res.data))
//     api.get("/products").then(res => setProducts(res.data))
//   }, [])

//   // ================= ADD ITEM =================
//   const addItem = () => {
//     setItems([...items, { product_id: "", quantity: 1, reason: "" }])
//   }

//   // ================= UPDATE ITEM =================
//   const updateItem = (index: number, field: string, value: any) => {
//     const copy = [...items]
//     copy[index] = { ...copy[index], [field]: value }
//     setItems(copy)
//   }

//   // ================= SUBMIT =================
//   const handleSubmit = async () => {
//     if (!vendorId || !purchaseOrderId) {
//       alert("Vendor & Purchase Order required")
//       return
//     }

//     try {
//       await api.post("/purchase-returns/", {
//         vendor_id: Number(vendorId),
//         purchase_order_id: Number(purchaseOrderId),
//         items: items.map(i => ({
//           product_id: Number(i.product_id),
//           quantity: Number(i.quantity),
//           reason: i.reason,
//         })),
//       })

//       alert("Purchase Return Created")
//       navigate("/purchase-returns")
//     } catch (err: any) {
//       alert(err.response?.data?.detail || "Failed to create return")
//     }
//   }

//   // ================= UI =================
//   return (
//     <div className="space-y-6 max-w-4xl">
//       <h1 className="text-2xl font-bold">Create Purchase Return</h1>

//       {/* Vendor */}
//       <select
//         className="border p-2 w-full"
//         value={vendorId}
//         onChange={e => setVendorId(e.target.value)}
//       >
//         <option value="">Select Vendor</option>
//         {vendors.map(v => (
//           <option key={v.id} value={v.id}>
//             {v.name}
//           </option>
//         ))}
//       </select>

//       {/* Purchase Order */}
//       <select
//         className="border p-2 w-full"
//         value={purchaseOrderId}
//         onChange={e => setPurchaseOrderId(e.target.value)}
//       >
//         <option value="">Select Purchase Order</option>
//         {orders.map(o => (
//           <option key={o.id} value={o.id}>
//             {o.po_no}
//           </option>
//         ))}
//       </select>

//       {/* Items */}
//       {items.map((item, idx) => (
//         <div key={idx} className="grid grid-cols-3 gap-3">
//           <select
//             className="border p-2"
//             value={item.product_id}
//             onChange={e =>
//               updateItem(idx, "product_id", e.target.value)
//             }
//           >
//             <option value="">Product</option>
//             {products.map(p => (
//               <option key={p.id} value={p.id}>
//                 {p.product}
//               </option>
//             ))}
//           </select>

//           <input
//             type="number"
//             className="border p-2"
//             value={item.quantity}
//             min={1}
//             onChange={e =>
//               updateItem(idx, "quantity", e.target.value)
//             }
//           />

//           <input
//             className="border p-2"
//             placeholder="Reason"
//             value={item.reason}
//             onChange={e =>
//               updateItem(idx, "reason", e.target.value)
//             }
//           />
//         </div>
//       ))}

//       <button
//         className="text-blue-600 text-sm"
//         onClick={addItem}
//       >
//         + Add Item
//       </button>

//       <Button onClick={handleSubmit}>
//         Create Purchase Return
//       </Button>
//     </div>
//   )
// }



// above is stable working 


// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"

// export default function PurchaseReturnCreatePage() {

//   const navigate = useNavigate()

//   const [vendors, setVendors] = useState<any[]>([])
//   const [orders, setOrders] = useState<any[]>([])
//   const [items, setItems] = useState<any[]>([])

//   const [vendorId, setVendorId] = useState<number | "">("")
//   const [orderId, setOrderId] = useState<number | "">("")

//   const [vendorSearch, setVendorSearch] = useState("")
//   const [orderSearch, setOrderSearch] = useState("")

//   // ================= LOAD =================
//   useEffect(() => {
//     loadData()
//   }, [])

//   const loadData = async () => {
//     try {
//       const [v, o] = await Promise.all([
//         api.get("/vendors/"),
//         api.get("/purchase-orders/")
//       ])
//       setVendors(v.data)
//       setOrders(o.data)
//     } catch {
//       toast.error("Failed to load data")
//     }
//   }

//   // ================= LOAD PO ITEMS =================
//   const loadOrderItems = async (id: number) => {
//     try {
//       const res = await api.get(`/purchase-orders/${id}`)

//       const formatted = res.data.items.map((i: any) => ({
//         product_id: i.product_id,
//         product_name: i.product_name,
//         po_qty: i.quantity,
//         return_qty: 0,
//         reason: "",
//         stock: i.available_qty || 0
//       }))

//       setItems(formatted)

//     } catch {
//       toast.error("Failed to load items")
//     }
//   }

//   // ================= HANDLE =================
//   const updateQty = (index: number, value: number) => {
//     const updated = [...items]

//     if (value > updated[index].po_qty) {
//       toast.error("Cannot exceed PO quantity")
//       return
//     }

//     if (value > updated[index].stock) {
//       toast.error("Cannot exceed stock")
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

//   // ================= CREATE =================
//   const createReturn = async () => {

//     const filtered = items.filter(i => i.return_qty > 0)

//     if (!vendorId) return toast.error("Select vendor")
//     if (!orderId) return toast.error("Select PO")
//     if (filtered.length === 0) return toast.error("Enter return qty")

//     try {
//       const res = await api.post("/purchase-returns/", {
//         vendor_id: vendorId,
//         purchase_order_id: orderId,
//         items: filtered.map(i => ({
//           product_id: i.product_id,
//           quantity: i.return_qty,
//           reason: i.reason
//         }))
//       })

//       toast.success("Purchase Return Created 🚀")
//       navigate(`/purchase-returns/${res.data.id}`)

//     } catch {
//       toast.error("Failed to create")
//     }
//   }

//   const totalQty = items.reduce((sum, i) => sum + i.return_qty, 0)

//   // ================= UI =================
//   return (
//     <div className="p-6 bg-gray-50 min-h-screen space-y-6">

//       {/* HEADER */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-2xl font-semibold">Create Purchase Return</h1>
//           <p className="text-sm text-gray-500">
//             Select vendor → PO → return items
//           </p>
//         </div>

//         <button
//           onClick={() => navigate("/purchase-returns")}
//           className="bg-gray-800 text-white px-5 py-2 rounded-lg"
//         >
//           ← Back
//         </button>
//       </div>

//       {/* CARD */}
//       <div className="bg-white rounded-xl shadow border p-6 space-y-6">

//         <h2 className="text-lg font-medium">Basic Information</h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           {/* VENDOR SEARCH */}
//           <div>
//             <label className="text-sm text-gray-600">Vendor</label>

//             <input
//               placeholder="Search vendor..."
//               className="w-full border rounded-lg px-3 py-2 mt-1"
//               value={vendorSearch}
//               onChange={(e) => setVendorSearch(e.target.value)}
//             />

//             <div className="border rounded-lg mt-2 max-h-40 overflow-y-auto">
//               {vendors
//                 .filter(v => v.name.toLowerCase().includes(vendorSearch.toLowerCase()))
//                 .map(v => (
//                   <div
//                     key={v.id}
//                     onClick={() => {
//                       setVendorId(v.id)
//                       setVendorSearch(v.name)
//                       setOrderId("")
//                       setItems([])
//                     }}
//                     className="p-2 hover:bg-indigo-50 cursor-pointer"
//                   >
//                     {v.name}
//                   </div>
//                 ))}
//             </div>
//           </div>

//           {/* PO SEARCH */}
//           <div>
//             <label className="text-sm text-gray-600">Purchase Order</label>

//             <input
//               placeholder="Search PO..."
//               className="w-full border rounded-lg px-3 py-2 mt-1"
//               value={orderSearch}
//               onChange={(e) => setOrderSearch(e.target.value)}
//             />

//             <div className="border rounded-lg mt-2 max-h-40 overflow-y-auto">
//               {orders
//                 .filter(o => o.vendor_id === vendorId)
//                 .filter(o => o.id.toString().includes(orderSearch))
//                 .map(o => (
//                   <div
//                     key={o.id}
//                     onClick={() => {
//                       setOrderId(o.id)
//                       setOrderSearch(`PO #${o.id}`)
//                       loadOrderItems(o.id)
//                     }}
//                     className="p-2 hover:bg-indigo-50 cursor-pointer"
//                   >
//                     PO #{o.id}
//                   </div>
//                 ))}
//             </div>
//           </div>

//         </div>

//         {/* SUMMARY */}
//         {orderId && (
//           <div className="bg-indigo-50 border rounded-lg p-3 text-sm">
//             Selected PO: <b>#{orderId}</b>
//           </div>
//         )}

//       </div>

//       {/* ITEMS TABLE */}
//       {items.length > 0 && (
//         <div className="bg-white rounded-xl shadow border overflow-hidden">

//           <table className="w-full">
//             <thead className="bg-indigo-600 text-white">
//               <tr>
//                 <th className="p-3 text-left">Product</th>
//                 <th className="p-3">PO Qty</th>
//                 <th className="p-3">Stock</th>
//                 <th className="p-3">Return</th>
//                 <th className="p-3">Reason</th>
//               </tr>
//             </thead>

//             <tbody>
//               {items.map((item, idx) => (
//                 <tr key={idx} className="border-t">

//                   <td className="p-3 font-medium">{item.product_name}</td>

//                   <td className="p-3 text-center text-blue-600">
//                     {item.po_qty}
//                   </td>

//                   <td className="p-3 text-center text-green-600">
//                     {item.stock}
//                   </td>

//                   <td className="p-3 text-center">
//                     <input
//                       type="number"
//                       value={item.return_qty}
//                       onChange={(e) =>
//                         updateQty(idx, Number(e.target.value))
//                       }
//                       className="border rounded w-20 text-center"
//                     />
//                   </td>

//                   <td className="p-3">
//                     <input
//                       value={item.reason}
//                       onChange={(e) =>
//                         updateReason(idx, e.target.value)
//                       }
//                       className="border rounded px-2 py-1 w-full"
//                       placeholder="Reason"
//                     />
//                   </td>

//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {/* FOOTER */}
//           <div className="p-4 flex justify-between items-center border-t bg-gray-50">
//             <span>Total Return Qty: <b>{totalQty}</b></span>

//             <button
//               onClick={createReturn}
//               className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
//             >
//               Create Purchase Return
//             </button>
//           </div>

//         </div>
//       )}

//     </div>
//   )
// }
















// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"

// export default function PurchaseReturnCreatePage() {

//   const navigate = useNavigate()

//   const [vendors, setVendors] = useState<any[]>([])
//   const [invoices, setInvoices] = useState<any[]>([])
//   const [items, setItems] = useState<any[]>([])

//   const [vendorId, setVendorId] = useState<number | "">("")
//   const [invoiceId, setInvoiceId] = useState<number | "">("")

//   const [vendorSearch, setVendorSearch] = useState("")
//   const [invoiceSearch, setInvoiceSearch] = useState("")

//   // ================= LOAD =================
//   useEffect(() => {
//     loadData()
//   }, [])

//   const loadData = async () => {
//     try {
//       const [v, i] = await Promise.all([
//         api.get("/vendors/"),
//         api.get("/purchase-invoice/")
//       ])
//       setVendors(v.data.data || v.data)
//       setInvoices(i.data.data || [])
//     } catch {
//       toast.error("Failed to load data")
//     }
//   }

//   // ================= LOAD INVOICE ITEMS =================
//   const loadInvoiceItems = async (id: number) => {
//     try {
//       const res = await api.get(`/purchase-invoice/${id}`)

//       const formatted = res.data.items.map((i: any) => ({
//         purchase_invoice_item_id: i.id,
//         product_id: i.product_id,
//         product_name: i.product_name,
//         invoice_qty: i.qty,
//         returned_qty: i.returned_qty || 0,
//         available_qty: i.qty - (i.returned_qty || 0),
//         return_qty: 0,
//         reason: ""
//       }))

//       setItems(formatted)

//     } catch {
//       toast.error("Failed to load items")
//     }
//   }

//   // ================= HANDLE =================
//   const updateQty = (index: number, value: number) => {
//     const updated = [...items]

//     if (value > updated[index].available_qty) {
//       toast.error("Cannot exceed PO quantity")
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

//   // ================= CREATE =================
//   const createReturn = async () => {

//     const filtered = items.filter(i => i.return_qty > 0)

//     if (!vendorId) return toast.error("Select vendor")
//     if (!invoiceId) return toast.error("Select Invoice")
//     if (filtered.length === 0) return toast.error("Enter return qty")

//     try {
//       const res = await api.post("/purchase-returns/", {
//         purchase_invoice_id: invoiceId,
//         reason: "Purchase Return",
//         items: filtered.map(i => ({
//           purchase_invoice_item_id: i.purchase_invoice_item_id,
//           product_id: i.product_id,
//           qty: i.return_qty
//         }))
//       })

//       toast.success("Purchase Return Created 🚀")
//       navigate(`/purchase-returns/${res.data.id}`)

//     } catch {
//       toast.error("Failed to create")
//     }
//   }

//   const totalQty = items.reduce((sum, i) => sum + i.return_qty, 0)

//   // ================= UI =================
//   return (
//     <div className="p-6 bg-gray-50 min-h-screen space-y-6">

//       {/* HEADER */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-2xl font-semibold">Create Purchase Return</h1>
//           <p className="text-sm text-gray-500">
//             Select vendor → Purchase Invoice → return items
//           </p>
//         </div>

//         <button
//           onClick={() => navigate("/purchase-returns")}
//           className="bg-gray-800 text-white px-5 py-2 rounded-lg"
//         >
//           ← Back
//         </button>
//       </div>

//       {/* CARD */}
//       <div className="bg-white rounded-xl shadow border p-6 space-y-6">

//         <h2 className="text-lg font-medium">Basic Information</h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           {/* VENDOR SEARCH */}
//           <div>
//             <label className="text-sm text-gray-600">Vendor</label>

//             <input
//               placeholder="Search vendor..."
//               className="w-full border rounded-lg px-3 py-2 mt-1"
//               value={vendorSearch}
//               onChange={(e) => setVendorSearch(e.target.value)}
//             />

//             <div className="border rounded-lg mt-2 max-h-40 overflow-y-auto">
//               {vendors
//                 .filter(v => v.name.toLowerCase().includes(vendorSearch.toLowerCase()))
//                 .map(v => (
//                   <div
//                     key={v.id}
//                     onClick={() => {
//                       setVendorId(v.id)
//                       setVendorSearch(v.name)
//                       setInvoiceId("")
//                       setItems([])
//                     }}
//                     className="p-2 hover:bg-indigo-50 cursor-pointer"
//                   >
//                     {v.name}
//                   </div>
//                 ))}
//             </div>
//           </div>

//           {/* INVOICE SEARCH */}
//           <div>
//             <label className="text-sm text-gray-600">Purchase Invoice</label>

//             <input
//               placeholder="Search Invoice..."
//               className="w-full border rounded-lg px-3 py-2 mt-1"
//               value={invoiceSearch}
//               onChange={(e) => setInvoiceSearch(e.target.value)}
//             />

//             <div className="border rounded-lg mt-2 max-h-40 overflow-y-auto">
//               {invoices
//                 .filter(o => o.vendor_id === vendorId)
//                 .filter(o => o.id.toString().includes(invoiceSearch))
//                 .map(o => (
//                   <div
//                     key={o.id}
//                     onClick={() => {
//                       setInvoiceId(o.id)
//                       setInvoiceSearch(`Invoice #${o.id}`)
//                       loadInvoiceItems(o.id)
//                     }}
//                     className="p-2 hover:bg-indigo-50 cursor-pointer"
//                   >
//                     Invoice #{o.id}
//                   </div>
//                 ))}
//             </div>
//           </div>

//         </div>

//         {/* SUMMARY */}
//         {invoiceId && (
//           <div className="bg-indigo-50 border rounded-lg p-3 text-sm">
//             Selected Invoice: <b>#{invoiceId}</b>
//           </div>
//         )}

//       </div>

//       {/* ITEMS TABLE */}
//       {items.length > 0 && (
//         <div className="bg-white rounded-xl shadow border overflow-hidden">

//           <table className="w-full">
//             <thead className="bg-indigo-600 text-white">
//               <tr>
//                 <th className="p-3 text-left">Product</th>
//                 <th className="p-3">Invoice Qty</th>
//                 <th className="p-3">Available Qty</th>
//                 <th className="p-3">Return</th>
//                 <th className="p-3">Reason</th>
//               </tr>
//             </thead>

//             <tbody>
//               {items.map((item, idx) => (
//                 <tr key={idx} className="border-t">

//                   <td className="p-3 font-medium">{item.product_name}</td>

//                   <td className="p-3 text-center text-blue-600">
//                     {item.invoice_qty}
//                   </td>

//                   <td className="p-3 text-center text-green-600">
//                     {item.available_qty}
//                   </td>

//                   <td className="p-3 text-center">
//                     <input
//                       type="number"
//                       value={item.return_qty}
//                       onChange={(e) =>
//                         updateQty(idx, Number(e.target.value))
//                       }
//                       className="border rounded w-20 text-center"
//                     />
//                   </td>

//                   <td className="p-3">
//                     <input
//                       value={item.reason}
//                       onChange={(e) =>
//                         updateReason(idx, e.target.value)
//                       }
//                       className="border rounded px-2 py-1 w-full"
//                       placeholder="Reason"
//                     />
//                   </td>

//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {/* FOOTER */}
//           <div className="p-4 flex justify-between items-center border-t bg-gray-50">
//             <span>Total Return Qty: <b>{totalQty}</b></span>

//             <button
//               onClick={createReturn}
//               className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
//             >
//               Create Purchase Return
//             </button>
//           </div>

//         </div>
//       )}

//     </div>
//   )
// }












// "use client"
// import { useEffect, useState } from "react"
// import { Trash2, RotateCcw, ChevronDown, PackageX } from "lucide-react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"

// /* ================= TYPES ================= */
// interface Vendor {
//   id: number
//   name: string
// }
// interface Invoice {
//   id: number
//   vendor_id: number
// }


// interface ReturnItem {
//   purchase_invoice_item_id: number
//   product_id: number
//   product_name: string
//   invoice_qty: number
//   returned_qty: number
//   available_qty: number
//   return_qty: number
//   reason: string
//   unit_price: number
//   gst: number
//   amount: number
// }

// /* ================= HELPERS ================= */
// function calcAmount(item: ReturnItem, qty: number): ReturnItem {
//   const base    = item.unit_price * qty
//   const gstAmt  = (base * item.gst) / 100
//   return { ...item, return_qty: qty, amount: base + gstAmt }
// }

// /* ================= PAGE ================= */
// export default function CreatePurchaseReturnPage() {
//   const navigate = useNavigate()

//   const [vendors, setVendors]       = useState<Vendor[]>([])
//   const [invoices, setInvoices]     = useState<Invoice[]>([])
//   const [items, setItems]           = useState<ReturnItem[]>([])

//   const [vendorId, setVendorId]     = useState<number | null>(null)
//   const [invoiceId, setInvoiceId]   = useState<number | null>(null)

//   const [submitting, setSubmitting] = useState(false)
//   const [loadingItems, setLoadingItems] = useState(false)

//   /* ── LOAD ── */
//   useEffect(() => {
//     Promise.all([
//       api.get("/vendors/"),
//       api.get("/purchase-invoice/")
//     ])
//     .then(([v, i]) => {
  
//       console.log("VENDORS =", v.data)
//       console.log("INVOICES =", i.data)
  
//       setVendors(
//         Array.isArray(v.data)
//           ? v.data
//           : (v.data?.data || [])
//       )
  
//       setInvoices(
//         Array.isArray(i.data)
//           ? i.data
//           : (i.data?.data || [])
//       )
  
//     })
//     .catch(() => {
//       toast.error("Failed to load data")
//     })
//   }, [])

//   /* ── LOAD INVOICE ITEMS ── */
//   const loadInvoiceItems = async (id: number) => {
//     setLoadingItems(true)
//     try {
//       const res = await api.get(`/purchase-invoice/${id}`)
//       const formatted: ReturnItem[] = res.data.items.map((i: any) => {
//         const available = i.qty - (i.returned_qty || 0)
//         return {
//           purchase_invoice_item_id: i.id,
//           product_id:   i.product_id,
//           product_name: i.product_name,
//           invoice_qty:  i.qty,
//           returned_qty: i.returned_qty || 0,
//           available_qty: available,
//           return_qty:   0,
//           reason:       "",
//           unit_price:   i.unit_price || 0,
//           gst:          i.gst || 0,
//           amount:       0,
//         }
//       })
//       setItems(formatted)
//     } catch {
//       toast.error("Failed to load invoice items")
//     } finally {
//       setLoadingItems(false)
//     }
//   }

//   /* ── HANDLERS ── */
//   const updateQty = (index: number, value: number) => {
//     const updated = [...items]
//     if (value > updated[index].available_qty) {
//       toast.error("Cannot exceed available qty")
//       return
//     }
//     if (value < 0) return
//     updated[index] = calcAmount(updated[index], value)
//     setItems(updated)
//   }

//   const updateReason = (index: number, value: string) => {
//     const updated = [...items]
//     updated[index].reason = value
//     setItems(updated)
//   }

//   const handleVendorChange = (newId: number | null) => {
//     if (items.length > 0) {
//       if (!confirm("Changing vendor will clear all items. Continue?")) return
//     }
//     setVendorId(newId)
//     setInvoiceId(null)
//     setItems([])
//   }

//   /* ── TOTALS ── */
//   const filtered      = items.filter(i => i.return_qty > 0)
//   const totalReturnQty = filtered.reduce((s, i) => s + i.return_qty, 0)
//   const subtotal      = filtered.reduce((s, i) => s + i.unit_price * i.return_qty, 0)
//   const totalGST      = filtered.reduce((s, i) => s + (i.unit_price * i.return_qty * i.gst) / 100, 0)
//   const cgst          = totalGST / 2
//   const sgst          = totalGST / 2
//   const grandTotal    = subtotal + totalGST
//   const lineCount     = filtered.length

//   /* ── SUBMIT ── */
//   const handleConfirm = async () => {
//     if (!vendorId)   return toast.error("Select a vendor")
//     if (!invoiceId)  return toast.error("Select a purchase invoice")
//     if (filtered.length === 0) return toast.error("Enter return qty for at least one item")

//     try {
//       setSubmitting(true)
//       const res = await api.post("/purchase-returns/", {
//         purchase_invoice_id: invoiceId,
//         reason: "Purchase Return",
//         items: filtered.map(i => ({
//           purchase_invoice_item_id: i.purchase_invoice_item_id,
//           product_id: i.product_id,
//           qty: i.return_qty,
//           reason: i.reason,
//         }))
//       })
//       toast.success("Purchase Return Created 🚀")
//       navigate(`/purchase-returns/${res.data.return_id}`)
//     } catch (err: any) {
//       toast.error(err?.response?.data?.detail || "Failed to create purchase return")
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   const selectedVendor  = vendors.find(v => v.id === vendorId)
//   const vendorInvoices = Array.isArray(invoices)
//   ? invoices.filter(o => o.vendor_id === vendorId)
//   : []

//   /* ================= UI ================= */
//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         :root {
//           --red:        #c0392b;
//           --red-light:  #e74c3c;
//           --red-xlight: #fdecea;
//           --red-bg:     #fff5f5;
//           --red-border: #f5c6c2;
//           --red-dark:   #96281b;
//           --indigo:     #4338ca;
//           --indigo-bg:  #eef2ff;
//           --indigo-border: #c7d2fe;
//         }

//         .cpr-root {
//           font-family: 'DM Sans', sans-serif;
//           background: #f5f5f8;
//           min-height: 100vh;
//           padding: 36px 32px 64px;
//           color: #1a1a2e;
//         }

//         /* ── NAV ── */
//         .cpr-back {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 12px;
//           font-weight: 600;
//           color: #888;
//           background: none;
//           border: none;
//           cursor: pointer;
//           padding: 0;
//           margin-bottom: 24px;
//           letter-spacing: 0.02em;
//           transition: color 0.15s;
//         }
//         .cpr-back:hover { color: var(--red); }

//         /* ── PAGE HEADER ── */
//         .cpr-page-header {
//           display: flex;
//           align-items: flex-start;
//           justify-content: space-between;
//           margin-bottom: 24px;
//           flex-wrap: wrap;
//           gap: 16px;
//         }
//         .cpr-eyebrow {
//           font-size: 10px;
//           font-weight: 700;
//           letter-spacing: 0.14em;
//           text-transform: uppercase;
//           color: var(--red);
//           margin-bottom: 5px;
//         }
//         .cpr-title {
//           font-size: 26px;
//           font-weight: 700;
//           letter-spacing: -0.6px;
//           line-height: 1;
//         }

//         /* ── CARDS ── */
//         .cpr-card {
//           background: #fff;
//           border: 1.5px solid #e0e0ef;
//           border-radius: 14px;
//           overflow: hidden;
//           margin-bottom: 16px;
//           box-shadow: 0 2px 8px rgba(192,57,43,0.06);
//         }
//         .cpr-card-header {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           padding: 13px 20px;
//           border-bottom: 1px solid #ededf7;
//           background: #f8f8fc;
//         }
//         .cpr-card-label {
//           font-size: 10px;
//           font-weight: 700;
//           letter-spacing: 0.12em;
//           text-transform: uppercase;
//           color: #aaa;
//         }

//         /* ── VENDOR / INVOICE SELECTORS ── */
//         .cpr-selectors-body {
//           padding: 22px 22px 18px;
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 28px;
//         }
//         @media (max-width: 700px) { .cpr-selectors-body { grid-template-columns: 1fr; } }
//         .cpr-field-label {
//           font-size: 11px;
//           font-weight: 700;
//           letter-spacing: 0.08em;
//           text-transform: uppercase;
//           color: #b0adc4;
//           margin-bottom: 7px;
//         }
//         .cpr-select-wrap { position: relative; }
//         .cpr-select {
//           width: 100%;
//           appearance: none;
//           border: 1.5px solid #d0d0e8;
//           border-radius: 9px;
//           padding: 11px 40px 11px 14px;
//           font-size: 14px;
//           font-family: 'DM Sans', sans-serif;
//           font-weight: 500;
//           background: #f8f8fc;
//           cursor: pointer;
//           outline: none;
//           transition: border-color 0.15s, background 0.15s;
//           color: #1a1a2e;
//         }
//         .cpr-select:focus { border-color: var(--red); background: #fff; }
//         .cpr-select:disabled { opacity: 0.45; cursor: not-allowed; }
//         .cpr-select-icon {
//           position: absolute; right: 13px; top: 50%;
//           transform: translateY(-50%);
//           pointer-events: none; color: #aaa;
//         }
//         .cpr-vendor-badge {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           margin-top: 10px;
//           background: var(--red-bg);
//           color: var(--red);
//           font-size: 12px;
//           font-weight: 600;
//           padding: 4px 12px;
//           border-radius: 20px;
//           border: 1px solid var(--red-border);
//         }
//         .cpr-vendor-badge-dot { width: 6px; height: 6px; background: var(--red); border-radius: 50%; }

//         /* ── SUMMARY STRIP ── */
//         .cpr-summary-strip {
//           margin: 0 22px 18px;
//           background: var(--indigo-bg);
//           border: 1px solid var(--indigo-border);
//           border-radius: 9px;
//           padding: 10px 16px;
//           font-size: 13px;
//           font-weight: 600;
//           color: var(--indigo);
//         }

//         /* ── TABLE ── */
//         .cpr-table-wrap { overflow-x: auto; }
//         .cpr-table { width: 100%; border-collapse: collapse; font-size: 13px; }
//         .cpr-table thead th {
//           background: #f8f8fc;
//           padding: 9px 14px;
//           font-size: 10px;
//           font-weight: 700;
//           letter-spacing: 0.1em;
//           text-transform: uppercase;
//           color: #b0adc4;
//           border-bottom: 1px solid #ededf7;
//           white-space: nowrap;
//           text-align: left;
//         }
//         .cpr-table thead th.r { text-align: right; }
//         .cpr-table thead th.c { text-align: center; }
//         .cpr-table tbody tr { border-bottom: 1px solid #f3f2f9; transition: background 0.1s; }
//         .cpr-table tbody tr:last-child { border-bottom: none; }
//         .cpr-table tbody tr:hover { background: #fdf9f9; }
//         .cpr-table tbody tr.has-qty { background: #fff8f7; }
//         .cpr-table tbody tr.has-qty:hover { background: #fff3f1; }
//         .cpr-table tbody td { padding: 10px 14px; vertical-align: middle; }

//         /* ── CONTROLS ── */
//         .cpr-qty-input {
//           border: 1.5px solid #d0d0e8;
//           border-radius: 7px;
//           padding: 6px 8px;
//           width: 72px;
//           text-align: center;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 13px;
//           font-weight: 600;
//           outline: none;
//           background: #fff;
//           transition: border-color 0.15s, background 0.15s;
//           color: #1a1a2e;
//         }
//         .cpr-qty-input:focus { border-color: var(--red); background: var(--red-bg); }
//         .cpr-qty-input:disabled { background: #f7f7f7; color: #ccc; cursor: not-allowed; }
//         .cpr-reason-input {
//           border: 1.5px solid #d0d0e8;
//           border-radius: 7px;
//           padding: 6px 10px;
//           width: 100%;
//           min-width: 160px;
//           font-size: 13px;
//           font-family: 'DM Sans', sans-serif;
//           font-weight: 400;
//           outline: none;
//           background: #fff;
//           transition: border-color 0.15s;
//           color: #1a1a2e;
//         }
//         .cpr-reason-input:focus { border-color: var(--red); }
//         .cpr-reason-input:disabled { background: #f7f7f7; color: #ccc; cursor: not-allowed; }

//         /* ── BADGES ── */
//         .qty-badge {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 12px;
//           font-weight: 600;
//           padding: 3px 9px;
//           border-radius: 6px;
//           min-width: 36px;
//         }
//         .qty-badge.invoice  { background: #eef2ff; color: #4338ca; border: 1px solid #c7d2fe; }
//         .qty-badge.avail    { background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0; }
//         .qty-badge.avail-zero { background: #f7f7f7; color: #ccc; border: 1px solid #e0e0e0; }
//         .gst-tag {
//           display: inline-block;
//           background: #f3f3f9;
//           border: 1px solid #e0e0ef;
//           border-radius: 5px;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 11px;
//           color: #888;
//           padding: 2px 6px;
//           font-weight: 600;
//         }
//         .price-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 12px;
//           color: #666;
//           text-align: right;
//         }
//         .amount-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 13px;
//           font-weight: 700;
//           color: var(--red);
//           text-align: right;
//         }
//         .amount-zero { color: #ddd; font-weight: 400; }
//         .dash { color: #d8d5df; }

//         /* ── EMPTY STATE ── */
//         .empty-state { text-align: center; padding: 52px 20px; }
//         .empty-state-text { font-size: 14px; font-weight: 500; color: #c0bdc8; margin-top: 14px; }
//         .empty-state-sub  { font-size: 12px; margin-top: 5px; color: #d8d5df; }

//         /* ── LOADING ── */
//         .loading-state { text-align: center; padding: 36px 20px; }
//         .loading-spinner {
//           display: inline-block;
//           width: 24px; height: 24px;
//           border: 2px solid #e0e0ef;
//           border-top-color: var(--red);
//           border-radius: 50%;
//           animation: spin 0.7s linear infinite;
//         }
//         @keyframes spin { to { transform: rotate(360deg); } }
//         .loading-text { font-size: 13px; color: #c0bdc8; margin-top: 10px; }

//         /* ── FOOTER ── */
//         .cpr-footer-grid {
//           display: grid;
//           grid-template-columns: 1fr auto;
//           gap: 24px;
//           padding: 24px;
//           align-items: start;
//         }
//         @media (max-width: 720px) { .cpr-footer-grid { grid-template-columns: 1fr; } }
//         .cpr-stat-row { display: flex; gap: 28px; flex-wrap: wrap; margin-bottom: 14px; }
//         .cpr-stat { display: flex; flex-direction: column; gap: 3px; }
//         .cpr-stat-label {
//           font-size: 9.5px; font-weight: 700;
//           letter-spacing: 0.1em; text-transform: uppercase; color: #b0adc4;
//         }
//         .cpr-stat-value {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 20px; font-weight: 700;
//           color: #1a1a2e; letter-spacing: -0.4px; line-height: 1;
//         }
//         .cpr-stat-value.red { color: var(--red); }
//         .cpr-stat-unit { font-size: 11px; font-family: 'DM Sans', sans-serif; color: #bbb; }
//         .cpr-footer-note { font-size: 11px; color: #c8c5cf; font-style: italic; }

//         /* ── TOTALS BOX ── */
//         .cpr-totals {
//           min-width: 300px;
//           background: #f8f8fc;
//           border: 1.5px solid #e0e0ef;
//           border-radius: 12px;
//           overflow: hidden;
//         }
//         .cpr-totals-header {
//           padding: 11px 20px;
//           border-bottom: 1px solid #ededf7;
//           background: #f3f3f9;
//         }
//         .cpr-totals-inner { padding: 18px 22px; }
//         .totals-row {
//           display: flex; align-items: center;
//           justify-content: space-between;
//           padding: 5px 0; font-size: 13px;
//         }
//         .totals-label { color: #777; font-weight: 500; }
//         .totals-value {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 13px; font-weight: 600; color: #1a1a2e;
//         }
//         .totals-value.muted { color: #c0bdc8; }
//         .totals-divider { border: none; border-top: 1.5px solid #e0e0ef; margin: 10px 0; }
//         .totals-grand {
//           display: flex; align-items: center;
//           justify-content: space-between; padding-top: 8px;
//         }
//         .totals-grand-label { font-size: 15px; font-weight: 700; color: #1a1a2e; }
//         .totals-grand-value {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 22px; font-weight: 700;
//           color: var(--red); letter-spacing: -0.5px;
//         }

//         /* ── CONFIRM ROW ── */
//         .cpr-confirm-row {
//           display: flex;
//           justify-content: flex-end;
//           padding: 0 24px 24px;
//         }

//         /* ── BUTTONS ── */
//         .btn {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           border: none;
//           border-radius: 9px;
//           padding: 9px 18px;
//           font-size: 13px;
//           font-weight: 700;
//           font-family: 'DM Sans', sans-serif;
//           cursor: pointer;
//           transition: opacity 0.15s, transform 0.1s;
//           letter-spacing: 0.01em;
//         }
//         .btn:hover  { opacity: 0.88; }
//         .btn:active { transform: scale(0.97); }
//         .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
//         .btn-confirm {
//           background: var(--red); color: #fff;
//           box-shadow: 0 2px 10px rgba(192,57,43,0.25);
//           padding: 12px 28px; font-size: 14px;
//         }
//         .btn-confirm:not(:disabled):hover { background: var(--red-dark); opacity: 1; }
//       `}</style>

//       <div className="cpr-root">

//         {/* ── BACK ── */}
//         <button className="cpr-back" onClick={() => navigate("/purchase-returns")}>
//           <span>←</span>
//           Back to Purchase Returns
//         </button>

//         {/* ── PAGE HEADER ── */}
//         <div className="cpr-page-header">
//           <div>
//             <div className="cpr-eyebrow">Procurement · New Return</div>
//             <div className="cpr-title">Create Purchase Return</div>
//           </div>
//         </div>

//         {/* ── SELECTORS CARD ── */}
//         <div className="cpr-card">
//           <div className="cpr-card-header">
//             <span className="cpr-card-label">Vendor & Invoice Selection</span>
//           </div>
//           <div className="cpr-selectors-body">

//             {/* VENDOR */}
//             <div>
//               <div className="cpr-field-label">Vendor</div>
//               <div className="cpr-select-wrap">
//                 <select
//                   className="cpr-select"
//                   value={vendorId ?? ""}
//                   onChange={e => handleVendorChange(e.target.value ? Number(e.target.value) : null)}
//                 >
//                   <option value="">Select a vendor…</option>
//                   {vendors.map(v => (
//                     <option key={v.id} value={v.id}>{v.name}</option>
//                   ))}
//                 </select>
//                 <span className="cpr-select-icon"><ChevronDown size={14} /></span>
//               </div>
//               {selectedVendor && (
//                 <div className="cpr-vendor-badge">
//                   <span className="cpr-vendor-badge-dot" />
//                   {selectedVendor.name}
//                 </div>
//               )}
//             </div>

//             {/* INVOICE */}
//             <div>
//               <div className="cpr-field-label">Purchase Invoice</div>
//               <div className="cpr-select-wrap">
//                 <select
//                   className="cpr-select"
//                   value={invoiceId ?? ""}
//                   disabled={!vendorId}
//                   onChange={e => {
//                     const id = Number(e.target.value)
//                     setInvoiceId(id)
//                     loadInvoiceItems(id)
//                   }}
//                 >
//                   <option value="">{vendorId ? "Select an invoice…" : "Select a vendor first…"}</option>
//                   {vendorInvoices.map(o => (
//                     <option key={o.id} value={o.id}>Invoice #{o.id}</option>
//                   ))}
//                 </select>
//                 <span className="cpr-select-icon"><ChevronDown size={14} /></span>
//               </div>
//             </div>

//           </div>

//           {/* SUMMARY STRIP */}
//           {invoiceId && (
//             <div className="cpr-summary-strip">
//               Selected Invoice: <b>#{invoiceId}</b>
//             </div>
//           )}
//         </div>

//         {/* ── ITEMS CARD ── */}
//         <div className="cpr-card">
//           <div className="cpr-card-header">
//             <span className="cpr-card-label">
//               Return Items · {lineCount} item{lineCount !== 1 ? "s" : ""}
//             </span>
//           </div>

//           <div className="cpr-table-wrap">
//             <table className="cpr-table">
//               <thead>
//                 <tr>
//                   <th style={{ minWidth: 200 }}>Product</th>
//                   <th className="c">Invoice Qty</th>
//                   <th className="c">Available to Return</th>
//                   <th className="r">Unit Price</th>
//                   <th className="c">GST%</th>
//                   <th className="c">Return Qty</th>
//                   <th className="r">Amount (Est.)</th>
//                   <th style={{ minWidth: 200 }}>Reason</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {loadingItems ? (
//                   <tr>
//                     <td colSpan={8}>
//                       <div className="loading-state">
//                         <div className="loading-spinner" />
//                         <div className="loading-text">Loading invoice items…</div>
//                       </div>
//                     </td>
//                   </tr>
//                 ) : items.length === 0 ? (
//                   <tr>
//                     <td colSpan={8}>
//                       <div className="empty-state">
//                         <PackageX size={40} strokeWidth={1} color="#f5c6c2" />
//                         <div className="empty-state-text">
//                           {invoiceId ? "No items in this invoice" : "Select a vendor and invoice to load items"}
//                         </div>
//                         <div className="empty-state-sub">
//                           {!vendorId
//                             ? "Start by selecting a vendor"
//                             : !invoiceId
//                               ? "Then select a purchase invoice"
//                               : "This invoice has no returnable items"}
//                         </div>
//                       </div>
//                     </td>
//                   </tr>
//                 ) : (
//                   items.map((item, idx) => {
//                     const hasQty = item.return_qty > 0
//                     const isExhausted = item.available_qty === 0
//                     return (
//                       <tr key={idx} className={hasQty ? "has-qty" : ""}>

//                         {/* Product Name */}
//                         <td style={{ fontWeight: 600, color: isExhausted ? "#bbb" : "#1a1a2e" }}>
//                           {item.product_name}
//                           {isExhausted && (
//                             <div style={{ fontSize: 10, color: "#e74c3c", fontWeight: 700, marginTop: 2 }}>
//                               FULLY RETURNED
//                             </div>
//                           )}
//                         </td>

//                         {/* Invoice Qty */}
//                         <td style={{ textAlign: "center" }}>
//                           <span className="qty-badge invoice">{item.invoice_qty}</span>
//                         </td>

//                         {/* Available to Return */}
//                         <td style={{ textAlign: "center" }}>
//                           <span className={`qty-badge ${item.available_qty > 0 ? "avail" : "avail-zero"}`}>
//                             {item.available_qty}
//                           </span>
//                         </td>

//                         {/* Unit Price */}
//                         <td className="price-cell">
//                           {item.unit_price > 0
//                             ? `₹${item.unit_price.toFixed(2)}`
//                             : <span className="dash">—</span>}
//                         </td>

//                         {/* GST */}
//                         <td style={{ textAlign: "center" }}>
//                           {item.gst > 0
//                             ? <span className="gst-tag">{item.gst}%</span>
//                             : <span className="dash">—</span>}
//                         </td>

//                         {/* Return Qty */}
//                         <td style={{ textAlign: "center" }}>
//                           <input
//                             type="number"
//                             min="0"
//                             max={item.available_qty}
//                             value={item.return_qty || ""}
//                             placeholder="0"
//                             className="cpr-qty-input"
//                             disabled={isExhausted}
//                             onChange={e => updateQty(idx, Number(e.target.value))}
//                           />
//                         </td>

//                         {/* Amount */}
//                         <td className={`amount-cell${!hasQty ? " amount-zero" : ""}`}>
//                           {hasQty
//                             ? `₹${item.amount.toFixed(2)}`
//                             : <span className="dash">—</span>}
//                         </td>

//                         {/* Reason */}
//                         <td>
//                           <input
//                             className="cpr-reason-input"
//                             placeholder={isExhausted ? "—" : "Reason for return…"}
//                             value={item.reason}
//                             disabled={isExhausted}
//                             onChange={e => updateReason(idx, e.target.value)}
//                           />
//                         </td>
//                       </tr>
//                     )
//                   })
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* ── FOOTER CARD ── */}
//         {items.length > 0 && (
//           <div className="cpr-card">
//             <div className="cpr-footer-grid">
//               {/* Left: quick stats */}
//               <div>
//                 <div className="cpr-stat-row">
//                   <div className="cpr-stat">
//                     <span className="cpr-stat-label">Est. Return Total</span>
//                     <span className="cpr-stat-value red">₹{grandTotal.toFixed(2)}</span>
//                   </div>
//                   <div className="cpr-stat">
//                     <span className="cpr-stat-label">Total Return Qty</span>
//                     <span className="cpr-stat-value">
//                       {totalReturnQty}<span className="cpr-stat-unit"> pcs</span>
//                     </span>
//                   </div>
//                   <div className="cpr-stat">
//                     <span className="cpr-stat-label">Line Items</span>
//                     <span className="cpr-stat-value">{lineCount}</span>
//                   </div>
//                 </div>
//                 <div className="cpr-footer-note">
//                   * Estimated total — final amount recalculated by backend.
//                 </div>
//               </div>

//               {/* Right: totals breakdown */}
//               <div className="cpr-totals">
//                 <div className="cpr-totals-header">
//                   <span className="cpr-card-label">Return Summary</span>
//                 </div>
//                 <div className="cpr-totals-inner">
//                   <div className="totals-row">
//                     <span className="totals-label">Subtotal</span>
//                     <span className="totals-value">₹{subtotal.toFixed(2)}</span>
//                   </div>
//                   <div className="totals-row">
//                     <span className="totals-label">CGST</span>
//                     <span className="totals-value">₹{cgst.toFixed(2)}</span>
//                   </div>
//                   <div className="totals-row">
//                     <span className="totals-label">SGST</span>
//                     <span className="totals-value">₹{sgst.toFixed(2)}</span>
//                   </div>
//                   <div className="totals-row">
//                     <span className="totals-label">IGST</span>
//                     <span className="totals-value muted">₹0.00</span>
//                   </div>
//                   <div className="totals-row">
//                     <span className="totals-label">Cess</span>
//                     <span className="totals-value muted">₹0.00</span>
//                   </div>
//                   <hr className="totals-divider" />
//                   <div className="totals-grand">
//                     <span className="totals-grand-label">Net Return Amount</span>
//                     <span className="totals-grand-value">₹{grandTotal.toFixed(2)}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Confirm button */}
//             <div className="cpr-confirm-row">
//               <button
//                 className="btn btn-confirm"
//                 onClick={handleConfirm}
//                 disabled={submitting || lineCount === 0}
//               >
//                 <RotateCcw size={16} />
//                 {submitting ? "Processing…" : "Confirm Purchase Return"}
//               </button>
//             </div>
//           </div>
//         )}

//       </div>
//     </>
//   )
// }




// after update 


"use client"
import { useEffect, useState } from "react"
import { Trash2, RotateCcw, ChevronDown, PackageX } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"
import toast from "react-hot-toast"

/* ================= TYPES ================= */
interface Vendor {
  id: number
  name: string
}
// interface Invoice {
//   id: number
//   vendor_id: number
// }

interface Invoice {
  id: number
  vendor_id: number
  invoice_no?: string
  supplier_invoice_no?: string
  invoice_date?: string
}

interface ReturnItem {
  purchase_invoice_item_id: number
  product_id: number
  product_name: string
  invoice_qty: number
  returned_qty: number
  available_qty: number
  return_qty: number
  reason: string
  unit_price: number
  gst: number
  amount: number
}

/* ================= HELPERS ================= */
function calcAmount(item: ReturnItem, qty: number): ReturnItem {
  const base    = item.unit_price * qty
  const gstAmt  = (base * item.gst) / 100
  return { ...item, return_qty: qty, amount: base + gstAmt }
}

/* ================= PAGE ================= */
export default function CreatePurchaseReturnPage() {
  const navigate = useNavigate()

  const [vendors, setVendors]       = useState<Vendor[]>([])
  const [invoices, setInvoices]     = useState<Invoice[]>([])
  const [items, setItems]           = useState<ReturnItem[]>([])

  const [vendorId, setVendorId]     = useState<number | null>(null)
  const [invoiceId, setInvoiceId]   = useState<number | null>(null)

  const [submitting, setSubmitting] = useState(false)
  const [loadingItems, setLoadingItems] = useState(false)

  /* ── LOAD ── */
  useEffect(() => {
    Promise.all([
      api.get("/vendors/"),
      api.get("/purchase-invoice/")
    ])
    .then(([v, i]) => {

      setVendors(
        Array.isArray(v.data)
          ? v.data
          : (v.data?.data || [])
      )

      setInvoices(
        Array.isArray(i.data)
          ? i.data
          : (i.data?.data || [])
      )

    })
    .catch(() => {
      toast.error("Failed to load data")
    })
  }, [])

  /* ── LOAD INVOICE ITEMS ── */
  const loadInvoiceItems = async (id: number) => {
    setLoadingItems(true)
    try {
      const res = await api.get(`/purchase-invoice/${id}`)
      const formatted: ReturnItem[] = res.data.items.map((i: any) => {
        // Backend maintains pending_return_qty authoritatively; fall back
        // to qty - returned_qty only if it isn't present.
        const available = i.pending_return_qty ?? (i.qty - (i.returned_qty || 0))

        return {
          purchase_invoice_item_id: i.id,
          product_id:   i.product_id,
          product_name: i.product_name || `Product #${i.product_id}`,
          invoice_qty:  i.qty,
          returned_qty: i.returned_qty || 0,
          available_qty: Math.max(0, available),
          return_qty:   0,
          reason:       "",
          unit_price:   i.unit_price || 0,
          gst:          i.gst_percent ?? i.gst ?? 0,
          amount:       0,
        }
      })
      setItems(formatted)
    } catch {
      toast.error("Failed to load invoice items")
    } finally {
      setLoadingItems(false)
    }
  }

  /* ── HANDLERS ── */
  const updateQty = (index: number, value: number) => {
    const updated = [...items]

    if (!Number.isFinite(value)) return
    if (value < 0) return

    if (value > updated[index].available_qty) {
      toast.error(`Cannot return more than ${updated[index].available_qty} units`)
      return
    }

    updated[index] = calcAmount(updated[index], value)
    setItems(updated)
  }

  const updateReason = (index: number, value: string) => {
    const updated = [...items]
    updated[index].reason = value
    setItems(updated)
  }

  const handleVendorChange = (newId: number | null) => {
    if (items.length > 0) {
      if (!confirm("Changing vendor will clear all items. Continue?")) return
    }
    setVendorId(newId)
    setInvoiceId(null)
    setItems([])
  }

  /* ── TOTALS ── */
  const filtered      = items.filter(i => i.return_qty > 0)
  const totalReturnQty = filtered.reduce((s, i) => s + i.return_qty, 0)
  const subtotal      = filtered.reduce((s, i) => s + i.unit_price * i.return_qty, 0)
  const totalGST      = filtered.reduce((s, i) => s + (i.unit_price * i.return_qty * i.gst) / 100, 0)
  const cgst          = totalGST / 2
  const sgst          = totalGST / 2
  const grandTotal    = subtotal + totalGST
  const lineCount     = filtered.length

  /* ── SUBMIT ── */
  const handleConfirm = async () => {
    if (!vendorId)   return toast.error("Select a vendor")
    if (!invoiceId)  return toast.error("Select a purchase invoice")
    if (filtered.length === 0) return toast.error("Enter return qty for at least one item")

    try {
      setSubmitting(true)
      const res = await api.post("/purchase-returns/", {
        purchase_invoice_id: invoiceId,
        return_date: new Date().toISOString(),
        reason: "Purchase Return",
        items: filtered.map(i => ({
          purchase_invoice_item_id: i.purchase_invoice_item_id,
          product_id: i.product_id,
          qty: i.return_qty,
          reason: i.reason || "Purchase Return",
        }))
      })
      toast.success("Purchase Return Created 🚀")
      navigate(`/purchase-returns/${res.data.id}`)
    } catch (err: any) {
      toast.error(err?.response?.data?.detail || "Failed to create purchase return")
    } finally {
      setSubmitting(false)
    }
  }

  const selectedVendor  = vendors.find(v => v.id === vendorId)
  const vendorInvoices = Array.isArray(invoices)
  ? invoices.filter(o => o.vendor_id === vendorId)
  : []

  /* ================= UI ================= */
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --red:        #c0392b;
          --red-light:  #e74c3c;
          --red-xlight: #fdecea;
          --red-bg:     #fff5f5;
          --red-border: #f5c6c2;
          --red-dark:   #96281b;
          --indigo:     #4338ca;
          --indigo-bg:  #eef2ff;
          --indigo-border: #c7d2fe;
        }

        .cpr-root {
          font-family: 'DM Sans', sans-serif;
          background: #f5f5f8;
          min-height: 100vh;
          padding: 36px 32px 64px;
          color: #1a1a2e;
        }

        /* ── NAV ── */
        .cpr-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
          color: #888;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          margin-bottom: 24px;
          letter-spacing: 0.02em;
          transition: color 0.15s;
        }
        .cpr-back:hover { color: var(--red); }

        /* ── PAGE HEADER ── */
        .cpr-page-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }
        .cpr-eyebrow {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--red);
          margin-bottom: 5px;
        }
        .cpr-title {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -0.6px;
          line-height: 1;
        }

        /* ── CARDS ── */
        .cpr-card {
          background: #fff;
          border: 1.5px solid #e0e0ef;
          border-radius: 14px;
          overflow: hidden;
          margin-bottom: 16px;
          box-shadow: 0 2px 8px rgba(192,57,43,0.06);
        }
        .cpr-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 20px;
          border-bottom: 1px solid #ededf7;
          background: #f8f8fc;
        }
        .cpr-card-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #aaa;
        }

        /* ── VENDOR / INVOICE SELECTORS ── */
        .cpr-selectors-body {
          padding: 22px 22px 18px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
        }
        @media (max-width: 700px) { .cpr-selectors-body { grid-template-columns: 1fr; } }
        .cpr-field-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #b0adc4;
          margin-bottom: 7px;
        }
        .cpr-select-wrap { position: relative; }
        .cpr-select {
          width: 100%;
          appearance: none;
          border: 1.5px solid #d0d0e8;
          border-radius: 9px;
          padding: 11px 40px 11px 14px;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          background: #f8f8fc;
          cursor: pointer;
          outline: none;
          transition: border-color 0.15s, background 0.15s;
          color: #1a1a2e;
        }
        .cpr-select:focus { border-color: var(--red); background: #fff; }
        .cpr-select:disabled { opacity: 0.45; cursor: not-allowed; }
        .cpr-select-icon {
          position: absolute; right: 13px; top: 50%;
          transform: translateY(-50%);
          pointer-events: none; color: #aaa;
        }
        .cpr-vendor-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 10px;
          background: var(--red-bg);
          color: var(--red);
          font-size: 12px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 20px;
          border: 1px solid var(--red-border);
        }
        .cpr-vendor-badge-dot { width: 6px; height: 6px; background: var(--red); border-radius: 50%; }

        /* ── SUMMARY STRIP ── */
        .cpr-summary-strip {
          margin: 0 22px 18px;
          background: var(--indigo-bg);
          border: 1px solid var(--indigo-border);
          border-radius: 9px;
          padding: 10px 16px;
          font-size: 13px;
          font-weight: 600;
          color: var(--indigo);
        }

        /* ── TABLE ── */
        .cpr-table-wrap { overflow-x: auto; }
        .cpr-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .cpr-table thead th {
          background: #f8f8fc;
          padding: 9px 14px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #b0adc4;
          border-bottom: 1px solid #ededf7;
          white-space: nowrap;
          text-align: left;
        }
        .cpr-table thead th.r { text-align: right; }
        .cpr-table thead th.c { text-align: center; }
        .cpr-table tbody tr { border-bottom: 1px solid #f3f2f9; transition: background 0.1s; }
        .cpr-table tbody tr:last-child { border-bottom: none; }
        .cpr-table tbody tr:hover { background: #fdf9f9; }
        .cpr-table tbody tr.has-qty { background: #fff8f7; }
        .cpr-table tbody tr.has-qty:hover { background: #fff3f1; }
        .cpr-table tbody td { padding: 10px 14px; vertical-align: middle; }

        /* ── CONTROLS ── */
        .cpr-qty-input {
          border: 1.5px solid #d0d0e8;
          border-radius: 7px;
          padding: 6px 8px;
          width: 72px;
          text-align: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          font-weight: 600;
          outline: none;
          background: #fff;
          transition: border-color 0.15s, background 0.15s;
          color: #1a1a2e;
        }
        .cpr-qty-input:focus { border-color: var(--red); background: var(--red-bg); }
        .cpr-qty-input:disabled { background: #f7f7f7; color: #ccc; cursor: not-allowed; }
        .cpr-reason-input {
          border: 1.5px solid #d0d0e8;
          border-radius: 7px;
          padding: 6px 10px;
          width: 100%;
          min-width: 160px;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 400;
          outline: none;
          background: #fff;
          transition: border-color 0.15s;
          color: #1a1a2e;
        }
        .cpr-reason-input:focus { border-color: var(--red); }
        .cpr-reason-input:disabled { background: #f7f7f7; color: #ccc; cursor: not-allowed; }

        /* ── BADGES ── */
        .qty-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          font-weight: 600;
          padding: 3px 9px;
          border-radius: 6px;
          min-width: 36px;
        }
        .qty-badge.invoice  { background: #eef2ff; color: #4338ca; border: 1px solid #c7d2fe; }
        .qty-badge.avail    { background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0; }
        .qty-badge.avail-zero { background: #f7f7f7; color: #ccc; border: 1px solid #e0e0e0; }
        .gst-tag {
          display: inline-block;
          background: #f3f3f9;
          border: 1px solid #e0e0ef;
          border-radius: 5px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: #888;
          padding: 2px 6px;
          font-weight: 600;
        }
        .price-cell {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: #666;
          text-align: right;
        }
        .amount-cell {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          font-weight: 700;
          color: var(--red);
          text-align: right;
        }
        .amount-zero { color: #ddd; font-weight: 400; }
        .dash { color: #d8d5df; }

        /* ── EMPTY STATE ── */
        .empty-state { text-align: center; padding: 52px 20px; }
        .empty-state-text { font-size: 14px; font-weight: 500; color: #c0bdc8; margin-top: 14px; }
        .empty-state-sub  { font-size: 12px; margin-top: 5px; color: #d8d5df; }

        /* ── LOADING ── */
        .loading-state { text-align: center; padding: 36px 20px; }
        .loading-spinner {
          display: inline-block;
          width: 24px; height: 24px;
          border: 2px solid #e0e0ef;
          border-top-color: var(--red);
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .loading-text { font-size: 13px; color: #c0bdc8; margin-top: 10px; }

        /* ── FOOTER ── */
        .cpr-footer-grid {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 24px;
          padding: 24px;
          align-items: start;
        }
        @media (max-width: 720px) { .cpr-footer-grid { grid-template-columns: 1fr; } }
        .cpr-stat-row { display: flex; gap: 28px; flex-wrap: wrap; margin-bottom: 14px; }
        .cpr-stat { display: flex; flex-direction: column; gap: 3px; }
        .cpr-stat-label {
          font-size: 9.5px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase; color: #b0adc4;
        }
        .cpr-stat-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 20px; font-weight: 700;
          color: #1a1a2e; letter-spacing: -0.4px; line-height: 1;
        }
        .cpr-stat-value.red { color: var(--red); }
        .cpr-stat-unit { font-size: 11px; font-family: 'DM Sans', sans-serif; color: #bbb; }
        .cpr-footer-note { font-size: 11px; color: #c8c5cf; font-style: italic; }

        /* ── TOTALS BOX ── */
        .cpr-totals {
          min-width: 300px;
          background: #f8f8fc;
          border: 1.5px solid #e0e0ef;
          border-radius: 12px;
          overflow: hidden;
        }
        .cpr-totals-header {
          padding: 11px 20px;
          border-bottom: 1px solid #ededf7;
          background: #f3f3f9;
        }
        .cpr-totals-inner { padding: 18px 22px; }
        .totals-row {
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 5px 0; font-size: 13px;
        }
        .totals-label { color: #777; font-weight: 500; }
        .totals-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px; font-weight: 600; color: #1a1a2e;
        }
        .totals-value.muted { color: #c0bdc8; }
        .totals-divider { border: none; border-top: 1.5px solid #e0e0ef; margin: 10px 0; }
        .totals-grand {
          display: flex; align-items: center;
          justify-content: space-between; padding-top: 8px;
        }
        .totals-grand-label { font-size: 15px; font-weight: 700; color: #1a1a2e; }
        .totals-grand-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 22px; font-weight: 700;
          color: var(--red); letter-spacing: -0.5px;
        }

        /* ── CONFIRM ROW ── */
        .cpr-confirm-row {
          display: flex;
          justify-content: flex-end;
          padding: 0 24px 24px;
        }

        /* ── BUTTONS ── */
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: none;
          border-radius: 9px;
          padding: 9px 18px;
          font-size: 13px;
          font-weight: 700;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: opacity 0.15s, transform 0.1s;
          letter-spacing: 0.01em;
        }
        .btn:hover  { opacity: 0.88; }
        .btn:active { transform: scale(0.97); }
        .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
        .btn-confirm {
          background: var(--red); color: #fff;
          box-shadow: 0 2px 10px rgba(192,57,43,0.25);
          padding: 12px 28px; font-size: 14px;
        }
        .btn-confirm:not(:disabled):hover { background: var(--red-dark); opacity: 1; }
      `}</style>

      <div className="cpr-root">

        {/* ── BACK ── */}
        <button className="cpr-back" onClick={() => navigate("/purchase-returns")}>
          <span>←</span>
          Back to Purchase Returns
        </button>

        {/* ── PAGE HEADER ── */}
        <div className="cpr-page-header">
          <div>
            <div className="cpr-eyebrow">Procurement · New Return</div>
            <div className="cpr-title">Create Purchase Return</div>
          </div>
        </div>

        {/* ── SELECTORS CARD ── */}
        <div className="cpr-card">
          <div className="cpr-card-header">
            <span className="cpr-card-label">Vendor & Invoice Selection</span>
          </div>
          <div className="cpr-selectors-body">

            {/* VENDOR */}
            <div>
              <div className="cpr-field-label">Vendor</div>
              <div className="cpr-select-wrap">
                <select
                  className="cpr-select"
                  value={vendorId ?? ""}
                  onChange={e => handleVendorChange(e.target.value ? Number(e.target.value) : null)}
                >
                  <option value="">Select a vendor…</option>
                  {vendors.map(v => (
                    <option key={v.id} value={v.id}>{v.name}</option>
                  ))}
                </select>
                <span className="cpr-select-icon"><ChevronDown size={14} /></span>
              </div>
              {selectedVendor && (
                <div className="cpr-vendor-badge">
                  <span className="cpr-vendor-badge-dot" />
                  {selectedVendor.name}
                </div>
              )}
            </div>

            {/* INVOICE */}
            <div>
              <div className="cpr-field-label">Purchase Invoice</div>
              <div className="cpr-select-wrap">
                <select
                  className="cpr-select"
                  value={invoiceId ?? ""}
                  disabled={!vendorId}
                  onChange={e => {
                    const id = Number(e.target.value)
                    setInvoiceId(id)
                    loadInvoiceItems(id)
                  }}
                >
                  <option value="">{vendorId ? "Select an invoice…" : "Select a vendor first…"}</option>
                  {vendorInvoices.map(o => (
                    // <option key={o.id} value={o.id}>Invoice #{o.id}</option>
                    <option key={o.id} value={o.id}>
                      {o.invoice_no || `Invoice #${o.id}`}
                      {o.supplier_invoice_no
                        ? ` — Supplier: ${o.supplier_invoice_no}`
                        : ""}
                    </option>
                  ))}
                </select>
                <span className="cpr-select-icon"><ChevronDown size={14} /></span>
              </div>
            </div>

          </div>

          {/* SUMMARY STRIP */}
          {invoiceId && (
            <div className="cpr-summary-strip">
              Selected Invoice: <b>#{invoiceId}</b>
            </div>
          )}
        </div>

        {/* ── ITEMS CARD ── */}
        <div className="cpr-card">
          <div className="cpr-card-header">
            <span className="cpr-card-label">
              Return Items · {lineCount} item{lineCount !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="cpr-table-wrap">
            <table className="cpr-table">
              <thead>
                <tr>
                  <th style={{ minWidth: 200 }}>Product</th>
                  <th className="c">Invoice Qty</th>
                  <th className="c">Available to Return</th>
                  <th className="r">Unit Price</th>
                  <th className="c">GST%</th>
                  <th className="c">Return Qty</th>
                  <th className="r">Amount (Est.)</th>
                  <th style={{ minWidth: 200 }}>Reason</th>
                </tr>
              </thead>
              <tbody>
                {loadingItems ? (
                  <tr>
                    <td colSpan={8}>
                      <div className="loading-state">
                        <div className="loading-spinner" />
                        <div className="loading-text">Loading invoice items…</div>
                      </div>
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={8}>
                      <div className="empty-state">
                        <PackageX size={40} strokeWidth={1} color="#f5c6c2" />
                        <div className="empty-state-text">
                          {invoiceId ? "No items in this invoice" : "Select a vendor and invoice to load items"}
                        </div>
                        <div className="empty-state-sub">
                          {!vendorId
                            ? "Start by selecting a vendor"
                            : !invoiceId
                              ? "Then select a purchase invoice"
                              : "This invoice has no returnable items"}
                        </div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  items.map((item, idx) => {
                    const hasQty = item.return_qty > 0
                    const isExhausted = item.available_qty === 0
                    return (
                      <tr key={idx} className={hasQty ? "has-qty" : ""}>

                        {/* Product Name */}
                        <td style={{ fontWeight: 600, color: isExhausted ? "#bbb" : "#1a1a2e" }}>
                          {item.product_name}
                          {isExhausted && (
                            <div style={{ fontSize: 10, color: "#e74c3c", fontWeight: 700, marginTop: 2 }}>
                              FULLY RETURNED
                            </div>
                          )}
                        </td>

                        {/* Invoice Qty */}
                        <td style={{ textAlign: "center" }}>
                          <span className="qty-badge invoice">{item.invoice_qty}</span>
                        </td>

                        {/* Available to Return */}
                        <td style={{ textAlign: "center" }}>
                          <span className={`qty-badge ${item.available_qty > 0 ? "avail" : "avail-zero"}`}>
                            {item.available_qty}
                          </span>
                        </td>

                        {/* Unit Price */}
                        <td className="price-cell">
                          {item.unit_price > 0
                            ? `₹${item.unit_price.toFixed(2)}`
                            : <span className="dash">—</span>}
                        </td>

                        {/* GST */}
                        <td style={{ textAlign: "center" }}>
                          {item.gst > 0
                            ? <span className="gst-tag">{item.gst}%</span>
                            : <span className="dash">—</span>}
                        </td>

                        {/* Return Qty */}
                        <td style={{ textAlign: "center" }}>
                          <input
                            type="number"
                            min="0"
                            max={item.available_qty}
                            value={item.return_qty || ""}
                            placeholder="0"
                            className="cpr-qty-input"
                            disabled={isExhausted}
                            onChange={e => updateQty(idx, Number(e.target.value))}
                          />
                        </td>

                        {/* Amount */}
                        <td className={`amount-cell${!hasQty ? " amount-zero" : ""}`}>
                          {hasQty
                            ? `₹${item.amount.toFixed(2)}`
                            : <span className="dash">—</span>}
                        </td>

                        {/* Reason */}
                        <td>
                          <input
                            className="cpr-reason-input"
                            placeholder={isExhausted ? "—" : "Reason for return…"}
                            value={item.reason}
                            disabled={isExhausted}
                            onChange={e => updateReason(idx, e.target.value)}
                          />
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── FOOTER CARD ── */}
        {items.length > 0 && (
          <div className="cpr-card">
            <div className="cpr-footer-grid">
              {/* Left: quick stats */}
              <div>
                <div className="cpr-stat-row">
                  <div className="cpr-stat">
                    <span className="cpr-stat-label">Est. Return Total</span>
                    <span className="cpr-stat-value red">₹{grandTotal.toFixed(2)}</span>
                  </div>
                  <div className="cpr-stat">
                    <span className="cpr-stat-label">Total Return Qty</span>
                    <span className="cpr-stat-value">
                      {totalReturnQty}<span className="cpr-stat-unit"> pcs</span>
                    </span>
                  </div>
                  <div className="cpr-stat">
                    <span className="cpr-stat-label">Line Items</span>
                    <span className="cpr-stat-value">{lineCount}</span>
                  </div>
                </div>
                <div className="cpr-footer-note">
                  * Estimated total — final amount recalculated by backend.
                </div>
              </div>

              {/* Right: totals breakdown */}
              <div className="cpr-totals">
                <div className="cpr-totals-header">
                  <span className="cpr-card-label">Return Summary</span>
                </div>
                <div className="cpr-totals-inner">
                  <div className="totals-row">
                    <span className="totals-label">Subtotal</span>
                    <span className="totals-value">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="totals-row">
                    <span className="totals-label">CGST</span>
                    <span className="totals-value">₹{cgst.toFixed(2)}</span>
                  </div>
                  <div className="totals-row">
                    <span className="totals-label">SGST</span>
                    <span className="totals-value">₹{sgst.toFixed(2)}</span>
                  </div>
                  <div className="totals-row">
                    <span className="totals-label">IGST</span>
                    <span className="totals-value muted">₹0.00</span>
                  </div>
                  <div className="totals-row">
                    <span className="totals-label">Cess</span>
                    <span className="totals-value muted">₹0.00</span>
                  </div>
                  <hr className="totals-divider" />
                  <div className="totals-grand">
                    <span className="totals-grand-label">Net Return Amount</span>
                    <span className="totals-grand-value">₹{grandTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Confirm button */}
            <div className="cpr-confirm-row">
              <button
                className="btn btn-confirm"
                onClick={handleConfirm}
                disabled={submitting || lineCount === 0}
              >
                <RotateCcw size={16} />
                {submitting ? "Processing…" : "Confirm Purchase Return"}
              </button>
            </div>
          </div>
        )}

      </div>
    </>
  )
}