

// // // // BELOW CODE IS AFTER BEAT MASTER INTEGRATION


// // // "use client"

// // // import { useEffect, useState } from "react"
// // // import { useNavigate } from "react-router-dom"
// // // import { api } from "../lib/api"
// // // import { Plus, Trash2, Eye, Pencil } from "lucide-react"
// // // import toast from "react-hot-toast"
// // // import StatusBadge from "@/components/common/StatusBadge";


// // // /* ================= TYPES ================= */

// // // interface Product {
// // //   id: number
// // //   product: string
// // //   selling_price: number
// // //   gst: number
// // // }

// // // interface Customer {
// // //   id: number
// // //   name: string
// // //   beat_id?: number  

// // //   // ---- OPTIONAL customer details (display only) ----
// // //   phone?: string
// // //   email?: string
// // //   gst_no?: string
// // //   credit_limit?: number
// // //   outstanding_amount?: number
// // //   payment_term_name?: string
// // //   payment_term_days?: number

// // // }

// // // interface OrderItem {
// // //   product_id: number | ""
// // //   box_qty: number
// // //   pcs_qty: number
// // //   pcs_per_box: number
// // //   quantity: number
// // //   discount_percent: number
// // // }

// // // interface Beat {
// // //   id: number
// // //   beat_name: string
// // // }


// // // interface Order {
// // //   id: number
// // //   customer_name: string
// // //   order_date: string
// // //   grand_total: number
// // //   status: string
// // //   customer_po_no?: string
// // // }

// // // /* ================= PAGE ================= */

// // // export default function OrdersPage() {
// // //   const navigate = useNavigate()

// // //   const [products, setProducts] = useState<Product[]>([])
// // //   const [customers, setCustomers] = useState<Customer[]>([])
// // //   const [orders, setOrders] = useState<Order[]>([])
// // //   const [loading, setLoading] = useState(true)

// // //   const [customerId, setCustomerId] = useState<number | "">("")
// // //   const [orderDate, setOrderDate] = useState("")
// // //   const [vendorPoNo, setVendorPoNo] = useState("")
// // //   const [vendorPoDate, setVendorPoDate] = useState("")

// // //   const [beats, setBeats] = useState<Beat[]>([])
// // //   const [beatId, setBeatId] = useState<number | "">("")
  


// // //   const [items, setItems] = useState<OrderItem[]>([
// // //     { product_id: "", box_qty: 0, pcs_qty: 0, pcs_per_box: 1, quantity: 0, discount_percent: 0 },
// // //   ])
// // //   // 🔥 ADD THIS
// // //   const [search, setSearch] = useState("")
// // //   const [statusFilter, setStatusFilter] = useState("ALL")
// // //   const [debouncedSearch, setDebouncedSearch] = useState("")
// // //   const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

// // //   const [currentPage, setCurrentPage] = useState(1)
// // //   const pageSize = 10
// // //   /* ================= LOAD DATA ================= */

// // //   useEffect(() => {
// // //     loadData()
// // //     setOrderDate(new Date().toISOString().slice(0, 16))
// // //   }, [])

// // //   const loadData = async () => {
// // //     const [p, c, o, b ] = await Promise.all([
// // //       api.get("/products/"),
// // //       api.get("/customers/"),
// // //       api.get("/orders/"),
// // //       api.get("/beats/"),
// // //     ])

// // //     setProducts(p.data || [])
// // //     setCustomers(c.data || [])
// // //     setOrders(o.data || [])
// // //     setBeats(b.data || [])
// // //     setLoading(false)
// // //   }
// // //   useEffect(() => {
// // //     const timer = setTimeout(() => {
// // //       setDebouncedSearch(search)
// // //     }, 400)
  
// // //     return () => clearTimeout(timer)
// // //   }, [search])

// // //   /* ================= DERIVED CUSTOMER ================= */
// // //   // Auto-updates when customer dropdown changes
// // //   const selectedCustomer = customers.find(c => c.id === customerId)
// // //   useEffect(() => {
// // //     if (!customerId) {
// // //       setBeatId("")
// // //       return
// // //     }
  
// // //     const customer = customers.find(c => c.id === customerId)
  
// // //     if (customer?.beat_id) {
// // //       setBeatId(customer.beat_id)
// // //     } else {
// // //       setBeatId("")
// // //     }
// // //   }, [customerId, customers])
  

// // //   /* ================= ITEMS ================= */

// // //   const calcQty = (i: OrderItem) =>
// // //     i.box_qty * i.pcs_per_box + i.pcs_qty

// // //   const updateItem = (index: number, field: keyof OrderItem, value: number) => {
// // //     const copy = [...items]
// // //     copy[index][field] = value as any
// // //     copy[index].quantity = calcQty(copy[index])
// // //     setItems(copy)
// // //   }

// // //   const addItem = () =>
// // //     setItems([...items, { product_id: "", box_qty: 0, pcs_qty: 0, pcs_per_box: 1, quantity: 0, discount_percent: 0 }])

// // //   const removeItem = (i: number) =>
// // //     setItems(items.filter((_, idx) => idx !== i))

// // //   /* ================= TOTALS ================= */

// // //   const totals = () => {
// // //     let subtotal = 0
// // //     let discountTotal = 0
// // //     let cgst = 0
// // //     let sgst = 0

// // //     items.forEach(i => {
// // //       const p = products.find(x => x.id === i.product_id)
// // //       if (!p) return

// // //       const base = p.selling_price * i.quantity
// // //       const discount = (base * i.discount_percent) / 100
// // //       const taxable = base - discount

// // //       const cgstAmt = (taxable * (p.gst / 2)) / 100
// // //       const sgstAmt = (taxable * (p.gst / 2)) / 100

// // //       subtotal += base
// // //       discountTotal += discount
// // //       cgst += cgstAmt
// // //       sgst += sgstAmt
// // //     })

// // //     return {
// // //       subtotal,
// // //       discount: discountTotal,
// // //       taxable: subtotal - discountTotal,
// // //       cgst,
// // //       sgst,
// // //       total: subtotal - discountTotal + cgst + sgst,
// // //     }
// // //   }

// // //   const t = totals()

// // //   /* ================= CREATE ORDER ================= */

// // //   const createOrder = async () => {
// // //     if (!customerId) return alert("Select customer")

// // //     if (!beatId) return alert("Select beat")

// // //     const validItems = items.filter(i => i.product_id && i.quantity > 0)
// // //     if (!validItems.length) return alert("Add items")

// // //     const payload = {
// // //       customer_id: customerId,
// // //       order_date: orderDate,
// // //       status: "CREATED",
// // //       beat_id : beatId,
// // //       vendor_po_no: vendorPoNo || null,
// // //       vendor_po_date: vendorPoDate || null,
// // //       payment_term_id: selectedCustomer?.payment_term_id || null,
// // //       items: validItems.map(i => {
// // //         const p = products.find(x => x.id === i.product_id)!
// // //         return {
// // //           product_id: i.product_id,
// // //           box_qty: i.box_qty,
// // //           pcs_qty: i.pcs_qty,
// // //           pcs_per_box: i.pcs_per_box,
// // //           price: p.selling_price,
// // //           discount_percent: i.discount_percent,
// // //           cgst_percent: p.gst / 2,
// // //           sgst_percent: p.gst / 2,
// // //         }
// // //       }),
// // //     }
   
// // //     await api.post("/orders/", payload)
// // //     await loadData()

// // //     toast.success("Order created successfully")

// // //     setItems([{ product_id: "", box_qty: 0, pcs_qty: 0, pcs_per_box: 1, quantity: 0, discount_percent: 0 }])
// // //     // setItems([])

// // //   }


// // //   if (loading) return <div className="p-6">Loading…</div>

// // //   /* ================= UI ================= */

// // //   return (
// // //     <div className="p-6 space-y-10 bg-gray-50">

// // //       {/* ================= SALES ORDER ADD ================= */}
// // //       {/* <div className="bg-white p-6 rounded shadow"> */}
// // //       <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">


// // //         {/* HEADER WITH CUSTOMER DETAILS */}
// // //         <div className="flex justify-between items-start mb-6">
// // //           {/* <h2 className="text-xl font-bold">Sales Order Add</h2> */}
// // //           <h2 className="text-2xl font-bold text-indigo-700 tracking-tight"> Sales Order Add </h2>


// // //           {/* ===== Customer Details (read-only, auto-updated) ===== */}
// // //           {selectedCustomer && (
// // //             // <div className="border rounded p-3 bg-gray-50 text-sm w-80">
// // //             <div className="border rounded-xl p-4 bg-indigo-50/40 text-sm w-80 shadow-sm">

// // //               <p className="font-semibold mb-1">Customer Details</p>

// // //               <p><b>Name:</b> {selectedCustomer.name}</p>
// // //               {selectedCustomer.phone && <p><b>Phone:</b> {selectedCustomer.phone}</p>}
// // //               {selectedCustomer.email && <p><b>Email:</b> {selectedCustomer.email}</p>}
// // //               {selectedCustomer.gst_no && <p><b>GST:</b> {selectedCustomer.gst_no}</p>}
// // //               {/* {selectedCustomer.address && <p><b>Billing Address:</b> {selectedCustomer.address}</p> } */}
// // //               {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
// // //                 <p>
// // //                   <b>Billing Address:</b>{" "}
// // //                   {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode]
// // //                     .filter(Boolean)
// // //                     .join("- ")}
// // //                 </p>
// // //               )}
// // //               {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
// // //                 <p>
// // //                   <b>Shipping  Address:</b>{" "}
// // //                   {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode]
// // //                     .filter(Boolean)
// // //                     .join("- ")}
// // //                 </p>
// // //               )}
// // //               {selectedCustomer.payment_term_name && (
// // //                   <p className="mt-1">
// // //                     <b>Payment Term:</b>{" "}
// // //                     {selectedCustomer.payment_term_name}
// // //                     {selectedCustomer.payment_term_days
// // //                       ? ` (${selectedCustomer.payment_term_days} days)`
// // //                       : ""}
// // //                   </p>
// // //               )}


// // //               {typeof selectedCustomer.credit_limit === "number" && (
// // //                 <>
// // //                   <p><b>Credit Limit:</b> ₹{selectedCustomer.credit_limit}</p>
// // //                   <p><b>Outstanding:</b> ₹{selectedCustomer.outstanding_amount ?? 0}</p>

// // //                   {/* Credit limit warning */}
// // //                   {(selectedCustomer.outstanding_amount ?? 0) > selectedCustomer.credit_limit && (
// // //                     <p className="text-red-600 font-semibold mt-1">
// // //                       ⚠ Credit limit exceeded
// // //                     </p>
// // //                   )}
// // //                 </>
// // //               )}
// // //             </div>
// // //           )}
// // //         </div>

// // //         {/* CUSTOMER + DATE */}
// // //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// // //           <div>
// // //             <label className="block text-sm font-semibold mb-1">Customer *</label>
// // //             <select
// // //               className="border rounded p-2 w-full"
// // //               value={customerId}
// // //               onChange={e => setCustomerId(Number(e.target.value))}
// // //             >
// // //               <option value="">Select customer</option>
// // //               {customers.map(c => (
// // //                 <option key={c.id} value={c.id}>{c.name}</option>
// // //               ))}
// // //             </select>
// // //           </div>

// // //           <div>
// // //             <label className="block text-sm font-semibold mb-1">Sales Order Date</label>
// // //             <input
// // //               type="datetime-local"
// // //               className="border rounded p-2 w-full"
// // //               value={orderDate}
// // //               onChange={e => setOrderDate(e.target.value)}
// // //             />
// // //           </div>
// // //         </div>
        
// // // {/* the below code is for beat select section  */}

// // //         <div className="mb-8">
        
// // //           <label className="block text-sm font-semibold mb-1">Beat <span className="text-red-500">*</span></label>
// // //           <select
// // //             className="border rounded p-2 w-full"
// // //             value={beatId}
// // //             onChange={e => setBeatId(Number(e.target.value))}
// // //           >
// // //             <option value="">Select beat</option>
// // //             {beats.map(b => (
// // //               <option key={b.id} value={b.id}>
// // //                 {b.beat_name}
// // //               </option>
// // //             ))}
// // //           </select>
// // //         </div>


// // //         {/* ===== Vendor PO Details ===== */}
// // //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// // //           <div>
// // //             <label className="block text-sm font-semibold mb-1">
// // //               Vendor PO No
// // //             </label>
// // //             <input
// // //               type="text"
// // //               className="border rounded p-2 w-full"
// // //               placeholder="Enter Vendor PO Number"
// // //               value={vendorPoNo}
// // //               onChange={(e) => setVendorPoNo(e.target.value)}
// // //             />
// // //           </div>

// // //           <div>
// // //             <label className="block text-sm font-semibold mb-1">
// // //               Vendor PO Date
// // //             </label>
// // //             <input
// // //               type="date"
// // //               className="border rounded p-2 w-full"
// // //               value={vendorPoDate}
// // //               onChange={(e) => setVendorPoDate(e.target.value)}
// // //             />
// // //           </div>
// // //         </div>


// // //         {/* ITEMS */}
// // //         <div className="space-y-4">
// // //           {items.map((i, idx) => (
// // //             <div key={idx} className="border rounded p-4 bg-gray-50">
// // //               <div className="grid grid-cols-1 md:grid-cols-6 gap-4">

// // //                 <div>
// // //                   <label className="text-sm font-medium">Product</label>
// // //                   <select
// // //                     className="border p-2 rounded w-full"
// // //                     value={i.product_id}
// // //                     onChange={e => updateItem(idx, "product_id", Number(e.target.value))}
// // //                   >
// // //                     <option value="">Select</option>
// // //                     {products.map(p => (
// // //                       <option key={p.id} value={p.id}>{p.product}</option>
// // //                     ))}
// // //                   </select>
// // //                 </div>

// // //                 <div>
// // //                   <label className="text-sm">Box Qty</label>
// // //                   <input type="number" className="border p-2 rounded w-full"
// // //                     value={i.box_qty}
// // //                     onChange={e => updateItem(idx, "box_qty", Number(e.target.value))} />
// // //                 </div>

// // //                 <div>
// // //                   <label className="text-sm">PCS Qty</label>
// // //                   <input type="number" className="border p-2 rounded w-full"
// // //                     value={i.pcs_qty}
// // //                     onChange={e => updateItem(idx, "pcs_qty", Number(e.target.value))} />
// // //                 </div>

// // //                 <div>
// // //                   <label className="text-sm">PCS / Box</label>
// // //                   <input type="number" className="border p-2 rounded w-full"
// // //                     value={i.pcs_per_box}
// // //                     onChange={e => updateItem(idx, "pcs_per_box", Number(e.target.value))} />
// // //                 </div>

// // //                 <div>
// // //                   <label className="text-sm">Total Qty</label>
// // //                   <input disabled className="border p-2 rounded w-full bg-gray-100" value={i.quantity} />
// // //                 </div>

// // //                 <div>
// // //                   <label className="text-sm">Discount %</label>
// // //                   <input type="number" className="border p-2 rounded w-full"
// // //                     value={i.discount_percent}
// // //                     onChange={e => updateItem(idx, "discount_percent", Number(e.target.value))} />
// // //                 </div>

// // //               </div>

// // //               {items.length > 1 && (
// // //                 <button onClick={() => removeItem(idx)}
// // //                   className="text-red-600 text-sm mt-2 flex items-center gap-1">
// // //                   <Trash2 size={14} /> Remove Item
// // //                 </button>
// // //               )}
// // //             </div>
// // //           ))}

// // //           <button onClick={addItem} className="text-indigo-600 text-sm flex gap-1">
// // //             <Plus size={14} /> Add Item
// // //           </button>
// // //         </div>

// // //         {/* TOTALS */}
// // //         <div className="mt-6 text-right">
// // //           <p>Subtotal: ₹{t.subtotal.toFixed(2)}</p>
// // //           <p className="text-red-600">Discount: − ₹{t.discount.toFixed(2)}</p>
// // //           <p>Taxable Amount: ₹{t.taxable.toFixed(2)}</p>
// // //           <p>CGST: ₹{t.cgst.toFixed(2)}</p>
// // //           <p>SGST: ₹{t.sgst.toFixed(2)}</p>
// // //           <p className="font-bold text-lg">Total: ₹{t.total.toFixed(2)}</p>
// // //         </div>

// // //         <button
// // //           onClick={createOrder}
// // //           className="bg-green-600 text-white px-6 py-2 rounded mt-4"
// // //         >
// // //           Create Order
// // //         </button>
// // //       </div>

// // //       {/* ================= SALES ORDER LIST ================= */}
// // //       {/* <div className="bg-white p-6 rounded shadow"> */}

// // //       <div className="bg-white rounded-xl shadow-sm border border-gray-200">

// // //         {/* <h2 className="text-xl font-bold mb-4">Sales Orders</h2> */}
// // //         <div className="flex justify-between items-center mb-4">
// // //           <h2 className="text-2xl font-bold text-gray-800">Sales Orders</h2>
// // //         </div>

// // //         {/* FILTER BAR */}
// // //         <div className="bg-white rounded-xl shadow p-4 flex gap-3 items-center mb-4">

// // //           <input
// // //             placeholder="Search SO / Customer..."
// // //             className="border rounded px-3 py-2 w-64"
// // //           />

// // //           <select className="border rounded px-3 py-2">
// // //             <option>All Status</option>
// // //             <option>CREATED</option>
// // //             <option>APPROVED</option>
// // //             <option>DELIVERED</option>
// // //           </select>

// // //           <button className="border px-3 py-2 rounded">
// // //             Sort Date ↓
// // //           </button>

// // //         </div>

// // //         {/* <table className="w-full text-sm"> */}
// // //         <table className="w-full table-fixed text-sm text-gray-700">
// // //           <thead className="bg-indigo-600 text-white">
// // //             <tr>
// // //               {/* <th>ID</th>
// // //               <th>Customer</th>
// // //               <th>Date</th>
// // //               <th className="text-right">Amount</th>
// // //               <th>Status</th>
// // //               <th>Actions</th> */}
// // //               <th className="px-6 py-3 w-16 text-left">ID</th>
// // //               <th className="px-6 py-3 w-1/4 text-left">Customer</th>
// // //               <th className="px-6 py-3 w-1/4 text-left">Date</th>
// // //               <th className="px-6 py-3 w-32 text-right">Amount</th>
// // //               <th className="px-6 py-3 w-32 text-center">Status</th>
// // //               <th className="px-6 py-3 w-20 text-center">Actions</th>
// // //             </tr>
// // //           </thead>

// // //           <tbody>
// // //             {orders.map(o => (
// // //               <tr key={o.id} className="border-b hover:bg-gray-50 transition">
// // //                 <td className="px-6 py-4 text-left">{o.id}</td>
// // //                 <td className="px-6 py-4 truncate">{o.customer_name}</td>
// // //                 <td className="px-6 py-4">{new Date(o.order_date).toLocaleString("en-IN")}</td>
// // //                 <td className="px-6 py-4 text-right font-semibold">₹{o.grand_total?.toFixed(2)}</td>
// // //                 {/* <td>{o.status}</td> */}
// // //                 {/* <td className="px-6 py-4 text-center">
// // //                   <span className="px-3 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700">
// // //                     {o.status}
// // //                   </span>
// // //                 </td> */}
// // //                 <td className="px-6 py-4 text-center"><StatusBadge status={o.status} /></td>

// // //                 {/* <td className="flex gap-2 justify-center">
// // //                   <Eye size={16} className="cursor-pointer text-indigo-600"
// // //                     onClick={() => navigate(`/orders/${o.id}`)} />
                  
// // //                 </td> */}
                
// // //                 <td className="px-6 py-4">
// // //                   <div className="flex items-center justify-center">
// // //                     <button
// // //                       onClick={() => navigate(`/orders/${o.id}`)}
// // //                       className="p-2 rounded-md hover:bg-indigo-100 transition"
// // //                     >
// // //                       <Eye size={18} className="text-indigo-600" />
// // //                     </button>
// // //                   </div>
// // //                 </td>        
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>
// // //       </div>

// // //     </div>
// // //   )
// // // }

// // // above is stable  and below is affect updation any issue revert to above 





// // "use client"

// // import { useEffect, useState } from "react"
// // import { useNavigate } from "react-router-dom"
// // import { api } from "../lib/api"
// // import { Plus, Trash2, Eye, Pencil } from "lucide-react"
// // import toast from "react-hot-toast"
// // import StatusBadge from "@/components/common/StatusBadge";


// // /* ================= TYPES ================= */

// // interface Product {
// //   id: number
// //   product: string
// //   selling_price: number
// //   gst: number
// // }

// // interface Customer {
// //   id: number
// //   name: string
// //   beat_id?: number  

// //   // ---- OPTIONAL customer details (display only) ----
// //   phone?: string
// //   email?: string
// //   gst_no?: string
// //   credit_limit?: number
// //   outstanding_amount?: number
// //   payment_term_name?: string
// //   payment_term_days?: number

// // }

// // interface OrderItem {
// //   product_id: number | ""
// //   box_qty: number
// //   pcs_qty: number
// //   pcs_per_box: number
// //   quantity: number
// //   discount_percent: number
// // }

// // interface Beat {
// //   id: number
// //   beat_name: string
// // }


// // interface Order {
// //   id: number
// //   customer_name: string
// //   order_date: string
// //   grand_total: number
// //   status: string
// //   customer_po_no?: string
// // }

// // /* ================= PAGE ================= */

// // export default function OrdersPage() {
// //   const navigate = useNavigate()

// //   const [products, setProducts] = useState<Product[]>([])
// //   const [customers, setCustomers] = useState<Customer[]>([])
// //   const [orders, setOrders] = useState<Order[]>([])
// //   const [loading, setLoading] = useState(true)

// //   const [customerId, setCustomerId] = useState<number | "">("")
// //   const [orderDate, setOrderDate] = useState("")
// //   const [vendorPoNo, setVendorPoNo] = useState("")
// //   const [vendorPoDate, setVendorPoDate] = useState("")

  

// //   const [beats, setBeats] = useState<Beat[]>([])
// //   const [beatId, setBeatId] = useState<number | "">("")
  


// //   const [items, setItems] = useState<OrderItem[]>([
// //     { product_id: "", box_qty: 0, pcs_qty: 0, pcs_per_box: 1, quantity: 0, discount_percent: 0 },
// //   ])
// //   // 🔥 ADD THIS
// //   const [search, setSearch] = useState("")
// //   const [statusFilter, setStatusFilter] = useState("ALL")
// //   const [debouncedSearch, setDebouncedSearch] = useState("")
// //   const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

// //   const [currentPage, setCurrentPage] = useState(1)
// //   const pageSize = 10
// //   /* ================= LOAD DATA ================= */

// //   useEffect(() => {
// //     loadData()
// //     setOrderDate(new Date().toISOString().slice(0, 16))
// //   }, [])

// //   const loadData = async () => {
// //     const [p, c, o, b ] = await Promise.all([
// //       api.get("/products/"),
// //       api.get("/customers/"),
// //       api.get("/orders/"),
// //       api.get("/beats/"),
// //     ])

// //     setProducts(p.data || [])
// //     setCustomers(c.data || [])
// //     setOrders(o.data || [])
// //     setBeats(b.data || [])
// //     setLoading(false)
// //   }
// //   useEffect(() => {
// //     const timer = setTimeout(() => {
// //       setDebouncedSearch(search)
// //     }, 400)
  
// //     return () => clearTimeout(timer)
// //   }, [search])

// //   /* ================= DERIVED CUSTOMER ================= */
// //   // Auto-updates when customer dropdown changes
// //   const selectedCustomer = customers.find(c => c.id === customerId)
// //   useEffect(() => {
// //     if (!customerId) {
// //       setBeatId("")
// //       return
// //     }
  
// //     const customer = customers.find(c => c.id === customerId)
  
// //     if (customer?.beat_id) {
// //       setBeatId(customer.beat_id)
// //     } else {
// //       setBeatId("")
// //     }
// //   }, [customerId, customers])
  

// //   /* ================= ITEMS ================= */

// //   const calcQty = (i: OrderItem) =>
// //     i.box_qty * i.pcs_per_box + i.pcs_qty

// //   const updateItem = (index: number, field: keyof OrderItem, value: number) => {
// //     const copy = [...items]
// //     copy[index][field] = value as any
// //     copy[index].quantity = calcQty(copy[index])
// //     setItems(copy)
// //   }

// //   const addItem = () =>
// //     setItems([...items, { product_id: "", box_qty: 0, pcs_qty: 0, pcs_per_box: 1, quantity: 0, discount_percent: 0 }])

// //   const removeItem = (i: number) =>
// //     setItems(items.filter((_, idx) => idx !== i))

// //   /* ================= TOTALS ================= */

// //   const totals = () => {
// //     let subtotal = 0
// //     let discountTotal = 0
// //     let cgst = 0
// //     let sgst = 0

// //     items.forEach(i => {
// //       const p = products.find(x => x.id === i.product_id)
// //       if (!p) return

// //       const base = p.selling_price * i.quantity
// //       const discount = (base * i.discount_percent) / 100
// //       const taxable = base - discount

// //       const cgstAmt = (taxable * (p.gst / 2)) / 100
// //       const sgstAmt = (taxable * (p.gst / 2)) / 100

// //       subtotal += base
// //       discountTotal += discount
// //       cgst += cgstAmt
// //       sgst += sgstAmt
// //     })

// //     return {
// //       subtotal,
// //       discount: discountTotal,
// //       taxable: subtotal - discountTotal,
// //       cgst,
// //       sgst,
// //       total: subtotal - discountTotal + cgst + sgst,
// //     }
// //   }

// //   const t = totals()

// //   /* ================= CREATE ORDER ================= */

// //   const createOrder = async () => {
// //     if (!customerId) return alert("Select customer")

// //     if (!beatId) return alert("Select beat")

// //     const validItems = items.filter(i => i.product_id && i.quantity > 0)
// //     if (!validItems.length) return alert("Add items")

// //     const payload = {
// //       customer_id: customerId,
// //       order_date: orderDate,
// //       status: "CREATED",
// //       beat_id : beatId,
// //       vendor_po_no: vendorPoNo || null,
// //       vendor_po_date: vendorPoDate || null,
// //       payment_term_id: selectedCustomer?.payment_term_id || null,
// //       items: validItems.map(i => {
// //         const p = products.find(x => x.id === i.product_id)!
// //         return {
// //           product_id: i.product_id,
// //           box_qty: i.box_qty,
// //           pcs_qty: i.pcs_qty,
// //           pcs_per_box: i.pcs_per_box,
// //           price: p.selling_price,
// //           discount_percent: i.discount_percent,
// //           cgst_percent: p.gst / 2,
// //           sgst_percent: p.gst / 2,
// //         }
// //       }),
// //     }
   
// //     await api.post("/orders/", payload)
// //     await loadData()

// //     toast.success("Order created successfully")

// //     setItems([{ product_id: "", box_qty: 0, pcs_qty: 0, pcs_per_box: 1, quantity: 0, discount_percent: 0 }])
// //     // setItems([])

// //   }


// //   if (loading) return <div className="p-6">Loading…</div>

// //   /* ================= UI ================= */

// //   return (
// //     <div className="p-6 space-y-10 bg-gray-50">

// //       {/* ================= SALES ORDER ADD ================= */}
// //       {/* <div className="bg-white p-6 rounded shadow"> */}
// //       <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">


// //         {/* HEADER WITH CUSTOMER DETAILS */}
// //         <div className="flex justify-between items-start mb-6">
// //           {/* <h2 className="text-xl font-bold">Sales Order Add</h2> */}
// //           <h2 className="text-2xl font-bold text-indigo-700 tracking-tight"> Sales Order Add </h2>


// //           {/* ===== Customer Details (read-only, auto-updated) ===== */}
// //           {selectedCustomer && (
// //             // <div className="border rounded p-3 bg-gray-50 text-sm w-80">
// //             <div className="border rounded-xl p-4 bg-indigo-50/40 text-sm w-80 shadow-sm">

// //               <p className="font-semibold mb-1">Customer Details</p>

// //               <p><b>Name:</b> {selectedCustomer.name}</p>
// //               {selectedCustomer.phone && <p><b>Phone:</b> {selectedCustomer.phone}</p>}
// //               {selectedCustomer.email && <p><b>Email:</b> {selectedCustomer.email}</p>}
// //               {selectedCustomer.gst_no && <p><b>GST:</b> {selectedCustomer.gst_no}</p>}
// //               {/* {selectedCustomer.address && <p><b>Billing Address:</b> {selectedCustomer.address}</p> } */}
// //               {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
// //                 <p>
// //                   <b>Billing Address:</b>{" "}
// //                   {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode]
// //                     .filter(Boolean)
// //                     .join("- ")}
// //                 </p>
// //               )}
// //               {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
// //                 <p>
// //                   <b>Shipping  Address:</b>{" "}
// //                   {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode]
// //                     .filter(Boolean)
// //                     .join("- ")}
// //                 </p>
// //               )}
// //               {selectedCustomer.payment_term_name && (
// //                   <p className="mt-1">
// //                     <b>Payment Term:</b>{" "}
// //                     {selectedCustomer.payment_term_name}
// //                     {selectedCustomer.payment_term_days
// //                       ? ` (${selectedCustomer.payment_term_days} days)`
// //                       : ""}
// //                   </p>
// //               )}


// //               {typeof selectedCustomer.credit_limit === "number" && (
// //                 <>
// //                   <p><b>Credit Limit:</b> ₹{selectedCustomer.credit_limit}</p>
// //                   <p><b>Outstanding:</b> ₹{selectedCustomer.outstanding_amount ?? 0}</p>

// //                   {/* Credit limit warning */}
// //                   {(selectedCustomer.outstanding_amount ?? 0) > selectedCustomer.credit_limit && (
// //                     <p className="text-red-600 font-semibold mt-1">
// //                       ⚠ Credit limit exceeded
// //                     </p>
// //                   )}
// //                 </>
// //               )}
// //             </div>
// //           )}
// //         </div>

// //         {/* CUSTOMER + DATE */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// //           <div>
// //             <label className="block text-sm font-semibold mb-1">Customer *</label>
// //             <select
// //               className="border rounded p-2 w-full"
// //               value={customerId}
// //               onChange={e => setCustomerId(Number(e.target.value))}
// //             >
// //               <option value="">Select customer</option>
// //               {customers.map(c => (
// //                 <option key={c.id} value={c.id}>{c.name}</option>
// //               ))}
// //             </select>
// //           </div>

// //           <div>
// //             <label className="block text-sm font-semibold mb-1">Sales Order Date</label>
// //             <input
// //               type="datetime-local"
// //               className="border rounded p-2 w-full"
// //               value={orderDate}
// //               onChange={e => setOrderDate(e.target.value)}
// //             />
// //           </div>
// //         </div>
        
// // {/* the below code is for beat select section  */}

// //         <div className="mb-8">
        
// //           <label className="block text-sm font-semibold mb-1">Beat <span className="text-red-500">*</span></label>
// //           <select
// //             className="border rounded p-2 w-full"
// //             value={beatId}
// //             onChange={e => setBeatId(Number(e.target.value))}
// //           >
// //             <option value="">Select beat</option>
// //             {beats.map(b => (
// //               <option key={b.id} value={b.id}>
// //                 {b.beat_name}
// //               </option>
// //             ))}
// //           </select>
// //         </div>


// //         {/* ===== Vendor PO Details ===== */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// //           <div>
// //             <label className="block text-sm font-semibold mb-1">
// //               Vendor PO No
// //             </label>
// //             <input
// //               type="text"
// //               className="border rounded p-2 w-full"
// //               placeholder="Enter Vendor PO Number"
// //               value={vendorPoNo}
// //               onChange={(e) => setVendorPoNo(e.target.value)}
// //             />
// //           </div>

// //           <div>
// //             <label className="block text-sm font-semibold mb-1">
// //               Vendor PO Date
// //             </label>
// //             <input
// //               type="date"
// //               className="border rounded p-2 w-full"
// //               value={vendorPoDate}
// //               onChange={(e) => setVendorPoDate(e.target.value)}
// //             />
// //           </div>
// //         </div>


// //         {/* ITEMS */}
// //         <div className="space-y-4">
// //           {items.map((i, idx) => (
// //             <div key={idx} className="border rounded p-4 bg-gray-50">
// //               <div className="grid grid-cols-1 md:grid-cols-6 gap-4">

// //                 <div>
// //                   <label className="text-sm font-medium">Product</label>
// //                   <select
// //                     className="border p-2 rounded w-full"
// //                     value={i.product_id}
// //                     onChange={e => updateItem(idx, "product_id", Number(e.target.value))}
// //                   >
// //                     <option value="">Select</option>
// //                     {products.map(p => (
// //                       <option key={p.id} value={p.id}>{p.product}</option>
// //                     ))}
// //                   </select>
// //                 </div>

// //                 <div>
// //                   <label className="text-sm">Box Qty</label>
// //                   <input type="number" className="border p-2 rounded w-full"
// //                     value={i.box_qty}
// //                     onChange={e => updateItem(idx, "box_qty", Number(e.target.value))} />
// //                 </div>

// //                 <div>
// //                   <label className="text-sm">PCS Qty</label>
// //                   <input type="number" className="border p-2 rounded w-full"
// //                     value={i.pcs_qty}
// //                     onChange={e => updateItem(idx, "pcs_qty", Number(e.target.value))} />
// //                 </div>

// //                 <div>
// //                   <label className="text-sm">PCS / Box</label>
// //                   <input type="number" className="border p-2 rounded w-full"
// //                     value={i.pcs_per_box}
// //                     onChange={e => updateItem(idx, "pcs_per_box", Number(e.target.value))} />
// //                 </div>

// //                 <div>
// //                   <label className="text-sm">Total Qty</label>
// //                   <input disabled className="border p-2 rounded w-full bg-gray-100" value={i.quantity} />
// //                 </div>

// //                 <div>
// //                   <label className="text-sm">Discount %</label>
// //                   <input type="number" className="border p-2 rounded w-full"
// //                     value={i.discount_percent}
// //                     onChange={e => updateItem(idx, "discount_percent", Number(e.target.value))} />
// //                 </div>

// //               </div>

// //               {items.length > 1 && (
// //                 <button onClick={() => removeItem(idx)}
// //                   className="text-red-600 text-sm mt-2 flex items-center gap-1">
// //                   <Trash2 size={14} /> Remove Item
// //                 </button>
// //               )}
// //             </div>
// //           ))}

// //           <button onClick={addItem} className="text-indigo-600 text-sm flex gap-1">
// //             <Plus size={14} /> Add Item
// //           </button>
// //         </div>

// //         {/* TOTALS */}
// //         <div className="mt-6 text-right">
// //           <p>Subtotal: ₹{t.subtotal.toFixed(2)}</p>
// //           <p className="text-red-600">Discount: − ₹{t.discount.toFixed(2)}</p>
// //           <p>Taxable Amount: ₹{t.taxable.toFixed(2)}</p>
// //           <p>CGST: ₹{t.cgst.toFixed(2)}</p>
// //           <p>SGST: ₹{t.sgst.toFixed(2)}</p>
// //           <p className="font-bold text-lg">Total: ₹{t.total.toFixed(2)}</p>
// //         </div>

// //         <button
// //           onClick={createOrder}
// //           className="bg-green-600 text-white px-6 py-2 rounded mt-4"
// //         >
// //           Create Order
// //         </button>
// //       </div>

// //       {/* ================= SALES ORDER LIST ================= */}
// //       {/* <div className="bg-white p-6 rounded shadow"> */}

// //       {/* ================= SALES ORDER LIST ================= */}

// // <div className="bg-white rounded-xl shadow-sm border border-gray-200">

// // <div className="flex justify-between items-center mb-4 p-4">
// //   <h2 className="text-2xl font-bold text-indigo-700">Sales Orders List</h2>
  
// // </div>

// // {/* FILTER BAR */}
// // <div className="bg-white rounded-xl shadow p-4 flex gap-3 items-center mb-4">

// //   <input
// //     placeholder="Search SO / Customer..."
// //     className="border rounded px-3 py-2 w-64"
// //     value={search}
// //     onChange={(e) => {
// //       setSearch(e.target.value)
// //       setCurrentPage(1)
// //     }}
// //   />

// //   <select
// //     className="border rounded px-3 py-2"
// //     value={statusFilter}
// //     onChange={(e) => {
// //       setStatusFilter(e.target.value)
// //       setCurrentPage(1)
// //     }}
// //   >
// //     <option value="ALL">All Status</option>
// //     <option value="DRAFT">DRAFT</option>
// //     <option value="RELEASED">RELEASED</option>
// //     <option value="APPROVED">APPROVED</option>
// //     <option value="STOCK DELIVERED">STOCK DELIVERED</option>
// //     <option value="PAID">PAID</option>
// //     <option value="CLOSED">CLOSED</option>
// //   </select>

// //   <button
// //     onClick={() => setSortOrder(prev => prev === "asc" ? "desc" : "asc")}
// //     className="border px-3 py-2 rounded"
// //   >
// //     Sort Date {sortOrder === "asc" ? "↑" : "↓"}
// //   </button>

// // </div>

// // {/* 🔥 LOGIC */}
// // {(() => {

// //   const filteredOrders = orders.filter(o => {
// //     const matchesSearch =
// //       o.customer_name?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
// //       String(o.id).includes(debouncedSearch)

// //     const matchesStatus =
// //       statusFilter === "ALL" || o.status === statusFilter

// //     return matchesSearch && matchesStatus
// //   })

// //   const sortedOrders = [...filteredOrders].sort((a, b) => {
// //     const dateA = new Date(a.order_date).getTime()
// //     const dateB = new Date(b.order_date).getTime()
// //     return sortOrder === "asc" ? dateA - dateB : dateB - dateA
// //   })

// //   const totalPages = Math.ceil(sortedOrders.length / pageSize)

// //   const paginatedOrders = sortedOrders.slice(
// //     (currentPage - 1) * pageSize,
// //     currentPage * pageSize
// //   )

// //   return (
// //     <>
// //       {/* TABLE */}
// //       <table className="w-full table-fixed text-sm text-gray-700">
// //         <thead className="bg-indigo-600 text-white">
// //           <tr>
// //             <th className="px-6 py-3 w-16 text-left">ID</th>
// //             <th className="px-6 py-3 w-1/4 text-left">Customer</th>
// //             <th className="px-6 py-3 w-1/4 text-left">Date</th>
// //             <th className="px-6 py-3 w-32 text-right">Amount</th>
// //             <th className="px-6 py-3 w-32 text-center">Status</th>
// //             <th className="px-6 py-3 w-20 text-center">Actions</th>
// //           </tr>
// //         </thead>

// //         <tbody>
// //           {paginatedOrders.map(o => (
// //             <tr key={o.id} className="border-b hover:bg-gray-50 transition">

// //               <td className="px-6 py-4">{o.id}</td>

// //               <td className="px-6 py-4 truncate">
// //                 {o.customer_name}
// //               </td>

// //               <td className="px-6 py-4">
// //                 {new Date(o.order_date).toLocaleString("en-IN")}
// //               </td>

// //               <td className="px-6 py-4 text-right font-semibold">
// //                 ₹{o.grand_total?.toFixed(2)}
// //               </td>

// //               <td className="px-6 py-4 text-center">
// //                 <StatusBadge status={o.status} />
// //               </td>

// //               <td className="px-6 py-4">
// //                 <div className="flex items-center justify-center">
// //                   <button
// //                     onClick={() => navigate(`/orders/${o.id}`)}
// //                     className="p-2 rounded-md hover:bg-indigo-100 transition"
// //                   >
// //                     <Eye size={18} className="text-indigo-600" />
// //                   </button>
// //                 </div>
// //               </td>

// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>

// //       {/* PAGINATION */}
// //       <div className="flex justify-between items-center p-4">

// //         <span>
// //           Page {currentPage} of {totalPages || 1}
// //         </span>

// //         <div className="flex gap-2">

// //           <button
// //             disabled={currentPage === 1}
// //             onClick={() => setCurrentPage(prev => prev - 1)}
// //             className="px-3 py-1 border rounded disabled:opacity-50"
// //           >
// //             Prev
// //           </button>

// //           {/* <button
// //             disabled={currentPage === totalPages || totalPages === 0}
// //             onClick={() => setCurrentPage(prev => prev + 1)}
// //             className="px-3 py-1 border rounded disabled:opacity-50"
// //           >
// //             Next
// //           </button> */}


// //           <button
// //             disabled={currentPage === totalPages || totalPages === 0}
// //             onClick={() => setCurrentPage(prev => prev + 1)}
// //             className="px-3 py-1 rounded bg-indigo-600 text-white disabled:opacity-50 disabled:bg-gray-300"
// //           >
// //             Next
// //           </button>

// //         </div>
// //       </div>
// //     </>
// //   )
// // })()}

// // </div>

// //     </div>
// //   )
// // }



















// // above is verson 1 


// // "use client"

// // import { useEffect, useState } from "react"
// // import { useNavigate } from "react-router-dom"
// // import { api } from "../lib/api"
// // import { Plus, Trash2, Eye } from "lucide-react"
// // import toast from "react-hot-toast"
// // import StatusBadge from "@/components/common/StatusBadge"

// // /* ================= TYPES ================= */

// // interface Product {
// //   id: number
// //   product: string
// //   selling_price: number
// //   gst: number
// // }

// // interface Customer {
// //   id: number
// //   name: string
// //   beat_id?: number
// //   phone?: string
// //   email?: string
// //   gst_no?: string
// //   credit_limit?: number
// //   outstanding_amount?: number
// //   payment_term_name?: string
// //   payment_term_days?: number
// //   payment_term_id?: number
// //   address?: string
// //   city?: string
// //   pincode?: string
// // }

// // interface OrderItem {
// //   product_id: number | ""
// //   box_qty: number
// //   pcs_qty: number
// //   pcs_per_box: number
// //   quantity: number
// //   discount_percent: number
// // }

// // interface Beat {
// //   id: number
// //   beat_name: string
// // }

// // interface StockEntry {
// //   product_id: number
// //   available_qty: number
// //   reserved_qty: number
// //   restricted_qty: number
// // }

// // interface Order {
// //   id: number
// //   customer_name: string
// //   order_date: string
// //   grand_total: number
// //   status: string
// //   customer_po_no?: string
// // }

// // /* ================= PAGE ================= */

// // export default function OrdersPage() {
// //   const navigate = useNavigate()

// //   const [products, setProducts] = useState<Product[]>([])
// //   const [customers, setCustomers] = useState<Customer[]>([])
// //   const [orders, setOrders] = useState<Order[]>([])
// //   // ✅ FIX #1: stockMap is now properly populated in loadData
// //   const [stockMap, setStockMap] = useState<Record<number, StockEntry>>({})
// //   const [loading, setLoading] = useState(true)

// //   const [customerId, setCustomerId] = useState<number | "">("")
// //   const [orderDate, setOrderDate] = useState("")
// //   const [vendorPoNo, setVendorPoNo] = useState("")
// //   const [vendorPoDate, setVendorPoDate] = useState("")

// //   const [beats, setBeats] = useState<Beat[]>([])
// //   const [beatId, setBeatId] = useState<number | "">("")

// //   const [items, setItems] = useState<OrderItem[]>([
// //     { product_id: "", box_qty: 0, pcs_qty: 0, pcs_per_box: 1, quantity: 0, discount_percent: 0 },
// //   ])

// //   const [search, setSearch] = useState("")
// //   const [statusFilter, setStatusFilter] = useState("ALL")
// //   const [debouncedSearch, setDebouncedSearch] = useState("")
// //   const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
// //   const [currentPage, setCurrentPage] = useState(1)
// //   const pageSize = 10

// //   /* ================= LOAD DATA ================= */

// //   useEffect(() => {
// //     loadData()
// //     setOrderDate(new Date().toISOString().slice(0, 16))
// //   }, [])

// //   const loadData = async () => {
// //     const [p, c, o, b, s] = await Promise.all([
// //       api.get("/products/"),
// //       api.get("/customers/"),
// //       api.get("/orders/"),
// //       api.get("/beats/"),
// //       api.get("/stock/"),
// //     ])

// //     setProducts(p.data || [])
// //     setCustomers(c.data || [])
// //     setOrders(o.data || [])
// //     setBeats(b.data || [])

// //     // ✅ FIX #1: Build stockMap from API response
// //     const stockLookup: Record<number, StockEntry> = {}
// //     ;(s.data || []).forEach((row: StockEntry) => {
// //       stockLookup[row.product_id] = row
// //     })
// //     setStockMap(stockLookup)

// //     setLoading(false)
// //   }

// //   useEffect(() => {
// //     const timer = setTimeout(() => {
// //       setDebouncedSearch(search)
// //     }, 400)
// //     return () => clearTimeout(timer)
// //   }, [search])

// //   /* ================= DERIVED CUSTOMER ================= */

// //   const selectedCustomer = customers.find(c => c.id === customerId)

// //   useEffect(() => {
// //     if (!customerId) {
// //       setBeatId("")
// //       return
// //     }
// //     const customer = customers.find(c => c.id === customerId)
// //     if (customer?.beat_id) {
// //       setBeatId(customer.beat_id)
// //     } else {
// //       setBeatId("")
// //     }
// //   }, [customerId, customers])

// //   /* ================= ITEMS ================= */

// //   const calcQty = (i: OrderItem) => i.box_qty * i.pcs_per_box + i.pcs_qty

// //   const updateItem = (index: number, field: keyof OrderItem, value: number) => {
// //     const copy = [...items]
// //     copy[index][field] = value as any
// //     copy[index].quantity = calcQty(copy[index])
// //     setItems(copy)
// //   }

// //   const addItem = () =>
// //     setItems([...items, { product_id: "", box_qty: 0, pcs_qty: 0, pcs_per_box: 1, quantity: 0, discount_percent: 0 }])

// //   const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i))

// //   /* ================= TOTALS ================= */

// //   const totals = () => {
// //     let subtotal = 0
// //     let discountTotal = 0
// //     let cgst = 0
// //     let sgst = 0

// //     items.forEach(i => {
// //       const p = products.find(x => x.id === i.product_id)
// //       if (!p) return
// //       const base = p.selling_price * i.quantity
// //       const discount = (base * i.discount_percent) / 100
// //       const taxable = base - discount
// //       const cgstAmt = (taxable * (p.gst / 2)) / 100
// //       const sgstAmt = (taxable * (p.gst / 2)) / 100
// //       subtotal += base
// //       discountTotal += discount
// //       cgst += cgstAmt
// //       sgst += sgstAmt
// //     })

// //     return {
// //       subtotal,
// //       discount: discountTotal,
// //       taxable: subtotal - discountTotal,
// //       cgst,
// //       sgst,
// //       total: subtotal - discountTotal + cgst + sgst,
// //     }
// //   }

// //   const t = totals()

// //   /* ================= CREATE ORDER ================= */

// //   const createOrder = async () => {
// //     if (!customerId) return toast.error("Select customer")
// //     if (!beatId) return toast.error("Select beat")

// //     // ✅ FIX #3: Credit limit hard stop
// //     if (
// //       selectedCustomer?.credit_limit &&
// //       (selectedCustomer.outstanding_amount ?? 0) > selectedCustomer.credit_limit
// //     ) {
// //       toast.error("Customer credit limit exceeded. Order cannot be placed.")
// //       return
// //     }

// //     const validItems = items.filter(i => i.product_id && i.quantity > 0)
// //     if (!validItems.length) return toast.error("Add at least one item with quantity")

// //     // ✅ FIX #2: Prevent duplicate products
// //     const productIds = validItems.map(i => i.product_id)
// //     if (new Set(productIds).size !== productIds.length) {
// //       toast.error("Duplicate products are not allowed. Please merge rows.")
// //       return
// //     }

// //     const payload = {
// //       customer_id: customerId,
// //       order_date: orderDate,
// //       status: "CREATED",
// //       beat_id: beatId,
// //       vendor_po_no: vendorPoNo || null,
// //       vendor_po_date: vendorPoDate || null,
// //       payment_term_id: selectedCustomer?.payment_term_id || null,
// //       items: validItems.map(i => {
// //         const p = products.find(x => x.id === i.product_id)!
// //         return {
// //           product_id: i.product_id,
// //           box_qty: i.box_qty,
// //           pcs_qty: i.pcs_qty,
// //           pcs_per_box: i.pcs_per_box,
// //           price: p.selling_price,
// //           discount_percent: i.discount_percent,
// //           cgst_percent: p.gst / 2,
// //           sgst_percent: p.gst / 2,
// //         }
// //       }),
// //     }

// //     await api.post("/orders/", payload)
// //     await loadData()

// //     toast.success("Order created successfully")

// //     // ✅ FIX #4: Full form reset after save
// //     setItems([{ product_id: "", box_qty: 0, pcs_qty: 0, pcs_per_box: 1, quantity: 0, discount_percent: 0 }])
// //     setCustomerId("")
// //     setBeatId("")
// //     setVendorPoNo("")
// //     setVendorPoDate("")
// //   }

// //   if (loading) return <div className="p-6">Loading…</div>

// //   /* ================= UI ================= */

// //   return (
// //     <div className="p-6 space-y-10 bg-gray-50">

// //       {/* ================= SALES ORDER ADD ================= */}
// //       <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">

// //         {/* HEADER WITH CUSTOMER DETAILS */}
// //         <div className="flex justify-between items-start mb-6">
// //           <h2 className="text-2xl font-bold text-indigo-700 tracking-tight">Sales Order Add</h2>

// //           {selectedCustomer && (
// //             <div className="border rounded-xl p-4 bg-indigo-50/40 text-sm w-80 shadow-sm">
// //               <p className="font-semibold mb-1">Customer Details</p>
// //               <p><b>Name:</b> {selectedCustomer.name}</p>
// //               {selectedCustomer.phone && <p><b>Phone:</b> {selectedCustomer.phone}</p>}
// //               {selectedCustomer.email && <p><b>Email:</b> {selectedCustomer.email}</p>}
// //               {selectedCustomer.gst_no && <p><b>GST:</b> {selectedCustomer.gst_no}</p>}
// //               {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
// //                 <p>
// //                   <b>Billing Address:</b>{" "}
// //                   {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode]
// //                     .filter(Boolean)
// //                     .join("- ")}
// //                 </p>
// //               )}
// //               {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
// //                 <p>
// //                   <b>Shipping Address:</b>{" "}
// //                   {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode]
// //                     .filter(Boolean)
// //                     .join("- ")}
// //                 </p>
// //               )}
// //               {selectedCustomer.payment_term_name && (
// //                 <p className="mt-1">
// //                   <b>Payment Term:</b>{" "}
// //                   {selectedCustomer.payment_term_name}
// //                   {selectedCustomer.payment_term_days
// //                     ? ` (${selectedCustomer.payment_term_days} days)`
// //                     : ""}
// //                 </p>
// //               )}
// //               {typeof selectedCustomer.credit_limit === "number" && (
// //                 <>
// //                   <p><b>Credit Limit:</b> ₹{selectedCustomer.credit_limit}</p>
// //                   <p><b>Outstanding:</b> ₹{selectedCustomer.outstanding_amount ?? 0}</p>
// //                   {(selectedCustomer.outstanding_amount ?? 0) > selectedCustomer.credit_limit && (
// //                     <p className="text-red-600 font-semibold mt-1">
// //                       ⚠ Credit limit exceeded
// //                     </p>
// //                   )}
// //                 </>
// //               )}
// //             </div>
// //           )}
// //         </div>

// //         {/* CUSTOMER + DATE */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// //           <div>
// //             <label className="block text-sm font-semibold mb-1">Customer *</label>
// //             <select
// //               className="border rounded p-2 w-full"
// //               value={customerId}
// //               onChange={e => setCustomerId(Number(e.target.value))}
// //             >
// //               <option value="">Select customer</option>
// //               {customers.map(c => (
// //                 <option key={c.id} value={c.id}>{c.name}</option>
// //               ))}
// //             </select>
// //           </div>

// //           <div>
// //             <label className="block text-sm font-semibold mb-1">Sales Order Date</label>
// //             <input
// //               type="datetime-local"
// //               className="border rounded p-2 w-full"
// //               value={orderDate}
// //               onChange={e => setOrderDate(e.target.value)}
// //             />
// //           </div>
// //         </div>

// //         {/* BEAT SELECT */}
// //         <div className="mb-6">
// //           <label className="block text-sm font-semibold mb-1">
// //             Beat <span className="text-red-500">*</span>
// //           </label>
// //           <select
// //             className="border rounded p-2 w-full"
// //             value={beatId}
// //             onChange={e => setBeatId(Number(e.target.value))}
// //           >
// //             <option value="">Select beat</option>
// //             {beats.map(b => (
// //               <option key={b.id} value={b.id}>{b.beat_name}</option>
// //             ))}
// //           </select>
// //         </div>

// //         {/* VENDOR PO DETAILS */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
// //           <div>
// //             <label className="block text-sm font-semibold mb-1">Vendor PO No</label>
// //             <input
// //               type="text"
// //               className="border rounded p-2 w-full"
// //               placeholder="Enter Vendor PO Number"
// //               value={vendorPoNo}
// //               onChange={e => setVendorPoNo(e.target.value)}
// //             />
// //           </div>
// //           <div>
// //             <label className="block text-sm font-semibold mb-1">Vendor PO Date</label>
// //             <input
// //               type="date"
// //               className="border rounded p-2 w-full"
// //               value={vendorPoDate}
// //               onChange={e => setVendorPoDate(e.target.value)}
// //             />
// //           </div>
// //         </div>

// //         {/* ITEMS */}
// //         <div className="space-y-4">
// //           {items.map((item, idx) => {
// //             // ✅ FIX #5: Derive product for price + stock display
// //             const selectedProduct = products.find(p => p.id === item.product_id)
// //             const stock = item.product_id ? stockMap[item.product_id as number] : null

// //             return (
// //               <div key={idx} className="border rounded-lg p-4 bg-gray-50">
// //                 <div className="grid grid-cols-1 md:grid-cols-6 gap-4">

// //                   {/* Product dropdown + stock badges + price badge */}
// //                   <div>
// //                     <label className="text-sm font-medium">Product</label>
// //                     <select
// //                       className="border p-2 rounded w-full"
// //                       value={item.product_id}
// //                       onChange={e => updateItem(idx, "product_id", Number(e.target.value))}
// //                     >
// //                       <option value="">Select</option>
// //                       {products.map(p => (
// //                         <option key={p.id} value={p.id}>{p.product}</option>
// //                       ))}
// //                     </select>

// //                     {/* ✅ FIX #5: Product price badge */}
// //                     {selectedProduct && (
// //                       <div className="mt-1">
// //                         <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium">
// //                           ₹ {selectedProduct.selling_price.toFixed(2)}
// //                         </span>
// //                       </div>
// //                     )}

// //                     {/* ✅ FIX #1 + #2 (Upgrade #1): Stock badges */}
// //                     {item.product_id && stock && (
// //                       <div className="mt-2 flex gap-1 flex-wrap text-xs">
// //                         <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
// //                           Avl: {stock.available_qty}
// //                         </span>
// //                         <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded">
// //                           Res: {stock.reserved_qty}
// //                         </span>
// //                         <span className="bg-red-100 text-red-700 px-2 py-1 rounded">
// //                           Restr: {stock.restricted_qty}
// //                         </span>
// //                       </div>
// //                     )}
// //                   </div>

// //                   <div>
// //                     <label className="text-sm">Box Qty</label>
// //                     <input
// //                       type="number"
// //                       className="border p-2 rounded w-full"
// //                       value={item.box_qty}
// //                       onChange={e => updateItem(idx, "box_qty", Number(e.target.value))}
// //                     />
// //                   </div>

// //                   <div>
// //                     <label className="text-sm">PCS Qty</label>
// //                     <input
// //                       type="number"
// //                       className="border p-2 rounded w-full"
// //                       value={item.pcs_qty}
// //                       onChange={e => updateItem(idx, "pcs_qty", Number(e.target.value))}
// //                     />
// //                   </div>

// //                   <div>
// //                     <label className="text-sm">PCS / Box</label>
// //                     <input
// //                       type="number"
// //                       className="border p-2 rounded w-full"
// //                       value={item.pcs_per_box}
// //                       onChange={e => updateItem(idx, "pcs_per_box", Number(e.target.value))}
// //                     />
// //                   </div>

// //                   <div>
// //                     <label className="text-sm">Total Qty</label>
// //                     <input
// //                       disabled
// //                       className="border p-2 rounded w-full bg-gray-100"
// //                       value={item.quantity}
// //                     />
// //                   </div>

// //                   <div>
// //                     <label className="text-sm">Discount %</label>
// //                     <input
// //                       type="number"
// //                       className="border p-2 rounded w-full"
// //                       value={item.discount_percent}
// //                       onChange={e => updateItem(idx, "discount_percent", Number(e.target.value))}
// //                     />
// //                   </div>
// //                 </div>

// //                 {items.length > 1 && (
// //                   <button
// //                     onClick={() => removeItem(idx)}
// //                     className="text-red-600 text-sm mt-2 flex items-center gap-1"
// //                   >
// //                     <Trash2 size={14} /> Remove Item
// //                   </button>
// //                 )}
// //               </div>
// //             )
// //           })}

// //           <button onClick={addItem} className="text-indigo-600 text-sm flex gap-1 items-center">
// //             <Plus size={14} /> Add Item
// //           </button>
// //         </div>

// //         {/* TOTALS */}
// //         <div className="mt-6 text-right">
// //           <p>Subtotal: ₹{t.subtotal.toFixed(2)}</p>
// //           <p className="text-red-600">Discount: − ₹{t.discount.toFixed(2)}</p>
// //           <p>Taxable Amount: ₹{t.taxable.toFixed(2)}</p>
// //           <p>CGST: ₹{t.cgst.toFixed(2)}</p>
// //           <p>SGST: ₹{t.sgst.toFixed(2)}</p>
// //           <p className="font-bold text-lg">Total: ₹{t.total.toFixed(2)}</p>
// //         </div>

// //         <button
// //           onClick={createOrder}
// //           className="bg-green-600 text-white px-6 py-2 rounded mt-4 hover:bg-green-700 transition"
// //         >
// //           Create Order
// //         </button>
// //       </div>

// //       {/* ================= SALES ORDER LIST ================= */}
// //       <div className="bg-white rounded-xl shadow-sm border border-gray-200">

// //         <div className="flex justify-between items-center mb-4 p-4">
// //           <h2 className="text-2xl font-bold text-indigo-700">Sales Orders List</h2>
// //         </div>

// //         {/* FILTER BAR */}
// //         <div className="bg-white rounded-xl shadow p-4 flex gap-3 items-center mb-4">
// //           <input
// //             placeholder="Search SO / Customer..."
// //             className="border rounded px-3 py-2 w-64"
// //             value={search}
// //             onChange={e => {
// //               setSearch(e.target.value)
// //               setCurrentPage(1)
// //             }}
// //           />

// //           <select
// //             className="border rounded px-3 py-2"
// //             value={statusFilter}
// //             onChange={e => {
// //               setStatusFilter(e.target.value)
// //               setCurrentPage(1)
// //             }}
// //           >
// //             <option value="ALL">All Status</option>
// //             <option value="DRAFT">DRAFT</option>
// //             <option value="RELEASED">RELEASED</option>
// //             <option value="APPROVED">APPROVED</option>
// //             <option value="STOCK DELIVERED">STOCK DELIVERED</option>
// //             <option value="PAID">PAID</option>
// //             <option value="CLOSED">CLOSED</option>
// //           </select>

// //           <button
// //             onClick={() => setSortOrder(prev => prev === "asc" ? "desc" : "asc")}
// //             className="border px-3 py-2 rounded"
// //           >
// //             Sort Date {sortOrder === "asc" ? "↑" : "↓"}
// //           </button>
// //         </div>

// //         {/* TABLE + PAGINATION */}
// //         {(() => {
// //           const filteredOrders = orders.filter(o => {
// //             const matchesSearch =
// //               o.customer_name?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
// //               String(o.id).includes(debouncedSearch)
// //             const matchesStatus = statusFilter === "ALL" || o.status === statusFilter
// //             return matchesSearch && matchesStatus
// //           })

// //           const sortedOrders = [...filteredOrders].sort((a, b) => {
// //             const dateA = new Date(a.order_date).getTime()
// //             const dateB = new Date(b.order_date).getTime()
// //             return sortOrder === "asc" ? dateA - dateB : dateB - dateA
// //           })

// //           const totalPages = Math.ceil(sortedOrders.length / pageSize)

// //           const paginatedOrders = sortedOrders.slice(
// //             (currentPage - 1) * pageSize,
// //             currentPage * pageSize
// //           )

// //           return (
// //             <>
// //               <table className="w-full table-fixed text-sm text-gray-700">
// //                 <thead className="bg-indigo-600 text-white">
// //                   <tr>
// //                     <th className="px-6 py-3 w-16 text-left">ID</th>
// //                     <th className="px-6 py-3 w-1/4 text-left">Customer</th>
// //                     <th className="px-6 py-3 w-1/4 text-left">Date</th>
// //                     <th className="px-6 py-3 w-32 text-right">Amount</th>
// //                     <th className="px-6 py-3 w-32 text-center">Status</th>
// //                     <th className="px-6 py-3 w-20 text-center">Actions</th>
// //                   </tr>
// //                 </thead>
// //                 <tbody>
// //                   {paginatedOrders.map(o => (
// //                     <tr key={o.id} className="border-b hover:bg-gray-50 transition">
// //                       <td className="px-6 py-4">{o.id}</td>
// //                       <td className="px-6 py-4 truncate">{o.customer_name}</td>
// //                       <td className="px-6 py-4">
// //                         {new Date(o.order_date).toLocaleString("en-IN")}
// //                       </td>
// //                       <td className="px-6 py-4 text-right font-semibold">
// //                         ₹{o.grand_total?.toFixed(2)}
// //                       </td>
// //                       <td className="px-6 py-4 text-center">
// //                         <StatusBadge status={o.status} />
// //                       </td>
// //                       <td className="px-6 py-4">
// //                         <div className="flex items-center justify-center">
// //                           <button
// //                             onClick={() => navigate(`/orders/${o.id}`)}
// //                             className="p-2 rounded-md hover:bg-indigo-100 transition"
// //                           >
// //                             <Eye size={18} className="text-indigo-600" />
// //                           </button>
// //                         </div>
// //                       </td>
// //                     </tr>
// //                   ))}
// //                 </tbody>
// //               </table>

// //               {/* PAGINATION */}
        
// //               <div className="flex justify-between items-center p-4">
// //                 <span>Page {currentPage} of {totalPages || 1}</span>
// //                 <div className="flex gap-2">
// //                   <button
// //                     disabled={currentPage === 1}
// //                     onClick={() => setCurrentPage(prev => prev - 1)}
// //                     className="px-3 py-1 border rounded disabled:opacity-50"
// //                   >
// //                     Prev
// //                   </button>
// //                   <button
// //                     disabled={currentPage === totalPages || totalPages === 0}
// //                     onClick={() => setCurrentPage(prev => prev + 1)}
// //                     className="px-3 py-1 rounded bg-indigo-600 text-white disabled:opacity-50 disabled:bg-gray-300"
// //                   >
// //                     Next
// //                   </button>
// //                 </div>
// //               </div>
// //             </>
// //           )
// //         })()}
// //       </div>
// //     </div>
// //   )
// // }



// // before workflow change 


// // "use client"

// // import { useEffect, useState } from "react"
// // import { useNavigate } from "react-router-dom"
// // import { api } from "../lib/api"
// // import { Plus, Trash2, Eye, ShoppingCart, ChevronDown, Package, AlertTriangle } from "lucide-react"
// // import toast from "react-hot-toast"
// // import StatusBadge from "@/components/common/StatusBadge"

// // /* ================= TYPES ================= */

// // interface Product {
// //   id: number
// //   product: string
// //   selling_price: number
// //   gst: number
// //   pcs_per_box?: number
// //   box_per_crate?: number
// //   uom?: string
// //   moq?: number
// // }

// // const UOM_MAP: Record<string, number> = { PCS: 1, BOX: 3, CRATE: 4 }

// // interface Customer {
// //   id: number
// //   name: string
// //   beat_id?: number
// //   phone?: string
// //   email?: string
// //   gst_no?: string
// //   credit_limit?: number
// //   outstanding_amount?: number
// //   payment_term_name?: string
// //   payment_term_days?: number
// //   payment_term_id?: number
// //   address?: string
// //   city?: string
// //   pincode?: string
// // }

// // interface OrderItem {
// //   product_id: number | ""
// //   qty: number
// //   uom_id: number
// //   pcs_per_box: number
// //   box_per_crate: number
// //   pcs_price: number
// //   box_price: number
// //   crate_price: number
// //   gst: number
// //   discount_percent: number
// //   amount: number
// //   base_qty: number
// //   subtotal: number
// //   gst_amount: number
// //   discount_amount: number
// // }

// // function calcItem(item: OrderItem, qty: number, uom_id: number, discount_percent?: number): OrderItem {
// //   const disc = discount_percent !== undefined ? discount_percent : item.discount_percent
// //   let unitPrice = item.pcs_price
// //   let actualPCS = qty
// //   if (uom_id === 3) {
// //     unitPrice = item.box_price
// //     actualPCS = qty * item.pcs_per_box
// //   } else if (uom_id === 4) {
// //     unitPrice = item.crate_price
// //     actualPCS = qty * item.pcs_per_box * item.box_per_crate
// //   }
// //   const base = unitPrice * qty
// //   const discountAmt = (base * (disc || 0)) / 100
// //   const taxableAmt = base - discountAmt
// //   const gstAmt = (taxableAmt * item.gst) / 100
// //   return {
// //     ...item,
// //     qty,
// //     uom_id,
// //     discount_percent: disc,
// //     amount: taxableAmt + gstAmt,
// //     base_qty: actualPCS,
// //     subtotal: base,
// //     gst_amount: gstAmt,
// //     discount_amount: discountAmt,
// //   }
// // }

// // interface Beat {
// //   id: number
// //   beat_name: string
// // }

// // interface StockEntry {
// //   product_id: number
// //   available_qty: number
// //   reserved_qty: number
// //   restricted_qty: number
// // }

// // interface Order {
// //   id: number
// //   customer_name: string
// //   order_date: string
// //   grand_total: number
// //   status: string
// //   customer_po_no?: string
// // }

// // /* ================= PAGE ================= */

// // export default function OrdersPage() {
// //   const navigate = useNavigate()

// //   const [products, setProducts] = useState<Product[]>([])
// //   const [customers, setCustomers] = useState<Customer[]>([])
// //   const [orders, setOrders] = useState<Order[]>([])
// //   const [stockMap, setStockMap] = useState<Record<number, StockEntry>>({})
// //   const [loading, setLoading] = useState(true)

// //   const [customerId, setCustomerId] = useState<number | "">("")
// //   const [orderDate, setOrderDate] = useState("")
// //   const [vendorPoNo, setVendorPoNo] = useState("")
// //   const [vendorPoDate, setVendorPoDate] = useState("")

// //   const [beats, setBeats] = useState<Beat[]>([])
// //   const [beatId, setBeatId] = useState<number | "">("")

// //   const blankItem = (): OrderItem => ({
// //     product_id: "", qty: 0, uom_id: 1,
// //     pcs_per_box: 1, box_per_crate: 1,
// //     pcs_price: 0, box_price: 0, crate_price: 0,
// //     gst: 0, discount_percent: 0,
// //     amount: 0, base_qty: 0, subtotal: 0,
// //     gst_amount: 0, discount_amount: 0,
// //   })

// //   const [items, setItems] = useState<OrderItem[]>([blankItem()])

// //   const [submitting, setSubmitting] = useState(false)

// //   const [search, setSearch] = useState("")
// //   const [statusFilter, setStatusFilter] = useState("ALL")
// //   const [debouncedSearch, setDebouncedSearch] = useState("")
// //   const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
// //   const [currentPage, setCurrentPage] = useState(1)
// //   const pageSize = 10

// //   /* ================= LOAD DATA ================= */

// //   useEffect(() => {
// //     loadData()
// //     setOrderDate(new Date().toISOString().slice(0, 16))
// //   }, [])

// //   const loadData = async () => {
// //     const [p, c, o, b, s] = await Promise.all([
// //       api.get("/products/"),
// //       api.get("/customers/"),
// //       api.get("/orders/"),
// //       api.get("/beats/"),
// //       api.get("/stock/"),
// //     ])

// //     setProducts(p.data || [])
// //     setCustomers(c.data || [])
// //     setOrders(o.data || [])
// //     setBeats(b.data || [])

// //     const stockLookup: Record<number, StockEntry> = {}
// //     ;(s.data || []).forEach((row: StockEntry) => {
// //       stockLookup[row.product_id] = row
// //     })
// //     setStockMap(stockLookup)

// //     setLoading(false)
// //   }

// //   useEffect(() => {
// //     const timer = setTimeout(() => {
// //       setDebouncedSearch(search)
// //     }, 400)
// //     return () => clearTimeout(timer)
// //   }, [search])

// //   /* ================= DERIVED CUSTOMER ================= */

// //   const selectedCustomer = customers.find(c => c.id === customerId)

// //   useEffect(() => {
// //     if (!customerId) {
// //       setBeatId("")
// //       return
// //     }
// //     const customer = customers.find(c => c.id === customerId)
// //     if (customer?.beat_id) {
// //       setBeatId(customer.beat_id)
// //     } else {
// //       setBeatId("")
// //     }
// //   }, [customerId, customers])

// //   /* ================= ITEMS ================= */

// //   const addItem = () => setItems(prev => [...prev, blankItem()])

// //   const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i))

// //   const onProductSelect = (index: number, productId: number) => {
// //     const product = products.find(p => p.id === productId)
// //     if (!product) return
// //     const alreadyExists = items.some((it, i) => i !== index && it.product_id === productId)
// //     if (alreadyExists) { toast.error("This product is already added."); return }
// //     const pcsPerBox = product.pcs_per_box || 1
// //     const boxPerCrate = product.box_per_crate || 1
// //     const updated: OrderItem = {
// //       ...blankItem(),
// //       product_id: product.id,
// //       pcs_per_box: pcsPerBox,
// //       box_per_crate: boxPerCrate,
// //       pcs_price: product.selling_price,
// //       box_price: product.selling_price * pcsPerBox,
// //       crate_price: product.selling_price * pcsPerBox * boxPerCrate,
// //       gst: product.gst,
// //       uom_id: (product.uom && UOM_MAP[product.uom]) || 1,
// //     }
// //     const copy = [...items]
// //     copy[index] = updated
// //     setItems(copy)
// //   }

// //   const updateItem = (index: number, qty: number, uom_id: number) => {
// //     setItems(prev => {
// //       const copy = [...prev]
// //       if (!copy[index].product_id) return copy
// //       copy[index] = calcItem(copy[index], qty, uom_id)
// //       return copy
// //     })
// //   }

// //   const updateDiscount = (index: number, discount_percent: number) => {
// //     setItems(prev => {
// //       const copy = [...prev]
// //       if (!copy[index].product_id) return copy
// //       copy[index] = calcItem(copy[index], copy[index].qty, copy[index].uom_id, discount_percent)
// //       return copy
// //     })
// //   }

// //   /* ================= TOTALS ================= */

// //   const subtotal   = items.reduce((s, i) => s + i.subtotal, 0)
// //   const discount    = items.reduce((s, i) => s + i.discount_amount, 0)
// //   const taxable     = subtotal - discount
// //   const totalGst    = items.reduce((s, i) => s + i.gst_amount, 0)
// //   const cgst        = totalGst / 2
// //   const sgst        = totalGst / 2
// //   const total       = taxable + totalGst
// //   const t = { subtotal, discount, taxable, cgst, sgst, total }

// //   const lineCount = items.filter(i => i.product_id && i.qty > 0).length
// //   const totalBasePCS = items.reduce((s, i) => s + i.base_qty, 0)
// //   const creditExceeded =
// //     !!selectedCustomer?.credit_limit &&
// //     (selectedCustomer.outstanding_amount ?? 0) > selectedCustomer.credit_limit

// //   /* ================= CREATE ORDER ================= */

// //   const createOrder = async () => {
// //     if (!customerId) return toast.error("Select customer")
// //     if (!beatId) return toast.error("Select beat")

// //     if (creditExceeded) {
// //       toast.error("Customer credit limit exceeded. Order cannot be placed.")
// //       return
// //     }

// //     const validItems = items.filter(i => i.product_id && i.qty > 0)
// //     if (!validItems.length) return toast.error("Add at least one item with quantity")

// //     const productIds = validItems.map(i => i.product_id)
// //     if (new Set(productIds).size !== productIds.length) {
// //       toast.error("Duplicate products are not allowed. Please merge rows.")
// //       return
// //     }

// //     for (const item of validItems) {
// //       const p = products.find(x => x.id === item.product_id)
// //       if (p?.moq && item.base_qty < p.moq) {
// //         toast.error(`Qty for "${p.product}" is below MOQ of ${p.moq}`)
// //         return
// //       }
// //     }

// //     const payload = {
// //       customer_id: customerId,
// //       order_date: orderDate,
// //       status: "CREATED",
// //       beat_id: beatId,
// //       vendor_po_no: vendorPoNo || null,
// //       vendor_po_date: vendorPoDate || null,
// //       payment_term_id: selectedCustomer?.payment_term_id || null,
// //       items: validItems.map(i => {
// //         const p = products.find(x => x.id === i.product_id)!
// //         // Convert the selected UOM back into box/pcs quantities for the backend
// //         const boxQty = i.uom_id === 3 ? i.qty : i.uom_id === 4 ? i.qty * i.box_per_crate : 0
// //         const pcsQty = i.uom_id === 1 ? i.qty : 0
// //         return {
// //           product_id: i.product_id,
// //           uom_id: i.uom_id,
// //           qty: i.qty,
// //           box_qty: boxQty,
// //           pcs_qty: pcsQty,
// //           pcs_per_box: i.pcs_per_box,
// //           box_per_crate: i.box_per_crate,
// //           price: p.selling_price,
// //           discount_percent: i.discount_percent,
// //           cgst_percent: p.gst / 2,
// //           sgst_percent: p.gst / 2,
// //         }
// //       }),
// //     }

// //     try {
// //       setSubmitting(true)
// //       await api.post("/orders/", payload)
// //       await loadData()
// //       toast.success("Order created successfully")
// //       setItems([blankItem()])
// //       setCustomerId("")
// //       setBeatId("")
// //       setVendorPoNo("")
// //       setVendorPoDate("")
// //     } catch (err: any) {
// //       toast.error(err?.response?.data?.detail || "Failed to create sales order")
// //     } finally {
// //       setSubmitting(false)
// //     }
// //   }

// //   /* ================= LIST DERIVED ================= */

// //   const filteredOrders = orders.filter(o => {
// //     const matchesSearch =
// //       o.customer_name?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
// //       String(o.id).includes(debouncedSearch)
// //     const matchesStatus = statusFilter === "ALL" || o.status === statusFilter
// //     return matchesSearch && matchesStatus
// //   })

// //   const sortedOrders = [...filteredOrders].sort((a, b) => {
// //     const dateA = new Date(a.order_date).getTime()
// //     const dateB = new Date(b.order_date).getTime()
// //     return sortOrder === "asc" ? dateA - dateB : dateB - dateA
// //   })

// //   const totalPages = Math.ceil(sortedOrders.length / pageSize) || 1
// //   const paginatedOrders = sortedOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize)

// //   if (loading) {
// //     return (
// //       <div className="cso-root">
// //         <div className="empty-state">
// //           <Package size={40} strokeWidth={1} color="#c7d2fe" />
// //           <div className="empty-state-text">Loading…</div>
// //         </div>
// //       </div>
// //     )
// //   }

// //   /* ================= UI ================= */

// //   return (
// //     <>
// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
// //         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

// //         :root {
// //           --indigo: #4338ca;
// //           --indigo-light: #6366f1;
// //           --indigo-xlight: #e0e7ff;
// //           --indigo-bg: #eef2ff;
// //           --indigo-border: #c7d2fe;
// //           --indigo-dark: #3730a3;
// //         }

// //         .cso-root {
// //           font-family: 'DM Sans', sans-serif;
// //           background: #f5f5f8;
// //           min-height: 100vh;
// //           padding: 36px 32px 64px;
// //           color: #1a1a2e;
// //         }
// //         .cso-page-header {
// //           display: flex;
// //           align-items: flex-start;
// //           justify-content: space-between;
// //           margin-bottom: 24px;
// //           flex-wrap: wrap;
// //           gap: 16px;
// //         }
// //         .cso-eyebrow {
// //           font-size: 10px;
// //           font-weight: 700;
// //           letter-spacing: 0.14em;
// //           text-transform: uppercase;
// //           color: var(--indigo);
// //           margin-bottom: 5px;
// //         }
// //         .cso-title {
// //           font-size: 26px;
// //           font-weight: 700;
// //           letter-spacing: -0.6px;
// //           line-height: 1;
// //         }
// //         .cso-card {
// //           background: #fff;
// //           border: 1.5px solid #e0e0ef;
// //           border-radius: 14px;
// //           overflow: hidden;
// //           margin-bottom: 16px;
// //           box-shadow: 0 2px 8px rgba(67,56,202,0.06);
// //         }
// //         .cso-card-header {
// //           display: flex;
// //           align-items: center;
// //           justify-content: space-between;
// //           padding: 13px 20px;
// //           border-bottom: 1px solid #ededf7;
// //           background: #f8f8fc;
// //         }
// //         .cso-card-label {
// //           font-size: 10px;
// //           font-weight: 700;
// //           letter-spacing: 0.12em;
// //           text-transform: uppercase;
// //           color: #aaa;
// //         }
// //         .cso-body { padding: 20px 22px; }
// //         .cso-grid-2 {
// //           display: grid;
// //           grid-template-columns: 1fr 1fr;
// //           gap: 18px;
// //         }
// //         @media (max-width: 720px) { .cso-grid-2 { grid-template-columns: 1fr; } }
// //         .field-label {
// //           font-size: 11px;
// //           font-weight: 700;
// //           letter-spacing: 0.04em;
// //           text-transform: uppercase;
// //           color: #999;
// //           margin-bottom: 6px;
// //           display: block;
// //         }
// //         .field-label .req { color: #e53e3e; }
// //         .cso-select-wrap { position: relative; }
// //         .cso-select, .cso-input {
// //           width: 100%;
// //           appearance: none;
// //           border: 1.5px solid #d0d0e8;
// //           border-radius: 9px;
// //           padding: 11px 14px;
// //           font-size: 14px;
// //           font-family: 'DM Sans', sans-serif;
// //           font-weight: 500;
// //           background: #f8f8fc;
// //           cursor: pointer;
// //           outline: none;
// //           transition: border-color 0.15s, background 0.15s;
// //           color: #1a1a2e;
// //         }
// //         .cso-input { cursor: text; }
// //         .cso-select { padding-right: 40px; }
// //         .cso-select:focus, .cso-input:focus { border-color: var(--indigo); background: #fff; }
// //         .cso-select-icon {
// //           position: absolute; right: 13px; top: 50%;
// //           transform: translateY(-50%);
// //           pointer-events: none; color: #aaa;
// //         }
// //         /* ── CUSTOMER DETAIL PANEL ── */
// //         .customer-panel {
// //           margin-top: 16px;
// //           background: var(--indigo-bg);
// //           border: 1px solid var(--indigo-border);
// //           border-radius: 12px;
// //           padding: 16px 18px;
// //         }
// //         .customer-panel-title {
// //           font-size: 10px;
// //           font-weight: 700;
// //           letter-spacing: 0.1em;
// //           text-transform: uppercase;
// //           color: var(--indigo);
// //           margin-bottom: 10px;
// //         }
// //         .customer-panel-grid {
// //           display: grid;
// //           grid-template-columns: repeat(2, 1fr);
// //           gap: 6px 20px;
// //           font-size: 13px;
// //         }
// //         @media (max-width: 720px) { .customer-panel-grid { grid-template-columns: 1fr; } }
// //         .customer-panel-row { display: flex; gap: 6px; }
// //         .customer-panel-key { color: #888; font-weight: 600; white-space: nowrap; }
// //         .customer-panel-val { color: #1a1a2e; font-weight: 500; }
// //         .credit-value { font-family: 'JetBrains Mono', monospace; font-weight: 700; }
// //         .credit-warning {
// //           margin-top: 10px;
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 6px;
// //           background: #fff0f0;
// //           color: #c0392b;
// //           border: 1px solid #f5c6c6;
// //           padding: 5px 12px;
// //           border-radius: 20px;
// //           font-size: 12px;
// //           font-weight: 700;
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
// //         .btn:hover  { opacity: 0.88; }
// //         .btn:active { transform: scale(0.97); }
// //         .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
// //         .btn-add {
// //           background: var(--indigo); color: #fff;
// //           box-shadow: 0 2px 8px rgba(67,56,202,0.28);
// //         }
// //         .btn-confirm {
// //           background: #1a1a2e; color: #fff;
// //           box-shadow: 0 2px 10px rgba(0,0,0,0.15);
// //           padding: 12px 28px; font-size: 14px;
// //         }
// //         .btn-confirm:not(:disabled):hover { background: var(--indigo); opacity: 1; }
// //         .btn-outline {
// //           background: #fff;
// //           color: #444;
// //           border: 1.5px solid #d0d0e8;
// //         }
// //         .btn-outline:hover { border-color: var(--indigo); color: var(--indigo); opacity: 1; }
// //         /* ── TABLE ── */
// //         .cso-table-wrap { overflow-x: auto; }
// //         .cso-table { width: 100%; border-collapse: collapse; font-size: 13px; }
// //         .cso-table thead th {
// //           background: #f8f8fc;
// //           padding: 9px 14px;
// //           font-size: 10px;
// //           font-weight: 700;
// //           letter-spacing: 0.1em;
// //           text-transform: uppercase;
// //           color: #b0adc4;
// //           border-bottom: 1px solid #ededf7;
// //           white-space: nowrap;
// //           text-align: left;
// //         }
// //         .cso-table thead th.r { text-align: right; }
// //         .cso-table thead th.c { text-align: center; }
// //         .cso-table tbody tr { border-bottom: 1px solid #f3f2f9; transition: background 0.1s; }
// //         .cso-table tbody tr:last-child { border-bottom: none; }
// //         .cso-table tbody tr:hover { background: #f9f9fd; }
// //         .cso-table tbody td { padding: 10px 14px; vertical-align: middle; }
// //         .cso-product-select {
// //           width: 100%; min-width: 180px;
// //           appearance: none;
// //           border: 1.5px solid #d0d0e8;
// //           border-radius: 7px;
// //           padding: 7px 10px;
// //           font-size: 13px;
// //           font-family: 'DM Sans', sans-serif;
// //           font-weight: 500;
// //           background: #fff;
// //           cursor: pointer; outline: none;
// //           color: #1a1a2e;
// //           transition: border-color 0.15s;
// //         }
// //         .cso-product-select:focus { border-color: var(--indigo); }
// //         .cso-product-select.empty { color: #bbb; }
// //         .price-badge {
// //           display: inline-block;
// //           margin-top: 6px;
// //           background: var(--indigo-bg);
// //           color: var(--indigo);
// //           border: 1px solid var(--indigo-border);
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 11px; font-weight: 700;
// //           padding: 2px 8px; border-radius: 5px;
// //         }
// //         .stock-badges { display: flex; gap: 4px; flex-wrap: wrap; justify-content: center; }
// //         .ratio-badge {
// //           display: inline-flex; align-items: center; justify-content: center;
// //           background: #f3f3f9; border: 1px solid #e0e0ef; border-radius: 6px;
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 11px; font-weight: 600; color: #888;
// //           padding: 3px 9px; min-width: 32px;
// //         }
// //         .ratio-badge.empty { color: #ccc; background: transparent; border-color: transparent; }
// //         .price-cell {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 12px; color: #666; text-align: right;
// //         }
// //         .cso-uom-select {
// //           appearance: none;
// //           border: 1.5px solid #d0d0e8;
// //           border-radius: 7px;
// //           padding: 6px 10px;
// //           font-size: 12px;
// //           font-family: 'JetBrains Mono', monospace;
// //           font-weight: 700;
// //           background: #fff;
// //           cursor: pointer; outline: none;
// //           transition: border-color 0.15s, background 0.15s;
// //         }
// //         .cso-uom-select:disabled { cursor: not-allowed; opacity: 0.5; }
// //         .cso-uom-select.pcs   { background: var(--indigo-bg); color: var(--indigo); border-color: var(--indigo-border); }
// //         .cso-uom-select.box   { background: #fff7e6; color: #b35d00; border-color: #f5dfa0; }
// //         .cso-uom-select.crate { background: #f5eeff; color: #6e30b8; border-color: #d9bff5; }
// //         .gst-tag {
// //           display: inline-block;
// //           background: #f3f3f9; border: 1px solid #e0e0ef; border-radius: 5px;
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 11px; color: #888; padding: 2px 6px; font-weight: 600;
// //         }
// //         .moq-tag {
// //           font-size: 10px; color: #b35d00; background: #fff7e6;
// //           border-radius: 4px; padding: 2px 5px; margin-top: 3px;
// //           display: inline-block; font-weight: 700;
// //         }
// //         .discount-amt {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 10px; color: #e53e3e;
// //           margin-top: 2px; display: block;
// //           font-weight: 600;
// //         }
// //         .base-pcs-cell {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 12px; font-weight: 600; text-align: center;
// //         }
// //         .base-pcs-zero  { color: #ddd; }
// //         .base-pcs-pcs   { color: var(--indigo); }
// //         .base-pcs-box   { color: #b35d00; }
// //         .base-pcs-crate { color: #6e30b8; }
// //         .stock-tag {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 10px; font-weight: 700;
// //           padding: 2px 7px; border-radius: 4px;
// //         }
// //         .stock-tag.avl  { background: #e8f9ee; color: #1a8a4a; }
// //         .stock-tag.res  { background: #fff7e6; color: #b35d00; }
// //         .stock-tag.restr{ background: #fff0f0; color: #c0392b; }
// //         .cso-qty-input {
// //           border: 1.5px solid #d0d0e8;
// //           border-radius: 7px;
// //           padding: 6px 8px; width: 64px;
// //           text-align: center;
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 13px; font-weight: 600;
// //           outline: none; background: #fff;
// //           transition: border-color 0.15s;
// //           color: #1a1a2e;
// //         }
// //         .cso-qty-input:focus { border-color: var(--indigo); }
// //         .cso-qty-input:disabled { background: #f7f7f7; color: #999; }
// //         .cso-discount-wrap { position: relative; display: inline-flex; align-items: center; }
// //         .cso-discount-input {
// //           border: 1.5px solid #d0d0e8;
// //           border-radius: 7px;
// //           padding: 6px 22px 6px 8px;
// //           width: 64px;
// //           text-align: center;
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 13px; font-weight: 600;
// //           outline: none; background: #fff;
// //           transition: border-color 0.15s, background 0.15s;
// //           color: #1a1a2e;
// //         }
// //         .cso-discount-input:focus { border-color: #e53e3e; background: #fff5f5; }
// //         .cso-discount-pct {
// //           position: absolute; right: 7px;
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 11px; font-weight: 700;
// //           color: #aaa; pointer-events: none;
// //         }
// //         .total-qty-cell {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 13px; font-weight: 700;
// //           color: var(--indigo); text-align: center;
// //         }
// //         .del-btn {
// //           background: none; border: none; cursor: pointer;
// //           color: #ddd; padding: 5px; border-radius: 6px;
// //           transition: color 0.15s, background 0.15s;
// //           display: flex; align-items: center;
// //         }
// //         .del-btn:hover { color: #e53e3e; background: #fff0f0; }
// //         .dash { color: #d8d5df; }
// //         /* ── EMPTY STATE ── */
// //         .empty-state { text-align: center; padding: 52px 20px; }
// //         .empty-state-text { font-size: 14px; font-weight: 500; color: #c0bdc8; margin-top: 14px; }
// //         .empty-state-sub  { font-size: 12px; margin-top: 5px; color: #d8d5df; }
// //         /* ── FOOTER ── */
// //         .cso-footer-grid {
// //           display: grid;
// //           grid-template-columns: 1fr auto;
// //           gap: 24px;
// //           padding: 24px;
// //           align-items: start;
// //         }
// //         @media (max-width: 720px) { .cso-footer-grid { grid-template-columns: 1fr; } }
// //         .cso-stat-row { display: flex; gap: 28px; flex-wrap: wrap; margin-bottom: 14px; }
// //         .cso-stat { display: flex; flex-direction: column; gap: 3px; }
// //         .cso-stat-label {
// //           font-size: 9.5px; font-weight: 700;
// //           letter-spacing: 0.1em; text-transform: uppercase; color: #b0adc4;
// //         }
// //         .cso-stat-value {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 20px; font-weight: 700;
// //           color: #1a1a2e; letter-spacing: -0.4px; line-height: 1;
// //         }
// //         .cso-stat-value.indigo { color: var(--indigo); }
// //         .cso-stat-unit { font-size: 11px; font-family: 'DM Sans', sans-serif; color: #bbb; }
// //         .cso-footer-note { font-size: 11px; color: #c8c5cf; font-style: italic; }
// //         .cso-totals {
// //           min-width: 300px;
// //           background: #f8f8fc;
// //           border: 1.5px solid #e0e0ef;
// //           border-radius: 12px;
// //           overflow: hidden;
// //         }
// //         .cso-totals-header { padding: 11px 20px; border-bottom: 1px solid #ededf7; background: #f3f3f9; }
// //         .cso-totals-inner { padding: 18px 22px; }
// //         .totals-row { display: flex; align-items: center; justify-content: space-between; padding: 5px 0; font-size: 13px; }
// //         .totals-label { color: #777; font-weight: 500; }
// //         .totals-value { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; color: #1a1a2e; }
// //         .totals-value.red { color: #c0392b; }
// //         .totals-divider { border: none; border-top: 1.5px solid #e0e0ef; margin: 10px 0; }
// //         .totals-grand { display: flex; align-items: center; justify-content: space-between; padding-top: 8px; }
// //         .totals-grand-label { font-size: 15px; font-weight: 700; color: #1a1a2e; }
// //         .totals-grand-value {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 22px; font-weight: 700;
// //           color: var(--indigo); letter-spacing: -0.5px;
// //         }
// //         .cso-confirm-row { display: flex; justify-content: flex-end; padding: 0 24px 24px; }
// //         /* ── LIST FILTER BAR ── */
// //         .filter-bar {
// //           display: flex; gap: 10px; flex-wrap: wrap; align-items: center;
// //           padding: 16px 20px; border-bottom: 1px solid #ededf7;
// //         }
// //         .filter-bar .cso-input, .filter-bar .cso-select { width: auto; min-width: 200px; padding: 9px 12px; }
// //         .filter-bar .cso-select { padding-right: 32px; min-width: 160px; }
// //         .sort-btn {
// //           border: 1.5px solid #d0d0e8; background: #fff; border-radius: 9px;
// //           padding: 9px 14px; font-size: 13px; font-weight: 600; cursor: pointer;
// //           font-family: 'DM Sans', sans-serif; color: #444;
// //           transition: border-color 0.15s, color 0.15s;
// //         }
// //         .sort-btn:hover { border-color: var(--indigo); color: var(--indigo); }
// //         /* ── LIST TABLE ── */
// //         .list-table thead th { background: var(--indigo); color: #fff; }
// //         .amount-cell {
// //           font-family: 'JetBrains Mono', monospace;
// //           font-size: 13px; font-weight: 700; color: #1a1a2e; text-align: right;
// //         }
// //         .view-btn {
// //           background: var(--indigo-bg); border: 1px solid var(--indigo-border);
// //           color: var(--indigo); padding: 6px; border-radius: 7px;
// //           cursor: pointer; display: inline-flex; align-items: center;
// //           transition: background 0.15s;
// //         }
// //         .view-btn:hover { background: var(--indigo-xlight); }
// //         .pagination-row {
// //           display: flex; justify-content: space-between; align-items: center;
// //           padding: 14px 20px; font-size: 13px; color: #777;
// //         }
// //         .page-btn {
// //           border: 1.5px solid #d0d0e8; background: #fff; border-radius: 7px;
// //           padding: 6px 14px; font-size: 12px; font-weight: 700; cursor: pointer;
// //           transition: opacity 0.15s;
// //         }
// //         .page-btn:disabled { opacity: 0.4; cursor: not-allowed; }
// //         .page-btn.primary { background: var(--indigo); color: #fff; border-color: var(--indigo); }
// //       `}</style>

// //       <div className="cso-root">
// //         {/* ── PAGE HEADER ── */}
// //         <div className="cso-page-header">
// //           <div>
// //             <div className="cso-eyebrow">Sales · New SO</div>
// //             <div className="cso-title">Create Sales Order</div>
// //           </div>
// //         </div>

// //         {/* ── CUSTOMER & ORDER DETAILS CARD ── */}
// //         <div className="cso-card">
// //           <div className="cso-card-header">
// //             <span className="cso-card-label">Customer &amp; Order Details</span>
// //           </div>
// //           <div className="cso-body">
// //             <div className="cso-grid-2">
// //               <div>
// //                 <label className="field-label">Customer <span className="req">*</span></label>
// //                 <div className="cso-select-wrap">
// //                   <select
// //                     className="cso-select"
// //                     value={customerId}
// //                     onChange={e => setCustomerId(e.target.value ? Number(e.target.value) : "")}
// //                   >
// //                     <option value="">Select customer</option>
// //                     {customers.map(c => (
// //                       <option key={c.id} value={c.id}>{c.name}</option>
// //                     ))}
// //                   </select>
// //                   <span className="cso-select-icon"><ChevronDown size={14} /></span>
// //                 </div>
// //               </div>

// //               <div>
// //                 <label className="field-label">Sales Order Date</label>
// //                 <input
// //                   type="datetime-local"
// //                   className="cso-input"
// //                   value={orderDate}
// //                   onChange={e => setOrderDate(e.target.value)}
// //                 />
// //               </div>

// //               <div>
// //                 <label className="field-label">Beat <span className="req">*</span></label>
// //                 <div className="cso-select-wrap">
// //                   <select
// //                     className="cso-select"
// //                     value={beatId}
// //                     onChange={e => setBeatId(e.target.value ? Number(e.target.value) : "")}
// //                   >
// //                     <option value="">Select beat</option>
// //                     {beats.map(b => (
// //                       <option key={b.id} value={b.id}>{b.beat_name}</option>
// //                     ))}
// //                   </select>
// //                   <span className="cso-select-icon"><ChevronDown size={14} /></span>
// //                 </div>
// //               </div>

// //               <div />

// //               <div>
// //                 <label className="field-label">Vendor PO No</label>
// //                 <input
// //                   type="text"
// //                   className="cso-input"
// //                   placeholder="Enter vendor PO number"
// //                   value={vendorPoNo}
// //                   onChange={e => setVendorPoNo(e.target.value)}
// //                 />
// //               </div>

// //               <div>
// //                 <label className="field-label">Vendor PO Date</label>
// //                 <input
// //                   type="date"
// //                   className="cso-input"
// //                   value={vendorPoDate}
// //                   onChange={e => setVendorPoDate(e.target.value)}
// //                 />
// //               </div>
// //             </div>

// //             {selectedCustomer && (
// //               <div className="customer-panel">
// //                 <div className="customer-panel-title">Customer Details</div>
// //                 <div className="customer-panel-grid">
// //                   <div className="customer-panel-row">
// //                     <span className="customer-panel-key">Name:</span>
// //                     <span className="customer-panel-val">{selectedCustomer.name}</span>
// //                   </div>
// //                   {selectedCustomer.phone && (
// //                     <div className="customer-panel-row">
// //                       <span className="customer-panel-key">Phone:</span>
// //                       <span className="customer-panel-val">{selectedCustomer.phone}</span>
// //                     </div>
// //                   )}
// //                   {selectedCustomer.email && (
// //                     <div className="customer-panel-row">
// //                       <span className="customer-panel-key">Email:</span>
// //                       <span className="customer-panel-val">{selectedCustomer.email}</span>
// //                     </div>
// //                   )}
// //                   {selectedCustomer.gst_no && (
// //                     <div className="customer-panel-row">
// //                       <span className="customer-panel-key">GST:</span>
// //                       <span className="customer-panel-val">{selectedCustomer.gst_no}</span>
// //                     </div>
// //                   )}
// //                   {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
// //                     <div className="customer-panel-row">
// //                       <span className="customer-panel-key">Billing:</span>
// //                       <span className="customer-panel-val">
// //                         {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode].filter(Boolean).join(" – ")}
// //                       </span>
// //                     </div>
// //                   )}
// //                   {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
// //                     <div className="customer-panel-row">
// //                       <span className="customer-panel-key">Shipping:</span>
// //                       <span className="customer-panel-val">
// //                         {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode].filter(Boolean).join(" – ")}
// //                       </span>
// //                     </div>
// //                   )}
// //                   {selectedCustomer.payment_term_name && (
// //                     <div className="customer-panel-row">
// //                       <span className="customer-panel-key">Payment Term:</span>
// //                       <span className="customer-panel-val">
// //                         {selectedCustomer.payment_term_name}
// //                         {selectedCustomer.payment_term_days ? ` (${selectedCustomer.payment_term_days} days)` : ""}
// //                       </span>
// //                     </div>
// //                   )}
// //                   {typeof selectedCustomer.credit_limit === "number" && (
// //                     <>
// //                       <div className="customer-panel-row">
// //                         <span className="customer-panel-key">Credit Limit:</span>
// //                         <span className="customer-panel-val credit-value">₹{selectedCustomer.credit_limit}</span>
// //                       </div>
// //                       <div className="customer-panel-row">
// //                         <span className="customer-panel-key">Outstanding:</span>
// //                         <span className="customer-panel-val credit-value">₹{selectedCustomer.outstanding_amount ?? 0}</span>
// //                       </div>
// //                     </>
// //                   )}
// //                 </div>
// //                 {creditExceeded && (
// //                   <div className="credit-warning">
// //                     <AlertTriangle size={13} /> Credit limit exceeded
// //                   </div>
// //                 )}
// //               </div>
// //             )}
// //           </div>
// //         </div>

// //         {/* ── LINE ITEMS CARD ── */}
// //         <div className="cso-card">
// //           <div className="cso-card-header">
// //             <span className="cso-card-label">Line Items · {lineCount} line{lineCount !== 1 ? "s" : ""}</span>
// //             <button className="btn btn-add" onClick={addItem}>
// //               <Plus size={14} /> Add Item
// //             </button>
// //           </div>
// //           <div className="cso-table-wrap">
// //             <table className="cso-table">
// //               <thead>
// //                 <tr>
// //                   <th style={{ minWidth: 200 }}>Product</th>
// //                   <th className="c">Stock</th>
// //                   <th className="c">PCS / BOX</th>
// //                   <th className="c">BOX / CRATE</th>
// //                   <th className="r">Unit Price</th>
// //                   <th className="c">UOM</th>
// //                   <th className="c">GST%</th>
// //                   <th className="c">Discount%</th>
// //                   <th className="c">Qty</th>
// //                   <th className="c">Base PCS</th>
// //                   <th className="r">Amount (Est.)</th>
// //                   <th></th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {items.map((item, idx) => {
// //                   const p = products.find(x => x.id === item.product_id)
// //                   const stock = item.product_id ? stockMap[item.product_id as number] : null
// //                   const displayPrice =
// //                     item.uom_id === 3 ? item.box_price
// //                     : item.uom_id === 4 ? item.crate_price
// //                     : item.pcs_price
// //                   const uomSelectClass =
// //                     item.uom_id === 3 ? "box"
// //                     : item.uom_id === 4 ? "crate"
// //                     : "pcs"
// //                   const basePcsClass =
// //                     !item.base_qty ? "base-pcs-zero"
// //                     : item.uom_id === 3 ? "base-pcs-box"
// //                     : item.uom_id === 4 ? "base-pcs-crate"
// //                     : "base-pcs-pcs"
// //                   return (
// //                     <tr key={idx}>
// //                       {/* Product */}
// //                       <td>
// //                         <select
// //                           className={`cso-product-select${!item.product_id ? " empty" : ""}`}
// //                           value={item.product_id}
// //                           onChange={e => onProductSelect(idx, Number(e.target.value))}
// //                         >
// //                           <option value="">Select product…</option>
// //                           {products.map(p => (
// //                             <option key={p.id} value={p.id}>{p.product}</option>
// //                           ))}
// //                         </select>
// //                       </td>
// //                       {/* Stock */}
// //                       <td style={{ textAlign: "center" }}>
// //                         {item.product_id && stock ? (
// //                           <div className="stock-badges">
// //                             <span className="stock-tag avl">Avl {stock.available_qty}</span>
// //                             <span className="stock-tag res">Res {stock.reserved_qty}</span>
// //                             <span className="stock-tag restr">Restr {stock.restricted_qty}</span>
// //                           </div>
// //                         ) : <span className="dash">—</span>}
// //                       </td>
// //                       {/* PCS/BOX */}
// //                       <td style={{ textAlign: "center" }}>
// //                         <span className={`ratio-badge${!item.product_id ? " empty" : ""}`}>
// //                           {item.product_id ? item.pcs_per_box : "—"}
// //                         </span>
// //                       </td>
// //                       {/* BOX/CRATE */}
// //                       <td style={{ textAlign: "center" }}>
// //                         <span className={`ratio-badge${!item.product_id ? " empty" : ""}`}>
// //                           {item.product_id ? item.box_per_crate : "—"}
// //                         </span>
// //                       </td>
// //                       {/* Unit Price */}
// //                       <td className="price-cell">
// //                         {item.product_id ? `₹${displayPrice.toFixed(2)}` : <span className="dash">—</span>}
// //                       </td>
// //                       {/* UOM */}
// //                       <td style={{ textAlign: "center" }}>
// //                         <select
// //                           className={`cso-uom-select ${uomSelectClass}`}
// //                           value={item.uom_id}
// //                           disabled={!item.product_id}
// //                           onChange={e => updateItem(idx, item.qty, Number(e.target.value))}
// //                         >
// //                           <option value={1}>PCS</option>
// //                           <option value={3}>BOX</option>
// //                           <option value={4}>CRATE</option>
// //                         </select>
// //                       </td>
// //                       {/* GST */}
// //                       <td style={{ textAlign: "center" }}>
// //                         {item.product_id ? <span className="gst-tag">{item.gst}%</span> : <span className="dash">—</span>}
// //                       </td>
// //                       {/* Discount */}
// //                       <td style={{ textAlign: "center" }}>
// //                         <div className="cso-discount-wrap">
// //                           <input
// //                             type="number"
// //                             min="0"
// //                             max="100"
// //                             step="0.1"
// //                             className="cso-discount-input"
// //                             value={item.discount_percent || ""}
// //                             placeholder="0"
// //                             disabled={!item.product_id}
// //                             onChange={e => updateDiscount(idx, Math.min(100, Math.max(0, Number(e.target.value))))}
// //                           />
// //                           <span className="cso-discount-pct">%</span>
// //                         </div>
// //                         {item.discount_amount > 0 && (
// //                           <span className="discount-amt">−₹{item.discount_amount.toFixed(2)}</span>
// //                         )}
// //                       </td>
// //                       {/* Qty */}
// //                       <td style={{ textAlign: "center" }}>
// //                         <input
// //                           type="number"
// //                           min="0"
// //                           className="cso-qty-input"
// //                           value={item.qty || ""}
// //                           placeholder="0"
// //                           disabled={!item.product_id}
// //                           onChange={e => updateItem(idx, Number(e.target.value), item.uom_id)}
// //                         />
// //                         {p?.moq && p.moq > 1 && <div className="moq-tag">MOQ {p.moq}</div>}
// //                       </td>
// //                       {/* Base PCS */}
// //                       <td>
// //                         <span className={`base-pcs-cell ${basePcsClass}`}>
// //                           {item.product_id && item.base_qty > 0 ? `${item.base_qty} pcs` : <span className="dash">—</span>}
// //                         </span>
// //                       </td>
// //                       {/* Amount */}
// //                       <td className="amount-cell">
// //                         {item.qty > 0 ? `₹${item.amount.toFixed(2)}` : <span className="dash">—</span>}
// //                       </td>
// //                       {/* Delete */}
// //                       <td style={{ textAlign: "center" }}>
// //                         {items.length > 1 && (
// //                           <button className="del-btn" onClick={() => removeItem(idx)}>
// //                             <Trash2 size={15} />
// //                           </button>
// //                         )}
// //                       </td>
// //                     </tr>
// //                   )
// //                 })}
// //                 {items.length === 0 && (
// //                   <tr>
// //                     <td colSpan={12}>
// //                       <div className="empty-state">
// //                         <Package size={40} strokeWidth={1} color="#c7d2fe" />
// //                         <div className="empty-state-text">No products added yet</div>
// //                         <div className="empty-state-sub">Click "Add Item" to add line items</div>
// //                       </div>
// //                     </td>
// //                   </tr>
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>

// //         {/* ── FOOTER CARD ── */}
// //         <div className="cso-card">
// //           <div className="cso-footer-grid">
// //             <div>
// //               <div className="cso-stat-row">
// //                 <div className="cso-stat">
// //                   <span className="cso-stat-label">Est. Total</span>
// //                   <span className="cso-stat-value indigo">₹{t.total.toFixed(2)}</span>
// //                 </div>
// //                 <div className="cso-stat">
// //                   <span className="cso-stat-label">Total Discount</span>
// //                   <span className="cso-stat-value" style={{ color: t.discount > 0 ? "#c0392b" : "#ccc" }}>
// //                     {t.discount > 0 ? `−₹${t.discount.toFixed(2)}` : "₹0.00"}
// //                   </span>
// //                 </div>
// //                 <div className="cso-stat">
// //                   <span className="cso-stat-label">Total Base PCS</span>
// //                   <span className="cso-stat-value">{totalBasePCS}<span className="cso-stat-unit"> pcs</span></span>
// //                 </div>
// //                 <div className="cso-stat">
// //                   <span className="cso-stat-label">Line Items</span>
// //                   <span className="cso-stat-value">{lineCount}</span>
// //                 </div>
// //               </div>
// //               <div className="cso-footer-note">
// //                 * Estimated total — final amount recalculated by backend.
// //               </div>
// //             </div>

// //             <div className="cso-totals">
// //               <div className="cso-totals-header">
// //                 <span className="cso-card-label">Order Summary</span>
// //               </div>
// //               <div className="cso-totals-inner">
// //                 <div className="totals-row">
// //                   <span className="totals-label">Subtotal</span>
// //                   <span className="totals-value">₹{t.subtotal.toFixed(2)}</span>
// //                 </div>
// //                 <div className="totals-row">
// //                   <span className="totals-label">Discount</span>
// //                   <span className={`totals-value ${t.discount > 0 ? "red" : ""}`}>
// //                     {t.discount > 0 ? `− ₹${t.discount.toFixed(2)}` : "₹0.00"}
// //                   </span>
// //                 </div>
// //                 <div className="totals-row">
// //                   <span className="totals-label">Taxable Amount</span>
// //                   <span className="totals-value">₹{t.taxable.toFixed(2)}</span>
// //                 </div>
// //                 <div className="totals-row">
// //                   <span className="totals-label">CGST</span>
// //                   <span className="totals-value">₹{t.cgst.toFixed(2)}</span>
// //                 </div>
// //                 <div className="totals-row">
// //                   <span className="totals-label">SGST</span>
// //                   <span className="totals-value">₹{t.sgst.toFixed(2)}</span>
// //                 </div>
// //                 <hr className="totals-divider" />
// //                 <div className="totals-grand">
// //                   <span className="totals-grand-label">Total</span>
// //                   <span className="totals-grand-value">₹{t.total.toFixed(2)}</span>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>

// //           <div className="cso-confirm-row">
// //             <button
// //               className="btn btn-confirm"
// //               onClick={createOrder}
// //               disabled={submitting || lineCount === 0}
// //             >
// //               <ShoppingCart size={16} />
// //               {submitting ? "Processing…" : "Create Sales Order"}
// //             </button>
// //           </div>
// //         </div>

// //         {/* ── SALES ORDERS LIST CARD ── */}
// //         <div className="cso-card">
// //           <div className="cso-card-header">
// //             <span className="cso-card-label">Sales Orders · {sortedOrders.length} total</span>
// //           </div>

// //           <div className="filter-bar">
// //             <input
// //               placeholder="Search SO / Customer…"
// //               className="cso-input"
// //               value={search}
// //               onChange={e => {
// //                 setSearch(e.target.value)
// //                 setCurrentPage(1)
// //               }}
// //             />

// //             <div className="cso-select-wrap" style={{ display: "inline-block" }}>
// //               <select
// //                 className="cso-select"
// //                 value={statusFilter}
// //                 onChange={e => {
// //                   setStatusFilter(e.target.value)
// //                   setCurrentPage(1)
// //                 }}
// //               >
// //                 <option value="ALL">All Status</option>
// //                 <option value="DRAFT">DRAFT</option>
// //                 <option value="RELEASED">RELEASED</option>
// //                 <option value="APPROVED">APPROVED</option>
// //                 <option value="STOCK DELIVERED">STOCK DELIVERED</option>
// //                 <option value="PAID">PAID</option>
// //                 <option value="CLOSED">CLOSED</option>
// //               </select>
// //               <span className="cso-select-icon"><ChevronDown size={14} /></span>
// //             </div>

// //             <button className="sort-btn" onClick={() => setSortOrder(prev => (prev === "asc" ? "desc" : "asc"))}>
// //               Sort Date {sortOrder === "asc" ? "↑" : "↓"}
// //             </button>
// //           </div>

// //           <div className="cso-table-wrap">
// //             <table className="cso-table list-table">
// //               <thead>
// //                 <tr>
// //                   <th>ID</th>
// //                   <th>Customer</th>
// //                   <th>Date</th>
// //                   <th className="r">Amount</th>
// //                   <th className="c">Status</th>
// //                   <th className="c">Actions</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {paginatedOrders.map(o => (
// //                   <tr key={o.id}>
// //                     <td>{o.id}</td>
// //                     <td>{o.customer_name}</td>
// //                     <td>{new Date(o.order_date).toLocaleString("en-IN")}</td>
// //                     <td className="amount-cell">₹{o.grand_total?.toFixed(2)}</td>
// //                     <td style={{ textAlign: "center" }}>
// //                       <StatusBadge status={o.status} />
// //                     </td>
// //                     <td style={{ textAlign: "center" }}>
// //                       <button className="view-btn" onClick={() => navigate(`/orders/${o.id}`)}>
// //                         <Eye size={16} />
// //                       </button>
// //                     </td>
// //                   </tr>
// //                 ))}
// //                 {paginatedOrders.length === 0 && (
// //                   <tr>
// //                     <td colSpan={6}>
// //                       <div className="empty-state">
// //                         <Package size={40} strokeWidth={1} color="#c7d2fe" />
// //                         <div className="empty-state-text">No sales orders found</div>
// //                         <div className="empty-state-sub">Try adjusting your search or filters</div>
// //                       </div>
// //                     </td>
// //                   </tr>
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>

// //           <div className="pagination-row">
// //             <span>Page {currentPage} of {totalPages}</span>
// //             <div style={{ display: "flex", gap: 8 }}>
// //               <button
// //                 className="page-btn"
// //                 disabled={currentPage === 1}
// //                 onClick={() => setCurrentPage(prev => prev - 1)}
// //               >
// //                 Prev
// //               </button>
// //               <button
// //                 className="page-btn primary"
// //                 disabled={currentPage === totalPages || totalPages === 0}
// //                 onClick={() => setCurrentPage(prev => prev + 1)}
// //               >
// //                 Next
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   )
// // }






// // befoer scheme 




// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import { Plus, Trash2, Eye, ShoppingCart, ChevronDown, Package, AlertTriangle } from "lucide-react"
// import toast from "react-hot-toast"
// import StatusBadge from "@/components/common/StatusBadge"

// /* ================= TYPES ================= */

// interface Product {
//   id: number
//   product: string
//   selling_price: number
//   gst: number
//   pcs_per_box?: number
//   box_per_crate?: number
//   uom?: string
//   moq?: number
// }

// const UOM_MAP: Record<string, number> = { PCS: 1, BOX: 3, CRATE: 4 }

// interface Customer {
//   id: number
//   name: string
//   beat_id?: number
//   phone?: string
//   email?: string
//   gst_no?: string
//   credit_limit?: number
//   outstanding_amount?: number
//   payment_term_name?: string
//   payment_term_days?: number
//   payment_term_id?: number
//   address?: string
//   city?: string
//   pincode?: string
// }

// interface OrderItem {
//   product_id: number | ""
//   qty: number
//   uom_id: number
//   pcs_per_box: number
//   box_per_crate: number
//   pcs_price: number
//   box_price: number
//   crate_price: number
//   gst: number
//   discount_percent: number
//   amount: number
//   base_qty: number
//   subtotal: number
//   gst_amount: number
//   discount_amount: number
// }

// function calcItem(item: OrderItem, qty: number, uom_id: number, discount_percent?: number): OrderItem {
//   const disc = discount_percent !== undefined ? discount_percent : item.discount_percent
//   let unitPrice = item.pcs_price
//   let actualPCS = qty
//   if (uom_id === 3) {
//     unitPrice = item.box_price
//     actualPCS = qty * item.pcs_per_box
//   } else if (uom_id === 4) {
//     unitPrice = item.crate_price
//     actualPCS = qty * item.pcs_per_box * item.box_per_crate
//   }
//   const base = unitPrice * qty
//   const discountAmt = (base * (disc || 0)) / 100
//   const taxableAmt = base - discountAmt
//   const gstAmt = (taxableAmt * item.gst) / 100
//   return {
//     ...item,
//     qty,
//     uom_id,
//     discount_percent: disc,
//     amount: taxableAmt + gstAmt,
//     base_qty: actualPCS,
//     subtotal: base,
//     gst_amount: gstAmt,
//     discount_amount: discountAmt,
//   }
// }

// interface Beat {
//   id: number
//   beat_name: string
// }

// interface StockEntry {
//   product_id: number
//   available_qty: number
//   reserved_qty: number
//   restricted_qty: number
// }

// interface Order {
//   id: number
//   order_no: string
//   customer_name: string
//   order_date: string
//   grand_total: number
//   status: string
//   customer_po_no?: string
//   invoice_id?: number
//   paid_amount?: number
// }

// /* ================= PAGE ================= */

// export default function OrdersPage() {
//   const navigate = useNavigate()

//   const [products, setProducts] = useState<Product[]>([])
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [orders, setOrders] = useState<Order[]>([])
//   const [stockMap, setStockMap] = useState<Record<number, StockEntry>>({})
//   const [loading, setLoading] = useState(true)

//   const [customerId, setCustomerId] = useState<number | "">("")
//   const [orderDate, setOrderDate] = useState("")
//   const [vendorPoNo, setVendorPoNo] = useState("")
//   const [vendorPoDate, setVendorPoDate] = useState("")

//   const [beats, setBeats] = useState<Beat[]>([])
//   const [beatId, setBeatId] = useState<number | "">("")

//   const blankItem = (): OrderItem => ({
//     product_id: "", qty: 0, uom_id: 1,
//     pcs_per_box: 1, box_per_crate: 1,
//     pcs_price: 0, box_price: 0, crate_price: 0,
//     gst: 0, discount_percent: 0,
//     amount: 0, base_qty: 0, subtotal: 0,
//     gst_amount: 0, discount_amount: 0,
//   })

//   const [items, setItems] = useState<OrderItem[]>([blankItem()])

//   const [submitting, setSubmitting] = useState(false)

//   const [search, setSearch] = useState("")
//   const [statusFilter, setStatusFilter] = useState("ALL")
//   const [debouncedSearch, setDebouncedSearch] = useState("")
//   const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
//   const [currentPage, setCurrentPage] = useState(1)
//   const pageSize = 10

//   /* ================= LOAD DATA ================= */

//   useEffect(() => {
//     loadData()
//     resetOrderDate()
//   }, [])

//   const resetOrderDate = () => setOrderDate(new Date().toISOString().slice(0, 16))

//   const loadData = async () => {
//     const [p, c, o, b, s] = await Promise.all([
//       api.get("/products/"),
//       api.get("/customers/"),
//       api.get("/orders/"),
//       api.get("/beats/"),
//       api.get("/stock/"),
//     ])

//     setProducts(p.data || [])
//     setCustomers(c.data || [])
//     setOrders(o.data || [])
//     setBeats(b.data || [])

//     const stockLookup: Record<number, StockEntry> = {}
//     ;(s.data || []).forEach((row: StockEntry) => {
//       stockLookup[row.product_id] = row
//     })
//     setStockMap(stockLookup)

//     setLoading(false)
//   }

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(search)
//     }, 400)
//     return () => clearTimeout(timer)
//   }, [search])

//   /* ================= DERIVED CUSTOMER ================= */

//   const selectedCustomer = customers.find(c => c.id === customerId)
//   const availableCredit =
//     selectedCustomer && typeof selectedCustomer.credit_limit === "number"
//       ? selectedCustomer.credit_limit - (selectedCustomer.outstanding_amount ?? 0)
//       : null

//   useEffect(() => {
//     if (!customerId) {
//       setBeatId("")
//       return
//     }
//     const customer = customers.find(c => c.id === customerId)
//     if (customer?.beat_id) {
//       setBeatId(customer.beat_id)
//     } else {
//       setBeatId("")
//     }
//   }, [customerId, customers])

//   /* ================= ITEMS ================= */

//   const addItem = () => setItems(prev => [...prev, blankItem()])

//   const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i))

//   const onProductSelect = (index: number, productId: number) => {
//     const product = products.find(p => p.id === productId)
//     if (!product) return
//     const alreadyExists = items.some((it, i) => i !== index && it.product_id === productId)
//     if (alreadyExists) { toast.error("This product is already added."); return }
//     const pcsPerBox = product.pcs_per_box || 1
//     const boxPerCrate = product.box_per_crate || 1
//     const updated: OrderItem = {
//       ...blankItem(),
//       product_id: product.id,
//       pcs_per_box: pcsPerBox,
//       box_per_crate: boxPerCrate,
//       pcs_price: product.selling_price,
//       box_price: product.selling_price * pcsPerBox,
//       crate_price: product.selling_price * pcsPerBox * boxPerCrate,
//       gst: product.gst,
//       uom_id: (product.uom && UOM_MAP[product.uom]) || 1,
//     }
//     const copy = [...items]
//     copy[index] = updated
//     setItems(copy)
//   }

//   const updateItem = (index: number, qty: number, uom_id: number) => {
//     setItems(prev => {
//       const copy = [...prev]
//       if (!copy[index].product_id) return copy
//       copy[index] = calcItem(copy[index], qty, uom_id)
//       return copy
//     })
//   }

//   const updateDiscount = (index: number, discount_percent: number) => {
//     setItems(prev => {
//       const copy = [...prev]
//       if (!copy[index].product_id) return copy
//       copy[index] = calcItem(copy[index], copy[index].qty, copy[index].uom_id, discount_percent)
//       return copy
//     })
//   }

//   /* ================= TOTALS ================= */

//   const subtotal   = items.reduce((s, i) => s + i.subtotal, 0)
//   const discount    = items.reduce((s, i) => s + i.discount_amount, 0)
//   const taxable     = subtotal - discount
//   const totalGst    = items.reduce((s, i) => s + i.gst_amount, 0)
//   const cgst        = totalGst / 2
//   const sgst        = totalGst / 2
//   const total       = taxable + totalGst
//   const t = { subtotal, discount, taxable, cgst, sgst, total }

//   const lineCount = items.filter(i => i.product_id && i.qty > 0).length
//   const totalBasePCS = items.reduce((s, i) => s + i.base_qty, 0)
//   const creditExceeded =
//     !!selectedCustomer?.credit_limit &&
//     (selectedCustomer.outstanding_amount ?? 0) > selectedCustomer.credit_limit

//   /* ================= CREATE ORDER ================= */

//   const createOrder = async () => {
//     if (!customerId) return toast.error("Select customer")
//     if (!beatId) return toast.error("Select beat")

//     if (creditExceeded) {
//       toast.error("Customer credit limit exceeded. Order cannot be placed.")
//       return
//     }

//     const validItems = items.filter(i => i.product_id && i.qty > 0)
//     if (!validItems.length) return toast.error("Add at least one item with quantity")

//     const productIds = validItems.map(i => i.product_id)
//     if (new Set(productIds).size !== productIds.length) {
//       toast.error("Duplicate products are not allowed. Please merge rows.")
//       return
//     }

//     for (const item of validItems) {
//       const p = products.find(x => x.id === item.product_id)
//       if (p?.moq && item.base_qty < p.moq) {
//         toast.error(`Qty for "${p.product}" is below MOQ of ${p.moq}`)
//         return
//       }
//     }

//     // NOTE: `status` is intentionally omitted — the backend always creates
//     // new sales orders in DRAFT status. `beat_id` is also omitted from the
//     // payload since it's no longer part of OrderCreate; the beat selector
//     // above is kept for UI/reporting purposes only. If your backend truly
//     // has no concept of beat anymore, remove the beat field/validation too.
//     const payload = {
//       customer_id: customerId,
//       order_date: orderDate,
//       vendor_po_no: vendorPoNo || null,
//       vendor_po_date: vendorPoDate || null,
//       payment_term_id: selectedCustomer?.payment_term_id || null,
//       items: validItems.map(i => {
//         const p = products.find(x => x.id === i.product_id)!
//         // Convert the selected UOM back into box/pcs quantities for the backend
//         const boxQty = i.uom_id === 3 ? i.qty : i.uom_id === 4 ? i.qty * i.box_per_crate : 0
//         const pcsQty = i.uom_id === 1 ? i.qty : 0
//         return {
//           product_id: i.product_id,
//           uom_id: i.uom_id,
//           qty: i.qty,
//           box_qty: boxQty,
//           pcs_qty: pcsQty,
//           pcs_per_box: i.pcs_per_box,
//           box_per_crate: i.box_per_crate,
//           price: p.selling_price,
//           discount_percent: i.discount_percent,
//           cgst_percent: p.gst / 2,
//           sgst_percent: p.gst / 2,
//         }
//       }),
//     }

//     try {
//       setSubmitting(true)
//       const res = await api.post("/orders/", payload)
//       await loadData()
//       const orderNo = res?.data?.order_no
//       toast.success(
//         orderNo
//           ? `Sales Order ${orderNo} created successfully. Current Status: DRAFT`
//           : "Sales Order created successfully. Current Status: DRAFT"
//       )
//       setItems([blankItem()])
//       setCustomerId("")
//       setBeatId("")
//       setVendorPoNo("")
//       setVendorPoDate("")
//       resetOrderDate()
//     } catch (err: any) {
//       toast.error(err?.response?.data?.detail || "Failed to create sales order")
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   /* ================= LIST DERIVED ================= */

//   const filteredOrders = orders.filter(o => {
//     const matchesSearch =
//       o.customer_name?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
//       o.order_no?.toLowerCase().includes(debouncedSearch.toLowerCase())
//     const matchesStatus = statusFilter === "ALL" || o.status === statusFilter
//     return matchesSearch && matchesStatus
//   })

//   const sortedOrders = [...filteredOrders].sort((a, b) => {
//     const dateA = new Date(a.order_date).getTime()
//     const dateB = new Date(b.order_date).getTime()
//     return sortOrder === "asc" ? dateA - dateB : dateB - dateA
//   })

//   const totalPages = Math.ceil(sortedOrders.length / pageSize) || 1
//   const paginatedOrders = sortedOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize)

//   if (loading) {
//     return (
//       <div className="cso-root">
//         <div className="empty-state">
//           <Package size={40} strokeWidth={1} color="#c7d2fe" />
//           <div className="empty-state-text">Loading…</div>
//         </div>
//       </div>
//     )
//   }

//   /* ================= UI ================= */

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         :root {
//           --indigo: #4338ca;
//           --indigo-light: #6366f1;
//           --indigo-xlight: #e0e7ff;
//           --indigo-bg: #eef2ff;
//           --indigo-border: #c7d2fe;
//           --indigo-dark: #3730a3;
//         }

//         .cso-root {
//           font-family: 'DM Sans', sans-serif;
//           background: #f5f5f8;
//           min-height: 100vh;
//           padding: 36px 32px 64px;
//           color: #1a1a2e;
//         }
//         .cso-page-header {
//           display: flex;
//           align-items: flex-start;
//           justify-content: space-between;
//           margin-bottom: 24px;
//           flex-wrap: wrap;
//           gap: 16px;
//         }
//         .cso-eyebrow {
//           font-size: 10px;
//           font-weight: 700;
//           letter-spacing: 0.14em;
//           text-transform: uppercase;
//           color: var(--indigo);
//           margin-bottom: 5px;
//         }
//         .cso-title {
//           font-size: 26px;
//           font-weight: 700;
//           letter-spacing: -0.6px;
//           line-height: 1;
//         }
//         .cso-card {
//           background: #fff;
//           border: 1.5px solid #e0e0ef;
//           border-radius: 14px;
//           overflow: hidden;
//           margin-bottom: 16px;
//           box-shadow: 0 2px 8px rgba(67,56,202,0.06);
//         }
//         .cso-card-header {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           padding: 13px 20px;
//           border-bottom: 1px solid #ededf7;
//           background: #f8f8fc;
//         }
//         .cso-card-label {
//           font-size: 10px;
//           font-weight: 700;
//           letter-spacing: 0.12em;
//           text-transform: uppercase;
//           color: #aaa;
//         }
//         .cso-body { padding: 20px 22px; }
//         .cso-grid-2 {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 18px;
//         }
//         @media (max-width: 720px) { .cso-grid-2 { grid-template-columns: 1fr; } }
//         .field-label {
//           font-size: 11px;
//           font-weight: 700;
//           letter-spacing: 0.04em;
//           text-transform: uppercase;
//           color: #999;
//           margin-bottom: 6px;
//           display: block;
//         }
//         .field-label .req { color: #e53e3e; }
//         .cso-select-wrap { position: relative; }
//         .cso-select, .cso-input {
//           width: 100%;
//           appearance: none;
//           border: 1.5px solid #d0d0e8;
//           border-radius: 9px;
//           padding: 11px 14px;
//           font-size: 14px;
//           font-family: 'DM Sans', sans-serif;
//           font-weight: 500;
//           background: #f8f8fc;
//           cursor: pointer;
//           outline: none;
//           transition: border-color 0.15s, background 0.15s;
//           color: #1a1a2e;
//         }
//         .cso-input { cursor: text; }
//         .cso-select { padding-right: 40px; }
//         .cso-select:focus, .cso-input:focus { border-color: var(--indigo); background: #fff; }
//         .cso-select-icon {
//           position: absolute; right: 13px; top: 50%;
//           transform: translateY(-50%);
//           pointer-events: none; color: #aaa;
//         }
//         /* ── CUSTOMER DETAIL PANEL ── */
//         .customer-panel {
//           margin-top: 16px;
//           background: var(--indigo-bg);
//           border: 1px solid var(--indigo-border);
//           border-radius: 12px;
//           padding: 16px 18px;
//         }
//         .customer-panel-title {
//           font-size: 10px;
//           font-weight: 700;
//           letter-spacing: 0.1em;
//           text-transform: uppercase;
//           color: var(--indigo);
//           margin-bottom: 10px;
//         }
//         .customer-panel-grid {
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 6px 20px;
//           font-size: 13px;
//         }
//         @media (max-width: 720px) { .customer-panel-grid { grid-template-columns: 1fr; } }
//         .customer-panel-row { display: flex; gap: 6px; }
//         .customer-panel-key { color: #888; font-weight: 600; white-space: nowrap; }
//         .customer-panel-val { color: #1a1a2e; font-weight: 500; }
//         .credit-value { font-family: 'JetBrains Mono', monospace; font-weight: 700; }
//         .credit-value.positive { color: #1a8a4a; }
//         .credit-value.negative { color: #c0392b; }
//         .credit-warning {
//           margin-top: 10px;
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           background: #fff0f0;
//           color: #c0392b;
//           border: 1px solid #f5c6c6;
//           padding: 5px 12px;
//           border-radius: 20px;
//           font-size: 12px;
//           font-weight: 700;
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
//         .btn-add {
//           background: var(--indigo); color: #fff;
//           box-shadow: 0 2px 8px rgba(67,56,202,0.28);
//         }
//         .btn-confirm {
//           background: #1a1a2e; color: #fff;
//           box-shadow: 0 2px 10px rgba(0,0,0,0.15);
//           padding: 12px 28px; font-size: 14px;
//         }
//         .btn-confirm:not(:disabled):hover { background: var(--indigo); opacity: 1; }
//         .btn-outline {
//           background: #fff;
//           color: #444;
//           border: 1.5px solid #d0d0e8;
//         }
//         .btn-outline:hover { border-color: var(--indigo); color: var(--indigo); opacity: 1; }
//         /* ── TABLE ── */
//         .cso-table-wrap { overflow-x: auto; }
//         .cso-table { width: 100%; border-collapse: collapse; font-size: 13px; }
//         .cso-table thead th {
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
//         .cso-table thead th.r { text-align: right; }
//         .cso-table thead th.c { text-align: center; }
//         .cso-table tbody tr { border-bottom: 1px solid #f3f2f9; transition: background 0.1s; }
//         .cso-table tbody tr:last-child { border-bottom: none; }
//         .cso-table tbody tr:hover { background: #f9f9fd; }
//         .cso-table tbody td { padding: 10px 14px; vertical-align: middle; }
//         .cso-product-select {
//           width: 100%; min-width: 180px;
//           appearance: none;
//           border: 1.5px solid #d0d0e8;
//           border-radius: 7px;
//           padding: 7px 10px;
//           font-size: 13px;
//           font-family: 'DM Sans', sans-serif;
//           font-weight: 500;
//           background: #fff;
//           cursor: pointer; outline: none;
//           color: #1a1a2e;
//           transition: border-color 0.15s;
//         }
//         .cso-product-select:focus { border-color: var(--indigo); }
//         .cso-product-select.empty { color: #bbb; }
//         .price-badge {
//           display: inline-block;
//           margin-top: 6px;
//           background: var(--indigo-bg);
//           color: var(--indigo);
//           border: 1px solid var(--indigo-border);
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 11px; font-weight: 700;
//           padding: 2px 8px; border-radius: 5px;
//         }
//         .stock-badges { display: flex; gap: 4px; flex-wrap: wrap; justify-content: center; }
//         .ratio-badge {
//           display: inline-flex; align-items: center; justify-content: center;
//           background: #f3f3f9; border: 1px solid #e0e0ef; border-radius: 6px;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 11px; font-weight: 600; color: #888;
//           padding: 3px 9px; min-width: 32px;
//         }
//         .ratio-badge.empty { color: #ccc; background: transparent; border-color: transparent; }
//         .price-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 12px; color: #666; text-align: right;
//         }
//         .cso-uom-select {
//           appearance: none;
//           border: 1.5px solid #d0d0e8;
//           border-radius: 7px;
//           padding: 6px 10px;
//           font-size: 12px;
//           font-family: 'JetBrains Mono', monospace;
//           font-weight: 700;
//           background: #fff;
//           cursor: pointer; outline: none;
//           transition: border-color 0.15s, background 0.15s;
//         }
//         .cso-uom-select:disabled { cursor: not-allowed; opacity: 0.5; }
//         .cso-uom-select.pcs   { background: var(--indigo-bg); color: var(--indigo); border-color: var(--indigo-border); }
//         .cso-uom-select.box   { background: #fff7e6; color: #b35d00; border-color: #f5dfa0; }
//         .cso-uom-select.crate { background: #f5eeff; color: #6e30b8; border-color: #d9bff5; }
//         .gst-tag {
//           display: inline-block;
//           background: #f3f3f9; border: 1px solid #e0e0ef; border-radius: 5px;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 11px; color: #888; padding: 2px 6px; font-weight: 600;
//         }
//         .moq-tag {
//           font-size: 10px; color: #b35d00; background: #fff7e6;
//           border-radius: 4px; padding: 2px 5px; margin-top: 3px;
//           display: inline-block; font-weight: 700;
//         }
//         .discount-amt {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 10px; color: #e53e3e;
//           margin-top: 2px; display: block;
//           font-weight: 600;
//         }
//         .base-pcs-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 12px; font-weight: 600; text-align: center;
//         }
//         .base-pcs-zero  { color: #ddd; }
//         .base-pcs-pcs   { color: var(--indigo); }
//         .base-pcs-box   { color: #b35d00; }
//         .base-pcs-crate { color: #6e30b8; }
//         .stock-tag {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 10px; font-weight: 700;
//           padding: 2px 7px; border-radius: 4px;
//         }
//         .stock-tag.avl  { background: #e8f9ee; color: #1a8a4a; }
//         .stock-tag.res  { background: #fff7e6; color: #b35d00; }
//         .stock-tag.restr{ background: #fff0f0; color: #c0392b; }
//         .cso-qty-input {
//           border: 1.5px solid #d0d0e8;
//           border-radius: 7px;
//           padding: 6px 8px; width: 64px;
//           text-align: center;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 13px; font-weight: 600;
//           outline: none; background: #fff;
//           transition: border-color 0.15s;
//           color: #1a1a2e;
//         }
//         .cso-qty-input:focus { border-color: var(--indigo); }
//         .cso-qty-input:disabled { background: #f7f7f7; color: #999; }
//         .cso-discount-wrap { position: relative; display: inline-flex; align-items: center; }
//         .cso-discount-input {
//           border: 1.5px solid #d0d0e8;
//           border-radius: 7px;
//           padding: 6px 22px 6px 8px;
//           width: 64px;
//           text-align: center;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 13px; font-weight: 600;
//           outline: none; background: #fff;
//           transition: border-color 0.15s, background 0.15s;
//           color: #1a1a2e;
//         }
//         .cso-discount-input:focus { border-color: #e53e3e; background: #fff5f5; }
//         .cso-discount-pct {
//           position: absolute; right: 7px;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 11px; font-weight: 700;
//           color: #aaa; pointer-events: none;
//         }
//         .total-qty-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 13px; font-weight: 700;
//           color: var(--indigo); text-align: center;
//         }
//         .del-btn {
//           background: none; border: none; cursor: pointer;
//           color: #ddd; padding: 5px; border-radius: 6px;
//           transition: color 0.15s, background 0.15s;
//           display: flex; align-items: center;
//         }
//         .del-btn:hover { color: #e53e3e; background: #fff0f0; }
//         .dash { color: #d8d5df; }
//         /* ── EMPTY STATE ── */
//         .empty-state { text-align: center; padding: 52px 20px; }
//         .empty-state-text { font-size: 14px; font-weight: 500; color: #c0bdc8; margin-top: 14px; }
//         .empty-state-sub  { font-size: 12px; margin-top: 5px; color: #d8d5df; }
//         /* ── FOOTER ── */
//         .cso-footer-grid {
//           display: grid;
//           grid-template-columns: 1fr auto;
//           gap: 24px;
//           padding: 24px;
//           align-items: start;
//         }
//         @media (max-width: 720px) { .cso-footer-grid { grid-template-columns: 1fr; } }
//         .cso-stat-row { display: flex; gap: 28px; flex-wrap: wrap; margin-bottom: 14px; }
//         .cso-stat { display: flex; flex-direction: column; gap: 3px; }
//         .cso-stat-label {
//           font-size: 9.5px; font-weight: 700;
//           letter-spacing: 0.1em; text-transform: uppercase; color: #b0adc4;
//         }
//         .cso-stat-value {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 20px; font-weight: 700;
//           color: #1a1a2e; letter-spacing: -0.4px; line-height: 1;
//         }
//         .cso-stat-value.indigo { color: var(--indigo); }
//         .cso-stat-unit { font-size: 11px; font-family: 'DM Sans', sans-serif; color: #bbb; }
//         .cso-footer-note { font-size: 11px; color: #c8c5cf; font-style: italic; }
//         .cso-totals {
//           min-width: 300px;
//           background: #f8f8fc;
//           border: 1.5px solid #e0e0ef;
//           border-radius: 12px;
//           overflow: hidden;
//         }
//         .cso-totals-header { padding: 11px 20px; border-bottom: 1px solid #ededf7; background: #f3f3f9; }
//         .cso-totals-inner { padding: 18px 22px; }
//         .totals-row { display: flex; align-items: center; justify-content: space-between; padding: 5px 0; font-size: 13px; }
//         .totals-label { color: #777; font-weight: 500; }
//         .totals-value { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; color: #1a1a2e; }
//         .totals-value.red { color: #c0392b; }
//         .totals-divider { border: none; border-top: 1.5px solid #e0e0ef; margin: 10px 0; }
//         .totals-grand { display: flex; align-items: center; justify-content: space-between; padding-top: 8px; }
//         .totals-grand-label { font-size: 15px; font-weight: 700; color: #1a1a2e; }
//         .totals-grand-value {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 22px; font-weight: 700;
//           color: var(--indigo); letter-spacing: -0.5px;
//         }
//         .cso-confirm-row { display: flex; justify-content: flex-end; padding: 0 24px 24px; }
//         /* ── LIST FILTER BAR ── */
//         .filter-bar {
//           display: flex; gap: 10px; flex-wrap: wrap; align-items: center;
//           padding: 16px 20px; border-bottom: 1px solid #ededf7;
//         }
//         .filter-bar .cso-input, .filter-bar .cso-select { width: auto; min-width: 200px; padding: 9px 12px; }
//         .filter-bar .cso-select { padding-right: 32px; min-width: 160px; }
//         .sort-btn {
//           border: 1.5px solid #d0d0e8; background: #fff; border-radius: 9px;
//           padding: 9px 14px; font-size: 13px; font-weight: 600; cursor: pointer;
//           font-family: 'DM Sans', sans-serif; color: #444;
//           transition: border-color 0.15s, color 0.15s;
//         }
//         .sort-btn:hover { border-color: var(--indigo); color: var(--indigo); }
//         /* ── LIST TABLE ── */
//         .list-table thead th { background: var(--indigo); color: #fff; }
//         .order-no-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 12px; font-weight: 700; color: var(--indigo);
//         }
//         .amount-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 13px; font-weight: 700; color: #1a1a2e; text-align: right;
//         }
//         .amount-sub {
//           display: block;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 10px; font-weight: 600; color: #aaa; text-align: right;
//         }
//         .amount-sub.paid { color: #1a8a4a; }
//         .amount-sub.balance { color: #c0392b; }
//         .view-btn {
//           background: var(--indigo-bg); border: 1px solid var(--indigo-border);
//           color: var(--indigo); padding: 6px; border-radius: 7px;
//           cursor: pointer; display: inline-flex; align-items: center;
//           transition: background 0.15s;
//         }
//         .view-btn:hover { background: var(--indigo-xlight); }
//         .pagination-row {
//           display: flex; justify-content: space-between; align-items: center;
//           padding: 14px 20px; font-size: 13px; color: #777;
//         }
//         .page-btn {
//           border: 1.5px solid #d0d0e8; background: #fff; border-radius: 7px;
//           padding: 6px 14px; font-size: 12px; font-weight: 700; cursor: pointer;
//           transition: opacity 0.15s;
//         }
//         .page-btn:disabled { opacity: 0.4; cursor: not-allowed; }
//         .page-btn.primary { background: var(--indigo); color: #fff; border-color: var(--indigo); }
//       `}</style>

//       <div className="cso-root">
//         {/* ── PAGE HEADER ── */}
//         <div className="cso-page-header">
//           <div>
//             <div className="cso-eyebrow">Sales · New SO</div>
//             <div className="cso-title">Create Sales Order</div>
//           </div>
//         </div>

//         {/* ── CUSTOMER & ORDER DETAILS CARD ── */}
//         <div className="cso-card">
//           <div className="cso-card-header">
//             <span className="cso-card-label">Customer &amp; Order Details</span>
//           </div>
//           <div className="cso-body">
//             <div className="cso-grid-2">
//               <div>
//                 <label className="field-label">Customer <span className="req">*</span></label>
//                 <div className="cso-select-wrap">
//                   <select
//                     className="cso-select"
//                     value={customerId}
//                     onChange={e => setCustomerId(e.target.value ? Number(e.target.value) : "")}
//                   >
//                     <option value="">Select customer</option>
//                     {customers.map(c => (
//                       <option key={c.id} value={c.id}>{c.name}</option>
//                     ))}
//                   </select>
//                   <span className="cso-select-icon"><ChevronDown size={14} /></span>
//                 </div>
//               </div>

//               <div>
//                 <label className="field-label">Sales Order Date</label>
//                 <input
//                   type="datetime-local"
//                   className="cso-input"
//                   value={orderDate}
//                   onChange={e => setOrderDate(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label className="field-label">Beat <span className="req">*</span></label>
//                 <div className="cso-select-wrap">
//                   <select
//                     className="cso-select"
//                     value={beatId}
//                     onChange={e => setBeatId(e.target.value ? Number(e.target.value) : "")}
//                   >
//                     <option value="">Select beat</option>
//                     {beats.map(b => (
//                       <option key={b.id} value={b.id}>{b.beat_name}</option>
//                     ))}
//                   </select>
//                   <span className="cso-select-icon"><ChevronDown size={14} /></span>
//                 </div>
//               </div>

//               <div />

//               <div>
//                 <label className="field-label">Vendor PO No</label>
//                 <input
//                   type="text"
//                   className="cso-input"
//                   placeholder="Enter vendor PO number"
//                   value={vendorPoNo}
//                   onChange={e => setVendorPoNo(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label className="field-label">Vendor PO Date</label>
//                 <input
//                   type="date"
//                   className="cso-input"
//                   value={vendorPoDate}
//                   onChange={e => setVendorPoDate(e.target.value)}
//                 />
//               </div>
//             </div>

//             {selectedCustomer && (
//               <div className="customer-panel">
//                 <div className="customer-panel-title">Customer Details</div>
//                 <div className="customer-panel-grid">
//                   <div className="customer-panel-row">
//                     <span className="customer-panel-key">Name:</span>
//                     <span className="customer-panel-val">{selectedCustomer.name}</span>
//                   </div>
//                   {selectedCustomer.phone && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">Phone:</span>
//                       <span className="customer-panel-val">{selectedCustomer.phone}</span>
//                     </div>
//                   )}
//                   {selectedCustomer.email && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">Email:</span>
//                       <span className="customer-panel-val">{selectedCustomer.email}</span>
//                     </div>
//                   )}
//                   {selectedCustomer.gst_no && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">GST:</span>
//                       <span className="customer-panel-val">{selectedCustomer.gst_no}</span>
//                     </div>
//                   )}
//                   {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">Billing:</span>
//                       <span className="customer-panel-val">
//                         {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode].filter(Boolean).join(" – ")}
//                       </span>
//                     </div>
//                   )}
//                   {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">Shipping:</span>
//                       <span className="customer-panel-val">
//                         {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode].filter(Boolean).join(" – ")}
//                       </span>
//                     </div>
//                   )}
//                   {selectedCustomer.payment_term_name && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">Payment Term:</span>
//                       <span className="customer-panel-val">
//                         {selectedCustomer.payment_term_name}
//                         {selectedCustomer.payment_term_days ? ` (${selectedCustomer.payment_term_days} days)` : ""}
//                       </span>
//                     </div>
//                   )}
//                   {typeof selectedCustomer.credit_limit === "number" && (
//                     <>
//                       <div className="customer-panel-row">
//                         <span className="customer-panel-key">Credit Limit:</span>
//                         <span className="customer-panel-val credit-value">₹{selectedCustomer.credit_limit}</span>
//                       </div>
//                       <div className="customer-panel-row">
//                         <span className="customer-panel-key">Outstanding:</span>
//                         <span className="customer-panel-val credit-value">₹{selectedCustomer.outstanding_amount ?? 0}</span>
//                       </div>
//                       <div className="customer-panel-row">
//                         <span className="customer-panel-key">Available Credit:</span>
//                         <span className={`customer-panel-val credit-value ${(availableCredit ?? 0) >= 0 ? "positive" : "negative"}`}>
//                           ₹{(availableCredit ?? 0).toFixed(2)}
//                         </span>
//                       </div>
//                     </>
//                   )}
//                 </div>
//                 {creditExceeded && (
//                   <div className="credit-warning">
//                     <AlertTriangle size={13} /> Credit limit exceeded
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* ── LINE ITEMS CARD ── */}
//         <div className="cso-card">
//           <div className="cso-card-header">
//             <span className="cso-card-label">Line Items · {lineCount} line{lineCount !== 1 ? "s" : ""}</span>
//             <button className="btn btn-add" onClick={addItem}>
//               <Plus size={14} /> Add Item
//             </button>
//           </div>
//           <div className="cso-table-wrap">
//             <table className="cso-table">
//               <thead>
//                 <tr>
//                   <th style={{ minWidth: 200 }}>Product</th>
//                   <th className="c">Stock</th>
//                   <th className="c">PCS / BOX</th>
//                   <th className="c">BOX / CRATE</th>
//                   <th className="r">Unit Price</th>
//                   <th className="c">UOM</th>
//                   <th className="c">GST%</th>
//                   <th className="c">Discount%</th>
//                   <th className="c">Qty</th>
//                   <th className="c">Base PCS</th>
//                   <th className="r">Amount (Est.)</th>
//                   <th></th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {items.map((item, idx) => {
//                   const p = products.find(x => x.id === item.product_id)
//                   const stock = item.product_id ? stockMap[item.product_id as number] : null
//                   const displayPrice =
//                     item.uom_id === 3 ? item.box_price
//                     : item.uom_id === 4 ? item.crate_price
//                     : item.pcs_price
//                   const uomSelectClass =
//                     item.uom_id === 3 ? "box"
//                     : item.uom_id === 4 ? "crate"
//                     : "pcs"
//                   const basePcsClass =
//                     !item.base_qty ? "base-pcs-zero"
//                     : item.uom_id === 3 ? "base-pcs-box"
//                     : item.uom_id === 4 ? "base-pcs-crate"
//                     : "base-pcs-pcs"
//                   return (
//                     <tr key={idx}>
//                       {/* Product */}
//                       <td>
//                         <select
//                           className={`cso-product-select${!item.product_id ? " empty" : ""}`}
//                           value={item.product_id}
//                           onChange={e => onProductSelect(idx, Number(e.target.value))}
//                         >
//                           <option value="">Select product…</option>
//                           {products.map(p => (
//                             <option key={p.id} value={p.id}>{p.product}</option>
//                           ))}
//                         </select>
//                       </td>
//                       {/* Stock */}
//                       <td style={{ textAlign: "center" }}>
//                         {item.product_id && stock ? (
//                           <div className="stock-badges">
//                             <span className="stock-tag avl">Avl {stock.available_qty}</span>
//                             <span className="stock-tag res">Res {stock.reserved_qty}</span>
//                             <span className="stock-tag restr">Restr {stock.restricted_qty}</span>
//                           </div>
//                         ) : <span className="dash">—</span>}
//                       </td>
//                       {/* PCS/BOX */}
//                       <td style={{ textAlign: "center" }}>
//                         <span className={`ratio-badge${!item.product_id ? " empty" : ""}`}>
//                           {item.product_id ? item.pcs_per_box : "—"}
//                         </span>
//                       </td>
//                       {/* BOX/CRATE */}
//                       <td style={{ textAlign: "center" }}>
//                         <span className={`ratio-badge${!item.product_id ? " empty" : ""}`}>
//                           {item.product_id ? item.box_per_crate : "—"}
//                         </span>
//                       </td>
//                       {/* Unit Price */}
//                       <td className="price-cell">
//                         {item.product_id ? `₹${displayPrice.toFixed(2)}` : <span className="dash">—</span>}
//                       </td>
//                       {/* UOM */}
//                       <td style={{ textAlign: "center" }}>
//                         <select
//                           className={`cso-uom-select ${uomSelectClass}`}
//                           value={item.uom_id}
//                           disabled={!item.product_id}
//                           onChange={e => updateItem(idx, item.qty, Number(e.target.value))}
//                         >
//                           <option value={1}>PCS</option>
//                           <option value={3}>BOX</option>
//                           <option value={4}>CRATE</option>
//                         </select>
//                       </td>
//                       {/* GST */}
//                       <td style={{ textAlign: "center" }}>
//                         {item.product_id ? <span className="gst-tag">{item.gst}%</span> : <span className="dash">—</span>}
//                       </td>
//                       {/* Discount */}
//                       <td style={{ textAlign: "center" }}>
//                         <div className="cso-discount-wrap">
//                           <input
//                             type="number"
//                             min="0"
//                             max="100"
//                             step="0.1"
//                             className="cso-discount-input"
//                             value={item.discount_percent || ""}
//                             placeholder="0"
//                             disabled={!item.product_id}
//                             onChange={e => updateDiscount(idx, Math.min(100, Math.max(0, Number(e.target.value))))}
//                           />
//                           <span className="cso-discount-pct">%</span>
//                         </div>
//                         {item.discount_amount > 0 && (
//                           <span className="discount-amt">−₹{item.discount_amount.toFixed(2)}</span>
//                         )}
//                       </td>
//                       {/* Qty */}
//                       <td style={{ textAlign: "center" }}>
//                         <input
//                           type="number"
//                           min="0"
//                           className="cso-qty-input"
//                           value={item.qty || ""}
//                           placeholder="0"
//                           disabled={!item.product_id}
//                           onChange={e => updateItem(idx, Number(e.target.value), item.uom_id)}
//                         />
//                         {p?.moq && p.moq > 1 && <div className="moq-tag">MOQ {p.moq}</div>}
//                       </td>
//                       {/* Base PCS */}
//                       <td>
//                         <span className={`base-pcs-cell ${basePcsClass}`}>
//                           {item.product_id && item.base_qty > 0 ? `${item.base_qty} pcs` : <span className="dash">—</span>}
//                         </span>
//                       </td>
//                       {/* Amount */}
//                       <td className="amount-cell">
//                         {item.qty > 0 ? `₹${item.amount.toFixed(2)}` : <span className="dash">—</span>}
//                       </td>
//                       {/* Delete */}
//                       <td style={{ textAlign: "center" }}>
//                         {items.length > 1 && (
//                           <button className="del-btn" onClick={() => removeItem(idx)}>
//                             <Trash2 size={15} />
//                           </button>
//                         )}
//                       </td>
//                     </tr>
//                   )
//                 })}
//                 {items.length === 0 && (
//                   <tr>
//                     <td colSpan={12}>
//                       <div className="empty-state">
//                         <Package size={40} strokeWidth={1} color="#c7d2fe" />
//                         <div className="empty-state-text">No products added yet</div>
//                         <div className="empty-state-sub">Click "Add Item" to add line items</div>
//                       </div>
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* ── FOOTER CARD ── */}
//         <div className="cso-card">
//           <div className="cso-footer-grid">
//             <div>
//               <div className="cso-stat-row">
//                 <div className="cso-stat">
//                   <span className="cso-stat-label">Est. Total</span>
//                   <span className="cso-stat-value indigo">₹{t.total.toFixed(2)}</span>
//                 </div>
//                 <div className="cso-stat">
//                   <span className="cso-stat-label">Total Discount</span>
//                   <span className="cso-stat-value" style={{ color: t.discount > 0 ? "#c0392b" : "#ccc" }}>
//                     {t.discount > 0 ? `−₹${t.discount.toFixed(2)}` : "₹0.00"}
//                   </span>
//                 </div>
//                 <div className="cso-stat">
//                   <span className="cso-stat-label">Total Base PCS</span>
//                   <span className="cso-stat-value">{totalBasePCS}<span className="cso-stat-unit"> pcs</span></span>
//                 </div>
//                 <div className="cso-stat">
//                   <span className="cso-stat-label">Line Items</span>
//                   <span className="cso-stat-value">{lineCount}</span>
//                 </div>
//               </div>
//               <div className="cso-footer-note">
//                 * Estimated total — final amount recalculated by backend.
//               </div>
//             </div>

//             <div className="cso-totals">
//               <div className="cso-totals-header">
//                 <span className="cso-card-label">Order Summary</span>
//               </div>
//               <div className="cso-totals-inner">
//                 <div className="totals-row">
//                   <span className="totals-label">Subtotal</span>
//                   <span className="totals-value">₹{t.subtotal.toFixed(2)}</span>
//                 </div>
//                 <div className="totals-row">
//                   <span className="totals-label">Discount</span>
//                   <span className={`totals-value ${t.discount > 0 ? "red" : ""}`}>
//                     {t.discount > 0 ? `− ₹${t.discount.toFixed(2)}` : "₹0.00"}
//                   </span>
//                 </div>
//                 <div className="totals-row">
//                   <span className="totals-label">Taxable Amount</span>
//                   <span className="totals-value">₹{t.taxable.toFixed(2)}</span>
//                 </div>
//                 <div className="totals-row">
//                   <span className="totals-label">CGST</span>
//                   <span className="totals-value">₹{t.cgst.toFixed(2)}</span>
//                 </div>
//                 <div className="totals-row">
//                   <span className="totals-label">SGST</span>
//                   <span className="totals-value">₹{t.sgst.toFixed(2)}</span>
//                 </div>
//                 <hr className="totals-divider" />
//                 <div className="totals-grand">
//                   <span className="totals-grand-label">Total</span>
//                   <span className="totals-grand-value">₹{t.total.toFixed(2)}</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="cso-confirm-row">
//             <button
//               className="btn btn-confirm"
//               onClick={createOrder}
//               disabled={submitting || lineCount === 0}
//             >
//               <ShoppingCart size={16} />
//               {submitting ? "Processing…" : "Create Sales Order"}
//             </button>
//           </div>
//         </div>

//         {/* ── SALES ORDERS LIST CARD ── */}
//         <div className="cso-card">
//           <div className="cso-card-header">
//             <span className="cso-card-label">Sales Orders · {sortedOrders.length} total</span>
//           </div>

//           <div className="filter-bar">
//             <input
//               placeholder="Search SO No / Customer…"
//               className="cso-input"
//               value={search}
//               onChange={e => {
//                 setSearch(e.target.value)
//                 setCurrentPage(1)
//               }}
//             />

//             <div className="cso-select-wrap" style={{ display: "inline-block" }}>
//               <select
//                 className="cso-select"
//                 value={statusFilter}
//                 onChange={e => {
//                   setStatusFilter(e.target.value)
//                   setCurrentPage(1)
//                 }}
//               >
//                 <option value="ALL">All Status</option>
//                 <option value="DRAFT">DRAFT</option>
//                 <option value="RELEASED">RELEASED</option>
//                 <option value="APPROVED">APPROVED</option>
//                 <option value="REJECTED">REJECTED</option>
//                 <option value="INVOICED">INVOICED</option>
//                 <option value="DISPATCHED">DISPATCHED</option>
//                 <option value="PAID">PAID</option>
//                 <option value="CLOSED">CLOSED</option>
//                 <option value="CANCELLED">CANCELLED</option>
//               </select>
//               <span className="cso-select-icon"><ChevronDown size={14} /></span>
//             </div>

//             <button className="sort-btn" onClick={() => setSortOrder(prev => (prev === "asc" ? "desc" : "asc"))}>
//               Sort Date {sortOrder === "asc" ? "↑" : "↓"}
//             </button>
//           </div>

//           <div className="cso-table-wrap">
//             <table className="cso-table list-table">
//               <thead>
//                 <tr>
//                   <th>Order No</th>
//                   <th>Customer</th>
//                   <th>Date</th>
//                   <th className="r">Amount</th>
//                   <th className="c">Status</th>
//                   <th className="c">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {paginatedOrders.map(o => {
//                   const balance = (o.grand_total ?? 0) - (o.paid_amount ?? 0)
//                   return (
//                     <tr key={o.id}>
//                       <td className="order-no-cell">{o.order_no || `#${o.id}`}</td>
//                       <td>{o.customer_name}</td>
//                       <td>{new Date(o.order_date).toLocaleString("en-IN")}</td>
//                       <td className="amount-cell">
//                         ₹{o.grand_total?.toFixed(2)}
//                         {typeof o.paid_amount === "number" && (
//                           <>
//                             <span className="amount-sub paid">Paid ₹{o.paid_amount.toFixed(2)}</span>
//                             <span className="amount-sub balance">Bal ₹{balance.toFixed(2)}</span>
//                           </>
//                         )}
//                       </td>
//                       <td style={{ textAlign: "center" }}>
//                         <StatusBadge status={o.status} />
//                       </td>
//                       <td style={{ textAlign: "center" }}>
//                         <button className="view-btn" title="View" onClick={() => navigate(`/orders/${o.id}`)}>
//                           <Eye size={16} />
//                         </button>
//                       </td>
//                     </tr>
//                   )
//                 })}
//                 {paginatedOrders.length === 0 && (
//                   <tr>
//                     <td colSpan={6}>
//                       <div className="empty-state">
//                         <Package size={40} strokeWidth={1} color="#c7d2fe" />
//                         <div className="empty-state-text">No sales orders found</div>
//                         <div className="empty-state-sub">Try adjusting your search or filters</div>
//                       </div>
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           <div className="pagination-row">
//             <span>Page {currentPage} of {totalPages}</span>
//             <div style={{ display: "flex", gap: 8 }}>
//               <button
//                 className="page-btn"
//                 disabled={currentPage === 1}
//                 onClick={() => setCurrentPage(prev => prev - 1)}
//               >
//                 Prev
//               </button>
//               <button
//                 className="page-btn primary"
//                 disabled={currentPage === totalPages || totalPages === 0}
//                 onClick={() => setCurrentPage(prev => prev + 1)}
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }


















// // after in line scheme "use client"
// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import { Plus, Trash2, Eye, ShoppingCart, ChevronDown, Package, AlertTriangle } from "lucide-react"
// import toast from "react-hot-toast"
// import StatusBadge from "@/components/common/StatusBadge"

// /* ================= TYPES ================= */

// interface Product {
//   id: number
//   product: string
//   selling_price: number
//   gst: number
//   pcs_per_box?: number
//   box_per_crate?: number
//   uom?: string
//   moq?: number
// }

// const UOM_MAP: Record<string, number> = { PCS: 1, BOX: 3, CRATE: 4 }

// interface Customer {
//   id: number
//   name: string
//   beat_id?: number
//   phone?: string
//   email?: string
//   gst_no?: string
//   credit_limit?: number
//   outstanding_amount?: number
//   payment_term_name?: string
//   payment_term_days?: number
//   payment_term_id?: number
//   address?: string
//   city?: string
//   pincode?: string
// }

// interface Scheme {
//   scheme_id: number
//   scheme_name: string
//   scheme_code?: string
//   benefit_type: string
//   buy_qty?: number
//   free_qty?: number
//   discount_percent?: number
//   flat_amount?: number
// }

// function schemeLabel(s: Scheme): string {
//   if (s.benefit_type === "DISCOUNT" && typeof s.discount_percent === "number") {
//     return `${s.scheme_name} (${s.discount_percent}% Discount)`
//   }
//   if (s.benefit_type === "BUY_GET" && s.buy_qty && s.free_qty) {
//     return `Buy ${s.buy_qty} Get ${s.free_qty} Free`
//   }
//   if (s.benefit_type === "FLAT" && typeof s.flat_amount === "number") {
//     return `Flat ₹${s.flat_amount} Off`
//   }
//   return s.scheme_name
// }

// interface OrderItem {
//   product_id: number | ""
//   qty: number
//   uom_id: number
//   pcs_per_box: number
//   box_per_crate: number
//   pcs_price: number
//   box_price: number
//   crate_price: number
//   gst: number
//   discount_percent: number
//   amount: number
//   base_qty: number
//   subtotal: number
//   gst_amount: number
//   discount_amount: number
//   scheme_id: number | null
//   available_schemes: Scheme[]
// }

// function calcItem(item: OrderItem, qty: number, uom_id: number, discount_percent?: number): OrderItem {
//   const disc = discount_percent !== undefined ? discount_percent : item.discount_percent
//   let unitPrice = item.pcs_price
//   let actualPCS = qty
//   if (uom_id === 3) {
//     unitPrice = item.box_price
//     actualPCS = qty * item.pcs_per_box
//   } else if (uom_id === 4) {
//     unitPrice = item.crate_price
//     actualPCS = qty * item.pcs_per_box * item.box_per_crate
//   }
//   const base = unitPrice * qty
//   const discountAmt = (base * (disc || 0)) / 100
//   const taxableAmt = base - discountAmt
//   const gstAmt = (taxableAmt * item.gst) / 100
//   return {
//     ...item,
//     qty,
//     uom_id,
//     discount_percent: disc,
//     amount: taxableAmt + gstAmt,
//     base_qty: actualPCS,
//     subtotal: base,
//     gst_amount: gstAmt,
//     discount_amount: discountAmt,
//   }
// }

// interface Beat {
//   id: number
//   beat_name: string
// }

// interface StockEntry {
//   product_id: number
//   available_qty: number
//   reserved_qty: number
//   restricted_qty: number
// }

// interface Order {
//   id: number
//   order_no: string
//   customer_name: string
//   order_date: string
//   grand_total: number
//   status: string
//   customer_po_no?: string
//   invoice_id?: number
//   paid_amount?: number
// }

// /* ================= PAGE ================= */

// export default function OrdersPage() {
//   const navigate = useNavigate()

//   const [products, setProducts] = useState<Product[]>([])
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [orders, setOrders] = useState<Order[]>([])
//   const [stockMap, setStockMap] = useState<Record<number, StockEntry>>({})
//   const [loading, setLoading] = useState(true)

//   const [customerId, setCustomerId] = useState<number | "">("")
//   const [orderDate, setOrderDate] = useState("")
//   const [vendorPoNo, setVendorPoNo] = useState("")
//   const [vendorPoDate, setVendorPoDate] = useState("")

//   const [beats, setBeats] = useState<Beat[]>([])
//   const [beatId, setBeatId] = useState<number | "">("")

//   const blankItem = (): OrderItem => ({
//     product_id: "", qty: 0, uom_id: 1,
//     pcs_per_box: 1, box_per_crate: 1,
//     pcs_price: 0, box_price: 0, crate_price: 0,
//     gst: 0, discount_percent: 0,
//     amount: 0, base_qty: 0, subtotal: 0,
//     gst_amount: 0, discount_amount: 0,
//     scheme_id: null, available_schemes: [],
//   })

//   const [items, setItems] = useState<OrderItem[]>([blankItem()])

//   const [submitting, setSubmitting] = useState(false)

//   const [search, setSearch] = useState("")
//   const [statusFilter, setStatusFilter] = useState("ALL")
//   const [debouncedSearch, setDebouncedSearch] = useState("")
//   const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
//   const [currentPage, setCurrentPage] = useState(1)
//   const pageSize = 10

//   /* ================= LOAD DATA ================= */

//   useEffect(() => {
//     loadData()
//     resetOrderDate()
//   }, [])

//   const resetOrderDate = () => setOrderDate(new Date().toISOString().slice(0, 16))

//   const loadData = async () => {
//     const [p, c, o, b, s] = await Promise.all([
//       api.get("/products/"),
//       api.get("/customers/"),
//       api.get("/orders/"),
//       api.get("/beats/"),
//       api.get("/stock/"),
//     ])

//     setProducts(p.data || [])
//     setCustomers(c.data || [])
//     setOrders(o.data || [])
//     setBeats(b.data || [])

//     const stockLookup: Record<number, StockEntry> = {}
//     ;(s.data || []).forEach((row: StockEntry) => {
//       stockLookup[row.product_id] = row
//     })
//     setStockMap(stockLookup)

//     setLoading(false)
//   }

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(search)
//     }, 400)
//     return () => clearTimeout(timer)
//   }, [search])

//   /* ================= DERIVED CUSTOMER ================= */

//   const selectedCustomer = customers.find(c => c.id === customerId)
//   const availableCredit =
//     selectedCustomer && typeof selectedCustomer.credit_limit === "number"
//       ? selectedCustomer.credit_limit - (selectedCustomer.outstanding_amount ?? 0)
//       : null

//   useEffect(() => {
//     if (!customerId) {
//       setBeatId("")
//       return
//     }
//     const customer = customers.find(c => c.id === customerId)
//     if (customer?.beat_id) {
//       setBeatId(customer.beat_id)
//     } else {
//       setBeatId("")
//     }
//   }, [customerId, customers])

//   /* ================= ITEMS ================= */

//   const addItem = () => setItems(prev => [...prev, blankItem()])

//   const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i))

//   const onProductSelect = (index: number, productId: number) => {
//     const product = products.find(p => p.id === productId)
//     if (!product) return
//     const alreadyExists = items.some((it, i) => i !== index && it.product_id === productId)
//     if (alreadyExists) { toast.error("This product is already added."); return }
//     const pcsPerBox = product.pcs_per_box || 1
//     const boxPerCrate = product.box_per_crate || 1
//     const updated: OrderItem = {
//       ...blankItem(),
//       product_id: product.id,
//       pcs_per_box: pcsPerBox,
//       box_per_crate: boxPerCrate,
//       pcs_price: product.selling_price,
//       box_price: product.selling_price * pcsPerBox,
//       crate_price: product.selling_price * pcsPerBox * boxPerCrate,
//       gst: product.gst,
//       uom_id: (product.uom && UOM_MAP[product.uom]) || 1,
//     }
//     const copy = [...items]
//     copy[index] = updated
//     setItems(copy)
//   }

//   const updateItem = (index: number, qty: number, uom_id: number) => {
//     setItems(prev => {
//       const copy = [...prev]
//       if (!copy[index].product_id) return copy
//       copy[index] = calcItem(copy[index], qty, uom_id)
//       return copy
//     })
//   }

//   const updateDiscount = (index: number, discount_percent: number) => {
//     setItems(prev => {
//       const copy = [...prev]
//       if (!copy[index].product_id) return copy
//       copy[index] = calcItem(copy[index], copy[index].qty, copy[index].uom_id, discount_percent)
//       return copy
//     })
//   }

//   const updateScheme = (index: number, scheme_id: number | null) => {
//     setItems(prev => {
//       const copy = [...prev]
//       copy[index] = { ...copy[index], scheme_id }
//       return copy
//     })
//   }

//   /* ================= APPLICABLE SCHEMES ================= */
//   // Fires once customer, order date, or any line's product/base-qty settles
//   // (debounced so it doesn't fire on every keystroke while typing qty).

//   const schemeLookupKey = items.map(i => `${i.product_id}:${i.base_qty}`).join("|")

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       fetchApplicableSchemes()
//     }, 400)
//     return () => clearTimeout(timer)
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [customerId, orderDate, schemeLookupKey])

//   const fetchApplicableSchemes = async () => {
//     if (!customerId) return

//     const validItems = items
//       .map((it, idx) => ({ idx, product_id: it.product_id, quantity: it.base_qty }))
//       .filter(it => it.product_id && it.quantity > 0)

//     if (!validItems.length) return

//     try {
//       const res = await api.post("/schemes/applicable", {
//         customer_id: customerId,
//         order_date: orderDate.split("T")[0],
//         items: validItems.map(({ product_id, quantity }) => ({
//             product_id,
//             quantity,
//         })),
        
//     });
//     // DEBUG (step 1): raw response from the backend
//     console.log("API Response:", res.data);
//       // Backend may respond either as { items: [{ product_id, schemes }] }
//       // (per-product scheme lists) or as a flat Scheme[] applied uniformly
//       // — handle both shapes defensively.
//       const responseItems: { product_id: number; schemes: Scheme[] }[] = Array.isArray(res.data)
//         ? []
//         : res.data?.items || []
//       const flatSchemes: Scheme[] = Array.isArray(res.data) ? res.data : []

//       setItems(prev => {
//         const copy = [...prev]
//         // DEBUG (step 2): items state right before we mutate it below
//         console.log("Before Update:", copy);
//         validItems.forEach(({ idx, product_id }) => {
//           const match = responseItems.find(r => r.product_id === product_id)
//           const schemes = match?.schemes ?? flatSchemes
//           const stillValid = schemes.some(s => s.scheme_id === copy[idx].scheme_id)
//           copy[idx] = {
//             ...copy[idx],
//             available_schemes: schemes,
//             scheme_id: stillValid ? copy[idx].scheme_id : null,
//           }
//           // DEBUG (step 3): the specific row after available_schemes is attached
//           console.log("Updated Row:", copy[idx]);
//         })
//         return copy
//       })
//     } catch (err) {
//       // Non-fatal — scheme lookup failing shouldn't block order entry.
//       console.error("Failed to fetch applicable schemes", err)
//     }
//   }

//   /* ================= TOTALS ================= */

//   const subtotal   = items.reduce((s, i) => s + i.subtotal, 0)
//   const discount    = items.reduce((s, i) => s + i.discount_amount, 0)
//   const taxable     = subtotal - discount
//   const totalGst    = items.reduce((s, i) => s + i.gst_amount, 0)
//   const cgst        = totalGst / 2
//   const sgst        = totalGst / 2
//   const total       = taxable + totalGst
//   const t = { subtotal, discount, taxable, cgst, sgst, total }

//   const lineCount = items.filter(i => i.product_id && i.qty > 0).length
//   const totalBasePCS = items.reduce((s, i) => s + i.base_qty, 0)
//   const creditExceeded =
//     !!selectedCustomer?.credit_limit &&
//     (selectedCustomer.outstanding_amount ?? 0) > selectedCustomer.credit_limit

//   /* ================= CREATE ORDER ================= */

//   const createOrder = async () => {
//     if (!customerId) return toast.error("Select customer")
//     if (!beatId) return toast.error("Select beat")

//     if (creditExceeded) {
//       toast.error("Customer credit limit exceeded. Order cannot be placed.")
//       return
//     }

//     const validItems = items.filter(i => i.product_id && i.qty > 0)
//     if (!validItems.length) return toast.error("Add at least one item with quantity")

//     const productIds = validItems.map(i => i.product_id)
//     if (new Set(productIds).size !== productIds.length) {
//       toast.error("Duplicate products are not allowed. Please merge rows.")
//       return
//     }

//     for (const item of validItems) {
//       const p = products.find(x => x.id === item.product_id)
//       if (p?.moq && item.base_qty < p.moq) {
//         toast.error(`Qty for "${p.product}" is below MOQ of ${p.moq}`)
//         return
//       }
//     }

//     // NOTE: `status` is intentionally omitted — the backend always creates
//     // new sales orders in DRAFT status. `beat_id` is also omitted from the
//     // payload since it's no longer part of OrderCreate; the beat selector
//     // above is kept for UI/reporting purposes only. If your backend truly
//     // has no concept of beat anymore, remove the beat field/validation too.
//     const payload = {
//       customer_id: customerId,
//       order_date: orderDate,
//       vendor_po_no: vendorPoNo || null,
//       vendor_po_date: vendorPoDate || null,
//       payment_term_id: selectedCustomer?.payment_term_id || null,
//       items: validItems.map(i => {
//         const p = products.find(x => x.id === i.product_id)!
//         // Convert the selected UOM back into box/pcs quantities for the backend
//         const boxQty = i.uom_id === 3 ? i.qty : i.uom_id === 4 ? i.qty * i.box_per_crate : 0
//         const pcsQty = i.uom_id === 1 ? i.qty : 0
//         return {
//           product_id: i.product_id,
//           uom_id: i.uom_id,
//           qty: i.qty,
//           box_qty: boxQty,
//           pcs_qty: pcsQty,
//           pcs_per_box: i.pcs_per_box,
//           box_per_crate: i.box_per_crate,
//           price: p.selling_price,
//           discount_percent: i.discount_percent,
//           cgst_percent: p.gst / 2,
//           sgst_percent: p.gst / 2,
//           scheme_id: i.scheme_id ?? null,
//         }
//       }),
//     }

//     try {
//       setSubmitting(true)
//       const res = await api.post("/orders/", payload)
//       await loadData()
//       const orderNo = res?.data?.order_no
//       toast.success(
//         orderNo
//           ? `Sales Order ${orderNo} created successfully. Current Status: DRAFT`
//           : "Sales Order created successfully. Current Status: DRAFT"
//       )
//       setItems([blankItem()])
//       setCustomerId("")
//       setBeatId("")
//       setVendorPoNo("")
//       setVendorPoDate("")
//       resetOrderDate()
//     } catch (err: any) {
//       toast.error(err?.response?.data?.detail || "Failed to create sales order")
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   /* ================= LIST DERIVED ================= */

//   const filteredOrders = orders.filter(o => {
//     const matchesSearch =
//       o.customer_name?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
//       o.order_no?.toLowerCase().includes(debouncedSearch.toLowerCase())
//     const matchesStatus = statusFilter === "ALL" || o.status === statusFilter
//     return matchesSearch && matchesStatus
//   })

//   const sortedOrders = [...filteredOrders].sort((a, b) => {
//     const dateA = new Date(a.order_date).getTime()
//     const dateB = new Date(b.order_date).getTime()
//     return sortOrder === "asc" ? dateA - dateB : dateB - dateA
//   })

//   const totalPages = Math.ceil(sortedOrders.length / pageSize) || 1
//   const paginatedOrders = sortedOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize)

//   if (loading) {
//     return (
//       <div className="cso-root">
//         <div className="empty-state">
//           <Package size={40} strokeWidth={1} color="#c7d2fe" />
//           <div className="empty-state-text">Loading…</div>
//         </div>
//       </div>
//     )
//   }

//   /* ================= UI ================= */

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         :root {
//           --indigo: #4338ca;
//           --indigo-light: #6366f1;
//           --indigo-xlight: #e0e7ff;
//           --indigo-bg: #eef2ff;
//           --indigo-border: #c7d2fe;
//           --indigo-dark: #3730a3;
//         }

//         .cso-root {
//           font-family: 'DM Sans', sans-serif;
//           background: #f5f5f8;
//           min-height: 100vh;
//           padding: 36px 32px 64px;
//           color: #1a1a2e;
//         }
//         .cso-page-header {
//           display: flex;
//           align-items: flex-start;
//           justify-content: space-between;
//           margin-bottom: 24px;
//           flex-wrap: wrap;
//           gap: 16px;
//         }
//         .cso-eyebrow {
//           font-size: 10px;
//           font-weight: 700;
//           letter-spacing: 0.14em;
//           text-transform: uppercase;
//           color: var(--indigo);
//           margin-bottom: 5px;
//         }
//         .cso-title {
//           font-size: 26px;
//           font-weight: 700;
//           letter-spacing: -0.6px;
//           line-height: 1;
//         }
//         .cso-card {
//           background: #fff;
//           border: 1.5px solid #e0e0ef;
//           border-radius: 14px;
//           overflow: hidden;
//           margin-bottom: 16px;
//           box-shadow: 0 2px 8px rgba(67,56,202,0.06);
//         }
//         .cso-card-header {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           padding: 13px 20px;
//           border-bottom: 1px solid #ededf7;
//           background: #f8f8fc;
//         }
//         .cso-card-label {
//           font-size: 10px;
//           font-weight: 700;
//           letter-spacing: 0.12em;
//           text-transform: uppercase;
//           color: #aaa;
//         }
//         .cso-body { padding: 20px 22px; }
//         .cso-grid-2 {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 18px;
//         }
//         @media (max-width: 720px) { .cso-grid-2 { grid-template-columns: 1fr; } }
//         .field-label {
//           font-size: 11px;
//           font-weight: 700;
//           letter-spacing: 0.04em;
//           text-transform: uppercase;
//           color: #999;
//           margin-bottom: 6px;
//           display: block;
//         }
//         .field-label .req { color: #e53e3e; }
//         .cso-select-wrap { position: relative; }
//         .cso-select, .cso-input {
//           width: 100%;
//           appearance: none;
//           border: 1.5px solid #d0d0e8;
//           border-radius: 9px;
//           padding: 11px 14px;
//           font-size: 14px;
//           font-family: 'DM Sans', sans-serif;
//           font-weight: 500;
//           background: #f8f8fc;
//           cursor: pointer;
//           outline: none;
//           transition: border-color 0.15s, background 0.15s;
//           color: #1a1a2e;
//         }
//         .cso-input { cursor: text; }
//         .cso-select { padding-right: 40px; }
//         .cso-select:focus, .cso-input:focus { border-color: var(--indigo); background: #fff; }
//         .cso-select-icon {
//           position: absolute; right: 13px; top: 50%;
//           transform: translateY(-50%);
//           pointer-events: none; color: #aaa;
//         }
//         /* ── CUSTOMER DETAIL PANEL ── */
//         .customer-panel {
//           margin-top: 16px;
//           background: var(--indigo-bg);
//           border: 1px solid var(--indigo-border);
//           border-radius: 12px;
//           padding: 16px 18px;
//         }
//         .customer-panel-title {
//           font-size: 10px;
//           font-weight: 700;
//           letter-spacing: 0.1em;
//           text-transform: uppercase;
//           color: var(--indigo);
//           margin-bottom: 10px;
//         }
//         .customer-panel-grid {
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 6px 20px;
//           font-size: 13px;
//         }
//         @media (max-width: 720px) { .customer-panel-grid { grid-template-columns: 1fr; } }
//         .customer-panel-row { display: flex; gap: 6px; }
//         .customer-panel-key { color: #888; font-weight: 600; white-space: nowrap; }
//         .customer-panel-val { color: #1a1a2e; font-weight: 500; }
//         .credit-value { font-family: 'JetBrains Mono', monospace; font-weight: 700; }
//         .credit-value.positive { color: #1a8a4a; }
//         .credit-value.negative { color: #c0392b; }
//         .credit-warning {
//           margin-top: 10px;
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           background: #fff0f0;
//           color: #c0392b;
//           border: 1px solid #f5c6c6;
//           padding: 5px 12px;
//           border-radius: 20px;
//           font-size: 12px;
//           font-weight: 700;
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
//         .btn-add {
//           background: var(--indigo); color: #fff;
//           box-shadow: 0 2px 8px rgba(67,56,202,0.28);
//         }
//         .btn-confirm {
//           background: #1a1a2e; color: #fff;
//           box-shadow: 0 2px 10px rgba(0,0,0,0.15);
//           padding: 12px 28px; font-size: 14px;
//         }
//         .btn-confirm:not(:disabled):hover { background: var(--indigo); opacity: 1; }
//         .btn-outline {
//           background: #fff;
//           color: #444;
//           border: 1.5px solid #d0d0e8;
//         }
//         .btn-outline:hover { border-color: var(--indigo); color: var(--indigo); opacity: 1; }
//         /* ── TABLE ── */
//         .cso-table-wrap { overflow-x: auto; }
//         .cso-table { width: 100%; border-collapse: collapse; font-size: 13px; }
//         .cso-table thead th {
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
//         .cso-table thead th.r { text-align: right; }
//         .cso-table thead th.c { text-align: center; }
//         .cso-table tbody tr { border-bottom: 1px solid #f3f2f9; transition: background 0.1s; }
//         .cso-table tbody tr:last-child { border-bottom: none; }
//         .cso-table tbody tr:hover { background: #f9f9fd; }
//         .cso-table tbody td { padding: 10px 14px; vertical-align: middle; }
//         .cso-product-select {
//           width: 100%; min-width: 180px;
//           appearance: none;
//           border: 1.5px solid #d0d0e8;
//           border-radius: 7px;
//           padding: 7px 10px;
//           font-size: 13px;
//           font-family: 'DM Sans', sans-serif;
//           font-weight: 500;
//           background: #fff;
//           cursor: pointer; outline: none;
//           color: #1a1a2e;
//           transition: border-color 0.15s;
//         }
//         .cso-product-select:focus { border-color: var(--indigo); }
//         .cso-product-select.empty { color: #bbb; }
//         .price-badge {
//           display: inline-block;
//           margin-top: 6px;
//           background: var(--indigo-bg);
//           color: var(--indigo);
//           border: 1px solid var(--indigo-border);
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 11px; font-weight: 700;
//           padding: 2px 8px; border-radius: 5px;
//         }
//         .stock-badges { display: flex; gap: 4px; flex-wrap: wrap; justify-content: center; }
//         .ratio-badge {
//           display: inline-flex; align-items: center; justify-content: center;
//           background: #f3f3f9; border: 1px solid #e0e0ef; border-radius: 6px;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 11px; font-weight: 600; color: #888;
//           padding: 3px 9px; min-width: 32px;
//         }
//         .ratio-badge.empty { color: #ccc; background: transparent; border-color: transparent; }
//         .price-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 12px; color: #666; text-align: right;
//         }
//         .cso-uom-select {
//           appearance: none;
//           border: 1.5px solid #d0d0e8;
//           border-radius: 7px;
//           padding: 6px 10px;
//           font-size: 12px;
//           font-family: 'JetBrains Mono', monospace;
//           font-weight: 700;
//           background: #fff;
//           cursor: pointer; outline: none;
//           transition: border-color 0.15s, background 0.15s;
//         }
//         .cso-uom-select:disabled { cursor: not-allowed; opacity: 0.5; }
//         .cso-uom-select.pcs   { background: var(--indigo-bg); color: var(--indigo); border-color: var(--indigo-border); }
//         .cso-uom-select.box   { background: #fff7e6; color: #b35d00; border-color: #f5dfa0; }
//         .cso-uom-select.crate { background: #f5eeff; color: #6e30b8; border-color: #d9bff5; }
//         .cso-scheme-wrap { position: relative; display: inline-block; width: 100%; min-width: 150px; }
//         .cso-scheme-select {
//           width: 100%;
//           appearance: none;
//           border: 1.5px solid #d0d0e8;
//           border-radius: 7px;
//           padding: 6px 26px 6px 8px;
//           font-size: 12px;
//           font-family: 'DM Sans', sans-serif;
//           font-weight: 600;
//           background: #fff;
//           cursor: pointer; outline: none;
//           color: #1a1a2e;
//           transition: border-color 0.15s;
//         }
//         .cso-scheme-select:focus { border-color: var(--indigo); }
//         .cso-scheme-select.empty { color: #bbb; font-weight: 500; }
//         .cso-select-icon-sm {
//           position: absolute; right: 8px; top: 50%;
//           transform: translateY(-50%);
//           pointer-events: none; color: #aaa;
//         }
//         .scheme-applied {
//           margin-top: 4px;
//           font-size: 10px; font-weight: 700;
//           color: #1a8a4a;
//         }
//         .scheme-applied.none { color: #bbb; font-weight: 600; }
//         .gst-tag {
//           display: inline-block;
//           background: #f3f3f9; border: 1px solid #e0e0ef; border-radius: 5px;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 11px; color: #888; padding: 2px 6px; font-weight: 600;
//         }
//         .moq-tag {
//           font-size: 10px; color: #b35d00; background: #fff7e6;
//           border-radius: 4px; padding: 2px 5px; margin-top: 3px;
//           display: inline-block; font-weight: 700;
//         }
//         .discount-amt {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 10px; color: #e53e3e;
//           margin-top: 2px; display: block;
//           font-weight: 600;
//         }
//         .base-pcs-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 12px; font-weight: 600; text-align: center;
//         }
//         .base-pcs-zero  { color: #ddd; }
//         .base-pcs-pcs   { color: var(--indigo); }
//         .base-pcs-box   { color: #b35d00; }
//         .base-pcs-crate { color: #6e30b8; }
//         .stock-tag {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 10px; font-weight: 700;
//           padding: 2px 7px; border-radius: 4px;
//         }
//         .stock-tag.avl  { background: #e8f9ee; color: #1a8a4a; }
//         .stock-tag.res  { background: #fff7e6; color: #b35d00; }
//         .stock-tag.restr{ background: #fff0f0; color: #c0392b; }
//         .cso-qty-input {
//           border: 1.5px solid #d0d0e8;
//           border-radius: 7px;
//           padding: 6px 8px; width: 64px;
//           text-align: center;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 13px; font-weight: 600;
//           outline: none; background: #fff;
//           transition: border-color 0.15s;
//           color: #1a1a2e;
//         }
//         .cso-qty-input:focus { border-color: var(--indigo); }
//         .cso-qty-input:disabled { background: #f7f7f7; color: #999; }
//         .cso-discount-wrap { position: relative; display: inline-flex; align-items: center; }
//         .cso-discount-input {
//           border: 1.5px solid #d0d0e8;
//           border-radius: 7px;
//           padding: 6px 22px 6px 8px;
//           width: 64px;
//           text-align: center;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 13px; font-weight: 600;
//           outline: none; background: #fff;
//           transition: border-color 0.15s, background 0.15s;
//           color: #1a1a2e;
//         }
//         .cso-discount-input:focus { border-color: #e53e3e; background: #fff5f5; }
//         .cso-discount-pct {
//           position: absolute; right: 7px;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 11px; font-weight: 700;
//           color: #aaa; pointer-events: none;
//         }
//         .total-qty-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 13px; font-weight: 700;
//           color: var(--indigo); text-align: center;
//         }
//         .del-btn {
//           background: none; border: none; cursor: pointer;
//           color: #ddd; padding: 5px; border-radius: 6px;
//           transition: color 0.15s, background 0.15s;
//           display: flex; align-items: center;
//         }
//         .del-btn:hover { color: #e53e3e; background: #fff0f0; }
//         .dash { color: #d8d5df; }
//         /* ── EMPTY STATE ── */
//         .empty-state { text-align: center; padding: 52px 20px; }
//         .empty-state-text { font-size: 14px; font-weight: 500; color: #c0bdc8; margin-top: 14px; }
//         .empty-state-sub  { font-size: 12px; margin-top: 5px; color: #d8d5df; }
//         /* ── FOOTER ── */
//         .cso-footer-grid {
//           display: grid;
//           grid-template-columns: 1fr auto;
//           gap: 24px;
//           padding: 24px;
//           align-items: start;
//         }
//         @media (max-width: 720px) { .cso-footer-grid { grid-template-columns: 1fr; } }
//         .cso-stat-row { display: flex; gap: 28px; flex-wrap: wrap; margin-bottom: 14px; }
//         .cso-stat { display: flex; flex-direction: column; gap: 3px; }
//         .cso-stat-label {
//           font-size: 9.5px; font-weight: 700;
//           letter-spacing: 0.1em; text-transform: uppercase; color: #b0adc4;
//         }
//         .cso-stat-value {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 20px; font-weight: 700;
//           color: #1a1a2e; letter-spacing: -0.4px; line-height: 1;
//         }
//         .cso-stat-value.indigo { color: var(--indigo); }
//         .cso-stat-unit { font-size: 11px; font-family: 'DM Sans', sans-serif; color: #bbb; }
//         .cso-footer-note { font-size: 11px; color: #c8c5cf; font-style: italic; }
//         .cso-totals {
//           min-width: 300px;
//           background: #f8f8fc;
//           border: 1.5px solid #e0e0ef;
//           border-radius: 12px;
//           overflow: hidden;
//         }
//         .cso-totals-header { padding: 11px 20px; border-bottom: 1px solid #ededf7; background: #f3f3f9; }
//         .cso-totals-inner { padding: 18px 22px; }
//         .totals-row { display: flex; align-items: center; justify-content: space-between; padding: 5px 0; font-size: 13px; }
//         .totals-label { color: #777; font-weight: 500; }
//         .totals-value { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; color: #1a1a2e; }
//         .totals-value.red { color: #c0392b; }
//         .totals-divider { border: none; border-top: 1.5px solid #e0e0ef; margin: 10px 0; }
//         .totals-grand { display: flex; align-items: center; justify-content: space-between; padding-top: 8px; }
//         .totals-grand-label { font-size: 15px; font-weight: 700; color: #1a1a2e; }
//         .totals-grand-value {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 22px; font-weight: 700;
//           color: var(--indigo); letter-spacing: -0.5px;
//         }
//         .cso-confirm-row { display: flex; justify-content: flex-end; padding: 0 24px 24px; }
//         /* ── LIST FILTER BAR ── */
//         .filter-bar {
//           display: flex; gap: 10px; flex-wrap: wrap; align-items: center;
//           padding: 16px 20px; border-bottom: 1px solid #ededf7;
//         }
//         .filter-bar .cso-input, .filter-bar .cso-select { width: auto; min-width: 200px; padding: 9px 12px; }
//         .filter-bar .cso-select { padding-right: 32px; min-width: 160px; }
//         .sort-btn {
//           border: 1.5px solid #d0d0e8; background: #fff; border-radius: 9px;
//           padding: 9px 14px; font-size: 13px; font-weight: 600; cursor: pointer;
//           font-family: 'DM Sans', sans-serif; color: #444;
//           transition: border-color 0.15s, color 0.15s;
//         }
//         .sort-btn:hover { border-color: var(--indigo); color: var(--indigo); }
//         /* ── LIST TABLE ── */
//         .list-table thead th { background: var(--indigo); color: #fff; }
//         .order-no-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 12px; font-weight: 700; color: var(--indigo);
//         }
//         .amount-cell {
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 13px; font-weight: 700; color: #1a1a2e; text-align: right;
//         }
//         .amount-sub {
//           display: block;
//           font-family: 'JetBrains Mono', monospace;
//           font-size: 10px; font-weight: 600; color: #aaa; text-align: right;
//         }
//         .amount-sub.paid { color: #1a8a4a; }
//         .amount-sub.balance { color: #c0392b; }
//         .view-btn {
//           background: var(--indigo-bg); border: 1px solid var(--indigo-border);
//           color: var(--indigo); padding: 6px; border-radius: 7px;
//           cursor: pointer; display: inline-flex; align-items: center;
//           transition: background 0.15s;
//         }
//         .view-btn:hover { background: var(--indigo-xlight); }
//         .pagination-row {
//           display: flex; justify-content: space-between; align-items: center;
//           padding: 14px 20px; font-size: 13px; color: #777;
//         }
//         .page-btn {
//           border: 1.5px solid #d0d0e8; background: #fff; border-radius: 7px;
//           padding: 6px 14px; font-size: 12px; font-weight: 700; cursor: pointer;
//           transition: opacity 0.15s;
//         }
//         .page-btn:disabled { opacity: 0.4; cursor: not-allowed; }
//         .page-btn.primary { background: var(--indigo); color: #fff; border-color: var(--indigo); }
//       `}</style>

//       <div className="cso-root">
//         {/* ── PAGE HEADER ── */}
//         <div className="cso-page-header">
//           <div>
//             <div className="cso-eyebrow">Sales · New SO</div>
//             <div className="cso-title">Create Sales Order</div>
//           </div>
//         </div>

//         {/* ── CUSTOMER & ORDER DETAILS CARD ── */}
//         <div className="cso-card">
//           <div className="cso-card-header">
//             <span className="cso-card-label">Customer &amp; Order Details</span>
//           </div>
//           <div className="cso-body">
//             <div className="cso-grid-2">
//               <div>
//                 <label className="field-label">Customer <span className="req">*</span></label>
//                 <div className="cso-select-wrap">
//                   <select
//                     className="cso-select"
//                     value={customerId}
//                     onChange={e => setCustomerId(e.target.value ? Number(e.target.value) : "")}
//                   >
//                     <option value="">Select customer</option>
//                     {customers.map(c => (
//                       <option key={c.id} value={c.id}>{c.name}</option>
//                     ))}
//                   </select>
//                   <span className="cso-select-icon"><ChevronDown size={14} /></span>
//                 </div>
//               </div>

//               <div>
//                 <label className="field-label">Sales Order Date</label>
//                 <input
//                   type="datetime-local"
//                   className="cso-input"
//                   value={orderDate}
//                   onChange={e => setOrderDate(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label className="field-label">Beat <span className="req">*</span></label>
//                 <div className="cso-select-wrap">
//                   <select
//                     className="cso-select"
//                     value={beatId}
//                     onChange={e => setBeatId(e.target.value ? Number(e.target.value) : "")}
//                   >
//                     <option value="">Select beat</option>
//                     {beats.map(b => (
//                       <option key={b.id} value={b.id}>{b.beat_name}</option>
//                     ))}
//                   </select>
//                   <span className="cso-select-icon"><ChevronDown size={14} /></span>
//                 </div>
//               </div>

//               <div />

//               <div>
//                 <label className="field-label">Vendor PO No</label>
//                 <input
//                   type="text"
//                   className="cso-input"
//                   placeholder="Enter vendor PO number"
//                   value={vendorPoNo}
//                   onChange={e => setVendorPoNo(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label className="field-label">Vendor PO Date</label>
//                 <input
//                   type="date"
//                   className="cso-input"
//                   value={vendorPoDate}
//                   onChange={e => setVendorPoDate(e.target.value)}
//                 />
//               </div>
//             </div>

//             {selectedCustomer && (
//               <div className="customer-panel">
//                 <div className="customer-panel-title">Customer Details</div>
//                 <div className="customer-panel-grid">
//                   <div className="customer-panel-row">
//                     <span className="customer-panel-key">Name:</span>
//                     <span className="customer-panel-val">{selectedCustomer.name}</span>
//                   </div>
//                   {selectedCustomer.phone && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">Phone:</span>
//                       <span className="customer-panel-val">{selectedCustomer.phone}</span>
//                     </div>
//                   )}
//                   {selectedCustomer.email && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">Email:</span>
//                       <span className="customer-panel-val">{selectedCustomer.email}</span>
//                     </div>
//                   )}
//                   {selectedCustomer.gst_no && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">GST:</span>
//                       <span className="customer-panel-val">{selectedCustomer.gst_no}</span>
//                     </div>
//                   )}
//                   {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">Billing:</span>
//                       <span className="customer-panel-val">
//                         {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode].filter(Boolean).join(" – ")}
//                       </span>
//                     </div>
//                   )}
//                   {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">Shipping:</span>
//                       <span className="customer-panel-val">
//                         {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode].filter(Boolean).join(" – ")}
//                       </span>
//                     </div>
//                   )}
//                   {selectedCustomer.payment_term_name && (
//                     <div className="customer-panel-row">
//                       <span className="customer-panel-key">Payment Term:</span>
//                       <span className="customer-panel-val">
//                         {selectedCustomer.payment_term_name}
//                         {selectedCustomer.payment_term_days ? ` (${selectedCustomer.payment_term_days} days)` : ""}
//                       </span>
//                     </div>
//                   )}
//                   {typeof selectedCustomer.credit_limit === "number" && (
//                     <>
//                       <div className="customer-panel-row">
//                         <span className="customer-panel-key">Credit Limit:</span>
//                         <span className="customer-panel-val credit-value">₹{selectedCustomer.credit_limit}</span>
//                       </div>
//                       <div className="customer-panel-row">
//                         <span className="customer-panel-key">Outstanding:</span>
//                         <span className="customer-panel-val credit-value">₹{selectedCustomer.outstanding_amount ?? 0}</span>
//                       </div>
//                       <div className="customer-panel-row">
//                         <span className="customer-panel-key">Available Credit:</span>
//                         <span className={`customer-panel-val credit-value ${(availableCredit ?? 0) >= 0 ? "positive" : "negative"}`}>
//                           ₹{(availableCredit ?? 0).toFixed(2)}
//                         </span>
//                       </div>
//                     </>
//                   )}
//                 </div>
//                 {creditExceeded && (
//                   <div className="credit-warning">
//                     <AlertTriangle size={13} /> Credit limit exceeded
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* ── LINE ITEMS CARD ── */}
//         <div className="cso-card">
//           <div className="cso-card-header">
//             <span className="cso-card-label">Line Items · {lineCount} line{lineCount !== 1 ? "s" : ""}</span>
//             <button className="btn btn-add" onClick={addItem}>
//               <Plus size={14} /> Add Item
//             </button>
//           </div>
//           <div className="cso-table-wrap">
//             <table className="cso-table">
//               <thead>
//                 <tr>
//                   <th style={{ minWidth: 200 }}>Product</th>
//                   <th className="c">Stock</th>
//                   <th className="c">PCS / BOX</th>
//                   <th className="c">BOX / CRATE</th>
//                   <th className="r">Unit Price</th>
//                   <th className="c">UOM</th>
//                   <th className="c">GST%</th>
//                   <th className="c">Discount%</th>
//                   <th className="c">Scheme</th>
//                   <th className="c">Qty</th>
//                   <th className="c">Base PCS</th>
//                   <th className="r">Amount (Est.)</th>
//                   <th></th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {items.map((item, idx) => {
//                   const p = products.find(x => x.id === item.product_id)
//                   const stock = item.product_id ? stockMap[item.product_id as number] : null
//                   const displayPrice =
//                     item.uom_id === 3 ? item.box_price
//                     : item.uom_id === 4 ? item.crate_price
//                     : item.pcs_price
//                   const uomSelectClass =
//                     item.uom_id === 3 ? "box"
//                     : item.uom_id === 4 ? "crate"
//                     : "pcs"
//                   const basePcsClass =
//                     !item.base_qty ? "base-pcs-zero"
//                     : item.uom_id === 3 ? "base-pcs-box"
//                     : item.uom_id === 4 ? "base-pcs-crate"
//                     : "base-pcs-pcs"
//                   return (
//                     <tr key={idx}>
//                       {/* Product */}
//                       <td>
//                         <select
//                           className={`cso-product-select${!item.product_id ? " empty" : ""}`}
//                           value={item.product_id}
//                           onChange={e => onProductSelect(idx, Number(e.target.value))}
//                         >
//                           <option value="">Select product…</option>
//                           {products.map(p => (
//                             <option key={p.id} value={p.id}>{p.product}</option>
//                           ))}
//                         </select>
//                       </td>
//                       {/* Stock */}
//                       <td style={{ textAlign: "center" }}>
//                         {item.product_id && stock ? (
//                           <div className="stock-badges">
//                             <span className="stock-tag avl">Avl {stock.available_qty}</span>
//                             <span className="stock-tag res">Res {stock.reserved_qty}</span>
//                             <span className="stock-tag restr">Restr {stock.restricted_qty}</span>
//                           </div>
//                         ) : <span className="dash">—</span>}
//                       </td>
//                       {/* PCS/BOX */}
//                       <td style={{ textAlign: "center" }}>
//                         <span className={`ratio-badge${!item.product_id ? " empty" : ""}`}>
//                           {item.product_id ? item.pcs_per_box : "—"}
//                         </span>
//                       </td>
//                       {/* BOX/CRATE */}
//                       <td style={{ textAlign: "center" }}>
//                         <span className={`ratio-badge${!item.product_id ? " empty" : ""}`}>
//                           {item.product_id ? item.box_per_crate : "—"}
//                         </span>
//                       </td>
//                       {/* Unit Price */}
//                       <td className="price-cell">
//                         {item.product_id ? `₹${displayPrice.toFixed(2)}` : <span className="dash">—</span>}
//                       </td>
//                       {/* UOM */}
//                       <td style={{ textAlign: "center" }}>
//                         <select
//                           className={`cso-uom-select ${uomSelectClass}`}
//                           value={item.uom_id}
//                           disabled={!item.product_id}
//                           onChange={e => updateItem(idx, item.qty, Number(e.target.value))}
//                         >
//                           <option value={1}>PCS</option>
//                           <option value={3}>BOX</option>
//                           <option value={4}>CRATE</option>
//                         </select>
//                       </td>
//                       {/* GST */}
//                       <td style={{ textAlign: "center" }}>
//                         {item.product_id ? <span className="gst-tag">{item.gst}%</span> : <span className="dash">—</span>}
//                       </td>
//                       {/* Discount */}
//                       <td style={{ textAlign: "center" }}>
//                         <div className="cso-discount-wrap">
//                           <input
//                             type="number"
//                             min="0"
//                             max="100"
//                             step="0.1"
//                             className="cso-discount-input"
//                             value={item.discount_percent || ""}
//                             placeholder="0"
//                             disabled={!item.product_id}
//                             onChange={e => updateDiscount(idx, Math.min(100, Math.max(0, Number(e.target.value))))}
//                           />
//                           <span className="cso-discount-pct">%</span>
//                         </div>
//                         {item.discount_amount > 0 && (
//                           <span className="discount-amt">−₹{item.discount_amount.toFixed(2)}</span>
//                         )}
//                       </td>
//                       {/* Scheme */}
//                       <td style={{ textAlign: "center" }}>
//                         {item.product_id ? (
//                           <>
//                             <div className="cso-scheme-wrap">
//                               <select
//                                 className={`cso-scheme-select${!item.scheme_id ? " empty" : ""}`}
//                                 value={item.scheme_id ?? ""}
//                                 onChange={e =>
//                                   updateScheme(idx, e.target.value ? Number(e.target.value) : null)
//                                 }
//                               >
//                                 <option value="">No Scheme</option>
//                                 {(item.available_schemes || []).map(s => (
//                                   <option key={s.scheme_id} value={s.scheme_id}>
//                                     {schemeLabel(s)}
//                                   </option>
//                                 ))}
//                               </select>
//                               <span className="cso-select-icon-sm"><ChevronDown size={12} /></span>
//                             </div>
//                             <div className={`scheme-applied${item.scheme_id ? "" : " none"}`}>
//                               {item.scheme_id
//                                 ? `✓ ${
//                                     (item.available_schemes || []).find(s => s.scheme_id === item.scheme_id)
//                                       ?.scheme_name || "Scheme applied"
//                                   }`
//                                 : "No Scheme Selected"}
//                             </div>
//                           </>
//                         ) : (
//                           <span className="dash">—</span>
//                         )}
//                       </td>
//                       {/* Qty */}
//                       <td style={{ textAlign: "center" }}>
//                         <input
//                           type="number"
//                           min="0"
//                           className="cso-qty-input"
//                           value={item.qty || ""}
//                           placeholder="0"
//                           disabled={!item.product_id}
//                           onChange={e => updateItem(idx, Number(e.target.value), item.uom_id)}
//                         />
//                         {p?.moq && p.moq > 1 && <div className="moq-tag">MOQ {p.moq}</div>}
//                       </td>
//                       {/* Base PCS */}
//                       <td>
//                         <span className={`base-pcs-cell ${basePcsClass}`}>
//                           {item.product_id && item.base_qty > 0 ? `${item.base_qty} pcs` : <span className="dash">—</span>}
//                         </span>
//                       </td>
//                       {/* Amount */}
//                       <td className="amount-cell">
//                         {item.qty > 0 ? `₹${item.amount.toFixed(2)}` : <span className="dash">—</span>}
//                       </td>
//                       {/* Delete */}
//                       <td style={{ textAlign: "center" }}>
//                         {items.length > 1 && (
//                           <button className="del-btn" onClick={() => removeItem(idx)}>
//                             <Trash2 size={15} />
//                           </button>
//                         )}
//                       </td>
//                     </tr>
//                   )
//                 })}
//                 {items.length === 0 && (
//                   <tr>
//                     <td colSpan={13}>
//                       <div className="empty-state">
//                         <Package size={40} strokeWidth={1} color="#c7d2fe" />
//                         <div className="empty-state-text">No products added yet</div>
//                         <div className="empty-state-sub">Click "Add Item" to add line items</div>
//                       </div>
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* ── FOOTER CARD ── */}
//         <div className="cso-card">
//           <div className="cso-footer-grid">
//             <div>
//               <div className="cso-stat-row">
//                 <div className="cso-stat">
//                   <span className="cso-stat-label">Est. Total</span>
//                   <span className="cso-stat-value indigo">₹{t.total.toFixed(2)}</span>
//                 </div>
//                 <div className="cso-stat">
//                   <span className="cso-stat-label">Total Discount</span>
//                   <span className="cso-stat-value" style={{ color: t.discount > 0 ? "#c0392b" : "#ccc" }}>
//                     {t.discount > 0 ? `−₹${t.discount.toFixed(2)}` : "₹0.00"}
//                   </span>
//                 </div>
//                 <div className="cso-stat">
//                   <span className="cso-stat-label">Total Base PCS</span>
//                   <span className="cso-stat-value">{totalBasePCS}<span className="cso-stat-unit"> pcs</span></span>
//                 </div>
//                 <div className="cso-stat">
//                   <span className="cso-stat-label">Line Items</span>
//                   <span className="cso-stat-value">{lineCount}</span>
//                 </div>
//               </div>
//               <div className="cso-footer-note">
//                 * Estimated total — final amount recalculated by backend.
//               </div>
//             </div>

//             <div className="cso-totals">
//               <div className="cso-totals-header">
//                 <span className="cso-card-label">Order Summary</span>
//               </div>
//               <div className="cso-totals-inner">
//                 <div className="totals-row">
//                   <span className="totals-label">Subtotal</span>
//                   <span className="totals-value">₹{t.subtotal.toFixed(2)}</span>
//                 </div>
//                 <div className="totals-row">
//                   <span className="totals-label">Discount</span>
//                   <span className={`totals-value ${t.discount > 0 ? "red" : ""}`}>
//                     {t.discount > 0 ? `− ₹${t.discount.toFixed(2)}` : "₹0.00"}
//                   </span>
//                 </div>
//                 <div className="totals-row">
//                   <span className="totals-label">Taxable Amount</span>
//                   <span className="totals-value">₹{t.taxable.toFixed(2)}</span>
//                 </div>
//                 <div className="totals-row">
//                   <span className="totals-label">CGST</span>
//                   <span className="totals-value">₹{t.cgst.toFixed(2)}</span>
//                 </div>
//                 <div className="totals-row">
//                   <span className="totals-label">SGST</span>
//                   <span className="totals-value">₹{t.sgst.toFixed(2)}</span>
//                 </div>
//                 <hr className="totals-divider" />
//                 <div className="totals-grand">
//                   <span className="totals-grand-label">Total</span>
//                   <span className="totals-grand-value">₹{t.total.toFixed(2)}</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="cso-confirm-row">
//             <button
//               className="btn btn-confirm"
//               onClick={createOrder}
//               disabled={submitting || lineCount === 0}
//             >
//               <ShoppingCart size={16} />
//               {submitting ? "Processing…" : "Create Sales Order"}
//             </button>
//           </div>
//         </div>

//         {/* ── SALES ORDERS LIST CARD ── */}
//         <div className="cso-card">
//           <div className="cso-card-header">
//             <span className="cso-card-label">Sales Orders · {sortedOrders.length} total</span>
//           </div>

//           <div className="filter-bar">
//             <input
//               placeholder="Search SO No / Customer…"
//               className="cso-input"
//               value={search}
//               onChange={e => {
//                 setSearch(e.target.value)
//                 setCurrentPage(1)
//               }}
//             />

//             <div className="cso-select-wrap" style={{ display: "inline-block" }}>
//               <select
//                 className="cso-select"
//                 value={statusFilter}
//                 onChange={e => {
//                   setStatusFilter(e.target.value)
//                   setCurrentPage(1)
//                 }}
//               >
//                 <option value="ALL">All Status</option>
//                 <option value="DRAFT">DRAFT</option>
//                 <option value="RELEASED">RELEASED</option>
//                 <option value="APPROVED">APPROVED</option>
//                 <option value="REJECTED">REJECTED</option>
//                 <option value="INVOICED">INVOICED</option>
//                 <option value="DISPATCHED">DISPATCHED</option>
//                 <option value="PAID">PAID</option>
//                 <option value="CLOSED">CLOSED</option>
//                 <option value="CANCELLED">CANCELLED</option>
//               </select>
//               <span className="cso-select-icon"><ChevronDown size={14} /></span>
//             </div>

//             <button className="sort-btn" onClick={() => setSortOrder(prev => (prev === "asc" ? "desc" : "asc"))}>
//               Sort Date {sortOrder === "asc" ? "↑" : "↓"}
//             </button>
//           </div>

//           <div className="cso-table-wrap">
//             <table className="cso-table list-table">
//               <thead>
//                 <tr>
//                   <th>Order No</th>
//                   <th>Customer</th>
//                   <th>Date</th>
//                   <th className="r">Amount</th>
//                   <th className="c">Status</th>
//                   <th className="c">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {paginatedOrders.map(o => {
//                   const balance = (o.grand_total ?? 0) - (o.paid_amount ?? 0)
//                   return (
//                     <tr key={o.id}>
//                       <td className="order-no-cell">{o.order_no || `#${o.id}`}</td>
//                       <td>{o.customer_name}</td>
//                       <td>{new Date(o.order_date).toLocaleString("en-IN")}</td>
//                       <td className="amount-cell">
//                         ₹{o.grand_total?.toFixed(2)}
//                         {typeof o.paid_amount === "number" && (
//                           <>
//                             <span className="amount-sub paid">Paid ₹{o.paid_amount.toFixed(2)}</span>
//                             <span className="amount-sub balance">Bal ₹{balance.toFixed(2)}</span>
//                           </>
//                         )}
//                       </td>
//                       <td style={{ textAlign: "center" }}>
//                         <StatusBadge status={o.status} />
//                       </td>
//                       <td style={{ textAlign: "center" }}>
//                         <button className="view-btn" title="View" onClick={() => navigate(`/orders/${o.id}`)}>
//                           <Eye size={16} />
//                         </button>
//                       </td>
//                     </tr>
//                   )
//                 })}
//                 {paginatedOrders.length === 0 && (
//                   <tr>
//                     <td colSpan={6}>
//                       <div className="empty-state">
//                         <Package size={40} strokeWidth={1} color="#c7d2fe" />
//                         <div className="empty-state-text">No sales orders found</div>
//                         <div className="empty-state-sub">Try adjusting your search or filters</div>
//                       </div>
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           <div className="pagination-row">
//             <span>Page {currentPage} of {totalPages}</span>
//             <div style={{ display: "flex", gap: 8 }}>
//               <button
//                 className="page-btn"
//                 disabled={currentPage === 1}
//                 onClick={() => setCurrentPage(prev => prev - 1)}
//               >
//                 Prev
//               </button>
//               <button
//                 className="page-btn primary"
//                 disabled={currentPage === totalPages || totalPages === 0}
//                 onClick={() => setCurrentPage(prev => prev + 1)}
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }













import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"
import { Plus, Trash2, Eye, ShoppingCart, ChevronDown, Package, AlertTriangle } from "lucide-react"
import toast from "react-hot-toast"
import StatusBadge from "@/components/common/StatusBadge"

/* ================= TYPES ================= */

interface Product {
  id: number
  product: string
  selling_price: number
  gst: number
  pcs_per_box?: number
  box_per_crate?: number
  uom?: string
  moq?: number
}

const UOM_MAP: Record<string, number> = { PCS: 1, BOX: 3, CRATE: 4 }

interface Customer {
  id: number
  name: string
  beat_id?: number
  phone?: string
  email?: string
  gst_no?: string
  credit_limit?: number
  outstanding_amount?: number
  payment_term_name?: string
  payment_term_days?: number
  payment_term_id?: number
  address?: string
  city?: string
  pincode?: string
}

interface Scheme {
  scheme_id: number
  scheme_name: string
  scheme_code?: string
  benefit_type: string
  buy_qty?: number
  free_qty?: number
  discount_percent?: number
  flat_amount?: number
}

function schemeLabel(s: Scheme): string {
  if (s.benefit_type === "DISCOUNT" && typeof s.discount_percent === "number") {
    return `${s.scheme_name} (${s.discount_percent}% Discount)`
  }
  if (s.benefit_type === "BUY_GET" && s.buy_qty && s.free_qty) {
    return `${s.scheme_name} (Buy ${s.buy_qty} Get ${s.free_qty} Free)`
  }
  if (s.benefit_type === "FLAT" && typeof s.flat_amount === "number") {
    return `${s.scheme_name} (Flat ₹${s.flat_amount} Off)`
  }
  return s.scheme_name
}

interface OrderItem {
  product_id: number | ""
  qty: number
  uom_id: number
  pcs_per_box: number
  box_per_crate: number
  pcs_price: number
  box_price: number
  crate_price: number
  gst: number
  discount_percent: number
  amount: number
  base_qty: number
  subtotal: number
  gst_amount: number
  discount_amount: number
  scheme_id: number | null
  available_schemes: Scheme[]
  free_qty: number
}

function calcItem(
  item: OrderItem,
  qty: number,
  uom_id: number,
  discount_percent?: number,
  free_qty?: number
): OrderItem {
  const disc = discount_percent !== undefined ? discount_percent : item.discount_percent
  const freeQty = free_qty !== undefined ? free_qty : item.free_qty
  let unitPrice = item.pcs_price
  let actualPCS = qty
  if (uom_id === 3) {
    unitPrice = item.box_price
    actualPCS = qty * item.pcs_per_box
  } else if (uom_id === 4) {
    unitPrice = item.crate_price
    actualPCS = qty * item.pcs_per_box * item.box_per_crate
  }
  const base = unitPrice * qty
  const discountAmt = (base * (disc || 0)) / 100
  const taxableAmt = base - discountAmt
  const gstAmt = (taxableAmt * item.gst) / 100
  return {
    ...item,
    qty,
    uom_id,
    discount_percent: disc,
    free_qty: freeQty || 0,
    amount: taxableAmt + gstAmt,
    base_qty: actualPCS,
    subtotal: base,
    gst_amount: gstAmt,
    discount_amount: discountAmt,
  }
}

interface Beat {
  id: number
  beat_name: string
}

interface StockEntry {
  product_id: number
  available_qty: number
  reserved_qty: number
  restricted_qty: number
}

interface Order {
  id: number
  order_no: string
  customer_name: string
  order_date: string
  grand_total: number
  status: string
  customer_po_no?: string
  invoice_id?: number
  paid_amount?: number
}

/* ================= PAGE ================= */

export default function OrdersPage() {
  const navigate = useNavigate()

  const [products, setProducts] = useState<Product[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [stockMap, setStockMap] = useState<Record<number, StockEntry>>({})
  const [loading, setLoading] = useState(true)

  const [customerId, setCustomerId] = useState<number | "">("")
  const [orderDate, setOrderDate] = useState("")
  const [vendorPoNo, setVendorPoNo] = useState("")
  const [vendorPoDate, setVendorPoDate] = useState("")

  const [beats, setBeats] = useState<Beat[]>([])
  const [beatId, setBeatId] = useState<number | "">("")

  const blankItem = (): OrderItem => ({
    product_id: "", qty: 0, uom_id: 1,
    pcs_per_box: 1, box_per_crate: 1,
    pcs_price: 0, box_price: 0, crate_price: 0,
    gst: 0, discount_percent: 0,
    amount: 0, base_qty: 0, subtotal: 0,
    gst_amount: 0, discount_amount: 0,
    scheme_id: null, available_schemes: [],
    free_qty: 0,
  })

  const [items, setItems] = useState<OrderItem[]>([blankItem()])

  const [submitting, setSubmitting] = useState(false)

  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("ALL")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    loadData()
    resetOrderDate()
  }, [])

  const resetOrderDate = () => setOrderDate(new Date().toISOString().slice(0, 16))

  const loadData = async () => {
    const [p, c, o, b, s] = await Promise.all([
      api.get("/products/"),
      api.get("/customers/"),
      api.get("/orders/"),
      api.get("/beats/"),
      api.get("/stock/"),
    ])

    setProducts(p.data || [])
    setCustomers(c.data || [])
    setOrders(o.data || [])
    setBeats(b.data || [])

    const stockLookup: Record<number, StockEntry> = {}
    ;(s.data || []).forEach((row: StockEntry) => {
      stockLookup[row.product_id] = row
    })
    setStockMap(stockLookup)

    setLoading(false)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 400)
    return () => clearTimeout(timer)
  }, [search])

  /* ================= DERIVED CUSTOMER ================= */

  const selectedCustomer = customers.find(c => c.id === customerId)
  const availableCredit =
    selectedCustomer && typeof selectedCustomer.credit_limit === "number"
      ? selectedCustomer.credit_limit - (selectedCustomer.outstanding_amount ?? 0)
      : null

  useEffect(() => {
    if (!customerId) {
      setBeatId("")
      return
    }
    const customer = customers.find(c => c.id === customerId)
    if (customer?.beat_id) {
      setBeatId(customer.beat_id)
    } else {
      setBeatId("")
    }
  }, [customerId, customers])

  /* ================= ITEMS ================= */

  const addItem = () => setItems(prev => [...prev, blankItem()])

  const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i))

  const onProductSelect = (index: number, productId: number) => {
    const product = products.find(p => p.id === productId)
    if (!product) return
    const alreadyExists = items.some((it, i) => i !== index && it.product_id === productId)
    if (alreadyExists) { toast.error("This product is already added."); return }
    const pcsPerBox = product.pcs_per_box || 1
    const boxPerCrate = product.box_per_crate || 1
    const updated: OrderItem = {
      ...blankItem(),
      product_id: product.id,
      pcs_per_box: pcsPerBox,
      box_per_crate: boxPerCrate,
      pcs_price: product.selling_price,
      box_price: product.selling_price * pcsPerBox,
      crate_price: product.selling_price * pcsPerBox * boxPerCrate,
      gst: product.gst,
      uom_id: (product.uom && UOM_MAP[product.uom]) || 1,
    }
    const copy = [...items]
    copy[index] = updated
    setItems(copy)
  }

  const updateItem = (index: number, qty: number, uom_id: number) => {
    setItems(prev => {
      const copy = [...prev]
      if (!copy[index].product_id) return copy
      const row = copy[index]
      // If a scheme is currently applied, re-derive its effect against the new qty/uom
      // so discount/free-qty stay correct instead of freezing at the old value.
      const scheme = row.scheme_id
        ? row.available_schemes.find(s => s.scheme_id === row.scheme_id)
        : undefined
      copy[index] = applySchemeToItem(row, qty, uom_id, scheme, row.scheme_id ?? null)
      return copy
    })
  }

  const updateDiscount = (index: number, discount_percent: number) => {
    setItems(prev => {
      const copy = [...prev]
      if (!copy[index].product_id) return copy
      // Manually editing the discount box clears any applied scheme, since the
      // scheme's own effect and a free-typed override shouldn't both apply silently.
      copy[index] = calcItem(
        { ...copy[index], scheme_id: null },
        copy[index].qty,
        copy[index].uom_id,
        discount_percent,
        0
      )
      return copy
    })
  }

  /**
   * Central place that turns a Scheme (of any benefit_type) into concrete
   * discount_percent / free_qty values and runs them through calcItem.
   */
  function applySchemeToItem(
    row: OrderItem,
    qty: number,
    uom_id: number,
    scheme: Scheme | undefined,
    scheme_id: number | null
  ): OrderItem {
    if (!scheme) {
      return calcItem({ ...row, scheme_id: null }, qty, uom_id, 0, 0)
    }

    if (scheme.benefit_type === "DISCOUNT") {
      return calcItem(
        { ...row, scheme_id },
        qty,
        uom_id,
        scheme.discount_percent || 0,
        0
      )
    }

    if (scheme.benefit_type === "FLAT") {
      // Convert flat amount into an equivalent % of this line's base amount
      // so it flows through the same taxable/GST math as a percent discount.
      const unitPrice = uom_id === 3 ? row.box_price : uom_id === 4 ? row.crate_price : row.pcs_price
      const base = unitPrice * qty
      const effectivePercent = base > 0 ? Math.min(100, ((scheme.flat_amount || 0) / base) * 100) : 0
      return calcItem({ ...row, scheme_id }, qty, uom_id, effectivePercent, 0)
    }

    if (scheme.benefit_type === "BUY_GET") {
      // BUY_GET doesn't reduce price — it grants extra free units.
      // Compute how many free units this qty earns, store it on the row,
      // and leave discount_percent at 0 (price itself is untouched).
      const buyQty = scheme.buy_qty || 0
      const freeQtyPer = scheme.free_qty || 0
      const timesEarned = buyQty > 0 ? Math.floor(qty / buyQty) : 0
      const earnedFree = timesEarned * freeQtyPer
      return calcItem({ ...row, scheme_id }, qty, uom_id, 0, earnedFree)
    }

    return calcItem({ ...row, scheme_id }, qty, uom_id, 0, 0)
  }

  const updateScheme = (index: number, scheme_id: number | null) => {
    setItems(prev => {
      const copy = [...prev]
      const row = copy[index]
      const scheme = row.available_schemes.find(s => s.scheme_id === scheme_id)
      copy[index] = applySchemeToItem(row, row.qty, row.uom_id, scheme, scheme_id)
      return copy
    })
  }

  /* ================= APPLICABLE SCHEMES ================= */
  // Fires once customer, order date, or any line's product/base-qty settles
  // (debounced so it doesn't fire on every keystroke while typing qty).

  const schemeLookupKey = items.map(i => `${i.product_id}:${i.base_qty}`).join("|")

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchApplicableSchemes()
    }, 400)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customerId, orderDate, schemeLookupKey])

  const fetchApplicableSchemes = async () => {
    if (!customerId) return

    const validItems = items
      .map((it, idx) => ({ idx, product_id: it.product_id, quantity: it.base_qty }))
      .filter(it => it.product_id && it.quantity > 0)

    if (!validItems.length) return

    try {
      const res = await api.post("/schemes/applicable", {
        customer_id: customerId,
        order_date: orderDate.split("T")[0],
        items: validItems.map(({ product_id, quantity }) => ({
            product_id,
            quantity,
        })),

    });
      // Backend may respond either as { items: [{ product_id, schemes }] }
      // (per-product scheme lists) or as a flat Scheme[] applied uniformly
      // — handle both shapes defensively.
      const responseItems: { product_id: number; schemes: Scheme[] }[] = Array.isArray(res.data)
        ? []
        : res.data?.items || []
      const flatSchemes: Scheme[] = Array.isArray(res.data) ? res.data : []

      setItems(prev => {
        const copy = [...prev]
        validItems.forEach(({ idx, product_id }) => {
          const match = responseItems.find(r => r.product_id === product_id)
          const schemes = match?.schemes ?? flatSchemes
          const stillValid = schemes.some(s => s.scheme_id === copy[idx].scheme_id)

          if (stillValid) {
            // Scheme is still valid — recompute its effect in case discount/flat/buy_get
            // values changed server-side, so displayed totals stay accurate.
            const scheme = schemes.find(s => s.scheme_id === copy[idx].scheme_id)
            copy[idx] = applySchemeToItem(
              { ...copy[idx], available_schemes: schemes },
              copy[idx].qty,
              copy[idx].uom_id,
              scheme,
              copy[idx].scheme_id
            )
          } else {
            copy[idx] = applySchemeToItem(
              { ...copy[idx], available_schemes: schemes },
              copy[idx].qty,
              copy[idx].uom_id,
              undefined,
              null
            )
          }
        })
        return copy
      })
    } catch (err) {
      // Non-fatal — scheme lookup failing shouldn't block order entry.
      console.error("Failed to fetch applicable schemes", err)
    }
  }

  /* ================= TOTALS ================= */

  const subtotal   = items.reduce((s, i) => s + i.subtotal, 0)
  const discount    = items.reduce((s, i) => s + i.discount_amount, 0)
  const taxable     = subtotal - discount
  const totalGst    = items.reduce((s, i) => s + i.gst_amount, 0)
  const cgst        = totalGst / 2
  const sgst        = totalGst / 2
  const total       = taxable + totalGst
  const t = { subtotal, discount, taxable, cgst, sgst, total }

  const lineCount = items.filter(i => i.product_id && i.qty > 0).length
  const totalBasePCS = items.reduce((s, i) => s + i.base_qty, 0)
  const creditExceeded =
    !!selectedCustomer?.credit_limit &&
    (selectedCustomer.outstanding_amount ?? 0) > selectedCustomer.credit_limit

  /* ================= CREATE ORDER ================= */

  const createOrder = async () => {
    if (!customerId) return toast.error("Select customer")
    if (!beatId) return toast.error("Select beat")

    if (creditExceeded) {
      toast.error("Customer credit limit exceeded. Order cannot be placed.")
      return
    }

    const validItems = items.filter(i => i.product_id && i.qty > 0)
    if (!validItems.length) return toast.error("Add at least one item with quantity")

    const productIds = validItems.map(i => i.product_id)
    if (new Set(productIds).size !== productIds.length) {
      toast.error("Duplicate products are not allowed. Please merge rows.")
      return
    }

    for (const item of validItems) {
      const p = products.find(x => x.id === item.product_id)
      if (p?.moq && item.base_qty < p.moq) {
        toast.error(`Qty for "${p.product}" is below MOQ of ${p.moq}`)
        return
      }
    }

    // NOTE: `status` is intentionally omitted — the backend always creates
    // new sales orders in DRAFT status. `beat_id` is also omitted from the
    // payload since it's no longer part of OrderCreate; the beat selector
    // above is kept for UI/reporting purposes only. If your backend truly
    // has no concept of beat anymore, remove the beat field/validation too.
    const payload = {
      customer_id: customerId,
      order_date: orderDate,
      vendor_po_no: vendorPoNo || null,
      vendor_po_date: vendorPoDate || null,
      payment_term_id: selectedCustomer?.payment_term_id || null,
      items: validItems.map(i => {
        const p = products.find(x => x.id === i.product_id)!
        // Convert the selected UOM back into box/pcs quantities for the backend
        const boxQty = i.uom_id === 3 ? i.qty : i.uom_id === 4 ? i.qty * i.box_per_crate : 0
        const pcsQty = i.uom_id === 1 ? i.qty : 0
        return {
          product_id: i.product_id,
          uom_id: i.uom_id,
          qty: i.qty,
          box_qty: boxQty,
          pcs_qty: pcsQty,
          pcs_per_box: i.pcs_per_box,
          box_per_crate: i.box_per_crate,
          price: p.selling_price,
          discount_percent: i.discount_percent,
          cgst_percent: p.gst / 2,
          sgst_percent: p.gst / 2,
          scheme_id: i.scheme_id ?? null,
          free_qty: i.free_qty || 0,
        }
      }),
    }

    try {
      setSubmitting(true)
      const res = await api.post("/orders/", payload)
      await loadData()
      const orderNo = res?.data?.order_no
      toast.success(
        orderNo
          ? `Sales Order ${orderNo} created successfully. Current Status: DRAFT`
          : "Sales Order created successfully. Current Status: DRAFT"
      )
      setItems([blankItem()])
      setCustomerId("")
      setBeatId("")
      setVendorPoNo("")
      setVendorPoDate("")
      resetOrderDate()
    } catch (err: any) {
      toast.error(err?.response?.data?.detail || "Failed to create sales order")
    } finally {
      setSubmitting(false)
    }
  }

  /* ================= LIST DERIVED ================= */

  const filteredOrders = orders.filter(o => {
    const matchesSearch =
      o.customer_name?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      o.order_no?.toLowerCase().includes(debouncedSearch.toLowerCase())
    const matchesStatus = statusFilter === "ALL" || o.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    const dateA = new Date(a.order_date).getTime()
    const dateB = new Date(b.order_date).getTime()
    return sortOrder === "asc" ? dateA - dateB : dateB - dateA
  })

  const totalPages = Math.ceil(sortedOrders.length / pageSize) || 1
  const paginatedOrders = sortedOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  if (loading) {
    return (
      <div className="cso-root">
        <div className="empty-state">
          <Package size={40} strokeWidth={1} color="#c7d2fe" />
          <div className="empty-state-text">Loading…</div>
        </div>
      </div>
    )
  }

  /* ================= UI ================= */

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --indigo: #4338ca;
          --indigo-light: #6366f1;
          --indigo-xlight: #e0e7ff;
          --indigo-bg: #eef2ff;
          --indigo-border: #c7d2fe;
          --indigo-dark: #3730a3;
        }

        .cso-root {
          font-family: 'DM Sans', sans-serif;
          background: #f5f5f8;
          min-height: 100vh;
          padding: 36px 32px 64px;
          color: #1a1a2e;
        }
        .cso-page-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }
        .cso-eyebrow {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--indigo);
          margin-bottom: 5px;
        }
        .cso-title {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -0.6px;
          line-height: 1;
        }
        .cso-card {
          background: #fff;
          border: 1.5px solid #e0e0ef;
          border-radius: 14px;
          overflow: hidden;
          margin-bottom: 16px;
          box-shadow: 0 2px 8px rgba(67,56,202,0.06);
        }
        .cso-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 20px;
          border-bottom: 1px solid #ededf7;
          background: #f8f8fc;
        }
        .cso-card-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #aaa;
        }
        .cso-body { padding: 20px 22px; }
        .cso-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }
        @media (max-width: 720px) { .cso-grid-2 { grid-template-columns: 1fr; } }
        .field-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #999;
          margin-bottom: 6px;
          display: block;
        }
        .field-label .req { color: #e53e3e; }
        .cso-select-wrap { position: relative; }
        .cso-select, .cso-input {
          width: 100%;
          appearance: none;
          border: 1.5px solid #d0d0e8;
          border-radius: 9px;
          padding: 11px 14px;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          background: #f8f8fc;
          cursor: pointer;
          outline: none;
          transition: border-color 0.15s, background 0.15s;
          color: #1a1a2e;
        }
        .cso-input { cursor: text; }
        .cso-select { padding-right: 40px; }
        .cso-select:focus, .cso-input:focus { border-color: var(--indigo); background: #fff; }
        .cso-select-icon {
          position: absolute; right: 13px; top: 50%;
          transform: translateY(-50%);
          pointer-events: none; color: #aaa;
        }
        /* ── CUSTOMER DETAIL PANEL ── */
        .customer-panel {
          margin-top: 16px;
          background: var(--indigo-bg);
          border: 1px solid var(--indigo-border);
          border-radius: 12px;
          padding: 16px 18px;
        }
        .customer-panel-title {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--indigo);
          margin-bottom: 10px;
        }
        .customer-panel-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 6px 20px;
          font-size: 13px;
        }
        @media (max-width: 720px) { .customer-panel-grid { grid-template-columns: 1fr; } }
        .customer-panel-row { display: flex; gap: 6px; }
        .customer-panel-key { color: #888; font-weight: 600; white-space: nowrap; }
        .customer-panel-val { color: #1a1a2e; font-weight: 500; }
        .credit-value { font-family: 'JetBrains Mono', monospace; font-weight: 700; }
        .credit-value.positive { color: #1a8a4a; }
        .credit-value.negative { color: #c0392b; }
        .credit-warning {
          margin-top: 10px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #fff0f0;
          color: #c0392b;
          border: 1px solid #f5c6c6;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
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
        .btn-add {
          background: var(--indigo); color: #fff;
          box-shadow: 0 2px 8px rgba(67,56,202,0.28);
        }
        .btn-confirm {
          background: #1a1a2e; color: #fff;
          box-shadow: 0 2px 10px rgba(0,0,0,0.15);
          padding: 12px 28px; font-size: 14px;
        }
        .btn-confirm:not(:disabled):hover { background: var(--indigo); opacity: 1; }
        .btn-outline {
          background: #fff;
          color: #444;
          border: 1.5px solid #d0d0e8;
        }
        .btn-outline:hover { border-color: var(--indigo); color: var(--indigo); opacity: 1; }
        /* ── TABLE ── */
        .cso-table-wrap { overflow-x: auto; }
        .cso-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .cso-table thead th {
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
        .cso-table thead th.r { text-align: right; }
        .cso-table thead th.c { text-align: center; }
        .cso-table tbody tr { border-bottom: 1px solid #f3f2f9; transition: background 0.1s; }
        .cso-table tbody tr:last-child { border-bottom: none; }
        .cso-table tbody tr:hover { background: #f9f9fd; }
        .cso-table tbody td { padding: 10px 14px; vertical-align: middle; }
        .cso-product-select {
          width: 100%; min-width: 180px;
          appearance: none;
          border: 1.5px solid #d0d0e8;
          border-radius: 7px;
          padding: 7px 10px;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          background: #fff;
          cursor: pointer; outline: none;
          color: #1a1a2e;
          transition: border-color 0.15s;
        }
        .cso-product-select:focus { border-color: var(--indigo); }
        .cso-product-select.empty { color: #bbb; }
        .price-badge {
          display: inline-block;
          margin-top: 6px;
          background: var(--indigo-bg);
          color: var(--indigo);
          border: 1px solid var(--indigo-border);
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; font-weight: 700;
          padding: 2px 8px; border-radius: 5px;
        }
        .stock-badges { display: flex; gap: 4px; flex-wrap: wrap; justify-content: center; }
        .ratio-badge {
          display: inline-flex; align-items: center; justify-content: center;
          background: #f3f3f9; border: 1px solid #e0e0ef; border-radius: 6px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; font-weight: 600; color: #888;
          padding: 3px 9px; min-width: 32px;
        }
        .ratio-badge.empty { color: #ccc; background: transparent; border-color: transparent; }
        .price-cell {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px; color: #666; text-align: right;
        }
        .cso-uom-select {
          appearance: none;
          border: 1.5px solid #d0d0e8;
          border-radius: 7px;
          padding: 6px 10px;
          font-size: 12px;
          font-family: 'JetBrains Mono', monospace;
          font-weight: 700;
          background: #fff;
          cursor: pointer; outline: none;
          transition: border-color 0.15s, background 0.15s;
        }
        .cso-uom-select:disabled { cursor: not-allowed; opacity: 0.5; }
        .cso-uom-select.pcs   { background: var(--indigo-bg); color: var(--indigo); border-color: var(--indigo-border); }
        .cso-uom-select.box   { background: #fff7e6; color: #b35d00; border-color: #f5dfa0; }
        .cso-uom-select.crate { background: #f5eeff; color: #6e30b8; border-color: #d9bff5; }
        .cso-scheme-wrap { position: relative; display: inline-block; width: 100%; min-width: 150px; }
        .cso-scheme-select {
          width: 100%;
          appearance: none;
          border: 1.5px solid #d0d0e8;
          border-radius: 7px;
          padding: 6px 26px 6px 8px;
          font-size: 12px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          background: #fff;
          cursor: pointer; outline: none;
          color: #1a1a2e;
          transition: border-color 0.15s;
        }
        .cso-scheme-select:focus { border-color: var(--indigo); }
        .cso-scheme-select.empty { color: #bbb; font-weight: 500; }
        .cso-select-icon-sm {
          position: absolute; right: 8px; top: 50%;
          transform: translateY(-50%);
          pointer-events: none; color: #aaa;
        }
        .scheme-applied {
          margin-top: 4px;
          font-size: 10px; font-weight: 700;
          color: #1a8a4a;
        }
        .scheme-applied.none { color: #bbb; font-weight: 600; }
        .gst-tag {
          display: inline-block;
          background: #f3f3f9; border: 1px solid #e0e0ef; border-radius: 5px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; color: #888; padding: 2px 6px; font-weight: 600;
        }
        .moq-tag {
          font-size: 10px; color: #b35d00; background: #fff7e6;
          border-radius: 4px; padding: 2px 5px; margin-top: 3px;
          display: inline-block; font-weight: 700;
        }
        .discount-amt {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; color: #e53e3e;
          margin-top: 2px; display: block;
          font-weight: 600;
        }
        .free-qty-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; color: #1a8a4a;
          margin-top: 2px; display: block;
          font-weight: 700;
        }
        .base-pcs-cell {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px; font-weight: 600; text-align: center;
        }
        .base-pcs-zero  { color: #ddd; }
        .base-pcs-pcs   { color: var(--indigo); }
        .base-pcs-box   { color: #b35d00; }
        .base-pcs-crate { color: #6e30b8; }
        .stock-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; font-weight: 700;
          padding: 2px 7px; border-radius: 4px;
        }
        .stock-tag.avl  { background: #e8f9ee; color: #1a8a4a; }
        .stock-tag.res  { background: #fff7e6; color: #b35d00; }
        .stock-tag.restr{ background: #fff0f0; color: #c0392b; }
        .cso-qty-input {
          border: 1.5px solid #d0d0e8;
          border-radius: 7px;
          padding: 6px 8px; width: 64px;
          text-align: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px; font-weight: 600;
          outline: none; background: #fff;
          transition: border-color 0.15s;
          color: #1a1a2e;
        }
        .cso-qty-input:focus { border-color: var(--indigo); }
        .cso-qty-input:disabled { background: #f7f7f7; color: #999; }
        .cso-discount-wrap { position: relative; display: inline-flex; align-items: center; }
        .cso-discount-input {
          border: 1.5px solid #d0d0e8;
          border-radius: 7px;
          padding: 6px 22px 6px 8px;
          width: 64px;
          text-align: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px; font-weight: 600;
          outline: none; background: #fff;
          transition: border-color 0.15s, background 0.15s;
          color: #1a1a2e;
        }
        .cso-discount-input:focus { border-color: #e53e3e; background: #fff5f5; }
        .cso-discount-pct {
          position: absolute; right: 7px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; font-weight: 700;
          color: #aaa; pointer-events: none;
        }
        .total-qty-cell {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px; font-weight: 700;
          color: var(--indigo); text-align: center;
        }
        .del-btn {
          background: none; border: none; cursor: pointer;
          color: #ddd; padding: 5px; border-radius: 6px;
          transition: color 0.15s, background 0.15s;
          display: flex; align-items: center;
        }
        .del-btn:hover { color: #e53e3e; background: #fff0f0; }
        .dash { color: #d8d5df; }
        /* ── EMPTY STATE ── */
        .empty-state { text-align: center; padding: 52px 20px; }
        .empty-state-text { font-size: 14px; font-weight: 500; color: #c0bdc8; margin-top: 14px; }
        .empty-state-sub  { font-size: 12px; margin-top: 5px; color: #d8d5df; }
        /* ── FOOTER ── */
        .cso-footer-grid {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 24px;
          padding: 24px;
          align-items: start;
        }
        @media (max-width: 720px) { .cso-footer-grid { grid-template-columns: 1fr; } }
        .cso-stat-row { display: flex; gap: 28px; flex-wrap: wrap; margin-bottom: 14px; }
        .cso-stat { display: flex; flex-direction: column; gap: 3px; }
        .cso-stat-label {
          font-size: 9.5px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase; color: #b0adc4;
        }
        .cso-stat-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 20px; font-weight: 700;
          color: #1a1a2e; letter-spacing: -0.4px; line-height: 1;
        }
        .cso-stat-value.indigo { color: var(--indigo); }
        .cso-stat-unit { font-size: 11px; font-family: 'DM Sans', sans-serif; color: #bbb; }
        .cso-footer-note { font-size: 11px; color: #c8c5cf; font-style: italic; }
        .cso-totals {
          min-width: 300px;
          background: #f8f8fc;
          border: 1.5px solid #e0e0ef;
          border-radius: 12px;
          overflow: hidden;
        }
        .cso-totals-header { padding: 11px 20px; border-bottom: 1px solid #ededf7; background: #f3f3f9; }
        .cso-totals-inner { padding: 18px 22px; }
        .totals-row { display: flex; align-items: center; justify-content: space-between; padding: 5px 0; font-size: 13px; }
        .totals-label { color: #777; font-weight: 500; }
        .totals-value { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; color: #1a1a2e; }
        .totals-value.red { color: #c0392b; }
        .totals-divider { border: none; border-top: 1.5px solid #e0e0ef; margin: 10px 0; }
        .totals-grand { display: flex; align-items: center; justify-content: space-between; padding-top: 8px; }
        .totals-grand-label { font-size: 15px; font-weight: 700; color: #1a1a2e; }
        .totals-grand-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 22px; font-weight: 700;
          color: var(--indigo); letter-spacing: -0.5px;
        }
        .cso-confirm-row { display: flex; justify-content: flex-end; padding: 0 24px 24px; }
        /* ── LIST FILTER BAR ── */
        .filter-bar {
          display: flex; gap: 10px; flex-wrap: wrap; align-items: center;
          padding: 16px 20px; border-bottom: 1px solid #ededf7;
        }
        .filter-bar .cso-input, .filter-bar .cso-select { width: auto; min-width: 200px; padding: 9px 12px; }
        .filter-bar .cso-select { padding-right: 32px; min-width: 160px; }
        .sort-btn {
          border: 1.5px solid #d0d0e8; background: #fff; border-radius: 9px;
          padding: 9px 14px; font-size: 13px; font-weight: 600; cursor: pointer;
          font-family: 'DM Sans', sans-serif; color: #444;
          transition: border-color 0.15s, color 0.15s;
        }
        .sort-btn:hover { border-color: var(--indigo); color: var(--indigo); }
        /* ── LIST TABLE ── */
        .list-table thead th { background: var(--indigo); color: #fff; }
        .order-no-cell {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px; font-weight: 700; color: var(--indigo);
        }
        .amount-cell {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px; font-weight: 700; color: #1a1a2e; text-align: right;
        }
        .amount-sub {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; font-weight: 600; color: #aaa; text-align: right;
        }
        .amount-sub.paid { color: #1a8a4a; }
        .amount-sub.balance { color: #c0392b; }
        .view-btn {
          background: var(--indigo-bg); border: 1px solid var(--indigo-border);
          color: var(--indigo); padding: 6px; border-radius: 7px;
          cursor: pointer; display: inline-flex; align-items: center;
          transition: background 0.15s;
        }
        .view-btn:hover { background: var(--indigo-xlight); }
        .pagination-row {
          display: flex; justify-content: space-between; align-items: center;
          padding: 14px 20px; font-size: 13px; color: #777;
        }
        .page-btn {
          border: 1.5px solid #d0d0e8; background: #fff; border-radius: 7px;
          padding: 6px 14px; font-size: 12px; font-weight: 700; cursor: pointer;
          transition: opacity 0.15s;
        }
        .page-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .page-btn.primary { background: var(--indigo); color: #fff; border-color: var(--indigo); }
      `}</style>

      <div className="cso-root">
        {/* ── PAGE HEADER ── */}
        <div className="cso-page-header">
          <div>
            <div className="cso-eyebrow">Sales · New SO</div>
            <div className="cso-title">Create Sales Order</div>
          </div>
        </div>

        {/* ── CUSTOMER & ORDER DETAILS CARD ── */}
        <div className="cso-card">
          <div className="cso-card-header">
            <span className="cso-card-label">Customer &amp; Order Details</span>
          </div>
          <div className="cso-body">
            <div className="cso-grid-2">
              <div>
                <label className="field-label">Customer <span className="req">*</span></label>
                <div className="cso-select-wrap">
                  <select
                    className="cso-select"
                    value={customerId}
                    onChange={e => setCustomerId(e.target.value ? Number(e.target.value) : "")}
                  >
                    <option value="">Select customer</option>
                    {customers.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  <span className="cso-select-icon"><ChevronDown size={14} /></span>
                </div>
              </div>

              <div>
                <label className="field-label">Sales Order Date</label>
                <input
                  type="datetime-local"
                  className="cso-input"
                  value={orderDate}
                  onChange={e => setOrderDate(e.target.value)}
                />
              </div>

              <div>
                <label className="field-label">Beat <span className="req">*</span></label>
                <div className="cso-select-wrap">
                  <select
                    className="cso-select"
                    value={beatId}
                    onChange={e => setBeatId(e.target.value ? Number(e.target.value) : "")}
                  >
                    <option value="">Select beat</option>
                    {beats.map(b => (
                      <option key={b.id} value={b.id}>{b.beat_name}</option>
                    ))}
                  </select>
                  <span className="cso-select-icon"><ChevronDown size={14} /></span>
                </div>
              </div>

              <div />

              <div>
                <label className="field-label">Vendor PO No</label>
                <input
                  type="text"
                  className="cso-input"
                  placeholder="Enter vendor PO number"
                  value={vendorPoNo}
                  onChange={e => setVendorPoNo(e.target.value)}
                />
              </div>

              <div>
                <label className="field-label">Vendor PO Date</label>
                <input
                  type="date"
                  className="cso-input"
                  value={vendorPoDate}
                  onChange={e => setVendorPoDate(e.target.value)}
                />
              </div>
            </div>

            {selectedCustomer && (
              <div className="customer-panel">
                <div className="customer-panel-title">Customer Details</div>
                <div className="customer-panel-grid">
                  <div className="customer-panel-row">
                    <span className="customer-panel-key">Name:</span>
                    <span className="customer-panel-val">{selectedCustomer.name}</span>
                  </div>
                  {selectedCustomer.phone && (
                    <div className="customer-panel-row">
                      <span className="customer-panel-key">Phone:</span>
                      <span className="customer-panel-val">{selectedCustomer.phone}</span>
                    </div>
                  )}
                  {selectedCustomer.email && (
                    <div className="customer-panel-row">
                      <span className="customer-panel-key">Email:</span>
                      <span className="customer-panel-val">{selectedCustomer.email}</span>
                    </div>
                  )}
                  {selectedCustomer.gst_no && (
                    <div className="customer-panel-row">
                      <span className="customer-panel-key">GST:</span>
                      <span className="customer-panel-val">{selectedCustomer.gst_no}</span>
                    </div>
                  )}
                  {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
                    <div className="customer-panel-row">
                      <span className="customer-panel-key">Billing:</span>
                      <span className="customer-panel-val">
                        {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode].filter(Boolean).join(" – ")}
                      </span>
                    </div>
                  )}
                  {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
                    <div className="customer-panel-row">
                      <span className="customer-panel-key">Shipping:</span>
                      <span className="customer-panel-val">
                        {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode].filter(Boolean).join(" – ")}
                      </span>
                    </div>
                  )}
                  {selectedCustomer.payment_term_name && (
                    <div className="customer-panel-row">
                      <span className="customer-panel-key">Payment Term:</span>
                      <span className="customer-panel-val">
                        {selectedCustomer.payment_term_name}
                        {selectedCustomer.payment_term_days ? ` (${selectedCustomer.payment_term_days} days)` : ""}
                      </span>
                    </div>
                  )}
                  {typeof selectedCustomer.credit_limit === "number" && (
                    <>
                      <div className="customer-panel-row">
                        <span className="customer-panel-key">Credit Limit:</span>
                        <span className="customer-panel-val credit-value">₹{selectedCustomer.credit_limit}</span>
                      </div>
                      <div className="customer-panel-row">
                        <span className="customer-panel-key">Outstanding:</span>
                        <span className="customer-panel-val credit-value">₹{selectedCustomer.outstanding_amount ?? 0}</span>
                      </div>
                      <div className="customer-panel-row">
                        <span className="customer-panel-key">Available Credit:</span>
                        <span className={`customer-panel-val credit-value ${(availableCredit ?? 0) >= 0 ? "positive" : "negative"}`}>
                          ₹{(availableCredit ?? 0).toFixed(2)}
                        </span>
                      </div>
                    </>
                  )}
                </div>
                {creditExceeded && (
                  <div className="credit-warning">
                    <AlertTriangle size={13} /> Credit limit exceeded
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── LINE ITEMS CARD ── */}
        <div className="cso-card">
          <div className="cso-card-header">
            <span className="cso-card-label">Line Items · {lineCount} line{lineCount !== 1 ? "s" : ""}</span>
            <button className="btn btn-add" onClick={addItem}>
              <Plus size={14} /> Add Item
            </button>
          </div>
          <div className="cso-table-wrap">
            <table className="cso-table">
              <thead>
                <tr>
                  <th style={{ minWidth: 200 }}>Product</th>
                  <th className="c">Stock</th>
                  <th className="c">PCS / BOX</th>
                  <th className="c">BOX / CRATE</th>
                  <th className="r">Unit Price</th>
                  <th className="c">UOM</th>
                  <th className="c">GST%</th>
                  <th className="c">Discount%</th>
                  <th className="c">Scheme</th>
                  <th className="c">Qty</th>
                  <th className="c">Base PCS</th>
                  <th className="r">Amount (Est.)</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => {
                  const p = products.find(x => x.id === item.product_id)
                  const stock = item.product_id ? stockMap[item.product_id as number] : null
                  const displayPrice =
                    item.uom_id === 3 ? item.box_price
                    : item.uom_id === 4 ? item.crate_price
                    : item.pcs_price
                  const uomSelectClass =
                    item.uom_id === 3 ? "box"
                    : item.uom_id === 4 ? "crate"
                    : "pcs"
                  const basePcsClass =
                    !item.base_qty ? "base-pcs-zero"
                    : item.uom_id === 3 ? "base-pcs-box"
                    : item.uom_id === 4 ? "base-pcs-crate"
                    : "base-pcs-pcs"
                  return (
                    <tr key={idx}>
                      {/* Product */}
                      <td>
                        <select
                          className={`cso-product-select${!item.product_id ? " empty" : ""}`}
                          value={item.product_id}
                          onChange={e => onProductSelect(idx, Number(e.target.value))}
                        >
                          <option value="">Select product…</option>
                          {products.map(p => (
                            <option key={p.id} value={p.id}>{p.product}</option>
                          ))}
                        </select>
                      </td>
                      {/* Stock */}
                      <td style={{ textAlign: "center" }}>
                        {item.product_id && stock ? (
                          <div className="stock-badges">
                            <span className="stock-tag avl">Avl {stock.available_qty}</span>
                            <span className="stock-tag res">Res {stock.reserved_qty}</span>
                            <span className="stock-tag restr">Restr {stock.restricted_qty}</span>
                          </div>
                        ) : <span className="dash">—</span>}
                      </td>
                      {/* PCS/BOX */}
                      <td style={{ textAlign: "center" }}>
                        <span className={`ratio-badge${!item.product_id ? " empty" : ""}`}>
                          {item.product_id ? item.pcs_per_box : "—"}
                        </span>
                      </td>
                      {/* BOX/CRATE */}
                      <td style={{ textAlign: "center" }}>
                        <span className={`ratio-badge${!item.product_id ? " empty" : ""}`}>
                          {item.product_id ? item.box_per_crate : "—"}
                        </span>
                      </td>
                      {/* Unit Price */}
                      <td className="price-cell">
                        {item.product_id ? `₹${displayPrice.toFixed(2)}` : <span className="dash">—</span>}
                      </td>
                      {/* UOM */}
                      <td style={{ textAlign: "center" }}>
                        <select
                          className={`cso-uom-select ${uomSelectClass}`}
                          value={item.uom_id}
                          disabled={!item.product_id}
                          onChange={e => updateItem(idx, item.qty, Number(e.target.value))}
                        >
                          <option value={1}>PCS</option>
                          <option value={3}>BOX</option>
                          <option value={4}>CRATE</option>
                        </select>
                      </td>
                      {/* GST */}
                      <td style={{ textAlign: "center" }}>
                        {item.product_id ? <span className="gst-tag">{item.gst}%</span> : <span className="dash">—</span>}
                      </td>
                      {/* Discount */}
                      <td style={{ textAlign: "center" }}>
                        <div className="cso-discount-wrap">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.1"
                            className="cso-discount-input"
                            value={item.discount_percent || ""}
                            placeholder="0"
                            disabled={!item.product_id}
                            onChange={e => updateDiscount(idx, Math.min(100, Math.max(0, Number(e.target.value))))}
                          />
                          <span className="cso-discount-pct">%</span>
                        </div>
                        {item.discount_amount > 0 && (
                          <span className="discount-amt">−₹{item.discount_amount.toFixed(2)}</span>
                        )}
                      </td>
                      {/* Scheme */}
                      <td style={{ textAlign: "center" }}>
                        {item.product_id ? (
                          <>
                            <div className="cso-scheme-wrap">
                              <select
                                className={`cso-scheme-select${!item.scheme_id ? " empty" : ""}`}
                                value={item.scheme_id ?? ""}
                                onChange={e =>
                                  updateScheme(idx, e.target.value ? Number(e.target.value) : null)
                                }
                              >
                                <option value="">No Scheme</option>
                                {(item.available_schemes || []).map(s => (
                                  <option key={s.scheme_id} value={s.scheme_id}>
                                    {schemeLabel(s)}
                                  </option>
                                ))}
                              </select>
                              <span className="cso-select-icon-sm"><ChevronDown size={12} /></span>
                            </div>
                            <div className={`scheme-applied${item.scheme_id ? "" : " none"}`}>
                              {item.scheme_id
                                ? `✓ ${
                                    (item.available_schemes || []).find(s => s.scheme_id === item.scheme_id)
                                      ?.scheme_name || "Scheme applied"
                                  }`
                                : "No Scheme Selected"}
                            </div>
                            {item.free_qty > 0 && (
                              <div className="free-qty-tag">+{item.free_qty} pcs free</div>
                            )}
                          </>
                        ) : (
                          <span className="dash">—</span>
                        )}
                      </td>
                      {/* Qty */}
                      <td style={{ textAlign: "center" }}>
                        <input
                          type="number"
                          min="0"
                          className="cso-qty-input"
                          value={item.qty || ""}
                          placeholder="0"
                          disabled={!item.product_id}
                          onChange={e => updateItem(idx, Number(e.target.value), item.uom_id)}
                        />
                        {p?.moq && p.moq > 1 && <div className="moq-tag">MOQ {p.moq}</div>}
                      </td>
                      {/* Base PCS */}
                      <td>
                        <span className={`base-pcs-cell ${basePcsClass}`}>
                          {item.product_id && item.base_qty > 0 ? `${item.base_qty} pcs` : <span className="dash">—</span>}
                        </span>
                      </td>
                      {/* Amount */}
                      <td className="amount-cell">
                        {item.qty > 0 ? `₹${item.amount.toFixed(2)}` : <span className="dash">—</span>}
                      </td>
                      {/* Delete */}
                      <td style={{ textAlign: "center" }}>
                        {items.length > 1 && (
                          <button className="del-btn" onClick={() => removeItem(idx)}>
                            <Trash2 size={15} />
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
                {items.length === 0 && (
                  <tr>
                    <td colSpan={13}>
                      <div className="empty-state">
                        <Package size={40} strokeWidth={1} color="#c7d2fe" />
                        <div className="empty-state-text">No products added yet</div>
                        <div className="empty-state-sub">Click "Add Item" to add line items</div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── FOOTER CARD ── */}
        <div className="cso-card">
          <div className="cso-footer-grid">
            <div>
              <div className="cso-stat-row">
                <div className="cso-stat">
                  <span className="cso-stat-label">Est. Total</span>
                  <span className="cso-stat-value indigo">₹{t.total.toFixed(2)}</span>
                </div>
                <div className="cso-stat">
                  <span className="cso-stat-label">Total Discount</span>
                  <span className="cso-stat-value" style={{ color: t.discount > 0 ? "#c0392b" : "#ccc" }}>
                    {t.discount > 0 ? `−₹${t.discount.toFixed(2)}` : "₹0.00"}
                  </span>
                </div>
                <div className="cso-stat">
                  <span className="cso-stat-label">Total Base PCS</span>
                  <span className="cso-stat-value">{totalBasePCS}<span className="cso-stat-unit"> pcs</span></span>
                </div>
                <div className="cso-stat">
                  <span className="cso-stat-label">Line Items</span>
                  <span className="cso-stat-value">{lineCount}</span>
                </div>
              </div>
              <div className="cso-footer-note">
                * Estimated total — final amount recalculated by backend.
              </div>
            </div>

            <div className="cso-totals">
              <div className="cso-totals-header">
                <span className="cso-card-label">Order Summary</span>
              </div>
              <div className="cso-totals-inner">
                <div className="totals-row">
                  <span className="totals-label">Subtotal</span>
                  <span className="totals-value">₹{t.subtotal.toFixed(2)}</span>
                </div>
                <div className="totals-row">
                  <span className="totals-label">Discount</span>
                  <span className={`totals-value ${t.discount > 0 ? "red" : ""}`}>
                    {t.discount > 0 ? `− ₹${t.discount.toFixed(2)}` : "₹0.00"}
                  </span>
                </div>
                <div className="totals-row">
                  <span className="totals-label">Taxable Amount</span>
                  <span className="totals-value">₹{t.taxable.toFixed(2)}</span>
                </div>
                <div className="totals-row">
                  <span className="totals-label">CGST</span>
                  <span className="totals-value">₹{t.cgst.toFixed(2)}</span>
                </div>
                <div className="totals-row">
                  <span className="totals-label">SGST</span>
                  <span className="totals-value">₹{t.sgst.toFixed(2)}</span>
                </div>
                <hr className="totals-divider" />
                <div className="totals-grand">
                  <span className="totals-grand-label">Total</span>
                  <span className="totals-grand-value">₹{t.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="cso-confirm-row">
            <button
              className="btn btn-confirm"
              onClick={createOrder}
              disabled={submitting || lineCount === 0}
            >
              <ShoppingCart size={16} />
              {submitting ? "Processing…" : "Create Sales Order"}
            </button>
          </div>
        </div>

        {/* ── SALES ORDERS LIST CARD ── */}
        <div className="cso-card">
          <div className="cso-card-header">
            <span className="cso-card-label">Sales Orders · {sortedOrders.length} total</span>
          </div>

          <div className="filter-bar">
            <input
              placeholder="Search SO No / Customer…"
              className="cso-input"
              value={search}
              onChange={e => {
                setSearch(e.target.value)
                setCurrentPage(1)
              }}
            />

            <div className="cso-select-wrap" style={{ display: "inline-block" }}>
              <select
                className="cso-select"
                value={statusFilter}
                onChange={e => {
                  setStatusFilter(e.target.value)
                  setCurrentPage(1)
                }}
              >
                <option value="ALL">All Status</option>
                <option value="DRAFT">DRAFT</option>
                <option value="RELEASED">RELEASED</option>
                <option value="APPROVED">APPROVED</option>
                <option value="REJECTED">REJECTED</option>
                <option value="INVOICED">INVOICED</option>
                <option value="DISPATCHED">DISPATCHED</option>
                <option value="PAID">PAID</option>
                <option value="CLOSED">CLOSED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
              <span className="cso-select-icon"><ChevronDown size={14} /></span>
            </div>

            <button className="sort-btn" onClick={() => setSortOrder(prev => (prev === "asc" ? "desc" : "asc"))}>
              Sort Date {sortOrder === "asc" ? "↑" : "↓"}
            </button>
          </div>

          <div className="cso-table-wrap">
            <table className="cso-table list-table">
              <thead>
                <tr>
                  <th>Order No</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th className="r">Amount</th>
                  <th className="c">Status</th>
                  <th className="c">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedOrders.map(o => {
                  const balance = (o.grand_total ?? 0) - (o.paid_amount ?? 0)
                  return (
                    <tr key={o.id}>
                      <td className="order-no-cell">{o.order_no || `#${o.id}`}</td>
                      <td>{o.customer_name}</td>
                      <td>{new Date(o.order_date).toLocaleString("en-IN")}</td>
                      <td className="amount-cell">
                        ₹{o.grand_total?.toFixed(2)}
                        {typeof o.paid_amount === "number" && (
                          <>
                            <span className="amount-sub paid">Paid ₹{o.paid_amount.toFixed(2)}</span>
                            <span className="amount-sub balance">Bal ₹{balance.toFixed(2)}</span>
                          </>
                        )}
                      </td>
                      <td style={{ textAlign: "center" }}>
                        <StatusBadge status={o.status} />
                      </td>
                      <td style={{ textAlign: "center" }}>
                        <button className="view-btn" title="View" onClick={() => navigate(`/orders/${o.id}`)}>
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  )
                })}
                {paginatedOrders.length === 0 && (
                  <tr>
                    <td colSpan={6}>
                      <div className="empty-state">
                        <Package size={40} strokeWidth={1} color="#c7d2fe" />
                        <div className="empty-state-text">No sales orders found</div>
                        <div className="empty-state-sub">Try adjusting your search or filters</div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="pagination-row">
            <span>Page {currentPage} of {totalPages}</span>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                className="page-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
              >
                Prev
              </button>
              <button
                className="page-btn primary"
                disabled={currentPage === totalPages || totalPages === 0}
                onClick={() => setCurrentPage(prev => prev + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}






