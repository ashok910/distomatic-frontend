// import { useState } from "react";

// export default function SalesReturnPage() {
//   const [returnItems, setReturnItems] = useState([
//     {
//       id: 1,
//       product: "My Fitness + Dark CHOCO Rolled Oats 375g",
//       hsn: "18069090",
//       reason: "Good",
//       unitPriceWithoutGst: 242.14,
//       unitPriceWithGst: 254.25,
//       boxQty: 0,
//       pcsQty: 0,
//       discount: 0,
//       gst: 5,
//     },
//   ]);

//   const handleQtyChange = (id, field, value) => {
//     setReturnItems((prev) =>
//       prev.map((item) =>
//         item.id === id ? { ...item, [field]: Number(value) } : item
//       )
//     );
//   };

//   const calculateAmount = (item) => {
//     const totalQty = item.boxQty + item.pcsQty;
//     const base = totalQty * item.unitPriceWithoutGst;
//     const discountAmt = (base * item.discount) / 100;
//     const gstAmt = ((base - discountAmt) * item.gst) / 100;
//     return (base - discountAmt + gstAmt).toFixed(2);
//   };

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       {/* Header */}
//       <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
//         <h2 className="text-2xl font-semibold mb-4">Sales Return</h2>

//         <div className="grid grid-cols-3 gap-6">
//           <div>
//             <label className="block text-sm font-medium mb-1">Beat *</label>
//             <select className="w-full border rounded-lg p-2">
//               <option>Sub Stockist</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Outlet *</label>
//             <select className="w-full border rounded-lg p-2">
//               <option>AJFAN INTERNATIONAL</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Sales Invoice No
//             </label>
//             <input
//               type="text"
//               className="w-full border rounded-lg p-2"
//               placeholder="Invoice No"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Return Date *
//             </label>
//             <input
//               type="datetime-local"
//               className="w-full border rounded-lg p-2"
//             />
//           </div>
//         </div>

//         {/* Billing Info */}
//         <div className="mt-6 p-4 bg-gray-100 rounded-xl">
//           <h3 className="font-semibold mb-2">Billing Details</h3>
//           <p><strong>Name:</strong> AJFAN INTERNATIONAL RETAILS LLP</p>
//           <p><strong>Address:</strong> Ground Floor, Trichy</p>
//           <p><strong>GST:</strong> 33ABQFA9908E1ZA</p>
//         </div>
//       </div>

//       {/* Return Items Table */}
//       <div className="bg-white p-6 rounded-2xl shadow-md">
//         <h3 className="text-xl font-semibold mb-4">Return Items</h3>

//         <div className="overflow-x-auto">
//           <table className="w-full border text-sm">
//             <thead className="bg-gray-200">
//               <tr>
//                 <th className="p-3 text-left">Product</th>
//                 <th className="p-3">HSN/SAC</th>
//                 <th className="p-3">Reason</th>
//                 <th className="p-3">Unit ₹ (Excl)</th>
//                 <th className="p-3">Unit ₹ (Incl)</th>
//                 <th className="p-3">Box Qty</th>
//                 <th className="p-3">Pcs Qty</th>
//                 <th className="p-3">Disc %</th>
//                 <th className="p-3">GST %</th>
//                 <th className="p-3">Amount</th>
//                 <th className="p-3">Action</th>
//               </tr>
//             </thead>

//             <tbody>
//               {returnItems.map((item) => (
//                 <tr key={item.id} className="border-t">
//                   <td className="p-3">{item.product}</td>
//                   <td className="p-3 text-center">{item.hsn}</td>

//                   <td className="p-3 text-center">
//                     <select className="border rounded p-1">
//                       <option>Good</option>
//                       <option>Damaged</option>
//                       <option>Expired</option>
//                     </select>
//                   </td>

//                   <td className="p-3 text-center">
//                     ₹ {item.unitPriceWithoutGst}
//                   </td>
//                   <td className="p-3 text-center">
//                     ₹ {item.unitPriceWithGst}
//                   </td>

//                   <td className="p-3 text-center">
//                     <input
//                       type="number"
//                       value={item.boxQty}
//                       onChange={(e) =>
//                         handleQtyChange(item.id, "boxQty", e.target.value)
//                       }
//                       className="w-16 border rounded p-1 text-center"
//                     />
//                   </td>

//                   <td className="p-3 text-center">
//                     <input
//                       type="number"
//                       value={item.pcsQty}
//                       onChange={(e) =>
//                         handleQtyChange(item.id, "pcsQty", e.target.value)
//                       }
//                       className="w-16 border rounded p-1 text-center"
//                     />
//                   </td>

//                   <td className="p-3 text-center">
//                     <input
//                       type="number"
//                       value={item.discount}
//                       onChange={(e) =>
//                         handleQtyChange(item.id, "discount", e.target.value)
//                       }
//                       className="w-16 border rounded p-1 text-center"
//                     />
//                   </td>

//                   <td className="p-3 text-center">{item.gst}</td>

//                   <td className="p-3 text-center font-semibold">
//                     ₹ {calculateAmount(item)}
//                   </td>

//                   <td className="p-3 text-center">
//                     <button className="text-red-500 hover:underline">
//                       Remove
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Footer Buttons */}
//         <div className="mt-6 flex justify-end gap-4">
//           <button className="px-6 py-2 bg-gray-300 rounded-xl">
//             Cancel
//           </button>
//           <button className="px-6 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700">
//             Save Return
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }







// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"

// /* ================= TYPES ================= */

// interface Customer {
//   id: number
//   name: string
//   beat_id?: number
//   phone?: string
//   email?: string
//   gst_no?: string
//   address?: string
//   city?: string
//   pincode?: string
//   credit_limit?: number
//   outstanding_amount?: number
//   payment_term_name?: string
//   payment_term_days?: number
// }

// interface Beat {
//   id: number
//   beat_name: string
// }

// interface Invoice {
//   id: number
//   customer_id: number
//   customer_name: string
// }

// interface InvoiceItem {
//   product_id: number
//   product_name: string
//   selling_price: number
//   gst: number
//   pcs_per_box: number
// }

// interface ReturnItem {
//   product_id: number
//   box_qty: number
//   pcs_qty: number
//   pcs_per_box: number
//   quantity: number
//   discount_percent: number
// }

// /* ================= PAGE ================= */

// export default function SalesReturnPage() {

//   const [loading, setLoading] = useState(true)

//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [beats, setBeats] = useState<Beat[]>([])
//   const [invoices, setInvoices] = useState<Invoice[]>([])

//   const [customerId, setCustomerId] = useState<number | "">("")
//   const [beatId, setBeatId] = useState<number | "">("")
//   const [selectedInvoiceId, setSelectedInvoiceId] = useState<number | "">("")
//   const [returnDate, setReturnDate] = useState(
//     new Date().toISOString().slice(0, 16)
//   )

//   const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([])
//   const [returnItems, setReturnItems] = useState<ReturnItem[]>([])

//   /* ================= LOAD DATA ================= */

//   useEffect(() => {
//     loadData()
//   }, [])

//   const loadData = async () => {
//     try {
//       const [c, b, o] = await Promise.all([
//         api.get("/customers/"),
//         api.get("/beats/"),
//         api.get("/orders/")
//       ])

//       setCustomers(c.data || [])
//       setBeats(b.data || [])
//       setInvoices(o.data || [])
//     } catch {
//       toast.error("Failed to load data")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= AUTO BEAT UPDATE ================= */

//   useEffect(() => {
//     if (!customerId) {
//       setBeatId("")
//       return
//     }

//     const customer = customers.find(c => c.id === customerId)
//     if (customer?.beat_id) {
//       setBeatId(customer.beat_id)
//     }
//   }, [customerId, customers])

//   /* ================= FILTER INVOICE ================= */

//   const filteredInvoices = invoices.filter(
//     inv => inv.customer_id === customerId
//   )

//   /* ================= LOAD INVOICE ITEMS ================= */

//   const loadInvoiceItems = async (invoiceId: number) => {
//     try {
//       const res = await api.get(`/orders/${invoiceId}`)

//       const items =
//         res.data.items ||
//         res.data.order_items ||
//         []

//       const formatted: InvoiceItem[] = items.map((i: any) => ({
//         product_id: i.product_id,
//         product_name: i.product_name || i.product?.product || "",
//         selling_price: i.price || i.selling_price || 0,
//         gst: i.gst || i.cgst_percent * 2 || 0,
//         pcs_per_box: i.pcs_per_box || 1
//       }))

//       setInvoiceItems(formatted)

//       const mapped: ReturnItem[] = formatted.map(i => ({
//         product_id: i.product_id,
//         box_qty: 0,
//         pcs_qty: 0,
//         pcs_per_box: i.pcs_per_box,
//         quantity: 0,
//         discount_percent: 0,
//       }))

//       setReturnItems(mapped)

//     } catch {
//       toast.error("Failed to load invoice items")
//     }
//   }

//   /* ================= UPDATE ITEMS ================= */

//   const calcQty = (i: ReturnItem) =>
//     (Number(i.box_qty) || 0) * (Number(i.pcs_per_box) || 1) +
//     (Number(i.pcs_qty) || 0)

//   const updateItem = (
//     index: number,
//     field: keyof ReturnItem,
//     value: number
//   ) => {
//     const copy = [...returnItems]
//     copy[index][field] = value as any
//     copy[index].quantity = calcQty(copy[index])
//     setReturnItems(copy)
//   }

//   /* ================= TOTALS ================= */

//   const totals = () => {
//     let subtotal = 0
//     let discount = 0
//     let cgst = 0
//     let sgst = 0

//     returnItems.forEach(i => {
//       const product = invoiceItems.find(
//         p => p.product_id === i.product_id
//       )
//       if (!product) return

//       const base =
//         (Number(product.selling_price) || 0) *
//         (Number(i.quantity) || 0)

//       const disc =
//         (base * (Number(i.discount_percent) || 0)) / 100

//       const taxable = base - disc

//       const cg =
//         (taxable * ((Number(product.gst) || 0) / 2)) / 100

//       const sg =
//         (taxable * ((Number(product.gst) || 0) / 2)) / 100

//       subtotal += base
//       discount += disc
//       cgst += cg
//       sgst += sg
//     })

//     return {
//       subtotal,
//       discount,
//       taxable: subtotal - discount,
//       cgst,
//       sgst,
//       total: subtotal - discount + cgst + sgst,
//     }
//   }

//   const t = totals()
//   const selectedCustomer = customers.find(c => c.id === customerId)

//   /* ================= CREATE RETURN ================= */

//   const createReturn = async () => {
//     if (!customerId) return toast.error("Select customer")
//     if (!selectedInvoiceId) return toast.error("Select invoice")

//     const validItems = returnItems.filter(i => i.quantity > 0)
//     if (!validItems.length)
//       return toast.error("Enter return quantity")

//     await api.post("/sales-returns/", {
//       customer_id: customerId,
//       invoice_id: selectedInvoiceId,
//       beat_id: beatId,
//       return_date: returnDate,
//       items: validItems
//     })

//     toast.success("Sales return created")
//   }

//   if (loading) return <div className="p-6">Loading...</div>

//   /* ================= UI ================= */

//   return (
//     <div className="p-6 bg-gray-50">

//       <div className="bg-white p-8 rounded-2xl shadow-lg">

//         {/* HEADER + CUSTOMER DETAILS */}
//         <div className="flex justify-between items-start mb-6">

//           <h2 className="text-2xl font-bold text-indigo-700">
//             Sales Return
//           </h2>

//           {selectedCustomer && (
//             <div className="border rounded-xl p-4 bg-indigo-50/40 text-sm w-80 shadow-sm">

//               <p className="font-semibold mb-1">Customer Details</p>

//               <p><b>Name:</b> {selectedCustomer.name}</p>

//               {selectedCustomer.phone && <p><b>Phone:</b> {selectedCustomer.phone}</p>}
//               {selectedCustomer.email && <p><b>Email:</b> {selectedCustomer.email}</p>}
//               {selectedCustomer.gst_no && <p><b>GST:</b> {selectedCustomer.gst_no}</p>}

//               {(selectedCustomer.address || selectedCustomer.city || selectedCustomer.pincode) && (
//                 <p>
//                   <b>Billing Address:</b>{" "}
//                   {[selectedCustomer.address, selectedCustomer.city, selectedCustomer.pincode]
//                     .filter(Boolean)
//                     .join("- ")}
//                 </p>
//               )}

//               {selectedCustomer.payment_term_name && (
//                 <p>
//                   <b>Payment Term:</b> {selectedCustomer.payment_term_name}
//                 </p>
//               )}

//               {typeof selectedCustomer.credit_limit === "number" && (
//                 <>
//                   <p><b>Credit Limit:</b> ₹{selectedCustomer.credit_limit}</p>
//                   <p><b>Outstanding:</b> ₹{selectedCustomer.outstanding_amount ?? 0}</p>
//                 </>
//               )}

//             </div>
//           )}

//         </div>

//         {/* FORM FIELDS */}
//         <div className="grid md:grid-cols-2 gap-6 mb-6">

//           <div>
//             <label className="font-semibold">Customer *</label>
//             <select
//               className="border rounded p-2 w-full"
//               value={customerId}
//               onChange={e => setCustomerId(Number(e.target.value))}
//             >
//               <option value="">Select</option>
//               {customers.map(c => (
//                 <option key={c.id} value={c.id}>{c.name}</option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="font-semibold">Sales Return Date</label>
//             <input
//               type="datetime-local"
//               className="border rounded p-2 w-full"
//               value={returnDate}
//               onChange={e => setReturnDate(e.target.value)}
//             />
//           </div>

//           <div>
//             <label className="font-semibold">Beat *</label>
//             <select
//               className="border rounded p-2 w-full"
//               value={beatId}
//               onChange={e => setBeatId(Number(e.target.value))}
//             >
//               <option value="">Select</option>
//               {beats.map(b => (
//                 <option key={b.id} value={b.id}>{b.beat_name}</option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="font-semibold">Sales Invoice No *</label>
//             <select
//               className="border rounded p-2 w-full"
//               value={selectedInvoiceId}
//               onChange={(e) => {
//                 const id = Number(e.target.value)
//                 setSelectedInvoiceId(id)
//                 loadInvoiceItems(id)
//               }}
//             >
//               <option value="">Select</option>
//               {filteredInvoices.map(inv => (
//                 <option key={inv.id} value={inv.id}>
//                   #{inv.id}
//                 </option>
//               ))}
//             </select>
//           </div>

//         </div>

//         {/* RETURN ITEMS */}
//         {invoiceItems.length > 0 && (
//           <>
//             {invoiceItems.map((item, index) => (
//               <div key={item.product_id} className="border p-4 rounded mb-4 bg-gray-50">

//                 <div className="grid md:grid-cols-6 gap-4">

//                   <input disabled value={item.product_name}
//                     className="border p-2 rounded bg-gray-100" />

//                   <input type="number"
//                     placeholder="Box Qty"
//                     className="border p-2 rounded"
//                     onChange={e => updateItem(index, "box_qty", Number(e.target.value))}
//                   />

//                   <input type="number"
//                     placeholder="PCS Qty"
//                     className="border p-2 rounded"
//                     onChange={e => updateItem(index, "pcs_qty", Number(e.target.value))}
//                   />

//                   <input disabled
//                     value={returnItems[index]?.quantity || 0}
//                     className="border p-2 rounded bg-gray-100"
//                   />

//                   <input type="number"
//                     placeholder="Discount %"
//                     className="border p-2 rounded"
//                     onChange={e => updateItem(index, "discount_percent", Number(e.target.value))}
//                   />

//                   <input disabled value={item.gst}
//                     className="border p-2 rounded bg-gray-100"
//                   />

//                 </div>
//               </div>
//             ))}

//             <div className="text-right mt-6">
//               <p>Subtotal: ₹{t.subtotal.toFixed(2)}</p>
//               <p>Discount: ₹{t.discount.toFixed(2)}</p>
//               <p>CGST: ₹{t.cgst.toFixed(2)}</p>
//               <p>SGST: ₹{t.sgst.toFixed(2)}</p>
//               <p className="font-bold text-lg">
//                 Total Return: ₹{t.total.toFixed(2)}
//               </p>
//             </div>

//             <button
//               onClick={createReturn}
//               className="bg-green-600 text-white px-6 py-2 rounded mt-4"
//             >
//               Create Sales Return
//             </button>
//           </>
//         )}

//       </div>
//     </div>
//   )
// }









///final


// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"
// import { useNavigate } from "react-router-dom"

// const navigate = useNavigate()

// <button
//   onClick={() => navigate("/sales-returns/new")}
//   className="bg-indigo-600 text-white px-4 py-2 rounded"
// >
//   + Create SR
// </button>

// /* ================= TYPES ================= */

// interface Customer {
//   id: number
//   name: string
//   beat_id?: number
// }

// interface Beat {
//   id: number
//   beat_name: string
// }

// interface Invoice {
//   id: number
//   customer_id: number
// }

// // interface SalesReturn {
// //   id: number
// //   return_no: string
// //   customer_id: number
// //   grand_total: number
// //   return_date: string
// //   status: string
// // }

// interface SalesReturn {
//   id: number
//   return_no: string
//   sales_order_id: number
//   customer_id: number
//   beat_id: number
//   return_date: string
//   status: string
//   subtotal: number
//   discount_total: number
//   cgst_total: number
//   sgst_total: number
//   grand_total: number
//   reason?: string
// }
// /* ================= PAGE ================= */

// export default function SalesReturnPage() {

//   const [loading, setLoading] = useState(true)

//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [beats, setBeats] = useState<Beat[]>([])
//   const [invoices, setInvoices] = useState<Invoice[]>([])
//   const [salesReturns, setSalesReturns] = useState<SalesReturn[]>([])

//   const [customerId, setCustomerId] = useState<number | "">("")
//   const [beatId, setBeatId] = useState<number | "">("")
//   const [selectedInvoiceId, setSelectedInvoiceId] = useState<number | "">("")
//   const [returnDate, setReturnDate] = useState(
//     new Date().toISOString().slice(0, 16)
//   )

//   /* ================= LOAD DATA ================= */

//   useEffect(() => {
//     loadData()
//   }, [])

//   const loadData = async () => {
//     try {
//       const [c, b, o, r] = await Promise.all([
//         api.get("/customers/"),
//         api.get("/beats/"),
//         api.get("/orders/"),
//         api.get("/sales-returns/")   // 🔥 NEW
//       ])

//       setCustomers(c.data || [])
//       setBeats(b.data || [])
//       setInvoices(o.data || [])
//       setSalesReturns(r.data || []) // 🔥 NEW

//     } catch {
//       toast.error("Failed to load data")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= CREATE RETURN ================= */

//   const createReturn = async () => {

//     if (!customerId) return toast.error("Select customer")
//     if (!selectedInvoiceId) return toast.error("Select invoice")

//     try {
//       await api.post("/sales-returns/", {
//         customer_id: customerId,
//         invoice_id: selectedInvoiceId,
//         beat_id: beatId,
//         return_date: returnDate,
//         items: [] // your existing items logic stays unchanged
//       })

//       toast.success("Sales return created")

//       loadData() // 🔥 refresh list after create

//     } catch {
//       toast.error("Failed to create return")
//     }
//   }

//   if (loading) return <div className="p-6">Loading...</div>

//   /* ================= UI ================= */

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">

//       {/* ================= CREATE FORM ================= */}

//       <div className="bg-white p-8 rounded-2xl shadow-lg mb-12">

//         <h2 className="text-2xl font-bold text-indigo-700 mb-6">
//           Create Sales Return
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           <div>
//             <label className="font-semibold">Customer *</label>
//             <select
//               className="border rounded p-2 w-full"
//               value={customerId}
//               onChange={e => setCustomerId(Number(e.target.value))}
//             >
//               <option value="">Select</option>
//               {customers.map(c => (
//                 <option key={c.id} value={c.id}>
//                   {c.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="font-semibold">Return Date</label>
//             <input
//               type="datetime-local"
//               className="border rounded p-2 w-full"
//               value={returnDate}
//               onChange={e => setReturnDate(e.target.value)}
//             />
//           </div>

//           <div>
//             <label className="font-semibold">Beat</label>
//             <select
//               className="border rounded p-2 w-full"
//               value={beatId}
//               onChange={e => setBeatId(Number(e.target.value))}
//             >
//               <option value="">Select</option>
//               {beats.map(b => (
//                 <option key={b.id} value={b.id}>
//                   {b.beat_name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="font-semibold">Invoice *</label>
//             <select
//               className="border rounded p-2 w-full"
//               value={selectedInvoiceId}
//               onChange={e => setSelectedInvoiceId(Number(e.target.value))}
//             >
//               <option value="">Select</option>
//               {invoices
//                 .filter(i => i.customer_id === customerId)
//                 .map(inv => (
//                   <option key={inv.id} value={inv.id}>
//                     #{inv.id}
//                   </option>
//                 ))}
//             </select>
//           </div>

//         </div>

//         <button
//           onClick={createReturn}
//           className="bg-green-600 text-white px-6 py-2 rounded mt-6"
//         >
//           Create Sales Return
//         </button>

//       </div>

//       {/* ================= SALES RETURN LIST ================= */}

//       <div className="bg-white rounded-2xl shadow overflow-hidden">

//         <div className="p-6 border-b">
//           <h3 className="text-xl font-bold text-indigo-700">
//             Sales Return List
//           </h3>
//         </div>

//         <table className="w-full text-sm">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-4 text-left">Return No</th>
//               <th className="p-4 text-left">Customer</th>
//               <th className="p-4 text-right">Total</th>
//               <th className="p-4 text-center">Status</th>
//               <th className="p-4 text-center">Date</th>
//             </tr>
//           </thead>

//           <tbody>
//             {salesReturns.length === 0 && (
//               <tr>
//                 <td colSpan={5} className="p-6 text-center text-gray-500">
//                   No Sales Returns Found
//                 </td>
//               </tr>
//             )}

//             {salesReturns.map((sr) => {
//               const customer = customers.find(
//                 c => c.id === sr.customer_id
//               )

//               return (
//                 <tr key={sr.id} className="border-b hover:bg-gray-50">

//                   <td className="p-4 font-semibold">
//                     {sr.return_no}
//                   </td>

//                   <td className="p-4">
//                     {customer?.name || "-"}
//                   </td>

//                   <td className="p-4 text-right font-medium">
//                     ₹{sr.grand_total?.toFixed(2)}
//                   </td>

//                   <td className="p-4 text-center">
//                     <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
//                       {sr.status}
//                     </span>
//                   </td>

//                   <td className="p-4 text-center">
//                     {new Date(sr.return_date).toLocaleDateString()}
//                   </td>

//                 </tr>
//               )
//             })}
//           </tbody>
//         </table>

//       </div>

//     </div>
//   )
// }








// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"

// /* ================= TYPES ================= */

// interface Customer {
//   id: number
//   name: string
//   beat_id?: number
// }

// interface Beat {
//   id: number
//   beat_name: string
// }

// interface Invoice {
//   id: number
//   customer_id: number
// }

// interface SalesReturn {
//   id: number
//   return_no: string
//   sales_order_id: number
//   customer_id: number
//   beat_id: number
//   return_date: string
//   status: string
//   subtotal: number
//   discount_total: number
//   cgst_total: number
//   sgst_total: number
//   grand_total: number
//   reason?: string
// }

// /* ================= PAGE ================= */

// export default function SalesReturnPage() {

//   const [loading, setLoading] = useState(true)

//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [beats, setBeats] = useState<Beat[]>([])
//   const [invoices, setInvoices] = useState<Invoice[]>([])
//   const [salesReturns, setSalesReturns] = useState<SalesReturn[]>([])

//   const [customerId, setCustomerId] = useState<number | "">("")
//   const [beatId, setBeatId] = useState<number | "">("")
//   const [selectedInvoiceId, setSelectedInvoiceId] = useState<number | "">("")
//   const [returnDate, setReturnDate] = useState(
//     new Date().toISOString().slice(0, 16)
//   )

//   /* ================= LOAD DATA ================= */

//   useEffect(() => {
//     loadData()
//   }, [])

//   const loadData = async () => {
//     try {
//       const [c, b, o, r] = await Promise.all([
//         api.get("/customers/"),
//         api.get("/beats/"),
//         api.get("/orders/"),
//         api.get("/sales-returns/")
//       ])

//       setCustomers(c.data || [])
//       setBeats(b.data || [])
//       setInvoices(o.data || [])
//       setSalesReturns(r.data || [])

//     } catch {
//       toast.error("Failed to load data")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= CREATE RETURN ================= */

//   const createReturn = async () => {

//     if (!customerId) return toast.error("Select customer")
//     if (!selectedInvoiceId) return toast.error("Select invoice")

//     try {
//       await api.post("/sales-returns/", {
//         customer_id: customerId,
//         invoice_id: selectedInvoiceId,
//         beat_id: beatId,
//         return_date: returnDate,
//         items: []
//       })

//       toast.success("Sales return created")
//       loadData()

//     } catch {
//       toast.error("Failed to create return")
//     }
//   }

//   if (loading) return <div className="p-6">Loading...</div>

//   /* ================= UI ================= */

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">

//       {/* ================= HEADER ================= */}
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold">Sales Returns</h1>
//       </div>

//       {/* ================= CREATE FORM ================= */}

//       <div className="bg-white p-8 rounded-2xl shadow-lg mb-12">

//         <h2 className="text-2xl font-bold text-indigo-700 mb-6">
//           Create Sales Return
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           <div>
//             <label className="font-semibold">Customer *</label>
//             <select
//               className="border rounded p-2 w-full"
//               value={customerId}
//               onChange={e => setCustomerId(Number(e.target.value))}
//             >
//               <option value="">Select</option>
//               {customers.map(c => (
//                 <option key={c.id} value={c.id}>
//                   {c.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="font-semibold">Return Date</label>
//             <input
//               type="datetime-local"
//               className="border rounded p-2 w-full"
//               value={returnDate}
//               onChange={e => setReturnDate(e.target.value)}
//             />
//           </div>

//           <div>
//             <label className="font-semibold">Beat</label>
//             <select
//               className="border rounded p-2 w-full"
//               value={beatId}
//               onChange={e => setBeatId(Number(e.target.value))}
//             >
//               <option value="">Select</option>
//               {beats.map(b => (
//                 <option key={b.id} value={b.id}>
//                   {b.beat_name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="font-semibold">Invoice *</label>
//             <select
//               className="border rounded p-2 w-full"
//               value={selectedInvoiceId}
//               onChange={e => setSelectedInvoiceId(Number(e.target.value))}
//             >
//               <option value="">Select</option>
//               {invoices
//                 .filter(i => i.customer_id === customerId)
//                 .map(inv => (
//                   <option key={inv.id} value={inv.id}>
//                     #{inv.id}
//                   </option>
//                 ))}
//             </select>
//           </div>

//         </div>

//         <button
//           onClick={createReturn}
//           className="bg-green-600 text-white px-6 py-2 rounded mt-6"
//         >
//           Create Sales Return
//         </button>

//       </div>

//       {/* ================= SALES RETURN LIST ================= */}

//       <div className="bg-white rounded-2xl shadow overflow-hidden">

//         <div className="p-6 border-b">
//           <h3 className="text-xl font-bold text-indigo-700">
//             Sales Return List
//           </h3>
//         </div>

//         <table className="w-full text-sm">

//           {/* 🔥 FIXED HEADER */}
//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="p-4 text-left">Return No</th>
//               <th className="p-4 text-left">Customer</th>
//               <th className="p-4 text-left">Total</th>
//               <th className="p-4 text-center">Status</th>
//               <th className="p-4 text-center">Date</th>
//             </tr>
//           </thead>

//           <tbody>
//             {salesReturns.length === 0 && (
//               <tr>
//                 <td colSpan={5} className="p-6 text-center text-gray-500">
//                   No sales returns found
//                 </td>
//               </tr>
//             )}

//             {salesReturns.map((sr) => {
//               const customer = customers.find(
//                 c => c.id === sr.customer_id
//               )

//               return (
//                 <tr key={sr.id} className="border-b hover:bg-gray-50">

//                   {/* 🔥 CLICKABLE */}
//                   <td
//                     className="p-4 font-semibold text-indigo-600 underline cursor-pointer"
//                     onClick={() => window.location.href = `/sales-returns/${sr.id}`}
//                   >
//                     {sr.return_no}
//                   </td>

//                   <td className="p-4">
//                     {customer?.name || "-"}
//                   </td>

//                   <td className="p-4 font-medium">
//                     ₹{sr.grand_total?.toFixed(2)}
//                   </td>

//                   {/* 🔥 FIXED STATUS */}
//                   <td className="p-4 text-center">
//                     <span className="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
//                       {sr.status}
//                     </span>
//                   </td>

//                   <td className="p-4 text-center">
//                     {new Date(sr.return_date).toLocaleDateString()}
//                   </td>

//                 </tr>
//               )
//             })}
//           </tbody>
//         </table>

//       </div>

//     </div>
//   )
// }


// below stable code 



// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"
// import { useNavigate } from "react-router-dom"

// /* ================= TYPES ================= */

// interface SalesReturn {
//   id: number
//   return_no: string
//   sales_order_id: number
//   customer_id: number
//   customer_name?: string
//   created_at?: string
//   status: string
// }

// /* ================= PAGE ================= */

// export default function SalesReturnPage() {

//   const navigate = useNavigate()

//   const [loading, setLoading] = useState(true)
//   const [salesReturns, setSalesReturns] = useState<SalesReturn[]>([])

//   /* ================= LOAD DATA ================= */

//   useEffect(() => {
//     loadData()
//   }, [])

//   const loadData = async () => {
//     try {
//       const res = await api.get("/sales-returns/")

//       console.log("SR DATA:", res.data)

//       setSalesReturns(Array.isArray(res.data) ? res.data : [])

//     } catch (err) {
//       console.error(err)
//       toast.error("Failed to load sales returns")
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading) return <div className="p-6">Loading...</div>

//   /* ================= UI ================= */

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">

//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold">Sales Returns</h1>

//         <button
//           onClick={() => navigate("/sales-returns/new")}
//           className="bg-indigo-600 text-white px-4 py-2 rounded"
//         >
//           + Create SR
//         </button>
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded shadow overflow-hidden">

//         <table className="w-full">

//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="p-3 text-left">SR No</th>
//               <th className="p-3 text-left">Customer</th>
//               <th className="p-3 text-left">Order ID</th>
//               <th className="p-3 text-left">Date</th>
//               <th className="p-3 text-left">Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {salesReturns.length === 0 && (
//               <tr>
//                 <td colSpan={5} className="text-center p-4 text-gray-500">
//                   No sales returns found
//                 </td>
//               </tr>
//             )}

//             {salesReturns.map(sr => (
//               <tr key={sr.id} className="border-t hover:bg-gray-50">

//                 {/* CLICKABLE SR NO */}
//                 <td
//                   className="p-3 text-indigo-600 underline cursor-pointer"
//                   onClick={() => navigate(`/sales-returns/${sr.id}`)}
//                 >
//                   {sr.return_no}
//                 </td>

//                 <td className="p-3">
//                   {sr.customer_name || `Customer #${sr.customer_id}`}
//                 </td>

//                 {/* <td className="p-3">{sr.sales_order_id}</td>
//                 <td className="p-3 text-indigo-600 underline cursor-pointer" onClick={() => navigate(`/orders/${sr.sales_order_id}`)}>
//                   {sr.sales_order_id}
//                 </td> */}
//                 <td
//                   className="p-3 text-indigo-600 underline cursor-pointer"
//                   onClick={() => navigate(`/orders/${sr.sales_order_id}`)}
//                 >
//                   {sr.sales_order_id}
//                 </td>


//                 <td className="p-3">
//                   {sr.created_at
//                     ? new Date(sr.created_at).toLocaleString()
//                     : "-"}
//                 </td>

//                 <td className="p-3">
//                   <span className="bg-yellow-100 px-2 py-1 rounded text-sm">
//                     {sr.status}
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






// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../lib/api"
// import toast from "react-hot-toast"
// import { useNavigate } from "react-router-dom"

// interface SalesReturn {
//   id: number
//   return_no: string
//   sales_order_id: number
//   customer_id: number
//   customer_name?: string
//   created_at?: string
//   status: string
// }

// export default function SalesReturnPage() {

//   const navigate = useNavigate()

//   const [loading, setLoading] = useState(true)
//   const [data, setData] = useState<SalesReturn[]>([])

//   const [search, setSearch] = useState("")
//   const [statusFilter, setStatusFilter] = useState("")
//   const [sortAsc, setSortAsc] = useState(false)
//   const [page, setPage] = useState(1)

//   const pageSize = 5

//   useEffect(() => {
//     loadData()
//   }, [])

//   const loadData = async () => {
//     try {
//       const res = await api.get("/sales-returns/")
//       setData(Array.isArray(res.data) ? res.data : [])
//     } catch {
//       toast.error("Failed to load sales returns")
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading) return <div className="p-6">Loading...</div>

//   /* ================= FILTER ================= */

//   let filtered = data.filter(sr =>
//     sr.return_no.toLowerCase().includes(search.toLowerCase()) ||
//     sr.customer_name?.toLowerCase().includes(search.toLowerCase())
//   )

//   if (statusFilter) {
//     filtered = filtered.filter(sr => sr.status === statusFilter)
//   }

//   /* ================= SORT ================= */

//   filtered.sort((a, b) => {
//     const d1 = new Date(a.created_at || "").getTime()
//     const d2 = new Date(b.created_at || "").getTime()
//     return sortAsc ? d1 - d2 : d2 - d1
//   })

//   /* ================= PAGINATION ================= */

//   const totalPages = Math.ceil(filtered.length / pageSize)
//   const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

//   /* ================= UI ================= */

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen space-y-6">

//       {/* HEADER */}
//       <div className="flex justify-between items-center">
//         {/* <h1 className="text-2xl font-semibold">Sales Returns</h1> */}
//         <h1 className="text-3xl font-bold text-indigo-700">Sales Returns</h1>

//         <button
//           onClick={() => navigate("/sales-returns/new")}
//           className="bg-indigo-600 text-white px-5 py-2 rounded-lg shadow hover:bg-indigo-700"
//         >
//           + Create SR
//         </button>
//       </div>

//       {/* FILTER BAR */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border flex flex-wrap gap-4 items-center">

//         {/* SEARCH */}
//         <input
//           placeholder="Search SR / Customer..."
//           className="border rounded-lg px-3 py-2 w-64"
//           value={search}
//           onChange={(e) => {
//             setSearch(e.target.value)
//             setPage(1)
//           }}
//         />

//         {/* STATUS FILTER */}
//         <select
//           className="border rounded-lg px-3 py-2"
//           value={statusFilter}
//           onChange={(e) => {
//             setStatusFilter(e.target.value)
//             setPage(1)
//           }}
//         >
//           <option value="">All Status</option>
//           <option value="CREATED">CREATED</option>
//           <option value="APPROVED">APPROVED</option>
//         </select>

//         {/* SORT */}
//         <button
//           onClick={() => setSortAsc(!sortAsc)}
//           className="border px-3 py-2 rounded-lg"
//         >
//           Sort Date {sortAsc ? "↑" : "↓"}
//         </button>

//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-xl shadow border overflow-hidden">

//         <table className="w-full">
//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="p-3 text-left">SR No</th>
//               <th className="p-3 text-left">Customer</th>
//               <th className="p-3 text-left">Order ID</th>
//               <th className="p-3 text-left">Date</th>
//               <th className="p-3 text-left">Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {paginated.length === 0 && (
//               <tr>
//                 <td colSpan={5} className="p-4 text-center text-gray-500">
//                   No results
//                 </td>
//               </tr>
//             )}

//             {paginated.map(sr => {

//               const statusColor =
//                 sr.status === "CREATED"
//                   ? "bg-yellow-100 text-yellow-800"
//                   : "bg-green-100 text-green-800"

//               return (
//                 <tr key={sr.id} className="border-t hover:bg-gray-50">

//                   {/* SR */}
//                   <td
//                     className="p-3 text-indigo-600 underline cursor-pointer"
//                     onClick={() => navigate(`/sales-returns/${sr.id}`)}
//                   >
//                     {sr.return_no}
//                   </td>

//                   {/* CUSTOMER */}
//                   <td className="p-3">
//                     {sr.customer_name || `Customer #${sr.customer_id}`}
//                   </td>

//                   {/* ORDER */}
//                   <td
//                     className="p-3 text-indigo-600 underline cursor-pointer"
//                     onClick={() => navigate(`/orders/${sr.sales_order_id}`)}
//                   >
//                     {sr.sales_order_id}
//                   </td>

//                   {/* DATE */}
//                   <td className="p-3">
//                     {sr.created_at
//                       ? new Date(sr.created_at).toLocaleString()
//                       : "-"}
//                   </td>

//                   {/* STATUS */}
//                   <td className="p-3">
//                     <span className={`px-2 py-1 rounded text-sm ${statusColor}`}>
//                       {sr.status}
//                     </span>
//                   </td>

//                 </tr>
//               )
//             })}
//           </tbody>
//         </table>

//         {/* PAGINATION */}
//         <div className="p-4 flex justify-between items-center bg-gray-50 border-t">

//           <span className="text-sm text-gray-600">
//             Page {page} of {totalPages || 1}
//           </span>

//           <div className="space-x-2">
//             <button
//               disabled={page === 1}
//               onClick={() => setPage(page - 1)}
//               className="px-3 py-1 border rounded disabled:opacity-50"
//             >
//               Prev
//             </button>

//             <button
//               disabled={page === totalPages}
//               onClick={() => setPage(page + 1)}
//               className="px-3 py-1 rounded bg-indigo-600 text-white disabled:opacity-50 disabled:bg-gray-300"
//             >
//               Next
//             </button>

            
//           </div>

//         </div>

//       </div>

//     </div>
//   )
// }










"use client"

import { useEffect, useMemo, useState } from "react"
import { api } from "../lib/api"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

import {
  Plus,
  Search,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  Eye,
} from "lucide-react"

// =====================================================
// TYPES
// =====================================================

interface SalesReturn {
  id: number
  return_no: string
  sales_order_id: number
  customer_id: number
  customer_name?: string

  created_at?: string
  received_at?: string

  status: string
}

// =====================================================
// STATUS CONFIG
// =====================================================

const STATUS_CONFIG: Record<
  string,
  {
    label: string
    className: string
    icon: React.ElementType
  }
> = {
  CREATED: {
    label: "CREATED",
    className:
      "bg-amber-50 text-amber-700 border-amber-200",
    icon: Clock,
  },

  RECEIVED: {
    label: "RECEIVED",
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: CheckCircle2,
  },

  CANCELLED: {
    label: "CANCELLED",
    className:
      "bg-red-50 text-red-700 border-red-200",
    icon: XCircle,
  },
}

// =====================================================
// PAGE
// =====================================================

export default function SalesReturnPage() {
  const navigate = useNavigate()

  // ===================================================
  // STATE
  // ===================================================

  const [loading, setLoading] =
    useState(true)

  const [data, setData] =
    useState<SalesReturn[]>([])

  const [search, setSearch] =
    useState("")

  const [statusFilter, setStatusFilter] =
    useState("")

  const [sortAsc, setSortAsc] =
    useState(false)

  const [page, setPage] =
    useState(1)

  const pageSize = 5

  // ===================================================
  // LOAD DATA
  // ===================================================

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)

    try {
      const response =
        await api.get(
          "/sales-returns/"
        )

      setData(
        Array.isArray(
          response.data
        )
          ? response.data
          : []
      )
    } catch (error) {
      console.error(
        "Failed to load sales returns:",
        error
      )

      toast.error(
        "Failed to load sales returns"
      )
    } finally {
      setLoading(false)
    }
  }

  // ===================================================
  // FILTER + SORT
  // ===================================================

  const filtered = useMemo(() => {
    let result =
      data.filter((sr) => {
        const searchText =
          search
            .toLowerCase()
            .trim()

        if (!searchText) {
          return true
        }

        return (
          sr.return_no
            .toLowerCase()
            .includes(
              searchText
            ) ||
          sr.customer_name
            ?.toLowerCase()
            .includes(
              searchText
            ) ||
          String(
            sr.sales_order_id
          ).includes(
            searchText
          )
        )
      })

    if (statusFilter) {
      result =
        result.filter(
          (sr) =>
            sr.status ===
            statusFilter
        )
    }

    result.sort((a, b) => {
      const d1 =
        new Date(
          a.created_at || ""
        ).getTime()

      const d2 =
        new Date(
          b.created_at || ""
        ).getTime()

      return sortAsc
        ? d1 - d2
        : d2 - d1
    })

    return result
  }, [
    data,
    search,
    statusFilter,
    sortAsc,
  ])

  // ===================================================
  // PAGINATION
  // ===================================================

  const totalPages =
    Math.max(
      1,
      Math.ceil(
        filtered.length /
          pageSize
      )
    )

  const safePage =
    Math.min(
      page,
      totalPages
    )

  const paginated =
    filtered.slice(
      (safePage - 1) *
        pageSize,
      safePage *
        pageSize
    )

  // ===================================================
  // RESET PAGE IF FILTER CHANGES
  // ===================================================

  useEffect(() => {
    if (page > totalPages) {
      setPage(
        totalPages
      )
    }
  }, [
    page,
    totalPages,
  ])

  // ===================================================
  // STATUS COUNTS
  // ===================================================

  const createdCount =
    data.filter(
      (sr) =>
        sr.status ===
        "CREATED"
    ).length

  const receivedCount =
    data.filter(
      (sr) =>
        sr.status ===
        "RECEIVED"
    ).length

  // ===================================================
  // LOADING
  // ===================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">

        <div className="flex items-center justify-center min-h-[300px]">

          <div className="flex items-center gap-3 text-gray-500">

            <RotateCcw
              size={20}
              className="animate-spin text-indigo-600"
            />

            <span>
              Loading sales returns...
            </span>

          </div>

        </div>

      </div>
    )
  }

  // ===================================================
  // UI
  // ===================================================

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold text-indigo-700">
            Sales Returns
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage customer sales returns
          </p>

        </div>

        <button
          type="button"
          onClick={() =>
            navigate(
              "/sales-returns/new"
            )
          }
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-700 transition"
        >

          <Plus
            size={17}
          />

          Create SR

        </button>

      </div>

      {/* =================================================
          SUMMARY
      ================================================= */}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        {/* TOTAL */}

        <div className="rounded-xl border bg-white p-5 shadow-sm">

          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Total Returns
          </p>

          <p className="mt-2 text-2xl font-bold text-gray-800">
            {data.length}
          </p>

        </div>

        {/* CREATED */}

        <div className="rounded-xl border bg-white p-5 shadow-sm">

          <div className="flex items-center gap-2">

            <Clock
              size={15}
              className="text-amber-500"
            />

            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Pending Receive
            </p>

          </div>

          <p className="mt-2 text-2xl font-bold text-amber-600">
            {createdCount}
          </p>

        </div>

        {/* RECEIVED */}

        <div className="rounded-xl border bg-white p-5 shadow-sm">

          <div className="flex items-center gap-2">

            <CheckCircle2
              size={15}
              className="text-emerald-500"
            />

            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Received
            </p>

          </div>

          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {receivedCount}
          </p>

        </div>

      </div>

      {/* =================================================
          FILTER BAR
      ================================================= */}

      <div className="rounded-xl border bg-white p-4 shadow-sm">

        <div className="flex flex-wrap items-center gap-3">

          {/* SEARCH */}

          <div className="relative">

            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              placeholder="Search SR / Customer / Order..."
              className="w-72 rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              value={search}
              onChange={(e) => {
                setSearch(
                  e.target.value
                )

                setPage(1)
              }}
            />

          </div>

          {/* STATUS */}

          <select
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            value={
              statusFilter
            }
            onChange={(e) => {
              setStatusFilter(
                e.target.value
              )

              setPage(1)
            }}
          >

            <option value="">
              All Status
            </option>

            <option value="CREATED">
              CREATED
            </option>

            <option value="RECEIVED">
              RECEIVED
            </option>

            <option value="CANCELLED">
              CANCELLED
            </option>

          </select>

          {/* SORT */}

          <button
            type="button"
            onClick={() =>
              setSortAsc(
                !sortAsc
              )
            }
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >

            <ArrowUpDown
              size={15}
            />

            Date{" "}
            {sortAsc
              ? "Oldest"
              : "Newest"}

          </button>

          {/* REFRESH */}

          <button
            type="button"
            onClick={
              loadData
            }
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >

            <RotateCcw
              size={15}
            />

            Refresh

          </button>

        </div>

      </div>

      {/* =================================================
          TABLE
      ================================================= */}

      <div className="overflow-hidden rounded-xl border bg-white shadow">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-indigo-600 text-white">

              <tr>

                <th className="p-3 text-left text-sm font-semibold">
                  SR No
                </th>

                <th className="p-3 text-left text-sm font-semibold">
                  Customer
                </th>

                <th className="p-3 text-left text-sm font-semibold">
                  Order ID
                </th>

                <th className="p-3 text-left text-sm font-semibold">
                  Date
                </th>

                <th className="p-3 text-left text-sm font-semibold">
                  Status
                </th>

                <th className="p-3 text-center text-sm font-semibold">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {paginated.length ===
              0 ? (

                <tr>

                  <td
                    colSpan={6}
                    className="p-10 text-center"
                  >

                    <div className="flex flex-col items-center gap-2">

                      <AlertCircle
                        size={25}
                        className="text-gray-300"
                      />

                      <p className="text-sm text-gray-500">
                        No sales returns found
                      </p>

                    </div>

                  </td>

                </tr>

              ) : (

                paginated.map(
                  (sr) => {

                    const config =
                      STATUS_CONFIG[
                        sr.status
                      ] || {
                        label:
                          sr.status ||
                          "UNKNOWN",
                        className:
                          "bg-gray-100 text-gray-700 border-gray-200",
                        icon: AlertCircle,
                      }

                    const StatusIcon =
                      config.icon

                    return (

                      <tr
                        key={
                          sr.id
                        }
                        className="border-t hover:bg-gray-50 transition"
                      >

                        {/* SR */}

                        <td className="p-3">

                          <button
                            type="button"
                            onClick={() =>
                              navigate(
                                `/sales-returns/${sr.id}`
                              )
                            }
                            className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
                          >

                            {
                              sr.return_no
                            }

                          </button>

                        </td>

                        {/* CUSTOMER */}

                        <td className="p-3">

                          <div className="font-medium text-gray-800">

                            {sr.customer_name ||
                              `Customer #${sr.customer_id}`}

                          </div>

                        </td>

                        {/* ORDER */}

                        <td className="p-3">

                          <button
                            type="button"
                            onClick={() =>
                              navigate(
                                `/orders/${sr.sales_order_id}`
                              )
                            }
                            className="font-medium text-indigo-600 hover:text-indigo-800 hover:underline"
                          >

                            #
                            {
                              sr.sales_order_id
                            }

                          </button>

                        </td>

                        {/* DATE */}

                        <td className="p-3 text-sm text-gray-600">

                          {sr.created_at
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
                            : "-"}

                        </td>

                        {/* STATUS */}

                        <td className="p-3">

                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${config.className}`}
                          >

                            <StatusIcon
                              size={12}
                            />

                            {
                              config.label
                            }

                          </span>

                        </td>

                        {/* ACTION */}

                        <td className="p-3 text-center">

                          <button
                            type="button"
                            onClick={() =>
                              navigate(
                                `/sales-returns/${sr.id}`
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 transition"
                          >

                            <Eye
                              size={14}
                            />

                            View

                          </button>

                        </td>

                      </tr>

                    )
                  }
                )

              )}

            </tbody>

          </table>

        </div>

        {/* =================================================
            PAGINATION
        ================================================= */}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t bg-gray-50 p-4">

          <span className="text-sm text-gray-600">

            Showing{" "}

            {filtered.length ===
            0
              ? 0
              : (safePage - 1) *
                  pageSize +
                1}

            {" "}-

            {" "}

            {Math.min(
              safePage *
                pageSize,
              filtered.length
            )}

            {" "}
            of{" "}
            {filtered.length}

          </span>

          <div className="flex items-center gap-2">

            <button
              type="button"
              disabled={
                safePage === 1
              }
              onClick={() =>
                setPage(
                  safePage - 1
                )
              }
              className="inline-flex items-center gap-1 rounded-lg border bg-white px-3 py-1.5 text-sm text-gray-700 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-gray-50"
            >

              <ChevronLeft
                size={15}
              />

              Prev

            </button>

            <span className="px-2 text-sm font-medium text-gray-600">

              Page{" "}
              {safePage}{" "}
              of{" "}
              {totalPages}

            </span>

            <button
              type="button"
              disabled={
                safePage >=
                totalPages
              }
              onClick={() =>
                setPage(
                  safePage + 1
                )
              }
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm text-white disabled:cursor-not-allowed disabled:bg-gray-300 hover:bg-indigo-700"
            >

              Next

              <ChevronRight
                size={15}
              />

            </button>

          </div>

        </div>

      </div>

    </div>
  )
}