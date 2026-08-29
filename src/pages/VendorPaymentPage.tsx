// // "use client"

// // import { useEffect, useState } from "react"
// // import { useNavigate } from "react-router-dom"
// // import { api } from "../lib/api"

// // /* ================= MONEY FORMATTER ================= */
// // const formatMoney = (value?: number) =>
// //   `₹${Number(value || 0).toLocaleString("en-IN", {
// //     minimumFractionDigits: 2,
// //     maximumFractionDigits: 2,
// //   })}`

// // /* ================= TYPES ================= */
// // interface PurchaseInvoice {
// //   id: number
// //   vendor_id: number
// //   vendor_name: string
// //   invoice_no?: string
// //   invoice_date?: string
// //   final_amount: number
// //   paid_amount?: number
// //   balance_amount?: number
// //   status: string
// // }

// // /* ================= PAGE ================= */
// // export default function VendorPaymentPage() {
// //   const navigate = useNavigate()

// //   const [invoices, setInvoices]               = useState<PurchaseInvoice[]>([])
// //   const [selectedInvoice, setSelectedInvoice] = useState<PurchaseInvoice | null>(null)
// //   const [invoiceId, setInvoiceId]             = useState("")
// //   const [amount, setAmount]                   = useState("")
// //   const [method, setMethod]                   = useState("")
// //   const [reference, setReference]             = useState("")
// //   const [reason, setReason]                   = useState("")
// //   const [paymentDate, setPaymentDate]         = useState(
// //     new Date().toISOString().split("T")[0]
// //   )
// //   const [outstanding, setOutstanding]         = useState<number>(0)
// //   const [loading, setLoading]                 = useState(false)

// //   /* ================= LOAD INVOICES ================= */
// //   useEffect(() => {
// //     loadInvoices()
// //   }, [])

// //   const loadInvoices = async () => {
// //     try {
// //       const res = await api.get("/purchase-invoice")
// //       const data: PurchaseInvoice[] = res.data?.data || res.data || []
// //       const unpaid = data.filter(
// //         (inv) =>
// //           inv.status === "UNPAID" ||
// //           inv.status === "PARTIAL"
// //       )
// //       setInvoices(unpaid)
// //       console.log("PURCHASE INVOICES =>", unpaid)  // DEBUG
// //     } catch (err) {
// //       console.error("Failed to load purchase invoices", err)
// //     }
// //   }

// //   /* ================= INVOICE CHANGE ================= */
// //   const onInvoiceChange = (id: string) => {

// //     setInvoiceId(id)

// //     const invoice = invoices.find(
// //       inv => Number(inv.id) === Number(id)
// //     )

// //     console.log("SELECTED INVOICE =>", invoice)  // DEBUG

// //     if (!invoice) {
// //       setSelectedInvoice(null)
// //       setOutstanding(0)
// //       setAmount("")
// //       return
// //     }

// //     const paid = Number(invoice.paid_amount || 0)

// //     const remaining = Number(
// //       invoice.balance_amount ??
// //       (invoice.final_amount - paid)
// //     )

// //     setSelectedInvoice(invoice)
// //     setOutstanding(remaining)
// //     setAmount(remaining.toFixed(2))
// //   }

// //   /* ================= DERIVED VALUES ================= */
// //   const numericAmount  = Number(amount) || 0
// //   const paidSoFar      = selectedInvoice ? Number(selectedInvoice.paid_amount || 0) : 0
// //   const invoiceTotal   = selectedInvoice ? Number(selectedInvoice.final_amount) : 0
// //   const afterPayment   = outstanding - numericAmount
// //   const paymentPercent = invoiceTotal > 0
// //     ? Math.min(
// //         100,
// //         Math.round(
// //           ((paidSoFar + numericAmount) / invoiceTotal) * 100
// //         )
// //       )
// //     : 0
// //   const isOverpay = numericAmount > outstanding

// //   /* ================= SUBMIT ================= */
// //   const submitPayment = async () => {
// //     if (!invoiceId || !amount || !method) {
// //       alert("Please fill all required fields")
// //       return
// //     }
// //     if (isOverpay) {
// //       alert("Payment exceeds payable amount")
// //       return
// //     }
// //     setLoading(true)
// //     try {
// //       await api.post("/vendor-payments/", {
// //         vendor_id:           selectedInvoice?.vendor_id,
// //         purchase_invoice_id: Number(invoiceId),
// //         amount:              Number(numericAmount.toFixed(2)),
// //         payment_method:      method,
// //         reference_no:        reference,
// //         remarks:             reason,
// //         payment_date:        paymentDate,
// //       })
// //       alert("Vendor payment saved successfully")
// //       await loadInvoices()
// //       setInvoiceId("")
// //       setAmount("")
// //       setOutstanding(0)
// //       setSelectedInvoice(null)
// //       setMethod("")
// //       setReference("")
// //       setReason("")
// //       setPaymentDate(new Date().toISOString().split("T")[0])
// //       navigate("/purchase-invoices")
// //     } catch (err: any) {
// //       alert(err.response?.data?.detail || "Payment failed")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   /* ================= UI ================= */
// //   return (
// //     <div className="max-w-5xl mx-auto p-6 space-y-6">

// //       {/* ================================================= */}
// //       {/* HEADER */}
// //       {/* ================================================= */}

// //       <div className="flex items-center justify-between">
// //         <div>
// //           <h1 className="text-3xl font-bold text-indigo-700">
// //             Vendor Payment
// //           </h1>
// //           <p className="text-gray-500 mt-1">
// //             Record payment against a vendor purchase invoice
// //           </p>
// //         </div>
// //         <button
// //           onClick={() => navigate("/purchase-invoices")}
// //           className="text-sm text-indigo-600 hover:text-indigo-800 font-medium border border-indigo-200 px-4 py-2 rounded-lg hover:bg-indigo-50 transition"
// //         >
// //           ← Back to Purchase Invoices
// //         </button>
// //       </div>

// //       {/* ================================================= */}
// //       {/* INVOICE SUMMARY CARD — shown after invoice selected */}
// //       {/* ================================================= */}

// //       {selectedInvoice && (
// //         <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 space-y-3">

// //           <div className="flex items-center justify-between">
// //             <div>
// //               <p className="text-xs text-indigo-400 uppercase font-semibold tracking-wide">
// //                 Selected Purchase Invoice
// //               </p>
// //               <p className="text-lg font-bold text-indigo-800 mt-0.5">
// //                 {selectedInvoice.invoice_no || `PI-${selectedInvoice.id}`} — {selectedInvoice.vendor_name}
// //               </p>
// //             </div>
// //             <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
// //               {selectedInvoice.status}
// //             </span>
// //           </div>

// //           {/* INVOICE DETAILS ROW */}
// //           <div className="bg-white border border-indigo-100 rounded-xl px-4 py-3 text-xs text-gray-600 flex flex-wrap gap-x-8 gap-y-1">
// //             <span><b>Vendor:</b> {selectedInvoice.vendor_name}</span>
// //             <span><b>Invoice No:</b> {selectedInvoice.invoice_no || `PI-${selectedInvoice.id}`}</span>
// //             {selectedInvoice.invoice_date && (
// //               <span><b>Invoice Date:</b> {selectedInvoice.invoice_date.slice(0, 10)}</span>
// //             )}
// //           </div>

// //           {/* AMOUNT CARDS */}
// //           <div className="grid grid-cols-3 gap-4">
// //             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
// //               <p className="text-xs text-gray-400 mb-1">Invoice Total</p>
// //               <p className="text-base font-bold text-gray-800">
// //                 {formatMoney(invoiceTotal)}
// //               </p>
// //             </div>
// //             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
// //               <p className="text-xs text-gray-400 mb-1">Paid So Far</p>
// //               <p className="text-base font-bold text-green-600">
// //                 {formatMoney(paidSoFar)}
// //               </p>
// //             </div>
// //             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
// //               <p className="text-xs text-gray-400 mb-1">Payable</p>
// //               <p className="text-base font-bold text-red-500">
// //                 {formatMoney(outstanding)}
// //               </p>
// //             </div>
// //           </div>

// //           {/* PROGRESS BAR */}
// //           <div>
// //             <div className="flex justify-between text-xs text-gray-500 mb-1">
// //               <span>Payment Progress</span>
// //               <span>{paymentPercent}%</span>
// //             </div>
// //             <div className="w-full bg-indigo-100 rounded-full h-2.5">
// //               <div
// //                 className="bg-indigo-500 h-2.5 rounded-full transition-all duration-300"
// //                 style={{ width: `${paymentPercent}%` }}
// //               />
// //             </div>
// //           </div>

// //         </div>
// //       )}

// //       {/* ================================================= */}
// //       {/* FORM */}
// //       {/* ================================================= */}

// //       <div className="bg-white border rounded-2xl p-6 space-y-6">

// //         <h3 className="text-lg font-semibold text-gray-700 border-b pb-3">
// //           Payment Details
// //         </h3>

// //         <div className="grid md:grid-cols-2 gap-6">

// //           {/* LEFT COLUMN */}
// //           <div className="space-y-4">

// //             {/* INVOICE SELECT */}
// //             <Field label="Purchase Invoice *">
// //               <select
// //                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
// //                 value={invoiceId}
// //                 onChange={(e) => onInvoiceChange(e.target.value)}
// //               >
// //                 <option value="">— Select Invoice —</option>
// //                 {invoices.map(inv => {
// //                   const paid      = Number(inv.paid_amount || 0)
// //                   const remaining = Number(
// //                     inv.balance_amount ?? (inv.final_amount - paid)
// //                   )
// //                   return (
// //                     <option key={inv.id} value={inv.id}>
// //                       {inv.invoice_no || `PI-${inv.id}`} – {inv.vendor_name} ({formatMoney(remaining)} due)
// //                     </option>
// //                   )
// //                 })}
// //               </select>
// //             </Field>

// //             {/* PAYMENT AMOUNT */}
// //             <Field label="Payment Amount *">
// //               <input
// //                 type="number"
// //                 step="0.01"
// //                 placeholder="0.00"
// //                 className={`w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 ${
// //                   isOverpay
// //                     ? "border-red-400 focus:ring-red-300 bg-red-50"
// //                     : "focus:ring-indigo-300"
// //                 }`}
// //                 value={amount}
// //                 onChange={(e) => setAmount(e.target.value)}
// //               />
// //               {isOverpay && (
// //                 <p className="text-xs text-red-500 mt-1">
// //                   ⚠ Amount exceeds payable balance of {formatMoney(outstanding)}
// //                 </p>
// //               )}
// //             </Field>

// //             {/* BALANCE AFTER */}
// //             {selectedInvoice && (
// //               <Field label="Balance After Payment">
// //                 <input
// //                   className="w-full border p-3 rounded-xl text-sm bg-gray-50 text-gray-600 cursor-not-allowed"
// //                   value={
// //                     afterPayment < 0
// //                       ? "Overpayment!"
// //                       : formatMoney(afterPayment)
// //                   }
// //                   disabled
// //                 />
// //               </Field>
// //             )}

// //           </div>

// //           {/* RIGHT COLUMN */}
// //           <div className="space-y-4">

// //             {/* PAYMENT DATE */}
// //             <Field label="Payment Date">
// //               <input
// //                 type="date"
// //                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
// //                 value={paymentDate}
// //                 onChange={(e) => setPaymentDate(e.target.value)}
// //               />
// //             </Field>

// //             {/* PAYMENT METHOD */}
// //             <Field label="Payment Method *">
// //               <select
// //                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
// //                 value={method}
// //                 onChange={(e) => setMethod(e.target.value)}
// //               >
// //                 <option value="">— Select Method —</option>
// //                 <option value="CASH">💵 Cash</option>
// //                 <option value="BANK">🏦 Bank Transfer</option>
// //                 <option value="UPI">📱 UPI</option>
// //                 <option value="CHEQUE">📝 Cheque</option>
// //                 <option value="NEFT">🔁 NEFT / RTGS</option>
// //               </select>
// //             </Field>

// //             {/* REFERENCE */}
// //             <Field label="Reference No.">
// //               <input
// //                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
// //                 placeholder="UTR, cheque no., transaction ID..."
// //                 value={reference}
// //                 onChange={(e) => setReference(e.target.value)}
// //               />
// //             </Field>

// //             {/* REMARKS */}
// //             <Field label="Remarks">
// //               <textarea
// //                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
// //                 rows={3}
// //                 placeholder="Optional remarks..."
// //                 value={reason}
// //                 onChange={(e) => setReason(e.target.value)}
// //               />
// //             </Field>

// //           </div>
// //         </div>

// //       </div>

// //       {/* ================================================= */}
// //       {/* ACTIONS */}
// //       {/* ================================================= */}

// //       <div className="flex justify-end gap-4">

// //         <button
// //           type="button"
// //           onClick={() => navigate("/purchase-invoices")}
// //           className="border px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
// //         >
// //           Cancel
// //         </button>

// //         <button
// //           onClick={submitPayment}
// //           disabled={loading || isOverpay || !invoiceId || !amount || !method}
// //           className={`px-8 py-2.5 rounded-xl text-sm font-semibold text-white transition ${
// //             loading || isOverpay || !invoiceId || !amount || !method
// //               ? "bg-gray-300 cursor-not-allowed"
// //               : "bg-green-600 hover:bg-green-700"
// //           }`}
// //         >
// //           {loading ? "Saving..." : "Submit Payment"}
// //         </button>

// //       </div>

// //     </div>
// //   )
// // }

// // /* ================= FIELD ================= */
// // function Field({
// //   label,
// //   children,
// // }: {
// //   label: string
// //   children: React.ReactNode
// // }) {
// //   return (
// //     <div>
// //       <label className="block text-sm font-medium text-gray-600 mb-1">
// //         {label}
// //       </label>
// //       {children}
// //     </div>
// //   )
// // }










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
// interface PurchaseInvoice {
//   id: number
//   vendor_id: number
//   vendor_name: string
//   invoice_no?: string
//   invoice_date?: string
//   final_amount: number
//   paid_amount?: number
//   balance_amount?: number
//   status: string
// }

// /* ================= PAGE ================= */
// export default function VendorPaymentPage() {
//   const navigate = useNavigate()

//   const [invoices, setInvoices]               = useState<PurchaseInvoice[]>([])
//   const [selectedInvoice, setSelectedInvoice] = useState<PurchaseInvoice | null>(null)
//   const [invoiceId, setInvoiceId]             = useState("")
//   const [amount, setAmount]                   = useState("")
//   const [method, setMethod]                   = useState("")
//   const [reference, setReference]             = useState("")
//   const [reason, setReason]                   = useState("")
//   const [paymentDate, setPaymentDate]         = useState(
//     new Date().toISOString().split("T")[0]
//   )
//   const [outstanding, setOutstanding]         = useState<number>(0)
//   const [loading, setLoading]                 = useState(false)

//   /* ================= LOAD INVOICES ================= */
//   useEffect(() => {
//     loadInvoices()
//   }, [])

//   const loadInvoices = async () => {
//     try {
//       const res = await api.get("/purchase-invoice")
//       const data: PurchaseInvoice[] = res.data?.data || res.data || []
//       const unpaid = data.filter(
//         (inv) =>
//           inv.status === "UNPAID" ||
//           inv.status === "PARTIAL"
//       )
//       setInvoices(unpaid)
//       console.log("PURCHASE INVOICES =>", unpaid)
//       return unpaid  // return fresh list so submitPayment can pass it to onInvoiceChange
//     } catch (err) {
//       console.error("Failed to load purchase invoices", err)
//       return []
//     }
//   }

//   /* ================= INVOICE CHANGE ================= */
//   // accepts optional freshList so it can work with just-loaded data
//   // without waiting for setInvoices() state to flush
//   const onInvoiceChange = (id: string, freshList?: PurchaseInvoice[]) => {

//     setInvoiceId(id)

//     const list = freshList || invoices

//     const invoice = list.find(
//       inv => Number(inv.id) === Number(id)
//     )

//     console.log("SELECTED INVOICE =>", invoice)

//     if (!invoice) {
//       setSelectedInvoice(null)
//       setOutstanding(0)
//       setAmount("")
//       return
//     }

//     const paid = Number(invoice.paid_amount || 0)

//     const remaining = Number(
//         invoice.due_amount || 0
//       )

//     setSelectedInvoice(invoice)
//     setOutstanding(remaining)
//     setAmount(remaining.toFixed(2))
//   }

//   /* ================= DERIVED VALUES ================= */
//   const numericAmount  = Number(amount) || 0
//   const paidSoFar      = selectedInvoice ? Number(selectedInvoice.paid_amount || 0) : 0
//   const invoiceTotal   = selectedInvoice ? Number(selectedInvoice.final_amount) : 0
//   const afterPayment   = outstanding - numericAmount
//   const paymentPercent = invoiceTotal > 0
//     ? Math.min(
//         100,
//         Math.round(
//           ((paidSoFar + numericAmount) / invoiceTotal) * 100
//         )
//       )
//     : 0
//   const isOverpay = numericAmount > outstanding

//   /* ================= SUBMIT ================= */
//   const submitPayment = async () => {
//     if (!invoiceId || !amount || !method) {
//       alert("Please fill all required fields")
//       return
//     }
//     if (isOverpay) {
//       alert("Payment exceeds payable amount")
//       return
//     }
//     setLoading(true)
//     try {
//       await api.post("/vendor-payments/", {
//         vendor_id:           selectedInvoice?.vendor_id,
//         purchase_invoice_id: Number(invoiceId),
//         amount:              Number(numericAmount.toFixed(2)),
//         payment_method:      method,
//         reference_no:        reference,
//         remarks:             reason,
//         payment_date:        paymentDate,
//       })

//       alert("Vendor payment saved successfully")

//       // 1. reload fresh invoice list from backend
//       const freshList = await loadInvoices()

//       // 2. re-select same invoice using fresh data
//       //    → cards, progress bar, payable all update instantly
//       onInvoiceChange(invoiceId, freshList)

//       // 3. clear only payment entry fields, keep invoice selected
//       setMethod("")
//       setReference("")
//       setReason("")

//       // 4. if invoice is now fully paid it won't be in unpaid list
//       //    → navigate away automatically
//       const stillUnpaid = freshList.some(
//         inv => Number(inv.id) === Number(invoiceId)
//       )
//       if (!stillUnpaid) {
//         navigate("/purchase-invoices")
//       }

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
//             Vendor Payment
//           </h1>
//           <p className="text-gray-500 mt-1">
//             Record payment against a vendor purchase invoice
//           </p>
//         </div>
//         <button
//           onClick={() => navigate("/purchase-invoices")}
//           className="text-sm text-indigo-600 hover:text-indigo-800 font-medium border border-indigo-200 px-4 py-2 rounded-lg hover:bg-indigo-50 transition"
//         >
//           ← Back to Purchase Invoices
//         </button>
//       </div>

//       {/* ================================================= */}
//       {/* INVOICE SUMMARY CARD — shown after invoice selected */}
//       {/* ================================================= */}

//       {selectedInvoice && (
//         <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 space-y-3">

//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-xs text-indigo-400 uppercase font-semibold tracking-wide">
//                 Selected Purchase Invoice
//               </p>
//               <p className="text-lg font-bold text-indigo-800 mt-0.5">
//                 {selectedInvoice.invoice_no || `PI-${selectedInvoice.id}`} — {selectedInvoice.vendor_name}
//               </p>
//             </div>
//             <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
//               {selectedInvoice.status}
//             </span>
//           </div>

//           {/* INVOICE DETAILS ROW */}
//           <div className="bg-white border border-indigo-100 rounded-xl px-4 py-3 text-xs text-gray-600 flex flex-wrap gap-x-8 gap-y-1">
//             <span><b>Vendor:</b> {selectedInvoice.vendor_name}</span>
//             <span><b>Invoice No:</b> {selectedInvoice.invoice_no || `PI-${selectedInvoice.id}`}</span>
//             {selectedInvoice.invoice_date && (
//               <span><b>Invoice Date:</b> {selectedInvoice.invoice_date.slice(0, 10)}</span>
//             )}
//           </div>

//           {/* AMOUNT CARDS */}
//           <div className="grid grid-cols-3 gap-4">
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Invoice Total</p>
//               <p className="text-base font-bold text-gray-800">
//                 {formatMoney(invoiceTotal)}
//               </p>
//             </div>
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Paid So Far</p>
//               <p className="text-base font-bold text-green-600">
//                 {formatMoney(paidSoFar)}
//               </p>
//             </div>
//             <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
//               <p className="text-xs text-gray-400 mb-1">Payable</p>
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

//             {/* INVOICE SELECT */}
//             <Field label="Purchase Invoice *">
//               <select
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 value={invoiceId}
//                 onChange={(e) => onInvoiceChange(e.target.value)}
//               >
//                 <option value="">— Select Invoice —</option>
//                 {invoices.map(inv => {
//                   const paid      = Number(inv.paid_amount || 0)
//                   const remaining = Number(
//                     inv.due_amount || 0
//                   )
//                   return (
//                     <option key={inv.id} value={inv.id}>
//                       {inv.invoice_no || `PI-${inv.id}`} – {inv.vendor_name} ({formatMoney(remaining)} due)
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
//                   ⚠ Amount exceeds payable balance of {formatMoney(outstanding)}
//                 </p>
//               )}
//             </Field>

//             {/* BALANCE AFTER */}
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

//             {/* REMARKS */}
//             <Field label="Remarks">
//               <textarea
//                 className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 rows={3}
//                 placeholder="Optional remarks..."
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
//           onClick={() => navigate("/purchase-invoices")}
//           className="border px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
//         >
//           Cancel
//         </button>

//         <button
//           onClick={submitPayment}
//           disabled={loading || isOverpay || !invoiceId || !amount || !method}
//           className={`px-8 py-2.5 rounded-xl text-sm font-semibold text-white transition ${
//             loading || isOverpay || !invoiceId || !amount || !method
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
// FIX 2: Updated interface — invoice_no → invoice_number, balance_amount → due_amount
interface PurchaseInvoice {
  id: number
  vendor_id: number
  vendor_name: string
  invoice_number?: string   // FIX 2: was invoice_no
  invoice_date?: string
  final_amount: number
  paid_amount?: number
  due_amount?: number       // FIX 2: was balance_amount
  status: string
}

/* ================= PAGE ================= */
export default function VendorPaymentPage() {
  const navigate = useNavigate()

  const [invoices, setInvoices]               = useState<PurchaseInvoice[]>([])
  const [selectedInvoice, setSelectedInvoice] = useState<PurchaseInvoice | null>(null)
  const [invoiceId, setInvoiceId]             = useState("")
  const [amount, setAmount]                   = useState("")
  const [method, setMethod]                   = useState("")
  const [reference, setReference]             = useState("")
  const [reason, setReason]                   = useState("")
  const [paymentDate, setPaymentDate]         = useState(
    new Date().toISOString().split("T")[0]
  )
  const [outstanding, setOutstanding]         = useState<number>(0)
  const [loading, setLoading]                 = useState(false)

  /* ================= LOAD INVOICES ================= */
  useEffect(() => {
    loadInvoices()
  }, [])

  const loadInvoices = async () => {
    try {
      // FIX 1: switched from /purchase-invoice → /vendor-payments/pending-invoices
      const res = await api.get("/vendor-payments/pending-invoices")
      const data: PurchaseInvoice[] = res.data?.data || res.data || []
      // Backend already filters to UNPAID/PARTIAL and returns due_amount
      setInvoices(data)
      console.log("PENDING INVOICES =>", data)
      return data
    } catch (err) {
      console.error("Failed to load pending invoices", err)
      return []
    }
  }

  /* ================= INVOICE CHANGE ================= */
  const onInvoiceChange = (id: string, freshList?: PurchaseInvoice[]) => {
    setInvoiceId(id)

    const list = freshList || invoices

    const invoice = list.find(
      inv => Number(inv.id) === Number(id)
    )

    console.log("SELECTED INVOICE =>", invoice)

    if (!invoice) {
      setSelectedInvoice(null)
      setOutstanding(0)
      setAmount("")
      return
    }

    const remaining = Number(invoice.due_amount || 0)  // FIX 2: use due_amount

    setSelectedInvoice(invoice)
    setOutstanding(remaining)
    setAmount(remaining.toFixed(2))
  }

  /* ================= DERIVED VALUES ================= */
  const numericAmount  = Number(amount) || 0
  const paidSoFar      = selectedInvoice ? Number(selectedInvoice.paid_amount || 0) : 0
  const invoiceTotal   = selectedInvoice ? Number(selectedInvoice.final_amount) : 0
  const afterPayment   = outstanding - numericAmount
  const paymentPercent = invoiceTotal > 0
    ? Math.min(
        100,
        Math.round(
          ((paidSoFar + numericAmount) / invoiceTotal) * 100
        )
      )
    : 0
  const isOverpay = numericAmount > outstanding

  /* ================= SUBMIT ================= */
  const submitPayment = async () => {
    if (!invoiceId || !amount || !method) {
      alert("Please fill all required fields")
      return
    }
    if (isOverpay) {
      alert("Payment exceeds payable amount")
      return
    }
    setLoading(true)
    try {
      await api.post("/vendor-payments/", {
        vendor_id:           selectedInvoice?.vendor_id,
        purchase_invoice_id: Number(invoiceId),
        amount:              Number(numericAmount.toFixed(2)),
        payment_method:      method,
        reference_no:        reference,
        remarks:             reason,
        payment_date:        paymentDate,
      })

      alert("Vendor payment saved successfully")

      // 1. reload fresh invoice list from backend
      const freshList = await loadInvoices()

      // 2. re-select same invoice using fresh data
      onInvoiceChange(invoiceId, freshList)

      // 3. clear only payment entry fields, keep invoice selected
      setMethod("")
      setReference("")
      setReason("")

      // 4. if invoice is now fully paid it won't be in pending list → navigate away
      const stillUnpaid = freshList.some(
        inv => Number(inv.id) === Number(invoiceId)
      )
      if (!stillUnpaid) {
        navigate("/purchase-invoices")
      }

    } catch (err: any) {
      alert(err.response?.data?.detail || "Payment failed")
    } finally {
      setLoading(false)
    }
  }

  /* ================= UI ================= */
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-indigo-700">
            Vendor Payment
          </h1>
          <p className="text-gray-500 mt-1">
            Record payment against a vendor purchase invoice
          </p>
        </div>
        <button
          onClick={() => navigate("/purchase-invoices")}
          className="text-sm text-indigo-600 hover:text-indigo-800 font-medium border border-indigo-200 px-4 py-2 rounded-lg hover:bg-indigo-50 transition"
        >
          ← Back to Purchase Invoices
        </button>
      </div>

      {/* INVOICE SUMMARY CARD */}
      {selectedInvoice && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 space-y-3">

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-indigo-400 uppercase font-semibold tracking-wide">
                Selected Purchase Invoice
              </p>
              <p className="text-lg font-bold text-indigo-800 mt-0.5">
                {/* FIX 3: invoice_no → invoice_number */}
                {selectedInvoice.invoice_number || `PI-${selectedInvoice.id}`} — {selectedInvoice.vendor_name}
              </p>
            </div>
            <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
              {selectedInvoice.status}
            </span>
          </div>

          {/* INVOICE DETAILS ROW */}
          <div className="bg-white border border-indigo-100 rounded-xl px-4 py-3 text-xs text-gray-600 flex flex-wrap gap-x-8 gap-y-1">
            <span><b>Vendor:</b> {selectedInvoice.vendor_name}</span>
            {/* FIX 3: invoice_no → invoice_number */}
            <span><b>Invoice No:</b> {selectedInvoice.invoice_number || `PI-${selectedInvoice.id}`}</span>
            {selectedInvoice.invoice_date && (
              <span><b>Invoice Date:</b> {selectedInvoice.invoice_date.slice(0, 10)}</span>
            )}
          </div>

          {/* AMOUNT CARDS */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
              <p className="text-xs text-gray-400 mb-1">Invoice Total</p>
              <p className="text-base font-bold text-gray-800">
                {formatMoney(invoiceTotal)}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
              <p className="text-xs text-gray-400 mb-1">Paid So Far</p>
              <p className="text-base font-bold text-green-600">
                {formatMoney(paidSoFar)}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center border border-indigo-100">
              <p className="text-xs text-gray-400 mb-1">Payable</p>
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

      {/* FORM */}
      <div className="bg-white border rounded-2xl p-6 space-y-6">

        <h3 className="text-lg font-semibold text-gray-700 border-b pb-3">
          Payment Details
        </h3>

        <div className="grid md:grid-cols-2 gap-6">

          {/* LEFT COLUMN */}
          <div className="space-y-4">

            {/* INVOICE SELECT */}
            <Field label="Purchase Invoice *">
              <select
                className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                value={invoiceId}
                onChange={(e) => onInvoiceChange(e.target.value)}
              >
                <option value="">— Select Invoice —</option>
                {invoices.map(inv => {
                  const remaining = Number(inv.due_amount || 0)  // FIX 2: due_amount
                  return (
                    <option key={inv.id} value={inv.id}>
                      {/* FIX 3: invoice_no → invoice_number */}
                      {inv.invoice_number || `PI-${inv.id}`} – {inv.vendor_name} ({formatMoney(remaining)} due)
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
                  ⚠ Amount exceeds payable balance of {formatMoney(outstanding)}
                </p>
              )}
            </Field>

            {/* BALANCE AFTER */}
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

            {/* REMARKS */}
            <Field label="Remarks">
              <textarea
                className="w-full border p-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                rows={3}
                placeholder="Optional remarks..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </Field>

          </div>
        </div>

      </div>

      {/* ACTIONS */}
      <div className="flex justify-end gap-4">

        <button
          type="button"
          onClick={() => navigate("/purchase-invoices")}
          className="border px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
        >
          Cancel
        </button>

        <button
          onClick={submitPayment}
          disabled={loading || isOverpay || !invoiceId || !amount || !method}
          className={`px-8 py-2.5 rounded-xl text-sm font-semibold text-white transition ${
            loading || isOverpay || !invoiceId || !amount || !method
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