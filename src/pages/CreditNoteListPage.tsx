// "use client"

// import { useEffect, useMemo, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import {
//   RefreshCw,
//   ChevronDown,
//   Eye,
//   FileCheck2,
//   BookCheck,
//   Ban,
//   Printer,
//   FileSpreadsheet,
//   FileDown,
//   Receipt,
//   Copy,
//   BookOpenCheck,
// } from "lucide-react"
// import toast from "react-hot-toast"

// /* ================= TYPES ================= */

// type CreditNoteStatus = "DRAFT" | "ISSUED" | "POSTED" | "CANCELLED"

// type SourceType =
//   | "CLAIM"
//   | "SALES_RETURN"
//   | "PURCHASE_RETURN"
//   | "DAMAGE"
//   | "EXPIRY"
//   | "PRICE_DIFFERENCE"
//   | "MANUAL"

// interface CreditNote {
//   id: number
//   credit_note_no: string
//   customer_id: number
//   customer_name: string
//   source_type: SourceType
//   claim_no?: string
//   invoice_no?: string
//   amount: number | string // ✅ FIX: backend may send amount as a string (e.g. "90.0")
//   status: CreditNoteStatus
//   reason?: string
//   remarks?: string
//   created_by: string
//   created_by_name?: string
//   created_at: string
//   updated_at?: string
// }

// interface CustomerLite {
//   id: number
//   name: string
// }

// /* ================= FEATURE FLAGS ================= */
// const FEATURES = {
//   print: false,
//   exportExcel: false,
//   exportPdf: false,
//   ledger: true,
// }

// /* ================= STATIC LABELS ================= */

// const SOURCE_TYPE_LABELS: Record<SourceType, string> = {
//   CLAIM: "Claim",
//   SALES_RETURN: "Sales Return",
//   PURCHASE_RETURN: "Purchase Return",
//   DAMAGE: "Damage",
//   EXPIRY: "Expiry",
//   PRICE_DIFFERENCE: "Price Difference",
//   MANUAL: "Manual",
// }

// const STATUS_LABELS: Record<CreditNoteStatus, string> = {
//   DRAFT: "Draft",
//   ISSUED: "Issued",
//   POSTED: "Posted",
//   CANCELLED: "Cancelled",
// }

// type SortField = "date" | "credit_note_no" | "customer" | "amount"

// /* ================= HELPERS ================= */

// // ✅ FIX: accepts number OR string, always coerces safely with Number()
// const formatMoney = (v?: number | string) => {
//   const amount = Number(v)
//   if (v === undefined || v === null || isNaN(amount)) return "₹0.00"
//   return `₹${amount.toFixed(2)}`
// }

// // ✅ Small helper used everywhere we need a raw numeric amount (sorting, KPIs, filters)
// const toNumber = (v?: number | string) => {
//   const n = Number(v)
//   return isNaN(n) ? 0 : n
// }

// const formatDate = (v?: string) => {
//   if (!v) return "-"
//   const d = new Date(v)
//   return isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-IN")
// }

// const formatDateTime = (v?: string) => {
//   if (!v) return "-"
//   const d = new Date(v)
//   return isNaN(d.getTime()) ? "-" : d.toLocaleString("en-IN")
// }

// function StatusPill({ status }: { status: CreditNoteStatus }) {
//   const cls =
//     status === "DRAFT" ? "pill-draft"
//     : status === "ISSUED" ? "pill-issued"
//     : status === "POSTED" ? "pill-posted"
//     : "pill-cancelled"
//   return <span className={`status-pill ${cls}`}>{STATUS_LABELS[status]}</span>
// }

// /* ================= PAGE ================= */

// export default function CreditNoteListPage() {
//   const navigate = useNavigate()

//   const [creditNotes, setCreditNotes] = useState<CreditNote[]>([])
//   const [customers, setCustomers] = useState<CustomerLite[]>([])
//   const [loading, setLoading] = useState(true)
//   const [actioningId, setActioningId] = useState<number | null>(null)

//   /* search */
//   const [search, setSearch] = useState("")
//   const [debouncedSearch, setDebouncedSearch] = useState("")

//   /* filters */
//   const [statusFilter, setStatusFilter] = useState<"ALL" | CreditNoteStatus>("ALL")
//   const [sourceTypeFilter, setSourceTypeFilter] = useState<"ALL" | SourceType>("ALL")
//   const [customerFilter, setCustomerFilter] = useState<number | "">("")
//   const [dateFrom, setDateFrom] = useState("")
//   const [dateTo, setDateTo] = useState("")
//   const [amountMin, setAmountMin] = useState("")
//   const [amountMax, setAmountMax] = useState("")

//   /* sorting */
//   const [sortField, setSortField] = useState<SortField>("date")
//   const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

//   /* pagination */
//   const [pageSize, setPageSize] = useState(10)
//   const [currentPage, setCurrentPage] = useState(1)

//   useEffect(() => {
//     loadData()
//   }, [])

//   useEffect(() => {
//     const t = setTimeout(() => setDebouncedSearch(search), 400)
//     return () => clearTimeout(t)
//   }, [search])

//   const loadData = async () => {
//     try {
//       setLoading(true)
//       const [cn, cust] = await Promise.all([
//         api.get("/finance/credit-notes"),
//         api.get("/customers/"),
//       ])
//       setCreditNotes(cn.data || [])
//       setCustomers(cust.data || [])
//     } catch (err: any) {
//       toast.error(err?.response?.data?.detail || "Failed to load credit notes")
//     } finally {
//       setLoading(false)
//     }
//   }

//   const refresh = async () => {
//     await loadData()
//     toast.success("Credit notes refreshed")
//   }

//   /* ================= KPIs ================= */

//   const kpis = useMemo(() => {
//     const total = creditNotes.length
//     const draft = creditNotes.filter(c => c.status === "DRAFT")
//     const issued = creditNotes.filter(c => c.status === "ISSUED")
//     const posted = creditNotes.filter(c => c.status === "POSTED")
//     const cancelled = creditNotes.filter(c => c.status === "CANCELLED")
//     // ✅ FIX: coerce every amount through toNumber() before summing
//     const sumAmount = (arr: CreditNote[]) => arr.reduce((s, c) => s + toNumber(c.amount), 0)
//     const totalAmount = creditNotes.reduce((s, c) => s + toNumber(c.amount), 0)
//     return {
//       total,
//       draft: draft.length,
//       issued: issued.length,
//       posted: posted.length,
//       cancelled: cancelled.length,
//       draftAmount: sumAmount(draft),
//       issuedAmount: sumAmount(issued),
//       postedAmount: sumAmount(posted),
//       totalAmount,
//     }
//   }, [creditNotes])

//   /* ================= FILTER + SEARCH + SORT ================= */

//   const filtered = useMemo(() => {
//     return creditNotes.filter(c => {
//       const q = debouncedSearch.toLowerCase()
//       const matchesSearch =
//         !q ||
//         c.credit_note_no?.toLowerCase().includes(q) ||
//         c.customer_name?.toLowerCase().includes(q) ||
//         (c.reason || "").toLowerCase().includes(q) ||
//         (c.remarks || "").toLowerCase().includes(q)

//       const matchesStatus = statusFilter === "ALL" || c.status === statusFilter
//       const matchesSource = sourceTypeFilter === "ALL" || c.source_type === sourceTypeFilter
//       const matchesCustomer = !customerFilter || c.customer_id === customerFilter

//       const created = new Date(c.created_at).getTime()
//       const matchesFrom = !dateFrom || created >= new Date(dateFrom).getTime()
//       const matchesTo = !dateTo || created <= new Date(dateTo).getTime() + 86_399_000

//       const min = amountMin ? Number(amountMin) : null
//       const max = amountMax ? Number(amountMax) : null
//       const amountVal = toNumber(c.amount) // ✅ FIX: coerce before comparing
//       const matchesMin = min === null || amountVal >= min
//       const matchesMax = max === null || amountVal <= max

//       return (
//         matchesSearch &&
//         matchesStatus &&
//         matchesSource &&
//         matchesCustomer &&
//         matchesFrom &&
//         matchesTo &&
//         matchesMin &&
//         matchesMax
//       )
//     })
//   }, [
//     creditNotes,
//     debouncedSearch,
//     statusFilter,
//     sourceTypeFilter,
//     customerFilter,
//     dateFrom,
//     dateTo,
//     amountMin,
//     amountMax,
//   ])

//   const sorted = useMemo(() => {
//     const copy = [...filtered]
//     copy.sort((a, b) => {
//       let cmp = 0
//       if (sortField === "date") {
//         cmp = new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
//       } else if (sortField === "credit_note_no") {
//         cmp = a.credit_note_no.localeCompare(b.credit_note_no)
//       } else if (sortField === "customer") {
//         cmp = a.customer_name.localeCompare(b.customer_name)
//       } else if (sortField === "amount") {
//         cmp = toNumber(a.amount) - toNumber(b.amount) // ✅ FIX: numeric sort, not string concat/NaN
//       }
//       return sortOrder === "asc" ? cmp : -cmp
//     })
//     return copy
//   }, [filtered, sortField, sortOrder])

//   const totalPages = Math.ceil(sorted.length / pageSize) || 1
//   const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize)

//   const resetToPage1 = () => setCurrentPage(1)

//   /* ================= ROW ACTIONS ================= */

//   const runAction = async (id: number, action: string, successMsg: string, payload?: any) => {
//     try {
//       setActioningId(id)
//       await api.post(`/finance/credit-notes/${id}/${action}`, payload || {})
//       await loadData()
//       toast.success(successMsg)
//     } catch (err: any) {
//       toast.error(err?.response?.data?.detail || `Failed to ${action.replace("-", " ")} credit note`)
//     } finally {
//       setActioningId(null)
//     }
//   }

//   const issueCreditNote = (id: number) => {
//     if (!confirm("Issue this credit note?")) return
//     runAction(id, "issue", "Credit note issued")
//   }

//   const postCreditNote = (id: number) => {
//     if (!confirm("Post this credit note? This will update the finance ledger.")) return
//     runAction(id, "post", "Credit note posted to ledger")
//   }

//   const cancelCreditNote = (id: number) => {
//     if (!confirm("Cancel this credit note? This cannot be undone.")) return
//     runAction(id, "cancel", "Credit note cancelled")
//   }

//   const printCreditNote = (id: number) => {
//     navigate(`/finance/credit-notes/${id}/print`)
//   }

//   const viewLedger = (id: number, customerId: number) => {
//     navigate(`/ledger?accountId=${customerId}&ref=CREDIT_NOTE-${id}`)
//   }

//   const copyCreditNoteNo = (no: string) => {
//     navigator.clipboard.writeText(no)
//     toast.success(`Copied ${no}`)
//   }

//   /* ================= EXPORT ================= */

//   const exportFile = async (format: "excel" | "pdf") => {
//     try {
//       const res = await api.get(`/finance/credit-notes/export`, {
//         params: { format },
//         responseType: "blob",
//       })
//       const url = window.URL.createObjectURL(new Blob([res.data]))
//       const link = document.createElement("a")
//       link.href = url
//       link.download = `credit-notes.${format === "excel" ? "xlsx" : "pdf"}`
//       document.body.appendChild(link)
//       link.click()
//       link.remove()
//       window.URL.revokeObjectURL(url)
//     } catch (err: any) {
//       toast.error(`Failed to export ${format.toUpperCase()}`)
//     }
//   }

//   if (loading) {
//     return (
//       <div className="cn-root">
//         <div className="cn-empty">
//           <Receipt size={40} strokeWidth={1} color="#c7d2fe" />
//           <div className="cn-empty-text">Loading…</div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         :root {
//           --indigo: #4338ca;
//           --indigo-xlight: #e0e7ff;
//           --indigo-bg: #eef2ff;
//           --indigo-border: #c7d2fe;
//         }

//         .cn-root {
//           font-family: 'DM Sans', sans-serif;
//           background: #f5f5f8;
//           min-height: 100vh;
//           padding: 36px 32px 64px;
//           color: #1a1a2e;
//         }

//         .cn-header-row { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px; margin-bottom: 24px; }
//         .cn-eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--indigo); margin-bottom: 5px; }
//         .cn-title { font-size: 26px; font-weight: 700; letter-spacing: -0.6px; line-height: 1; }
//         .cn-subtitle { font-size: 13px; color: #888; margin-top: 6px; }

//         .btn {
//           display: inline-flex; align-items: center; gap: 6px;
//           border: none; border-radius: 9px; padding: 9px 18px;
//           font-size: 13px; font-weight: 700; font-family: 'DM Sans', sans-serif;
//           cursor: pointer; transition: opacity 0.15s, transform 0.1s;
//         }
//         .btn:hover { opacity: 0.88; }
//         .btn:active { transform: scale(0.97); }
//         .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
//         .btn-refresh { background: var(--indigo); color: #fff; box-shadow: 0 2px 8px rgba(67,56,202,0.28); }
//         .btn-outline { background: #fff; color: #444; border: 1.5px solid #d0d0e8; }
//         .btn-outline:hover { border-color: var(--indigo); color: var(--indigo); opacity: 1; }

//         .cn-kpi-grid {
//           display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px;
//           margin-bottom: 18px;
//         }
//         @media (max-width: 1100px) { .cn-kpi-grid { grid-template-columns: repeat(3, 1fr); } }
//         @media (max-width: 620px) { .cn-kpi-grid { grid-template-columns: repeat(2, 1fr); } }
//         .cn-kpi-card {
//           background: #fff; border: 1.5px solid #e0e0ef; border-radius: 12px;
//           padding: 14px 16px; box-shadow: 0 2px 8px rgba(67,56,202,0.05);
//         }
//         .cn-kpi-label { font-size: 9.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #b0adc4; display: block; margin-bottom: 6px; }
//         .cn-kpi-value { font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 700; color: #1a1a2e; }
//         .cn-kpi-sub { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 600; color: #b0adc4; margin-top: 3px; }
//         .cn-kpi-card.amount { background: var(--indigo-bg); border-color: var(--indigo-border); }
//         .cn-kpi-card.amount .cn-kpi-value { color: var(--indigo); }
//         .cn-kpi-card.draft .cn-kpi-value { color: #b38600; }
//         .cn-kpi-card.issued .cn-kpi-value { color: #1d5fd6; }
//         .cn-kpi-card.posted .cn-kpi-value { color: #1a8a4a; }
//         .cn-kpi-card.cancelled .cn-kpi-value { color: #c0392b; }

//         .cn-card { background: #fff; border: 1.5px solid #e0e0ef; border-radius: 14px; overflow: hidden; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(67,56,202,0.06); }
//         .cn-card-header { display: flex; align-items: center; justify-content: space-between; padding: 13px 20px; border-bottom: 1px solid #ededf7; background: #f8f8fc; flex-wrap: wrap; gap: 10px; }
//         .cn-card-label { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #aaa; }

//         .filter-bar { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; padding: 16px 20px; border-bottom: 1px solid #ededf7; }
//         .cn-input, .cn-select {
//           appearance: none; border: 1.5px solid #d0d0e8; border-radius: 9px;
//           padding: 9px 14px; font-size: 13px; font-family: 'DM Sans', sans-serif; font-weight: 500;
//           background: #f8f8fc; outline: none; color: #1a1a2e; cursor: pointer;
//           transition: border-color 0.15s, background 0.15s;
//         }
//         .cn-input { cursor: text; min-width: 210px; }
//         .cn-input:focus, .cn-select:focus { border-color: var(--indigo); background: #fff; }
//         .cn-select-wrap { position: relative; display: inline-block; }
//         .cn-select { padding-right: 32px; min-width: 150px; }
//         .cn-select-icon { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); pointer-events: none; color: #aaa; }
//         .cn-filter-label { font-size: 10px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: #b0adc4; margin-right: -4px; }
//         .cn-date-input { border: 1.5px solid #d0d0e8; border-radius: 9px; padding: 8px 10px; font-size: 12px; font-family: 'DM Sans', sans-serif; outline: none; background: #f8f8fc; }
//         .cn-amount-input { width: 90px; border: 1.5px solid #d0d0e8; border-radius: 9px; padding: 8px 10px; font-size: 12px; font-family: 'JetBrains Mono', monospace; outline: none; background: #f8f8fc; }

//         .cn-table-wrap { overflow-x: auto; }
//         .cn-table { width: 100%; border-collapse: collapse; font-size: 13px; }
//         .cn-table thead th { background: var(--indigo); color: #fff; padding: 10px 14px; font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap; text-align: left; }
//         .cn-table thead th.r { text-align: right; }
//         .cn-table thead th.c { text-align: center; }
//         .cn-table thead th.sortable { cursor: pointer; user-select: none; }
//         .cn-table thead th.sortable .sort-arrow { margin-left: 4px; opacity: 0.7; }
//         .cn-table tbody tr { border-bottom: 1px solid #f3f2f9; transition: background 0.1s; }
//         .cn-table tbody tr:hover { background: #f9f9fd; }
//         .cn-table tbody td { padding: 10px 14px; vertical-align: middle; }
//         .cn-no-cell { font-family: 'JetBrains Mono', monospace; font-weight: 700; color: var(--indigo); font-size: 12px; display: inline-flex; align-items: center; gap: 6px; }
//         .copy-btn { background: none; border: none; cursor: pointer; color: #bbb; display: inline-flex; padding: 2px; border-radius: 4px; }
//         .copy-btn:hover { color: var(--indigo); background: var(--indigo-bg); }
//         .src-tag { display: inline-block; background: #f3f3f9; border: 1px solid #e0e0ef; border-radius: 5px; font-size: 11px; color: #666; padding: 2px 8px; font-weight: 600; }
//         .src-ref { font-size: 11px; color: #888; margin-top: 2px; }
//         .amount-cell { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; color: #1a1a2e; text-align: right; }
//         .dash { color: #d8d5df; }

//         .status-pill { display: inline-block; padding: 3px 12px; border-radius: 20px; font-size: 11px; font-weight: 700; }
//         .pill-draft { background: #fff8e0; color: #b38600; }
//         .pill-issued { background: #e6f0ff; color: #1d5fd6; }
//         .pill-posted { background: #e8f9ee; color: #1a8a4a; }
//         .pill-cancelled { background: #fff0f0; color: #c0392b; }

//         .action-row { display: inline-flex; gap: 4px; align-items: center; justify-content: center; }
//         .icon-btn {
//           background: var(--indigo-bg); border: 1px solid var(--indigo-border); color: var(--indigo);
//           padding: 6px; border-radius: 7px; cursor: pointer; display: inline-flex; align-items: center;
//           transition: background 0.15s, opacity 0.15s;
//         }
//         .icon-btn:hover { background: var(--indigo-xlight); }
//         .icon-btn:disabled { opacity: 0.4; cursor: not-allowed; }
//         .icon-btn.post { background: #e8f9ee; border-color: #bdeccf; color: #1a8a4a; }
//         .icon-btn.post:hover { background: #d4f4de; }
//         .icon-btn.cancel { background: #fff0f0; border-color: #f5c6c6; color: #c0392b; }
//         .icon-btn.cancel:hover { background: #ffe0e0; }
//         .icon-btn.ledger { background: #f2edff; border-color: #d9caff; color: #6d28d9; }
//         .icon-btn.ledger:hover { background: #e6dbff; }

//         .cn-empty { text-align: center; padding: 52px 20px; }
//         .cn-empty-text { font-size: 14px; font-weight: 500; color: #c0bdc8; margin-top: 14px; }
//         .cn-empty-sub { font-size: 12px; margin-top: 5px; color: #d8d5df; }

//         .pagination-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 20px; font-size: 13px; color: #777; flex-wrap: wrap; gap: 10px; }
//         .page-btn { border: 1.5px solid #d0d0e8; background: #fff; border-radius: 7px; padding: 6px 14px; font-size: 12px; font-weight: 700; cursor: pointer; transition: opacity 0.15s; }
//         .page-btn:disabled { opacity: 0.4; cursor: not-allowed; }
//         .page-btn.primary { background: var(--indigo); color: #fff; border-color: var(--indigo); }
//       `}</style>

//       <div className="cn-root">
//         <div className="cn-header-row">
//           <div>
//             <div className="cn-eyebrow">Finance · Credit Notes</div>
//             <div className="cn-title">Credit Notes</div>
//             <div className="cn-subtitle">Manage all customer credit notes.</div>
//           </div>
//           <button className="btn btn-refresh" onClick={refresh}>
//             <RefreshCw size={14} /> Refresh
//           </button>
//         </div>

//         <div className="cn-kpi-grid">
//           <div className="cn-kpi-card">
//             <span className="cn-kpi-label">Total Credit Notes</span>
//             <span className="cn-kpi-value">{kpis.total}</span>
//           </div>
//           <div className="cn-kpi-card draft">
//             <span className="cn-kpi-label">Draft</span>
//             <span className="cn-kpi-value">{kpis.draft}</span>
//             <div className="cn-kpi-sub">{formatMoney(kpis.draftAmount)}</div>
//           </div>
//           <div className="cn-kpi-card issued">
//             <span className="cn-kpi-label">Issued</span>
//             <span className="cn-kpi-value">{kpis.issued}</span>
//             <div className="cn-kpi-sub">{formatMoney(kpis.issuedAmount)}</div>
//           </div>
//           <div className="cn-kpi-card posted">
//             <span className="cn-kpi-label">Posted</span>
//             <span className="cn-kpi-value">{kpis.posted}</span>
//             <div className="cn-kpi-sub">{formatMoney(kpis.postedAmount)}</div>
//           </div>
//           <div className="cn-kpi-card cancelled">
//             <span className="cn-kpi-label">Cancelled</span>
//             <span className="cn-kpi-value">{kpis.cancelled}</span>
//           </div>
//           <div className="cn-kpi-card amount">
//             <span className="cn-kpi-label">Total Credit Note Amount</span>
//             <span className="cn-kpi-value">{formatMoney(kpis.totalAmount)}</span>
//           </div>
//         </div>

//         <div className="cn-card">
//           <div className="cn-card-header">
//             <span className="cn-card-label">Credit Notes · {sorted.length} total</span>
//             {(FEATURES.exportExcel || FEATURES.exportPdf) && (
//               <div style={{ display: "flex", gap: 8 }}>
//                 {FEATURES.exportExcel && (
//                   <button className="btn btn-outline" onClick={() => exportFile("excel")}>
//                     <FileSpreadsheet size={14} /> Export Excel
//                   </button>
//                 )}
//                 {FEATURES.exportPdf && (
//                   <button className="btn btn-outline" onClick={() => exportFile("pdf")}>
//                     <FileDown size={14} /> Export PDF
//                   </button>
//                 )}
//               </div>
//             )}
//           </div>

//           <div className="filter-bar">
//             <input
//               className="cn-input"
//               placeholder="Search CN No / Customer / Reason / Remarks…"
//               value={search}
//               onChange={e => { setSearch(e.target.value); resetToPage1() }}
//             />

//             <div className="cn-select-wrap">
//               <select
//                 className="cn-select"
//                 value={statusFilter}
//                 onChange={e => { setStatusFilter(e.target.value as any); resetToPage1() }}
//               >
//                 <option value="ALL">All Status</option>
//                 <option value="DRAFT">Draft</option>
//                 <option value="ISSUED">Issued</option>
//                 <option value="POSTED">Posted</option>
//                 <option value="CANCELLED">Cancelled</option>
//               </select>
//               <span className="cn-select-icon"><ChevronDown size={14} /></span>
//             </div>

//             <div className="cn-select-wrap">
//               <select
//                 className="cn-select"
//                 value={sourceTypeFilter}
//                 onChange={e => { setSourceTypeFilter(e.target.value as any); resetToPage1() }}
//               >
//                 <option value="ALL">All Source Types</option>
//                 {Object.entries(SOURCE_TYPE_LABELS).map(([val, label]) => (
//                   <option key={val} value={val}>{label}</option>
//                 ))}
//               </select>
//               <span className="cn-select-icon"><ChevronDown size={14} /></span>
//             </div>

//             <div className="cn-select-wrap">
//               <select
//                 className="cn-select"
//                 value={customerFilter}
//                 onChange={e => { setCustomerFilter(e.target.value ? Number(e.target.value) : ""); resetToPage1() }}
//               >
//                 <option value="">All Customers</option>
//                 {customers.map(c => (
//                   <option key={c.id} value={c.id}>{c.name}</option>
//                 ))}
//               </select>
//               <span className="cn-select-icon"><ChevronDown size={14} /></span>
//             </div>

//             <span className="cn-filter-label">Date</span>
//             <input type="date" className="cn-date-input" value={dateFrom}
//               onChange={e => { setDateFrom(e.target.value); resetToPage1() }} />
//             <span style={{ color: "#ccc" }}>–</span>
//             <input type="date" className="cn-date-input" value={dateTo}
//               onChange={e => { setDateTo(e.target.value); resetToPage1() }} />

//             <span className="cn-filter-label">Amount</span>
//             <input type="number" className="cn-amount-input" placeholder="Min" value={amountMin}
//               onChange={e => { setAmountMin(e.target.value); resetToPage1() }} />
//             <span style={{ color: "#ccc" }}>–</span>
//             <input type="number" className="cn-amount-input" placeholder="Max" value={amountMax}
//               onChange={e => { setAmountMax(e.target.value); resetToPage1() }} />
//           </div>

//           <div className="cn-table-wrap">
//             <table className="cn-table">
//               <thead>
//                 <tr>
//                   <th>S.No</th>
//                   <th className="sortable" onClick={() => toggleSort(setSortField, setSortOrder, sortField, sortOrder, "credit_note_no")}>
//                     Credit Note No {sortField === "credit_note_no" && <span className="sort-arrow">{sortOrder === "asc" ? "↑" : "↓"}</span>}
//                   </th>
//                   <th className="sortable" onClick={() => toggleSort(setSortField, setSortOrder, sortField, sortOrder, "customer")}>
//                     Customer {sortField === "customer" && <span className="sort-arrow">{sortOrder === "asc" ? "↑" : "↓"}</span>}
//                   </th>
//                   <th>Source Type</th>
//                   <th>Source Reference</th>
//                   <th className="r sortable" onClick={() => toggleSort(setSortField, setSortOrder, sortField, sortOrder, "amount")}>
//                     Amount {sortField === "amount" && <span className="sort-arrow">{sortOrder === "asc" ? "↑" : "↓"}</span>}
//                   </th>
//                   <th className="c">Status</th>
//                   <th>Created By</th>
//                   <th className="sortable" onClick={() => toggleSort(setSortField, setSortOrder, sortField, sortOrder, "date")}>
//                     Created Date {sortField === "date" && <span className="sort-arrow">{sortOrder === "asc" ? "↑" : "↓"}</span>}
//                   </th>
//                   <th>Last Updated</th>
//                   <th className="c">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {paginated.map((cn, idx) => {
//                   const isActing = actioningId === cn.id
//                   const rowNo = (currentPage - 1) * pageSize + idx + 1
//                   const sourceRef = cn.claim_no || cn.invoice_no
//                   const sourceRefLabel = cn.claim_no ? "Claim" : cn.invoice_no ? "Invoice" : null
//                   return (
//                     <tr key={cn.id}>
//                       <td>{rowNo}</td>
//                       <td>
//                         <span className="cn-no-cell">
//                           {cn.credit_note_no}
//                           <button className="copy-btn" title="Copy" onClick={() => copyCreditNoteNo(cn.credit_note_no)}>
//                             <Copy size={12} />
//                           </button>
//                         </span>
//                       </td>
//                       <td>{cn.customer_name}</td>
//                       <td><span className="src-tag">{SOURCE_TYPE_LABELS[cn.source_type]}</span></td>
//                       <td>
//                         {sourceRef ? (
//                           <div className="src-ref">{sourceRefLabel}: {sourceRef}</div>
//                         ) : <span className="dash">—</span>}
//                       </td>
//                       <td className="amount-cell">{formatMoney(cn.amount)}</td>
//                       <td style={{ textAlign: "center" }}><StatusPill status={cn.status} /></td>
//                       <td>{cn.created_by_name || cn.created_by}</td>
//                       <td>{formatDate(cn.created_at)}</td>
//                       <td>{formatDateTime(cn.updated_at)}</td>
//                       <td style={{ textAlign: "center" }}>
//                         <div className="action-row">
//                           <button className="icon-btn" title="View" onClick={() => navigate(`/finance/credit-notes/${cn.id}`)}>
//                             <Eye size={16} />
//                           </button>

//                           {cn.status === "DRAFT" && (
//                             <button className="icon-btn" title="Issue" disabled={isActing}
//                               onClick={() => issueCreditNote(cn.id)}>
//                               <FileCheck2 size={16} />
//                             </button>
//                           )}

//                           {cn.status === "ISSUED" && (
//                             <button className="icon-btn post" title="Post to Ledger" disabled={isActing}
//                               onClick={() => postCreditNote(cn.id)}>
//                               <BookCheck size={16} />
//                             </button>
//                           )}

//                           {(cn.status === "DRAFT" || cn.status === "ISSUED") && (
//                             <button className="icon-btn cancel" title="Cancel" disabled={isActing}
//                               onClick={() => cancelCreditNote(cn.id)}>
//                               <Ban size={16} />
//                             </button>
//                           )}

//                           {FEATURES.print && (cn.status === "ISSUED" || cn.status === "POSTED") && (
//                             <button className="icon-btn" title="Print" onClick={() => printCreditNote(cn.id)}>
//                               <Printer size={16} />
//                             </button>
//                           )}

//                           {FEATURES.ledger && cn.status === "POSTED" && (
//                             <button className="icon-btn ledger" title="View Ledger Entry" onClick={() => viewLedger(cn.id, cn.customer_id)}>
//                               <BookOpenCheck size={16} />
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   )
//                 })}
//                 {paginated.length === 0 && (
//                   <tr>
//                     <td colSpan={11}>
//                       <div className="cn-empty">
//                         <Receipt size={40} strokeWidth={1} color="#c7d2fe" />
//                         <div className="cn-empty-text">No credit notes found</div>
//                         <div className="cn-empty-sub">Try adjusting your search or filters</div>
//                       </div>
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           <div className="pagination-row">
//             <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
//               <span>Rows per page</span>
//               <div className="cn-select-wrap">
//                 <select
//                   className="cn-select"
//                   style={{ minWidth: 70, padding: "6px 26px 6px 10px" }}
//                   value={pageSize}
//                   onChange={e => { setPageSize(Number(e.target.value)); resetToPage1() }}
//                 >
//                   <option value={10}>10</option>
//                   <option value={25}>25</option>
//                   <option value={50}>50</option>
//                   <option value={100}>100</option>
//                 </select>
//                 <span className="cn-select-icon" style={{ right: 8 }}><ChevronDown size={12} /></span>
//               </div>
//               <span>· Page {currentPage} of {totalPages}</span>
//             </div>
//             <div style={{ display: "flex", gap: 8 }}>
//               <button className="page-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</button>
//               <button className="page-btn primary" disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(p => p + 1)}>Next</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

// /* ================= SORT HELPER ================= */

// function toggleSort(
//   setSortField: (f: SortField) => void,
//   setSortOrder: (o: "asc" | "desc") => void,
//   currentField: SortField,
//   currentOrder: "asc" | "desc",
//   field: SortField,
// ) {
//   if (currentField === field) {
//     setSortOrder(currentOrder === "asc" ? "desc" : "asc")
//   } else {
//     setSortField(field)
//     setSortOrder("desc")
//   }
// }







// v2


"use client"

import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"
import {
  RefreshCw,
  ChevronDown,
  Eye,
  FileCheck2,
  BookCheck,
  Ban,
  Printer,
  FileSpreadsheet,
  FileDown,
  Receipt,
  Copy,
  BookOpenCheck,
} from "lucide-react"
import toast from "react-hot-toast"

/* ================= TYPES ================= */

type CreditNoteStatus =
  | "DRAFT"
  | "ISSUED"
  | "POSTED"
  | "CANCELLED"

type SourceType =
  | "CLAIM"
  | "SALES_RETURN"
  | "PURCHASE_RETURN"
  | "DAMAGE"
  | "EXPIRY"
  | "PRICE_DIFFERENCE"
  | "MANUAL"

type PartyType = "ALL" | "CUSTOMER" | "VENDOR"

interface CreditNote {
  id: number
  credit_note_no: string

  customer_id?: number | null
  customer_name?: string | null

  vendor_id?: number | null
  vendor_name?: string | null

  source_type: SourceType
  source_id: number

  claim_id?: number | null
  claim_no?: string | null

  invoice_id?: number | null
  invoice_no?: string | null

  purchase_invoice_id?: number | null
  purchase_invoice_no?: string | null

  purchase_return_id?: number | null
  purchase_return_no?: string | null

  amount: number | string
  status: CreditNoteStatus

  reason?: string
  remarks?: string

  created_by?: string | number
  created_by_name?: string

  created_at: string
  updated_at?: string
}

interface CustomerLite {
  id: number
  name: string
}

interface VendorLite {
  id: number
  name: string
}

/* ================= FEATURE FLAGS ================= */

const FEATURES = {
  print: false,
  exportExcel: false,
  exportPdf: false,
  ledger: true,
}

/* ================= LABELS ================= */

const SOURCE_TYPE_LABELS: Record<SourceType, string> = {
  CLAIM: "Claim",
  SALES_RETURN: "Sales Return",
  PURCHASE_RETURN: "Purchase Return",
  DAMAGE: "Damage",
  EXPIRY: "Expiry",
  PRICE_DIFFERENCE: "Price Difference",
  MANUAL: "Manual",
}

const STATUS_LABELS: Record<CreditNoteStatus, string> = {
  DRAFT: "Draft",
  ISSUED: "Issued",
  POSTED: "Posted",
  CANCELLED: "Cancelled",
}

type SortField =
  | "date"
  | "credit_note_no"
  | "party"
  | "amount"

/* ================= HELPERS ================= */

const formatMoney = (v?: number | string) => {
  const amount = Number(v)

  if (
    v === undefined ||
    v === null ||
    isNaN(amount)
  ) {
    return "₹0.00"
  }

  return `₹${amount.toFixed(2)}`
}

const toNumber = (v?: number | string) => {
  const n = Number(v)
  return isNaN(n) ? 0 : n
}

const formatDate = (v?: string) => {
  if (!v) return "-"

  const d = new Date(v)

  return isNaN(d.getTime())
    ? "-"
    : d.toLocaleDateString("en-IN")
}

const formatDateTime = (v?: string) => {
  if (!v) return "-"

  const d = new Date(v)

  return isNaN(d.getTime())
    ? "-"
    : d.toLocaleString("en-IN")
}

function StatusPill({
  status,
}: {
  status: CreditNoteStatus
}) {
  const cls =
    status === "DRAFT"
      ? "pill-draft"
      : status === "ISSUED"
        ? "pill-issued"
        : status === "POSTED"
          ? "pill-posted"
          : "pill-cancelled"

  return (
    <span className={`status-pill ${cls}`}>
      {STATUS_LABELS[status]}
    </span>
  )
}

/* ================= PAGE ================= */

export default function CreditNoteListPage() {
  const navigate = useNavigate()

  const [creditNotes, setCreditNotes] = useState<
    CreditNote[]
  >([])

  const [customers, setCustomers] = useState<
    CustomerLite[]
  >([])

  const [vendors, setVendors] = useState<
    VendorLite[]
  >([])

  const [loading, setLoading] = useState(true)

  const [actioningId, setActioningId] =
    useState<number | null>(null)

  /* search */

  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] =
    useState("")

  /* filters */

  const [statusFilter, setStatusFilter] =
    useState<"ALL" | CreditNoteStatus>("ALL")

  const [sourceTypeFilter, setSourceTypeFilter] =
    useState<"ALL" | SourceType>("ALL")

  const [partyTypeFilter, setPartyTypeFilter] =
    useState<PartyType>("ALL")

  const [customerFilter, setCustomerFilter] =
    useState<number | "">("")

  const [vendorFilter, setVendorFilter] =
    useState<number | "">("")

  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")

  const [amountMin, setAmountMin] = useState("")
  const [amountMax, setAmountMax] = useState("")

  /* sorting */

  const [sortField, setSortField] =
    useState<SortField>("date")

  const [sortOrder, setSortOrder] =
    useState<"asc" | "desc">("desc")

  /* pagination */

  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    const t = setTimeout(
      () => setDebouncedSearch(search),
      400,
    )

    return () => clearTimeout(t)
  }, [search])

  /* ================= LOAD ================= */

  const loadData = async () => {
    try {
      setLoading(true)

      const requests: Promise<any>[] = [
        api.get("/finance/credit-notes"),
        api.get("/customers/"),
      ]

      let vendorRequest: Promise<any> | null = null

      try {
        vendorRequest = api.get("/vendors/")
        requests.push(vendorRequest)
      } catch {
        // Vendor endpoint may not be available.
      }

      const results = await Promise.allSettled(
        requests,
      )

      const cnResult = results[0]
      const customerResult = results[1]
      const vendorResult = results[2]

      if (cnResult.status === "fulfilled") {
        setCreditNotes(
          cnResult.value.data || [],
        )
      }

      if (
        customerResult.status ===
        "fulfilled"
      ) {
        setCustomers(
          customerResult.value.data || [],
        )
      }

      if (
        vendorResult &&
        vendorResult.status ===
          "fulfilled"
      ) {
        setVendors(
          vendorResult.value.data || [],
        )
      }
    } catch (err: any) {
      toast.error(
        err?.response?.data?.detail ||
          "Failed to load credit notes",
      )
    } finally {
      setLoading(false)
    }
  }

  const refresh = async () => {
    await loadData()
    toast.success("Credit notes refreshed")
  }

  /* ================= PARTY ================= */

  const getPartyName = (
    cn: CreditNote,
  ) => {
    if (cn.vendor_id) {
      return (
        cn.vendor_name ||
        vendors.find(
          v => v.id === cn.vendor_id,
        )?.name ||
        `Vendor #${cn.vendor_id}`
      )
    }

    if (cn.customer_id) {
      return (
        cn.customer_name ||
        customers.find(
          c => c.id === cn.customer_id,
        )?.name ||
        `Customer #${cn.customer_id}`
      )
    }

    return "-"
  }

  const getPartyType = (
    cn: CreditNote,
  ) => {
    if (cn.vendor_id) return "Vendor"
    if (cn.customer_id) return "Customer"
    return "-"
  }

  /* ================= SOURCE REFERENCE ================= */

  const getSourceReference = (
    cn: CreditNote,
  ) => {
    if (
      cn.source_type ===
      "PURCHASE_RETURN"
    ) {
      const returnRef =
        cn.purchase_return_no ||
        (
          cn.purchase_return_id
            ? `#${cn.purchase_return_id}`
            : null
        )

      const invoiceRef =
        cn.purchase_invoice_no ||
        (
          cn.purchase_invoice_id
            ? `#${cn.purchase_invoice_id}`
            : null
        )

      if (returnRef && invoiceRef) {
        return `PR: ${returnRef} · PI: ${invoiceRef}`
      }

      if (returnRef) {
        return `Purchase Return: ${returnRef}`
      }

      if (invoiceRef) {
        return `Purchase Invoice: ${invoiceRef}`
      }
    }

    if (cn.claim_no) {
      return `Claim: ${cn.claim_no}`
    }

    if (cn.invoice_no) {
      return `Invoice: ${cn.invoice_no}`
    }

    if (cn.source_id) {
      return `#${cn.source_id}`
    }

    return "-"
  }

  /* ================= KPIs ================= */

  const kpis = useMemo(() => {
    const total = creditNotes.length

    const draft = creditNotes.filter(
      c => c.status === "DRAFT",
    )

    const issued = creditNotes.filter(
      c => c.status === "ISSUED",
    )

    const posted = creditNotes.filter(
      c => c.status === "POSTED",
    )

    const cancelled = creditNotes.filter(
      c => c.status === "CANCELLED",
    )

    const sumAmount = (
      arr: CreditNote[],
    ) =>
      arr.reduce(
        (s, c) =>
          s + toNumber(c.amount),
        0,
      )

    const totalAmount =
      creditNotes.reduce(
        (s, c) =>
          s + toNumber(c.amount),
        0,
      )

    return {
      total,
      draft: draft.length,
      issued: issued.length,
      posted: posted.length,
      cancelled: cancelled.length,
      draftAmount: sumAmount(draft),
      issuedAmount: sumAmount(issued),
      postedAmount: sumAmount(posted),
      totalAmount,
    }
  }, [creditNotes])

  /* ================= FILTER ================= */

  const filtered = useMemo(() => {
    return creditNotes.filter(c => {
      const q =
        debouncedSearch.toLowerCase()

      const partyName =
        getPartyName(c).toLowerCase()

      const matchesSearch =
        !q ||
        c.credit_note_no
          ?.toLowerCase()
          .includes(q) ||
        partyName.includes(q) ||
        SOURCE_TYPE_LABELS[
          c.source_type
        ]
          ?.toLowerCase()
          .includes(q) ||
        getSourceReference(c)
          .toLowerCase()
          .includes(q) ||
        (c.reason || "")
          .toLowerCase()
          .includes(q) ||
        (c.remarks || "")
          .toLowerCase()
          .includes(q)

      const matchesStatus =
        statusFilter === "ALL" ||
        c.status === statusFilter

      const matchesSource =
        sourceTypeFilter === "ALL" ||
        c.source_type ===
          sourceTypeFilter

      const matchesPartyType =
        partyTypeFilter === "ALL" ||
        (partyTypeFilter ===
          "VENDOR" &&
          !!c.vendor_id) ||
        (partyTypeFilter ===
          "CUSTOMER" &&
          !!c.customer_id)

      const matchesCustomer =
        !customerFilter ||
        c.customer_id ===
          customerFilter

      const matchesVendor =
        !vendorFilter ||
        c.vendor_id === vendorFilter

      const created =
        new Date(
          c.created_at,
        ).getTime()

      const matchesFrom =
        !dateFrom ||
        created >=
          new Date(
            dateFrom,
          ).getTime()

      const matchesTo =
        !dateTo ||
        created <=
          new Date(
            dateTo,
          ).getTime() +
            86_399_000

      const min = amountMin
        ? Number(amountMin)
        : null

      const max = amountMax
        ? Number(amountMax)
        : null

      const amountVal =
        toNumber(c.amount)

      const matchesMin =
        min === null ||
        amountVal >= min

      const matchesMax =
        max === null ||
        amountVal <= max

      return (
        matchesSearch &&
        matchesStatus &&
        matchesSource &&
        matchesPartyType &&
        matchesCustomer &&
        matchesVendor &&
        matchesFrom &&
        matchesTo &&
        matchesMin &&
        matchesMax
      )
    })
  }, [
    creditNotes,
    debouncedSearch,
    statusFilter,
    sourceTypeFilter,
    partyTypeFilter,
    customerFilter,
    vendorFilter,
    dateFrom,
    dateTo,
    amountMin,
    amountMax,
    customers,
    vendors,
  ])

  /* ================= SORT ================= */

  const sorted = useMemo(() => {
    const copy = [...filtered]

    copy.sort((a, b) => {
      let cmp = 0

      if (sortField === "date") {
        cmp =
          new Date(
            a.created_at,
          ).getTime() -
          new Date(
            b.created_at,
          ).getTime()
      }

      if (
        sortField ===
        "credit_note_no"
      ) {
        cmp =
          a.credit_note_no.localeCompare(
            b.credit_note_no,
          )
      }

      if (sortField === "party") {
        cmp =
          getPartyName(a).localeCompare(
            getPartyName(b),
          )
      }

      if (sortField === "amount") {
        cmp =
          toNumber(a.amount) -
          toNumber(b.amount)
      }

      return sortOrder === "asc"
        ? cmp
        : -cmp
    })

    return copy
  }, [
    filtered,
    sortField,
    sortOrder,
    customers,
    vendors,
  ])

  const totalPages =
    Math.ceil(
      sorted.length / pageSize,
    ) || 1

  const paginated =
    sorted.slice(
      (currentPage - 1) *
        pageSize,
      currentPage * pageSize,
    )

  const resetToPage1 = () =>
    setCurrentPage(1)

  /* ================= ACTIONS ================= */

  const runAction = async (
    id: number,
    action: string,
    successMsg: string,
  ) => {
    try {
      setActioningId(id)

      await api.post(
        `/finance/credit-notes/${id}/${action}`,
        {},
      )

      await loadData()

      toast.success(successMsg)
    } catch (err: any) {
      toast.error(
        err?.response?.data?.detail ||
          `Failed to ${action.replace(
            "-",
            " ",
          )} credit note`,
      )
    } finally {
      setActioningId(null)
    }
  }

  const issueCreditNote = (
    id: number,
  ) => {
    if (
      !confirm(
        "Issue this credit note?",
      )
    ) {
      return
    }

    runAction(
      id,
      "issue",
      "Credit note issued",
    )
  }

  const postCreditNote = (
    id: number,
  ) => {
    if (
      !confirm(
        "Post this credit note? This will update the finance ledger.",
      )
    ) {
      return
    }

    runAction(
      id,
      "post",
      "Credit note posted to ledger",
    )
  }

  const cancelCreditNote = (
    id: number,
  ) => {
    if (
      !confirm(
        "Cancel this credit note? This cannot be undone.",
      )
    ) {
      return
    }

    runAction(
      id,
      "cancel",
      "Credit note cancelled",
    )
  }

  const printCreditNote = (
    id: number,
  ) => {
    navigate(
      `/finance/credit-notes/${id}/print`,
    )
  }

  const viewLedger = (
    cn: CreditNote,
  ) => {
    navigate(
      `/finance/credit-notes/${cn.id}/ledger`,
    )
  }

  const copyCreditNoteNo = (
    no: string,
  ) => {
    navigator.clipboard.writeText(no)
    toast.success(`Copied ${no}`)
  }

  /* ================= EXPORT ================= */

  const exportFile = async (
    format: "excel" | "pdf",
  ) => {
    try {
      const res = await api.get(
        `/finance/credit-notes/export`,
        {
          params: { format },
          responseType: "blob",
        },
      )

      const url =
        window.URL.createObjectURL(
          new Blob([res.data]),
        )

      const link =
        document.createElement("a")

      link.href = url

      link.download = `credit-notes.${
        format === "excel"
          ? "xlsx"
          : "pdf"
      }`

      document.body.appendChild(link)

      link.click()

      link.remove()

      window.URL.revokeObjectURL(url)
    } catch {
      toast.error(
        `Failed to export ${format.toUpperCase()}`,
      )
    }
  }

  if (loading) {
    return (
      <div className="cn-root">
        <div className="cn-empty">
          <Receipt
            size={40}
            strokeWidth={1}
            color="#c7d2fe"
          />
          <div className="cn-empty-text">
            Loading…
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        :root {
          --indigo: #4338ca;
          --indigo-xlight: #e0e7ff;
          --indigo-bg: #eef2ff;
          --indigo-border: #c7d2fe;
        }

        .cn-root {
          font-family: 'DM Sans', sans-serif;
          background: #f5f5f8;
          min-height: 100vh;
          padding: 36px 32px 64px;
          color: #1a1a2e;
        }

        .cn-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 24px;
        }

        .cn-eyebrow {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--indigo);
          margin-bottom: 5px;
        }

        .cn-title {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -0.6px;
          line-height: 1;
        }

        .cn-subtitle {
          font-size: 13px;
          color: #888;
          margin-top: 6px;
        }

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
        }

        .btn:hover {
          opacity: 0.88;
        }

        .btn-refresh {
          background: var(--indigo);
          color: #fff;
        }

        .btn-outline {
          background: #fff;
          color: #444;
          border: 1.5px solid #d0d0e8;
        }

        .cn-kpi-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 14px;
          margin-bottom: 18px;
        }

        @media (max-width: 1100px) {
          .cn-kpi-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 620px) {
          .cn-kpi-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .cn-kpi-card {
          background: #fff;
          border: 1.5px solid #e0e0ef;
          border-radius: 12px;
          padding: 14px 16px;
        }

        .cn-kpi-label {
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #b0adc4;
          display: block;
          margin-bottom: 6px;
        }

        .cn-kpi-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 20px;
          font-weight: 700;
        }

        .cn-kpi-sub {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          margin-top: 3px;
          color: #999;
        }

        .cn-kpi-card.amount {
          background: var(--indigo-bg);
          border-color: var(--indigo-border);
        }

        .cn-kpi-card.amount .cn-kpi-value {
          color: var(--indigo);
        }

        .cn-kpi-card.draft .cn-kpi-value {
          color: #b38600;
        }

        .cn-kpi-card.issued .cn-kpi-value {
          color: #1d5fd6;
        }

        .cn-kpi-card.posted .cn-kpi-value {
          color: #1a8a4a;
        }

        .cn-kpi-card.cancelled .cn-kpi-value {
          color: #c0392b;
        }

        .cn-card {
          background: #fff;
          border: 1.5px solid #e0e0ef;
          border-radius: 14px;
          overflow: hidden;
          margin-bottom: 16px;
        }

        .cn-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 20px;
          border-bottom: 1px solid #ededf7;
          background: #f8f8fc;
          flex-wrap: wrap;
          gap: 10px;
        }

        .cn-card-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #aaa;
        }

        .filter-bar {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          align-items: center;
          padding: 16px 20px;
          border-bottom: 1px solid #ededf7;
        }

        .cn-input,
        .cn-select {
          appearance: none;
          border: 1.5px solid #d0d0e8;
          border-radius: 9px;
          padding: 9px 14px;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          background: #f8f8fc;
          outline: none;
          color: #1a1a2e;
        }

        .cn-input {
          min-width: 220px;
        }

        .cn-select-wrap {
          position: relative;
          display: inline-block;
        }

        .cn-select {
          padding-right: 32px;
          min-width: 150px;
        }

        .cn-select-icon {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          color: #aaa;
        }

        .cn-filter-label {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          color: #b0adc4;
        }

        .cn-date-input {
          border: 1.5px solid #d0d0e8;
          border-radius: 9px;
          padding: 8px 10px;
          font-size: 12px;
          background: #f8f8fc;
        }

        .cn-amount-input {
          width: 90px;
          border: 1.5px solid #d0d0e8;
          border-radius: 9px;
          padding: 8px 10px;
          font-size: 12px;
          font-family: 'JetBrains Mono', monospace;
          background: #f8f8fc;
        }

        .cn-table-wrap {
          overflow-x: auto;
        }

        .cn-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }

        .cn-table thead th {
          background: var(--indigo);
          color: #fff;
          padding: 10px 14px;
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          white-space: nowrap;
          text-align: left;
        }

        .cn-table thead th.r {
          text-align: right;
        }

        .cn-table thead th.c {
          text-align: center;
        }

        .cn-table thead th.sortable {
          cursor: pointer;
        }

        .cn-table tbody tr {
          border-bottom: 1px solid #f3f2f9;
        }

        .cn-table tbody tr:hover {
          background: #f9f9fd;
        }

        .cn-table tbody td {
          padding: 10px 14px;
          vertical-align: middle;
        }

        .cn-no-cell {
          font-family: 'JetBrains Mono', monospace;
          font-weight: 700;
          color: var(--indigo);
          font-size: 12px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .copy-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #bbb;
          display: inline-flex;
          padding: 2px;
        }

        .src-tag {
          display: inline-block;
          background: #f3f3f9;
          border: 1px solid #e0e0ef;
          border-radius: 5px;
          font-size: 11px;
          color: #666;
          padding: 2px 8px;
          font-weight: 600;
        }

        .src-ref {
          font-size: 11px;
          color: #888;
        }

        .party-type {
          font-size: 10px;
          color: #999;
          text-transform: uppercase;
          font-weight: 700;
          margin-bottom: 2px;
        }

        .amount-cell {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          font-weight: 700;
          text-align: right;
        }

        .dash {
          color: #d8d5df;
        }

        .status-pill {
          display: inline-block;
          padding: 3px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
        }

        .pill-draft {
          background: #fff8e0;
          color: #b38600;
        }

        .pill-issued {
          background: #e6f0ff;
          color: #1d5fd6;
        }

        .pill-posted {
          background: #e8f9ee;
          color: #1a8a4a;
        }

        .pill-cancelled {
          background: #fff0f0;
          color: #c0392b;
        }

        .action-row {
          display: inline-flex;
          gap: 4px;
          align-items: center;
          justify-content: center;
        }

        .icon-btn {
          background: var(--indigo-bg);
          border: 1px solid var(--indigo-border);
          color: var(--indigo);
          padding: 6px;
          border-radius: 7px;
          cursor: pointer;
          display: inline-flex;
        }

        .icon-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .icon-btn.post {
          background: #e8f9ee;
          border-color: #bdeccf;
          color: #1a8a4a;
        }

        .icon-btn.cancel {
          background: #fff0f0;
          border-color: #f5c6c6;
          color: #c0392b;
        }

        .icon-btn.ledger {
          background: #f2edff;
          border-color: #d9caff;
          color: #6d28d9;
        }

        .cn-empty {
          text-align: center;
          padding: 52px 20px;
        }

        .cn-empty-text {
          font-size: 14px;
          font-weight: 500;
          color: #c0bdc8;
          margin-top: 14px;
        }

        .cn-empty-sub {
          font-size: 12px;
          margin-top: 5px;
          color: #d8d5df;
        }

        .pagination-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 20px;
          font-size: 13px;
          color: #777;
          flex-wrap: wrap;
          gap: 10px;
        }

        .page-btn {
          border: 1.5px solid #d0d0e8;
          background: #fff;
          border-radius: 7px;
          padding: 6px 14px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        .page-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .page-btn.primary {
          background: var(--indigo);
          color: #fff;
          border-color: var(--indigo);
        }
      `}</style>

      <div className="cn-root">

        {/* HEADER */}

        <div className="cn-header-row">
          <div>
            <div className="cn-eyebrow">
              Finance · Credit Notes
            </div>

            <div className="cn-title">
              Credit Notes
            </div>

            <div className="cn-subtitle">
              Manage customer and vendor credit notes.
            </div>
          </div>

          <button
            className="btn btn-refresh"
            onClick={refresh}
          >
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>

        {/* KPIs */}

        <div className="cn-kpi-grid">

          <div className="cn-kpi-card">
            <span className="cn-kpi-label">
              Total Credit Notes
            </span>

            <span className="cn-kpi-value">
              {kpis.total}
            </span>
          </div>

          <div className="cn-kpi-card draft">
            <span className="cn-kpi-label">
              Draft
            </span>

            <span className="cn-kpi-value">
              {kpis.draft}
            </span>

            <div className="cn-kpi-sub">
              {formatMoney(
                kpis.draftAmount,
              )}
            </div>
          </div>

          <div className="cn-kpi-card issued">
            <span className="cn-kpi-label">
              Issued
            </span>

            <span className="cn-kpi-value">
              {kpis.issued}
            </span>

            <div className="cn-kpi-sub">
              {formatMoney(
                kpis.issuedAmount,
              )}
            </div>
          </div>

          <div className="cn-kpi-card posted">
            <span className="cn-kpi-label">
              Posted
            </span>

            <span className="cn-kpi-value">
              {kpis.posted}
            </span>

            <div className="cn-kpi-sub">
              {formatMoney(
                kpis.postedAmount,
              )}
            </div>
          </div>

          <div className="cn-kpi-card cancelled">
            <span className="cn-kpi-label">
              Cancelled
            </span>

            <span className="cn-kpi-value">
              {kpis.cancelled}
            </span>
          </div>

          <div className="cn-kpi-card amount">
            <span className="cn-kpi-label">
              Total Credit Note Amount
            </span>

            <span className="cn-kpi-value">
              {formatMoney(
                kpis.totalAmount,
              )}
            </span>
          </div>

        </div>

        {/* TABLE CARD */}

        <div className="cn-card">

          <div className="cn-card-header">
            <span className="cn-card-label">
              Credit Notes · {sorted.length} total
            </span>

            {(FEATURES.exportExcel ||
              FEATURES.exportPdf) && (
              <div
                style={{
                  display: "flex",
                  gap: 8,
                }}
              >
                {FEATURES.exportExcel && (
                  <button
                    className="btn btn-outline"
                    onClick={() =>
                      exportFile("excel")
                    }
                  >
                    <FileSpreadsheet
                      size={14}
                    />
                    Export Excel
                  </button>
                )}

                {FEATURES.exportPdf && (
                  <button
                    className="btn btn-outline"
                    onClick={() =>
                      exportFile("pdf")
                    }
                  >
                    <FileDown size={14} />
                    Export PDF
                  </button>
                )}
              </div>
            )}
          </div>

          {/* FILTERS */}

          <div className="filter-bar">

            <input
              className="cn-input"
              placeholder="Search CN / Customer / Vendor / Reference…"
              value={search}
              onChange={e => {
                setSearch(e.target.value)
                resetToPage1()
              }}
            />

            <div className="cn-select-wrap">
              <select
                className="cn-select"
                value={partyTypeFilter}
                onChange={e => {
                  setPartyTypeFilter(
                    e.target.value as PartyType,
                  )
                  setCustomerFilter("")
                  setVendorFilter("")
                  resetToPage1()
                }}
              >
                <option value="ALL">
                  All Parties
                </option>

                <option value="CUSTOMER">
                  Customers
                </option>

                <option value="VENDOR">
                  Vendors
                </option>
              </select>

              <span className="cn-select-icon">
                <ChevronDown size={14} />
              </span>
            </div>

            {partyTypeFilter !== "VENDOR" && (
              <div className="cn-select-wrap">
                <select
                  className="cn-select"
                  value={customerFilter}
                  onChange={e => {
                    setCustomerFilter(
                      e.target.value
                        ? Number(
                            e.target.value,
                          )
                        : "",
                    )
                    resetToPage1()
                  }}
                >
                  <option value="">
                    All Customers
                  </option>

                  {customers.map(c => (
                    <option
                      key={c.id}
                      value={c.id}
                    >
                      {c.name}
                    </option>
                  ))}
                </select>

                <span className="cn-select-icon">
                  <ChevronDown size={14} />
                </span>
              </div>
            )}

            {partyTypeFilter !== "CUSTOMER" && (
              <div className="cn-select-wrap">
                <select
                  className="cn-select"
                  value={vendorFilter}
                  onChange={e => {
                    setVendorFilter(
                      e.target.value
                        ? Number(
                            e.target.value,
                          )
                        : "",
                    )
                    resetToPage1()
                  }}
                >
                  <option value="">
                    All Vendors
                  </option>

                  {vendors.map(v => (
                    <option
                      key={v.id}
                      value={v.id}
                    >
                      {v.name}
                    </option>
                  ))}
                </select>

                <span className="cn-select-icon">
                  <ChevronDown size={14} />
                </span>
              </div>
            )}

            <div className="cn-select-wrap">
              <select
                className="cn-select"
                value={statusFilter}
                onChange={e => {
                  setStatusFilter(
                    e.target.value as any,
                  )
                  resetToPage1()
                }}
              >
                <option value="ALL">
                  All Status
                </option>

                <option value="DRAFT">
                  Draft
                </option>

                <option value="ISSUED">
                  Issued
                </option>

                <option value="POSTED">
                  Posted
                </option>

                <option value="CANCELLED">
                  Cancelled
                </option>
              </select>

              <span className="cn-select-icon">
                <ChevronDown size={14} />
              </span>
            </div>

            <div className="cn-select-wrap">
              <select
                className="cn-select"
                value={sourceTypeFilter}
                onChange={e => {
                  setSourceTypeFilter(
                    e.target.value as any,
                  )
                  resetToPage1()
                }}
              >
                <option value="ALL">
                  All Source Types
                </option>

                {Object.entries(
                  SOURCE_TYPE_LABELS,
                ).map(
                  ([val, label]) => (
                    <option
                      key={val}
                      value={val}
                    >
                      {label}
                    </option>
                  ),
                )}
              </select>

              <span className="cn-select-icon">
                <ChevronDown size={14} />
              </span>
            </div>

            <span className="cn-filter-label">
              Date
            </span>

            <input
              type="date"
              className="cn-date-input"
              value={dateFrom}
              onChange={e => {
                setDateFrom(e.target.value)
                resetToPage1()
              }}
            />

            <span style={{ color: "#ccc" }}>
              –
            </span>

            <input
              type="date"
              className="cn-date-input"
              value={dateTo}
              onChange={e => {
                setDateTo(e.target.value)
                resetToPage1()
              }}
            />

            <span className="cn-filter-label">
              Amount
            </span>

            <input
              type="number"
              className="cn-amount-input"
              placeholder="Min"
              value={amountMin}
              onChange={e => {
                setAmountMin(e.target.value)
                resetToPage1()
              }}
            />

            <span style={{ color: "#ccc" }}>
              –
            </span>

            <input
              type="number"
              className="cn-amount-input"
              placeholder="Max"
              value={amountMax}
              onChange={e => {
                setAmountMax(e.target.value)
                resetToPage1()
              }}
            />

          </div>

          {/* TABLE */}

          <div className="cn-table-wrap">

            <table className="cn-table">

              <thead>

                <tr>

                  <th>S.No</th>

                  <th
                    className="sortable"
                    onClick={() =>
                      toggleSort(
                        setSortField,
                        setSortOrder,
                        sortField,
                        sortOrder,
                        "credit_note_no",
                      )
                    }
                  >
                    Credit Note No
                    {sortField ===
                      "credit_note_no" && (
                      <span>
                        {sortOrder ===
                        "asc"
                          ? " ↑"
                          : " ↓"}
                      </span>
                    )}
                  </th>

                  <th
                    className="sortable"
                    onClick={() =>
                      toggleSort(
                        setSortField,
                        setSortOrder,
                        sortField,
                        sortOrder,
                        "party",
                      )
                    }
                  >
                    Party
                    {sortField ===
                      "party" && (
                      <span>
                        {sortOrder ===
                        "asc"
                          ? " ↑"
                          : " ↓"}
                      </span>
                    )}
                  </th>

                  <th>
                    Source Type
                  </th>

                  <th>
                    Reference
                  </th>

                  <th
                    className="r sortable"
                    onClick={() =>
                      toggleSort(
                        setSortField,
                        setSortOrder,
                        sortField,
                        sortOrder,
                        "amount",
                      )
                    }
                  >
                    Amount
                    {sortField ===
                      "amount" && (
                      <span>
                        {sortOrder ===
                        "asc"
                          ? " ↑"
                          : " ↓"}
                      </span>
                    )}
                  </th>

                  <th className="c">
                    Status
                  </th>

                  <th>
                    Created By
                  </th>

                  <th>
                    Created Date
                  </th>

                  <th>
                    Last Updated
                  </th>

                  <th className="c">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {paginated.map(
                  (cn, idx) => {
                    const isActing =
                      actioningId ===
                      cn.id

                    const rowNo =
                      (currentPage - 1) *
                        pageSize +
                      idx +
                      1

                    return (
                      <tr
                        key={cn.id}
                      >

                        <td>
                          {rowNo}
                        </td>

                        <td>
                          <span className="cn-no-cell">

                            {cn.credit_note_no}

                            <button
                              className="copy-btn"
                              title="Copy"
                              onClick={() =>
                                copyCreditNoteNo(
                                  cn.credit_note_no,
                                )
                              }
                            >
                              <Copy
                                size={12}
                              />
                            </button>

                          </span>
                        </td>

                        <td>

                          <div className="party-type">
                            {getPartyType(
                              cn,
                            )}
                          </div>

                          <div>
                            {getPartyName(
                              cn,
                            )}
                          </div>

                        </td>

                        <td>
                          <span className="src-tag">
                            {
                              SOURCE_TYPE_LABELS[
                                cn.source_type
                              ]
                            }
                          </span>
                        </td>

                        <td>
                          <div className="src-ref">
                            {getSourceReference(
                              cn,
                            )}
                          </div>
                        </td>

                        <td className="amount-cell">
                          {formatMoney(
                            cn.amount,
                          )}
                        </td>

                        <td
                          style={{
                            textAlign:
                              "center",
                          }}
                        >
                          <StatusPill
                            status={
                              cn.status
                            }
                          />
                        </td>

                        <td>
                          {cn.created_by_name ||
                            cn.created_by ||
                            "-"}
                        </td>

                        <td>
                          {formatDate(
                            cn.created_at,
                          )}
                        </td>

                        <td>
                          {formatDateTime(
                            cn.updated_at,
                          )}
                        </td>

                        <td
                          style={{
                            textAlign:
                              "center",
                          }}
                        >

                          <div className="action-row">

                            <button
                              className="icon-btn"
                              title="View"
                              onClick={() =>
                                navigate(
                                  `/finance/credit-notes/${cn.id}`,
                                )
                              }
                            >
                              <Eye
                                size={16}
                              />
                            </button>

                            {cn.status ===
                              "DRAFT" && (
                              <button
                                className="icon-btn"
                                title="Issue"
                                disabled={
                                  isActing
                                }
                                onClick={() =>
                                  issueCreditNote(
                                    cn.id,
                                  )
                                }
                              >
                                <FileCheck2
                                  size={16}
                                />
                              </button>
                            )}

                            {cn.status ===
                              "ISSUED" && (
                              <button
                                className="icon-btn post"
                                title="Post to Ledger"
                                disabled={
                                  isActing
                                }
                                onClick={() =>
                                  postCreditNote(
                                    cn.id,
                                  )
                                }
                              >
                                <BookCheck
                                  size={16}
                                />
                              </button>
                            )}

                            {(cn.status ===
                              "DRAFT" ||
                              cn.status ===
                                "ISSUED") && (
                              <button
                                className="icon-btn cancel"
                                title="Cancel"
                                disabled={
                                  isActing
                                }
                                onClick={() =>
                                  cancelCreditNote(
                                    cn.id,
                                  )
                                }
                              >
                                <Ban
                                  size={16}
                                />
                              </button>
                            )}

                            {FEATURES.print &&
                              (cn.status ===
                                "ISSUED" ||
                                cn.status ===
                                  "POSTED") && (
                                <button
                                  className="icon-btn"
                                  title="Print"
                                  onClick={() =>
                                    printCreditNote(
                                      cn.id,
                                    )
                                  }
                                >
                                  <Printer
                                    size={16}
                                  />
                                </button>
                              )}

                            {FEATURES.ledger &&
                              cn.status ===
                                "POSTED" && (
                                <button
                                  className="icon-btn ledger"
                                  title="View Ledger"
                                  onClick={() =>
                                    viewLedger(cn)
                                  }
                                >
                                  <BookOpenCheck
                                    size={16}
                                  />
                                </button>
                              )}

                          </div>

                        </td>

                      </tr>
                    )
                  },
                )}

                {paginated.length ===
                  0 && (
                  <tr>
                    <td colSpan={11}>
                      <div className="cn-empty">
                        <Receipt
                          size={40}
                          strokeWidth={1}
                          color="#c7d2fe"
                        />

                        <div className="cn-empty-text">
                          No credit notes found
                        </div>

                        <div className="cn-empty-sub">
                          Try adjusting your search or filters
                        </div>
                      </div>
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

          {/* PAGINATION */}

          <div className="pagination-row">

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >

              <span>
                Rows per page
              </span>

              <div className="cn-select-wrap">

                <select
                  className="cn-select"
                  style={{
                    minWidth: 70,
                    padding:
                      "6px 26px 6px 10px",
                  }}
                  value={pageSize}
                  onChange={e => {
                    setPageSize(
                      Number(
                        e.target.value,
                      ),
                    )
                    resetToPage1()
                  }}
                >
                  <option value={10}>
                    10
                  </option>
                  <option value={25}>
                    25
                  </option>
                  <option value={50}>
                    50
                  </option>
                  <option value={100}>
                    100
                  </option>
                </select>

                <span className="cn-select-icon">
                  <ChevronDown size={12} />
                </span>

              </div>

              <span>
                · Page{" "}
                {currentPage} of{" "}
                {totalPages}
              </span>

            </div>

            <div
              style={{
                display: "flex",
                gap: 8,
              }}
            >

              <button
                className="page-btn"
                disabled={
                  currentPage === 1
                }
                onClick={() =>
                  setCurrentPage(
                    p => p - 1,
                  )
                }
              >
                Prev
              </button>

              <button
                className="page-btn primary"
                disabled={
                  currentPage ===
                    totalPages ||
                  totalPages === 0
                }
                onClick={() =>
                  setCurrentPage(
                    p => p + 1,
                  )
                }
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

/* ================= SORT HELPER ================= */

function toggleSort(
  setSortField: (
    f: SortField,
  ) => void,
  setSortOrder: (
    o: "asc" | "desc",
  ) => void,
  currentField: SortField,
  currentOrder: "asc" | "desc",
  field: SortField,
) {
  if (currentField === field) {
    setSortOrder(
      currentOrder === "asc"
        ? "desc"
        : "asc",
    )
  } else {
    setSortField(field)
    setSortOrder("desc")
  }
}