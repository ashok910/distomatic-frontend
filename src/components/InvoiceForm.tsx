

// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate, useSearchParams } from "react-router-dom"
// import { api } from "../lib/api"
// import { Plus, Trash2, Info } from "lucide-react"

// /* ─────────────────────────────────────────────────────────── */
// const COMPANY_STATE = "Tamil Nadu"

// /* ═══════════════════════ TYPES ═══════════════════════════ */

// interface Product {
//   id: number
//   product: string
//   hsn_sac?: string
//   hsn?: string
//   selling_price: number
//   selling_price_with_gst?: number
//   mrp?: number
//   gst: number
// }

// interface Customer {
//   id: number
//   name: string
//   beat_id?: number
//   billing_name?: string
//   billing_address?: string
//   gst_no?: string
//   outstanding?: number
//   credit_type?: string
//   default_inventory?: string
//   beat_plan?: string
//   payment_term_id?: number
//   credit_limit?: number
//   outstanding_amount?: number
//   state?: string
// }

// interface SalesOrder {
//   id: number
//   order_date: string
// }

// interface Beat {
//   id: number
//   beat_name: string
// }

// interface Item {
//   order_item_id?: number
//   product_id: number | ""
//   hsn_sac: string
//   unit_price_wogst: number
//   unit_price_wgst: number
//   mrp: number
//   qty: number
//   discount: number
//   cgst_percent: number   // Fix 1+2: no longer optional — always present
//   sgst_percent: number   // Fix 1+2: no longer optional — always present
//   gst_percent: number
//   amount: number
// }

// /* ═══════════════════════ PROPS ════════════════════════════ */

// interface InvoiceFormProps {
//   mode: "create" | "edit"
//   invoiceId?: string
// }

// /* ═══════════════════════ COMPONENT ════════════════════════ */

// export default function InvoiceForm({ mode, invoiceId }: InvoiceFormProps) {
//   const navigate       = useNavigate()
//   const [searchParams] = useSearchParams()
//   const isEdit         = mode === "edit"

//   /* ── Reference data ── */
//   const [products, setProducts]                 = useState<Product[]>([])
//   const [customers, setCustomers]               = useState<Customer[]>([])
//   const [beats, setBeats]                       = useState<Beat[]>([])
//   const [allOrders, setAllOrders]               = useState<SalesOrder[]>([])
//   const [salesOrders, setSalesOrders]           = useState<SalesOrder[]>([])
//   const [paymentTermsList, setPaymentTermsList] = useState<any[]>([])

//   /* ── Invoice header fields ── */
//   const [customerId, setCustomerId]               = useState<number | "">("")
//   const [selectedCustomer, setSelectedCustomer]   = useState<Customer | null>(null)
//   const [beatId, setBeatId]                       = useState<number | "">("")
//   const [selectedBeat, setSelectedBeat]           = useState<Beat | null>(null)
//   const [invoiceDate, setInvoiceDate]             = useState("")
//   const [dueDate, setDueDate]                     = useState("")
//   const [deliveryDate, setDeliveryDate]           = useState("")
//   const [salesOrderNo, setSalesOrderNo]           = useState<number | "">("")
//   const [salesOrderDate, setSalesOrderDate]       = useState("")
//   const [poNo, setPoNo]                           = useState("")
//   const [poDate, setPoDate]                       = useState(new Date().toISOString().slice(0, 10))
//   const [isIGST, setIsIGST]                       = useState(false)
//   const [tcsPercent, setTcsPercent]               = useState<number>(0)
//   const [promoDiscount, setPromoDiscount]         = useState<number>(0)
//   const [promoDiscountPct]                        = useState<number>(0)
//   const [roundoff, setRoundoff]                   = useState<number>(0)
//   const [paymentTerms, setPaymentTerms]           = useState<number | "">("")

//   /* ── Items ── */
//   const [items, setItems] = useState<Item[]>([])

//   /* ── Credit ── */
//   const [credit, setCredit] = useState<any>(null)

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
//       setDeliveryDate(now.toISOString().slice(0, 10))
//       setPoDate(now.toISOString().slice(0, 10))
//     }
//   }, [])

//   /* ── Auto-fill from ?orderId=xxx when reference data is ready ── */
//   useEffect(() => {
//     const orderId = searchParams.get("orderId")
//     if (orderId && !isEdit && customers.length > 0 && products.length > 0) {
//       loadOrderForInvoice(Number(orderId))
//     }
//   }, [searchParams, customers, products])

//   /* ══════════════════════ LOAD REFERENCE DATA ════════════ */

//   const loadReferenceData = async () => {
//     const [p, c, b, o, pt] = await Promise.all([
//       api.get("/products/"),
//       api.get("/customers/"),
//       api.get("/beats/"),
//       api.get("/orders/"),
//       api.get("/payment-terms/"),
//     ])
//     const productList: Product[]   = p.data || []
//     const customerList: Customer[] = c.data || []
//     const beatList: Beat[]         = b.data || []

//     setProducts(productList)
//     setCustomers(customerList)
//     setBeats(beatList)
//     setPaymentTermsList(pt.data || [])
//     setAllOrders(o.data || [])
//     setSalesOrders(o.data || [])

//     if (isEdit && invoiceId) {
//       await fetchInvoice(productList, customerList, beatList)
//     }
//   }

//   /* ══════════════════════ AUTO-FILL FROM ORDER ═══════════ */

//   const loadOrderForInvoice = async (orderId: number) => {
//     try {
//       const res   = await api.get(`/orders/${orderId}`)
//       const order = res.data

//       setSalesOrderNo(order.id)
//       setSalesOrderDate(order.order_date?.slice(0, 10) || "")

//       if (order.customer_id) {
//         await handleCustomerChange(order.customer_id)
//       }

//       if (order.items?.length > 0) {
//         const mapped = order.items.map((i: any) => {
//           const p        = products.find(prod => prod.id === i.product_id)
//           const cgstPct  = i.cgst_percent || 0
//           const sgstPct  = i.sgst_percent || 0
//           const gstPct   = cgstPct + sgstPct
//           const base: Item = {
//             order_item_id:    i.id,
//             product_id:       i.product_id,
//             hsn_sac:          i.hsn_code || p?.hsn_sac || p?.hsn || "",
//             unit_price_wogst: i.price ?? 0,
//             unit_price_wgst:  p?.selling_price_with_gst || (i.price ?? 0) * (1 + gstPct / 100),
//             mrp:              p?.mrp ?? 0,
//             qty:              i.quantity ?? 0,
//             discount:         i.discount_percent ?? 0,
//             cgst_percent:     cgstPct,
//             sgst_percent:     sgstPct,
//             gst_percent:      gstPct,
//             amount:           0,
//           }
//           return { ...base, amount: calcAmount(base) }
//         })
//         setItems(mapped)
//       }
//     } catch (err) {
//       console.error("Failed to auto-load order for invoice:", err)
//       alert("❌ Could not load order details. Please fill the form manually.")
//     }
//   }

//   /* ══════════════════════ FETCH INVOICE (EDIT) ═══════════ */

//   const fetchInvoice = async (productList: Product[], customerList: Customer[], beatList: Beat[]) => {
//     try {
//       const res = await api.get(`/invoice/${invoiceId}`)
//       const inv = res.data

//       setCustomerId(Number(inv.customer_id))
//       setInvoiceDate(inv.invoice_date?.slice(0, 16) || "")
//       setDueDate(inv.due_date?.slice(0, 10) || "")
//       setDeliveryDate(inv.delivery_date?.slice(0, 10) || "")
//       setPoNo(inv.vendor_po_no || "")
//       setPoDate(inv.vendor_po_date?.slice(0, 10) || new Date().toISOString().slice(0, 10))
//       setSalesOrderDate(inv.sales_order_date?.slice(0, 10) || "")
//       if (inv.sales_order_id)  setSalesOrderNo(inv.sales_order_id)
//       if (inv.payment_term_id) setPaymentTerms(inv.payment_term_id)
//       if (inv.is_igst)         setIsIGST(inv.is_igst)
//       if (inv.roundoff)        setRoundoff(inv.roundoff)

//       if (inv.beat_id) {
//         setBeatId(inv.beat_id)
//         const foundBeat = beatList.find(b => b.id === inv.beat_id) || null
//         setSelectedBeat(foundBeat)
//         if (!foundBeat && inv.beat_name) {
//           setSelectedBeat({ id: inv.beat_id, beat_name: inv.beat_name })
//         }
//       }

//       const cust = customerList.find(c => c.id === inv.customer_id) || null
//       setSelectedCustomer(cust)
//       if (!cust && inv.customer_name) {
//         setSelectedCustomer({
//           id:                 inv.customer_id,
//           name:               inv.customer_name,
//           billing_name:       inv.customer_name,
//           billing_address:    inv.customer_address || "",
//           gst_no:             inv.customer_gst || "",
//           outstanding_amount: 0,
//           credit_type:        "Unlimited",
//         } as Customer)
//       }

//       if (inv.customer_id) {
//         try {
//           const cr = await api.get(`/invoice/credit-check/${inv.customer_id}`)
//           setCredit(cr.data)
//         } catch { /* non-blocking */ }
//       }

//       const mappedItems: Item[] = (inv.items || []).map((i: any) => {
//         const prod       = productList.find(p => p.id === i.product_id)
//         const cgstPct    = i.cgst_percent ?? 0
//         const sgstPct    = i.sgst_percent ?? 0
//         const gstPct     = i.gst_percent ?? (cgstPct + sgstPct)
//         const priceWogst = i.unit_price ?? i.price ?? 0
//         return {
//           order_item_id:    i.order_item_id ?? undefined,
//           product_id:       i.product_id,
//           hsn_sac:          i.hsn_code || prod?.hsn_sac || prod?.hsn || "",
//           unit_price_wogst: priceWogst,
//           unit_price_wgst:  prod?.selling_price_with_gst || priceWogst * (1 + gstPct / 100),
//           mrp:              i.mrp || prod?.mrp || 0,
//           qty:              i.qty_pcs ?? i.qty ?? 0,
//           discount:         i.discount_percent ?? 0,
//           cgst_percent:     cgstPct,
//           sgst_percent:     sgstPct,
//           gst_percent:      gstPct,
//           amount:           i.amount ?? 0,
//         }
//       })
//       setItems(mappedItems)

//     } catch (err) {
//       console.error("fetchInvoice error:", err)
//       alert("Failed to load invoice")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ══════════════════════ CUSTOMER CHANGE ════════════════ */

//   const handleCustomerChange = async (id: number | "") => {
//     setCustomerId(id)
//     setCredit(null)

//     if (!id) {
//       setSelectedCustomer(null)
//       setBeatId("")
//       setSelectedBeat(null)
//       return
//     }

//     const found = customers.find(c => c.id === Number(id)) || null
//     setSelectedCustomer(found)

//     if (found?.beat_id) {
//       setBeatId(found.beat_id)
//       const foundBeat = beats.find(b => b.id === found.beat_id) || null
//       setSelectedBeat(foundBeat)
//     } else {
//       setBeatId("")
//       setSelectedBeat(null)
//     }

//     if (found?.payment_term_id) {
//       const exists = paymentTermsList.find(pt => pt.id === found.payment_term_id)
//       setPaymentTerms(exists ? found.payment_term_id : "")
//     } else {
//       setPaymentTerms("")
//     }

//     setSalesOrders(allOrders.filter(
//       (o: any) => o.customer_id === Number(id) && o.status !== "CLOSED"
//     ))

//     if (found?.state) setIsIGST(found.state !== COMPANY_STATE)

//     try {
//       const res = await api.get(`/invoice/credit-check/${id}`)
//       setCredit(res.data)
//     } catch (err) {
//       console.error("Credit check error:", err)
//     }
//   }

//   /* ══════════════════════ BEAT CHANGE ════════════════════ */

//   const handleBeatChange = (id: number | "") => {
//     setBeatId(id)
//     if (!id) { setSelectedBeat(null); return }
//     const found = beats.find(b => b.id === Number(id)) || null
//     setSelectedBeat(found)
//   }

//   /* ══════════════════════ CALC ════════════════════════════ */

//   const calcAmount = (item: Item) => {
//     const price   = Number(item.unit_price_wogst) || 0
//     const qty     = Number(item.qty) || 0
//     const discP   = Number(item.discount) || 0
//     const gstP    = Number(item.gst_percent) || 0
//     const base    = price * qty
//     const disc    = (base * discP) / 100
//     const taxable = base - disc
//     return taxable + (taxable * gstP) / 100
//   }

//   /* ══════════════════════ SALES ORDER FILL (manual) ══════ */

//   const handleSalesOrderChange = async (id: number | "") => {
//     setSalesOrderNo(id)
//     if (!id) { setSalesOrderDate(""); setItems([]); return }

//     try {
//       const res   = await api.get(`/orders/${id}`)
//       const order = res.data
//       setSalesOrderDate(order.order_date?.slice(0, 10) || "")

//       if (order.items?.length > 0) {
//         const mapped = order.items.map((i: any) => {
//           const p       = products.find(prod => prod.id === i.product_id)
//           const cgstPct = i.cgst_percent || 0
//           const sgstPct = i.sgst_percent || 0
//           const gstPct  = cgstPct + sgstPct
//           const base: Item = {
//             order_item_id:    i.id,
//             product_id:       i.product_id,
//             hsn_sac:          i.hsn_code || p?.hsn_sac || p?.hsn || "",
//             unit_price_wogst: i.price ?? 0,
//             unit_price_wgst:  p?.selling_price_with_gst || (i.price ?? 0) * (1 + gstPct / 100),
//             mrp:              p?.mrp ?? 0,
//             qty:              i.quantity ?? 0,
//             discount:         i.discount_percent ?? 0,
//             cgst_percent:     cgstPct,
//             sgst_percent:     sgstPct,
//             gst_percent:      gstPct,
//             amount:           0,
//           }
//           return { ...base, amount: calcAmount(base) }
//         })
//         setItems(mapped)
//       } else {
//         setItems([])
//       }
//     } catch (err) {
//       console.error("Error loading sales order", err)
//       setItems([])
//     }
//   }

//   /* ══════════════════════ ITEMS CRUD ═════════════════════ */

//   const updateItem = (idx: number, field: keyof Item, value: number | string) => {
//     setItems(prev => prev.map((item, i) => {
//       if (i !== idx) return item
//       const updated = { ...item, [field]: value }

//       // Fix 1: when product changes, populate cgst/sgst from product.gst
//       if (field === "product_id") {
//         const p = products.find(x => x.id === Number(value))
//         if (p) {
//           updated.hsn_sac          = p.hsn_sac || p.hsn || ""
//           updated.unit_price_wogst = p.selling_price
//           updated.unit_price_wgst  = p.selling_price_with_gst || p.selling_price * (1 + p.gst / 100)
//           updated.mrp              = p.mrp || 0
//           updated.gst_percent      = p.gst
//           updated.cgst_percent     = p.gst / 2   // Fix 1
//           updated.sgst_percent     = p.gst / 2   // Fix 1
//         }
//       }

//       updated.amount = calcAmount(updated)
//       return updated
//     }))
//   }

//   // Fix 2: addItem() always includes cgst_percent and sgst_percent
//   const addItem = () => setItems(prev => [...prev, {
//     order_item_id:    undefined,
//     product_id:       "",
//     hsn_sac:          "",
//     unit_price_wogst: 0,
//     unit_price_wgst:  0,
//     mrp:              0,
//     qty:              0,
//     discount:         0,
//     cgst_percent:     0,   // Fix 2
//     sgst_percent:     0,   // Fix 2
//     gst_percent:      0,
//     amount:           0,
//   }])

//   const removeItem = (idx: number) => setItems(prev => prev.filter((_, i) => i !== idx))
//   const clearAll   = () => setItems([])

//   /* ══════════════════════ TOTALS ═════════════════════════ */

//   const totals = () => {
//     let totalAmount = 0, totalDiscount = 0, cgst = 0, sgst = 0, igst = 0

//     for (const i of items) {
//       const p = products.find(x => x.id === i.product_id)
//       if (!p) continue
//       const base    = i.unit_price_wogst * i.qty
//       const disc    = (base * i.discount) / 100
//       const taxable = base - disc
//       totalAmount   += base
//       totalDiscount += disc
//       if (isIGST) {
//         igst += (taxable * i.gst_percent) / 100
//       } else {
//         cgst += (taxable * i.gst_percent) / 200
//         sgst += (taxable * i.gst_percent) / 200
//       }
//     }

//     const totalTaxable  = totalAmount - totalDiscount
//     const amountInclTax = totalTaxable + cgst + sgst + igst
//     const tcsAmount     = (amountInclTax * tcsPercent) / 100
//     const promoAmt      = promoDiscount > 0
//       ? promoDiscount
//       : (amountInclTax * promoDiscountPct) / 100
//     const finalTotal    = amountInclTax + tcsAmount - promoAmt + roundoff

//     return { totalAmount, totalDiscount, totalTaxable, cgst, sgst, igst, amountInclTax, tcsAmount, promoAmt, roundoff, finalTotal }
//   }

//   const t = totals()

//   /* ══════════════════════ SUBMIT ═════════════════════════ */

//   const handleSubmit = async () => {
//     const validItems = items.filter(i => i.product_id && i.qty > 0)

//     const finalCustomerId =
//       customerId !== "" && customerId !== null
//         ? Number(customerId)
//         : selectedCustomer?.id

//     if (finalCustomerId === undefined || finalCustomerId === null) {
//       return alert("Select outlet")
//     }

//     const finalBeatId =
//       beatId !== "" && beatId !== null
//         ? Number(beatId)
//         : selectedBeat?.id || selectedCustomer?.beat_id

//     if (finalBeatId === undefined || finalBeatId === null) {
//       return alert("Select beat")
//     }

//     if (!validItems.length) return alert("Add at least one item")
//     if (credit?.is_blocked) return alert("⚠ Credit limit exceeded! Customer blocked")

//     // Fix 3: log items state before building payload
//     console.log("ITEMS BEFORE PAYLOAD", items)

//     const payload = {
//       customer_id:      finalCustomerId,
//       beat_id:          finalBeatId,
//       invoice_date:     invoiceDate,
//       due_date:         dueDate || null,
//       payment_term_id:  paymentTerms || null,
//       sales_order_id:   salesOrderNo || null,
//       sales_order_date: salesOrderDate || null,
//       delivery_date:    deliveryDate || null,
//       vendor_po_no:     poNo || null,
//       vendor_po_date:   poDate || null,
//       status:           "UNPAID",   // Fix 4: UNPAID instead of CREATED
//       is_igst:          isIGST,
//       tcs_percent:      tcsPercent,
//       promo_discount:   t.promoAmt,
//       roundoff,
//       items: validItems.map(i => ({
//         order_item_id: i.order_item_id ?? null,
//         product_id:    i.product_id,
//         hsn_sac:       i.hsn_sac,
//         qty:           i.qty,
//         unit_price:    i.unit_price_wogst,
//         mrp:           i.mrp,
//         discount:      i.discount,
//         // Fix 1: use stored per-item cgst/sgst, not recalculated from gst_percent
//         cgst_percent:  isIGST ? 0 : (i.cgst_percent || 0),
//         sgst_percent:  isIGST ? 0 : (i.sgst_percent || 0),
//         igst_percent:  isIGST ? i.gst_percent : 0,
//       })),
//     }

//     // Fix 3: log final payload
//     console.log("INVOICE PAYLOAD", JSON.stringify(payload, null, 2))

//     setSubmitting(true)
//     try {
//       if (isEdit) {
//         await api.put(`/invoice/${invoiceId}`, payload)
//         alert("✅ Invoice updated successfully")
//         navigate(-1)
//       } else {
//         const res          = await api.post("/invoice/", payload)
//         const newInvoiceId = res.data.invoice_id || res.data.id

//         // Mark sales order as INVOICED if invoice was created from one
//         if (salesOrderNo) {
//           try {
//             await api.post(`/orders/${salesOrderNo}/mark-invoiced`, {
//               invoice_id: newInvoiceId,
//             })
//           } catch (err) {
//             console.warn("Could not mark order as invoiced:", err)
//           }
//         }

//         alert("✅ Invoice created successfully")
//         navigate(`/invoices/${newInvoiceId}`)
//       }
//     } catch (err: any) {
//       const msg = err?.response?.data?.detail || `Failed to ${isEdit ? "update" : "create"} invoice`
//       alert(`❌ ${msg}`)
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   /* ══════════════════════ LOADING ════════════════════════ */

//   if (loading) {
//     return (
//       <div className="bg-gray-50 min-h-screen flex items-center justify-center">
//         <div className="text-gray-500 text-sm animate-pulse">Loading invoice...</div>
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
//             {isEdit ? `Invoice Update (SI-${invoiceId})` : "Invoice Add"}
//           </h1>
//           {isEdit && (
//             <span className="text-xs bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded font-medium">
//               Edit Mode
//             </span>
//           )}
//           {!isEdit && searchParams.get("orderId") && (
//             <span className="text-xs bg-indigo-100 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded font-medium">
//               Auto-filled from SO-{searchParams.get("orderId")}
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
//                   <label className={lbl}>Outlet <span className={reqLbl}>*</span></label>
//                   {isEdit ? (
//                     <input readOnly className={dis}
//                       value={selectedCustomer?.name || selectedCustomer?.billing_name || ""} />
//                   ) : (
//                     <select className={inp} value={customerId}
//                       onChange={e => handleCustomerChange(e.target.value ? Number(e.target.value) : "")}>
//                       <option value="">Select outlet</option>
//                       {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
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
//                 <input type="datetime-local" className={isEdit ? dis : inp}
//                   value={invoiceDate} disabled={isEdit}
//                   onChange={e => setInvoiceDate(e.target.value)} />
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
//                 <label className={lbl}>Sales Order No</label>
//                 <select className={isEdit ? dis : inp} value={salesOrderNo} disabled={isEdit}
//                   onChange={e => handleSalesOrderChange(e.target.value ? Number(e.target.value) : "")}>
//                   <option value="">N/A</option>
//                   {salesOrders.map(o => <option key={o.id} value={o.id}>SO-{o.id}</option>)}
//                 </select>
//               </div>

//               <div>
//                 <label className={lbl}>Vendor Po Date</label>
//                 <input type="date" className={inp} value={poDate} onChange={e => setPoDate(e.target.value)} />
//               </div>

//               <div>
//                 <label className={lbl}>Invoice Delivery Date</label>
//                 <input type="date" className={inp} value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)} />
//               </div>

//             </div>

//             {/* ── COL 2 ── */}
//             <div className="p-4 space-y-3">

//               <div className="flex items-end gap-2">
//                 <div className="flex-1">
//                   <label className={lbl}>Beat <span className={reqLbl}>*</span></label>
//                   {isEdit ? (
//                     <input readOnly className={dis}
//                       value={selectedBeat?.beat_name || (beatId ? `Beat #${beatId}` : "")} />
//                   ) : (
//                     <select className={inp} value={beatId}
//                       onChange={e => handleBeatChange(e.target.value ? Number(e.target.value) : "")}>
//                       <option value="">Select beat</option>
//                       {beats.map(b => <option key={b.id} value={b.id}>{b.beat_name}</option>)}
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
//                 <label className={lbl}>Due Date</label>
//                 <input type="date" className={isEdit ? dis : inp}
//                   value={dueDate} disabled={isEdit}
//                   onChange={e => setDueDate(e.target.value)} />
//               </div>

//               <div>
//                 <label className={lbl}>Sales Order Date</label>
//                 <input type="date" className={dis} value={salesOrderDate} disabled />
//               </div>

//               <div>
//                 <label className={lbl}>Vendor Po No</label>
//                 <input className={inp} value={poNo} onChange={e => setPoNo(e.target.value)} />
//               </div>

//               <div className="flex items-center gap-2 pt-1">
//                 <input type="checkbox" id="igst" checked={isIGST}
//                   onChange={e => setIsIGST(e.target.checked)}
//                   className="w-4 h-4 accent-indigo-600 cursor-pointer"
//                   disabled={isEdit} />
//                 <label htmlFor="igst" className={`text-xs font-medium cursor-pointer select-none ${isEdit ? "text-gray-400" : "text-gray-600"}`}>
//                   Inter-State Supply (IGST)
//                 </label>
//               </div>

//             </div>

//             {/* ── COL 3: Customer Info ── */}
//             <div className="p-4">
//               {selectedCustomer ? (
//                 <div className="space-y-1.5 text-sm">
//                   <InfoRow label="Billing Name"    value={selectedCustomer.billing_name || selectedCustomer.name} bold />
//                   <InfoRow label="Billing Address" value={selectedCustomer.billing_address || "—"} />
//                   <InfoRow label="GST"             value={selectedCustomer.gst_no || "—"} bold />
//                   <InfoRow label="Outstanding"     value={
//                     selectedCustomer.outstanding_amount != null
//                       ? `₹${selectedCustomer.outstanding_amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
//                       : "—"
//                   } />
//                   <InfoRow label="Credit Type" value={selectedCustomer.credit_type || "Unlimited"} bold />

//                   <div className="pt-2 border-t border-gray-100">
//                     <p className="text-xs font-semibold text-gray-700 mb-1.5">Default Assigned</p>
//                     <InfoRow label="Inventory" value={selectedCustomer.default_inventory || "Default Inventory"} />
//                     <InfoRow label="Beat Plan"  value={selectedCustomer.beat_plan || "No Beat Plan"} />
//                   </div>

//                   {credit && (
//                     <div className="mt-2 p-2.5 bg-gray-50 border border-gray-200 rounded text-xs space-y-1">
//                       <div className="flex justify-between">
//                         <span className="text-gray-500">Credit Type</span>
//                         <span className="font-semibold text-gray-800">
//                           {credit.credit_type === "Unlimited"
//                             ? "Unlimited"
//                             : `₹ ${Number(credit.credit_limit).toLocaleString("en-IN")}`}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-500">Outstanding</span>
//                         <span className="font-medium text-gray-700">
//                           ₹ {Number(credit.outstanding).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
//                         </span>
//                       </div>
//                       {credit.available_credit !== null && (
//                         <div className="flex justify-between">
//                           <span className="text-gray-500">Available</span>
//                           <span className={`font-semibold ${credit.available_credit < 0 ? "text-red-600" : "text-green-600"}`}>
//                             ₹ {Number(credit.available_credit).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
//                           </span>
//                         </div>
//                       )}
//                       {credit.is_blocked && (
//                         <div className="mt-1 pt-1.5 border-t border-red-200 text-red-600 font-semibold">
//                           ⚠ Credit limit exceeded! Customer blocked
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               ) : (
//                 <div className="h-full flex items-center justify-center">
//                   <p className="text-sm text-gray-400 text-center">
//                     Select an outlet to view<br />customer details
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
//               {isEdit ? "Edit line items — product, qty and discount are editable" : "Add items"}
//             </span>
//             <div className="flex gap-2">
//               <button className="bg-yellow-400 hover:bg-yellow-500 text-white text-xs font-semibold px-4 py-1.5 rounded transition-colors">
//                 Scheme info
//               </button>
//               <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-1.5 rounded transition-colors">
//                 Apply Scheme
//               </button>
//             </div>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full text-xs">
//               <thead>
//                 <tr className="bg-gray-100 border-b border-gray-200">
//                   <th className="text-left px-3 py-2 font-semibold text-gray-700 w-48">PRODUCT NAME</th>
//                   <th className="text-left px-3 py-2 font-semibold text-gray-700">HSN/SAC</th>
//                   <th className="text-right px-3 py-2 font-semibold text-gray-700">UNIT PRICE<br />W/O GST</th>
//                   <th className="text-right px-3 py-2 font-semibold text-gray-700">UNIT PRICE<br />WITH GST</th>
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
//                         value={item.product_id}
//                         onChange={e => updateItem(idx, "product_id", Number(e.target.value))}>
//                         <option value="">Select product</option>
//                         {products.map(p => <option key={p.id} value={p.id}>{p.product}</option>)}
//                       </select>
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input value={item.hsn_sac} readOnly
//                         className="border border-gray-200 rounded px-1.5 py-1 text-xs w-20 bg-gray-50 cursor-not-allowed" />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0} step={0.01}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-20 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.unit_price_wogst}
//                         onChange={e => updateItem(idx, "unit_price_wogst", Number(e.target.value))} />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" readOnly
//                         className="border border-gray-200 rounded px-1.5 py-1 text-xs w-20 text-right bg-gray-50"
//                         value={item.unit_price_wgst.toFixed(2)} />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0} step={0.01}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-20 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.mrp}
//                         onChange={e => updateItem(idx, "mrp", Number(e.target.value))} />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-16 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.qty}
//                         onChange={e => updateItem(idx, "qty", Number(e.target.value))} />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0} max={100} step={0.01}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-16 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.discount}
//                         onChange={e => updateItem(idx, "discount", Number(e.target.value))} />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" readOnly
//                         className="border border-gray-200 rounded px-1.5 py-1 text-xs w-14 text-right bg-gray-50"
//                         value={item.gst_percent} />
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

//             <div className="p-4 border-b border-gray-100 grid grid-cols-3 gap-3">
//               <div>
//                 <label className={lbl}>TCS %</label>
//                 <input type="number" min={0} step={0.01} className={inp}
//                   value={tcsPercent} onChange={e => setTcsPercent(Number(e.target.value))} />
//               </div>
//               <div>
//                 <label className={lbl}>Promo Disc (₹)</label>
//                 <input type="number" min={0} className={inp}
//                   value={promoDiscount} onChange={e => setPromoDiscount(Number(e.target.value))} />
//               </div>
//               <div>
//                 <label className={lbl}>Round-off (₹)</label>
//                 <input type="number" step={0.01} className={inp}
//                   value={roundoff} onChange={e => setRoundoff(Number(e.target.value))} />
//               </div>
//             </div>

//             <div className="divide-y divide-gray-100 text-sm">
//               <TotalRow label="Total Amount"   value={t.totalAmount} />
//               <TotalRow label="Total Discount" value={t.totalDiscount} minus />
//               <TotalRow label="Total Taxable"  value={t.totalTaxable} />

//               {isIGST ? (
//                 <>
//                   <TotalRow label="Total SGST" value={0}      muted />
//                   <TotalRow label="Total CGST" value={0}      muted />
//                   <TotalRow label="Total IGST" value={t.igst} />
//                 </>
//               ) : (
//                 <>
//                   <TotalRow label="Total SGST" value={t.sgst} />
//                   <TotalRow label="Total CGST" value={t.cgst} />
//                   <TotalRow label="Total IGST" value={0}      muted />
//                 </>
//               )}

//               <TotalRow label="Total Amount (Incl. Tax)" value={t.amountInclTax} bold />
//               <TotalRow label="TCS Amount"               value={t.tcsAmount} />

//               <div className="px-5 py-2.5 flex justify-between items-center">
//                 <span className="text-gray-600">Promotional Discount</span>
//                 <span className="text-red-500 font-medium">
//                   (-) {t.promoAmt.toFixed(2)} ({promoDiscountPct}%)
//                 </span>
//               </div>

//               <TotalRow label="Roundoff Adjustment"
//                 value={t.roundoff}
//                 color={t.roundoff < 0 ? "text-red-500" : t.roundoff > 0 ? "text-green-600" : "text-gray-700"} />
//             </div>

//             <div className="px-5 py-3.5 bg-gray-800 rounded-b-lg flex justify-between items-center">
//               <span className="text-sm font-bold text-white">Final Total Amount (Incl. Tax)</span>
//               <span className="text-base font-bold text-white">₹{t.finalTotal.toFixed(2)}</span>
//             </div>

//           </div>
//         </div>

//         {/* ── Submit row ── */}
//         <div className="flex justify-end gap-3 mt-4">
//           <button onClick={() => navigate(-1)}
//             className="px-5 py-2 border border-gray-300 rounded text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors bg-white">
//             Cancel
//           </button>

//           <button onClick={handleSubmit}
//             disabled={credit?.is_blocked === true || submitting}
//             className={`px-6 py-2 rounded text-sm font-semibold transition-colors shadow-sm ${
//               credit?.is_blocked || submitting
//                 ? "bg-gray-400 cursor-not-allowed text-white"
//                 : "bg-indigo-600 hover:bg-indigo-700 text-white"
//             }`}>
//             {submitting
//               ? (isEdit ? "Updating..." : "Creating...")
//               : (isEdit ? "Update Invoice" : "Create Invoice")}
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


// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate, useSearchParams } from "react-router-dom"
// import { api } from "../lib/api"
// import { Plus, Trash2, Info } from "lucide-react"

// /* ─────────────────────────────────────────────────────────── */
// const COMPANY_STATE = "Tamil Nadu"

// /* ═══════════════════════ TYPES ═══════════════════════════ */

// interface Product {
//   id: number
//   product: string
//   hsn_sac?: string
//   hsn?: string
//   selling_price: number
//   selling_price_with_gst?: number
//   mrp?: number
//   gst: number
// }

// interface Customer {
//   id: number
//   name: string
//   beat_id?: number
//   billing_name?: string
//   billing_address?: string
//   gst_no?: string
//   outstanding?: number
//   credit_type?: string
//   default_inventory?: string
//   beat_plan?: string
//   payment_term_id?: number
//   credit_limit?: number
//   outstanding_amount?: number
//   state?: string
// }

// interface SalesOrder {
//   id: number
//   order_date: string
// }

// interface Beat {
//   id: number
//   beat_name: string
// }

// interface Item {
//   order_item_id?: number
//   product_id: number | ""
//   hsn_sac: string
//   unit_price_wogst: number
//   unit_price_wgst: number
//   mrp: number
//   qty: number
//   discount: number
//   cgst_percent: number   // Fix 1+2: no longer optional — always present
//   sgst_percent: number   // Fix 1+2: no longer optional — always present
//   gst_percent: number
//   amount: number
// }

// /* ── Scheme calculation types ──
//    Matches the actual response shape of POST /schemes/calculate/{invoice_id}
//    from app/schemes/calculation_router.py — no scheme name or per-product
//    breakdown is available from this endpoint today. */
// interface SchemeTransaction {
//   id: number
//   scheme_id: number
//   benefit_type: "BUY_GET" | "DISCOUNT" | "FLAT" | "CASHBACK" | "GIFT" | string
//   benefit_value: string
//   status: string
// }

// /* ═══════════════════════ PROPS ════════════════════════════ */

// interface InvoiceFormProps {
//   mode: "create" | "edit"
//   invoiceId?: string
// }

// /* ═══════════════════════ COMPONENT ════════════════════════ */

// export default function InvoiceForm({ mode, invoiceId }: InvoiceFormProps) {
//   const navigate       = useNavigate()
//   const [searchParams] = useSearchParams()
//   const isEdit         = mode === "edit"

//   /* ── Reference data ── */
//   const [products, setProducts]                 = useState<Product[]>([])
//   const [customers, setCustomers]               = useState<Customer[]>([])
//   const [beats, setBeats]                       = useState<Beat[]>([])
//   const [allOrders, setAllOrders]               = useState<SalesOrder[]>([])
//   const [salesOrders, setSalesOrders]           = useState<SalesOrder[]>([])
//   const [paymentTermsList, setPaymentTermsList] = useState<any[]>([])

//   /* ── Invoice header fields ── */
//   const [customerId, setCustomerId]               = useState<number | "">("")
//   const [selectedCustomer, setSelectedCustomer]   = useState<Customer | null>(null)
//   const [beatId, setBeatId]                       = useState<number | "">("")
//   const [selectedBeat, setSelectedBeat]           = useState<Beat | null>(null)
//   const [invoiceDate, setInvoiceDate]             = useState("")
//   const [dueDate, setDueDate]                     = useState("")
//   const [deliveryDate, setDeliveryDate]           = useState("")
//   const [salesOrderNo, setSalesOrderNo]           = useState<number | "">("")
//   const [salesOrderDate, setSalesOrderDate]       = useState("")
//   const [poNo, setPoNo]                           = useState("")
//   const [poDate, setPoDate]                       = useState(new Date().toISOString().slice(0, 10))
//   const [isIGST, setIsIGST]                       = useState(false)
//   const [tcsPercent, setTcsPercent]               = useState<number>(0)
//   const [promoDiscount, setPromoDiscount]         = useState<number>(0)
//   const [promoDiscountPct]                        = useState<number>(0)
//   const [roundoff, setRoundoff]                   = useState<number>(0)
//   const [paymentTerms, setPaymentTerms]           = useState<number | "">("")

//   /* ── Items ── */
//   const [items, setItems] = useState<Item[]>([])

//   /* ── Credit ── */
//   const [credit, setCredit] = useState<any>(null)

//   /* ── Scheme calculation ──
//      "Apply Scheme" hits POST /schemes/calculate/{invoiceId}. This endpoint
//      is idempotent per (invoice_id, scheme_id) — safe to call more than once,
//      it just won't create duplicate transactions. It requires a SAVED
//      invoice (reads items from the DB), so it only works in edit mode, or
//      right after a create-mode submit succeeds.
//      "Scheme info" does NOT call the API — it just re-opens the modal with
//      whatever was last calculated, so it never risks a surprise mutation. */
//   const [schemeTxns, setSchemeTxns]               = useState<SchemeTransaction[]>([])
//   const [showSchemeInfo, setShowSchemeInfo]       = useState(false)
//   const [calculatingSchemes, setCalculatingSchemes] = useState(false)
//   const [hasCalculatedSchemes, setHasCalculatedSchemes] = useState(false)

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
//       setDeliveryDate(now.toISOString().slice(0, 10))
//       setPoDate(now.toISOString().slice(0, 10))
//     }
//   }, [])

//   /* ── Auto-fill from ?orderId=xxx when reference data is ready ── */
//   useEffect(() => {
//     const orderId = searchParams.get("orderId")
//     if (orderId && !isEdit && customers.length > 0 && products.length > 0) {
//       loadOrderForInvoice(Number(orderId))
//     }
//   }, [searchParams, customers, products])

//   /* ══════════════════════ LOAD REFERENCE DATA ════════════ */

//   const loadReferenceData = async () => {
//     const [p, c, b, o, pt] = await Promise.all([
//       api.get("/products/"),
//       api.get("/customers/"),
//       api.get("/beats/"),
//       api.get("/orders/"),
//       api.get("/payment-terms/"),
//     ])
//     const productList: Product[]   = p.data || []
//     const customerList: Customer[] = c.data || []
//     const beatList: Beat[]         = b.data || []

//     setProducts(productList)
//     setCustomers(customerList)
//     setBeats(beatList)
//     setPaymentTermsList(pt.data || [])
//     setAllOrders(o.data || [])
//     setSalesOrders(o.data || [])

//     if (isEdit && invoiceId) {
//       await fetchInvoice(productList, customerList, beatList)
//     }
//   }

//   /* ══════════════════════ AUTO-FILL FROM ORDER ═══════════ */

//   const loadOrderForInvoice = async (orderId: number) => {
//     try {
//       const res   = await api.get(`/orders/${orderId}`)
//       const order = res.data

//       setSalesOrderNo(order.id)
//       setSalesOrderDate(order.order_date?.slice(0, 10) || "")

//       if (order.customer_id) {
//         await handleCustomerChange(order.customer_id)
//       }

//       if (order.items?.length > 0) {
//         const mapped = order.items.map((i: any) => {
//           const p        = products.find(prod => prod.id === i.product_id)
//           const cgstPct  = i.cgst_percent || 0
//           const sgstPct  = i.sgst_percent || 0
//           const gstPct   = cgstPct + sgstPct
//           const base: Item = {
//             order_item_id:    i.id,
//             product_id:       i.product_id,
//             hsn_sac:          i.hsn_code || p?.hsn_sac || p?.hsn || "",
//             unit_price_wogst: i.price ?? 0,
//             unit_price_wgst:  p?.selling_price_with_gst || (i.price ?? 0) * (1 + gstPct / 100),
//             mrp:              p?.mrp ?? 0,
//             qty:              i.quantity ?? 0,
//             discount:         i.discount_percent ?? 0,
//             cgst_percent:     cgstPct,
//             sgst_percent:     sgstPct,
//             gst_percent:      gstPct,
//             amount:           0,
//           }
//           return { ...base, amount: calcAmount(base) }
//         })
//         setItems(mapped)
//       }
//     } catch (err) {
//       console.error("Failed to auto-load order for invoice:", err)
//       alert("❌ Could not load order details. Please fill the form manually.")
//     }
//   }

//   /* ══════════════════════ FETCH INVOICE (EDIT) ═══════════ */

//   const fetchInvoice = async (productList: Product[], customerList: Customer[], beatList: Beat[]) => {
//     try {
//       const res = await api.get(`/invoice/${invoiceId}`)
//       const inv = res.data

//       setCustomerId(Number(inv.customer_id))
//       setInvoiceDate(inv.invoice_date?.slice(0, 16) || "")
//       setDueDate(inv.due_date?.slice(0, 10) || "")
//       setDeliveryDate(inv.delivery_date?.slice(0, 10) || "")
//       setPoNo(inv.vendor_po_no || "")
//       setPoDate(inv.vendor_po_date?.slice(0, 10) || new Date().toISOString().slice(0, 10))
//       setSalesOrderDate(inv.sales_order_date?.slice(0, 10) || "")
//       if (inv.sales_order_id)  setSalesOrderNo(inv.sales_order_id)
//       if (inv.payment_term_id) setPaymentTerms(inv.payment_term_id)
//       if (inv.is_igst)         setIsIGST(inv.is_igst)
//       if (inv.roundoff)        setRoundoff(inv.roundoff)

//       if (inv.beat_id) {
//         setBeatId(inv.beat_id)
//         const foundBeat = beatList.find(b => b.id === inv.beat_id) || null
//         setSelectedBeat(foundBeat)
//         if (!foundBeat && inv.beat_name) {
//           setSelectedBeat({ id: inv.beat_id, beat_name: inv.beat_name })
//         }
//       }

//       const cust = customerList.find(c => c.id === inv.customer_id) || null
//       setSelectedCustomer(cust)
//       if (!cust && inv.customer_name) {
//         setSelectedCustomer({
//           id:                 inv.customer_id,
//           name:               inv.customer_name,
//           billing_name:       inv.customer_name,
//           billing_address:    inv.customer_address || "",
//           gst_no:             inv.customer_gst || "",
//           outstanding_amount: 0,
//           credit_type:        "Unlimited",
//         } as Customer)
//       }

//       if (inv.customer_id) {
//         try {
//           const cr = await api.get(`/invoice/credit-check/${inv.customer_id}`)
//           setCredit(cr.data)
//         } catch { /* non-blocking */ }
//       }

//       const mappedItems: Item[] = (inv.items || []).map((i: any) => {
//         const prod       = productList.find(p => p.id === i.product_id)
//         const cgstPct    = i.cgst_percent ?? 0
//         const sgstPct    = i.sgst_percent ?? 0
//         const gstPct     = i.gst_percent ?? (cgstPct + sgstPct)
//         const priceWogst = i.unit_price ?? i.price ?? 0
//         return {
//           order_item_id:    i.order_item_id ?? undefined,
//           product_id:       i.product_id,
//           hsn_sac:          i.hsn_code || prod?.hsn_sac || prod?.hsn || "",
//           unit_price_wogst: priceWogst,
//           unit_price_wgst:  prod?.selling_price_with_gst || priceWogst * (1 + gstPct / 100),
//           mrp:              i.mrp || prod?.mrp || 0,
//           qty:              i.qty_pcs ?? i.qty ?? 0,
//           discount:         i.discount_percent ?? 0,
//           cgst_percent:     cgstPct,
//           sgst_percent:     sgstPct,
//           gst_percent:      gstPct,
//           amount:           i.amount ?? 0,
//         }
//       })
//       setItems(mappedItems)

//     } catch (err) {
//       console.error("fetchInvoice error:", err)
//       alert("Failed to load invoice")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ══════════════════════ CUSTOMER CHANGE ════════════════ */

//   const handleCustomerChange = async (id: number | "") => {
//     setCustomerId(id)
//     setCredit(null)

//     if (!id) {
//       setSelectedCustomer(null)
//       setBeatId("")
//       setSelectedBeat(null)
//       return
//     }

//     const found = customers.find(c => c.id === Number(id)) || null
//     setSelectedCustomer(found)

//     if (found?.beat_id) {
//       setBeatId(found.beat_id)
//       const foundBeat = beats.find(b => b.id === found.beat_id) || null
//       setSelectedBeat(foundBeat)
//     } else {
//       setBeatId("")
//       setSelectedBeat(null)
//     }

//     if (found?.payment_term_id) {
//       const exists = paymentTermsList.find(pt => pt.id === found.payment_term_id)
//       setPaymentTerms(exists ? found.payment_term_id : "")
//     } else {
//       setPaymentTerms("")
//     }

//     setSalesOrders(allOrders.filter(
//       (o: any) => o.customer_id === Number(id) && o.status !== "CLOSED"
//     ))

//     if (found?.state) setIsIGST(found.state !== COMPANY_STATE)

//     try {
//       const res = await api.get(`/invoice/credit-check/${id}`)
//       setCredit(res.data)
//     } catch (err) {
//       console.error("Credit check error:", err)
//     }
//   }

//   /* ══════════════════════ BEAT CHANGE ════════════════════ */

//   const handleBeatChange = (id: number | "") => {
//     setBeatId(id)
//     if (!id) { setSelectedBeat(null); return }
//     const found = beats.find(b => b.id === Number(id)) || null
//     setSelectedBeat(found)
//   }

//   /* ══════════════════════ CALC ════════════════════════════ */

//   const calcAmount = (item: Item) => {
//     const price   = Number(item.unit_price_wogst) || 0
//     const qty     = Number(item.qty) || 0
//     const discP   = Number(item.discount) || 0
//     const gstP    = Number(item.gst_percent) || 0
//     const base    = price * qty
//     const disc    = (base * discP) / 100
//     const taxable = base - disc
//     return taxable + (taxable * gstP) / 100
//   }

//   /* ══════════════════════ SALES ORDER FILL (manual) ══════ */

//   const handleSalesOrderChange = async (id: number | "") => {
//     setSalesOrderNo(id)
//     if (!id) { setSalesOrderDate(""); setItems([]); return }

//     try {
//       const res   = await api.get(`/orders/${id}`)
//       const order = res.data
//       setSalesOrderDate(order.order_date?.slice(0, 10) || "")

//       if (order.items?.length > 0) {
//         const mapped = order.items.map((i: any) => {
//           const p       = products.find(prod => prod.id === i.product_id)
//           const cgstPct = i.cgst_percent || 0
//           const sgstPct = i.sgst_percent || 0
//           const gstPct  = cgstPct + sgstPct
//           const base: Item = {
//             order_item_id:    i.id,
//             product_id:       i.product_id,
//             hsn_sac:          i.hsn_code || p?.hsn_sac || p?.hsn || "",
//             unit_price_wogst: i.price ?? 0,
//             unit_price_wgst:  p?.selling_price_with_gst || (i.price ?? 0) * (1 + gstPct / 100),
//             mrp:              p?.mrp ?? 0,
//             qty:              i.quantity ?? 0,
//             discount:         i.discount_percent ?? 0,
//             cgst_percent:     cgstPct,
//             sgst_percent:     sgstPct,
//             gst_percent:      gstPct,
//             amount:           0,
//           }
//           return { ...base, amount: calcAmount(base) }
//         })
//         setItems(mapped)
//       } else {
//         setItems([])
//       }
//     } catch (err) {
//       console.error("Error loading sales order", err)
//       setItems([])
//     }
//   }

//   /* ══════════════════════ ITEMS CRUD ═════════════════════ */

//   const updateItem = (idx: number, field: keyof Item, value: number | string) => {
//     setItems(prev => prev.map((item, i) => {
//       if (i !== idx) return item
//       const updated = { ...item, [field]: value }

//       // Fix 1: when product changes, populate cgst/sgst from product.gst
//       if (field === "product_id") {
//         const p = products.find(x => x.id === Number(value))
//         if (p) {
//           updated.hsn_sac          = p.hsn_sac || p.hsn || ""
//           updated.unit_price_wogst = p.selling_price
//           updated.unit_price_wgst  = p.selling_price_with_gst || p.selling_price * (1 + p.gst / 100)
//           updated.mrp              = p.mrp || 0
//           updated.gst_percent      = p.gst
//           updated.cgst_percent     = p.gst / 2   // Fix 1
//           updated.sgst_percent     = p.gst / 2   // Fix 1
//         }
//       }

//       updated.amount = calcAmount(updated)
//       return updated
//     }))
//   }

//   // Fix 2: addItem() always includes cgst_percent and sgst_percent
//   const addItem = () => setItems(prev => [...prev, {
//     order_item_id:    undefined,
//     product_id:       "",
//     hsn_sac:          "",
//     unit_price_wogst: 0,
//     unit_price_wgst:  0,
//     mrp:              0,
//     qty:              0,
//     discount:         0,
//     cgst_percent:     0,   // Fix 2
//     sgst_percent:     0,   // Fix 2
//     gst_percent:      0,
//     amount:           0,
//   }])

//   const removeItem = (idx: number) => setItems(prev => prev.filter((_, i) => i !== idx))
//   const clearAll   = () => setItems([])

//   /* ══════════════════════ TOTALS ═════════════════════════ */

//   const totals = () => {
//     let totalAmount = 0, totalDiscount = 0, cgst = 0, sgst = 0, igst = 0

//     for (const i of items) {
//       const p = products.find(x => x.id === i.product_id)
//       if (!p) continue
//       const base    = i.unit_price_wogst * i.qty
//       const disc    = (base * i.discount) / 100
//       const taxable = base - disc
//       totalAmount   += base
//       totalDiscount += disc
//       if (isIGST) {
//         igst += (taxable * i.gst_percent) / 100
//       } else {
//         cgst += (taxable * i.gst_percent) / 200
//         sgst += (taxable * i.gst_percent) / 200
//       }
//     }

//     const totalTaxable  = totalAmount - totalDiscount
//     const amountInclTax = totalTaxable + cgst + sgst + igst
//     const tcsAmount     = (amountInclTax * tcsPercent) / 100
//     const promoAmt      = promoDiscount > 0
//       ? promoDiscount
//       : (amountInclTax * promoDiscountPct) / 100
//     const finalTotal    = amountInclTax + tcsAmount - promoAmt + roundoff

//     return { totalAmount, totalDiscount, totalTaxable, cgst, sgst, igst, amountInclTax, tcsAmount, promoAmt, roundoff, finalTotal }
//   }

//   const t = totals()

//   /* ══════════════════════ SCHEME CALCULATION ═════════════ */
//   // Calls POST /schemes/calculate/{invoiceId}. Requires a saved invoice —
//   // only usable in edit mode, or right after a successful create-mode
//   // submit (handled inline inside handleSubmit below).
//   const runSchemeCalculation = async (targetInvoiceId: string | number) => {
//     setCalculatingSchemes(true)
//     try {
//       const res = await api.post(`/schemes/calculate/${targetInvoiceId}`)
//       const txns: SchemeTransaction[] = res.data.transactions || []
//       setSchemeTxns(txns)
//       setHasCalculatedSchemes(true)
//       return txns
//     } catch (err: any) {
//       console.error("Scheme calculation failed:", err)
//       alert(`❌ ${err?.response?.data?.detail || "Scheme calculation failed"}`)
//       return []
//     } finally {
//       setCalculatingSchemes(false)
//     }
//   }

//   // "Apply Scheme" — actually triggers calculation.
//   const handleApplyScheme = async () => {
//     if (!isEdit || !invoiceId) {
//       alert("Save the invoice first — schemes are calculated against a saved invoice")
//       return
//     }
//     await runSchemeCalculation(invoiceId)
//     setShowSchemeInfo(true)
//   }

//   // "Scheme info" — view-only. Does not call the API; just shows whatever
//   // was last calculated, so it never risks re-triggering a mutation.
//   const handleSchemeInfo = () => {
//     if (!isEdit) {
//       alert("Save the invoice first — schemes are calculated against a saved invoice")
//       return
//     }
//     setShowSchemeInfo(true)
//   }

//   /* ══════════════════════ SUBMIT ═════════════════════════ */

//   const handleSubmit = async () => {
//     const validItems = items.filter(i => i.product_id && i.qty > 0)

//     const finalCustomerId =
//       customerId !== "" && customerId !== null
//         ? Number(customerId)
//         : selectedCustomer?.id

//     if (finalCustomerId === undefined || finalCustomerId === null) {
//       return alert("Select outlet")
//     }

//     const finalBeatId =
//       beatId !== "" && beatId !== null
//         ? Number(beatId)
//         : selectedBeat?.id || selectedCustomer?.beat_id

//     if (finalBeatId === undefined || finalBeatId === null) {
//       return alert("Select beat")
//     }

//     if (!validItems.length) return alert("Add at least one item")
//     if (credit?.is_blocked) return alert("⚠ Credit limit exceeded! Customer blocked")

//     // Fix 3: log items state before building payload
//     console.log("ITEMS BEFORE PAYLOAD", items)

//     const payload = {
//       customer_id:      finalCustomerId,
//       beat_id:          finalBeatId,
//       invoice_date:     invoiceDate,
//       due_date:         dueDate || null,
//       payment_term_id:  paymentTerms || null,
//       sales_order_id:   salesOrderNo || null,
//       sales_order_date: salesOrderDate || null,
//       delivery_date:    deliveryDate || null,
//       vendor_po_no:     poNo || null,
//       vendor_po_date:   poDate || null,
//       status:           "UNPAID",   // Fix 4: UNPAID instead of CREATED
//       is_igst:          isIGST,
//       tcs_percent:      tcsPercent,
//       promo_discount:   t.promoAmt,
//       roundoff,
//       items: validItems.map(i => ({
//         order_item_id: i.order_item_id ?? null,
//         product_id:    i.product_id,
//         hsn_sac:       i.hsn_sac,
//         qty:           i.qty,
//         unit_price:    i.unit_price_wogst,
//         mrp:           i.mrp,
//         discount:      i.discount,
//         // Fix 1: use stored per-item cgst/sgst, not recalculated from gst_percent
//         cgst_percent:  isIGST ? 0 : (i.cgst_percent || 0),
//         sgst_percent:  isIGST ? 0 : (i.sgst_percent || 0),
//         igst_percent:  isIGST ? i.gst_percent : 0,
//       })),
//     }

//     // Fix 3: log final payload
//     console.log("INVOICE PAYLOAD", JSON.stringify(payload, null, 2))

//     setSubmitting(true)
//     try {
//       if (isEdit) {
//         await api.put(`/invoice/${invoiceId}`, payload)
//         alert("✅ Invoice updated successfully")
//         navigate(-1)
//       } else {
//         const res          = await api.post("/invoice/", payload)
//         const newInvoiceId = res.data.invoice_id || res.data.id

//         // Mark sales order as INVOICED if invoice was created from one
//         if (salesOrderNo) {
//           try {
//             await api.post(`/orders/${salesOrderNo}/mark-invoiced`, {
//               invoice_id: newInvoiceId,
//             })
//           } catch (err) {
//             console.warn("Could not mark order as invoiced:", err)
//           }
//         }

//         // Run the scheme calculation engine now that the invoice exists.
//         // Matches the documented flow: Invoice created -> calc engine runs
//         // -> SchemeTransaction(s) created (DRAFT). Non-blocking: if this
//         // fails, the invoice is still created successfully.
//         if (newInvoiceId) {
//           try {
//             await runSchemeCalculation(newInvoiceId)
//           } catch (err) {
//             console.warn("Scheme calculation failed post-create:", err)
//           }
//         }

//         alert("✅ Invoice created successfully")
//         navigate(`/invoices/${newInvoiceId}`)
//       }
//     } catch (err: any) {
//       const msg = err?.response?.data?.detail || `Failed to ${isEdit ? "update" : "create"} invoice`
//       alert(`❌ ${msg}`)
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   /* ══════════════════════ LOADING ════════════════════════ */

//   if (loading) {
//     return (
//       <div className="bg-gray-50 min-h-screen flex items-center justify-center">
//         <div className="text-gray-500 text-sm animate-pulse">Loading invoice...</div>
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
//             {isEdit ? `Invoice Update (SI-${invoiceId})` : "Invoice Add"}
//           </h1>
//           {isEdit && (
//             <span className="text-xs bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded font-medium">
//               Edit Mode
//             </span>
//           )}
//           {!isEdit && searchParams.get("orderId") && (
//             <span className="text-xs bg-indigo-100 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded font-medium">
//               Auto-filled from SO-{searchParams.get("orderId")}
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
//                   <label className={lbl}>Outlet <span className={reqLbl}>*</span></label>
//                   {isEdit ? (
//                     <input readOnly className={dis}
//                       value={selectedCustomer?.name || selectedCustomer?.billing_name || ""} />
//                   ) : (
//                     <select className={inp} value={customerId}
//                       onChange={e => handleCustomerChange(e.target.value ? Number(e.target.value) : "")}>
//                       <option value="">Select outlet</option>
//                       {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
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
//                 <input type="datetime-local" className={isEdit ? dis : inp}
//                   value={invoiceDate} disabled={isEdit}
//                   onChange={e => setInvoiceDate(e.target.value)} />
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
//                 <label className={lbl}>Sales Order No</label>
//                 <select className={isEdit ? dis : inp} value={salesOrderNo} disabled={isEdit}
//                   onChange={e => handleSalesOrderChange(e.target.value ? Number(e.target.value) : "")}>
//                   <option value="">N/A</option>
//                   {salesOrders.map(o => <option key={o.id} value={o.id}>SO-{o.id}</option>)}
//                 </select>
//               </div>

//               <div>
//                 <label className={lbl}>Vendor Po Date</label>
//                 <input type="date" className={inp} value={poDate} onChange={e => setPoDate(e.target.value)} />
//               </div>

//               <div>
//                 <label className={lbl}>Invoice Delivery Date</label>
//                 <input type="date" className={inp} value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)} />
//               </div>

//             </div>

//             {/* ── COL 2 ── */}
//             <div className="p-4 space-y-3">

//               <div className="flex items-end gap-2">
//                 <div className="flex-1">
//                   <label className={lbl}>Beat <span className={reqLbl}>*</span></label>
//                   {isEdit ? (
//                     <input readOnly className={dis}
//                       value={selectedBeat?.beat_name || (beatId ? `Beat #${beatId}` : "")} />
//                   ) : (
//                     <select className={inp} value={beatId}
//                       onChange={e => handleBeatChange(e.target.value ? Number(e.target.value) : "")}>
//                       <option value="">Select beat</option>
//                       {beats.map(b => <option key={b.id} value={b.id}>{b.beat_name}</option>)}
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
//                 <label className={lbl}>Due Date</label>
//                 <input type="date" className={isEdit ? dis : inp}
//                   value={dueDate} disabled={isEdit}
//                   onChange={e => setDueDate(e.target.value)} />
//               </div>

//               <div>
//                 <label className={lbl}>Sales Order Date</label>
//                 <input type="date" className={dis} value={salesOrderDate} disabled />
//               </div>

//               <div>
//                 <label className={lbl}>Vendor Po No</label>
//                 <input className={inp} value={poNo} onChange={e => setPoNo(e.target.value)} />
//               </div>

//               <div className="flex items-center gap-2 pt-1">
//                 <input type="checkbox" id="igst" checked={isIGST}
//                   onChange={e => setIsIGST(e.target.checked)}
//                   className="w-4 h-4 accent-indigo-600 cursor-pointer"
//                   disabled={isEdit} />
//                 <label htmlFor="igst" className={`text-xs font-medium cursor-pointer select-none ${isEdit ? "text-gray-400" : "text-gray-600"}`}>
//                   Inter-State Supply (IGST)
//                 </label>
//               </div>

//             </div>

//             {/* ── COL 3: Customer Info ── */}
//             <div className="p-4">
//               {selectedCustomer ? (
//                 <div className="space-y-1.5 text-sm">
//                   <InfoRow label="Billing Name"    value={selectedCustomer.billing_name || selectedCustomer.name} bold />
//                   <InfoRow label="Billing Address" value={selectedCustomer.billing_address || "—"} />
//                   <InfoRow label="GST"             value={selectedCustomer.gst_no || "—"} bold />
//                   <InfoRow label="Outstanding"     value={
//                     selectedCustomer.outstanding_amount != null
//                       ? `₹${selectedCustomer.outstanding_amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
//                       : "—"
//                   } />
//                   <InfoRow label="Credit Type" value={selectedCustomer.credit_type || "Unlimited"} bold />

//                   <div className="pt-2 border-t border-gray-100">
//                     <p className="text-xs font-semibold text-gray-700 mb-1.5">Default Assigned</p>
//                     <InfoRow label="Inventory" value={selectedCustomer.default_inventory || "Default Inventory"} />
//                     <InfoRow label="Beat Plan"  value={selectedCustomer.beat_plan || "No Beat Plan"} />
//                   </div>

//                   {credit && (
//                     <div className="mt-2 p-2.5 bg-gray-50 border border-gray-200 rounded text-xs space-y-1">
//                       <div className="flex justify-between">
//                         <span className="text-gray-500">Credit Type</span>
//                         <span className="font-semibold text-gray-800">
//                           {credit.credit_type === "Unlimited"
//                             ? "Unlimited"
//                             : `₹ ${Number(credit.credit_limit).toLocaleString("en-IN")}`}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-500">Outstanding</span>
//                         <span className="font-medium text-gray-700">
//                           ₹ {Number(credit.outstanding).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
//                         </span>
//                       </div>
//                       {credit.available_credit !== null && (
//                         <div className="flex justify-between">
//                           <span className="text-gray-500">Available</span>
//                           <span className={`font-semibold ${credit.available_credit < 0 ? "text-red-600" : "text-green-600"}`}>
//                             ₹ {Number(credit.available_credit).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
//                           </span>
//                         </div>
//                       )}
//                       {credit.is_blocked && (
//                         <div className="mt-1 pt-1.5 border-t border-red-200 text-red-600 font-semibold">
//                           ⚠ Credit limit exceeded! Customer blocked
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               ) : (
//                 <div className="h-full flex items-center justify-center">
//                   <p className="text-sm text-gray-400 text-center">
//                     Select an outlet to view<br />customer details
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
//               {isEdit ? "Edit line items — product, qty and discount are editable" : "Add items"}
//             </span>
//             <div className="flex items-center gap-2">
//               {hasCalculatedSchemes && schemeTxns.length > 0 && (
//                 <span className="text-xs bg-green-100 text-green-700 border border-green-200 px-2 py-0.5 rounded font-medium">
//                   {schemeTxns.length} scheme{schemeTxns.length > 1 ? "s" : ""} applied
//                 </span>
//               )}
//               <button
//                 onClick={handleSchemeInfo}
//                 disabled={!isEdit || calculatingSchemes}
//                 title={!isEdit ? "Save the invoice first" : undefined}
//                 className="bg-yellow-400 hover:bg-yellow-500 text-white text-xs font-semibold px-4 py-1.5 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
//                 Scheme info
//               </button>
//               <button
//                 onClick={handleApplyScheme}
//                 disabled={!isEdit || calculatingSchemes}
//                 title={!isEdit ? "Save the invoice first" : undefined}
//                 className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-1.5 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
//                 {calculatingSchemes ? "Applying..." : "Apply Scheme"}
//               </button>
//             </div>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full text-xs">
//               <thead>
//                 <tr className="bg-gray-100 border-b border-gray-200">
//                   <th className="text-left px-3 py-2 font-semibold text-gray-700 w-48">PRODUCT NAME</th>
//                   <th className="text-left px-3 py-2 font-semibold text-gray-700">HSN/SAC</th>
//                   <th className="text-right px-3 py-2 font-semibold text-gray-700">UNIT PRICE<br />W/O GST</th>
//                   <th className="text-right px-3 py-2 font-semibold text-gray-700">UNIT PRICE<br />WITH GST</th>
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
//                         value={item.product_id}
//                         onChange={e => updateItem(idx, "product_id", Number(e.target.value))}>
//                         <option value="">Select product</option>
//                         {products.map(p => <option key={p.id} value={p.id}>{p.product}</option>)}
//                       </select>
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input value={item.hsn_sac} readOnly
//                         className="border border-gray-200 rounded px-1.5 py-1 text-xs w-20 bg-gray-50 cursor-not-allowed" />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0} step={0.01}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-20 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.unit_price_wogst}
//                         onChange={e => updateItem(idx, "unit_price_wogst", Number(e.target.value))} />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" readOnly
//                         className="border border-gray-200 rounded px-1.5 py-1 text-xs w-20 text-right bg-gray-50"
//                         value={item.unit_price_wgst.toFixed(2)} />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0} step={0.01}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-20 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.mrp}
//                         onChange={e => updateItem(idx, "mrp", Number(e.target.value))} />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-16 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.qty}
//                         onChange={e => updateItem(idx, "qty", Number(e.target.value))} />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" min={0} max={100} step={0.01}
//                         className="border border-gray-300 rounded px-1.5 py-1 text-xs w-16 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
//                         value={item.discount}
//                         onChange={e => updateItem(idx, "discount", Number(e.target.value))} />
//                     </td>

//                     <td className="px-2 py-1.5">
//                       <input type="number" readOnly
//                         className="border border-gray-200 rounded px-1.5 py-1 text-xs w-14 text-right bg-gray-50"
//                         value={item.gst_percent} />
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

//             <div className="p-4 border-b border-gray-100 grid grid-cols-3 gap-3">
//               <div>
//                 <label className={lbl}>TCS %</label>
//                 <input type="number" min={0} step={0.01} className={inp}
//                   value={tcsPercent} onChange={e => setTcsPercent(Number(e.target.value))} />
//               </div>
//               <div>
//                 <label className={lbl}>Promo Disc (₹)</label>
//                 <input type="number" min={0} className={inp}
//                   value={promoDiscount} onChange={e => setPromoDiscount(Number(e.target.value))} />
//               </div>
//               <div>
//                 <label className={lbl}>Round-off (₹)</label>
//                 <input type="number" step={0.01} className={inp}
//                   value={roundoff} onChange={e => setRoundoff(Number(e.target.value))} />
//               </div>
//             </div>

//             <div className="divide-y divide-gray-100 text-sm">
//               <TotalRow label="Total Amount"   value={t.totalAmount} />
//               <TotalRow label="Total Discount" value={t.totalDiscount} minus />
//               <TotalRow label="Total Taxable"  value={t.totalTaxable} />

//               {isIGST ? (
//                 <>
//                   <TotalRow label="Total SGST" value={0}      muted />
//                   <TotalRow label="Total CGST" value={0}      muted />
//                   <TotalRow label="Total IGST" value={t.igst} />
//                 </>
//               ) : (
//                 <>
//                   <TotalRow label="Total SGST" value={t.sgst} />
//                   <TotalRow label="Total CGST" value={t.cgst} />
//                   <TotalRow label="Total IGST" value={0}      muted />
//                 </>
//               )}

//               <TotalRow label="Total Amount (Incl. Tax)" value={t.amountInclTax} bold />
//               <TotalRow label="TCS Amount"               value={t.tcsAmount} />

//               <div className="px-5 py-2.5 flex justify-between items-center">
//                 <span className="text-gray-600">Promotional Discount</span>
//                 <span className="text-red-500 font-medium">
//                   (-) {t.promoAmt.toFixed(2)} ({promoDiscountPct}%)
//                 </span>
//               </div>

//               <TotalRow label="Roundoff Adjustment"
//                 value={t.roundoff}
//                 color={t.roundoff < 0 ? "text-red-500" : t.roundoff > 0 ? "text-green-600" : "text-gray-700"} />
//             </div>

//             <div className="px-5 py-3.5 bg-gray-800 rounded-b-lg flex justify-between items-center">
//               <span className="text-sm font-bold text-white">Final Total Amount (Incl. Tax)</span>
//               <span className="text-base font-bold text-white">₹{t.finalTotal.toFixed(2)}</span>
//             </div>

//           </div>
//         </div>

//         {/* ── Submit row ── */}
//         <div className="flex justify-end gap-3 mt-4">
//           <button onClick={() => navigate(-1)}
//             className="px-5 py-2 border border-gray-300 rounded text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors bg-white">
//             Cancel
//           </button>

//           <button onClick={handleSubmit}
//             disabled={credit?.is_blocked === true || submitting}
//             className={`px-6 py-2 rounded text-sm font-semibold transition-colors shadow-sm ${
//               credit?.is_blocked || submitting
//                 ? "bg-gray-400 cursor-not-allowed text-white"
//                 : "bg-indigo-600 hover:bg-indigo-700 text-white"
//             }`}>
//             {submitting
//               ? (isEdit ? "Updating..." : "Creating...")
//               : (isEdit ? "Update Invoice" : "Create Invoice")}
//           </button>
//         </div>

//       </div>

//       {/* ══════ SCHEME INFO MODAL ══════
//           Shows whatever is in schemeTxns — populated either by
//           handleApplyScheme (calls the API) or left as-is when opened
//           via handleSchemeInfo (view-only). Response shape only has
//           scheme_id (no name), benefit_type, benefit_value, status —
//           see SchemeTransaction interface above for why. */}
//       {showSchemeInfo && (
//         <div
//           className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
//           onClick={() => setShowSchemeInfo(false)}
//         >
//           <div
//             className="bg-white rounded-lg w-full max-w-md p-4"
//             onClick={e => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center mb-3">
//               <h2 className="text-sm font-bold text-gray-800">Scheme transactions</h2>
//               <button
//                 onClick={() => setShowSchemeInfo(false)}
//                 className="text-gray-400 hover:text-gray-600 text-sm"
//               >
//                 ✕
//               </button>
//             </div>

//             {!hasCalculatedSchemes ? (
//               <p className="text-xs text-gray-400">
//                 No schemes have been checked yet. Click <strong>Apply Scheme</strong> first.
//               </p>
//             ) : schemeTxns.length === 0 ? (
//               <p className="text-xs text-gray-400">No schemes matched this invoice.</p>
//             ) : (
//               <div className="space-y-2">
//                 {schemeTxns.map(txn => (
//                   <div
//                     key={txn.id}
//                     className="text-xs border border-green-200 bg-green-50 rounded p-2"
//                   >
//                     <div className="flex justify-between font-semibold text-gray-800">
//                       <span>Scheme #{txn.scheme_id}</span>
//                       <span className="text-gray-500">{txn.status}</span>
//                     </div>
//                     <div className="text-gray-500 mt-0.5">
//                       {txn.benefit_type} · ₹{txn.benefit_value}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}

//             <button
//               onClick={() => invoiceId && runSchemeCalculation(invoiceId)}
//               disabled={!isEdit || calculatingSchemes}
//               className="mt-3 w-full text-xs font-semibold text-indigo-600 hover:text-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {calculatingSchemes ? "Refreshing..." : "Re-check schemes"}
//             </button>
//           </div>
//         </div>
//       )}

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




// v3


"use client"

import { useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { api } from "../lib/api"
import { Plus, Trash2, Info } from "lucide-react"

/* ─────────────────────────────────────────────────────────── */
const COMPANY_STATE = "Tamil Nadu"

/* ═══════════════════════ TYPES ═══════════════════════════ */

interface Product {
  id: number
  product: string
  hsn_sac?: string
  hsn?: string
  selling_price: number
  selling_price_with_gst?: number
  mrp?: number
  gst: number
}

interface Customer {
  id: number
  name: string
  beat_id?: number
  billing_name?: string
  billing_address?: string
  gst_no?: string
  outstanding?: number
  credit_type?: string
  default_inventory?: string
  beat_plan?: string
  payment_term_id?: number
  credit_limit?: number
  outstanding_amount?: number
  state?: string
}

interface SalesOrder {
  id: number
  order_date: string
}

interface Beat {
  id: number
  beat_name: string
}

interface Item {
  order_item_id?: number
  product_id: number | ""
  hsn_sac: string
  unit_price_wogst: number
  unit_price_wgst: number
  mrp: number
  qty: number
  discount: number
  cgst_percent: number   // Fix 1+2: no longer optional — always present
  sgst_percent: number   // Fix 1+2: no longer optional — always present
  gst_percent: number
  amount: number
}

/* ── Scheme calculation types ──
   Matches the actual response shape of POST /schemes/calculate/{invoice_id}
   from app/schemes/calculation_router.py — no scheme name or per-product
   breakdown is available from this endpoint today. */
interface SchemeTransaction {
  id: number
  scheme_id: number
  benefit_type: "BUY_GET" | "DISCOUNT" | "FLAT" | "CASHBACK" | "GIFT" | string
  benefit_value: string
  status: string
}

/* ── Scheme master detail (enriched) ──
   Fetched from GET /schemes/{id} — the same endpoint SchemeMasterPage.tsx
   uses to load full scheme details for editing. We only pull the fields
   we need to display alongside a scheme transaction. */
interface SchemeDetailLite {
  id: number
  scheme_name: string
  scheme_code: string
  scheme_type: string
  start_date: string
  end_date: string
  benefit_type: string
  apply_level: string
  remarks: string
}

const LEVEL_LABELS_LOCAL: Record<string, string> = {
  PRODUCT: "Product",
  BRAND: "Brand",
  CATEGORY: "Category",
}

/* ═══════════════════════ PROPS ════════════════════════════ */

interface InvoiceFormProps {
  mode: "create" | "edit"
  invoiceId?: string
}

/* ═══════════════════════ COMPONENT ════════════════════════ */

export default function InvoiceForm({ mode, invoiceId }: InvoiceFormProps) {
  const navigate       = useNavigate()
  const [searchParams] = useSearchParams()
  const isEdit         = mode === "edit"

  /* ── Reference data ── */
  const [products, setProducts]                 = useState<Product[]>([])
  const [customers, setCustomers]               = useState<Customer[]>([])
  const [beats, setBeats]                       = useState<Beat[]>([])
  const [allOrders, setAllOrders]               = useState<SalesOrder[]>([])
  const [salesOrders, setSalesOrders]           = useState<SalesOrder[]>([])
  const [paymentTermsList, setPaymentTermsList] = useState<any[]>([])

  /* ── Invoice header fields ── */
  const [customerId, setCustomerId]               = useState<number | "">("")
  const [selectedCustomer, setSelectedCustomer]   = useState<Customer | null>(null)
  const [beatId, setBeatId]                       = useState<number | "">("")
  const [selectedBeat, setSelectedBeat]           = useState<Beat | null>(null)
  const [invoiceDate, setInvoiceDate]             = useState("")
  const [dueDate, setDueDate]                     = useState("")
  const [deliveryDate, setDeliveryDate]           = useState("")
  const [salesOrderNo, setSalesOrderNo]           = useState<number | "">("")
  const [salesOrderDate, setSalesOrderDate]       = useState("")
  const [poNo, setPoNo]                           = useState("")
  const [poDate, setPoDate]                       = useState(new Date().toISOString().slice(0, 10))
  const [isIGST, setIsIGST]                       = useState(false)
  const [tcsPercent, setTcsPercent]               = useState<number>(0)
  const [promoDiscount, setPromoDiscount]         = useState<number>(0)
  const [promoDiscountPct]                        = useState<number>(0)
  const [roundoff, setRoundoff]                   = useState<number>(0)
  const [paymentTerms, setPaymentTerms]           = useState<number | "">("")

  /* ── Items ── */
  const [items, setItems] = useState<Item[]>([])

  /* ── Credit ── */
  const [credit, setCredit] = useState<any>(null)

  /* ── Scheme calculation ──
     "Apply Scheme" hits POST /schemes/calculate/{invoiceId}. This endpoint
     is idempotent per (invoice_id, scheme_id) — safe to call more than once,
     it just won't create duplicate transactions. It requires a SAVED
     invoice (reads items from the DB), so it only works in edit mode, or
     right after a create-mode submit succeeds.
     "Scheme info" does NOT call the API — it just re-opens the modal with
     whatever was last calculated, so it never risks a surprise mutation. */
  const [schemeTxns, setSchemeTxns]               = useState<SchemeTransaction[]>([])
  const [showSchemeInfo, setShowSchemeInfo]       = useState(false)
  const [calculatingSchemes, setCalculatingSchemes] = useState(false)
  const [hasCalculatedSchemes, setHasCalculatedSchemes] = useState(false)

  /* ── Scheme master details (enriched via GET /schemes/{id}) ──
     Cached by scheme_id so re-opening the modal or re-checking schemes
     doesn't refetch details we already have. */
  const [schemeDetails, setSchemeDetails]         = useState<Record<number, SchemeDetailLite>>({})
  const [loadingSchemeDetails, setLoadingSchemeDetails] = useState(false)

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
      setDeliveryDate(now.toISOString().slice(0, 10))
      setPoDate(now.toISOString().slice(0, 10))
    }
  }, [])

  /* ── Auto-fill from ?orderId=xxx when reference data is ready ── */
  useEffect(() => {
    const orderId = searchParams.get("orderId")
    if (orderId && !isEdit && customers.length > 0 && products.length > 0) {
      loadOrderForInvoice(Number(orderId))
    }
  }, [searchParams, customers, products])

  /* ══════════════════════ LOAD REFERENCE DATA ════════════ */

  const loadReferenceData = async () => {
    const [p, c, b, o, pt] = await Promise.all([
      api.get("/products/"),
      api.get("/customers/"),
      api.get("/beats/"),
      api.get("/orders/"),
      api.get("/payment-terms/"),
    ])
    const productList: Product[]   = p.data || []
    const customerList: Customer[] = c.data || []
    const beatList: Beat[]         = b.data || []

    setProducts(productList)
    setCustomers(customerList)
    setBeats(beatList)
    setPaymentTermsList(pt.data || [])
    setAllOrders(o.data || [])
    setSalesOrders(o.data || [])

    if (isEdit && invoiceId) {
      await fetchInvoice(productList, customerList, beatList)
    }
  }

  /* ══════════════════════ AUTO-FILL FROM ORDER ═══════════ */

  const loadOrderForInvoice = async (orderId: number) => {
    try {
      const res   = await api.get(`/orders/${orderId}`)
      const order = res.data

      setSalesOrderNo(order.id)
      setSalesOrderDate(order.order_date?.slice(0, 10) || "")

      if (order.customer_id) {
        await handleCustomerChange(order.customer_id)
      }

      if (order.items?.length > 0) {
        const mapped = order.items.map((i: any) => {
          const p        = products.find(prod => prod.id === i.product_id)
          const cgstPct  = i.cgst_percent || 0
          const sgstPct  = i.sgst_percent || 0
          const gstPct   = cgstPct + sgstPct
          const base: Item = {
            order_item_id:    i.id,
            product_id:       i.product_id,
            hsn_sac:          i.hsn_code || p?.hsn_sac || p?.hsn || "",
            unit_price_wogst: i.price ?? 0,
            unit_price_wgst:  p?.selling_price_with_gst || (i.price ?? 0) * (1 + gstPct / 100),
            mrp:              p?.mrp ?? 0,
            qty:              i.quantity ?? 0,
            discount:         i.discount_percent ?? 0,
            cgst_percent:     cgstPct,
            sgst_percent:     sgstPct,
            gst_percent:      gstPct,
            amount:           0,
          }
          return { ...base, amount: calcAmount(base) }
        })
        setItems(mapped)
      }
    } catch (err) {
      console.error("Failed to auto-load order for invoice:", err)
      alert("❌ Could not load order details. Please fill the form manually.")
    }
  }

  /* ══════════════════════ FETCH INVOICE (EDIT) ═══════════ */

  const fetchInvoice = async (productList: Product[], customerList: Customer[], beatList: Beat[]) => {
    try {
      const res = await api.get(`/invoice/${invoiceId}`)
      const inv = res.data

      setCustomerId(Number(inv.customer_id))
      setInvoiceDate(inv.invoice_date?.slice(0, 16) || "")
      setDueDate(inv.due_date?.slice(0, 10) || "")
      setDeliveryDate(inv.delivery_date?.slice(0, 10) || "")
      setPoNo(inv.vendor_po_no || "")
      setPoDate(inv.vendor_po_date?.slice(0, 10) || new Date().toISOString().slice(0, 10))
      setSalesOrderDate(inv.sales_order_date?.slice(0, 10) || "")
      if (inv.sales_order_id)  setSalesOrderNo(inv.sales_order_id)
      if (inv.payment_term_id) setPaymentTerms(inv.payment_term_id)
      if (inv.is_igst)         setIsIGST(inv.is_igst)
      if (inv.roundoff)        setRoundoff(inv.roundoff)

      if (inv.beat_id) {
        setBeatId(inv.beat_id)
        const foundBeat = beatList.find(b => b.id === inv.beat_id) || null
        setSelectedBeat(foundBeat)
        if (!foundBeat && inv.beat_name) {
          setSelectedBeat({ id: inv.beat_id, beat_name: inv.beat_name })
        }
      }

      const cust = customerList.find(c => c.id === inv.customer_id) || null
      setSelectedCustomer(cust)
      if (!cust && inv.customer_name) {
        setSelectedCustomer({
          id:                 inv.customer_id,
          name:               inv.customer_name,
          billing_name:       inv.customer_name,
          billing_address:    inv.customer_address || "",
          gst_no:             inv.customer_gst || "",
          outstanding_amount: 0,
          credit_type:        "Unlimited",
        } as Customer)
      }

      if (inv.customer_id) {
        try {
          const cr = await api.get(`/invoice/credit-check/${inv.customer_id}`)
          setCredit(cr.data)
        } catch { /* non-blocking */ }
      }

      const mappedItems: Item[] = (inv.items || []).map((i: any) => {
        const prod       = productList.find(p => p.id === i.product_id)
        const cgstPct    = i.cgst_percent ?? 0
        const sgstPct    = i.sgst_percent ?? 0
        const gstPct     = i.gst_percent ?? (cgstPct + sgstPct)
        const priceWogst = i.unit_price ?? i.price ?? 0
        return {
          order_item_id:    i.order_item_id ?? undefined,
          product_id:       i.product_id,
          hsn_sac:          i.hsn_code || prod?.hsn_sac || prod?.hsn || "",
          unit_price_wogst: priceWogst,
          unit_price_wgst:  prod?.selling_price_with_gst || priceWogst * (1 + gstPct / 100),
          mrp:              i.mrp || prod?.mrp || 0,
          qty:              i.qty_pcs ?? i.qty ?? 0,
          discount:         i.discount_percent ?? 0,
          cgst_percent:     cgstPct,
          sgst_percent:     sgstPct,
          gst_percent:      gstPct,
          amount:           i.amount ?? 0,
        }
      })
      setItems(mappedItems)

    } catch (err) {
      console.error("fetchInvoice error:", err)
      alert("Failed to load invoice")
    } finally {
      setLoading(false)
    }
  }

  /* ══════════════════════ CUSTOMER CHANGE ════════════════ */

  const handleCustomerChange = async (id: number | "") => {
    setCustomerId(id)
    setCredit(null)

    if (!id) {
      setSelectedCustomer(null)
      setBeatId("")
      setSelectedBeat(null)
      return
    }

    const found = customers.find(c => c.id === Number(id)) || null
    setSelectedCustomer(found)

    if (found?.beat_id) {
      setBeatId(found.beat_id)
      const foundBeat = beats.find(b => b.id === found.beat_id) || null
      setSelectedBeat(foundBeat)
    } else {
      setBeatId("")
      setSelectedBeat(null)
    }

    if (found?.payment_term_id) {
      const exists = paymentTermsList.find(pt => pt.id === found.payment_term_id)
      setPaymentTerms(exists ? found.payment_term_id : "")
    } else {
      setPaymentTerms("")
    }

    setSalesOrders(allOrders.filter(
      (o: any) => o.customer_id === Number(id) && o.status !== "CLOSED"
    ))

    if (found?.state) setIsIGST(found.state !== COMPANY_STATE)

    try {
      const res = await api.get(`/invoice/credit-check/${id}`)
      setCredit(res.data)
    } catch (err) {
      console.error("Credit check error:", err)
    }
  }

  /* ══════════════════════ BEAT CHANGE ════════════════════ */

  const handleBeatChange = (id: number | "") => {
    setBeatId(id)
    if (!id) { setSelectedBeat(null); return }
    const found = beats.find(b => b.id === Number(id)) || null
    setSelectedBeat(found)
  }

  /* ══════════════════════ CALC ════════════════════════════ */

  const calcAmount = (item: Item) => {
    const price   = Number(item.unit_price_wogst) || 0
    const qty     = Number(item.qty) || 0
    const discP   = Number(item.discount) || 0
    const gstP    = Number(item.gst_percent) || 0
    const base    = price * qty
    const disc    = (base * discP) / 100
    const taxable = base - disc
    return taxable + (taxable * gstP) / 100
  }

  /* ══════════════════════ SALES ORDER FILL (manual) ══════ */

  const handleSalesOrderChange = async (id: number | "") => {
    setSalesOrderNo(id)
    if (!id) { setSalesOrderDate(""); setItems([]); return }

    try {
      const res   = await api.get(`/orders/${id}`)
      const order = res.data
      setSalesOrderDate(order.order_date?.slice(0, 10) || "")

      if (order.items?.length > 0) {
        const mapped = order.items.map((i: any) => {
          const p       = products.find(prod => prod.id === i.product_id)
          const cgstPct = i.cgst_percent || 0
          const sgstPct = i.sgst_percent || 0
          const gstPct  = cgstPct + sgstPct
          const base: Item = {
            order_item_id:    i.id,
            product_id:       i.product_id,
            hsn_sac:          i.hsn_code || p?.hsn_sac || p?.hsn || "",
            unit_price_wogst: i.price ?? 0,
            unit_price_wgst:  p?.selling_price_with_gst || (i.price ?? 0) * (1 + gstPct / 100),
            mrp:              p?.mrp ?? 0,
            qty:              i.quantity ?? 0,
            discount:         i.discount_percent ?? 0,
            cgst_percent:     cgstPct,
            sgst_percent:     sgstPct,
            gst_percent:      gstPct,
            amount:           0,
          }
          return { ...base, amount: calcAmount(base) }
        })
        setItems(mapped)
      } else {
        setItems([])
      }
    } catch (err) {
      console.error("Error loading sales order", err)
      setItems([])
    }
  }

  /* ══════════════════════ ITEMS CRUD ═════════════════════ */

  const updateItem = (idx: number, field: keyof Item, value: number | string) => {
    setItems(prev => prev.map((item, i) => {
      if (i !== idx) return item
      const updated = { ...item, [field]: value }

      // Fix 1: when product changes, populate cgst/sgst from product.gst
      if (field === "product_id") {
        const p = products.find(x => x.id === Number(value))
        if (p) {
          updated.hsn_sac          = p.hsn_sac || p.hsn || ""
          updated.unit_price_wogst = p.selling_price
          updated.unit_price_wgst  = p.selling_price_with_gst || p.selling_price * (1 + p.gst / 100)
          updated.mrp              = p.mrp || 0
          updated.gst_percent      = p.gst
          updated.cgst_percent     = p.gst / 2   // Fix 1
          updated.sgst_percent     = p.gst / 2   // Fix 1
        }
      }

      updated.amount = calcAmount(updated)
      return updated
    }))
  }

  // Fix 2: addItem() always includes cgst_percent and sgst_percent
  const addItem = () => setItems(prev => [...prev, {
    order_item_id:    undefined,
    product_id:       "",
    hsn_sac:          "",
    unit_price_wogst: 0,
    unit_price_wgst:  0,
    mrp:              0,
    qty:              0,
    discount:         0,
    cgst_percent:     0,   // Fix 2
    sgst_percent:     0,   // Fix 2
    gst_percent:      0,
    amount:           0,
  }])

  const removeItem = (idx: number) => setItems(prev => prev.filter((_, i) => i !== idx))
  const clearAll   = () => setItems([])

  /* ══════════════════════ TOTALS ═════════════════════════ */

  const totals = () => {
    let totalAmount = 0, totalDiscount = 0, cgst = 0, sgst = 0, igst = 0

    for (const i of items) {
      const p = products.find(x => x.id === i.product_id)
      if (!p) continue
      const base    = i.unit_price_wogst * i.qty
      const disc    = (base * i.discount) / 100
      const taxable = base - disc
      totalAmount   += base
      totalDiscount += disc
      if (isIGST) {
        igst += (taxable * i.gst_percent) / 100
      } else {
        cgst += (taxable * i.gst_percent) / 200
        sgst += (taxable * i.gst_percent) / 200
      }
    }

    const totalTaxable  = totalAmount - totalDiscount
    const amountInclTax = totalTaxable + cgst + sgst + igst
    const tcsAmount     = (amountInclTax * tcsPercent) / 100
    const promoAmt      = promoDiscount > 0
      ? promoDiscount
      : (amountInclTax * promoDiscountPct) / 100
    const finalTotal    = amountInclTax + tcsAmount - promoAmt + roundoff

    return { totalAmount, totalDiscount, totalTaxable, cgst, sgst, igst, amountInclTax, tcsAmount, promoAmt, roundoff, finalTotal }
  }

  const t = totals()

  /* ══════════════════════ SCHEME CALCULATION ═════════════ */
  // Calls POST /schemes/calculate/{invoiceId}. Requires a saved invoice —
  // only usable in edit mode, or right after a successful create-mode
  // submit (handled inline inside handleSubmit below).

  // Fetches full scheme master details (name, code, dates, level, etc.)
  // for any scheme_ids we haven't already cached, via GET /schemes/{id}
  // — the same endpoint SchemeMasterPage.tsx uses for its edit form.
  const fetchSchemeDetails = async (txns: SchemeTransaction[]) => {
    const idsToFetch = [...new Set(txns.map(t => t.scheme_id))].filter(id => !schemeDetails[id])
    if (idsToFetch.length === 0) return

    setLoadingSchemeDetails(true)
    try {
      const results = await Promise.all(
        idsToFetch.map(id =>
          api.get(`/schemes/${id}`)
            .then(res => ({ id, data: res.data }))
            .catch(() => ({ id, data: null }))
        )
      )
      setSchemeDetails(prev => {
        const next = { ...prev }
        for (const r of results) {
          if (r.data) {
            next[r.id] = {
              id: r.data.scheme.id,
              scheme_name: r.data.scheme.scheme_name,
              scheme_code: r.data.scheme.scheme_code,
              scheme_type: r.data.scheme.scheme_type,
              start_date: r.data.scheme.start_date,
              end_date: r.data.scheme.end_date,
              benefit_type: r.data.rule?.benefit_type ?? "",
              apply_level: r.data.rule?.apply_level ?? "",
              remarks: r.data.scheme.remarks,
            }
          }
        }
        return next
      })
    } finally {
      setLoadingSchemeDetails(false)
    }
  }

  const runSchemeCalculation = async (targetInvoiceId: string | number) => {
    setCalculatingSchemes(true)
    try {
      const res = await api.post(`/schemes/calculate/${targetInvoiceId}`)
      const txns: SchemeTransaction[] = res.data.transactions || []
      setSchemeTxns(txns)
      setHasCalculatedSchemes(true)
      if (txns.length > 0) {
        await fetchSchemeDetails(txns)
      }
      return txns
    } catch (err: any) {
      console.error("Scheme calculation failed:", err)
      alert(`❌ ${err?.response?.data?.detail || "Scheme calculation failed"}`)
      return []
    } finally {
      setCalculatingSchemes(false)
    }
  }

  // "Apply Scheme" — actually triggers calculation.
  const handleApplyScheme = async () => {
    if (!isEdit || !invoiceId) {
      alert("Save the invoice first — schemes are calculated against a saved invoice")
      return
    }
    await runSchemeCalculation(invoiceId)
    setShowSchemeInfo(true)
  }

  // "Scheme info" — view-only. Does not call the API; just shows whatever
  // was last calculated, so it never risks re-triggering a mutation.
  const handleSchemeInfo = () => {
    if (!isEdit) {
      alert("Save the invoice first — schemes are calculated against a saved invoice")
      return
    }
    setShowSchemeInfo(true)
  }

  /* ══════════════════════ SUBMIT ═════════════════════════ */

  const handleSubmit = async () => {
    const validItems = items.filter(i => i.product_id && i.qty > 0)

    const finalCustomerId =
      customerId !== "" && customerId !== null
        ? Number(customerId)
        : selectedCustomer?.id

    if (finalCustomerId === undefined || finalCustomerId === null) {
      return alert("Select outlet")
    }

    const finalBeatId =
      beatId !== "" && beatId !== null
        ? Number(beatId)
        : selectedBeat?.id || selectedCustomer?.beat_id

    if (finalBeatId === undefined || finalBeatId === null) {
      return alert("Select beat")
    }

    if (!validItems.length) return alert("Add at least one item")
    if (credit?.is_blocked) return alert("⚠ Credit limit exceeded! Customer blocked")

    // Fix 3: log items state before building payload
    console.log("ITEMS BEFORE PAYLOAD", items)

    const payload = {
      customer_id:      finalCustomerId,
      beat_id:          finalBeatId,
      invoice_date:     invoiceDate,
      due_date:         dueDate || null,
      payment_term_id:  paymentTerms || null,
      sales_order_id:   salesOrderNo || null,
      sales_order_date: salesOrderDate || null,
      delivery_date:    deliveryDate || null,
      vendor_po_no:     poNo || null,
      vendor_po_date:   poDate || null,
      status:           "UNPAID",   // Fix 4: UNPAID instead of CREATED
      is_igst:          isIGST,
      tcs_percent:      tcsPercent,
      promo_discount:   t.promoAmt,
      roundoff,
      items: validItems.map(i => ({
        order_item_id: i.order_item_id ?? null,
        product_id:    i.product_id,
        hsn_sac:       i.hsn_sac,
        qty:           i.qty,
        unit_price:    i.unit_price_wogst,
        mrp:           i.mrp,
        discount:      i.discount,
        // Fix 1: use stored per-item cgst/sgst, not recalculated from gst_percent
        cgst_percent:  isIGST ? 0 : (i.cgst_percent || 0),
        sgst_percent:  isIGST ? 0 : (i.sgst_percent || 0),
        igst_percent:  isIGST ? i.gst_percent : 0,
      })),
    }

    // Fix 3: log final payload
    console.log("INVOICE PAYLOAD", JSON.stringify(payload, null, 2))

    setSubmitting(true)
    try {
      if (isEdit) {
        await api.put(`/invoice/${invoiceId}`, payload)
        alert("✅ Invoice updated successfully")
        navigate(-1)
      } else {
        const res          = await api.post("/invoice/", payload)
        const newInvoiceId = res.data.invoice_id || res.data.id

        // Mark sales order as INVOICED if invoice was created from one
        if (salesOrderNo) {
          try {
            await api.post(`/orders/${salesOrderNo}/mark-invoiced`, {
              invoice_id: newInvoiceId,
            })
          } catch (err) {
            console.warn("Could not mark order as invoiced:", err)
          }
        }

        // Run the scheme calculation engine now that the invoice exists.
        // Matches the documented flow: Invoice created -> calc engine runs
        // -> SchemeTransaction(s) created (DRAFT). Non-blocking: if this
        // fails, the invoice is still created successfully.
        if (newInvoiceId) {
          try {
            await runSchemeCalculation(newInvoiceId)
          } catch (err) {
            console.warn("Scheme calculation failed post-create:", err)
          }
        }

        alert("✅ Invoice created successfully")
        // BUG FIX: this always sent the user to the new invoice's own
        // page, even when they arrived here from an order's workflow
        // (via ?orderId=... auto-fill) -- meaning they had to
        // manually navigate all the way back to that order just to
        // see the next workflow step. When this invoice IS tied to a
        // sales order (salesOrderNo is set, whether from that
        // auto-fill or a manually picked order in the dropdown
        // above), returning to that order's page is what actually
        // continues the workflow. Only a genuinely standalone
        // invoice (no sales order at all) still goes to its own page.
        if (salesOrderNo) {
          navigate(`/orders/${salesOrderNo}`)
        } else {
          navigate(`/invoices/${newInvoiceId}`)
        }
      }
    } catch (err: any) {
      const msg = err?.response?.data?.detail || `Failed to ${isEdit ? "update" : "create"} invoice`
      alert(`❌ ${msg}`)
    } finally {
      setSubmitting(false)
    }
  }

  /* ══════════════════════ LOADING ════════════════════════ */

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-gray-500 text-sm animate-pulse">Loading invoice...</div>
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
            {isEdit ? `Invoice Update (SI-${invoiceId})` : "Invoice Add"}
          </h1>
          {isEdit && (
            <span className="text-xs bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded font-medium">
              Edit Mode
            </span>
          )}
          {!isEdit && searchParams.get("orderId") && (
            <span className="text-xs bg-indigo-100 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded font-medium">
              Auto-filled from SO-{searchParams.get("orderId")}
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
                  <label className={lbl}>Outlet <span className={reqLbl}>*</span></label>
                  {isEdit ? (
                    <input readOnly className={dis}
                      value={selectedCustomer?.name || selectedCustomer?.billing_name || ""} />
                  ) : (
                    <select className={inp} value={customerId}
                      onChange={e => handleCustomerChange(e.target.value ? Number(e.target.value) : "")}>
                      <option value="">Select outlet</option>
                      {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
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
                <input type="datetime-local" className={isEdit ? dis : inp}
                  value={invoiceDate} disabled={isEdit}
                  onChange={e => setInvoiceDate(e.target.value)} />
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
                <label className={lbl}>Sales Order No</label>
                <select className={isEdit ? dis : inp} value={salesOrderNo} disabled={isEdit}
                  onChange={e => handleSalesOrderChange(e.target.value ? Number(e.target.value) : "")}>
                  <option value="">N/A</option>
                  {salesOrders.map(o => <option key={o.id} value={o.id}>SO-{o.id}</option>)}
                </select>
              </div>

              <div>
                <label className={lbl}>Vendor Po Date</label>
                <input type="date" className={inp} value={poDate} onChange={e => setPoDate(e.target.value)} />
              </div>

              <div>
                <label className={lbl}>Invoice Delivery Date</label>
                <input type="date" className={inp} value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)} />
              </div>

            </div>

            {/* ── COL 2 ── */}
            <div className="p-4 space-y-3">

              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className={lbl}>Beat <span className={reqLbl}>*</span></label>
                  {isEdit ? (
                    <input readOnly className={dis}
                      value={selectedBeat?.beat_name || (beatId ? `Beat #${beatId}` : "")} />
                  ) : (
                    <select className={inp} value={beatId}
                      onChange={e => handleBeatChange(e.target.value ? Number(e.target.value) : "")}>
                      <option value="">Select beat</option>
                      {beats.map(b => <option key={b.id} value={b.id}>{b.beat_name}</option>)}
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
                <label className={lbl}>Due Date</label>
                <input type="date" className={isEdit ? dis : inp}
                  value={dueDate} disabled={isEdit}
                  onChange={e => setDueDate(e.target.value)} />
              </div>

              <div>
                <label className={lbl}>Sales Order Date</label>
                <input type="date" className={dis} value={salesOrderDate} disabled />
              </div>

              <div>
                <label className={lbl}>Vendor Po No</label>
                <input className={inp} value={poNo} onChange={e => setPoNo(e.target.value)} />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input type="checkbox" id="igst" checked={isIGST}
                  onChange={e => setIsIGST(e.target.checked)}
                  className="w-4 h-4 accent-indigo-600 cursor-pointer"
                  disabled={isEdit} />
                <label htmlFor="igst" className={`text-xs font-medium cursor-pointer select-none ${isEdit ? "text-gray-400" : "text-gray-600"}`}>
                  Inter-State Supply (IGST)
                </label>
              </div>

            </div>

            {/* ── COL 3: Customer Info ── */}
            <div className="p-4">
              {selectedCustomer ? (
                <div className="space-y-1.5 text-sm">
                  <InfoRow label="Billing Name"    value={selectedCustomer.billing_name || selectedCustomer.name} bold />
                  <InfoRow label="Billing Address" value={selectedCustomer.billing_address || "—"} />
                  <InfoRow label="GST"             value={selectedCustomer.gst_no || "—"} bold />
                  <InfoRow label="Outstanding"     value={
                    selectedCustomer.outstanding_amount != null
                      ? `₹${selectedCustomer.outstanding_amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                      : "—"
                  } />
                  <InfoRow label="Credit Type" value={selectedCustomer.credit_type || "Unlimited"} bold />

                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-700 mb-1.5">Default Assigned</p>
                    <InfoRow label="Inventory" value={selectedCustomer.default_inventory || "Default Inventory"} />
                    <InfoRow label="Beat Plan"  value={selectedCustomer.beat_plan || "No Beat Plan"} />
                  </div>

                  {credit && (
                    <div className="mt-2 p-2.5 bg-gray-50 border border-gray-200 rounded text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Credit Type</span>
                        <span className="font-semibold text-gray-800">
                          {credit.credit_type === "Unlimited"
                            ? "Unlimited"
                            : `₹ ${Number(credit.credit_limit).toLocaleString("en-IN")}`}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Outstanding</span>
                        <span className="font-medium text-gray-700">
                          ₹ {Number(credit.outstanding).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                      {credit.available_credit !== null && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Available</span>
                          <span className={`font-semibold ${credit.available_credit < 0 ? "text-red-600" : "text-green-600"}`}>
                            ₹ {Number(credit.available_credit).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                      )}
                      {credit.is_blocked && (
                        <div className="mt-1 pt-1.5 border-t border-red-200 text-red-600 font-semibold">
                          ⚠ Credit limit exceeded! Customer blocked
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center">
                  <p className="text-sm text-gray-400 text-center">
                    Select an outlet to view<br />customer details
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
            <div className="flex items-center gap-2">
              {hasCalculatedSchemes && schemeTxns.length > 0 && (
                <span className="text-xs bg-green-100 text-green-700 border border-green-200 px-2 py-0.5 rounded font-medium">
                  {schemeTxns.length} scheme{schemeTxns.length > 1 ? "s" : ""} applied
                </span>
              )}
              <button
                onClick={handleSchemeInfo}
                disabled={!isEdit || calculatingSchemes}
                title={!isEdit ? "Save the invoice first" : undefined}
                className="bg-yellow-400 hover:bg-yellow-500 text-white text-xs font-semibold px-4 py-1.5 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                Scheme info
              </button>
              <button
                onClick={handleApplyScheme}
                disabled={!isEdit || calculatingSchemes}
                title={!isEdit ? "Save the invoice first" : undefined}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-1.5 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                {calculatingSchemes ? "Applying..." : "Apply Scheme"}
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-200">
                  <th className="text-left px-3 py-2 font-semibold text-gray-700 w-48">PRODUCT NAME</th>
                  <th className="text-left px-3 py-2 font-semibold text-gray-700">HSN/SAC</th>
                  <th className="text-right px-3 py-2 font-semibold text-gray-700">UNIT PRICE<br />W/O GST</th>
                  <th className="text-right px-3 py-2 font-semibold text-gray-700">UNIT PRICE<br />WITH GST</th>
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
                        onChange={e => updateItem(idx, "product_id", Number(e.target.value))}>
                        <option value="">Select product</option>
                        {products.map(p => <option key={p.id} value={p.id}>{p.product}</option>)}
                      </select>
                    </td>

                    <td className="px-2 py-1.5">
                      <input value={item.hsn_sac} readOnly
                        className="border border-gray-200 rounded px-1.5 py-1 text-xs w-20 bg-gray-50 cursor-not-allowed" />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" min={0} step={0.01}
                        className="border border-gray-300 rounded px-1.5 py-1 text-xs w-20 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        value={item.unit_price_wogst}
                        onChange={e => updateItem(idx, "unit_price_wogst", Number(e.target.value))} />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" readOnly
                        className="border border-gray-200 rounded px-1.5 py-1 text-xs w-20 text-right bg-gray-50"
                        value={item.unit_price_wgst.toFixed(2)} />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" min={0} step={0.01}
                        className="border border-gray-300 rounded px-1.5 py-1 text-xs w-20 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        value={item.mrp}
                        onChange={e => updateItem(idx, "mrp", Number(e.target.value))} />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" min={0}
                        className="border border-gray-300 rounded px-1.5 py-1 text-xs w-16 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        value={item.qty}
                        onChange={e => updateItem(idx, "qty", Number(e.target.value))} />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" min={0} max={100} step={0.01}
                        className="border border-gray-300 rounded px-1.5 py-1 text-xs w-16 text-right focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        value={item.discount}
                        onChange={e => updateItem(idx, "discount", Number(e.target.value))} />
                    </td>

                    <td className="px-2 py-1.5">
                      <input type="number" readOnly
                        className="border border-gray-200 rounded px-1.5 py-1 text-xs w-14 text-right bg-gray-50"
                        value={item.gst_percent} />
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

            <div className="p-4 border-b border-gray-100 grid grid-cols-3 gap-3">
              <div>
                <label className={lbl}>TCS %</label>
                <input type="number" min={0} step={0.01} className={inp}
                  value={tcsPercent} onChange={e => setTcsPercent(Number(e.target.value))} />
              </div>
              <div>
                <label className={lbl}>Promo Disc (₹)</label>
                <input type="number" min={0} className={inp}
                  value={promoDiscount} onChange={e => setPromoDiscount(Number(e.target.value))} />
              </div>
              <div>
                <label className={lbl}>Round-off (₹)</label>
                <input type="number" step={0.01} className={inp}
                  value={roundoff} onChange={e => setRoundoff(Number(e.target.value))} />
              </div>
            </div>

            <div className="divide-y divide-gray-100 text-sm">
              <TotalRow label="Total Amount"   value={t.totalAmount} />
              <TotalRow label="Total Discount" value={t.totalDiscount} minus />
              <TotalRow label="Total Taxable"  value={t.totalTaxable} />

              {isIGST ? (
                <>
                  <TotalRow label="Total SGST" value={0}      muted />
                  <TotalRow label="Total CGST" value={0}      muted />
                  <TotalRow label="Total IGST" value={t.igst} />
                </>
              ) : (
                <>
                  <TotalRow label="Total SGST" value={t.sgst} />
                  <TotalRow label="Total CGST" value={t.cgst} />
                  <TotalRow label="Total IGST" value={0}      muted />
                </>
              )}

              <TotalRow label="Total Amount (Incl. Tax)" value={t.amountInclTax} bold />
              <TotalRow label="TCS Amount"               value={t.tcsAmount} />

              <div className="px-5 py-2.5 flex justify-between items-center">
                <span className="text-gray-600">Promotional Discount</span>
                <span className="text-red-500 font-medium">
                  (-) {t.promoAmt.toFixed(2)} ({promoDiscountPct}%)
                </span>
              </div>

              <TotalRow label="Roundoff Adjustment"
                value={t.roundoff}
                color={t.roundoff < 0 ? "text-red-500" : t.roundoff > 0 ? "text-green-600" : "text-gray-700"} />
            </div>

            <div className="px-5 py-3.5 bg-gray-800 rounded-b-lg flex justify-between items-center">
              <span className="text-sm font-bold text-white">Final Total Amount (Incl. Tax)</span>
              <span className="text-base font-bold text-white">₹{t.finalTotal.toFixed(2)}</span>
            </div>

          </div>
        </div>

        {/* ── Submit row ── */}
        <div className="flex justify-end gap-3 mt-4">
          <button onClick={() => navigate(-1)}
            className="px-5 py-2 border border-gray-300 rounded text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors bg-white">
            Cancel
          </button>

          <button onClick={handleSubmit}
            disabled={credit?.is_blocked === true || submitting}
            className={`px-6 py-2 rounded text-sm font-semibold transition-colors shadow-sm ${
              credit?.is_blocked || submitting
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}>
            {submitting
              ? (isEdit ? "Updating..." : "Creating...")
              : (isEdit ? "Update Invoice" : "Create Invoice")}
          </button>
        </div>

      </div>

      {/* ══════ SCHEME INFO MODAL ══════
          Shows whatever is in schemeTxns — populated either by
          handleApplyScheme (calls the API) or left as-is when opened
          via handleSchemeInfo (view-only). Each transaction is enriched
          with scheme master details (name, code, dates, level) fetched
          from GET /schemes/{id} and cached in schemeDetails. */}
      {showSchemeInfo && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          onClick={() => setShowSchemeInfo(false)}
        >
          <div
            className="bg-white rounded-lg w-full max-w-md p-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-sm font-bold text-gray-800">Scheme transactions</h2>
              <button
                onClick={() => setShowSchemeInfo(false)}
                className="text-gray-400 hover:text-gray-600 text-sm"
              >
                ✕
              </button>
            </div>

            {!hasCalculatedSchemes ? (
              <p className="text-xs text-gray-400">
                No schemes have been checked yet. Click <strong>Apply Scheme</strong> first.
              </p>
            ) : schemeTxns.length === 0 ? (
              <p className="text-xs text-gray-400">No schemes matched this invoice.</p>
            ) : (
              <div className="space-y-2">
                {loadingSchemeDetails && (
                  <p className="text-xs text-gray-400 mb-1">Loading scheme details…</p>
                )}
                {schemeTxns.map(txn => {
                  const detail = schemeDetails[txn.scheme_id]
                  return (
                    <div
                      key={txn.id}
                      className="text-xs border border-green-200 bg-green-50 rounded p-2"
                    >
                      <div className="flex justify-between font-semibold text-gray-800">
                        <span>{detail ? detail.scheme_name : `Scheme #${txn.scheme_id}`}</span>
                        <span className="text-gray-500">{txn.status}</span>
                      </div>
                      {detail && (
                        <div className="text-gray-500 mt-0.5">
                          {detail.scheme_code && <span>{detail.scheme_code} · </span>}
                          {LEVEL_LABELS_LOCAL[detail.apply_level] ?? detail.apply_level}
                          {detail.start_date && detail.end_date && (
                            <span> · {detail.start_date} to {detail.end_date}</span>
                          )}
                        </div>
                      )}
                      <div className="text-gray-500 mt-0.5">
                        {txn.benefit_type} · ₹{txn.benefit_value}
                      </div>
                      {detail?.remarks && (
                        <div className="text-gray-400 mt-0.5 italic">{detail.remarks}</div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}

            <button
              onClick={() => invoiceId && runSchemeCalculation(invoiceId)}
              disabled={!isEdit || calculatingSchemes}
              className="mt-3 w-full text-xs font-semibold text-indigo-600 hover:text-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {calculatingSchemes ? "Refreshing..." : "Re-check schemes"}
            </button>
          </div>
        </div>
      )}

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