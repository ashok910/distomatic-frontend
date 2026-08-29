// the below code is stable before sales payment table integ



// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"

// /* ================= MONEY FORMATTER ================= */
// const formatMoney = (value?: number) =>
//   `₹${Number(value || 0).toFixed(2)}`

// /* ================= TYPES ================= */
// interface Order {
//   id: number
//   customer_name: string
//   grand_total: number
//   status: string
// }

// /* ================= PAGE ================= */
// export default function SalesPaymentPage() {
//   const navigate = useNavigate()

//   const [orders, setOrders] = useState<Order[]>([])
//   const [orderId, setOrderId] = useState("")
//   const [amount, setAmount] = useState("")
//   const [method, setMethod] = useState("")
//   const [reference, setReference] = useState("")
//   const [reason, setReason] = useState("")
//   const [outstanding, setOutstanding] = useState<number | null>(null)
//   const [loading, setLoading] = useState(false)

//   /* ================= LOAD ORDERS ================= */
//   useEffect(() => {
//     loadOrders()
//   }, [])

//   const loadOrders = async () => {
//     const res = await api.get("/orders")

//     // ✅ SHOW ONLY UNPAID (RECEIVED) ORDERS
//     // const unpaidOrders = res.data.filter(
//     //   (o: any) => o.status === "RECEIVED"
//     // )
//     const unpaidOrders = res.data.filter(
//       (o: any) =>
//         o.status === "STOCK_RECEIVED" || 
//         (o.status === "PAID" && o.paid_amount < o.grand_total)
//     )
    

//     setOrders(unpaidOrders)
//   }

//   /* ================= ORDER CHANGE ================= */
//   const onOrderChange = (id: string) => {
//     setOrderId(id)

//     const order = orders.find(o => o.id === Number(id))
//     if (order) {
//       setOutstanding(order.grand_total)

//       // fix decimal precision
//       setAmount(Number(order.grand_total).toFixed(2))
//     }
//   }

//   /* ================= SUBMIT ================= */
//   const submitPayment = async () => {
//     if (!orderId || !amount || !method) {
//       alert("Please fill all required fields")
//       return
//     }

//     setLoading(true)

//     try {
//       await api.post(`/orders/${orderId}/payment`, {
//         amount: Number(Number(amount).toFixed(2)),
//         payment_method: method,
//         reference,
//         reason,
//       })

//       alert("Sales payment saved successfully")

//       // reload orders so PAID one disappears
//       await loadOrders()

//       setOrderId("")
//       setAmount("")
//       setOutstanding(null)
//       setMethod("")
//       setReference("")
//       setReason("")

//       navigate("/ledger")
//     } catch (err: any) {
//       alert(err.response?.data?.detail || "Payment failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= UI ================= */
//   return (
//     <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow">

//       {/* HEADER */}
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-bold text-purple-700">
//           Sales Payment
//         </h1>

//         <button
//           onClick={() => navigate("/orders")}
//           className="text-sm text-gray-600 hover:underline"
//         >
//           ← Back to Orders
//         </button>
//       </div>

//       {/* FORM GRID */}
//       <div className="grid grid-cols-2 gap-6">

//         {/* LEFT COLUMN */}
//         <div className="space-y-4">

//           <Field label="Sales Order *">
//             <select
//               className="input"
//               value={orderId}
//               onChange={(e) => onOrderChange(e.target.value)}
//             >
//               <option value="">-- Select Order --</option>
//               {orders.map(o => (
//                 <option key={o.id} value={o.id}>
//                   #{o.id} – {o.customer_name} ({formatMoney(o.grand_total)})
//                 </option>
//               ))}
//             </select>
//           </Field>

//           <Field label="Payment Amount *">
//             <input
//               type="number"
//               step="0.01"
//               className="input"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//             />
//           </Field>

//           <Field label="Outstanding (Order)">
//             <input
//               className="input bg-gray-100"
//               value={outstanding !== null ? formatMoney(outstanding) : ""}
//               disabled
//             />
//           </Field>

//         </div>

//         {/* RIGHT COLUMN */}
//         <div className="space-y-4">

//           <Field label="Payment Date">
//             <input
//               type="date"
//               className="input"
//               defaultValue={new Date().toISOString().split("T")[0]}
//             />
//           </Field>

//           <Field label="Payment Method *">
//             <select
//               className="input"
//               value={method}
//               onChange={(e) => setMethod(e.target.value)}
//             >
//               <option value="">-- Select --</option>
//               <option value="CASH">Cash</option>
//               <option value="BANK">Bank Transfer</option>
//             </select>
//           </Field>

//           <Field label="Reference">
//             <input
//               className="input"
//               value={reference}
//               onChange={(e) => setReference(e.target.value)}
//             />
//           </Field>

//           <Field label="Reason">
//             <textarea
//               className="input"
//               rows={3}
//               value={reason}
//               onChange={(e) => setReason(e.target.value)}
//             />
//           </Field>

//         </div>
//       </div>

//       {/* ACTION BUTTONS */}
//       <div className="flex justify-end gap-4 mt-8">

//         <button
//           onClick={() => navigate("/orders")}
//           className="px-5 py-2 rounded bg-gray-300"
//         >
//           Cancel
//         </button>

//         <button
//           onClick={submitPayment}
//           disabled={loading}
//           className="px-6 py-2 rounded bg-green-600 text-white"
//         >
//           {loading ? "Saving..." : "Submit"}
//         </button>

//       </div>
//     </div>
//   )
// }

// /* ================= FIELD ================= */
// function Field({
//   label,
//   children,
// }: {
//   label: string
//   children: React.ReactNode
// }) {
//   return (
//     <div>
//       <label className="block mb-1 text-sm font-medium">{label}</label>
//       {children}
//     </div>
//   )
// }



// afterrr


// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"

// /* ================= MONEY FORMATTER ================= */
// const formatMoney = (value?: number) =>
//   `₹${Number(value || 0).toFixed(2)}`

// /* ================= TYPES ================= */
// interface Order {
//   id: number
//   customer_name: string
//   grand_total: number
//   paid_amount?: number
//   status: string
// }

// /* ================= PAGE ================= */
// export default function SalesPaymentPage() {
//   const navigate = useNavigate()

//   const [orders, setOrders] = useState<Order[]>([])
//   const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

//   const [orderId, setOrderId] = useState("")
//   const [amount, setAmount] = useState("")
//   const [method, setMethod] = useState("")
//   const [reference, setReference] = useState("")
//   const [reason, setReason] = useState("")
//   const [outstanding, setOutstanding] = useState<number>(0)
//   const [loading, setLoading] = useState(false)

//   /* ================= LOAD ORDERS ================= */
//   useEffect(() => {
//     loadOrders()
//   }, [])

//   const loadOrders = async () => {
//     const res = await api.get("/orders")

//     const unpaidOrders = res.data.filter(
//       (o: any) =>
//         o.status === "STOCK_RECEIVED" ||
//         (o.status === "PAID" && o.paid_amount < o.grand_total)
//     )

//     setOrders(unpaidOrders)
//   }

//   /* ================= ORDER CHANGE ================= */
//   const onOrderChange = (id: string) => {
//     setOrderId(id)

//     const order = orders.find(o => o.id === Number(id))

//     if (!order) return

//     setSelectedOrder(order)

//     const paid = order.paid_amount || 0
//     const remaining = order.grand_total - paid

//     setOutstanding(remaining)
//     setAmount(remaining.toFixed(2))
//   }

//   /* ================= SUBMIT ================= */
//   const submitPayment = async () => {
//     if (!orderId || !amount || !method) {
//       alert("Please fill all required fields")
//       return
//     }

//     const numericAmount = Number(amount)

//     if (numericAmount > outstanding) {
//       alert("Payment exceeds outstanding amount")
//       return
//     }

//     setLoading(true)

//     try {
//       await api.post(`/orders/${orderId}/payment`, {
//         amount: Number(numericAmount.toFixed(2)),
//         payment_method: method,
//         reference,
//         reason,
//       })

//       alert("Sales payment saved successfully")

//       await loadOrders()

//       setOrderId("")
//       setAmount("")
//       setOutstanding(0)
//       setSelectedOrder(null)
//       setMethod("")
//       setReference("")
//       setReason("")

//       navigate("/ledger")
//     } catch (err: any) {
//       alert(err.response?.data?.detail || "Payment failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= UI ================= */
//   return (
//     <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow">

//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-bold text-purple-700">
//           Sales Payment
//         </h1>

//         <button
//           onClick={() => navigate("/orders")}
//           className="text-sm text-gray-600 hover:underline"
//         >
//           ← Back to Orders
//         </button>
//       </div>

//       <div className="grid grid-cols-2 gap-6">

//         <div className="space-y-4">

//           <Field label="Sales Order *">
//             <select
//               className="input"
//               value={orderId}
//               onChange={(e) => onOrderChange(e.target.value)}
//             >
//               <option value="">-- Select Order --</option>
//               {orders.map(o => {
//                 const paid = o.paid_amount || 0
//                 const remaining = o.grand_total - paid

//                 return (
//                   <option key={o.id} value={o.id}>
//                     #{o.id} – {o.customer_name} 
//                     ({formatMoney(remaining)} remaining)
//                   </option>
//                 )
//               })}
//             </select>
//           </Field>

//           <Field label="Payment Amount *">
//             <input
//               type="number"
//               step="0.01"
//               className="input"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//             />
//           </Field>

//           <Field label="Outstanding">
//             <input
//               className="input bg-gray-100"
//               value={formatMoney(outstanding)}
//               disabled
//             />
//           </Field>

//         </div>

//         <div className="space-y-4">

//           <Field label="Payment Date">
//             <input
//               type="date"
//               className="input"
//               defaultValue={new Date().toISOString().split("T")[0]}
//             />
//           </Field>

//           <Field label="Payment Method *">
//             <select
//               className="input"
//               value={method}
//               onChange={(e) => setMethod(e.target.value)}
//             >
//               <option value="">-- Select --</option>
//               <option value="CASH">Cash</option>
//               <option value="BANK">Bank Transfer</option>
//             </select>
//           </Field>

//           <Field label="Reference">
//             <input
//               className="input"
//               value={reference}
//               onChange={(e) => setReference(e.target.value)}
//             />
//           </Field>

//           <Field label="Reason">
//             <textarea
//               className="input"
//               rows={3}
//               value={reason}
//               onChange={(e) => setReason(e.target.value)}
//             />
//           </Field>

//         </div>
//       </div>

//       <div className="flex justify-end gap-4 mt-8">

//         <button
//           onClick={() => navigate("/orders")}
//           className="px-5 py-2 rounded bg-gray-300"
//         >
//           Cancel
//         </button>

//         <button
//           onClick={submitPayment}
//           disabled={loading}
//           className="px-6 py-2 rounded bg-green-600 text-white"
//         >
//           {loading ? "Saving..." : "Submit"}
//         </button>

//       </div>
//     </div>
//   )
// }

// /* ================= FIELD ================= */
// function Field({
//   label,
//   children,
// }: {
//   label: string
//   children: React.ReactNode
// }) {
//   return (
//     <div>
//       <label className="block mb-1 text-sm font-medium">{label}</label>
//       {children}
//     </div>
//   )
// }






// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"

// /* ================= MONEY FORMATTER ================= */
// const formatMoney = (value?: number) =>
//   `₹${Number(value || 0).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`

// /* ================= TYPES ================= */
// interface Order {
//   id: number
//   customer_name: string
//   grand_total: number
//   paid_amount?: number
//   status: string
// }

// /* ================= PAGE ================= */
// export default function SalesPaymentPage() {
//   const navigate = useNavigate()

//   const [orders, setOrders]               = useState<Order[]>([])
//   const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
//   const [orderId, setOrderId]             = useState("")
//   const [amount, setAmount]               = useState("")
//   const [method, setMethod]               = useState("")
//   const [reference, setReference]         = useState("")
//   const [reason, setReason]               = useState("")
//   const [paymentDate, setPaymentDate]     = useState(
//     new Date().toISOString().split("T")[0]
//   )
//   const [outstanding, setOutstanding]     = useState<number>(0)
//   const [loading, setLoading]             = useState(false)

//   /* ================= LOAD ORDERS ================= */
//   useEffect(() => {
//     loadOrders()
//   }, [])

//   const loadOrders = async () => {
//     const res = await api.get("/orders")
//     const unpaidOrders = res.data.filter(
//       (o: any) =>
//         o.status === "STOCK_RECEIVED" ||
//         (o.status === "PAID" && o.paid_amount < o.grand_total)
//     )
//     setOrders(unpaidOrders)
//   }

//   /* ================= ORDER CHANGE ================= */
//   const onOrderChange = (id: string) => {
//     setOrderId(id)
//     const order = orders.find(o => o.id === Number(id))
//     if (!order) {
//       setSelectedOrder(null)
//       setOutstanding(0)
//       setAmount("")
//       return
//     }
//     setSelectedOrder(order)
//     const paid = order.paid_amount || 0
//     const remaining = order.grand_total - paid
//     setOutstanding(remaining)
//     setAmount(remaining.toFixed(2))
//   }

//   /* ================= DERIVED VALUES ================= */
//   const numericAmount  = Number(amount) || 0
//   const paidSoFar      = selectedOrder ? (selectedOrder.paid_amount || 0) : 0
//   const grandTotal     = selectedOrder ? selectedOrder.grand_total : 0
//   const afterPayment   = outstanding - numericAmount
//   const paymentPercent = grandTotal > 0
//     ? Math.min(100, Math.round((paidSoFar + numericAmount) / grandTotal * 100))
//     : 0
//   const isOverpay      = numericAmount > outstanding

//   /* ================= SUBMIT ================= */
//   const submitPayment = async () => {
//     if (!orderId || !amount || !method) {
//       alert("Please fill all required fields")
//       return
//     }
//     if (isOverpay) {
//       alert("Payment exceeds outstanding amount")
//       return
//     }
//     setLoading(true)
//     try {
//       await api.post(`/orders/${orderId}/payment`, {
//         amount: Number(numericAmount.toFixed(2)),
//         payment_method: method,
//         reference,
//         reason,
//         payment_date: paymentDate,
//       })
//       alert("Sales payment saved successfully")
//       await loadOrders()
//       setOrderId("")
//       setAmount("")
//       setOutstanding(0)
//       setSelectedOrder(null)
//       setMethod("")
//       setReference("")
//       setReason("")
//       setPaymentDate(new Date().toISOString().split("T")[0])
//       navigate("/ledger")
//     } catch (err: any) {
//       alert(err.response?.data?.detail || "Payment failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= UI ================= */
//   return (
//     <div className="max-w-5xl mx-auto p-6 space-y-6">

//       {/* ================================================= */}
//       {/* HEADER */}
//       {/* ================================================= */}

//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-indigo-700">
//             Sales Payment
//           </h1>
//           <p className="text-gray-500 mt-1">
//             Record payment against a sales order
//           </p>
//         </div>
//         <button
//           onClick={() => navigate("/orders")}
//           className="text-sm text-indigo-600 hover:text-indigo-800 font-medium border border-indigo-200 px-4 py-2 rounded-lg hover:bg-indigo-50 transition"
//         >
//           ← Back to Orders
//         </button>
//       </div>

//       {/* ================================================= */}
//       {/* ORDER SUMMARY CARD — shown after order selected */}
//       {/* ================================================= */}

//       {selectedOrder && (
//         <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 space-y-3">

//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-xs text-indigo-400 uppercase font-semibold tracking-wide">
//                 Selected Order
//               </p>
//               <p className="text-lg font-bold text-indigo-800 mt-0.5">
//                 #{selectedOrder.id} — {selectedOrder.customer_name}
//               </p>
//             </div>
//             <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
//               {selectedOrder.status}
//             </span>
//           </div>

//           <div className="grid grid-cols-3 gap-4">
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Grand Total</p>
//               <p className="text-base font-bold text-gray-800">
//                 {formatMoney(grandTotal)}
//               </p>
//             </div>
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Paid So Far</p>
//               <p className="text-base font-bold text-green-600">
//                 {formatMoney(paidSoFar)}
//               </p>
//             </div>
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Outstanding</p>
//               <p className="text-base font-bold text-red-500">
//                 {formatMoney(outstanding)}
//               </p>
//             </div>
//           </div>

//           {/* PROGRESS BAR */}
//           <div>
//             <div className="flex justify-between text-xs text-gray-500 mb-1">
//               <span>Payment Progress</span>
//               <span>{paymentPercent}%</span>
//             </div>
//             <div className="w-full bg-indigo-100 rounded-full h-2.5">
//               <div
//                 className="bg-indigo-500 h-2.5 rounded-full transition-all duration-300"
//                 style={{ width: `${paymentPercent}%` }}
//               />
//             </div>
//           </div>

//         </div>
//       )}

//       {/* ================================================= */}
//       {/* FORM */}
//       {/* ================================================= */}

//       <div className="bg-white border rounded-2xl p-6 space-y-6">

//         <h3 className="text-lg font-semibold text-gray-700 border-b pb-3">
//           Payment Details
//         </h3>

//         <div className="grid md:grid-cols-2 gap-6">

//           {/* LEFT COLUMN */}
//           <div className="space-y-4">

//             {/* ORDER */}
//             <Field label="Sales Order *">
//               <select
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 value={orderId}
//                 onChange={(e) => onOrderChange(e.target.value)}
//               >
//                 <option value="">— Select Order —</option>
//                 {orders.map(o => {
//                   const paid = o.paid_amount || 0
//                   const remaining = o.grand_total - paid
//                   return (
//                     <option key={o.id} value={o.id}>
//                       #{o.id} – {o.customer_name} ({formatMoney(remaining)} due)
//                     </option>
//                   )
//                 })}
//               </select>
//             </Field>

//             {/* PAYMENT AMOUNT */}
//             <Field label="Payment Amount *">
//               <input
//                 type="number"
//                 step="0.01"
//                 placeholder="0.00"
//                 className={`w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 ${
//                   isOverpay
//                     ? "border-red-400 focus:ring-red-300 bg-red-50"
//                     : "focus:ring-indigo-300"
//                 }`}
//                 value={amount}
//                 onChange={(e) => setAmount(e.target.value)}
//               />
//               {isOverpay && (
//                 <p className="text-xs text-red-500 mt-1">
//                   ⚠ Amount exceeds outstanding balance of {formatMoney(outstanding)}
//                 </p>
//               )}
//             </Field>

//             {/* OUTSTANDING AFTER */}
//             {selectedOrder && (
//               <Field label="Balance After Payment">
//                 <input
//                   className="w-full border p-3 rounded-xl text-sm bg-gray-50 text-gray-600 cursor-not-allowed"
//                   value={
//                     afterPayment < 0
//                       ? "Overpayment!"
//                       : formatMoney(afterPayment)
//                   }
//                   disabled
//                 />
//               </Field>
//             )}

//           </div>

//           {/* RIGHT COLUMN */}
//           <div className="space-y-4">

//             {/* PAYMENT DATE */}
//             <Field label="Payment Date">
//               <input
//                 type="date"
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 value={paymentDate}
//                 onChange={(e) => setPaymentDate(e.target.value)}
//               />
//             </Field>

//             {/* PAYMENT METHOD */}
//             <Field label="Payment Method *">
//               <select
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 value={method}
//                 onChange={(e) => setMethod(e.target.value)}
//               >
//                 <option value="">— Select Method —</option>
//                 <option value="CASH">💵 Cash</option>
//                 <option value="BANK">🏦 Bank Transfer</option>
//                 <option value="UPI">📱 UPI</option>
//                 <option value="CHEQUE">📝 Cheque</option>
//                 <option value="NEFT">🔁 NEFT / RTGS</option>
//               </select>
//             </Field>

//             {/* REFERENCE */}
//             <Field label="Reference No.">
//               <input
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 placeholder="UTR, cheque no., transaction ID..."
//                 value={reference}
//                 onChange={(e) => setReference(e.target.value)}
//               />
//             </Field>

//             {/* REASON / NOTES */}
//             <Field label="Notes">
//               <textarea
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 rows={3}
//                 placeholder="Optional notes..."
//                 value={reason}
//                 onChange={(e) => setReason(e.target.value)}
//               />
//             </Field>

//           </div>
//         </div>

//       </div>

//       {/* ================================================= */}
//       {/* ACTIONS */}
//       {/* ================================================= */}

//       <div className="flex justify-end gap-4">

//         <button
//           type="button"
//           onClick={() => navigate("/orders")}
//           className="border px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
//         >
//           Cancel
//         </button>

//         <button
//           onClick={submitPayment}
//           disabled={loading || isOverpay || !orderId || !amount || !method}
//           className={`px-8 py-2.5 rounded-xl text-sm font-semibold text-white transition ${
//             loading || isOverpay || !orderId || !amount || !method
//               ? "bg-gray-300 cursor-not-allowed"
//               : "bg-green-600 hover:bg-green-700"
//           }`}
//         >
//           {loading ? "Saving..." : "Submit Payment"}
//         </button>

//       </div>

//     </div>
//   )
// }

// /* ================= FIELD ================= */
// function Field({
//   label,
//   children,
// }: {
//   label: string
//   children: React.ReactNode
// }) {
//   return (
//     <div>
//       <label className="block text-sm font-medium text-gray-600 mb-1">
//         {label}
//       </label>
//       {children}
//     </div>
//   )
// }




















// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"

// /* ================= MONEY FORMATTER ================= */
// const formatMoney = (value?: number) =>
//   `₹${Number(value || 0).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`

// /* ================= TYPES ================= */
// interface Invoice {
//   id: number
//   sales_order_id: number
//   customer_name: string
//   final_amount: number
//   paid_amount: number
//   balance: number
//   status: string
// }

// /* ================= PAGE ================= */
// export default function SalesPaymentPage() {
//   const navigate = useNavigate()

//   const [invoices, setInvoices] = useState<Invoice[]>([])
//   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
//   const [orderId, setOrderId]             = useState("")
//   const [amount, setAmount]               = useState("")
//   const [method, setMethod]               = useState("")
//   const [reference, setReference]         = useState("")
//   const [reason, setReason]               = useState("")
//   const [paymentDate, setPaymentDate]     = useState(
//     new Date().toISOString().split("T")[0]
//   )
//   const [outstanding, setOutstanding]     = useState<number>(0)
//   const [loading, setLoading]             = useState(false)

//   /* ================= LOAD ORDERS ================= */
//   useEffect(() => {
//     loadOrders()
//   }, [])

//   const loadOrders = async () => {
//     const res = await api.get("/invoice")
  
//     const unpaidInvoices = res.data.data.filter(
//       (i: any) =>
//         i.status === "UNPAID" ||
//         i.status === "PARTIALLY_PAID"
//     )
  
//     setInvoices(unpaidInvoices)
//   }

//   /* ================= ORDER CHANGE ================= */
//   const onOrderChange = (id: string) => {
//     setOrderId(id)
  
//     const invoice = invoices.find(
//       i => i.sales_order_id === Number(id)
//     )
  
//     if (!invoice) {
//       setSelectedInvoice(null)
//       setOutstanding(0)
//       setAmount("")
//       return
//     }
  
//     setSelectedInvoice(invoice)
  
//     setOutstanding(invoice.balance)
  
//     setAmount(invoice.balance.toFixed(2))
//   }

//   /* ================= DERIVED VALUES ================= */
//   const numericAmount  = Number(amount) || 0
//   const paidSoFar = selectedInvoice ? selectedInvoice.paid_amount : 0
//   const grandTotal = selectedInvoice ? selectedInvoice.final_amount : 0
//   const afterPayment   = outstanding - numericAmount
//   const paymentPercent = grandTotal > 0
//     ? Math.min(100, Math.round((paidSoFar + numericAmount) / grandTotal * 100))
//     : 0
//   const isOverpay      = numericAmount > outstanding

//   /* ================= SUBMIT ================= */
//   const submitPayment = async () => {
//     if (!orderId || !amount || !method) {
//       alert("Please fill all required fields")
//       return
//     }
//     if (isOverpay) {
//       alert("Payment exceeds outstanding amount")
//       return
//     }
//     setLoading(true)
//     try {
//       await api.post(`/orders/${orderId}/payment`, {
//         amount: Number(numericAmount.toFixed(2)),
//         payment_method: method,
//         reference,
//         reason,
//         payment_date: paymentDate,
//       })
//       alert("Sales payment saved successfully")
//       await loadOrders()
//       setOrderId("")
//       setAmount("")
//       setOutstanding(0)
//       setSelectedInvoice(null)
//       setMethod("")
//       setReference("")
//       setReason("")
//       setPaymentDate(new Date().toISOString().split("T")[0])
//       navigate("/ledger")
//     } catch (err: any) {
//       alert(err.response?.data?.detail || "Payment failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= UI ================= */
//   return (
//     <div className="max-w-5xl mx-auto p-6 space-y-6">

//       {/* ================================================= */}
//       {/* HEADER */}
//       {/* ================================================= */}

//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-indigo-700">
//             Sales Payment
//           </h1>
//           <p className="text-gray-500 mt-1">
//             Record payment against a sales order
//           </p>
//         </div>
//         <button
//           onClick={() => navigate("/orders")}
//           className="text-sm text-indigo-600 hover:text-indigo-800 font-medium border border-indigo-200 px-4 py-2 rounded-lg hover:bg-indigo-50 transition"
//         >
//           ← Back to Orders
//         </button>
//       </div>

//       {/* ================================================= */}
//       {/* ORDER SUMMARY CARD — shown after order selected */}
//       {/* ================================================= */}

//       {selectedInvoice && (
//         <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 space-y-3">

//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-xs text-indigo-400 uppercase font-semibold tracking-wide">
//                 Selected Order
//               </p>
//               <p className="text-lg font-bold text-indigo-800 mt-0.5">
//                 #{selectedInvoice.id} — {selectedOrder.customer_name}
//               </p>
//             </div>
//             <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
//               {selectedInvoice.status}
//             </span>
//           </div>

//           <div className="grid grid-cols-3 gap-4">
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Grand Total</p>
//               <p className="text-base font-bold text-gray-800">
//                 {formatMoney(grandTotal)}
//               </p>
//             </div>
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Paid So Far</p>
//               <p className="text-base font-bold text-green-600">
//                 {formatMoney(paidSoFar)}
//               </p>
//             </div>
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Outstanding</p>
//               <p className="text-base font-bold text-red-500">
//                 {formatMoney(outstanding)}
//               </p>
//             </div>
//           </div>

//           {/* PROGRESS BAR */}
//           <div>
//             <div className="flex justify-between text-xs text-gray-500 mb-1">
//               <span>Payment Progress</span>
//               <span>{paymentPercent}%</span>
//             </div>
//             <div className="w-full bg-indigo-100 rounded-full h-2.5">
//               <div
//                 className="bg-indigo-500 h-2.5 rounded-full transition-all duration-300"
//                 style={{ width: `${paymentPercent}%` }}
//               />
//             </div>
//           </div>

//         </div>
//       )}

//       {/* ================================================= */}
//       {/* FORM */}
//       {/* ================================================= */}

//       <div className="bg-white border rounded-2xl p-6 space-y-6">

//         <h3 className="text-lg font-semibold text-gray-700 border-b pb-3">
//           Payment Details
//         </h3>

//         <div className="grid md:grid-cols-2 gap-6">

//           {/* LEFT COLUMN */}
//           <div className="space-y-4">

//             {/* ORDER */}
//             <Field label="Sales Order *">
//               <select
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 value={orderId}
//                 onChange={(e) => onOrderChange(e.target.value)}
//               >
//                 <option value="">— Select Order —</option>
//                 {invoices.map(o => {
//                   const paid = o.paid_amount || 0
//                   const remaining = o.grand_total - paid
//                   return (
//                     <option key={o.id} value={o.id}>
//                       #{o.id} – {o.customer_name} ({formatMoney(remaining)} due)
//                     </option>
//                   )
//                 })}
//               </select>
//             </Field>

//             {/* PAYMENT AMOUNT */}
//             <Field label="Payment Amount *">
//               <input
//                 type="number"
//                 step="0.01"
//                 placeholder="0.00"
//                 className={`w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 ${
//                   isOverpay
//                     ? "border-red-400 focus:ring-red-300 bg-red-50"
//                     : "focus:ring-indigo-300"
//                 }`}
//                 value={amount}
//                 onChange={(e) => setAmount(e.target.value)}
//               />
//               {isOverpay && (
//                 <p className="text-xs text-red-500 mt-1">
//                   ⚠ Amount exceeds outstanding balance of {formatMoney(outstanding)}
//                 </p>
//               )}
//             </Field>

//             {/* OUTSTANDING AFTER */}
//             {selectedInvoice && (
//               <Field label="Balance After Payment">
//                 <input
//                   className="w-full border p-3 rounded-xl text-sm bg-gray-50 text-gray-600 cursor-not-allowed"
//                   value={
//                     afterPayment < 0
//                       ? "Overpayment!"
//                       : formatMoney(afterPayment)
//                   }
//                   disabled
//                 />
//               </Field>
//             )}

//           </div>

//           {/* RIGHT COLUMN */}
//           <div className="space-y-4">

//             {/* PAYMENT DATE */}
//             <Field label="Payment Date">
//               <input
//                 type="date"
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 value={paymentDate}
//                 onChange={(e) => setPaymentDate(e.target.value)}
//               />
//             </Field>

//             {/* PAYMENT METHOD */}
//             <Field label="Payment Method *">
//               <select
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 value={method}
//                 onChange={(e) => setMethod(e.target.value)}
//               >
//                 <option value="">— Select Method —</option>
//                 <option value="CASH">💵 Cash</option>
//                 <option value="BANK">🏦 Bank Transfer</option>
//                 <option value="UPI">📱 UPI</option>
//                 <option value="CHEQUE">📝 Cheque</option>
//                 <option value="NEFT">🔁 NEFT / RTGS</option>
//               </select>
//             </Field>

//             {/* REFERENCE */}
//             <Field label="Reference No.">
//               <input
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 placeholder="UTR, cheque no., transaction ID..."
//                 value={reference}
//                 onChange={(e) => setReference(e.target.value)}
//               />
//             </Field>

//             {/* REASON / NOTES */}
//             <Field label="Notes">
//               <textarea
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 rows={3}
//                 placeholder="Optional notes..."
//                 value={reason}
//                 onChange={(e) => setReason(e.target.value)}
//               />
//             </Field>

//           </div>
//         </div>

//       </div>

//       {/* ================================================= */}
//       {/* ACTIONS */}
//       {/* ================================================= */}

//       <div className="flex justify-end gap-4">

//         <button
//           type="button"
//           onClick={() => navigate("/orders")}
//           className="border px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
//         >
//           Cancel
//         </button>

//         <button
//           onClick={submitPayment}
//           disabled={loading || isOverpay || !orderId || !amount || !method}
//           className={`px-8 py-2.5 rounded-xl text-sm font-semibold text-white transition ${
//             loading || isOverpay || !orderId || !amount || !method
//               ? "bg-gray-300 cursor-not-allowed"
//               : "bg-green-600 hover:bg-green-700"
//           }`}
//         >
//           {loading ? "Saving..." : "Submit Payment"}
//         </button>

//       </div>

//     </div>
//   )
// }

// /* ================= FIELD ================= */
// function Field({
//   label,
//   children,
// }: {
//   label: string
//   children: React.ReactNode
// }) {
//   return (
//     <div>
//       <label className="block text-sm font-medium text-gray-600 mb-1">
//         {label}
//       </label>
//       {children}
//     </div>
//   )
// }











// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"

// /* ================= MONEY FORMATTER ================= */
// const formatMoney = (value?: number) =>
//   `₹${Number(value || 0).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`

// /* ================= TYPES ================= */
// interface Invoice {
//   id: number
//   invoice_no: string
//   sales_order_id: number
//   outlet_name: string
//   final_amount: number
//   paid_amount: number
//   balance: number
//   status: string
// }

// /* ================= PAGE ================= */
// export default function SalesPaymentPage() {
//   const navigate = useNavigate()

//   const [invoices, setInvoices] = useState<Invoice[]>([])
//   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
//   const [orderId, setOrderId]             = useState("")
//   const [amount, setAmount]               = useState("")
//   const [method, setMethod]               = useState("")
//   const [reference, setReference]         = useState("")
//   const [reason, setReason]               = useState("")
//   const [paymentDate, setPaymentDate]     = useState(
//     new Date().toISOString().split("T")[0]
//   )
//   const [outstanding, setOutstanding]     = useState<number>(0)
//   const [loading, setLoading]             = useState(false)

//   /* ================= LOAD ORDERS ================= */
//   useEffect(() => {
//     loadOrders()
//   }, [])

//   const loadOrders = async () => {
//     const res = await api.get("/invoice")
  
//     const unpaidInvoices = res.data.data.filter(
//       (i: any) =>
//         i.status === "CREATED" ||
//         i.status === "UNPAID" ||
//         i.status === "PARTIALLY_PAID"
//     )
  
//     setInvoices(unpaidInvoices)
//   }

//   /* ================= ORDER CHANGE ================= */
//   const onOrderChange = (id: string) => {
//     setOrderId(id)
  
//     const invoice = invoices.find(
//       i => i.sales_order_id === Number(id)
//     )
  
//     if (!invoice) {
//       setSelectedInvoice(null)
//       setOutstanding(0)
//       setAmount("")
//       return
//     }
  
//     setSelectedInvoice(invoice)
  
//     setOutstanding(invoice.balance)
  
//     setAmount(invoice.balance.toFixed(2))
//   }

//   /* ================= DERIVED VALUES ================= */
//   const numericAmount  = Number(amount) || 0
//   const paidSoFar = selectedInvoice ? selectedInvoice.paid_amount : 0
//   const grandTotal = selectedInvoice ? selectedInvoice.final_amount : 0
//   const afterPayment   = outstanding - numericAmount
//   const paymentPercent = grandTotal > 0
//     ? Math.min(100, Math.round((paidSoFar + numericAmount) / grandTotal * 100))
//     : 0
//   const isOverpay      = numericAmount > outstanding

//   /* ================= SUBMIT ================= */
//   const submitPayment = async () => {
//     if (!orderId || !amount || !method) {
//       alert("Please fill all required fields")
//       return
//     }
//     if (isOverpay) {
//       alert("Payment exceeds outstanding amount")
//       return
//     }
//     setLoading(true)
//     try {
//       await api.post(`/orders/${orderId}/payment`, {
//         amount: Number(numericAmount.toFixed(2)),
//         payment_method: method,
//         reference,
//         reason,
//         payment_date: paymentDate,
//       })
//       alert("Sales payment saved successfully")
//       await loadOrders()
//       setOrderId("")
//       setAmount("")
//       setOutstanding(0)
//       setSelectedInvoice(null)
//       setMethod("")
//       setReference("")
//       setReason("")
//       setPaymentDate(new Date().toISOString().split("T")[0])
//       navigate("/ledger")
//     } catch (err: any) {
//       alert(err.response?.data?.detail || "Payment failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= UI ================= */
//   return (
//     <div className="max-w-5xl mx-auto p-6 space-y-6">

//       {/* ================================================= */}
//       {/* HEADER */}
//       {/* ================================================= */}

//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-indigo-700">
//             Sales Payment
//           </h1>
//           <p className="text-gray-500 mt-1">
//             Record payment against a sales invoice
//           </p>
//         </div>
//         <button
//           onClick={() => navigate("/invoice")}
//           className="text-sm text-indigo-600 hover:text-indigo-800 font-medium border border-indigo-200 px-4 py-2 rounded-lg hover:bg-indigo-50 transition"
//         >
//           ← Back to Orders
//         </button>
//       </div>

//       {/* ================================================= */}
//       {/* ORDER SUMMARY CARD — shown after order selected */}
//       {/* ================================================= */}

//       {selectedInvoice && (
//         <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 space-y-3">

//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-xs text-indigo-400 uppercase font-semibold tracking-wide">
//                 Selected Invoice
//               </p>
//               <p className="text-lg font-bold text-indigo-800 mt-0.5">
//                 #{selectedInvoice.id} — {selectedInvoice.outlet_name}
//               </p>
//             </div>
//             <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
//               {selectedInvoice.status}
//             </span>
//           </div>

//           <div className="grid grid-cols-3 gap-4">
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Grand Total</p>
//               <p className="text-base font-bold text-gray-800">
//                 {formatMoney(grandTotal)}
//               </p>
//             </div>
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Paid So Far</p>
//               <p className="text-base font-bold text-green-600">
//                 {formatMoney(paidSoFar)}
//               </p>
//             </div>
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Outstanding</p>
//               <p className="text-base font-bold text-red-500">
//                 {formatMoney(outstanding)}
//               </p>
//             </div>
//           </div>

//           {/* PROGRESS BAR */}
//           <div>
//             <div className="flex justify-between text-xs text-gray-500 mb-1">
//               <span>Payment Progress</span>
//               <span>{paymentPercent}%</span>
//             </div>
//             <div className="w-full bg-indigo-100 rounded-full h-2.5">
//               <div
//                 className="bg-indigo-500 h-2.5 rounded-full transition-all duration-300"
//                 style={{ width: `${paymentPercent}%` }}
//               />
//             </div>
//           </div>

//         </div>
//       )}

//       {/* ================================================= */}
//       {/* FORM */}
//       {/* ================================================= */}

//       <div className="bg-white border rounded-2xl p-6 space-y-6">

//         <h3 className="text-lg font-semibold text-gray-700 border-b pb-3">
//           Payment Details
//         </h3>

//         <div className="grid md:grid-cols-2 gap-6">

//           {/* LEFT COLUMN */}
//           <div className="space-y-4">

//             {/* ORDER */}
//             <Field label="Sales Invoice *">
//               <select
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 value={orderId}
//                 onChange={(e) => onOrderChange(e.target.value)}
//               >
//                 <option value="">— Select Invoice —</option>
//                 {invoices.map(o => {
//                   const remaining = o.balance
//                   return (
//                     <option key={o.id} value={o.sales_order_id}>
//                       {o.invoice_no} – {o.outlet_name} ({formatMoney(remaining)} due)
//                     </option>
//                   )
//                 })}
//               </select>
//             </Field>

//             {/* PAYMENT AMOUNT */}
//             <Field label="Payment Amount *">
//               <input
//                 type="number"
//                 step="0.01"
//                 placeholder="0.00"
//                 className={`w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 ${
//                   isOverpay
//                     ? "border-red-400 focus:ring-red-300 bg-red-50"
//                     : "focus:ring-indigo-300"
//                 }`}
//                 value={amount}
//                 onChange={(e) => setAmount(e.target.value)}
//               />
//               {isOverpay && (
//                 <p className="text-xs text-red-500 mt-1">
//                   ⚠ Amount exceeds outstanding balance of {formatMoney(outstanding)}
//                 </p>
//               )}
//             </Field>

//             {/* OUTSTANDING AFTER */}
//             {selectedInvoice && (
//               <Field label="Balance After Payment">
//                 <input
//                   className="w-full border p-3 rounded-xl text-sm bg-gray-50 text-gray-600 cursor-not-allowed"
//                   value={
//                     afterPayment < 0
//                       ? "Overpayment!"
//                       : formatMoney(afterPayment)
//                   }
//                   disabled
//                 />
//               </Field>
//             )}

//           </div>

//           {/* RIGHT COLUMN */}
//           <div className="space-y-4">

//             {/* PAYMENT DATE */}
//             <Field label="Payment Date">
//               <input
//                 type="date"
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 value={paymentDate}
//                 onChange={(e) => setPaymentDate(e.target.value)}
//               />
//             </Field>

//             {/* PAYMENT METHOD */}
//             <Field label="Payment Method *">
//               <select
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 value={method}
//                 onChange={(e) => setMethod(e.target.value)}
//               >
//                 <option value="">— Select Method —</option>
//                 <option value="CASH">💵 Cash</option>
//                 <option value="BANK">🏦 Bank Transfer</option>
//                 <option value="UPI">📱 UPI</option>
//                 <option value="CHEQUE">📝 Cheque</option>
//                 <option value="NEFT">🔁 NEFT / RTGS</option>
//               </select>
//             </Field>

//             {/* REFERENCE */}
//             <Field label="Reference No.">
//               <input
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 placeholder="UTR, cheque no., transaction ID..."
//                 value={reference}
//                 onChange={(e) => setReference(e.target.value)}
//               />
//             </Field>

//             {/* REASON / NOTES */}
//             <Field label="Notes">
//               <textarea
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 rows={3}
//                 placeholder="Optional notes..."
//                 value={reason}
//                 onChange={(e) => setReason(e.target.value)}
//               />
//             </Field>

//           </div>
//         </div>

//       </div>

//       {/* ================================================= */}
//       {/* ACTIONS */}
//       {/* ================================================= */}

//       <div className="flex justify-end gap-4">

//         <button
//           type="button"
//           onClick={() => navigate("/invoice")}
//           className="border px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
//         >
//           Cancel
//         </button>

//         <button
//           onClick={submitPayment}
//           disabled={loading || isOverpay || !orderId || !amount || !method}
//           className={`px-8 py-2.5 rounded-xl text-sm font-semibold text-white transition ${
//             loading || isOverpay || !orderId || !amount || !method
//               ? "bg-gray-300 cursor-not-allowed"
//               : "bg-green-600 hover:bg-green-700"
//           }`}
//         >
//           {loading ? "Saving..." : "Submit Payment"}
//         </button>

//       </div>

//     </div>
//   )
// }

// /* ================= FIELD ================= */
// function Field({
//   label,
//   children,
// }: {
//   label: string
//   children: React.ReactNode
// }) {
//   return (
//     <div>
//       <label className="block text-sm font-medium text-gray-600 mb-1">
//         {label}
//       </label>
//       {children}
//     </div>
//   )
// }


























"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"

/* ================= MONEY FORMATTER ================= */
const formatMoney = (value?: number) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`

/* ================= TYPES ================= */
interface Invoice {
  id: number
  invoice_no: string
  sales_order_id: number
  sales_order_no: string
  customer_name: string
  grand_total: number
  paid_amount: number
  balance: number
  status: string
}

/* ================= PAGE ================= */
export default function SalesPaymentPage() {
  const navigate = useNavigate()

  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [orderId, setOrderId]             = useState("")
  const [amount, setAmount]               = useState("")
  const [method, setMethod]               = useState("")
  const [reference, setReference]         = useState("")
  const [reason, setReason]               = useState("")
  const [paymentDate, setPaymentDate]     = useState(
    new Date().toISOString().split("T")[0]
  )
  const [outstanding, setOutstanding]     = useState<number>(0)
  const [loading, setLoading]             = useState(false)

  /* ================= LOAD ORDERS ================= */
  useEffect(() => {
    loadOrders()
  }, [])

  const loadOrders = async () => {
    const res = await api.get("/invoice")

    const unpaidInvoices = (res.data.items || []).filter(
      (i: any) =>
        i.status === "DRAFT" ||
        i.status === "UNPAID" ||
        i.status === "PARTIALLY_PAID"
    )

    setInvoices(unpaidInvoices)
  }

  /* ================= ORDER CHANGE ================= */
  const onOrderChange = (id: string) => {
    setOrderId(id)

    const invoice = invoices.find(
      i => i.sales_order_id === Number(id)
    )

    if (!invoice) {
      setSelectedInvoice(null)
      setOutstanding(0)
      setAmount("")
      return
    }

    setSelectedInvoice(invoice)

    setOutstanding(invoice.balance)

    setAmount(invoice.balance.toFixed(2))
  }

  /* ================= DERIVED VALUES ================= */
  const numericAmount  = Number(amount) || 0
  const paidSoFar = selectedInvoice ? selectedInvoice.paid_amount : 0
  const grandTotal = selectedInvoice ? selectedInvoice.grand_total : 0
  const afterPayment   = outstanding - numericAmount
  const paymentPercent = grandTotal > 0
    ? Math.min(100, Math.round((paidSoFar + numericAmount) / grandTotal * 100))
    : 0
  const isOverpay      = numericAmount > outstanding

  /* ================= SUBMIT ================= */
  const submitPayment = async () => {
    if (!orderId || !amount || !method) {
      alert("Please fill all required fields")
      return
    }
    if (isOverpay) {
      alert("Payment exceeds outstanding amount")
      return
    }
    setLoading(true)
    try {
      await api.post(`/orders/${orderId}/payment`, {
        amount: Number(numericAmount.toFixed(2)),
        payment_method: method,
        reference,
        reason,
        payment_date: paymentDate,
      })
      alert("Sales payment saved successfully")
      await loadOrders()
      // BUG FIX: this always sent the user to a generic ledger page,
      // even though the order they just paid against is right here
      // in `orderId` -- meaning they had to manually navigate all the
      // way back to that order just to see the next workflow step
      // (Close Order). Capturing it before the state resets below
      // clear it, since those don't affect this variable within the
      // same function call.
      const paidOrderId = orderId
      setOrderId("")
      setAmount("")
      setOutstanding(0)
      setSelectedInvoice(null)
      setMethod("")
      setReference("")
      setReason("")
      setPaymentDate(new Date().toISOString().split("T")[0])
      navigate(`/orders/${paidOrderId}`)
    } catch (err: any) {
      alert(err.response?.data?.detail || "Payment failed")
    } finally {
      setLoading(false)
    }
  }

  /* ================= UI ================= */
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-indigo-700">
            Sales Payment
          </h1>
          <p className="text-gray-500 mt-1">
            Record payment against a sales invoice
          </p>
        </div>
        <button
          onClick={() => navigate("/invoice")}
          className="text-sm text-indigo-600 hover:text-indigo-800 font-medium border border-indigo-200 px-4 py-2 rounded-lg hover:bg-indigo-50 transition"
        >
          ← Back to Orders
        </button>
      </div>

      {/* ================================================= */}
      {/* ORDER SUMMARY CARD — shown after order selected */}
      {/* ================================================= */}

      {selectedInvoice && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 space-y-3">

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-indigo-400 uppercase font-semibold tracking-wide">
                Selected Invoice
              </p>
              <p className="text-lg font-bold text-indigo-800 mt-0.5">
                #{selectedInvoice.id} — {selectedInvoice.customer_name}
              </p>
            </div>
            <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
              {selectedInvoice.status}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
              <p className="text-xs text-gray-400 mb-1">Grand Total</p>
              <p className="text-base font-bold text-gray-800">
                {formatMoney(grandTotal)}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
              <p className="text-xs text-gray-400 mb-1">Paid So Far</p>
              <p className="text-base font-bold text-green-600">
                {formatMoney(paidSoFar)}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
              <p className="text-xs text-gray-400 mb-1">Outstanding</p>
              <p className="text-base font-bold text-red-500">
                {formatMoney(outstanding)}
              </p>
            </div>
          </div>

          {/* PROGRESS BAR */}
          <div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Payment Progress</span>
              <span>{paymentPercent}%</span>
            </div>
            <div className="w-full bg-indigo-100 rounded-full h-2.5">
              <div
                className="bg-indigo-500 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${paymentPercent}%` }}
              />
            </div>
          </div>

        </div>
      )}

      {/* ================================================= */}
      {/* FORM */}
      {/* ================================================= */}

      <div className="bg-white border rounded-2xl p-6 space-y-6">

        <h3 className="text-lg font-semibold text-gray-700 border-b pb-3">
          Payment Details
        </h3>

        <div className="grid md:grid-cols-2 gap-6">

          {/* LEFT COLUMN */}
          <div className="space-y-4">

            {/* ORDER */}
            <Field label="Sales Invoice *">
              <select
                className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                value={orderId}
                onChange={(e) => onOrderChange(e.target.value)}
              >
                <option value="">— Select Invoice —</option>
                {invoices.map(o => {
                  const remaining = o.balance
                  return (
                    <option key={o.id} value={o.sales_order_id}>
                      {o.invoice_no} – {o.customer_name} ({formatMoney(remaining)} due)
                    </option>
                  )
                })}
              </select>
            </Field>

            {/* PAYMENT AMOUNT */}
            <Field label="Payment Amount *">
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                className={`w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 ${
                  isOverpay
                    ? "border-red-400 focus:ring-red-300 bg-red-50"
                    : "focus:ring-indigo-300"
                }`}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              {isOverpay && (
                <p className="text-xs text-red-500 mt-1">
                  ⚠ Amount exceeds outstanding balance of {formatMoney(outstanding)}
                </p>
              )}
            </Field>

            {/* OUTSTANDING AFTER */}
            {selectedInvoice && (
              <Field label="Balance After Payment">
                <input
                  className="w-full border p-3 rounded-xl text-sm bg-gray-50 text-gray-600 cursor-not-allowed"
                  value={
                    afterPayment < 0
                      ? "Overpayment!"
                      : formatMoney(afterPayment)
                  }
                  disabled
                />
              </Field>
            )}

          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">

            {/* PAYMENT DATE */}
            <Field label="Payment Date">
              <input
                type="date"
                className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
              />
            </Field>

            {/* PAYMENT METHOD */}
            <Field label="Payment Method *">
              <select
                className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
              >
                <option value="">— Select Method —</option>
                <option value="CASH">💵 Cash</option>
                <option value="BANK">🏦 Bank Transfer</option>
                <option value="UPI">📱 UPI</option>
                <option value="CHEQUE">📝 Cheque</option>
                <option value="NEFT">🔁 NEFT / RTGS</option>
              </select>
            </Field>

            {/* REFERENCE */}
            <Field label="Reference No.">
              <input
                className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                placeholder="UTR, cheque no., transaction ID..."
                value={reference}
                onChange={(e) => setReference(e.target.value)}
              />
            </Field>

            {/* REASON / NOTES */}
            <Field label="Notes">
              <textarea
                className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                rows={3}
                placeholder="Optional notes..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </Field>

          </div>
        </div>

      </div>

      {/* ================================================= */}
      {/* ACTIONS */}
      {/* ================================================= */}

      <div className="flex justify-end gap-4">

        <button
          type="button"
          onClick={() => navigate("/invoice")}
          className="border px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
        >
          Cancel
        </button>

        <button
          onClick={submitPayment}
          disabled={loading || isOverpay || !orderId || !amount || !method}
          className={`px-8 py-2.5 rounded-xl text-sm font-semibold text-white transition ${
            loading || isOverpay || !orderId || !amount || !method
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Saving..." : "Submit Payment"}
        </button>

      </div>

    </div>
  )
}

/* ================= FIELD ================= */
function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-600 mb-1">
        {label}
      </label>
      {children}
    </div>
  )
}