


// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import { Plus, Trash2, Info } from "lucide-react"

// /* ═══════════════════════ TYPES ═══════════════════════════ */

// interface Material {
//   id: number
//   product: string
//   hsn_sac?: string
//   hsn?: string
//   purchase_price: number
//   purchase_price_with_gst?: number
//   mrp?: number
//   gst: number
// }

// interface Vendor {
//   id: number
//   name: string
//   billing_name?: string
//   billing_address?: string
//   gst_no?: string
//   payment_term_id?: number
//   state?: string
// }

// interface PurchaseOrder {
//   id: number
//   order_date: string
//   vendor_id: number
//   status: string
// }

// interface Item {
//   material_id: number | ""
//   hsn_sac: string
//   purchase_price: number
//   purchase_price_wgst: number
//   mrp: number
//   qty: number
//   discount: number
//   gst_percent: number
//   amount: number
// }

// /* ═══════════════════════ PROPS ════════════════════════════ */

// interface PurchaseInvoiceFormProps {
//   mode: "create" | "edit"
//   invoiceId?: string
// }

// /* ═══════════════════════ COMPONENT ════════════════════════ */

// export default function PurchaseInvoiceForm({ mode, invoiceId }: PurchaseInvoiceFormProps) {
//   const navigate = useNavigate()
//   const isEdit   = mode === "edit"

//   /* ── Reference data ── */
//   const [materials, setMaterials]               = useState<Material[]>([])
//   const [vendors, setVendors]                   = useState<Vendor[]>([])
//   const [allOrders, setAllOrders]               = useState<PurchaseOrder[]>([])
//   const [purchaseOrders, setPurchaseOrders]     = useState<PurchaseOrder[]>([])
//   const [paymentTermsList, setPaymentTermsList] = useState<any[]>([])
//   const [grnList, setGrnList]                   = useState<any[]>([])

//   /* ── Invoice header fields ── */
//   const [vendorId, setVendorId]                       = useState<number | "">("")
//   const [selectedVendor, setSelectedVendor]           = useState<Vendor | null>(null)
//   const [invoiceDate, setInvoiceDate]                 = useState("")
//   const [dueDate, setDueDate]                         = useState("")
//   const [supplierInvoiceNo, setSupplierInvoiceNo]     = useState("")
//   const [supplierInvoiceDate, setSupplierInvoiceDate] = useState("")
//   const [purchaseOrderId, setPurchaseOrderId]         = useState<number | "">("")
//   const [purchaseOrderDate, setPurchaseOrderDate]     = useState("")
//   const [grnId, setGrnId]                             = useState<number | "">("")
//   const [roundoff, setRoundoff]                       = useState<number>(0)
//   const [paymentTerms, setPaymentTerms]               = useState<number | "">("")

//   /* ── Items ── */
//   const [items, setItems] = useState<Item[]>([])

//   /* ── UI state ── */
//   const [loading, setLoading]       = useState(isEdit)
//   const [submitting, setSubmitting] = useState(false)

//   /* ══════════════════════ STYLES ══════════════════════════ */
//   const inp    = "border border-gray-300 px-2 py-1.5 rounded w-full text-sm focus:outline-none focus:ring-1 focus:ring-indigo-400 bg-white"
//   const dis    = "border border-gray-200 px-2 py-1.5 rounded w-full text-sm bg-gray-100 text-gray-500 cursor-not-allowed opacity-90"
//   const lbl    = "text-xs text-gray-600 font-medium mb-0.5 block"
//   const reqLbl = "text-red-500 ml-0.5"

//   /* ══════════════════════ LOAD ══════════════════════════ */

//   useEffect(() => {
//     loadReferenceData()
//     if (!isEdit) {
//       const now = new Date()
//       setInvoiceDate(now.toISOString().slice(0, 16))
//       setDueDate(now.toISOString().slice(0, 10))
//       setSupplierInvoiceDate(now.toISOString().slice(0, 10))
//     }
//   }, [])

//   const loadReferenceData = async () => {
//     const [m, v, o, pt] = await Promise.all([
//       api.get("/materials/"),
//       api.get("/vendors/"),
//       api.get("/purchase-orders/"),
//       api.get("/payment-terms/"),
//     ])
//     const materialList = m.data || []
//     const vendorList: Vendor[] = v.data || []
//     console.log("VENDOR API RESPONSE", v.data)
//     console.log("VENDOR LIST", vendorList)

//     setMaterials(materialList)
//     setVendors(vendorList)
//     setPaymentTermsList(pt.data || [])
//     setAllOrders(o.data || [])
//     console.log("PURCHASE ORDERS", o.data)
//     setPurchaseOrders(o.data || [])

//     if (isEdit && invoiceId) {
//       await fetchInvoice(materialList, vendorList)
//     } else {
//       setLoading(false)
//     }
//   }

//   /* ══════════════════════ FETCH INVOICE (EDIT) ═══════════ */

//   const fetchInvoice = async (materialList: Material[], vendorList: Vendor[]) => {
//     try {
//       const res = await api.get(`/purchase-invoice/${invoiceId}`)
//       const inv = res.data

//       setVendorId(Number(inv.vendor_id))
//       setInvoiceDate(inv.invoice_date?.slice(0, 16) || "")
//       setDueDate(inv.due_date?.slice(0, 10) || "")
//       setSupplierInvoiceNo(inv.supplier_invoice_no || "")
//       setSupplierInvoiceDate(inv.supplier_invoice_date?.slice(0, 10) || "")
//       setPurchaseOrderDate(inv.purchase_order_date?.slice(0, 10) || "")
//       if (inv.purchase_order_id) setPurchaseOrderId(inv.purchase_order_id)
//       if (inv.grn_id) setGrnId(inv.grn_id)
//       if (inv.payment_term_id) setPaymentTerms(inv.payment_term_id)
//       if (inv.roundoff) setRoundoff(inv.roundoff)

//       const vend = vendorList.find(v => v.id === inv.vendor_id) || null
//       setSelectedVendor(vend)

//       if (!vend && inv.vendor_name) {
//         setSelectedVendor({
//           id:              inv.vendor_id,
//           name:            inv.vendor_name,
//           billing_name:    inv.vendor_name,
//           billing_address: inv.vendor_address || "",
//           gst_no:          inv.vendor_gst || "",
//         } as Vendor)
//       }

//       const mappedItems: Item[] = (inv.items || []).map((i: any) => {
//         const mat        = materialList.find(m => m.id === i.material_id)
//         const gstPct     = i.gst_percent ?? ((i.cgst_percent ?? 0) + (i.sgst_percent ?? 0))
//         const priceWogst = i.purchase_price ?? i.price ?? 0

//         return {
//           material_id:          i.material_id,
//           hsn_sac:              i.hsn_code || mat?.hsn_sac || mat?.hsn || "",
//           purchase_price:       priceWogst,
//           purchase_price_wgst:  mat?.purchase_price_with_gst || priceWogst * (1 + gstPct / 100),
//           mrp:                  i.mrp || mat?.mrp || 0,
//           qty:                  i.qty_pcs ?? i.qty ?? 0,
//           discount:             i.discount_percent ?? i.discount ?? 0,
//           gst_percent:          gstPct,
//           amount:               i.amount ?? 0,
//         }
//       })

//       setItems(mappedItems)

//     } catch (err) {
//       console.error("fetchInvoice error:", err)
//       alert("Failed to load purchase invoice")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ══════════════════════ VENDOR CHANGE ══════════════════ */

//   const handleVendorChange = (id: number | "") => {
//     setVendorId(id)

//     if (!id) {
//       setSelectedVendor(null)
//       return
//     }

//     const found = vendors.find(v => v.id === Number(id)) || null
//     setSelectedVendor(found)

//     if (found?.payment_term_id) {
//       const exists = paymentTermsList.find(pt => pt.id === found.payment_term_id)
//       setPaymentTerms(exists ? found.payment_term_id : "")
//     } else {
//       setPaymentTerms("")
//     }

//     setPurchaseOrders(allOrders.filter(
//       (o: any) => o.vendor_id === Number(id) && o.status !== "CLOSED"
//     ))
//   }

//   /* ══════════════════════ CALC ════════════════════════════ */

//   const calcAmount = (item: Item) => {
//     const price   = Number(item.purchase_price) || 0
//     const qty     = Number(item.qty) || 0
//     const discP   = Number(item.discount) || 0
//     const gstP    = Number(item.gst_percent) || 0
//     const base    = price * qty
//     const disc    = (base * discP) / 100
//     const taxable = base - disc
//     return taxable + (taxable * gstP) / 100
//   }

//   /* ══════════════════════ PURCHASE ORDER FILL ═══════════ */

//   const handlePurchaseOrderChange = async (id: number | "") => {
//     setPurchaseOrderId(id)
//     if (!id) {
//       setPurchaseOrderDate("")
//       setItems([])
//       return
//     }

//     try {
//       const res   = await api.get(`/purchase-orders/${id}`)
//       const order = res.data

//       console.log("PO DETAILS", order)

//       // ✅ FIXED: check both field names for order date
//       setPurchaseOrderDate(
//         order.purchase_order_date?.slice(0, 10) ||
//         order.order_date?.slice(0, 10) ||
//         ""
//       )

//       if (order.items?.length > 0) {
//         // ✅ FIXED: robust field mapping across all possible PO item shapes
//         const mappedItems = order.items.map((i: any) => {
//           console.log("PO ITEM", i)

//           return {
//             material_id: i.material_id || i.product_id || "",

//             hsn_sac: i.hsn_sac || i.hsn || "",

//             purchase_price: i.purchase_price || i.unit_price || 0,

//             purchase_price_wgst:
//               i.purchase_price_with_gst ||
//               i.unit_price_with_gst ||
//               i.purchase_price ||
//               0,

//             mrp: i.mrp || 0,

//             qty: i.quantity || i.qty || i.qty_pcs || 0,

//             discount: i.discount_percent || i.discount || 0,

//             gst_percent: i.gst_percent || i.gst || 0,

//             amount: i.amount || 0,
//           }
//         })

//         // ✅ FIXED: recalculate amounts after mapping
//         const recalculated = mappedItems.map((item: Item) => ({
//           ...item,
//           purchase_price_wgst:
//             Number(item.purchase_price) * (1 + Number(item.gst_percent) / 100),
//           amount: calcAmount(item),
//         }))

//         setItems(recalculated)
//       } else {
//         setItems([])
//       }
//     } catch (err) {
//       console.error("Error loading purchase order", err)
//       setItems([])
//     }
//   }

//   /* ══════════════════════ ITEMS CRUD ═════════════════════ */

//   const updateItem = (idx: number, field: keyof Item, value: number | string) => {
//     setItems(prev => prev.map((item, i) => {
//       if (i !== idx) return item
//       const updated = { ...item, [field]: value }

//       if (field === "material_id") {
//         const m = materials.find(x => x.id === Number(value))
//         if (m) {
//           updated.hsn_sac             = m.hsn_sac || m.hsn || ""
//           updated.purchase_price      = m.purchase_price
//           updated.purchase_price_wgst = m.purchase_price_with_gst || m.purchase_price * (1 + m.gst / 100)
//           updated.mrp                 = m.mrp || 0
//           updated.gst_percent         = m.gst
//         }
//       }

//       updated.purchase_price_wgst =
//         Number(updated.purchase_price) * (1 + Number(updated.gst_percent) / 100)

//       updated.amount = calcAmount(updated)
//       return updated
//     }))
//   }

//   const addItem = () => setItems(prev => [...prev, {
//     material_id: "", hsn_sac: "",
//     purchase_price: 0, purchase_price_wgst: 0,
//     mrp: 0, qty: 0, discount: 0, gst_percent: 0, amount: 0,
//   }])

//   const removeItem = (idx: number) => setItems(prev => prev.filter((_, i) => i !== idx))
//   const clearAll   = () => setItems([])

//   /* ══════════════════════ TOTALS ═════════════════════════ */

//   const totals = () => {
//     let totalAmount = 0, totalDiscount = 0, cgst = 0, sgst = 0

//     for (const i of items) {
//       if (!i.material_id) continue
//       const base    = i.purchase_price * i.qty
//       const disc    = (base * i.discount) / 100
//       const taxable = base - disc
//       totalAmount   += base
//       totalDiscount += disc
//       cgst += (taxable * i.gst_percent) / 200
//       sgst += (taxable * i.gst_percent) / 200
//     }

//     const totalTaxable  = totalAmount - totalDiscount
//     const amountInclTax = totalTaxable + cgst + sgst
//     const finalTotal    = amountInclTax + roundoff

//     return { totalAmount, totalDiscount, totalTaxable, cgst, sgst, amountInclTax, roundoff, finalTotal }
//   }

//   const t = totals()

//   /* ══════════════════════ SUBMIT ═════════════════════════ */

//   const handleSubmit = async () => {
//     const validItems = items.filter(i => i.material_id && i.qty > 0)
//     const finalVendorId =
//       vendorId !== "" && vendorId !== null
//         ? Number(vendorId)
//         : selectedVendor?.id

//     if (finalVendorId === undefined || finalVendorId === null) {
//       return alert("Select vendor")
//     }
//     if (!validItems.length) return alert("Add at least one item")

//     for (const item of validItems) {
//       if (Number(item.purchase_price) <= 0) return alert("Purchase price must be greater than 0")
//       if (Number(item.qty) <= 0) return alert("Qty must be greater than 0")
//     }

//     const payload = {
//       vendor_id:             finalVendorId,
//       invoice_date:          invoiceDate,
//       due_date:              dueDate || null,
//       payment_terms:         paymentTerms || null,
//       supplier_invoice_no:   supplierInvoiceNo || null,
//       supplier_invoice_date: supplierInvoiceDate || null,
//       purchase_order_id:     purchaseOrderId || null,
//       grn_id:                grnId || null,
//       status:                "CREATED",
//       roundoff,
//       items: validItems.map(i => ({
//         material_id:    i.material_id,
//         hsn_sac:        i.hsn_sac,
//         qty:            i.qty,
//         purchase_price: i.purchase_price,
//         mrp:            i.mrp,
//         discount:       i.discount,
//         cgst_percent:   i.gst_percent / 2,
//         sgst_percent:   i.gst_percent / 2,
//       })),
//     }

//     setSubmitting(true)
//     try {
//       if (isEdit) {
//         await api.put(`/purchase-invoice/${invoiceId}`, payload)
//         alert("✅ Purchase invoice updated successfully")
//         navigate(`/purchase-invoices/${invoiceId}`)
//       } else {
//         const res = await api.post("/purchase-invoice/", payload)
//         alert("✅ Purchase invoice created successfully")
//         navigate(`/purchase-invoices/${res.data.invoice_id}`)
//       }
//     } catch (err: any) {
//       const msg = err?.response?.data?.detail || `Failed to ${isEdit ? "update" : "create"} purchase invoice`
//       alert(`❌ ${msg}`)
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   /* ══════════════════════ LOADING ════════════════════════ */

//   if (loading) {
//     return (
//       <div className="bg-gray-50 min-h-screen flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500 font-medium">Loading purchase invoice…</p>
//         </div>
//       </div>
//     )
//   }

//   /* ══════════════════════ UI ══════════════════════════════ */

//   return (
//     <div className="bg-gray-50 min-h-screen">

//       {/* ── TOP BAR ── */}
//       <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           {isEdit && (
//             <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-gray-600 text-sm">
//               ← Back
//             </button>
//           )}
//           <h1 className="text-base font-bold text-gray-800">
//             {isEdit ? `Purchase Invoice Update (PI-${invoiceId})` : "Purchase Invoice Add"}
//           </h1>
//           {isEdit && (
//             <span className="text-xs bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded font-medium">
//               Edit Mode
//             </span>
//           )}
//         </div>
//       </div>

//       <div className="p-4">

//         {/* ══════ TOP SECTION ══════ */}
//         <div className="bg-white border border-gray-200 rounded-lg mb-3">
//           <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">

//             {/* ── COL 1 ── */}
//             <div className="p-4 space-y-3">

//               <div className="flex items-end gap-2">
//                 <div className="flex-1">
//                   <label className={lbl}>Vendor <span className={reqLbl}>*</span></label>
//                   {isEdit ? (
//                     <input
//                       readOnly
//                       className={dis}
//                       value={selectedVendor?.name || selectedVendor?.billing_name || ""}
//                     />
//                   ) : (
//                     <select
//                       className={inp}
//                       value={vendorId}
//                       onChange={e => handleVendorChange(e.target.value ? Number(e.target.value) : "")}
//                     >
//                       <option value="">Select vendor</option>
//                       {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
//                     </select>
//                   )}
//                 </div>
//                 {!isEdit && (
//                   <button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full w-7 h-7 flex items-center justify-center flex-shrink-0 mb-0.5">
//                     <Plus size={14} />
//                   </button>
//                 )}
//               </div>

//               <div>
//                 <label className={lbl}>Invoice Date <span className={reqLbl}>*</span></label>
//                 <input
//                   type="datetime-local"
//                   className={isEdit ? dis : inp}
//                   value={invoiceDate}
//                   disabled={isEdit}
//                   onChange={e => setInvoiceDate(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label className={lbl}>Payment Terms</label>
//                 <select className={inp} value={paymentTerms}
//                   onChange={e => setPaymentTerms(e.target.value ? Number(e.target.value) : "")}>
//                   <option value="">Select Payment Term</option>
//                   {paymentTermsList.map(pt => (
//                     <option key={pt.id} value={pt.id}>{pt.term_name}</option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className={lbl}>Purchase Order No</label>
//                 <select
//                   className={isEdit ? dis : inp}
//                   value={purchaseOrderId}
//                   disabled={isEdit}
//                   onChange={e => handlePurchaseOrderChange(e.target.value ? Number(e.target.value) : "")}
//                 >
//                   <option value="">N/A</option>
//                   {purchaseOrders.map(o => <option key={o.id} value={o.id}>PO-{o.id}</option>)}
//                 </select>
//               </div>

//               <div>
//                 <label className={lbl}>Purchase Order Date</label>
//                 <input type="date" className={dis} value={purchaseOrderDate} disabled />
//               </div>

//             </div>

//             {/* ── COL 2 ── */}
//             <div className="p-4 space-y-3">

//               <div>
//                 <label className={lbl}>Supplier Invoice No</label>
//                 <input
//                   className={inp}
//                   value={supplierInvoiceNo}
//                   onChange={e => setSupplierInvoiceNo(e.target.value)}
//                   placeholder="e.g. INV-2024-001"
//                 />
//               </div>

//               <div>
//                 <label className={lbl}>Due Date</label>
//                 <input
//                   type="date"
//                   className={isEdit ? dis : inp}
//                   value={dueDate}
//                   disabled={isEdit}
//                   onChange={e => setDueDate(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label className={lbl}>Supplier Invoice Date</label>
//                 <input
//                   type="date"
//                   className={inp}
//                   value={supplierInvoiceDate}
//                   onChange={e => setSupplierInvoiceDate(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label className={lbl}>GRN Reference</label>
//                 <select className={dis} value="" disabled>
//                   <option value="">GRN Module Not Available</option>
//                 </select>
//               </div>

//             </div>

//             {/* ── COL 3: Vendor Info ── */}
//             <div className="p-4">
//               {selectedVendor ? (
//                 <div className="space-y-1.5 text-sm">
//                   <InfoRow label="Vendor Name"     value={selectedVendor.name} bold />
//                   <InfoRow label="Billing Name"    value={selectedVendor.billing_name || selectedVendor.name} />
//                   <InfoRow label="Billing Address" value={selectedVendor.billing_address || "—"} />
//                   <InfoRow label="GST"             value={selectedVendor.gst_no || "—"} bold />
//                 </div>
//               ) : (
//                 <div className="h-full flex items-center justify-center">
//                   <p className="text-sm text-gray-400 text-center">
//                     Select a vendor to view<br />vendor details
//                   </p>
//                 </div>
//               )}
//             </div>

//           </div>
//         </div>

//         {/* ══════ LINE ITEMS ══════ */}
//         <div className="bg-white border border-gray-200 rounded-lg mb-3">

//           <div className="flex justify-between items-center px-4 py-2 border-b border-gray-100">
//             <span className="text-xs font-semibold text-gray-600">
//               {isEdit ? "Edit line items — material, qty and discount are editable" : "Add items"}
//             </span>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full text-xs">
//               <thead>
//                 <tr className="bg-gray-100 border-b border-gray-200">
//                   <th className="text-left px-3 py-2 font-semibold text-gray-700 w-48">MATERIAL NAME</th>
//                   <th className="text-left px-3 py-2 font-semibold text-gray-700">HSN/SAC</th>
//                   <th className="text-right px-3 py-2 font-semibold text-gray-700">PURCHASE PRICE<br />W/O GST</th>
//                   <th className="text-right px-3 py-2 font-semibold text-gray-700">PURCHASE PRICE<br />WITH GST</th>
//                   <th className="text-right px-3 py-2 font-semibold text-gray-700">MRP</th>
//                   <th className="text-right px-3 py-2 font-semibold text-gray-700">QTY</th>
//                   <th className="text-right px-3 py-2 font-semibold text-gray-700">
//                     Disc<br />
//                     <span className="flex items-center justify-end gap-1">
//                       (%)
//                       <span className="inline-flex items-center justify-center w-4 h-4 bg-blue-500 text-white rounded-sm text-[10px]">▼</span>
//                     </span>
//                   </th>
//                   <th className="text-right px-3 py-2 font-semibold text-gray-700">GST (%)</th>
//                   <th className="text-right px-3 py-2 font-semibold text-gray-700">AMOUNT</th>
//                   <th className="text-center px-3 py-2 font-semibold text-gray-700">ACTION</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-100">
//                 {items.length === 0 && (
//                   <tr>
//                     <td colSpan={10} className="text-center py-8 text-gray-400 text-sm">
//                       No items added yet. Click <strong>Add</strong> below to start.
//                     </td>
//                   </tr>
//                 )}
//                 {items.map((item, idx) => (
//                   <tr key={idx} className="hover:bg-indigo-50 transition-colors">

//                     <td className="px-2 py-1.5">
//                       <select
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-full focus:outline-none focus:ring-1 focus:ring-indigo-400 bg-white"
//                         value={item.material_id}
//                         onChange={e => updateItem(idx, "material_id", Number(e.target.value))}
//                       >
//                         <option value="">Select material</option>
//                         {materials.map(m => <option key={m.id} value={m.id}>{m.product}</option>)}
//                       </select>
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input
//                         value={item.hsn_sac} readOnly
//                         className="border border-gray-200 rounded px-1.5 py-1 text-xs w-20 bg-gray-50 cursor-not-allowed"
//                       />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0} step={0.01}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-20 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.purchase_price}
//                         onChange={e => updateItem(idx, "purchase_price", Number(e.target.value))}
//                       />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" readOnly
//                         className="border border-gray-200 rounded px-1.5 py-1 text-xs w-20 text-right bg-gray-50"
//                         value={item.purchase_price_wgst.toFixed(2)}
//                       />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0} step={0.01}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-20 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.mrp}
//                         onChange={e => updateItem(idx, "mrp", Number(e.target.value))}
//                       />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-16 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.qty}
//                         onChange={e => updateItem(idx, "qty", Number(e.target.value))}
//                       />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0} max={100} step={0.01}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-16 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.discount}
//                         onChange={e => updateItem(idx, "discount", Number(e.target.value))}
//                       />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" readOnly
//                         className="border border-gray-200 rounded px-1.5 py-1 text-xs w-14 text-right bg-gray-50"
//                         value={item.gst_percent}
//                       />
//                     </td>

//                     <td className="px-2 py-1.5 text-right text-xs font-medium text-gray-800">
//                       {item.amount.toFixed(2)}
//                     </td>

//                     <td className="px-2 py-1.5 text-center">
//                       <button onClick={() => removeItem(idx)}
//                         className="text-red-400 hover:text-red-600 transition-colors">
//                         <Trash2 size={14} />
//                       </button>
//                     </td>

//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           <div className="flex items-center gap-2 px-4 py-3 border-t border-gray-100">
//             <button onClick={clearAll}
//               className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors">
//               <span>Clear All</span>
//               <span className="bg-red-700 rounded-full w-4 h-4 flex items-center justify-center">
//                 <Info size={10} />
//               </span>
//             </button>
//             <button onClick={addItem}
//               className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors">
//               <span>Add</span>
//               <span className="bg-green-700 rounded-full w-4 h-4 flex items-center justify-center">
//                 <Plus size={10} />
//               </span>
//             </button>
//           </div>

//         </div>

//         {/* ══════ TOTALS ══════ */}
//         <div className="flex justify-end">
//           <div className="bg-white border border-gray-200 rounded-lg w-full max-w-lg">

//             <div className="p-4 border-b border-gray-100">
//               <div>
//                 <label className={lbl}>Round-off (₹)</label>
//                 <input type="number" step={0.01} className={inp}
//                   value={roundoff} onChange={e => setRoundoff(Number(e.target.value))} />
//               </div>
//             </div>

//             <div className="divide-y divide-gray-100 text-sm">
//               <TotalRow label="Total Amount"             value={t.totalAmount} />
//               <TotalRow label="Total Discount"           value={t.totalDiscount} minus />
//               <TotalRow label="Total Taxable"            value={t.totalTaxable} />
//               <TotalRow label="Total SGST"               value={t.sgst} />
//               <TotalRow label="Total CGST"               value={t.cgst} />
//               <TotalRow label="Total Amount (Incl. Tax)" value={t.amountInclTax} bold />
//               <TotalRow label="Roundoff Adjustment"
//                 value={t.roundoff}
//                 color={t.roundoff < 0 ? "text-red-500" : t.roundoff > 0 ? "text-green-600" : "text-gray-700"}
//               />
//               <TotalRow label="Final Amount" value={t.finalTotal} bold />
//             </div>

//             <div className="px-5 py-3.5 bg-gray-800 rounded-b-lg flex justify-between items-center">
//               <span className="text-sm font-bold text-white">Final Total Amount (Incl. Tax)</span>
//               <span className="text-base font-bold text-white">₹{t.finalTotal.toFixed(2)}</span>
//             </div>

//           </div>
//         </div>

//         {/* ── Submit row ── */}
//         <div className="flex justify-end gap-3 mt-4">
//           <button
//             onClick={() => navigate(-1)}
//             className="px-5 py-2 border border-gray-300 rounded text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors bg-white"
//           >
//             Cancel
//           </button>

//           <button
//             onClick={handleSubmit}
//             disabled={submitting}
//             className={`px-6 py-2 rounded text-sm font-semibold transition-colors shadow-sm ${
//               submitting
//                 ? "bg-gray-400 cursor-not-allowed text-white"
//                 : "bg-indigo-600 hover:bg-indigo-700 text-white"
//             }`}
//           >
//             {submitting
//               ? (isEdit ? "Updating..." : "Creating...")
//               : (isEdit ? "Update Purchase Invoice" : "Create Purchase Invoice")}
//           </button>
//         </div>

//       </div>
//     </div>
//   )
// }

// /* ══════════════════════ HELPERS ═════════════════════════ */

// function InfoRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
//   return (
//     <div className="flex gap-2 text-xs leading-relaxed">
//       <span className="text-gray-500 w-28 flex-shrink-0">{label}</span>
//       <span className="text-gray-400 flex-shrink-0">:</span>
//       <span className={bold ? "font-bold text-gray-800" : "text-gray-700"}>{value}</span>
//     </div>
//   )
// }

// function TotalRow({
//   label, value, bold, minus, muted, color,
// }: {
//   label: string; value: number
//   bold?: boolean; minus?: boolean; muted?: boolean; color?: string
// }) {
//   const valColor = color
//     ?? (muted ? "text-gray-300" : minus ? "text-red-500" : bold ? "text-gray-900" : "text-gray-700")
//   const lblColor = muted ? "text-gray-300" : bold ? "text-gray-800" : "text-gray-600"

//   return (
//     <div className={`px-5 py-2.5 flex justify-between ${bold ? "bg-gray-50 font-semibold" : ""}`}>
//       <span className={lblColor}>{label}</span>
//       <span className={valColor}>{minus ? "(-) " : ""}₹{value.toFixed(2)}</span>
//     </div>
//   )
// }






// v2


"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"
import { Plus, Trash2, Info } from "lucide-react"

/* ═══════════════════════ TYPES ═══════════════════════════ */

interface Product {
  id: number
  product: string
  hsn_sac?: string
  hsn?: string
  purchase_price: number
  purchase_price_with_gst?: number
  mrp?: number
  gst: number
}

interface Vendor {
  id: number
  name: string
  billing_name?: string
  billing_address?: string
  gst_no?: string
  payment_term_id?: number
  state?: string
}

interface PurchaseOrder {
  id: number
  order_date: string
  vendor_id: number
  status: string
}

interface Item {
  product_id: number | ""
  product_name: string
  hsn_sac: string
  purchase_price: number
  purchase_price_wgst: number
  mrp: number
  qty: number
  discount: number
  gst_percent: number
  amount: number
}

/* ═══════════════════════ PROPS ════════════════════════════ */

interface PurchaseInvoiceFormProps {
  mode: "create" | "edit"
  invoiceId?: string
}

/* ═══════════════════════ COMPONENT ════════════════════════ */

export default function PurchaseInvoiceForm({ mode, invoiceId }: PurchaseInvoiceFormProps) {
  const navigate = useNavigate()
  const isEdit   = mode === "edit"

  /* ── Reference data ── */
  const [products, setProducts]               = useState<Product[]>([])
  const [vendors, setVendors]                 = useState<Vendor[]>([])
  const [allOrders, setAllOrders]             = useState<PurchaseOrder[]>([])
  const [purchaseOrders, setPurchaseOrders]   = useState<PurchaseOrder[]>([])
  const [paymentTermsList, setPaymentTermsList] = useState<any[]>([])

  /* ── Invoice header fields ── */
  const [vendorId, setVendorId]                       = useState<number | "">("")
  const [selectedVendor, setSelectedVendor]           = useState<Vendor | null>(null)
  const [invoiceDate, setInvoiceDate]                 = useState("")
  const [dueDate, setDueDate]                         = useState("")
  const [supplierInvoiceNo, setSupplierInvoiceNo]     = useState("")
  const [supplierInvoiceDate, setSupplierInvoiceDate] = useState("")
  const [purchaseOrderId, setPurchaseOrderId]         = useState<number | "">("")
  const [purchaseOrderDate, setPurchaseOrderDate]     = useState("")
  const [grnId, setGrnId]                             = useState<number | "">("")
  const [roundoff, setRoundoff]                       = useState<number>(0)
  const [paymentTerms, setPaymentTerms]               = useState<number | "">("")

  /* ── Items ── */
  const [items, setItems] = useState<Item[]>([])

  /* ── UI state ── */
  const [loading, setLoading]       = useState(isEdit)
  const [submitting, setSubmitting] = useState(false)

  /* ══════════════════════ STYLES ══════════════════════════ */
  const inp    = "border border-gray-300 px-2 py-1.5 rounded w-full text-sm focus:outline-none focus:ring-1 focus:ring-indigo-400 bg-white"
  const dis    = "border border-gray-200 px-2 py-1.5 rounded w-full text-sm bg-gray-100 text-gray-500 cursor-not-allowed opacity-90"
  const lbl    = "text-xs text-gray-600 font-medium mb-0.5 block"
  const reqLbl = "text-red-500 ml-0.5"

  /* ══════════════════════ LOAD ══════════════════════════ */

  useEffect(() => {
    loadReferenceData()
    if (!isEdit) {
      const now = new Date()
      setInvoiceDate(now.toISOString().slice(0, 16))
      setDueDate(now.toISOString().slice(0, 10))
      setSupplierInvoiceDate(now.toISOString().slice(0, 10))
    }
  }, [])

  const loadReferenceData = async () => {
    const [p, v, o, pt] = await Promise.all([
      api.get("/products/"),
      api.get("/vendors/"),
      api.get("/purchase-orders/"),
      api.get("/payment-terms/"),
    ])
    const productList  = p.data || []
    const vendorList: Vendor[] = v.data || []

    console.log("PRODUCTS", productList)
    console.log("VENDORS", vendorList)
    console.log("PURCHASE ORDERS", o.data)

    setProducts(productList)
    setVendors(vendorList)
    setPaymentTermsList(pt.data || [])
    setAllOrders(o.data || [])
    setPurchaseOrders(o.data || [])

    if (isEdit && invoiceId) {
      await fetchInvoice(productList, vendorList)
    } else {
      setLoading(false)
    }
  }

  /* ══════════════════════ FETCH INVOICE (EDIT) ═══════════ */

  const fetchInvoice = async (productList: Product[], vendorList: Vendor[]) => {
    try {
      const res = await api.get(`/purchase-invoice/${invoiceId}`)
      const inv = res.data

      setVendorId(Number(inv.vendor_id))
      setInvoiceDate(inv.invoice_date?.slice(0, 16) || "")
      setDueDate(inv.due_date?.slice(0, 10) || "")
      setSupplierInvoiceNo(inv.supplier_invoice_no || "")
      setSupplierInvoiceDate(inv.supplier_invoice_date?.slice(0, 10) || "")
      setPurchaseOrderDate(inv.purchase_order_date?.slice(0, 10) || "")
      if (inv.purchase_order_id) setPurchaseOrderId(inv.purchase_order_id)
      if (inv.grn_id) setGrnId(inv.grn_id)
      if (inv.payment_term_id) setPaymentTerms(inv.payment_term_id)
      if (inv.roundoff) setRoundoff(inv.roundoff)

      const vend = vendorList.find(v => v.id === inv.vendor_id) || null
      setSelectedVendor(vend)

      if (!vend && inv.vendor_name) {
        setSelectedVendor({
          id:              inv.vendor_id,
          name:            inv.vendor_name,
          billing_name:    inv.vendor_name,
          billing_address: inv.vendor_address || "",
          gst_no:          inv.vendor_gst || "",
        } as Vendor)
      }

      // ══════════════════════════════════════════════════
      // FIXED: item mapping uses product_id, purchase_price,
      // unit_price fallback, qty fallbacks, all fields safe
      // ══════════════════════════════════════════════════
      const mappedItems: Item[] = (inv.items || []).map((item: any) => {
        const prod = productList.find(p => p.id === (item.product_id ?? item.material_id))

        const gstPct = item.gst_percent
          ?? ((item.cgst_percent ?? 0) + (item.sgst_percent ?? 0))

        const purchasePrice =
          item.purchase_price ??
          item.unit_price ??
          0

        const purchasePriceWgst =
          item.purchase_price_with_gst ??
          prod?.purchase_price_with_gst ??
          purchasePrice * (1 + gstPct / 100)

        const qty =
          item.qty_pcs ??
          item.qty ??
          item.quantity ??
          1

        const base: Item = {
          product_id:          item.product_id ?? item.material_id ?? "",
          product_name:        item.product_name ?? prod?.product ?? "",
          hsn_sac:             item.hsn_sac ?? item.hsn_code ?? prod?.hsn_sac ?? prod?.hsn ?? "",
          purchase_price:      purchasePrice,
          purchase_price_wgst: purchasePriceWgst,
          mrp:                 item.mrp ?? prod?.mrp ?? 0,
          qty,
          discount:            item.discount_percent ?? item.discount ?? 0,
          gst_percent:         gstPct,
          amount:              item.amount ?? 0,
        }

        return base
      })

      setItems(mappedItems)

    } catch (err) {
      console.error("fetchInvoice error:", err)
      alert("Failed to load purchase invoice")
    } finally {
      setLoading(false)
    }
  }

  /* ══════════════════════ VENDOR CHANGE ══════════════════ */

  const handleVendorChange = (id: number | "") => {
    setVendorId(id)

    if (!id) {
      setSelectedVendor(null)
      return
    }

    const found = vendors.find(v => v.id === Number(id)) || null
    setSelectedVendor(found)

    if (found?.payment_term_id) {
      const exists = paymentTermsList.find(pt => pt.id === found.payment_term_id)
      setPaymentTerms(exists ? found.payment_term_id : "")
    } else {
      setPaymentTerms("")
    }

    setPurchaseOrders(allOrders.filter(
      (o: any) => o.vendor_id === Number(id) && o.status !== "CLOSED"
    ))
  }

  /* ══════════════════════ CALC ════════════════════════════ */

  const calcAmount = (item: Item) => {
    const price   = Number(item.purchase_price) || 0
    const qty     = Number(item.qty) || 0
    const discP   = Number(item.discount) || 0
    const gstP    = Number(item.gst_percent) || 0
    const base    = price * qty
    const disc    = (base * discP) / 100
    const taxable = base - disc
    return taxable + (taxable * gstP) / 100
  }

  /* ══════════════════════ PURCHASE ORDER FILL ═══════════ */

  const handlePurchaseOrderChange = async (id: number | "") => {
    setPurchaseOrderId(id)
    if (!id) {
      setPurchaseOrderDate("")
      setItems([])
      return
    }

    try {
      const res = await api.get(`/purchase-orders/${id}`)

      console.log("RAW API RESPONSE", res.data)

      const order = res.data?.data ?? res.data

      console.log("PO DETAILS", order)

      setPurchaseOrderDate(
        order.po_date?.slice(0, 10) ||
        order.purchase_order_date?.slice(0, 10) ||
        order.order_date?.slice(0, 10) ||
        ""
      )

      const rawItems: any[] = order.items ?? order.order_items ?? []

      if (rawItems.length === 0) {
        console.warn("PO has no items — check backend response")
        setItems([])
        return
      }

      const mappedItems: Item[] = rawItems.map((i: any) => {
        console.log("PO ITEM RAW", i)

        const purchasePrice =
          i.pcs_price ??
          i.purchase_price ??
          i.unit_price ??
          i.price ??
          0

        const gstPercent =
          i.gst_percent ??
          i.gst ??
          i.tax_percent ??
          0

        const qty =
          i.qty ??
          i.quantity ??
          i.qty_pcs ??
          0

        const discount =
          i.discount_percent ??
          i.discount ??
          0

        const purchasePriceWgst =
          purchasePrice + (purchasePrice * gstPercent) / 100

        const base: Item = {
          product_id:          i.product_id ?? i.material_id ?? "",
          product_name:        i.product_name ?? i.material_name ?? "",
          hsn_sac:             i.hsn_sac ?? i.hsn ?? i.hsn_code ?? "",
          purchase_price:      purchasePrice,
          purchase_price_wgst: purchasePriceWgst,
          mrp:                 i.mrp ?? 0,
          qty,
          discount,
          gst_percent:         gstPercent,
          amount:              0,
        }

        return { ...base, amount: calcAmount(base) }
      })

      console.log("MAPPED ITEMS", mappedItems)

      setItems(mappedItems)

    } catch (err) {
      console.error("Error loading purchase order", err)
      setItems([])
    }
  }

  /* ══════════════════════ ITEMS CRUD ═════════════════════ */

  const updateItem = (idx: number, field: keyof Item, value: number | string) => {
    setItems(prev => prev.map((item, i) => {
      if (i !== idx) return item
      const updated = { ...item, [field]: value }

      if (field === "product_id") {
        const p = products.find(x => x.id === Number(value))
        if (p) {
          updated.product_name        = p.product
          updated.hsn_sac             = p.hsn_sac || p.hsn || ""
          updated.purchase_price      = p.purchase_price
          updated.purchase_price_wgst = p.purchase_price_with_gst || p.purchase_price * (1 + p.gst / 100)
          updated.mrp                 = p.mrp || 0
          updated.gst_percent         = p.gst
        }
      }

      updated.purchase_price_wgst =
        Number(updated.purchase_price) * (1 + Number(updated.gst_percent) / 100)

      updated.amount = calcAmount(updated)
      return updated
    }))
  }

  const addItem = () => setItems(prev => [...prev, {
    product_id: "", product_name: "", hsn_sac: "",
    purchase_price: 0, purchase_price_wgst: 0,
    mrp: 0, qty: 0, discount: 0, gst_percent: 0, amount: 0,
  }])

  const removeItem = (idx: number) => setItems(prev => prev.filter((_, i) => i !== idx))
  const clearAll   = () => setItems([])

  /* ══════════════════════ TOTALS ═════════════════════════ */

  const totals = () => {
    let totalAmount = 0, totalDiscount = 0, cgst = 0, sgst = 0

    for (const i of items) {
      if (!i.product_id) continue
      const base    = i.purchase_price * i.qty
      const disc    = (base * i.discount) / 100
      const taxable = base - disc
      totalAmount   += base
      totalDiscount += disc
      cgst += (taxable * i.gst_percent) / 200
      sgst += (taxable * i.gst_percent) / 200
    }

    const totalTaxable  = totalAmount - totalDiscount
    const amountInclTax = totalTaxable + cgst + sgst
    const finalTotal    = amountInclTax + roundoff

    return { totalAmount, totalDiscount, totalTaxable, cgst, sgst, amountInclTax, roundoff, finalTotal }
  }

  const t = totals()

  /* ══════════════════════ SUBMIT ═════════════════════════ */

  const handleSubmit = async () => {
    const validItems = items.filter(i => i.product_id && i.qty > 0)
    const finalVendorId =
      vendorId !== "" && vendorId !== null
        ? Number(vendorId)
        : selectedVendor?.id

    if (finalVendorId === undefined || finalVendorId === null) {
      return alert("Select vendor")
    }
    if (!validItems.length) return alert("Add at least one item")

    for (const item of validItems) {
      if (Number(item.purchase_price) <= 0) return alert("Purchase price must be greater than 0")
      if (Number(item.qty) <= 0) return alert("Qty must be greater than 0")
    }

    const payload = {
      vendor_id:             finalVendorId,
      invoice_date:          invoiceDate,
      due_date:              dueDate || null,
      payment_terms:         paymentTerms ? String(paymentTerms) : null,
      supplier_invoice_no:   supplierInvoiceNo || null,
      supplier_invoice_date: supplierInvoiceDate || null,
      purchase_order_id:     purchaseOrderId || null,
      grn_id:                grnId || null,
      status:                "CREATED",
      roundoff,
      items: validItems.map(i => ({
        product_id:     i.product_id,
        hsn_sac:        i.hsn_sac,
        qty:            i.qty,
        purchase_price: i.purchase_price,
        mrp:            i.mrp,
        discount:       i.discount,
        cgst_percent:   i.gst_percent / 2,
        sgst_percent:   i.gst_percent / 2,
      })),
    }

    setSubmitting(true)
    try {
      if (isEdit) {
        await api.put(`/purchase-invoice/${invoiceId}`, payload)
        alert("✅ Purchase invoice updated successfully")
        navigate(`/purchase-invoices/${invoiceId}`)
      } else {
        const res = await api.post("/purchase-invoice/", payload)
        alert("✅ Purchase invoice created successfully")
        navigate(`/purchase-invoices/${res.data.invoice_id}`)
      }
    } catch (err: any) {
      const msg = err?.response?.data?.detail || `Failed to ${isEdit ? "update" : "create"} purchase invoice`
      alert(`❌ ${msg}`)
    } finally {
      setSubmitting(false)
    }
  }

  /* ══════════════════════ LOADING ════════════════════════ */

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 font-medium">Loading purchase invoice…</p>
        </div>
      </div>
    )
  }

  /* ══════════════════════ UI ══════════════════════════════ */

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* ── TOP BAR ── */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {isEdit && (
            <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-gray-600 text-sm">
              ← Back
            </button>
          )}
          <h1 className="text-base font-bold text-gray-800">
            {isEdit ? `Purchase Invoice Update (PI-${invoiceId})` : "Purchase Invoice Add"}
          </h1>
          {isEdit && (
            <span className="text-xs bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded font-medium">
              Edit Mode
            </span>
          )}
        </div>
      </div>

      <div className="p-4">

        {/* ══════ TOP SECTION ══════ */}
        <div className="bg-white border border-gray-200 rounded-lg mb-3">
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">

            {/* ── COL 1 ── */}
            <div className="p-4 space-y-3">

              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className={lbl}>Vendor <span className={reqLbl}>*</span></label>
                  {isEdit ? (
                    <input
                      readOnly
                      className={dis}
                      value={selectedVendor?.name || selectedVendor?.billing_name || ""}
                    />
                  ) : (
                    <select
                      className={inp}
                      value={vendorId}
                      onChange={e => handleVendorChange(e.target.value ? Number(e.target.value) : "")}
                    >
                      <option value="">Select vendor</option>
                      {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                    </select>
                  )}
                </div>
                {!isEdit && (
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full w-7 h-7 flex items-center justify-center flex-shrink-0 mb-0.5">
                    <Plus size={14} />
                  </button>
                )}
              </div>

              <div>
                <label className={lbl}>Invoice Date <span className={reqLbl}>*</span></label>
                <input
                  type="datetime-local"
                  className={isEdit ? dis : inp}
                  value={invoiceDate}
                  disabled={isEdit}
                  onChange={e => setInvoiceDate(e.target.value)}
                />
              </div>

              <div>
                <label className={lbl}>Payment Terms</label>
                <select className={inp} value={paymentTerms}
                  onChange={e => setPaymentTerms(e.target.value ? Number(e.target.value) : "")}>
                  <option value="">Select Payment Term</option>
                  {paymentTermsList.map(pt => (
                    <option key={pt.id} value={pt.id}>{pt.term_name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={lbl}>Purchase Order No</label>
                <select
                  className={isEdit ? dis : inp}
                  value={purchaseOrderId}
                  disabled={isEdit}
                  onChange={e => handlePurchaseOrderChange(e.target.value ? Number(e.target.value) : "")}
                >
                  <option value="">N/A</option>
                  {purchaseOrders.map(o => <option key={o.id} value={o.id}>PO-{o.id}</option>)}
                </select>
              </div>

              <div>
                <label className={lbl}>Purchase Order Date</label>
                <input type="date" className={dis} value={purchaseOrderDate} disabled />
              </div>

            </div>

            {/* ── COL 2 ── */}
            <div className="p-4 space-y-3">

              <div>
                <label className={lbl}>Supplier Invoice No</label>
                <input
                  className={inp}
                  value={supplierInvoiceNo}
                  onChange={e => setSupplierInvoiceNo(e.target.value)}
                  placeholder="e.g. INV-2024-001"
                />
              </div>

              <div>
                <label className={lbl}>Due Date</label>
                <input
                  type="date"
                  className={isEdit ? dis : inp}
                  value={dueDate}
                  disabled={isEdit}
                  onChange={e => setDueDate(e.target.value)}
                />
              </div>

              <div>
                <label className={lbl}>Supplier Invoice Date</label>
                <input
                  type="date"
                  className={inp}
                  value={supplierInvoiceDate}
                  onChange={e => setSupplierInvoiceDate(e.target.value)}
                />
              </div>

              <div>
                <label className={lbl}>GRN Reference</label>
                <select className={dis} value="" disabled>
                  <option value="">GRN Module Not Available</option>
                </select>
              </div>

            </div>

            {/* ── COL 3: Vendor Info ── */}
            <div className="p-4">
              {selectedVendor ? (
                <div className="space-y-1.5 text-sm">
                  <InfoRow label="Vendor Name"     value={selectedVendor.name} bold />
                  <InfoRow label="Billing Name"    value={selectedVendor.billing_name || selectedVendor.name} />
                  <InfoRow label="Billing Address" value={selectedVendor.billing_address || "—"} />
                  <InfoRow label="GST"             value={selectedVendor.gst_no || "—"} bold />
                </div>
              ) : (
                <div className="h-full flex items-center justify-center">
                  <p className="text-sm text-gray-400 text-center">
                    Select a vendor to view<br />vendor details
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* ══════ LINE ITEMS ══════ */}
        <div className="bg-white border border-gray-200 rounded-lg mb-3">

          <div className="flex justify-between items-center px-4 py-2 border-b border-gray-100">
            <span className="text-xs font-semibold text-gray-600">
              {isEdit ? "Edit line items — product, qty and discount are editable" : "Add items"}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-200">
                  <th className="text-left px-3 py-2 font-semibold text-gray-700 w-48">PRODUCT NAME</th>
                  <th className="text-left px-3 py-2 font-semibold text-gray-700">HSN/SAC</th>
                  <th className="text-right px-3 py-2 font-semibold text-gray-700">PURCHASE PRICE<br />W/O GST</th>
                  <th className="text-right px-3 py-2 font-semibold text-gray-700">PURCHASE PRICE<br />WITH GST</th>
                  <th className="text-right px-3 py-2 font-semibold text-gray-700">MRP</th>
                  <th className="text-right px-3 py-2 font-semibold text-gray-700">QTY</th>
                  <th className="text-right px-3 py-2 font-semibold text-gray-700">
                    Disc<br />
                    <span className="flex items-center justify-end gap-1">
                      (%)
                      <span className="inline-flex items-center justify-center w-4 h-4 bg-blue-500 text-white rounded-sm text-[10px]">▼</span>
                    </span>
                  </th>
                  <th className="text-right px-3 py-2 font-semibold text-gray-700">GST (%)</th>
                  <th className="text-right px-3 py-2 font-semibold text-gray-700">AMOUNT</th>
                  <th className="text-center px-3 py-2 font-semibold text-gray-700">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.length === 0 && (
                  <tr>
                    <td colSpan={10} className="text-center py-8 text-gray-400 text-sm">
                      No items added yet. Click <strong>Add</strong> below to start.
                    </td>
                  </tr>
                )}
                {items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-indigo-50 transition-colors">

                    <td className="px-2 py-1.5">
                      <select
                        className="border border-gray-300 rounded px-1.5 py-1 text-xs w-full focus:outline-none focus:ring-1 focus:ring-indigo-400 bg-white"
                        value={item.product_id}
                        onChange={e => updateItem(idx, "product_id", Number(e.target.value))}
                      >
                        <option value="">Select product</option>
                        {products.map(p => <option key={p.id} value={p.id}>{p.product}</option>)}
                      </select>
                    </td>

                    <td className="px-2 py-1.5">
                      <input
                        value={item.hsn_sac} readOnly
                        className="border border-gray-200 rounded px-1.5 py-1 text-xs w-20 bg-gray-50 cursor-not-allowed"
                      />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" min={0} step={0.01}
                        className="border border-gray-300 rounded px-1.5 py-1 text-xs w-20 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        value={item.purchase_price}
                        onChange={e => updateItem(idx, "purchase_price", Number(e.target.value))}
                      />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" readOnly
                        className="border border-gray-200 rounded px-1.5 py-1 text-xs w-20 text-right bg-gray-50"
                        value={item.purchase_price_wgst.toFixed(2)}
                      />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" min={0} step={0.01}
                        className="border border-gray-300 rounded px-1.5 py-1 text-xs w-20 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        value={item.mrp}
                        onChange={e => updateItem(idx, "mrp", Number(e.target.value))}
                      />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" min={0}
                        className="border border-gray-300 rounded px-1.5 py-1 text-xs w-16 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        value={item.qty}
                        onChange={e => updateItem(idx, "qty", Number(e.target.value))}
                      />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" min={0} max={100} step={0.01}
                        className="border border-gray-300 rounded px-1.5 py-1 text-xs w-16 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        value={item.discount}
                        onChange={e => updateItem(idx, "discount", Number(e.target.value))}
                      />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" readOnly
                        className="border border-gray-200 rounded px-1.5 py-1 text-xs w-14 text-right bg-gray-50"
                        value={item.gst_percent}
                      />
                    </td>

                    <td className="px-2 py-1.5 text-right text-xs font-medium text-gray-800">
                      {item.amount.toFixed(2)}
                    </td>

                    <td className="px-2 py-1.5 text-center">
                      <button onClick={() => removeItem(idx)}
                        className="text-red-400 hover:text-red-600 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center gap-2 px-4 py-3 border-t border-gray-100">
            <button onClick={clearAll}
              className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors">
              <span>Clear All</span>
              <span className="bg-red-700 rounded-full w-4 h-4 flex items-center justify-center">
                <Info size={10} />
              </span>
            </button>
            <button onClick={addItem}
              className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors">
              <span>Add</span>
              <span className="bg-green-700 rounded-full w-4 h-4 flex items-center justify-center">
                <Plus size={10} />
              </span>
            </button>
          </div>

        </div>

        {/* ══════ TOTALS ══════ */}
        <div className="flex justify-end">
          <div className="bg-white border border-gray-200 rounded-lg w-full max-w-lg">

            <div className="p-4 border-b border-gray-100">
              <div>
                <label className={lbl}>Round-off (₹)</label>
                <input type="number" step={0.01} className={inp}
                  value={roundoff} onChange={e => setRoundoff(Number(e.target.value))} />
              </div>
            </div>

            <div className="divide-y divide-gray-100 text-sm">
              <TotalRow label="Total Amount"             value={t.totalAmount} />
              <TotalRow label="Total Discount"           value={t.totalDiscount} minus />
              <TotalRow label="Total Taxable"            value={t.totalTaxable} />
              <TotalRow label="Total SGST"               value={t.sgst} />
              <TotalRow label="Total CGST"               value={t.cgst} />
              <TotalRow label="Total Amount (Incl. Tax)" value={t.amountInclTax} bold />
              <TotalRow label="Roundoff Adjustment"
                value={t.roundoff}
                color={t.roundoff < 0 ? "text-red-500" : t.roundoff > 0 ? "text-green-600" : "text-gray-700"}
              />
              <TotalRow label="Final Amount" value={t.finalTotal} bold />
            </div>

            <div className="px-5 py-3.5 bg-gray-800 rounded-b-lg flex justify-between items-center">
              <span className="text-sm font-bold text-white">Final Total Amount (Incl. Tax)</span>
              <span className="text-base font-bold text-white">₹{t.finalTotal.toFixed(2)}</span>
            </div>

          </div>
        </div>

        {/* ── Submit row ── */}
        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 border border-gray-300 rounded text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors bg-white"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className={`px-6 py-2 rounded text-sm font-semibold transition-colors shadow-sm ${
              submitting
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            {submitting
              ? (isEdit ? "Updating..." : "Creating...")
              : (isEdit ? "Update Purchase Invoice" : "Create Purchase Invoice")}
          </button>
        </div>

      </div>
    </div>
  )
}

/* ══════════════════════ HELPERS ═════════════════════════ */

function InfoRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex gap-2 text-xs leading-relaxed">
      <span className="text-gray-500 w-28 flex-shrink-0">{label}</span>
      <span className="text-gray-400 flex-shrink-0">:</span>
      <span className={bold ? "font-bold text-gray-800" : "text-gray-700"}>{value}</span>
    </div>
  )
}

function TotalRow({
  label, value, bold, minus, muted, color,
}: {
  label: string; value: number
  bold?: boolean; minus?: boolean; muted?: boolean; color?: string
}) {
  const valColor = color
    ?? (muted ? "text-gray-300" : minus ? "text-red-500" : bold ? "text-gray-900" : "text-gray-700")
  const lblColor = muted ? "text-gray-300" : bold ? "text-gray-800" : "text-gray-600"

  return (
    <div className={`px-5 py-2.5 flex justify-between ${bold ? "bg-gray-50 font-semibold" : ""}`}>
      <span className={lblColor}>{label}</span>
      <span className={valColor}>{minus ? "(-) " : ""}₹{value.toFixed(2)}</span>
    </div>
  )
}