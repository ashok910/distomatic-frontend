// // "use client"

// // import React, { useEffect, useMemo, useState } from "react"
// // import { api } from "../lib/api"
// // import {
// //   Plus,
// //   Pencil,
// //   Trash2,
// //   Search,
// //   X,
// //   Save,
// //   Loader2,
// //   CheckCircle2,
// //   AlertCircle,
// //   Info,
// //   FileText,
// //   Package,
// //   ClipboardList,
// //   ChevronLeft,
// //   ChevronRight,
// // } from "lucide-react"

// // /* ───────────────────────────────────────────── */
// // /* Types                                          */
// // /* ───────────────────────────────────────────── */

// // interface Product {
// //   id: number
// //   product: string
// //   code: string
// //   brand: string
// //   category_name: string
// // }

// // interface Customer {
// //   id: number
// //   name: string
// // }

// // interface SchemeOption {
// //   id: number
// //   scheme_name: string
// //   scheme_code?: string
// // }

// // interface ClaimState {
// //   claim_no: string
// //   customer_id: string
// //   scheme_id: string
// //   claim_date: string
// //   claim_type: string
// //   claim_value: string
// //   status: string
// //   remarks: string
// // }

// // interface ClaimItem {
// //   id: number
// //   product_id: string
// //   invoice_no: string
// //   qty: string
// //   amount: string
// //   remarks: string
// // }

// // // Shape returned by GET /claims/list
// // interface ClaimListItem {
// //   id: number
// //   claim_no: string
// //   customer_id: number
// //   customer_name: string
// //   scheme_id: number
// //   scheme_name: string
// //   claim_date: string
// //   claim_type: string
// //   claim_value: string
// //   status: string
// //   remarks: string
// //   item_count: number
// // }

// // // Shape returned by GET /claims/{id}  (full detail)
// // interface ClaimDetail {
// //   claim: ClaimState & { id: number }
// //   items: (Omit<ClaimItem, "id"> & { id: number })[]
// // }

// // interface FormErrors {
// //   customer_id?: string
// //   scheme_id?: string
// //   claim_type?: string
// //   claim_date?: string
// // }

// // /* ───────────────────────────────────────────── */
// // /* Constants                                      */
// // /* ───────────────────────────────────────────── */

// // const CLAIM_TYPE_LABELS: Record<string, string> = {
// //   SCHEME: "Scheme Claim",
// //   DAMAGE: "Damage Claim",
// //   SHORTAGE: "Shortage Claim",
// //   EXPIRY: "Expiry Claim",
// //   OTHER: "Other",
// // }

// // const STATUS_LABELS: Record<string, string> = {
// //   DRAFT: "Draft",
// //   APPROVED: "Approved",
// //   SETTLED: "Settled",
// //   REJECTED: "Rejected",
// // }

// // const STATUS_BADGE: Record<string, string> = {
// //   DRAFT: "bg-gray-100 text-gray-500 border border-gray-200",
// //   APPROVED: "bg-sky-50 text-sky-600 border border-sky-200",
// //   SETTLED: "bg-emerald-50 text-emerald-600 border border-emerald-200",
// //   REJECTED: "bg-red-50 text-red-600 border border-red-200",
// // }

// // const STATUS_FILTER_OPTIONS = ["all", "DRAFT", "APPROVED", "SETTLED", "REJECTED"] as const

// // const BLANK_CLAIM: ClaimState = {
// //   claim_no: "",
// //   customer_id: "",
// //   scheme_id: "",
// //   claim_date: "",
// //   claim_type: "",
// //   claim_value: "",
// //   status: "DRAFT",
// //   remarks: "",
// // }

// // const PAGE_SIZE = 10

// // /* ───────────────────────────────────────────── */
// // /* Validation                                     */
// // /* ───────────────────────────────────────────── */

// // function validate(claim: ClaimState): FormErrors {
// //   const e: FormErrors = {}
// //   if (!claim.customer_id) e.customer_id = "Customer is required"
// //   if (!claim.scheme_id) e.scheme_id = "Scheme is required"
// //   if (!claim.claim_type) e.claim_type = "Claim type is required"
// //   if (!claim.claim_date) e.claim_date = "Claim date is required"
// //   return e
// // }

// // /* ───────────────────────────────────────────── */
// // /* Shared style tokens (Tailwind class strings)   */
// // /* ───────────────────────────────────────────── */

// // const inputBase =
// //   "w-full px-3 py-2 text-sm border rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
// // const inputOk = `${inputBase} border-gray-200`
// // const inputErr = `${inputBase} border-red-300 focus:ring-red-500/20 focus:border-red-400`
// // const inputDisabled = `${inputBase} border-gray-200 text-gray-400 cursor-not-allowed`
// // const label = "block text-[11px] font-medium text-gray-500 uppercase tracking-wide mb-1.5"
// // const errText = "text-[11px] text-red-500 mt-1"
// // const card = "bg-white border border-gray-100 rounded-xl overflow-hidden"
// // const cardHeader = "flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-100"
// // const cardIconBox = "w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0"
// // const cardTitle = "text-sm font-semibold text-gray-900"
// // const btnPrimary =
// //   "inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
// // const btnSecondary =
// //   "inline-flex items-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"

// // /* ───────────────────────────────────────────── */
// // /* Component                                      */
// // /* ───────────────────────────────────────────── */

// // const ClaimMasterPage: React.FC = () => {
// //   // ── UI state ──────────────────────────────────
// //   const [showForm, setShowForm] = useState(false)
// //   const [saving, setSaving] = useState(false)
// //   const [detailLoading, setDetailLoading] = useState(false)
// //   const [editingId, setEditingId] = useState<number | null>(null)
// //   const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null)
// //   const [errors, setErrors] = useState<FormErrors>({})

// //   // ── Form state ────────────────────────────────
// //   const [claim, setClaim] = useState<ClaimState>(BLANK_CLAIM)
// //   const [items, setItems] = useState<ClaimItem[]>([])
// //   const [itemCounter, setItemCounter] = useState(1)

// //   // ── Grid state ────────────────────────────────
// //   const [claimList, setClaimList] = useState<ClaimListItem[]>([])
// //   const [listLoading, setListLoading] = useState(false)
// //   const [search, setSearch] = useState("")
// //   const [statusFilter, setStatusFilter] = useState<string>("all")
// //   const [page, setPage] = useState(1)

// //   // ── Lookups: products, customers, schemes ──────
// //   const [products, setProducts] = useState<Product[]>([])
// //   const [productsLoading, setProductsLoading] = useState(false)
// //   const [productsError, setProductsError] = useState<string | null>(null)

// //   const [customers, setCustomers] = useState<Customer[]>([])
// //   const [customersLoading, setCustomersLoading] = useState(false)
// //   const [customersError, setCustomersError] = useState<string | null>(null)

// //   const [schemeOptions, setSchemeOptions] = useState<SchemeOption[]>([])
// //   const [schemesLoading, setSchemesLoading] = useState(false)
// //   const [schemesError, setSchemesError] = useState<string | null>(null)

// //   /* ───────────────────────────────────────────── */
// //   /* API calls                                      */
// //   /* ───────────────────────────────────────────── */

// //   const fetchProducts = async () => {
// //     setProductsLoading(true)
// //     setProductsError(null)
// //     try {
// //       const res = await api.get("/products/")
// //       setProducts(Array.isArray(res.data) ? res.data : [])
// //     } catch (err) {
// //       console.error(err)
// //       setProductsError("Could not load products.")
// //     } finally {
// //       setProductsLoading(false)
// //     }
// //   }

// //   const fetchCustomers = async () => {
// //     setCustomersLoading(true)
// //     setCustomersError(null)
// //     try {
// //       const res = await api.get("/customers")
// //       setCustomers(Array.isArray(res.data) ? res.data : [])
// //     } catch (err) {
// //       console.error(err)
// //       setCustomersError("Could not load customers.")
// //     } finally {
// //       setCustomersLoading(false)
// //     }
// //   }

// //   const fetchSchemeOptions = async () => {
// //     setSchemesLoading(true)
// //     setSchemesError(null)
// //     try {
// //       const res = await api.get("/schemes")
// //       setSchemeOptions(Array.isArray(res.data) ? res.data : [])
// //     } catch (err) {
// //       console.error(err)
// //       setSchemesError("Could not load schemes.")
// //     } finally {
// //       setSchemesLoading(false)
// //     }
// //   }

// //   // GET /claims/list — flat list for grid. Falls back to GET /claims/.
// //   const fetchClaims = async () => {
// //     setListLoading(true)
// //     try {
// //       const res = await api.get("/claims/list")
// //       setClaimList(Array.isArray(res.data) ? res.data : [])
// //     } catch {
// //       try {
// //         const res2 = await api.get("/claims/")
// //         setClaimList(Array.isArray(res2.data) ? res2.data : [])
// //       } catch (err) {
// //         console.error("fetchClaims failed", err)
// //         showToast("Could not load claims list.", "error")
// //       }
// //     } finally {
// //       setListLoading(false)
// //     }
// //   }

// //   useEffect(() => {
// //     fetchProducts()
// //     fetchCustomers()
// //     fetchSchemeOptions()
// //     fetchClaims()
// //   }, [])

// //   /* ───────────────────────────────────────────── */
// //   /* Derived                                        */
// //   /* ───────────────────────────────────────────── */

// //   const totalClaims = claimList.length
// //   const draftCount = claimList.filter((c) => c.status === "DRAFT").length
// //   const approvedCount = claimList.filter((c) => c.status === "APPROVED").length
// //   const settledCount = claimList.filter((c) => c.status === "SETTLED").length

// //   const filteredClaims = useMemo(() => {
// //     const q = search.trim().toLowerCase()
// //     return claimList.filter((c) => {
// //       const matchSearch = !q || c.claim_no.toLowerCase().includes(q)
// //       const matchStatus = statusFilter === "all" || c.status === statusFilter
// //       return matchSearch && matchStatus
// //     })
// //   }, [claimList, search, statusFilter])

// //   useEffect(() => {
// //     setPage(1)
// //   }, [search, statusFilter])

// //   const totalPages = Math.max(1, Math.ceil(filteredClaims.length / PAGE_SIZE))
// //   const paginatedClaims = useMemo(
// //     () => filteredClaims.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
// //     [filteredClaims, page]
// //   )

// //   /* ───────────────────────────────────────────── */
// //   /* Helpers                                        */
// //   /* ───────────────────────────────────────────── */

// //   const setCl = (f: keyof ClaimState, v: string) => {
// //     setClaim((p) => ({ ...p, [f]: v }))
// //     setErrors((e) => ({ ...e, [f]: undefined }))
// //   }

// //   const showToast = (msg: string, type: "success" | "error" | "info" = "success") => {
// //     setToast({ msg, type })
// //     setTimeout(() => setToast(null), 3000)
// //   }

// //   /* ───────────────────────────────────────────── */
// //   /* Claim items                                    */
// //   /* ───────────────────────────────────────────── */

// //   const addItem = () => {
// //     setItems((p) => [...p, { id: itemCounter, product_id: "", invoice_no: "", qty: "", amount: "", remarks: "" }])
// //     setItemCounter((n) => n + 1)
// //   }
// //   const delItem = (id: number) => setItems((p) => p.filter((i) => i.id !== id))
// //   const updItem = (id: number, field: keyof ClaimItem, val: string) =>
// //     setItems((p) => p.map((i) => (i.id === id ? { ...i, [field]: val } : i)))

// //   /* ───────────────────────────────────────────── */
// //   /* Save  (POST /claims  or  PUT /claims/{id})     */
// //   /* ───────────────────────────────────────────── */

// //   const handleSave = async () => {
// //     const errs = validate(claim)
// //     if (Object.keys(errs).length) {
// //       setErrors(errs)
// //       showToast("Please fix the errors before saving.", "error")
// //       return
// //     }

// //     setSaving(true)
// //     try {
// //       const payload = {
// //         customer_id: claim.customer_id,
// //         scheme_id: claim.scheme_id,
// //         claim_date: claim.claim_date,
// //         claim_type: claim.claim_type,
// //         claim_value: claim.claim_value,
// //         remarks: claim.remarks,
// //         details: items.map(({ id: _id, ...rest }) => rest),
// //       }

// //       if (editingId !== null) {
// //         await api.put(`/claims/${editingId}`, payload)
// //         showToast(`Claim "${claim.claim_no || editingId}" updated!`)
// //       } else {
// //         await api.post("/claims", payload)
// //         showToast("Claim saved!")
// //       }

// //       await fetchClaims()
// //       handleCloseForm()
// //     } catch (err: unknown) {
// //       console.error(err)
// //       const msg =
// //         (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
// //         "Save failed. Please try again."
// //       showToast(msg, "error")
// //     } finally {
// //       setSaving(false)
// //     }
// //   }

// //   /* ───────────────────────────────────────────── */
// //   /* Edit  (GET /claims/{id})                       */
// //   /*                                                 */
// //   /* Same fix as the Scheme Master page: the form    */
// //   /* opens immediately using the grid row's data, so  */
// //   /* clicking Edit always changes the UI right away,  */
// //   /* even if the detail call is slow or fails. The    */
// //   /* full item list is filled in once it resolves.    */
// //   /* ───────────────────────────────────────────── */

// //   const handleEdit = (id: number) => {
// //     const listItem = claimList.find((c) => c.id === id)

// //     setClaim(
// //       listItem
// //         ? {
// //             claim_no: listItem.claim_no,
// //             customer_id: String(listItem.customer_id ?? ""),
// //             scheme_id: String(listItem.scheme_id ?? ""),
// //             claim_date: listItem.claim_date ?? "",
// //             claim_type: listItem.claim_type ?? "",
// //             claim_value: listItem.claim_value ?? "",
// //             status: listItem.status,
// //             remarks: listItem.remarks ?? "",
// //           }
// //         : BLANK_CLAIM
// //     )
// //     setItems([])
// //     setItemCounter(1)
// //     setErrors({})
// //     setEditingId(id)
// //     setShowForm(true)
// //     window.scrollTo({ top: 0, behavior: "smooth" })

// //     void loadClaimDetail(id, !!listItem)
// //   }

// //   const loadClaimDetail = async (id: number, hadListFallback: boolean) => {
// //     setDetailLoading(true)
// //     try {
// //       const res = await api.get<ClaimDetail>(`/claims/${id}`)
// //       const { claim: c, items: it } = res.data

// //       setClaim({
// //         claim_no: c.claim_no,
// //         customer_id: c.customer_id ? String(c.customer_id) : "",
// //         scheme_id: c.scheme_id ? String(c.scheme_id) : "",
// //         claim_date: c.claim_date ?? "",
// //         claim_type: c.claim_type ?? "",
// //         claim_value: c.claim_value ?? "",
// //         status: c.status,
// //         remarks: c.remarks ?? "",
// //       })

// //       const restored = (it ?? []).map((row, i) => ({
// //         id: i + 1,
// //         product_id: row.product_id ? String(row.product_id) : "",
// //         invoice_no: row.invoice_no ?? "",
// //         qty: String(row.qty ?? ""),
// //         amount: String(row.amount ?? ""),
// //         remarks: row.remarks ?? "",
// //       }))
// //       setItems(restored)
// //       setItemCounter(restored.length + 1)
// //     } catch (err) {
// //       console.error(err)
// //       showToast(
// //         hadListFallback
// //           ? "Loaded basic details only — claim items failed to load."
// //           : "Could not load claim details.",
// //         "error"
// //       )
// //     } finally {
// //       setDetailLoading(false)
// //     }
// //   }

// //   /* ───────────────────────────────────────────── */
// //   /* Delete  (DELETE /claims/{id})                  */
// //   /* ───────────────────────────────────────────── */

// //   const handleDelete = async (id: number) => {
// //     const c = claimList.find((x) => x.id === id)
// //     if (!c || !window.confirm(`Delete claim "${c.claim_no}"?`)) return
// //     try {
// //       await api.delete(`/claims/${id}`)
// //       showToast("Claim deleted.")
// //       if (editingId === id) handleCloseForm()
// //       await fetchClaims()
// //     } catch (err) {
// //       console.error(err)
// //       showToast("Delete failed.", "error")
// //     }
// //   }

// //   /* ───────────────────────────────────────────── */
// //   /* Form open / close / reset                      */
// //   /* ───────────────────────────────────────────── */

// //   const handleOpenForm = () => {
// //     handleReset()
// //     setShowForm(true)
// //     setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50)
// //   }

// //   const handleCloseForm = () => {
// //     setShowForm(false)
// //     setEditingId(null)
// //     handleReset()
// //   }

// //   const handleReset = () => {
// //     setClaim(BLANK_CLAIM)
// //     setItems([])
// //     setItemCounter(1)
// //     setErrors({})
// //   }

// //   /* ───────────────────────────────────────────── */
// //   /* Render                                         */
// //   /* ───────────────────────────────────────────── */

// //   return (
// //     <div className="min-h-screen bg-gray-50 p-6 space-y-5" style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}>
// //       {/* Toast */}
// //       {toast && (
// //         <div
// //           className={`fixed top-4 right-4 z-[9999] flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium shadow-lg border ${
// //             toast.type === "success"
// //               ? "bg-emerald-50 text-emerald-700 border-emerald-200"
// //               : toast.type === "error"
// //               ? "bg-red-50 text-red-700 border-red-200"
// //               : "bg-sky-50 text-sky-700 border-sky-200"
// //           }`}
// //         >
// //           {toast.type === "success" ? (
// //             <CheckCircle2 size={16} />
// //           ) : toast.type === "error" ? (
// //             <AlertCircle size={16} />
// //           ) : (
// //             <Info size={16} />
// //           )}
// //           {toast.msg}
// //         </div>
// //       )}

// //       {/* ── HEADER ── */}
// //       <div className="flex items-center justify-between">
// //         <div>
// //           <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">Claim Master</h1>
// //           <p className="text-sm text-gray-500 mt-0.5">Manage distributor claims</p>
// //         </div>
// //         {!showForm ? (
// //           <button onClick={handleOpenForm} className={btnPrimary}>
// //             <Plus size={15} />
// //             Add Claim
// //           </button>
// //         ) : (
// //           <button onClick={handleCloseForm} className={btnSecondary}>
// //             <X size={15} />
// //             Cancel
// //           </button>
// //         )}
// //       </div>

// //       {/* ── STAT CARDS ── */}
// //       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
// //         {[
// //           { label: "Total Claims", value: totalClaims, sub: "filed overall" },
// //           { label: "Draft Claims", value: draftCount, sub: "awaiting submission" },
// //           { label: "Approved Claims", value: approvedCount, sub: "pending settlement" },
// //           { label: "Settled Claims", value: settledCount, sub: "fully closed" },
// //         ].map((s) => (
// //           <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
// //             <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
// //             <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
// //             <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
// //           </div>
// //         ))}
// //       </div>

// //       {/* ══════════ FORM ══════════ */}
// //       {showForm && (
// //         <>
// //           {editingId !== null && (
// //             <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-sm text-amber-800">
// //               <Pencil size={14} />
// //               <span>
// //                 Editing: <strong>{claim.claim_no || "…"}</strong>
// //               </span>
// //               {detailLoading && (
// //                 <span className="flex items-center gap-1 text-xs text-amber-600 ml-1">
// //                   <Loader2 size={12} className="animate-spin" />
// //                   loading full details…
// //                 </span>
// //               )}
// //             </div>
// //           )}

// //           {/* ── CLAIM DETAILS ── */}
// //           <div className={card}>
// //             <div className={cardHeader}>
// //               <div className={cardIconBox}>
// //                 <FileText size={15} />
// //               </div>
// //               <span className={cardTitle}>Claim Details</span>
// //               <span className={`ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${STATUS_BADGE[claim.status] ?? STATUS_BADGE.DRAFT}`}>
// //                 {STATUS_LABELS[claim.status] ?? claim.status}
// //               </span>
// //             </div>
// //             <div className="p-5 space-y-4">
// //               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
// //                 <div>
// //                   <label className={label}>Claim No</label>
// //                   <input
// //                     className={inputDisabled}
// //                     type="text"
// //                     value={claim.claim_no}
// //                     placeholder="Auto-generated on save (e.g. CLM00001)"
// //                     disabled
// //                     readOnly
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className={label}>Customer *</label>
// //                   {customersLoading ? (
// //                     <select className={`${inputOk} text-gray-400`} disabled>
// //                       <option>Loading…</option>
// //                     </select>
// //                   ) : customersError ? (
// //                     <input
// //                       className={errors.customer_id ? inputErr : inputOk}
// //                       type="text"
// //                       value={claim.customer_id}
// //                       placeholder="Enter customer ID manually"
// //                       onChange={(e) => setCl("customer_id", e.target.value)}
// //                     />
// //                   ) : (
// //                     <select
// //                       className={errors.customer_id ? inputErr : inputOk}
// //                       value={claim.customer_id}
// //                       onChange={(e) => setCl("customer_id", e.target.value)}
// //                     >
// //                       <option value="">Select customer</option>
// //                       {customers.map((c) => (
// //                         <option key={c.id} value={String(c.id)}>
// //                           {c.name}
// //                         </option>
// //                       ))}
// //                     </select>
// //                   )}
// //                   {errors.customer_id && <div className={errText}>{errors.customer_id}</div>}
// //                 </div>

// //                 <div>
// //                   <label className={label}>Scheme *</label>
// //                   {schemesLoading ? (
// //                     <select className={`${inputOk} text-gray-400`} disabled>
// //                       <option>Loading…</option>
// //                     </select>
// //                   ) : schemesError ? (
// //                     <input
// //                       className={errors.scheme_id ? inputErr : inputOk}
// //                       type="text"
// //                       value={claim.scheme_id}
// //                       placeholder="Enter scheme ID manually"
// //                       onChange={(e) => setCl("scheme_id", e.target.value)}
// //                     />
// //                   ) : (
// //                     <select
// //                       className={errors.scheme_id ? inputErr : inputOk}
// //                       value={claim.scheme_id}
// //                       onChange={(e) => setCl("scheme_id", e.target.value)}
// //                     >
// //                       <option value="">Select scheme</option>
// //                       {schemeOptions.map((s) => (
// //                         <option key={s.id} value={String(s.id)}>
// //                           {s.scheme_name}
// //                         </option>
// //                       ))}
// //                     </select>
// //                   )}
// //                   {errors.scheme_id && <div className={errText}>{errors.scheme_id}</div>}
// //                 </div>
// //               </div>

// //               <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
// //                 <div>
// //                   <label className={label}>Claim Date *</label>
// //                   <input
// //                     className={errors.claim_date ? inputErr : inputOk}
// //                     type="date"
// //                     value={claim.claim_date}
// //                     onChange={(e) => setCl("claim_date", e.target.value)}
// //                   />
// //                   {errors.claim_date && <div className={errText}>{errors.claim_date}</div>}
// //                 </div>
// //                 <div>
// //                   <label className={label}>Claim Type *</label>
// //                   <select
// //                     className={errors.claim_type ? inputErr : inputOk}
// //                     value={claim.claim_type}
// //                     onChange={(e) => setCl("claim_type", e.target.value)}
// //                   >
// //                     <option value="">Select type</option>
// //                     {Object.entries(CLAIM_TYPE_LABELS).map(([val, lbl]) => (
// //                       <option key={val} value={val}>
// //                         {lbl}
// //                       </option>
// //                     ))}
// //                   </select>
// //                   {errors.claim_type && <div className={errText}>{errors.claim_type}</div>}
// //                 </div>
// //                 <div>
// //                   <label className={label}>Claim Value (₹)</label>
// //                   <input
// //                     className={inputOk}
// //                     type="number"
// //                     value={claim.claim_value}
// //                     placeholder="e.g. 2500"
// //                     min={0}
// //                     onChange={(e) => setCl("claim_value", e.target.value)}
// //                   />
// //                 </div>
// //                 <div>
// //                   <label className={label}>Status</label>
// //                   <select className={inputOk} value={claim.status} onChange={(e) => setCl("status", e.target.value)}>
// //                     {Object.entries(STATUS_LABELS).map(([val, lbl]) => (
// //                       <option key={val} value={val}>
// //                         {lbl}
// //                       </option>
// //                     ))}
// //                   </select>
// //                 </div>
// //               </div>

// //               <div>
// //                 <label className={label}>Remarks</label>
// //                 <textarea
// //                   className={`${inputOk} min-h-[64px] resize-y`}
// //                   value={claim.remarks}
// //                   placeholder="Optional notes..."
// //                   onChange={(e) => setCl("remarks", e.target.value)}
// //                 />
// //               </div>
// //             </div>
// //           </div>

// //           {/* ── CLAIM ITEMS ── */}
// //           <div className={card}>
// //             <div className={cardHeader}>
// //               <div className={cardIconBox}>
// //                 <Package size={15} />
// //               </div>
// //               <span className={cardTitle}>Claim Items</span>
// //               {items.length > 0 && (
// //                 <span className="ml-auto text-xs text-indigo-500 font-medium">
// //                   {items.length} item{items.length !== 1 ? "s" : ""}
// //                 </span>
// //               )}
// //             </div>
// //             <div className="p-5">
// //               <div className="overflow-x-auto border border-gray-100 rounded-lg">
// //                 <table className="w-full text-sm border-collapse min-w-[600px]">
// //                   <thead>
// //                     <tr className="bg-gray-50">
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left w-8">
// //                         #
// //                       </th>
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
// //                         Product
// //                       </th>
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
// //                         Invoice No
// //                       </th>
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
// //                         Qty
// //                       </th>
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
// //                         Amount
// //                       </th>
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
// //                         Remarks
// //                       </th>
// //                       <th className="px-3 py-2.5 w-9" />
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {items.length === 0 ? (
// //                       <tr>
// //                         <td colSpan={7} className="text-center py-7 text-gray-400 text-sm">
// //                           Click "Add item row" to add claim items
// //                         </td>
// //                       </tr>
// //                     ) : (
// //                       items.map((item, idx) => (
// //                         <tr key={item.id} className="border-t border-gray-100">
// //                           <td className="px-3 py-1.5 text-center text-gray-400 font-medium">{idx + 1}</td>
// //                           <td className="px-3 py-1.5">
// //                             {productsLoading ? (
// //                               <select
// //                                 className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-gray-50 text-gray-400"
// //                                 disabled
// //                               >
// //                                 <option>Loading…</option>
// //                               </select>
// //                             ) : productsError ? (
// //                               <input
// //                                 className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                                 type="text"
// //                                 value={item.product_id}
// //                                 placeholder="Product ID"
// //                                 onChange={(e) => updItem(item.id, "product_id", e.target.value)}
// //                               />
// //                             ) : (
// //                               <select
// //                                 className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                                 value={item.product_id}
// //                                 onChange={(e) => updItem(item.id, "product_id", e.target.value)}
// //                               >
// //                                 <option value="">Select product</option>
// //                                 {products.map((p) => (
// //                                   <option key={p.id} value={String(p.id)}>
// //                                     {p.code} - {p.product}
// //                                   </option>
// //                                 ))}
// //                               </select>
// //                             )}
// //                           </td>
// //                           <td className="px-3 py-1.5">
// //                             <input
// //                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                               type="text"
// //                               value={item.invoice_no}
// //                               placeholder="INV-1023"
// //                               onChange={(e) => updItem(item.id, "invoice_no", e.target.value)}
// //                             />
// //                           </td>
// //                           <td className="px-3 py-1.5">
// //                             <input
// //                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                               type="number"
// //                               value={item.qty}
// //                               placeholder="10"
// //                               onChange={(e) => updItem(item.id, "qty", e.target.value)}
// //                             />
// //                           </td>
// //                           <td className="px-3 py-1.5">
// //                             <input
// //                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                               type="number"
// //                               value={item.amount}
// //                               placeholder="500"
// //                               onChange={(e) => updItem(item.id, "amount", e.target.value)}
// //                             />
// //                           </td>
// //                           <td className="px-3 py-1.5">
// //                             <input
// //                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                               type="text"
// //                               value={item.remarks}
// //                               placeholder="Optional note"
// //                               onChange={(e) => updItem(item.id, "remarks", e.target.value)}
// //                             />
// //                           </td>
// //                           <td className="px-3 py-1.5 text-center">
// //                             <button
// //                               onClick={() => delItem(item.id)}
// //                               aria-label="Delete item"
// //                               className="w-7 h-7 inline-flex items-center justify-center rounded-md text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
// //                             >
// //                               <Trash2 size={13} />
// //                             </button>
// //                           </td>
// //                         </tr>
// //                       ))
// //                     )}
// //                   </tbody>
// //                 </table>
// //               </div>

// //               <button
// //                 onClick={addItem}
// //                 className="inline-flex items-center gap-1.5 mt-3 px-3 py-2 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-lg text-xs font-medium hover:bg-indigo-100 transition-colors"
// //               >
// //                 <Plus size={13} />
// //                 Add item row
// //               </button>
// //             </div>
// //           </div>

// //           {/* ── FOOTER ACTIONS ── */}
// //           <div className="flex gap-2.5 flex-wrap">
// //             <button onClick={handleSave} disabled={saving} className={btnPrimary}>
// //               {saving ? (
// //                 <>
// //                   <Loader2 size={15} className="animate-spin" />
// //                   Saving…
// //                 </>
// //               ) : (
// //                 <>
// //                   <Save size={15} />
// //                   {editingId !== null ? "Update Claim" : "Save Claim"}
// //                 </>
// //               )}
// //             </button>
// //             <button onClick={handleCloseForm} disabled={saving} className={btnSecondary}>
// //               <X size={15} />
// //               Cancel
// //             </button>
// //           </div>
// //         </>
// //       )}

// //       {/* ══════════ TOOLBAR ══════════ */}
// //       <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
// //         <div className="relative flex-1 min-w-[180px]">
// //           <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
// //           <input
// //             value={search}
// //             onChange={(e) => setSearch(e.target.value)}
// //             placeholder="Search claim no…"
// //             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
// //           />
// //         </div>

// //         <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 flex-wrap">
// //           {STATUS_FILTER_OPTIONS.map((s) => (
// //             <button
// //               key={s}
// //               onClick={() => setStatusFilter(s)}
// //               className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
// //                 statusFilter === s
// //                   ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
// //                   : "text-gray-500 hover:text-gray-700"
// //               }`}
// //             >
// //               {s === "all" ? "All" : STATUS_LABELS[s]}
// //             </button>
// //           ))}
// //         </div>

// //         {(search || statusFilter !== "all") && (
// //           <button
// //             onClick={() => {
// //               setSearch("")
// //               setStatusFilter("all")
// //             }}
// //             className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors px-2 py-1"
// //           >
// //             Clear filters
// //           </button>
// //         )}
// //       </div>

// //       {/* ══════════ EXISTING CLAIMS GRID ══════════ */}
// //       <div className={card}>
// //         <div className={cardHeader}>
// //           <div className={cardIconBox}>
// //             <ClipboardList size={15} />
// //           </div>
// //           <span className={cardTitle}>Existing Claims</span>
// //           <span className="ml-auto text-xs text-indigo-500 font-medium">
// //             {listLoading ? "Loading…" : `${filteredClaims.length} record${filteredClaims.length !== 1 ? "s" : ""}`}
// //           </span>
// //         </div>

// //         <div className="overflow-x-auto">
// //           <table className="w-full text-sm border-collapse">
// //             <thead>
// //               <tr className="bg-indigo-600">
// //                 {["Claim No", "Customer", "Scheme", "Claim Date", "Claim Value", "Status", "Actions"].map((h, i) => (
// //                   <th
// //                     key={h}
// //                     className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide ${
// //                       i === 6 ? "text-center" : "text-left"
// //                     }`}
// //                   >
// //                     {h}
// //                   </th>
// //                 ))}
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {listLoading ? (
// //                 <tr>
// //                   <td colSpan={7} className="text-center py-16 text-gray-400 text-sm">
// //                     <span className="inline-flex items-center gap-2">
// //                       <Loader2 size={15} className="animate-spin" />
// //                       Loading claims…
// //                     </span>
// //                   </td>
// //                 </tr>
// //               ) : paginatedClaims.length === 0 ? (
// //                 <tr>
// //                   <td colSpan={7} className="text-center py-16 text-gray-400 text-sm">
// //                     {claimList.length === 0 ? (
// //                       <>
// //                         No claims yet. Click <strong className="text-gray-500">+ Add Claim</strong> to create one.
// //                       </>
// //                     ) : (
// //                       "No claims match your filters."
// //                     )}
// //                   </td>
// //                 </tr>
// //               ) : (
// //                 paginatedClaims.map((c, idx) => (
// //                   <tr
// //                     key={c.id}
// //                     className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
// //                       editingId === c.id ? "bg-indigo-50/60" : idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
// //                     }`}
// //                   >
// //                     <td className="px-4 py-3 font-medium text-indigo-600">{c.claim_no || "—"}</td>
// //                     <td className="px-4 py-3 text-gray-700">{c.customer_name || "—"}</td>
// //                     <td className="px-4 py-3 text-gray-600">{c.scheme_name || "—"}</td>
// //                     <td className="px-4 py-3 text-gray-600">{c.claim_date || "—"}</td>
// //                     <td className="px-4 py-3 text-gray-600">{c.claim_value ? `₹${c.claim_value}` : "—"}</td>
// //                     <td className="px-4 py-3">
// //                       <span
// //                         className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
// //                           STATUS_BADGE[c.status] ?? STATUS_BADGE.DRAFT
// //                         }`}
// //                       >
// //                         {STATUS_LABELS[c.status] ?? c.status}
// //                       </span>
// //                     </td>
// //                     <td className="px-4 py-3">
// //                       <div className="flex items-center justify-center gap-1.5">
// //                         <button
// //                           onClick={() => handleEdit(c.id)}
// //                           className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
// //                           aria-label={`Edit ${c.claim_no}`}
// //                         >
// //                           <Pencil size={13} />
// //                         </button>
// //                         <button
// //                           onClick={() => handleDelete(c.id)}
// //                           className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
// //                           aria-label={`Delete ${c.claim_no}`}
// //                         >
// //                           <Trash2 size={13} />
// //                         </button>
// //                       </div>
// //                     </td>
// //                   </tr>
// //                 ))
// //               )}
// //             </tbody>
// //           </table>
// //         </div>

// //         {/* ── FOOTER / PAGINATION ── */}
// //         {!listLoading && filteredClaims.length > 0 && (
// //           <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
// //             <p className="text-xs text-gray-400">
// //               Showing{" "}
// //               <span className="font-medium text-gray-600">
// //                 {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredClaims.length)}
// //               </span>{" "}
// //               of <span className="font-medium text-gray-600">{filteredClaims.length}</span> claim
// //               {filteredClaims.length !== 1 ? "s" : ""}
// //               {filteredClaims.length !== claimList.length && (
// //                 <span className="text-gray-400"> (filtered from {claimList.length})</span>
// //               )}
// //             </p>

// //             <div className="flex items-center gap-1">
// //               <button
// //                 onClick={() => setPage((p) => Math.max(1, p - 1))}
// //                 disabled={page === 1}
// //                 className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
// //                 aria-label="Previous page"
// //               >
// //                 <ChevronLeft size={14} />
// //               </button>

// //               {Array.from({ length: totalPages }, (_, i) => i + 1)
// //                 .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
// //                 .reduce<(number | "…")[]>((acc, p, i, arr) => {
// //                   if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("…")
// //                   acc.push(p)
// //                   return acc
// //                 }, [])
// //                 .map((p, i) =>
// //                   p === "…" ? (
// //                     <span key={`ellipsis-${i}`} className="w-7 h-7 flex items-center justify-center text-xs text-gray-400">
// //                       …
// //                     </span>
// //                   ) : (
// //                     <button
// //                       key={p}
// //                       onClick={() => setPage(p as number)}
// //                       className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
// //                         page === p
// //                           ? "bg-indigo-600 text-white border border-indigo-600"
// //                           : "border border-gray-200 text-gray-500 hover:bg-gray-50"
// //                       }`}
// //                     >
// //                       {p}
// //                     </button>
// //                   )
// //                 )}

// //               <button
// //                 onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
// //                 disabled={page === totalPages}
// //                 className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
// //                 aria-label="Next page"
// //               >
// //                 <ChevronRight size={14} />
// //               </button>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   )
// // }

// // export default ClaimMasterPage













// // "use client"

// // import React, { useEffect, useMemo, useState } from "react"
// // import { useNavigate } from "react-router-dom"
// // import { api } from "../lib/api"
// // import {
// //   Plus,
// //   Pencil,
// //   Trash2,
// //   Search,
// //   X,
// //   Save,
// //   Loader2,
// //   CheckCircle2,
// //   AlertCircle,
// //   Info,
// //   FileText,
// //   Package,
// //   ClipboardList,
// //   ChevronLeft,
// //   ChevronRight,
// // } from "lucide-react"

// // /* ───────────────────────────────────────────── */
// // /* Types                                          */
// // /* ───────────────────────────────────────────── */

// // interface Product {
// //   id: number
// //   product: string
// //   code: string
// //   brand: string
// //   category_name: string
// // }

// // interface Customer {
// //   id: number
// //   name: string
// // }

// // interface SchemeOption {
// //   id: number
// //   scheme_name: string
// //   scheme_code?: string
// // }

// // interface ClaimState {
// //   claim_no: string
// //   customer_id: string
// //   scheme_id: string
// //   claim_date: string
// //   claim_type: string
// //   claim_value: string
// //   status: string
// //   remarks: string
// // }

// // interface ClaimItem {
// //   id: number
// //   product_id: string
// //   invoice_no: string
// //   qty: string
// //   amount: string
// //   remarks: string
// // }

// // // Shape returned by GET /claims/list
// // interface ClaimListItem {
// //   id: number
// //   claim_no: string
// //   customer_id: number
// //   customer_name: string
// //   scheme_id: number
// //   scheme_name: string
// //   claim_date: string
// //   claim_type: string
// //   claim_value: string
// //   status: string
// //   remarks: string
// //   item_count: number
// // }

// // // Shape returned by GET /claims/{id}  (full detail)
// // interface ClaimDetail {
// //   claim: ClaimState & { id: number }
// //   items: (Omit<ClaimItem, "id"> & { id: number })[]
// // }

// // interface FormErrors {
// //   customer_id?: string
// //   scheme_id?: string
// //   claim_type?: string
// //   claim_date?: string
// //   items?: string
// // }

// // /* ───────────────────────────────────────────── */
// // /* Constants                                      */
// // /* ───────────────────────────────────────────── */

// // const CLAIM_TYPE_LABELS: Record<string, string> = {
// //   SCHEME: "Scheme Claim",
// //   DAMAGE: "Damage Claim",
// //   SHORTAGE: "Shortage Claim",
// //   EXPIRY: "Expiry Claim",
// //   OTHER: "Other",
// // }

// // // [CHANGE 2] Added SUBMITTED status
// // const STATUS_LABELS: Record<string, string> = {
// //   DRAFT: "Draft",
// //   SUBMITTED: "Submitted",
// //   APPROVED: "Approved",
// //   SETTLED: "Settled",
// //   REJECTED: "Rejected",
// // }

// // // [CHANGE 2] Added SUBMITTED badge style
// // const STATUS_BADGE: Record<string, string> = {
// //   DRAFT: "bg-gray-100 text-gray-500 border border-gray-200",
// //   SUBMITTED: "bg-amber-50 text-amber-600 border border-amber-200",
// //   APPROVED: "bg-sky-50 text-sky-600 border border-sky-200",
// //   SETTLED: "bg-emerald-50 text-emerald-600 border border-emerald-200",
// //   REJECTED: "bg-red-50 text-red-600 border border-red-200",
// // }

// // // [CHANGE 2] Added SUBMITTED to filter options
// // const STATUS_FILTER_OPTIONS = ["all", "DRAFT", "SUBMITTED", "APPROVED", "SETTLED", "REJECTED"] as const

// // const BLANK_CLAIM: ClaimState = {
// //   claim_no: "",
// //   customer_id: "",
// //   scheme_id: "",
// //   claim_date: "",
// //   claim_type: "",
// //   claim_value: "",
// //   status: "DRAFT",
// //   remarks: "",
// // }

// // const PAGE_SIZE = 10

// // /* ───────────────────────────────────────────── */
// // /* Validation                                     */
// // /* ───────────────────────────────────────────── */

// // function validate(claim: ClaimState, items: ClaimItem[]): FormErrors {
// //   const e: FormErrors = {}
// //   if (!claim.customer_id) e.customer_id = "Customer is required"
// //   if (!claim.scheme_id) e.scheme_id = "Scheme is required"
// //   if (!claim.claim_type) e.claim_type = "Claim type is required"
// //   if (!claim.claim_date) e.claim_date = "Claim date is required"
// //   // [CHANGE 8] Validate at least one item exists
// //   if (items.length === 0) e.items = "Add at least one item"
// //   return e
// // }

// // /* ───────────────────────────────────────────── */
// // /* Shared style tokens (Tailwind class strings)   */
// // /* ───────────────────────────────────────────── */

// // const inputBase =
// //   "w-full px-3 py-2 text-sm border rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
// // const inputOk = `${inputBase} border-gray-200`
// // const inputErr = `${inputBase} border-red-300 focus:ring-red-500/20 focus:border-red-400`
// // const inputDisabled = `${inputBase} border-gray-200 text-gray-400 cursor-not-allowed`
// // const label = "block text-[11px] font-medium text-gray-500 uppercase tracking-wide mb-1.5"
// // const errText = "text-[11px] text-red-500 mt-1"
// // const card = "bg-white border border-gray-100 rounded-xl overflow-hidden"
// // const cardHeader = "flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-100"
// // const cardIconBox = "w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0"
// // const cardTitle = "text-sm font-semibold text-gray-900"
// // const btnPrimary =
// //   "inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
// // const btnSecondary =
// //   "inline-flex items-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"

// // /* ───────────────────────────────────────────── */
// // /* Component                                      */
// // /* ───────────────────────────────────────────── */

// // const ClaimMasterPage: React.FC = () => {
// //   const navigate = useNavigate()

// //   // ── UI state ──────────────────────────────────
// //   const [showForm, setShowForm] = useState(false)
// //   const [saving, setSaving] = useState(false)
// //   const [detailLoading, setDetailLoading] = useState(false)
// //   const [editingId, setEditingId] = useState<number | null>(null)
// //   const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null)
// //   const [errors, setErrors] = useState<FormErrors>({})

// //   // ── Form state ────────────────────────────────
// //   const [claim, setClaim] = useState<ClaimState>(BLANK_CLAIM)
// //   const [items, setItems] = useState<ClaimItem[]>([])
// //   const [itemCounter, setItemCounter] = useState(1)

// //   // ── Grid state ────────────────────────────────
// //   const [claimList, setClaimList] = useState<ClaimListItem[]>([])
// //   const [listLoading, setListLoading] = useState(false)
// //   const [search, setSearch] = useState("")
// //   const [statusFilter, setStatusFilter] = useState<string>("all")
// //   const [page, setPage] = useState(1)

// //   // ── Lookups: products, customers, schemes ──────
// //   const [products, setProducts] = useState<Product[]>([])
// //   const [productsLoading, setProductsLoading] = useState(false)
// //   const [productsError, setProductsError] = useState<string | null>(null)

// //   const [customers, setCustomers] = useState<Customer[]>([])
// //   const [customersLoading, setCustomersLoading] = useState(false)
// //   const [customersError, setCustomersError] = useState<string | null>(null)

// //   const [schemeOptions, setSchemeOptions] = useState<SchemeOption[]>([])
// //   const [schemesLoading, setSchemesLoading] = useState(false)
// //   const [schemesError, setSchemesError] = useState<string | null>(null)

// //   /* ───────────────────────────────────────────── */
// //   /* API calls                                      */
// //   /* ───────────────────────────────────────────── */

// //   const fetchProducts = async () => {
// //     setProductsLoading(true)
// //     setProductsError(null)
// //     try {
// //       const res = await api.get("/products/")
// //       setProducts(Array.isArray(res.data) ? res.data : [])
// //     } catch (err) {
// //       console.error(err)
// //       setProductsError("Could not load products.")
// //     } finally {
// //       setProductsLoading(false)
// //     }
// //   }

// //   // [CHANGE 6] Fixed trailing slash for customers API
// //   const fetchCustomers = async () => {
// //     setCustomersLoading(true)
// //     setCustomersError(null)
// //     try {
// //       const res = await api.get("/customers/")
// //       setCustomers(Array.isArray(res.data) ? res.data : [])
// //     } catch (err) {
// //       console.error(err)
// //       setCustomersError("Could not load customers.")
// //     } finally {
// //       setCustomersLoading(false)
// //     }
// //   }

// //   // [CHANGE 7] Fixed trailing slash for schemes API
// //   const fetchSchemeOptions = async () => {
// //     setSchemesLoading(true)
// //     setSchemesError(null)
// //     try {
// //       const res = await api.get("/schemes/")
// //       setSchemeOptions(Array.isArray(res.data) ? res.data : [])
// //     } catch (err) {
// //       console.error(err)
// //       setSchemesError("Could not load schemes.")
// //     } finally {
// //       setSchemesLoading(false)
// //     }
// //   }

// //   // GET /claims/list — flat list for grid. Falls back to GET /claims/.
// //   const fetchClaims = async () => {
// //     setListLoading(true)
// //     try {
// //       const res = await api.get("/claims/list")
// //       setClaimList(Array.isArray(res.data) ? res.data : [])
// //     } catch {
// //       try {
// //         const res2 = await api.get("/claims/")
// //         setClaimList(Array.isArray(res2.data) ? res2.data : [])
// //       } catch (err) {
// //         console.error("fetchClaims failed", err)
// //         showToast("Could not load claims list.", "error")
// //       }
// //     } finally {
// //       setListLoading(false)
// //     }
// //   }

// //   useEffect(() => {
// //     fetchProducts()
// //     fetchCustomers()
// //     fetchSchemeOptions()
// //     fetchClaims()
// //   }, [])

// //   /* ───────────────────────────────────────────── */
// //   /* Derived                                        */
// //   /* ───────────────────────────────────────────── */

// //   const totalClaims = claimList.length
// //   const draftCount = claimList.filter((c) => c.status === "DRAFT").length
// //   const approvedCount = claimList.filter((c) => c.status === "APPROVED").length
// //   const settledCount = claimList.filter((c) => c.status === "SETTLED").length

// //   // [CHANGE 9] Auto-calculate claim value from items
// //   const totalValue = useMemo(
// //     () => items.reduce((sum, item) => sum + Number(item.amount || 0), 0),
// //     [items]
// //   )

// //   const filteredClaims = useMemo(() => {
// //     const q = search.trim().toLowerCase()
// //     return claimList.filter((c) => {
// //       const matchSearch = !q || c.claim_no.toLowerCase().includes(q)
// //       const matchStatus = statusFilter === "all" || c.status === statusFilter
// //       return matchSearch && matchStatus
// //     })
// //   }, [claimList, search, statusFilter])

// //   useEffect(() => {
// //     setPage(1)
// //   }, [search, statusFilter])

// //   const totalPages = Math.max(1, Math.ceil(filteredClaims.length / PAGE_SIZE))
// //   const paginatedClaims = useMemo(
// //     () => filteredClaims.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
// //     [filteredClaims, page]
// //   )

// //   /* ───────────────────────────────────────────── */
// //   /* Helpers                                        */
// //   /* ───────────────────────────────────────────── */

// //   const setCl = (f: keyof ClaimState, v: string) => {
// //     setClaim((p) => ({ ...p, [f]: v }))
// //     setErrors((e) => ({ ...e, [f]: undefined }))
// //   }

// //   const showToast = (msg: string, type: "success" | "error" | "info" = "success") => {
// //     setToast({ msg, type })
// //     setTimeout(() => setToast(null), 3000)
// //   }

// //   /* ───────────────────────────────────────────── */
// //   /* Claim items                                    */
// //   /* ───────────────────────────────────────────── */

// //   const addItem = () => {
// //     setItems((p) => [...p, { id: itemCounter, product_id: "", invoice_no: "", qty: "", amount: "", remarks: "" }])
// //     setItemCounter((n) => n + 1)
// //     // Clear items error when user adds a row
// //     setErrors((e) => ({ ...e, items: undefined }))
// //   }
// //   const delItem = (id: number) => setItems((p) => p.filter((i) => i.id !== id))
// //   const updItem = (id: number, field: keyof ClaimItem, val: string) =>
// //     setItems((p) => p.map((i) => (i.id === id ? { ...i, [field]: val } : i)))

// //   /* ───────────────────────────────────────────── */
// //   /* Save  (POST /claims  or  PUT /claims/{id})     */
// //   /* ───────────────────────────────────────────── */

// //   const handleSave = async () => {
// //     // [CHANGE 8] Pass items into validate for item-count check
// //     const errs = validate(claim, items)
// //     if (Object.keys(errs).length) {
// //       setErrors(errs)
// //       showToast("Please fix the errors before saving.", "error")
// //       return
// //     }

// //     setSaving(true)
// //     try {
// //       const payload = {
// //         customer_id: Number(claim.customer_id),
// //         scheme_id: claim.scheme_id ? Number(claim.scheme_id) : null,
// //         claim_date: claim.claim_date,
// //         claim_type: claim.claim_type,
// //         claim_value: totalValue,
// //         remarks: claim.remarks,
      
// //         details: items
// //           .filter(
// //             (item) =>
// //               item.product_id ||
// //               item.invoice_no ||
// //               item.qty ||
// //               item.amount ||
// //               item.remarks
// //           )
// //           .map(({ id: _id, ...item }) => ({
// //             product_id: item.product_id ? Number(item.product_id) : null,
// //             invoice_no: item.invoice_no || null,
// //             qty: item.qty ? Number(item.qty) : null,
// //             amount: item.amount ? Number(item.amount) : null,
// //             remarks: item.remarks || null,
// //           })),
// //       }

// //       if (editingId !== null) {
// //         await api.put(`/claims/${editingId}`, payload)
// //         showToast(`Claim "${claim.claim_no || editingId}" updated!`)
// //       } else {
// //         console.log(payload)
// //         await api.post("/claims", payload)
// //         showToast("Claim saved!")
// //       }

// //       await fetchClaims()
// //       handleCloseForm()
// //     } catch (err: unknown) {
// //       console.error(err)
// //       const msg =
// //         (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
// //         "Save failed. Please try again."
// //       showToast(msg, "error")
// //     } finally {
// //       setSaving(false)
// //     }
// //   }

// //   /* ───────────────────────────────────────────── */
// //   /* Edit  (GET /claims/{id})                       */
// //   /* ───────────────────────────────────────────── */

// //   const handleEdit = (id: number) => {
// //     const listItem = claimList.find((c) => c.id === id)

// //     setClaim(
// //       listItem
// //         ? {
// //             claim_no: listItem.claim_no,
// //             customer_id: String(listItem.customer_id ?? ""),
// //             scheme_id: String(listItem.scheme_id ?? ""),
// //             claim_date: listItem.claim_date ?? "",
// //             claim_type: listItem.claim_type ?? "",
// //             claim_value: listItem.claim_value ?? "",
// //             status: listItem.status,
// //             remarks: listItem.remarks ?? "",
// //           }
// //         : BLANK_CLAIM
// //     )
// //     setItems([])
// //     setItemCounter(1)
// //     setErrors({})
// //     setEditingId(id)
// //     setShowForm(true)
// //     window.scrollTo({ top: 0, behavior: "smooth" })

// //     void loadClaimDetail(id, !!listItem)
// //   }

// //   const loadClaimDetail = async (id: number, hadListFallback: boolean) => {
// //     setDetailLoading(true)
// //     try {
// //       const res = await api.get<ClaimDetail>(`/claims/${id}`)
// //       const { claim: c, items: it } = res.data

// //       setClaim({
// //         claim_no: c.claim_no,
// //         customer_id: c.customer_id ? String(c.customer_id) : "",
// //         scheme_id: c.scheme_id ? String(c.scheme_id) : "",
// //         claim_date: c.claim_date ?? "",
// //         claim_type: c.claim_type ?? "",
// //         claim_value: c.claim_value ?? "",
// //         status: c.status,
// //         remarks: c.remarks ?? "",
// //       })

// //       const restored = (it ?? []).map((row, i) => ({
// //         id: i + 1,
// //         product_id: row.product_id ? String(row.product_id) : "",
// //         invoice_no: row.invoice_no ?? "",
// //         qty: String(row.qty ?? ""),
// //         amount: String(row.amount ?? ""),
// //         remarks: row.remarks ?? "",
// //       }))
// //       setItems(restored)
// //       setItemCounter(restored.length + 1)
// //     } catch (err) {
// //       console.error(err)
// //       showToast(
// //         hadListFallback
// //           ? "Loaded basic details only — claim items failed to load."
// //           : "Could not load claim details.",
// //         "error"
// //       )
// //     } finally {
// //       setDetailLoading(false)
// //     }
// //   }

// //   /* ───────────────────────────────────────────── */
// //   /* Delete  (DELETE /claims/{id})                  */
// //   /* ───────────────────────────────────────────── */

// //   const handleDelete = async (id: number) => {
// //     const c = claimList.find((x) => x.id === id)
// //     if (!c || !window.confirm(`Delete claim "${c.claim_no}"?`)) return
// //     try {
// //       await api.delete(`/claims/${id}`)
// //       showToast("Claim deleted.")
// //       if (editingId === id) handleCloseForm()
// //       await fetchClaims()
// //     } catch (err) {
// //       console.error(err)
// //       showToast("Delete failed.", "error")
// //     }
// //   }

// //   /* ───────────────────────────────────────────── */
// //   /* Form open / close / reset                      */
// //   /* ───────────────────────────────────────────── */

// //   const handleOpenForm = () => {
// //     handleReset()
// //     setShowForm(true)
// //     setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50)
// //   }

// //   const handleCloseForm = () => {
// //     setShowForm(false)
// //     setEditingId(null)
// //     handleReset()
// //   }

// //   const handleReset = () => {
// //     setClaim(BLANK_CLAIM)
// //     setItems([])
// //     setItemCounter(1)
// //     setErrors({})
// //   }

// //   /* ───────────────────────────────────────────── */
// //   /* Render                                         */
// //   /* ───────────────────────────────────────────── */

// //   return (
// //     <div className="min-h-screen bg-gray-50 p-6 space-y-5" style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}>
// //       {/* Toast */}
// //       {toast && (
// //         <div
// //           className={`fixed top-4 right-4 z-[9999] flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium shadow-lg border ${
// //             toast.type === "success"
// //               ? "bg-emerald-50 text-emerald-700 border-emerald-200"
// //               : toast.type === "error"
// //               ? "bg-red-50 text-red-700 border-red-200"
// //               : "bg-sky-50 text-sky-700 border-sky-200"
// //           }`}
// //         >
// //           {toast.type === "success" ? (
// //             <CheckCircle2 size={16} />
// //           ) : toast.type === "error" ? (
// //             <AlertCircle size={16} />
// //           ) : (
// //             <Info size={16} />
// //           )}
// //           {toast.msg}
// //         </div>
// //       )}

// //       {/* ── HEADER ── */}
// //       <div className="flex items-center justify-between">
// //         <div>
// //           <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">Claim Master</h1>
// //           <p className="text-sm text-gray-500 mt-0.5">Manage distributor claims</p>
// //         </div>
// //         {!showForm ? (
// //           <button onClick={handleOpenForm} className={btnPrimary}>
// //             <Plus size={15} />
// //             Add Claim
// //           </button>
// //         ) : (
// //           <button onClick={handleCloseForm} className={btnSecondary}>
// //             <X size={15} />
// //             Cancel
// //           </button>
// //         )}
// //       </div>

// //       {/* ── STAT CARDS ── */}
// //       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
// //         {[
// //           { label: "Total Claims", value: totalClaims, sub: "filed overall" },
// //           { label: "Draft Claims", value: draftCount, sub: "awaiting submission" },
// //           { label: "Approved Claims", value: approvedCount, sub: "pending settlement" },
// //           { label: "Settled Claims", value: settledCount, sub: "fully closed" },
// //         ].map((s) => (
// //           <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
// //             <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
// //             <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
// //             <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
// //           </div>
// //         ))}
// //       </div>

// //       {/* ══════════ FORM ══════════ */}
// //       {showForm && (
// //         <>
// //           {editingId !== null && (
// //             <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-sm text-amber-800">
// //               <Pencil size={14} />
// //               <span>
// //                 Editing: <strong>{claim.claim_no || "…"}</strong>
// //               </span>
// //               {detailLoading && (
// //                 <span className="flex items-center gap-1 text-xs text-amber-600 ml-1">
// //                   <Loader2 size={12} className="animate-spin" />
// //                   loading full details…
// //                 </span>
// //               )}
// //             </div>
// //           )}

// //           {/* ── CLAIM DETAILS ── */}
// //           <div className={card}>
// //             <div className={cardHeader}>
// //               <div className={cardIconBox}>
// //                 <FileText size={15} />
// //               </div>
// //               <span className={cardTitle}>Claim Details</span>
// //               {/* [CHANGE 1] Show status as read-only badge, not editable dropdown */}
// //               <span
// //                 className={`ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
// //                   STATUS_BADGE[claim.status] ?? STATUS_BADGE.DRAFT
// //                 }`}
// //               >
// //                 {STATUS_LABELS[claim.status] ?? claim.status}
// //               </span>
// //             </div>
// //             <div className="p-5 space-y-4">
// //               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
// //                 <div>
// //                   <label className={label}>Claim No</label>
// //                   <input
// //                     className={inputDisabled}
// //                     type="text"
// //                     value={claim.claim_no}
// //                     placeholder="Auto-generated on save (e.g. CLM00001)"
// //                     disabled
// //                     readOnly
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className={label}>Customer *</label>
// //                   {customersLoading ? (
// //                     <select className={`${inputOk} text-gray-400`} disabled>
// //                       <option>Loading…</option>
// //                     </select>
// //                   ) : customersError ? (
// //                     <input
// //                       className={errors.customer_id ? inputErr : inputOk}
// //                       type="text"
// //                       value={claim.customer_id}
// //                       placeholder="Enter customer ID manually"
// //                       onChange={(e) => setCl("customer_id", e.target.value)}
// //                     />
// //                   ) : (
// //                     <select
// //                       className={errors.customer_id ? inputErr : inputOk}
// //                       value={claim.customer_id}
// //                       onChange={(e) => setCl("customer_id", e.target.value)}
// //                     >
// //                       <option value="">Select customer</option>
// //                       {customers.map((c) => (
// //                         <option key={c.id} value={String(c.id)}>
// //                           {c.name}
// //                         </option>
// //                       ))}
// //                     </select>
// //                   )}
// //                   {errors.customer_id && <div className={errText}>{errors.customer_id}</div>}
// //                 </div>

// //                 <div>
// //                   <label className={label}>Scheme *</label>
// //                   {schemesLoading ? (
// //                     <select className={`${inputOk} text-gray-400`} disabled>
// //                       <option>Loading…</option>
// //                     </select>
// //                   ) : schemesError ? (
// //                     <input
// //                       className={errors.scheme_id ? inputErr : inputOk}
// //                       type="text"
// //                       value={claim.scheme_id}
// //                       placeholder="Enter scheme ID manually"
// //                       onChange={(e) => setCl("scheme_id", e.target.value)}
// //                     />
// //                   ) : (
// //                     <select
// //                       className={errors.scheme_id ? inputErr : inputOk}
// //                       value={claim.scheme_id}
// //                       onChange={(e) => setCl("scheme_id", e.target.value)}
// //                     >
// //                       <option value="">Select scheme</option>
// //                       {schemeOptions.map((s) => (
// //                         <option key={s.id} value={String(s.id)}>
// //                           {s.scheme_name}
// //                         </option>
// //                       ))}
// //                     </select>
// //                   )}
// //                   {errors.scheme_id && <div className={errText}>{errors.scheme_id}</div>}
// //                 </div>
// //               </div>

// //               <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
// //                 <div>
// //                   <label className={label}>Claim Date *</label>
// //                   <input
// //                     className={errors.claim_date ? inputErr : inputOk}
// //                     type="date"
// //                     value={claim.claim_date}
// //                     onChange={(e) => setCl("claim_date", e.target.value)}
// //                   />
// //                   {errors.claim_date && <div className={errText}>{errors.claim_date}</div>}
// //                 </div>

// //                 <div>
// //                   <label className={label}>Claim Type *</label>
// //                   <select
// //                     className={errors.claim_type ? inputErr : inputOk}
// //                     value={claim.claim_type}
// //                     onChange={(e) => setCl("claim_type", e.target.value)}
// //                   >
// //                     <option value="">Select type</option>
// //                     {Object.entries(CLAIM_TYPE_LABELS).map(([val, lbl]) => (
// //                       <option key={val} value={val}>
// //                         {lbl}
// //                       </option>
// //                     ))}
// //                   </select>
// //                   {errors.claim_type && <div className={errText}>{errors.claim_type}</div>}
// //                 </div>

// //                 {/* [CHANGE 9] Auto-calculated Claim Value — read-only */}
// //                 <div>
// //                   <label className={label}>Claim Value (₹)</label>
// //                   <input
// //                     className={inputDisabled}
// //                     type="text"
// //                     value={totalValue > 0 ? `₹${totalValue.toLocaleString("en-IN")}` : ""}
// //                     placeholder="Auto-calculated from items"
// //                     disabled
// //                     readOnly
// //                   />
// //                 </div>

// //                 {/* [CHANGE 1] Status removed as editable field — shown as read-only */}
// //                 <div>
// //                   <label className={label}>Status</label>
// //                   <input
// //                     className={inputDisabled}
// //                     type="text"
// //                     value={STATUS_LABELS[claim.status] ?? claim.status}
// //                     disabled
// //                     readOnly
// //                   />
// //                 </div>
// //               </div>

// //               <div>
// //                 <label className={label}>Remarks</label>
// //                 <textarea
// //                   className={`${inputOk} min-h-[64px] resize-y`}
// //                   value={claim.remarks}
// //                   placeholder="Optional notes..."
// //                   onChange={(e) => setCl("remarks", e.target.value)}
// //                 />
// //               </div>
// //             </div>
// //           </div>

// //           {/* ── CLAIM ITEMS ── */}
// //           <div className={card}>
// //             <div className={cardHeader}>
// //               <div className={cardIconBox}>
// //                 <Package size={15} />
// //               </div>
// //               <span className={cardTitle}>Claim Items</span>
// //               {items.length > 0 && (
// //                 <span className="ml-auto text-xs text-indigo-500 font-medium">
// //                   {items.length} item{items.length !== 1 ? "s" : ""}
// //                 </span>
// //               )}
// //             </div>
// //             <div className="p-5">
// //               <div className="overflow-x-auto border border-gray-100 rounded-lg">
// //                 <table className="w-full text-sm border-collapse min-w-[600px]">
// //                   <thead>
// //                     <tr className="bg-gray-50">
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left w-8">
// //                         #
// //                       </th>
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
// //                         Product
// //                       </th>
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
// //                         Invoice No
// //                       </th>
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
// //                         Qty
// //                       </th>
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
// //                         Amount
// //                       </th>
// //                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
// //                         Remarks
// //                       </th>
// //                       <th className="px-3 py-2.5 w-9" />
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {items.length === 0 ? (
// //                       <tr>
// //                         <td colSpan={7} className="text-center py-7 text-gray-400 text-sm">
// //                           Click "Add item row" to add claim items
// //                         </td>
// //                       </tr>
// //                     ) : (
// //                       items.map((item, idx) => (
// //                         <tr key={item.id} className="border-t border-gray-100">
// //                           <td className="px-3 py-1.5 text-center text-gray-400 font-medium">{idx + 1}</td>
// //                           <td className="px-3 py-1.5">
// //                             {productsLoading ? (
// //                               <select
// //                                 className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-gray-50 text-gray-400"
// //                                 disabled
// //                               >
// //                                 <option>Loading…</option>
// //                               </select>
// //                             ) : productsError ? (
// //                               <input
// //                                 className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                                 type="text"
// //                                 value={item.product_id}
// //                                 placeholder="Product ID"
// //                                 onChange={(e) => updItem(item.id, "product_id", e.target.value)}
// //                               />
// //                             ) : (
// //                               <select
// //                                 className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                                 value={item.product_id}
// //                                 onChange={(e) => updItem(item.id, "product_id", e.target.value)}
// //                               >
// //                                 <option value="">Select product</option>
// //                                 {products.map((p) => (
// //                                   <option key={p.id} value={String(p.id)}>
// //                                     {p.code} - {p.product}
// //                                   </option>
// //                                 ))}
// //                               </select>
// //                             )}
// //                           </td>
// //                           <td className="px-3 py-1.5">
// //                             <input
// //                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                               type="text"
// //                               value={item.invoice_no}
// //                               placeholder="INV-1023"
// //                               onChange={(e) => updItem(item.id, "invoice_no", e.target.value)}
// //                             />
// //                           </td>
// //                           <td className="px-3 py-1.5">
// //                             <input
// //                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                               type="number"
// //                               value={item.qty}
// //                               placeholder="10"
// //                               onChange={(e) => updItem(item.id, "qty", e.target.value)}
// //                             />
// //                           </td>
// //                           <td className="px-3 py-1.5">
// //                             <input
// //                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                               type="number"
// //                               value={item.amount}
// //                               placeholder="500"
// //                               onChange={(e) => updItem(item.id, "amount", e.target.value)}
// //                             />
// //                           </td>
// //                           <td className="px-3 py-1.5">
// //                             <input
// //                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
// //                               type="text"
// //                               value={item.remarks}
// //                               placeholder="Optional note"
// //                               onChange={(e) => updItem(item.id, "remarks", e.target.value)}
// //                             />
// //                           </td>
// //                           <td className="px-3 py-1.5 text-center">
// //                             <button
// //                               onClick={() => delItem(item.id)}
// //                               aria-label="Delete item"
// //                               className="w-7 h-7 inline-flex items-center justify-center rounded-md text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
// //                             >
// //                               <Trash2 size={13} />
// //                             </button>
// //                           </td>
// //                         </tr>
// //                       ))
// //                     )}
// //                   </tbody>
// //                 </table>
// //               </div>

// //               <div className="flex items-center justify-between mt-3">
// //                 <button
// //                   onClick={addItem}
// //                   className="inline-flex items-center gap-1.5 px-3 py-2 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-lg text-xs font-medium hover:bg-indigo-100 transition-colors"
// //                 >
// //                   <Plus size={13} />
// //                   Add item row
// //                 </button>

// //                 {/* [CHANGE 9] Live total shown below items table */}
// //                 {items.length > 0 && (
// //                   <div className="text-sm font-semibold text-gray-700">
// //                     Total:{" "}
// //                     <span className="text-indigo-600">₹{totalValue.toLocaleString("en-IN")}</span>
// //                   </div>
// //                 )}
// //               </div>

// //               {/* [CHANGE 8] Items validation error */}
// //               {errors.items && (
// //                 <div className={`${errText} mt-2`}>{errors.items}</div>
// //               )}
// //             </div>
// //           </div>

// //           {/* ── FOOTER ACTIONS ── */}
// //           <div className="flex gap-2.5 flex-wrap">
// //             <button onClick={handleSave} disabled={saving} className={btnPrimary}>
// //               {saving ? (
// //                 <>
// //                   <Loader2 size={15} className="animate-spin" />
// //                   Saving…
// //                 </>
// //               ) : (
// //                 <>
// //                   <Save size={15} />
// //                   {editingId !== null ? "Update Claim" : "Save Claim"}
// //                 </>
// //               )}
// //             </button>
// //             <button onClick={handleCloseForm} disabled={saving} className={btnSecondary}>
// //               <X size={15} />
// //               Cancel
// //             </button>
// //           </div>
// //         </>
// //       )}

// //       {/* ══════════ TOOLBAR ══════════ */}
// //       <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
// //         <div className="relative flex-1 min-w-[180px]">
// //           <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
// //           <input
// //             value={search}
// //             onChange={(e) => setSearch(e.target.value)}
// //             placeholder="Search claim no…"
// //             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
// //           />
// //         </div>

// //         <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 flex-wrap">
// //           {STATUS_FILTER_OPTIONS.map((s) => (
// //             <button
// //               key={s}
// //               onClick={() => setStatusFilter(s)}
// //               className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
// //                 statusFilter === s
// //                   ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
// //                   : "text-gray-500 hover:text-gray-700"
// //               }`}
// //             >
// //               {s === "all" ? "All" : STATUS_LABELS[s]}
// //             </button>
// //           ))}
// //         </div>

// //         {(search || statusFilter !== "all") && (
// //           <button
// //             onClick={() => {
// //               setSearch("")
// //               setStatusFilter("all")
// //             }}
// //             className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors px-2 py-1"
// //           >
// //             Clear filters
// //           </button>
// //         )}
// //       </div>

// //       {/* ══════════ EXISTING CLAIMS GRID ══════════ */}
// //       <div className={card}>
// //         <div className={cardHeader}>
// //           <div className={cardIconBox}>
// //             <ClipboardList size={15} />
// //           </div>
// //           <span className={cardTitle}>Existing Claims</span>
// //           <span className="ml-auto text-xs text-indigo-500 font-medium">
// //             {listLoading ? "Loading…" : `${filteredClaims.length} record${filteredClaims.length !== 1 ? "s" : ""}`}
// //           </span>
// //         </div>

// //         <div className="overflow-x-auto">
// //           <table className="w-full text-sm border-collapse">
// //             <thead>
// //               <tr className="bg-indigo-600">
// //                 {["Claim No", "Customer", "Scheme", "Claim Date", "Claim Value", "Status", "Actions"].map((h, i) => (
// //                   <th
// //                     key={h}
// //                     className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide ${
// //                       i === 6 ? "text-center" : "text-left"
// //                     }`}
// //                   >
// //                     {h}
// //                   </th>
// //                 ))}
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {listLoading ? (
// //                 <tr>
// //                   <td colSpan={7} className="text-center py-16 text-gray-400 text-sm">
// //                     <span className="inline-flex items-center gap-2">
// //                       <Loader2 size={15} className="animate-spin" />
// //                       Loading claims…
// //                     </span>
// //                   </td>
// //                 </tr>
// //               ) : paginatedClaims.length === 0 ? (
// //                 <tr>
// //                   <td colSpan={7} className="text-center py-16 text-gray-400 text-sm">
// //                     {claimList.length === 0 ? (
// //                       <>
// //                         No claims yet. Click <strong className="text-gray-500">+ Add Claim</strong> to create one.
// //                       </>
// //                     ) : (
// //                       "No claims match your filters."
// //                     )}
// //                   </td>
// //                 </tr>
// //               ) : (
// //                 paginatedClaims.map((c, idx) => (
// //                   <tr
// //                     key={c.id}
// //                     className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
// //                       editingId === c.id ? "bg-indigo-50/60" : idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
// //                     }`}
// //                   >
// //                     {/* [CHANGE 3] Claim No is now a clickable link → navigate to workflow page */}
// //                     <td className="px-4 py-3">
// //                       <button
// //                         onClick={() => navigate(`/claims/${c.id}`)}
// //                         className="text-indigo-600 hover:underline font-medium"
// //                       >
// //                         {c.claim_no || "—"}
// //                       </button>
// //                     </td>
// //                     <td className="px-4 py-3 text-gray-700">{c.customer_name || "—"}</td>
// //                     <td className="px-4 py-3 text-gray-600">{c.scheme_name || "—"}</td>
// //                     <td className="px-4 py-3 text-gray-600">{c.claim_date || "—"}</td>
// //                     <td className="px-4 py-3 text-gray-600">{c.claim_value ? `₹${c.claim_value}` : "—"}</td>
// //                     <td className="px-4 py-3">
// //                       <span
// //                         className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
// //                           STATUS_BADGE[c.status] ?? STATUS_BADGE.DRAFT
// //                         }`}
// //                       >
// //                         {STATUS_LABELS[c.status] ?? c.status}
// //                       </span>
// //                     </td>
// //                     <td className="px-4 py-3">
// //                       <div className="flex items-center justify-center gap-1.5">
// //                         {/* [CHANGE 4] Edit only allowed for DRAFT claims */}
// //                         {c.status === "DRAFT" && (
// //                           <button
// //                             onClick={() => handleEdit(c.id)}
// //                             className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
// //                             aria-label={`Edit ${c.claim_no}`}
// //                           >
// //                             <Pencil size={13} />
// //                           </button>
// //                         )}
// //                         {/* [CHANGE 5] Delete only allowed for DRAFT claims */}
// //                         {c.status === "DRAFT" && (
// //                           <button
// //                             onClick={() => handleDelete(c.id)}
// //                             className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
// //                             aria-label={`Delete ${c.claim_no}`}
// //                           >
// //                             <Trash2 size={13} />
// //                           </button>
// //                         )}
// //                         {/* Show a dash for non-DRAFT claims with no actions */}
// //                         {c.status !== "DRAFT" && (
// //                           <span className="text-xs text-gray-300 px-2">—</span>
// //                         )}
// //                       </div>
// //                     </td>
// //                   </tr>
// //                 ))
// //               )}
// //             </tbody>
// //           </table>
// //         </div>

// //         {/* ── FOOTER / PAGINATION ── */}
// //         {!listLoading && filteredClaims.length > 0 && (
// //           <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
// //             <p className="text-xs text-gray-400">
// //               Showing{" "}
// //               <span className="font-medium text-gray-600">
// //                 {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredClaims.length)}
// //               </span>{" "}
// //               of <span className="font-medium text-gray-600">{filteredClaims.length}</span> claim
// //               {filteredClaims.length !== 1 ? "s" : ""}
// //               {filteredClaims.length !== claimList.length && (
// //                 <span className="text-gray-400"> (filtered from {claimList.length})</span>
// //               )}
// //             </p>

// //             <div className="flex items-center gap-1">
// //               <button
// //                 onClick={() => setPage((p) => Math.max(1, p - 1))}
// //                 disabled={page === 1}
// //                 className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
// //                 aria-label="Previous page"
// //               >
// //                 <ChevronLeft size={14} />
// //               </button>

// //               {Array.from({ length: totalPages }, (_, i) => i + 1)
// //                 .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
// //                 .reduce<(number | "…")[]>((acc, p, i, arr) => {
// //                   if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("…")
// //                   acc.push(p)
// //                   return acc
// //                 }, [])
// //                 .map((p, i) =>
// //                   p === "…" ? (
// //                     <span key={`ellipsis-${i}`} className="w-7 h-7 flex items-center justify-center text-xs text-gray-400">
// //                       …
// //                     </span>
// //                   ) : (
// //                     <button
// //                       key={p}
// //                       onClick={() => setPage(p as number)}
// //                       className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
// //                         page === p
// //                           ? "bg-indigo-600 text-white border border-indigo-600"
// //                           : "border border-gray-200 text-gray-500 hover:bg-gray-50"
// //                       }`}
// //                     >
// //                       {p}
// //                     </button>
// //                   )
// //                 )}

// //               <button
// //                 onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
// //                 disabled={page === totalPages}
// //                 className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
// //                 aria-label="Next page"
// //               >
// //                 <ChevronRight size={14} />
// //               </button>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   )
// // }

// // export default ClaimMasterPage





// "use client"

// import React, { useEffect, useMemo, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import {
//   Search,
//   Trash2,
//   Loader2,
//   CheckCircle2,
//   AlertCircle,
//   Info,
//   ClipboardList,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react"

// /* ───────────────────────────────────────────── */
// /* Types                                          */
// /* ───────────────────────────────────────────── */

// // Shape returned by GET /claims/list
// interface ClaimListItem {
//   id: number
//   claim_no: string
//   customer_id: number
//   customer_name: string
//   scheme_id: number
//   scheme_name: string
//   claim_date: string
//   claim_type: string
//   claim_value: string
//   status: string
//   remarks: string
//   item_count: number
// }

// /* ───────────────────────────────────────────── */
// /* Constants                                      */
// /* ───────────────────────────────────────────── */

// const STATUS_LABELS: Record<string, string> = {
//   DRAFT: "Draft",
//   SUBMITTED: "Submitted",
//   APPROVED: "Approved",
//   SETTLED: "Settled",
//   REJECTED: "Rejected",
// }

// const STATUS_BADGE: Record<string, string> = {
//   DRAFT: "bg-gray-100 text-gray-500 border border-gray-200",
//   SUBMITTED: "bg-amber-50 text-amber-600 border border-amber-200",
//   APPROVED: "bg-sky-50 text-sky-600 border border-sky-200",
//   SETTLED: "bg-emerald-50 text-emerald-600 border border-emerald-200",
//   REJECTED: "bg-red-50 text-red-600 border border-red-200",
// }

// const STATUS_FILTER_OPTIONS = ["all", "DRAFT", "SUBMITTED", "APPROVED", "SETTLED", "REJECTED"] as const

// const PAGE_SIZE = 10

// /* ───────────────────────────────────────────── */
// /* Shared style tokens (Tailwind class strings)   */
// /* ───────────────────────────────────────────── */

// const card = "bg-white border border-gray-100 rounded-xl overflow-hidden"
// const cardHeader = "flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-100"
// const cardIconBox = "w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0"
// const cardTitle = "text-sm font-semibold text-gray-900"

// /* ───────────────────────────────────────────── */
// /* Component                                      */
// /* ───────────────────────────────────────────── */

// const ClaimMasterPage: React.FC = () => {
//   const navigate = useNavigate()

//   const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null)

//   // ── Grid state ────────────────────────────────
//   const [claimList, setClaimList] = useState<ClaimListItem[]>([])
//   const [listLoading, setListLoading] = useState(false)
//   const [search, setSearch] = useState("")
//   const [statusFilter, setStatusFilter] = useState<string>("all")
//   const [page, setPage] = useState(1)

//   /* ───────────────────────────────────────────── */
//   /* API calls                                      */
//   /* ───────────────────────────────────────────── */

//   // GET /claims/list — flat list for grid. Falls back to GET /claims/.
//   const fetchClaims = async () => {
//     setListLoading(true)
//     try {
//       const res = await api.get("/claims/list")
//       setClaimList(Array.isArray(res.data) ? res.data : [])
//     } catch {
//       try {
//         const res2 = await api.get("/claims/")
//         setClaimList(Array.isArray(res2.data) ? res2.data : [])
//       } catch (err) {
//         console.error("fetchClaims failed", err)
//         showToast("Could not load claims list.", "error")
//       }
//     } finally {
//       setListLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchClaims()
//   }, [])

//   /* ───────────────────────────────────────────── */
//   /* Derived                                        */
//   /* ───────────────────────────────────────────── */

//   const totalClaims = claimList.length
//   const draftCount = claimList.filter((c) => c.status === "DRAFT").length
//   const approvedCount = claimList.filter((c) => c.status === "APPROVED").length
//   const settledCount = claimList.filter((c) => c.status === "SETTLED").length

//   const filteredClaims = useMemo(() => {
//     const q = search.trim().toLowerCase()
//     return claimList.filter((c) => {
//       const matchSearch = !q || c.claim_no.toLowerCase().includes(q)
//       const matchStatus = statusFilter === "all" || c.status === statusFilter
//       return matchSearch && matchStatus
//     })
//   }, [claimList, search, statusFilter])

//   useEffect(() => {
//     setPage(1)
//   }, [search, statusFilter])

//   const totalPages = Math.max(1, Math.ceil(filteredClaims.length / PAGE_SIZE))
//   const paginatedClaims = useMemo(
//     () => filteredClaims.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
//     [filteredClaims, page]
//   )

//   /* ───────────────────────────────────────────── */
//   /* Helpers                                        */
//   /* ───────────────────────────────────────────── */

//   const showToast = (msg: string, type: "success" | "error" | "info" = "success") => {
//     setToast({ msg, type })
//     setTimeout(() => setToast(null), 3000)
//   }

//   /* ───────────────────────────────────────────── */
//   /* Delete  (DELETE /claims/{id})                  */
//   /* ───────────────────────────────────────────── */

//   const handleDelete = async (id: number) => {
//     const c = claimList.find((x) => x.id === id)
//     if (!c || !window.confirm(`Delete claim "${c.claim_no}"?`)) return
//     try {
//       await api.delete(`/claims/${id}`)
//       showToast("Claim deleted.")
//       await fetchClaims()
//     } catch (err) {
//       console.error(err)
//       showToast("Delete failed.", "error")
//     }
//   }

//   /* ───────────────────────────────────────────── */
//   /* Render                                         */
//   /* ───────────────────────────────────────────── */

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 space-y-5" style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}>
//       {/* Toast */}
//       {toast && (
//         <div
//           className={`fixed top-4 right-4 z-[9999] flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium shadow-lg border ${
//             toast.type === "success"
//               ? "bg-emerald-50 text-emerald-700 border-emerald-200"
//               : toast.type === "error"
//               ? "bg-red-50 text-red-700 border-red-200"
//               : "bg-sky-50 text-sky-700 border-sky-200"
//           }`}
//         >
//           {toast.type === "success" ? (
//             <CheckCircle2 size={16} />
//           ) : toast.type === "error" ? (
//             <AlertCircle size={16} />
//           ) : (
//             <Info size={16} />
//           )}
//           {toast.msg}
//         </div>
//       )}

//       {/* ── HEADER ── */}
//       <div>
//         <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">Claim Master</h1>
//         <p className="text-sm text-gray-500 mt-0.5">Manage distributor claims</p>
//       </div>

//       {/* ── STAT CARDS ── */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//         {[
//           { label: "Total Claims", value: totalClaims, sub: "filed overall" },
//           { label: "Draft Claims", value: draftCount, sub: "awaiting submission" },
//           { label: "Approved Claims", value: approvedCount, sub: "pending settlement" },
//           { label: "Settled Claims", value: settledCount, sub: "fully closed" },
//         ].map((s) => (
//           <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
//             <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
//             <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
//             <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
//           </div>
//         ))}
//       </div>

//       {/* ══════════ TOOLBAR ══════════ */}
//       <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
//         <div className="relative flex-1 min-w-[180px]">
//           <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search claim no…"
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
//           />
//         </div>

//         <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 flex-wrap">
//           {STATUS_FILTER_OPTIONS.map((s) => (
//             <button
//               key={s}
//               onClick={() => setStatusFilter(s)}
//               className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
//                 statusFilter === s
//                   ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               {s === "all" ? "All" : STATUS_LABELS[s]}
//             </button>
//           ))}
//         </div>

//         {(search || statusFilter !== "all") && (
//           <button
//             onClick={() => {
//               setSearch("")
//               setStatusFilter("all")
//             }}
//             className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors px-2 py-1"
//           >
//             Clear filters
//           </button>
//         )}
//       </div>

//       {/* ══════════ EXISTING CLAIMS GRID ══════════ */}
//       <div className={card}>
//         <div className={cardHeader}>
//           <div className={cardIconBox}>
//             <ClipboardList size={15} />
//           </div>
//           <span className={cardTitle}>Existing Claims</span>
//           <span className="ml-auto text-xs text-indigo-500 font-medium">
//             {listLoading ? "Loading…" : `${filteredClaims.length} record${filteredClaims.length !== 1 ? "s" : ""}`}
//           </span>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse">
//             <thead>
//               <tr className="bg-indigo-600">
//                 {["Claim No", "Customer", "Scheme", "Claim Date", "Claim Value", "Status", "Actions"].map((h, i) => (
//                   <th
//                     key={h}
//                     className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide ${
//                       i === 6 ? "text-center" : "text-left"
//                     }`}
//                   >
//                     {h}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {listLoading ? (
//                 <tr>
//                   <td colSpan={7} className="text-center py-16 text-gray-400 text-sm">
//                     <span className="inline-flex items-center gap-2">
//                       <Loader2 size={15} className="animate-spin" />
//                       Loading claims…
//                     </span>
//                   </td>
//                 </tr>
//               ) : paginatedClaims.length === 0 ? (
//                 <tr>
//                   <td colSpan={7} className="text-center py-16 text-gray-400 text-sm">
//                     {claimList.length === 0 ? "No claims yet." : "No claims match your filters."}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedClaims.map((c, idx) => (
//                   <tr
//                     key={c.id}
//                     className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
//                       idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
//                     }`}
//                   >
//                     <td className="px-4 py-3">
//                       <button
//                         onClick={() => navigate(`/claims/${c.id}`)}
//                         className="text-indigo-600 hover:underline font-medium"
//                       >
//                         {c.claim_no || "—"}
//                       </button>
//                     </td>
//                     <td className="px-4 py-3 text-gray-700">{c.customer_name || "—"}</td>
//                     <td className="px-4 py-3 text-gray-600">{c.scheme_name || "—"}</td>
//                     <td className="px-4 py-3 text-gray-600">{c.claim_date || "—"}</td>
//                     <td className="px-4 py-3 text-gray-600">{c.claim_value ? `₹${c.claim_value}` : "—"}</td>
//                     <td className="px-4 py-3">
//                       <span
//                         className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
//                           STATUS_BADGE[c.status] ?? STATUS_BADGE.DRAFT
//                         }`}
//                       >
//                         {STATUS_LABELS[c.status] ?? c.status}
//                       </span>
//                     </td>
//                     <td className="px-4 py-3">
//                       <div className="flex items-center justify-center gap-1.5">
//                         {c.status === "DRAFT" ? (
//                           <button
//                             onClick={() => handleDelete(c.id)}
//                             className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
//                             aria-label={`Delete ${c.claim_no}`}
//                           >
//                             <Trash2 size={13} />
//                           </button>
//                         ) : (
//                           <span className="text-xs text-gray-300 px-2">—</span>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* ── FOOTER / PAGINATION ── */}
//         {!listLoading && filteredClaims.length > 0 && (
//           <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
//             <p className="text-xs text-gray-400">
//               Showing{" "}
//               <span className="font-medium text-gray-600">
//                 {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredClaims.length)}
//               </span>{" "}
//               of <span className="font-medium text-gray-600">{filteredClaims.length}</span> claim
//               {filteredClaims.length !== 1 ? "s" : ""}
//               {filteredClaims.length !== claimList.length && (
//                 <span className="text-gray-400"> (filtered from {claimList.length})</span>
//               )}
//             </p>

//             <div className="flex items-center gap-1">
//               <button
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 disabled={page === 1}
//                 className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                 aria-label="Previous page"
//               >
//                 <ChevronLeft size={14} />
//               </button>

//               {Array.from({ length: totalPages }, (_, i) => i + 1)
//                 .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
//                 .reduce<(number | "…")[]>((acc, p, i, arr) => {
//                   if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("…")
//                   acc.push(p)
//                   return acc
//                 }, [])
//                 .map((p, i) =>
//                   p === "…" ? (
//                     <span key={`ellipsis-${i}`} className="w-7 h-7 flex items-center justify-center text-xs text-gray-400">
//                       …
//                     </span>
//                   ) : (
//                     <button
//                       key={p}
//                       onClick={() => setPage(p as number)}
//                       className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
//                         page === p
//                           ? "bg-indigo-600 text-white border border-indigo-600"
//                           : "border border-gray-200 text-gray-500 hover:bg-gray-50"
//                       }`}
//                     >
//                       {p}
//                     </button>
//                   )
//                 )}

//               <button
//                 onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//                 disabled={page === totalPages}
//                 className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                 aria-label="Next page"
//               >
//                 <ChevronRight size={14} />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default ClaimMasterPage






"use client"

import React, { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"
import {
  Search,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Info,
  ClipboardList,
  ChevronLeft,
  ChevronRight,
  ArrowRightCircle,
  ShoppingCart,
  IndianRupee,
  Percent,
  Wallet,
  Gift,
  X,
  ListChecks,
  Clock,
} from "lucide-react"

/* ═══════════════════════════════════════════════ */
/* Types                                            */
/* ═══════════════════════════════════════════════ */

// GET /claims/list
// customer_name / scheme_name are the expected flat fields, but some
// backend versions nest these under `customer` / `scheme` objects
// instead — the optional fields below let us read either shape.
interface ClaimListItem {
  id: number
  claim_no: string
  customer_id: number
  customer_name?: string
  customer?: { name?: string; customer_name?: string }
  scheme_id: number
  scheme_name?: string
  scheme?: { name?: string; scheme_name?: string }
  claim_date: string
  claim_type: string
  claim_value: string
  status: string
  remarks: string
  item_count: number
}

// Reads the customer/scheme display name whichever shape the API sent.
function getCustomerName(c: ClaimListItem): string {
  return c.customer_name || c.customer?.name || c.customer?.customer_name || ""
}
function getSchemeName(c: ClaimListItem): string {
  return c.scheme_name || c.scheme?.name || c.scheme?.scheme_name || ""
}

type BenefitType = "BUY_GET" | "FLAT" | "DISCOUNT" | "CASHBACK" | "GIFT"

// GET /claims/pending-scheme-transactions
interface PendingSchemeTransaction {
  scheme_transaction_id: number
  invoice_id: number
  invoice_no: string
  customer_id: number
  customer_name: string
  scheme_id: number
  scheme_name: string
  benefit_type: BenefitType
  benefit_value: string
  status: "DRAFT"
}

// The backend today returns the full ClaimMaster row after creation.
// The recommended future shape is the slim one below. Handling both
// means the frontend doesn't need to change when the backend does.
interface CreateClaimFromSchemeResponse {
  message?: string
  claim_id?: number
  claim_no?: string
  id?: number
}

type Tab = "pending" | "master"

/* ═══════════════════════════════════════════════ */
/* Constants                                        */
/* ═══════════════════════════════════════════════ */

const CLAIM_STATUS_LABELS: Record<string, string> = {
  DRAFT: "Draft",
  SUBMITTED: "Submitted",
  APPROVED: "Approved",
  SETTLED: "Settled",
  REJECTED: "Rejected",
}

const CLAIM_STATUS_BADGE: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-500 border border-gray-200",
  SUBMITTED: "bg-amber-50 text-amber-600 border border-amber-200",
  APPROVED: "bg-sky-50 text-sky-600 border border-sky-200",
  SETTLED: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  REJECTED: "bg-red-50 text-red-600 border border-red-200",
}

const CLAIM_STATUS_FILTER_OPTIONS = ["all", "DRAFT", "SUBMITTED", "APPROVED", "SETTLED", "REJECTED"] as const

const BENEFIT_TYPE_LABELS: Record<BenefitType, string> = {
  BUY_GET: "Buy & Get",
  FLAT: "Flat",
  DISCOUNT: "Discount",
  CASHBACK: "Cashback",
  GIFT: "Gift",
}

const BENEFIT_BADGE: Record<BenefitType, string> = {
  BUY_GET: "bg-blue-50 text-blue-600 border border-blue-200",
  FLAT: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  DISCOUNT: "bg-orange-50 text-orange-600 border border-orange-200",
  CASHBACK: "bg-purple-50 text-purple-600 border border-purple-200",
  GIFT: "bg-pink-50 text-pink-600 border border-pink-200",
}

const BENEFIT_ICON: Record<BenefitType, React.ElementType> = {
  BUY_GET: ShoppingCart,
  FLAT: IndianRupee,
  DISCOUNT: Percent,
  CASHBACK: Wallet,
  GIFT: Gift,
}

const PENDING_STATUS_BADGE: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-500 border border-gray-200",
}

const BENEFIT_FILTER_OPTIONS = ["all", "BUY_GET", "FLAT", "DISCOUNT", "CASHBACK", "GIFT"] as const
const PENDING_STATUS_FILTER_OPTIONS = ["all", "DRAFT"] as const

const PAGE_SIZE = 10

function formatINR(value: number) {
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

/* ═══════════════════════════════════════════════ */
/* Shared style tokens                              */
/* ═══════════════════════════════════════════════ */

const card = "bg-white border border-gray-100 rounded-xl overflow-hidden"
const cardHeader = "flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-100"
const cardIconBox = "w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0"
const cardTitle = "text-sm font-semibold text-gray-900"
const btnPrimary =
  "inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
const btnSecondary =
  "inline-flex items-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"

/* ═══════════════════════════════════════════════ */
/* Pagination footer (shared between both tables)   */
/* ═══════════════════════════════════════════════ */

function PaginationFooter({
  page,
  setPage,
  totalPages,
  shownCount,
  totalCount,
  filteredCount,
  noun,
}: {
  page: number
  setPage: React.Dispatch<React.SetStateAction<number>>
  totalPages: number
  shownCount: number
  totalCount: number
  filteredCount: number
  noun: string
}) {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
      <p className="text-xs text-gray-400">
        Showing{" "}
        <span className="font-medium text-gray-600">
          {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredCount)}
        </span>{" "}
        of <span className="font-medium text-gray-600">{filteredCount}</span> {noun}
        {filteredCount !== 1 ? "s" : ""}
        {filteredCount !== totalCount && <span className="text-gray-400"> (filtered from {totalCount})</span>}
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft size={14} />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
          .reduce<(number | "…")[]>((acc, p, i, arr) => {
            if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("…")
            acc.push(p)
            return acc
          }, [])
          .map((p, i) =>
            p === "…" ? (
              <span key={`ellipsis-${i}`} className="w-7 h-7 flex items-center justify-center text-xs text-gray-400">
                …
              </span>
            ) : (
              <button
                key={p}
                onClick={() => setPage(p as number)}
                className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                  page === p
                    ? "bg-indigo-600 text-white border border-indigo-600"
                    : "border border-gray-200 text-gray-500 hover:bg-gray-50"
                }`}
              >
                {p}
              </button>
            )
          )}

        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Next page"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════ */
/* Main component                                   */
/* ═══════════════════════════════════════════════ */

const ClaimsPage: React.FC = () => {
  const navigate = useNavigate()

  const [tab, setTab] = useState<Tab>("pending")
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null)

  const showToast = (msg: string, type: "success" | "error" | "info" = "success") => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  /* ── Pending scheme transactions state ─────────── */
  const [rows, setRows] = useState<PendingSchemeTransaction[]>([])
  const [pendingLoading, setPendingLoading] = useState(false)
  const [pendingError, setPendingError] = useState<string | null>(null)
  const [pendingSearch, setPendingSearch] = useState("")
  const [pendingStatusFilter, setPendingStatusFilter] =
    useState<(typeof PENDING_STATUS_FILTER_OPTIONS)[number]>("all")
  const [benefitFilter, setBenefitFilter] = useState<(typeof BENEFIT_FILTER_OPTIONS)[number]>("all")
  const [pendingPage, setPendingPage] = useState(1)
  const [creatingId, setCreatingId] = useState<number | null>(null)
  const [confirmRow, setConfirmRow] = useState<PendingSchemeTransaction | null>(null)

  /* ── Claim master state ─────────────────────────── */
  const [claimList, setClaimList] = useState<ClaimListItem[]>([])
  const [claimsLoading, setClaimsLoading] = useState(false)
  const [claimSearch, setClaimSearch] = useState("")
  const [claimStatusFilter, setClaimStatusFilter] = useState<string>("all")
  const [claimPage, setClaimPage] = useState(1)

  /* ═══════════════════════════════════════════════ */
  /* API calls                                        */
  /* ═══════════════════════════════════════════════ */

  const fetchPending = async () => {
    setPendingLoading(true)
    setPendingError(null)
    try {
      const res = await api.get("/claims/pending-scheme-transactions")
      setRows(Array.isArray(res.data) ? res.data : [])
    } catch (err) {
      console.error("fetchPending failed", err)
      setPendingError("Could not load pending scheme transactions.")
    } finally {
      setPendingLoading(false)
    }
  }

  // GET /claims/list — flat list for grid. Falls back to GET /claims/.
  const fetchClaims = async () => {
    setClaimsLoading(true)
    try {
      const res = await api.get("/claims/list")
      setClaimList(Array.isArray(res.data) ? res.data : [])
    } catch {
      try {
        const res2 = await api.get("/claims/")
        setClaimList(Array.isArray(res2.data) ? res2.data : [])
      } catch (err) {
        console.error("fetchClaims failed", err)
        showToast("Could not load claims list.", "error")
      }
    } finally {
      setClaimsLoading(false)
    }
  }

  // Both lists are loaded up front so the header counters (pending
  // count + total claims) and the tab badges are correct even before
  // the user switches tabs, and so creating a claim from the pending
  // tab can refresh the master list without an extra round trip later.
  useEffect(() => {
    fetchPending()
    fetchClaims()
  }, [])

  /* ═══════════════════════════════════════════════ */
  /* Derived — pending                                */
  /* ═══════════════════════════════════════════════ */

  const totalPending = rows.length
  const totalBenefitValue = useMemo(
    () => rows.reduce((sum, r) => sum + Number(r.benefit_value || 0), 0),
    [rows]
  )
  const buyGetCount = rows.filter((r) => r.benefit_type === "BUY_GET").length
  const otherCount = totalPending - buyGetCount

  const filteredRows = useMemo(() => {
    const q = pendingSearch.trim().toLowerCase()
    return rows.filter((r) => {
      const matchSearch =
        !q ||
        r.invoice_no.toLowerCase().includes(q) ||
        r.customer_name.toLowerCase().includes(q) ||
        r.scheme_name.toLowerCase().includes(q)
      const matchStatus = pendingStatusFilter === "all" || r.status === pendingStatusFilter
      const matchBenefit = benefitFilter === "all" || r.benefit_type === benefitFilter
      return matchSearch && matchStatus && matchBenefit
    })
  }, [rows, pendingSearch, pendingStatusFilter, benefitFilter])

  useEffect(() => {
    setPendingPage(1)
  }, [pendingSearch, pendingStatusFilter, benefitFilter])

  const pendingTotalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE))
  const paginatedRows = useMemo(
    () => filteredRows.slice((pendingPage - 1) * PAGE_SIZE, pendingPage * PAGE_SIZE),
    [filteredRows, pendingPage]
  )

  /* ═══════════════════════════════════════════════ */
  /* Derived — claim master                           */
  /* ═══════════════════════════════════════════════ */

  const totalClaims = claimList.length
  const draftCount = claimList.filter((c) => c.status === "DRAFT").length
  const approvedCount = claimList.filter((c) => c.status === "APPROVED").length
  const settledCount = claimList.filter((c) => c.status === "SETTLED").length

  const filteredClaims = useMemo(() => {
    const q = claimSearch.trim().toLowerCase()
    return claimList.filter((c) => {
      const matchSearch =
        !q ||
        c.claim_no.toLowerCase().includes(q) ||
        getCustomerName(c).toLowerCase().includes(q) ||
        getSchemeName(c).toLowerCase().includes(q)
      const matchStatus = claimStatusFilter === "all" || c.status === claimStatusFilter
      return matchSearch && matchStatus
    })
  }, [claimList, claimSearch, claimStatusFilter])

  useEffect(() => {
    setClaimPage(1)
  }, [claimSearch, claimStatusFilter])

  const claimTotalPages = Math.max(1, Math.ceil(filteredClaims.length / PAGE_SIZE))
  const paginatedClaims = useMemo(
    () => filteredClaims.slice((claimPage - 1) * PAGE_SIZE, claimPage * PAGE_SIZE),
    [filteredClaims, claimPage]
  )

  /* ═══════════════════════════════════════════════ */
  /* Create claim  (POST /claims/from-scheme/{id})    */
  /* ═══════════════════════════════════════════════ */

  const handleCreateClaim = async (schemeTransactionId: number) => {
    setConfirmRow(null)
    setCreatingId(schemeTransactionId)
    try {
      const res = await api.post<CreateClaimFromSchemeResponse>(
        `/claims/from-scheme/${schemeTransactionId}`
      )
      showToast("Claim Created Successfully")

      // Drop the row locally first so the UI feels instant, then
      // resync both lists — the pending list because other users may
      // have claimed other rows or new transactions may have become
      // eligible, and the claim master list because it now has a new
      // row that the "Existing Claims" tab should reflect immediately.
      setRows((prev) => prev.filter((r) => r.scheme_transaction_id !== schemeTransactionId))
      void fetchPending()
      void fetchClaims()

      const claimId = res.data?.claim_id ?? res.data?.id
      if (claimId != null) {
        navigate(`/claims/${claimId}`)
      } else {
        // No detail route to jump to — land the user on the master
        // list where their new claim now lives.
        setTab("master")
      }
    } catch (err: unknown) {
      console.error(err)
      const msg =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        "Could not create the claim. Please try again."
      showToast(msg, "error")
    } finally {
      setCreatingId(null)
    }
  }

  /* ═══════════════════════════════════════════════ */
  /* Render                                            */
  /* ═══════════════════════════════════════════════ */

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-5" style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}>
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-[9999] flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium shadow-lg border ${
            toast.type === "success"
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : toast.type === "error"
              ? "bg-red-50 text-red-700 border-red-200"
              : "bg-sky-50 text-sky-700 border-sky-200"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : toast.type === "error" ? (
            <AlertCircle size={16} />
          ) : (
            <Info size={16} />
          )}
          {toast.msg}
        </div>
      )}

      {/* ── HEADER ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">Claims</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Convert eligible scheme transactions into claims, then track them through to settlement.
          </p>
        </div>
        <button
          onClick={() => (tab === "pending" ? fetchPending() : fetchClaims())}
          disabled={tab === "pending" ? pendingLoading : claimsLoading}
          className={btnSecondary}
        >
          {(tab === "pending" ? pendingLoading : claimsLoading) ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <RefreshCw size={15} />
          )}
          Refresh
        </button>
      </div>

      {/* ── TABS ── */}
      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        <button
          onClick={() => setTab("pending")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
            tab === "pending"
              ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <Clock size={13} />
          Pending Scheme Claims
          <span
            className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] ${
              tab === "pending" ? "bg-indigo-50 text-indigo-600" : "bg-gray-200 text-gray-500"
            }`}
          >
            {totalPending}
          </span>
        </button>
        <button
          onClick={() => setTab("master")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
            tab === "master"
              ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <ListChecks size={13} />
          Claim Master
          <span
            className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] ${
              tab === "master" ? "bg-indigo-50 text-indigo-600" : "bg-gray-200 text-gray-500"
            }`}
          >
            {totalClaims}
          </span>
        </button>
      </div>

      {tab === "pending" ? (
        <>
          {/* ── STAT CARDS (pending) ── */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Total Pending Claims", value: totalPending, sub: "eligible transactions" },
              {
                label: "Total Benefit Value",
                value: `₹${formatINR(totalBenefitValue)}`,
                sub: "across all pending",
              },
              { label: "Buy & Get Count", value: buyGetCount, sub: "BUY_GET transactions" },
              { label: "Other Benefits", value: otherCount, sub: "flat, discount, cashback, gift" },
            ].map((s) => (
              <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
                <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
                <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
                <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* ── TOOLBAR (pending) ── */}
          <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <input
                value={pendingSearch}
                onChange={(e) => setPendingSearch(e.target.value)}
                placeholder="Search invoice, customer, or scheme…"
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
              />
            </div>

            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 flex-wrap">
              {PENDING_STATUS_FILTER_OPTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => setPendingStatusFilter(s)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
                    pendingStatusFilter === s
                      ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {s === "all" ? "All Status" : s}
                </button>
              ))}
            </div>

            <select
              value={benefitFilter}
              onChange={(e) => setBenefitFilter(e.target.value as (typeof BENEFIT_FILTER_OPTIONS)[number])}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
            >
              {BENEFIT_FILTER_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === "all" ? "All Benefit Types" : BENEFIT_TYPE_LABELS[opt]}
                </option>
              ))}
            </select>

            {(pendingSearch || pendingStatusFilter !== "all" || benefitFilter !== "all") && (
              <button
                onClick={() => {
                  setPendingSearch("")
                  setPendingStatusFilter("all")
                  setBenefitFilter("all")
                }}
                className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors px-2 py-1"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* ── TABLE (pending) ── */}
          <div className={card}>
            <div className={cardHeader}>
              <div className={cardIconBox}>
                <ClipboardList size={15} />
              </div>
              <span className={cardTitle}>Pending Scheme Transactions</span>
              <span className="ml-auto text-xs text-indigo-500 font-medium">
                {pendingLoading ? "Loading…" : `${filteredRows.length} record${filteredRows.length !== 1 ? "s" : ""}`}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-indigo-600">
                    {["Invoice No", "Customer", "Scheme", "Benefit Type", "Benefit Value", "Status", "Action"].map(
                      (h, i) => (
                        <th
                          key={h}
                          className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide ${
                            i === 6 ? "text-center" : "text-left"
                          }`}
                        >
                          {h}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody>
                  {pendingLoading ? (
                    <tr>
                      <td colSpan={7} className="text-center py-16 text-gray-400 text-sm">
                        <span className="inline-flex items-center gap-2">
                          <Loader2 size={15} className="animate-spin" />
                          Loading pending scheme transactions…
                        </span>
                      </td>
                    </tr>
                  ) : pendingError ? (
                    <tr>
                      <td colSpan={7} className="text-center py-16 text-sm">
                        <div className="inline-flex flex-col items-center gap-2">
                          <span className="inline-flex items-center gap-2 text-red-500 font-medium">
                            <AlertCircle size={15} />
                            {pendingError}
                          </span>
                          <button onClick={fetchPending} className={btnSecondary}>
                            <RefreshCw size={14} />
                            Try Again
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : paginatedRows.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-16 text-gray-400 text-sm">
                        {rows.length === 0 ? (
                          <div className="inline-flex flex-col items-center gap-1">
                            <span className="text-gray-600 font-medium">No Pending Claims</span>
                            <span className="text-xs text-gray-400 max-w-sm">
                              All eligible scheme transactions have already been converted into claims.
                            </span>
                          </div>
                        ) : (
                          "No pending transactions match your search or filters."
                        )}
                      </td>
                    </tr>
                  ) : (
                    paginatedRows.map((r, idx) => (
                      <tr
                        key={r.scheme_transaction_id}
                        className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
                          idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                        }`}
                      >
                        <td className="px-4 py-3 font-medium text-gray-900">{r.invoice_no}</td>
                        <td className="px-4 py-3 text-gray-700">{r.customer_name}</td>
                        <td className="px-4 py-3 text-gray-600">{r.scheme_name}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${BENEFIT_BADGE[r.benefit_type]}`}
                          >
                            {React.createElement(BENEFIT_ICON[r.benefit_type], { size: 11 })}
                            {BENEFIT_TYPE_LABELS[r.benefit_type] ?? r.benefit_type}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-700">₹{formatINR(Number(r.benefit_value))}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                              PENDING_STATUS_BADGE[r.status] ?? PENDING_STATUS_BADGE.DRAFT
                            }`}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center">
                            <button
                              onClick={() => setConfirmRow(r)}
                              disabled={creatingId === r.scheme_transaction_id}
                              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {creatingId === r.scheme_transaction_id ? (
                                <>
                                  <Loader2 size={13} className="animate-spin" />
                                  Creating…
                                </>
                              ) : (
                                <>
                                  <ArrowRightCircle size={13} />
                                  Create Claim
                                </>
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {!pendingLoading && !pendingError && filteredRows.length > 0 && (
              <PaginationFooter
                page={pendingPage}
                setPage={setPendingPage}
                totalPages={pendingTotalPages}
                shownCount={paginatedRows.length}
                totalCount={rows.length}
                filteredCount={filteredRows.length}
                noun="transaction"
              />
            )}
          </div>
        </>
      ) : (
        <>
          {/* ── STAT CARDS (master) ── */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Total Claims", value: totalClaims, sub: "filed overall" },
              { label: "Draft Claims", value: draftCount, sub: "awaiting submission" },
              { label: "Approved Claims", value: approvedCount, sub: "pending settlement" },
              { label: "Settled Claims", value: settledCount, sub: "fully closed" },
            ].map((s) => (
              <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
                <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
                <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
                <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* ── TOOLBAR (master) ── */}
          <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[180px]">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <input
                value={claimSearch}
                onChange={(e) => setClaimSearch(e.target.value)}
                placeholder="Search claim no, customer, or scheme…"
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
              />
            </div>

            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 flex-wrap">
              {CLAIM_STATUS_FILTER_OPTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => setClaimStatusFilter(s)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
                    claimStatusFilter === s
                      ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {s === "all" ? "All" : CLAIM_STATUS_LABELS[s]}
                </button>
              ))}
            </div>

            {(claimSearch || claimStatusFilter !== "all") && (
              <button
                onClick={() => {
                  setClaimSearch("")
                  setClaimStatusFilter("all")
                }}
                className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors px-2 py-1"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* ── TABLE (master) ── */}
          <div className={card}>
            <div className={cardHeader}>
              <div className={cardIconBox}>
                <ClipboardList size={15} />
              </div>
              <span className={cardTitle}>Existing Claims</span>
              <span className="ml-auto text-xs text-indigo-500 font-medium">
                {claimsLoading ? "Loading…" : `${filteredClaims.length} record${filteredClaims.length !== 1 ? "s" : ""}`}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-indigo-600">
                    {["Claim No", "Customer", "Scheme", "Claim Date", "Claim Value", "Status"].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide text-left"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {claimsLoading ? (
                    <tr>
                      <td colSpan={6} className="text-center py-16 text-gray-400 text-sm">
                        <span className="inline-flex items-center gap-2">
                          <Loader2 size={15} className="animate-spin" />
                          Loading claims…
                        </span>
                      </td>
                    </tr>
                  ) : paginatedClaims.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-16 text-gray-400 text-sm">
                        {claimList.length === 0 ? "No claims yet." : "No claims match your filters."}
                      </td>
                    </tr>
                  ) : (
                    paginatedClaims.map((c, idx) => (
                      <tr
                        key={c.id}
                        className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
                          idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                        }`}
                      >
                        <td className="px-4 py-3">
                          <button
                            onClick={() => navigate(`/claims/${c.id}`)}
                            className="text-indigo-600 hover:underline font-medium"
                          >
                            {c.claim_no || "—"}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-gray-700">{getCustomerName(c) || "—"}</td>
                        <td className="px-4 py-3 text-gray-600">{getSchemeName(c) || "—"}</td>
                        <td className="px-4 py-3 text-gray-600">{c.claim_date || "—"}</td>
                        <td className="px-4 py-3 text-gray-600">{c.claim_value ? `₹${c.claim_value}` : "—"}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                              CLAIM_STATUS_BADGE[c.status] ?? CLAIM_STATUS_BADGE.DRAFT
                            }`}
                          >
                            {CLAIM_STATUS_LABELS[c.status] ?? c.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {!claimsLoading && filteredClaims.length > 0 && (
              <PaginationFooter
                page={claimPage}
                setPage={setClaimPage}
                totalPages={claimTotalPages}
                shownCount={paginatedClaims.length}
                totalCount={claimList.length}
                filteredCount={filteredClaims.length}
                noun="claim"
              />
            )}
          </div>
        </>
      )}

      {/* ══════════ CONFIRM DIALOG (create claim from pending) ══════════ */}
      {confirmRow && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-gray-900/40 px-4"
          onClick={() => setConfirmRow(null)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-xl border border-gray-100 shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
              <span className="text-sm font-semibold text-gray-900">Create Claim?</span>
              <button
                onClick={() => setConfirmRow(null)}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors"
                aria-label="Close"
              >
                <X size={15} />
              </button>
            </div>

            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Invoice</span>
                <span className="font-medium text-gray-900">{confirmRow.invoice_no}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Customer</span>
                <span className="font-medium text-gray-900">{confirmRow.customer_name}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Scheme</span>
                <span className="font-medium text-gray-900">{confirmRow.scheme_name}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Benefit Type</span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${BENEFIT_BADGE[confirmRow.benefit_type]}`}
                >
                  {React.createElement(BENEFIT_ICON[confirmRow.benefit_type], { size: 11 })}
                  {BENEFIT_TYPE_LABELS[confirmRow.benefit_type] ?? confirmRow.benefit_type}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                <span className="text-gray-500">Amount</span>
                <span className="font-semibold text-indigo-600">
                  ₹{formatINR(Number(confirmRow.benefit_value))}
                </span>
              </div>
            </div>

            <div className="flex gap-2.5 px-5 pb-5">
              <button onClick={() => setConfirmRow(null)} className={`${btnSecondary} flex-1 justify-center`}>
                Cancel
              </button>
              <button
                onClick={() => handleCreateClaim(confirmRow.scheme_transaction_id)}
                className={`${btnPrimary} flex-1 justify-center`}
              >
                <ArrowRightCircle size={15} />
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ClaimsPage