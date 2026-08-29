// "use client"

// import { useEffect, useMemo, useRef, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import { ChevronDown, Search, FileSpreadsheet, FileDown, Printer, Receipt } from "lucide-react"
// import toast from "react-hot-toast"

// /* ================= TYPES ================= */

// type VoucherType = "INVOICE" | "RECEIPT" | "CREDIT_NOTE" | "OPENING_BALANCE"
// type LedgerStatus = "UNPAID" | "PARTIAL_PAID" | "PAID"

// interface CustomerLite {
//   id: number
//   name: string
// }

// interface LedgerEntry {
//   id: number
//   date: string
//   voucher_type: VoucherType
//   document_no: string
//   reference?: string
//   narration?: string
//   debit: number
//   credit: number
//   running_balance: number
//   status?: LedgerStatus
//   source_id?: number
//   payment_mode?: string // e.g. UPI / Cash / Cheque / Bank Transfer — shown inline for RECEIPT rows
// }

// interface LedgerSummary {
//   opening_balance: number
//   total_debit: number
//   total_credit: number
//   closing_balance: number
//   outstanding_amount: number
// }

// interface LedgerResponse {
//   customer_id: number
//   customer_name: string
//   summary: LedgerSummary
//   // NOTE: backend returns this key as `transactions`, not `entries`.
//   transactions: LedgerEntry[]
// }

// /* ================= STATIC LABELS ================= */

// const VOUCHER_LABELS: Record<VoucherType, string> = {
//   INVOICE: "Invoice",
//   RECEIPT: "Receipt",
//   CREDIT_NOTE: "Credit Note",
//   OPENING_BALANCE: "Opening Balance",
// }

// /* ================= HELPERS ================= */

// const formatMoney = (v?: number) =>
//   `₹${(typeof v === "number" ? v : 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

// const formatSignedMoney = (v?: number) => {
//   const val = typeof v === "number" ? v : 0
//   return `${formatMoney(Math.abs(val))} ${val >= 0 ? "Dr" : "Cr"}`
// }

// const formatDate = (v?: string) => {
//   if (!v) return "-"
//   const d = new Date(v)
//   return isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-IN")
// }

// /** Defaults to the current Indian financial year (Apr 1 – Mar 31). */
// function getCurrentFYRange() {
//   const now = new Date()
//   const year = now.getFullYear()
//   const month = now.getMonth() // 0-indexed; 3 = April
//   const fyStartYear = month >= 3 ? year : year - 1
//   const pad = (n: number) => `${n}`.padStart(2, "0")
//   return {
//     from: `${fyStartYear}-04-01`,
//     to: `${fyStartYear + 1}-03-31`,
//   }
// }

// function voucherRowClass(type: VoucherType) {
//   switch (type) {
//     case "INVOICE":         return "row-invoice"
//     case "RECEIPT":         return "row-receipt"
//     case "CREDIT_NOTE":     return "row-credit-note"
//     case "OPENING_BALANCE": return "row-opening"
//     default:                return ""
//   }
// }

// function voucherBadgeClass(type: VoucherType) {
//   switch (type) {
//     case "INVOICE":         return "badge-invoice"
//     case "RECEIPT":         return "badge-receipt"
//     case "CREDIT_NOTE":     return "badge-credit-note"
//     case "OPENING_BALANCE": return "badge-opening"
//     default:                return ""
//   }
// }

// function statusBadgeClass(status?: LedgerStatus) {
//   switch (status) {
//     case "UNPAID":        return "status-unpaid"
//     case "PARTIAL_PAID":  return "status-partial"
//     case "PAID":          return "status-paid"
//     default:               return ""
//   }
// }

// function sourceRoute(entry: LedgerEntry): string | null {
//   if (!entry.source_id) return null
//   switch (entry.voucher_type) {
//     case "INVOICE":     return `/invoices/${entry.source_id}`
//     case "CREDIT_NOTE": return `/finance/credit-notes/${entry.source_id}`
//     case "RECEIPT":     return `/finance/receipts/${entry.source_id}`
//     default:            return null
//   }
// }

// /** Human-friendly narration for RECEIPT rows when payment_mode is present. */
// function narrationFor(entry: LedgerEntry): string | undefined {
//   if (entry.voucher_type === "RECEIPT" && entry.payment_mode) {
//     return entry.narration ? entry.narration : `Received via ${entry.payment_mode}`
//   }
//   return entry.narration
// }

// /* ================= PAGE ================= */

// export default function CustomerLedgerPage() {
//   const navigate = useNavigate()
//   const fy = getCurrentFYRange()

//   const [customers, setCustomers] = useState<CustomerLite[]>([])
//   const [customerId, setCustomerId] = useState<number | "">("")
//   const [customerQuery, setCustomerQuery] = useState("")
//   const [showCustomerDropdown, setShowCustomerDropdown] = useState(false)
//   const customerBoxRef = useRef<HTMLDivElement>(null)

//   const [dateFrom, setDateFrom] = useState(fy.from)
//   const [dateTo, setDateTo] = useState(fy.to)
//   const [voucherFilter, setVoucherFilter] = useState<"ALL" | VoucherType>("ALL")
//   const [statusFilter, setStatusFilter] = useState<"ALL" | LedgerStatus>("ALL")

//   const [ledger, setLedger] = useState<LedgerResponse | null>(null)
//   const [loading, setLoading] = useState(false)
//   const [hasLoaded, setHasLoaded] = useState(false)

//   /* ================= LOAD CUSTOMERS ================= */

//   useEffect(() => {
//     api.get("/customers/")
//       .then(res => setCustomers(res.data || []))
//       .catch(() => toast.error("Failed to load customers"))
//   }, [])

//   useEffect(() => {
//     const onClickOutside = (e: MouseEvent) => {
//       if (customerBoxRef.current && !customerBoxRef.current.contains(e.target as Node)) {
//         setShowCustomerDropdown(false)
//       }
//     }
//     document.addEventListener("mousedown", onClickOutside)
//     return () => document.removeEventListener("mousedown", onClickOutside)
//   }, [])

//   const filteredCustomers = useMemo(() => {
//     const q = customerQuery.toLowerCase()
//     return customers.filter(c => c.name.toLowerCase().includes(q))
//   }, [customers, customerQuery])

//   const selectCustomer = (c: CustomerLite) => {
//     setCustomerId(c.id)
//     setCustomerQuery(c.name)
//     setShowCustomerDropdown(false)
//     // Selecting a different customer invalidates whatever ledger is on
//     // screen — clear it so stale data isn't shown until "Load Ledger" runs.
//     setLedger(null)
//     setHasLoaded(false)
//   }

//   /* ================= LOAD LEDGER ================= */

//   const loadLedger = async () => {
//     if (!customerId) {
//       toast.error("Select a customer first")
//       return
//     }
//     try {
//       setLoading(true)
//       setHasLoaded(true)
//       const params: Record<string, string> = {}
//       if (dateFrom) params.from_date = dateFrom
//       if (dateTo) params.to_date = dateTo
//       const res = await api.get(`/finance/customer-ledger/${customerId}`, { params })
//       setLedger(res.data)
//     } catch (err: any) {
//       toast.error(err?.response?.data?.detail || "Failed to load ledger")
//       setLedger(null)
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= CLIENT-SIDE FILTERS ================= */
//   // Voucher Type / Status filter the already-loaded entries — the backend
//   // endpoint per spec only accepts from_date/to_date, so these narrow down
//   // client-side rather than triggering another request.

//   const visibleEntries = useMemo(() => {
//     if (!ledger) return []
//     return ledger.transactions.filter(e => {
//       const matchesVoucher = voucherFilter === "ALL" || e.voucher_type === voucherFilter
//       const matchesStatus = statusFilter === "ALL" || e.status === statusFilter
//       return matchesVoucher && matchesStatus
//     })
//   }, [ledger, voucherFilter, statusFilter])

//   const visibleTotals = useMemo(() => {
//     return visibleEntries.reduce(
//       (acc, e) => {
//         acc.debit += e.debit || 0
//         acc.credit += e.credit || 0
//         return acc
//       },
//       { debit: 0, credit: 0 }
//     )
//   }, [visibleEntries])

//   /* ================= EXPORT / PRINT ================= */
//   // Endpoints are placeholders — swap in your real routes once built.

//   const exportFile = async (format: "excel" | "pdf") => {
//     if (!customerId || !ledger) return toast.error("Select a customer first")
//     try {
//       const res = await api.get(`/finance/customer-ledger/${customerId}/export`, {
//         params: { format, from_date: dateFrom, to_date: dateTo },
//         responseType: "blob",
//       })
//       const url = window.URL.createObjectURL(new Blob([res.data]))
//       const link = document.createElement("a")
//       const safeName = ledger.customer_name.replace(/\s+/g, "_")
//       link.href = url
//       link.download = `CustomerLedger_${safeName}_${dateFrom}_${dateTo}.${format === "excel" ? "xlsx" : "pdf"}`
//       document.body.appendChild(link)
//       link.click()
//       link.remove()
//       window.URL.revokeObjectURL(url)
//     } catch {
//       toast.error(`Failed to export ${format.toUpperCase()}`)
//     }
//   }

//   const printLedger = () => window.print()

//   const handleRowClick = (entry: LedgerEntry) => {
//     const route = sourceRoute(entry)
//     if (route) navigate(route)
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

//         .cl-root {
//           font-family: 'DM Sans', sans-serif;
//           background: #f5f5f8;
//           min-height: 100vh;
//           padding: 36px 32px 64px;
//           color: #1a1a2e;
//         }

//         .cl-header-row { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px; margin-bottom: 20px; }
//         .cl-eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--indigo); margin-bottom: 5px; }
//         .cl-title { font-size: 26px; font-weight: 700; letter-spacing: -0.6px; line-height: 1; }

//         .btn {
//           display: inline-flex; align-items: center; gap: 6px;
//           border: none; border-radius: 9px; padding: 9px 18px;
//           font-size: 13px; font-weight: 700; font-family: 'DM Sans', sans-serif;
//           cursor: pointer; transition: opacity 0.15s, transform 0.1s;
//         }
//         .btn:hover { opacity: 0.88; }
//         .btn:active { transform: scale(0.97); }
//         .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
//         .btn-primary { background: var(--indigo); color: #fff; box-shadow: 0 2px 8px rgba(67,56,202,0.28); }
//         .btn-outline { background: #fff; color: #444; border: 1.5px solid #d0d0e8; }
//         .btn-outline:hover { border-color: var(--indigo); color: var(--indigo); opacity: 1; }

//         /* ── FILTER CARD ── */
//         .cl-card { background: #fff; border: 1.5px solid #e0e0ef; border-radius: 14px; overflow: hidden; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(67,56,202,0.06); }
//         .cl-card-header { display: flex; align-items: center; justify-content: space-between; padding: 13px 20px; border-bottom: 1px solid #ededf7; background: #f8f8fc; flex-wrap: wrap; gap: 10px; }
//         .cl-card-label { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #aaa; }
//         .cl-body { padding: 20px 22px; }

//         .field-label { font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: #999; margin-bottom: 6px; display: block; }
//         .field-label .req { color: #e53e3e; }

//         .cl-filter-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; align-items: end; }
//         @media (max-width: 900px) { .cl-filter-grid { grid-template-columns: repeat(2, 1fr); } }

//         .cl-input, .cl-select {
//           width: 100%; appearance: none;
//           border: 1.5px solid #d0d0e8; border-radius: 9px;
//           padding: 10px 14px; font-size: 13px; font-family: 'DM Sans', sans-serif; font-weight: 500;
//           background: #f8f8fc; outline: none; color: #1a1a2e;
//           transition: border-color 0.15s, background 0.15s;
//         }
//         .cl-input:focus, .cl-select:focus { border-color: var(--indigo); background: #fff; }
//         .cl-select-wrap { position: relative; }
//         .cl-select { padding-right: 36px; cursor: pointer; }
//         .cl-select-icon { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); pointer-events: none; color: #aaa; }

//         /* ── SEARCHABLE CUSTOMER DROPDOWN ── */
//         .cust-box { position: relative; }
//         .cust-input-wrap { position: relative; }
//         .cust-input-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #aaa; }
//         .cust-input { padding-left: 34px; cursor: text; }
//         .cust-dropdown {
//           position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 30;
//           background: #fff; border: 1.5px solid var(--indigo-border); border-radius: 10px;
//           box-shadow: 0 8px 24px rgba(67,56,202,0.15); max-height: 240px; overflow-y: auto;
//         }
//         .cust-option { padding: 9px 14px; font-size: 13px; cursor: pointer; }
//         .cust-option:hover { background: var(--indigo-bg); color: var(--indigo); }
//         .cust-empty { padding: 12px 14px; font-size: 12px; color: #bbb; }

//         /* ── SUMMARY CARDS ── */
//         .cl-kpi-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; margin-bottom: 18px; }
//         @media (max-width: 1100px) { .cl-kpi-grid { grid-template-columns: repeat(3, 1fr); } }
//         @media (max-width: 620px) { .cl-kpi-grid { grid-template-columns: repeat(2, 1fr); } }
//         .cl-kpi-card { background: #fff; border: 1.5px solid #e0e0ef; border-radius: 12px; padding: 14px 16px; box-shadow: 0 2px 8px rgba(67,56,202,0.05); }
//         .cl-kpi-label { font-size: 9.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #b0adc4; display: block; margin-bottom: 6px; }
//         .cl-kpi-value { font-family: 'JetBrains Mono', monospace; font-size: 19px; font-weight: 700; color: #1a1a2e; }
//         .cl-kpi-card.debit .cl-kpi-value { color: #b35d00; }
//         .cl-kpi-card.credit .cl-kpi-value { color: #1a8a4a; }
//         .cl-kpi-card.closing { background: var(--indigo-bg); border-color: var(--indigo-border); }
//         .cl-kpi-card.closing .cl-kpi-value { color: var(--indigo); }
//         .cl-kpi-card.outstanding .cl-kpi-value { color: #c0392b; }

//         /* ── TABLE ── */
//         .cl-table-wrap { overflow: auto; max-height: 640px; position: relative; }
//         .cl-table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 13px; min-width: 900px; }
//         .cl-table thead th {
//           position: sticky; top: 0; z-index: 5;
//           background: var(--indigo); color: #fff;
//           padding: 10px 14px; font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
//           white-space: nowrap; text-align: left;
//         }
//         .cl-table thead th.r { text-align: right; }
//         .cl-table thead th.c { text-align: center; }
//         .cl-table tbody td { padding: 10px 14px; vertical-align: middle; white-space: nowrap; }
//         .cl-table tbody tr { border-bottom: 1px solid #f3f2f9; cursor: pointer; transition: background 0.1s; }
//         .cl-table tbody tr:hover { background: #f9f9fd; }
//         .cl-table tbody tr.no-nav { cursor: default; }

//         /* Frozen first three columns: Date, Voucher Type, Document No */
//         .freeze-1, .freeze-2, .freeze-3 { position: sticky; background: #fff; z-index: 2; }
//         .cl-table tbody tr:hover .freeze-1,
//         .cl-table tbody tr:hover .freeze-2,
//         .cl-table tbody tr:hover .freeze-3 { background: #f9f9fd; }
//         .freeze-1 { left: 0; min-width: 90px; }
//         .freeze-2 { left: 90px; min-width: 140px; }
//         .freeze-3 { left: 230px; min-width: 140px; box-shadow: 2px 0 4px rgba(0,0,0,0.04); }
//         .cl-table thead th.freeze-1 { left: 0; z-index: 6; }
//         .cl-table thead th.freeze-2 { left: 90px; z-index: 6; }
//         .cl-table thead th.freeze-3 { left: 230px; z-index: 6; box-shadow: 2px 0 4px rgba(0,0,0,0.08); }

//         .money-cell { font-family: 'JetBrains Mono', monospace; font-weight: 600; text-align: right; }
//         .money-cell.debit { color: #b35d00; }
//         .money-cell.credit { color: #1a8a4a; }
//         .money-cell.running { font-weight: 700; color: #1a1a2e; }
//         .money-cell.running.running-dr { color: #b35d00; }
//         .money-cell.running.running-cr { color: #1a8a4a; }
//         .dash { color: #d8d5df; }
//         .narration-cell { color: #666; font-size: 12px; white-space: normal; max-width: 220px; }

//         .voucher-badge { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; }
//         .badge-invoice { background: #fff2e0; color: #b35d00; }
//         .badge-receipt { background: #e8f9ee; color: #1a8a4a; }
//         .badge-credit-note { background: #e6f0ff; color: #1d5fd6; }
//         .badge-opening { background: #f0f0f4; color: #777; }

//         .status-pill { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 10px; font-weight: 700; }
//         .status-unpaid { background: #fff0f0; color: #c0392b; }
//         .status-partial { background: #fff8e0; color: #b38600; }
//         .status-paid { background: #e8f9ee; color: #1a8a4a; }

//         .row-invoice td.freeze-1 { border-left: 3px solid #f5a623; }
//         .row-receipt td.freeze-1 { border-left: 3px solid #1a8a4a; }
//         .row-credit-note td.freeze-1 { border-left: 3px solid #1d5fd6; }
//         .row-credit-note .money-cell.credit { color: #2563eb; }
//         .row-opening td.freeze-1 { border-left: 3px solid #aaa; background-color: #fafafa; }
//         .row-opening:hover .freeze-1, .row-opening:hover .freeze-2, .row-opening:hover .freeze-3 { background-color: #fafafa; }

//         .cl-totals-row { position: sticky; bottom: 0; background: var(--indigo-bg); border-top: 2px solid var(--indigo-border); cursor: default; }
//         .cl-totals-row td { background: var(--indigo-bg); }
//         .cl-totals-row:hover td { background: var(--indigo-bg); }
//         .cl-totals-row td.freeze-3 { color: var(--indigo); }

//         /* ── CLOSING BALANCE STRIP ── */
//         .closing-strip {
//           display: flex; justify-content: flex-end; align-items: center; gap: 10px;
//           padding: 16px 22px; border-top: 1.5px solid #e0e0ef; background: var(--indigo-bg);
//         }
//         .closing-strip-label { font-size: 13px; font-weight: 700; color: var(--indigo); }
//         .closing-strip-value { font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 700; color: var(--indigo); }

//         /* ── EMPTY / SKELETON ── */
//         .cl-empty { text-align: center; padding: 52px 20px; }
//         .cl-empty-text { font-size: 14px; font-weight: 500; color: #c0bdc8; margin-top: 14px; }
//         .skeleton-row { height: 40px; background: linear-gradient(90deg, #f3f3f9 25%, #ececf5 37%, #f3f3f9 63%); background-size: 400% 100%; animation: shimmer 1.4s ease infinite; border-bottom: 1px solid #f3f2f9; }
//         @keyframes shimmer { 0% { background-position: 100% 50%; } 100% { background-position: 0 50%; } }

//         /* ── PRINT ── */
//         @media print {
//           .cl-header-row button,
//           .cl-filter-grid,
//           .cl-card-header,
//           .cust-dropdown { display: none !important; }
//           .cl-root { padding: 0; background: #fff; }
//           .cl-table-wrap { max-height: none; overflow: visible; }
//         }
//       `}</style>

//       <div className="cl-root">
//         {/* ── HEADER ── */}
//         <div className="cl-header-row">
//           <div>
//             <div className="cl-eyebrow">Accounts · Customer Ledger</div>
//             <div className="cl-title">Customer Ledger</div>
//           </div>
//           <div style={{ display: "flex", gap: 8 }}>
//             <button className="btn btn-outline" onClick={() => exportFile("excel")} disabled={!ledger || visibleEntries.length === 0}>
//               <FileSpreadsheet size={14} /> Export Excel
//             </button>
//             <button className="btn btn-outline" onClick={() => exportFile("pdf")} disabled={!ledger || visibleEntries.length === 0}>
//               <FileDown size={14} /> Export PDF
//             </button>
//             <button className="btn btn-outline" onClick={printLedger} disabled={!ledger}>
//               <Printer size={14} /> Print
//             </button>
//           </div>
//         </div>

//         {/* ── FILTERS ── */}
//         <div className="cl-card">
//           <div className="cl-card-header">
//             <span className="cl-card-label">Filters</span>
//           </div>
//           <div className="cl-body">
//             <div className="cl-filter-grid">

//               {/* CUSTOMER (mandatory, searchable) */}
//               <div className="cust-box" ref={customerBoxRef}>
//                 <label className="field-label">Customer <span className="req">*</span></label>
//                 <div className="cust-input-wrap">
//                   <span className="cust-input-icon"><Search size={14} /></span>
//                   <input
//                     className="cl-input cust-input"
//                     placeholder="Select customer"
//                     value={customerQuery}
//                     onFocus={() => setShowCustomerDropdown(true)}
//                     onChange={e => {
//                       setCustomerQuery(e.target.value)
//                       setCustomerId("")
//                       setShowCustomerDropdown(true)
//                     }}
//                     onKeyDown={e => {
//                       if (e.key === "Enter" && customerId) {
//                         setShowCustomerDropdown(false)
//                         loadLedger()
//                       }
//                     }}
//                   />
//                 </div>
//                 {showCustomerDropdown && (
//                   <div className="cust-dropdown">
//                     {filteredCustomers.length > 0 ? (
//                       filteredCustomers.map(c => (
//                         <div key={c.id} className="cust-option" onClick={() => selectCustomer(c)}>
//                           {c.name}
//                         </div>
//                       ))
//                     ) : (
//                       <div className="cust-empty">No matching customers</div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* DATE RANGE */}
//               <div>
//                 <label className="field-label">From Date</label>
//                 <input type="date" className="cl-input" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
//               </div>
//               <div>
//                 <label className="field-label">To Date</label>
//                 <input type="date" className="cl-input" value={dateTo} onChange={e => setDateTo(e.target.value)} />
//               </div>

//               {/* VOUCHER TYPE */}
//               <div>
//                 <label className="field-label">Voucher Type</label>
//                 <div className="cl-select-wrap">
//                   <select className="cl-select" value={voucherFilter} onChange={e => setVoucherFilter(e.target.value as any)}>
//                     <option value="ALL">All</option>
//                     <option value="INVOICE">Invoice</option>
//                     <option value="RECEIPT">Receipt</option>
//                     <option value="CREDIT_NOTE">Credit Note</option>
//                     <option value="OPENING_BALANCE">Opening Balance</option>
//                   </select>
//                   <span className="cl-select-icon"><ChevronDown size={14} /></span>
//                 </div>
//               </div>

//               {/* STATUS */}
//               <div>
//                 <label className="field-label">Status</label>
//                 <div className="cl-select-wrap">
//                   <select className="cl-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value as any)}>
//                     <option value="ALL">All</option>
//                     <option value="UNPAID">UNPAID</option>
//                     <option value="PARTIAL_PAID">PARTIAL_PAID</option>
//                     <option value="PAID">PAID</option>
//                   </select>
//                   <span className="cl-select-icon"><ChevronDown size={14} /></span>
//                 </div>
//               </div>

//               <div>
//                 <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={loadLedger} disabled={loading}>
//                   {loading ? "Loading…" : "Load Ledger"}
//                 </button>
//               </div>

//             </div>
//           </div>
//         </div>

//         {/* ── SUMMARY CARDS ── */}
//         {ledger && (
//           <div className="cl-kpi-grid">
//             <div className="cl-kpi-card">
//               <span className="cl-kpi-label">Opening Balance</span>
//               <span className="cl-kpi-value">{formatMoney(ledger.summary.opening_balance)}</span>
//             </div>
//             <div className="cl-kpi-card debit">
//               <span className="cl-kpi-label">Total Debit</span>
//               <span className="cl-kpi-value">{formatMoney(ledger.summary.total_debit)}</span>
//             </div>
//             <div className="cl-kpi-card credit">
//               <span className="cl-kpi-label">Total Credit</span>
//               <span className="cl-kpi-value">{formatMoney(ledger.summary.total_credit)}</span>
//             </div>
//             <div className="cl-kpi-card closing">
//               <span className="cl-kpi-label">Closing Balance</span>
//               <span className="cl-kpi-value">{formatSignedMoney(ledger.summary.closing_balance)}</span>
//             </div>
//             <div className="cl-kpi-card outstanding">
//               <span className="cl-kpi-label">Current Outstanding</span>
//               <span className="cl-kpi-value">{formatMoney(ledger.summary.outstanding_amount)}</span>
//             </div>
//           </div>
//         )}

//         {/* ── LEDGER TABLE ── */}
//         <div className="cl-card">
//           <div className="cl-card-header">
//             <span className="cl-card-label">
//               {ledger ? `${ledger.customer_name} · ${visibleEntries.length} entries` : "Ledger"}
//             </span>
//           </div>

//           {loading ? (
//             <div>
//               {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton-row" />)}
//             </div>
//           ) : !hasLoaded ? (
//             <div className="cl-empty">
//               <Receipt size={40} strokeWidth={1} color="#c7d2fe" />
//               <div className="cl-empty-text">Select a customer and click "Load Ledger" to begin</div>
//             </div>
//           ) : !ledger || visibleEntries.length === 0 ? (
//             <div className="cl-empty">
//               <Receipt size={40} strokeWidth={1} color="#c7d2fe" />
//               <div className="cl-empty-text">No Ledger Transactions Found</div>
//             </div>
//           ) : (
//             <>
//               <div className="cl-table-wrap">
//                 <table className="cl-table">
//                   <thead>
//                     <tr>
//                       <th className="freeze-1">Date</th>
//                       <th className="freeze-2">Voucher Type</th>
//                       <th className="freeze-3">Document No</th>
//                       <th>Reference</th>
//                       <th>Narration</th>
//                       <th className="r">Debit</th>
//                       <th className="r">Credit</th>
//                       <th className="r">Running Balance</th>
//                       <th className="c">Status</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {visibleEntries.map(entry => {
//                       const route = sourceRoute(entry)
//                       const runningDir = entry.running_balance > 0 ? "running-dr" : entry.running_balance < 0 ? "running-cr" : ""
//                       return (
//                         <tr
//                           key={entry.id}
//                           className={`${voucherRowClass(entry.voucher_type)} ${!route ? "no-nav" : ""}`}
//                           onClick={() => { if (route) handleRowClick(entry) }}
//                         >
//                           <td className="freeze-1">{formatDate(entry.date)}</td>
//                           <td className="freeze-2">
//                             <span className={`voucher-badge ${voucherBadgeClass(entry.voucher_type)}`}>
//                               {VOUCHER_LABELS[entry.voucher_type]}
//                             </span>
//                           </td>
//                           <td className="freeze-3">{entry.document_no}</td>
//                           <td>{entry.reference || <span className="dash">—</span>}</td>
//                           <td className="narration-cell">{narrationFor(entry) || <span className="dash">—</span>}</td>
//                           <td className="money-cell debit">{entry.debit > 0 ? formatMoney(entry.debit) : <span className="dash">—</span>}</td>
//                           <td className="money-cell credit">{entry.credit > 0 ? formatMoney(entry.credit) : <span className="dash">—</span>}</td>
//                           <td className={`money-cell running ${runningDir}`}>{formatSignedMoney(entry.running_balance)}</td>
//                           <td style={{ textAlign: "center" }}>
//                             {entry.status ? (
//                               <span className={`status-pill ${statusBadgeClass(entry.status)}`}>{entry.status}</span>
//                             ) : <span className="dash">—</span>}
//                           </td>
//                         </tr>
//                       )
//                     })}
//                   </tbody>
//                   <tfoot>
//                     <tr className="cl-totals-row">
//                       <td className="freeze-1">&nbsp;</td>
//                       <td className="freeze-2">&nbsp;</td>
//                       <td className="freeze-3" style={{ fontWeight: 700 }}>TOTAL</td>
//                       <td></td>
//                       <td></td>
//                       <td className="money-cell debit" style={{ fontWeight: 700 }}>{formatMoney(visibleTotals.debit)}</td>
//                       <td className="money-cell credit" style={{ fontWeight: 700 }}>{formatMoney(visibleTotals.credit)}</td>
//                       <td className="money-cell running" style={{ fontWeight: 700 }}>
//                         {visibleEntries.length > 0 ? formatSignedMoney(visibleEntries[visibleEntries.length - 1].running_balance) : "-"}
//                       </td>
//                       <td></td>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>

//               {/* CLOSING BALANCE — reconciliation strip */}
//               <div className="closing-strip">
//                 <span className="closing-strip-label">Closing Balance</span>
//                 <span className="closing-strip-value">{formatSignedMoney(ledger.summary.closing_balance)}</span>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </>
//   )
// }






"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"
import { ChevronDown, Search, FileSpreadsheet, FileDown, Printer, Receipt } from "lucide-react"
import toast from "react-hot-toast"

/* ================= TYPES ================= */

type VoucherType = "INVOICE" | "RECEIPT" | "CREDIT_NOTE" | "OPENING_BALANCE"
type LedgerStatus = "UNPAID" | "PARTIAL_PAID" | "PAID"

interface CustomerLite {
  id: number
  name: string
}

interface LedgerEntry {
  id: number
  date: string
  voucher_type: VoucherType
  document_no: string
  reference_no?: string
  narration?: string
  // Backend serializes Decimal as a string (e.g. "1062.00"), not a JSON number.
  debit: number | string
  credit: number | string
  running_balance: number | string
  status?: LedgerStatus
  source_id?: number
  payment_mode?: string // e.g. UPI / Cash / Cheque / Bank Transfer — shown inline for RECEIPT rows
}

interface LedgerSummary {
  opening_balance: number | string
  total_debit: number | string
  total_credit: number | string
  closing_balance: number | string
  outstanding_amount: number | string
}

interface LedgerResponse {
  customer_id: number
  customer_name: string
  summary: LedgerSummary
  // NOTE: backend returns this key as `transactions`, not `entries`.
  transactions: LedgerEntry[]
}

/* ================= STATIC LABELS ================= */

const VOUCHER_LABELS: Record<VoucherType, string> = {
  INVOICE: "Invoice",
  RECEIPT: "Receipt",
  CREDIT_NOTE: "Credit Note",
  OPENING_BALANCE: "Opening Balance",
}

/* ================= HELPERS ================= */

const toNumber = (value: unknown): number => {
  if (value === null || value === undefined) return 0
  const n = typeof value === "number" ? value : Number(value)
  return Number.isFinite(n) ? n : 0
}

const formatMoney = (v?: unknown) =>
  `₹${toNumber(v).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

const formatSignedMoney = (v?: unknown) => {
  const val = toNumber(v)
  return `${formatMoney(Math.abs(val))} ${val >= 0 ? "Dr" : "Cr"}`
}

const formatDate = (v?: string) => {
  if (!v) return "-"
  const d = new Date(v)
  return isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-IN")
}

/** Defaults to the current Indian financial year (Apr 1 – Mar 31). */
function getCurrentFYRange() {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() // 0-indexed; 3 = April
  const fyStartYear = month >= 3 ? year : year - 1
  const pad = (n: number) => `${n}`.padStart(2, "0")
  return {
    from: `${fyStartYear}-04-01`,
    to: `${fyStartYear + 1}-03-31`,
  }
}

function voucherRowClass(type: VoucherType) {
  switch (type) {
    case "INVOICE":         return "row-invoice"
    case "RECEIPT":         return "row-receipt"
    case "CREDIT_NOTE":     return "row-credit-note"
    case "OPENING_BALANCE": return "row-opening"
    default:                return ""
  }
}

function voucherBadgeClass(type: VoucherType) {
  switch (type) {
    case "INVOICE":         return "badge-invoice"
    case "RECEIPT":         return "badge-receipt"
    case "CREDIT_NOTE":     return "badge-credit-note"
    case "OPENING_BALANCE": return "badge-opening"
    default:                return ""
  }
}

function statusBadgeClass(status?: LedgerStatus) {
  switch (status) {
    case "UNPAID":        return "status-unpaid"
    case "PARTIAL_PAID":  return "status-partial"
    case "PAID":          return "status-paid"
    default:               return ""
  }
}

function sourceRoute(entry: LedgerEntry): string | null {
  if (!entry.source_id) return null
  switch (entry.voucher_type) {
    case "INVOICE":     return `/invoices/${entry.source_id}`
    case "CREDIT_NOTE": return `/finance/credit-notes/${entry.source_id}`
    case "RECEIPT":     return `/finance/receipts/${entry.source_id}`
    default:            return null
  }
}

/** Human-friendly narration for RECEIPT rows when payment_mode is present. */
function narrationFor(entry: LedgerEntry): string | undefined {
  if (entry.voucher_type === "RECEIPT" && entry.payment_mode) {
    return entry.narration ? entry.narration : `Received via ${entry.payment_mode}`
  }
  return entry.narration
}

/* ================= PAGE ================= */

export default function CustomerLedgerPage() {
  const navigate = useNavigate()
  const fy = getCurrentFYRange()

  const [customers, setCustomers] = useState<CustomerLite[]>([])
  const [customerId, setCustomerId] = useState<number | "">("")
  const [customerQuery, setCustomerQuery] = useState("")
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false)
  const customerBoxRef = useRef<HTMLDivElement>(null)

  const [dateFrom, setDateFrom] = useState(fy.from)
  const [dateTo, setDateTo] = useState(fy.to)
  const [voucherFilter, setVoucherFilter] = useState<"ALL" | VoucherType>("ALL")
  const [statusFilter, setStatusFilter] = useState<"ALL" | LedgerStatus>("ALL")

  const [ledger, setLedger] = useState<LedgerResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)

  /* ================= LOAD CUSTOMERS ================= */

  useEffect(() => {
    api.get("/customers/")
      .then(res => setCustomers(res.data || []))
      .catch(() => toast.error("Failed to load customers"))
  }, [])

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (customerBoxRef.current && !customerBoxRef.current.contains(e.target as Node)) {
        setShowCustomerDropdown(false)
      }
    }
    document.addEventListener("mousedown", onClickOutside)
    return () => document.removeEventListener("mousedown", onClickOutside)
  }, [])

  const filteredCustomers = useMemo(() => {
    const q = customerQuery.toLowerCase()
    return customers.filter(c => c.name.toLowerCase().includes(q))
  }, [customers, customerQuery])

  const selectCustomer = (c: CustomerLite) => {
    setCustomerId(c.id)
    setCustomerQuery(c.name)
    setShowCustomerDropdown(false)
    // Selecting a different customer invalidates whatever ledger is on
    // screen — clear it so stale data isn't shown until "Load Ledger" runs.
    setLedger(null)
    setHasLoaded(false)
  }

  /* ================= LOAD LEDGER ================= */

  const loadLedger = async () => {
    if (!customerId) {
      toast.error("Select a customer first")
      return
    }
    try {
      setLoading(true)
      setHasLoaded(true)
      const params: Record<string, string> = {}
      if (dateFrom) params.from_date = dateFrom
      if (dateTo) params.to_date = dateTo
      const res = await api.get(`/finance/customer-ledger/${customerId}`, { params })
      setLedger(res.data)
    } catch (err: any) {
      toast.error(err?.response?.data?.detail || "Failed to load ledger")
      setLedger(null)
    } finally {
      setLoading(false)
    }
  }

  /* ================= CLIENT-SIDE FILTERS ================= */
  // Voucher Type / Status filter the already-loaded entries — the backend
  // endpoint per spec only accepts from_date/to_date, so these narrow down
  // client-side rather than triggering another request.

  const visibleEntries = useMemo(() => {
    if (!ledger) return []
    return ledger.transactions.filter(e => {
      const matchesVoucher = voucherFilter === "ALL" || e.voucher_type === voucherFilter
      const matchesStatus = statusFilter === "ALL" || e.status === statusFilter
      return matchesVoucher && matchesStatus
    })
  }, [ledger, voucherFilter, statusFilter])

  const visibleTotals = useMemo(() => {
    return visibleEntries.reduce(
      (acc, e) => {
        acc.debit += toNumber(e.debit)
        acc.credit += toNumber(e.credit)
        return acc
      },
      { debit: 0, credit: 0 }
    )
  }, [visibleEntries])

  /* ================= EXPORT / PRINT ================= */
  // Endpoints are placeholders — swap in your real routes once built.

  const exportFile = async (format: "excel" | "pdf") => {
    if (!customerId || !ledger) return toast.error("Select a customer first")
    try {
      const res = await api.get(`/finance/customer-ledger/${customerId}/export`, {
        params: { format, from_date: dateFrom, to_date: dateTo },
        responseType: "blob",
      })
      const url = window.URL.createObjectURL(new Blob([res.data]))
      const link = document.createElement("a")
      const safeName = ledger.customer_name.replace(/\s+/g, "_")
      link.href = url
      link.download = `CustomerLedger_${safeName}_${dateFrom}_${dateTo}.${format === "excel" ? "xlsx" : "pdf"}`
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch {
      toast.error(`Failed to export ${format.toUpperCase()}`)
    }
  }

  const printLedger = () => window.print()

  const handleRowClick = (entry: LedgerEntry) => {
    const route = sourceRoute(entry)
    if (route) navigate(route)
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --indigo: #4338ca;
          --indigo-xlight: #e0e7ff;
          --indigo-bg: #eef2ff;
          --indigo-border: #c7d2fe;
        }

        .cl-root {
          font-family: 'DM Sans', sans-serif;
          background: #f5f5f8;
          min-height: 100vh;
          padding: 36px 32px 64px;
          color: #1a1a2e;
        }

        .cl-header-row { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px; margin-bottom: 20px; }
        .cl-eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--indigo); margin-bottom: 5px; }
        .cl-title { font-size: 26px; font-weight: 700; letter-spacing: -0.6px; line-height: 1; }

        .btn {
          display: inline-flex; align-items: center; gap: 6px;
          border: none; border-radius: 9px; padding: 9px 18px;
          font-size: 13px; font-weight: 700; font-family: 'DM Sans', sans-serif;
          cursor: pointer; transition: opacity 0.15s, transform 0.1s;
        }
        .btn:hover { opacity: 0.88; }
        .btn:active { transform: scale(0.97); }
        .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
        .btn-primary { background: var(--indigo); color: #fff; box-shadow: 0 2px 8px rgba(67,56,202,0.28); }
        .btn-outline { background: #fff; color: #444; border: 1.5px solid #d0d0e8; }
        .btn-outline:hover { border-color: var(--indigo); color: var(--indigo); opacity: 1; }

        /* ── FILTER CARD ── */
        .cl-card { background: #fff; border: 1.5px solid #e0e0ef; border-radius: 14px; overflow: hidden; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(67,56,202,0.06); }
        .cl-card-header { display: flex; align-items: center; justify-content: space-between; padding: 13px 20px; border-bottom: 1px solid #ededf7; background: #f8f8fc; flex-wrap: wrap; gap: 10px; }
        .cl-card-label { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #aaa; }
        .cl-body { padding: 20px 22px; }

        .field-label { font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: #999; margin-bottom: 6px; display: block; }
        .field-label .req { color: #e53e3e; }

        .cl-filter-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; align-items: end; }
        @media (max-width: 900px) { .cl-filter-grid { grid-template-columns: repeat(2, 1fr); } }

        .cl-input, .cl-select {
          width: 100%; appearance: none;
          border: 1.5px solid #d0d0e8; border-radius: 9px;
          padding: 10px 14px; font-size: 13px; font-family: 'DM Sans', sans-serif; font-weight: 500;
          background: #f8f8fc; outline: none; color: #1a1a2e;
          transition: border-color 0.15s, background 0.15s;
        }
        .cl-input:focus, .cl-select:focus { border-color: var(--indigo); background: #fff; }
        .cl-select-wrap { position: relative; }
        .cl-select { padding-right: 36px; cursor: pointer; }
        .cl-select-icon { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); pointer-events: none; color: #aaa; }

        /* ── SEARCHABLE CUSTOMER DROPDOWN ── */
        .cust-box { position: relative; }
        .cust-input-wrap { position: relative; }
        .cust-input-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #aaa; }
        .cust-input { padding-left: 34px; cursor: text; }
        .cust-dropdown {
          position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 30;
          background: #fff; border: 1.5px solid var(--indigo-border); border-radius: 10px;
          box-shadow: 0 8px 24px rgba(67,56,202,0.15); max-height: 240px; overflow-y: auto;
        }
        .cust-option { padding: 9px 14px; font-size: 13px; cursor: pointer; }
        .cust-option:hover { background: var(--indigo-bg); color: var(--indigo); }
        .cust-empty { padding: 12px 14px; font-size: 12px; color: #bbb; }

        /* ── SUMMARY CARDS ── */
        .cl-kpi-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; margin-bottom: 18px; }
        @media (max-width: 1100px) { .cl-kpi-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 620px) { .cl-kpi-grid { grid-template-columns: repeat(2, 1fr); } }
        .cl-kpi-card { background: #fff; border: 1.5px solid #e0e0ef; border-radius: 12px; padding: 14px 16px; box-shadow: 0 2px 8px rgba(67,56,202,0.05); }
        .cl-kpi-label { font-size: 9.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #b0adc4; display: block; margin-bottom: 6px; }
        .cl-kpi-value { font-family: 'JetBrains Mono', monospace; font-size: 19px; font-weight: 700; color: #1a1a2e; }
        .cl-kpi-card.debit .cl-kpi-value { color: #b35d00; }
        .cl-kpi-card.credit .cl-kpi-value { color: #1a8a4a; }
        .cl-kpi-card.closing { background: var(--indigo-bg); border-color: var(--indigo-border); }
        .cl-kpi-card.closing .cl-kpi-value { color: var(--indigo); }
        .cl-kpi-card.outstanding .cl-kpi-value { color: #c0392b; }

        /* ── TABLE ── */
        .cl-table-wrap { overflow: auto; max-height: 640px; position: relative; }
        .cl-table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 13px; min-width: 900px; }
        .cl-table thead th {
          position: sticky; top: 0; z-index: 5;
          background: var(--indigo); color: #fff;
          padding: 10px 14px; font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
          white-space: nowrap; text-align: left;
        }
        .cl-table thead th.r { text-align: right; }
        .cl-table thead th.c { text-align: center; }
        .cl-table tbody td { padding: 10px 14px; vertical-align: middle; white-space: nowrap; }
        .cl-table tbody tr { border-bottom: 1px solid #f3f2f9; cursor: pointer; transition: background 0.1s; }
        .cl-table tbody tr:hover { background: #f9f9fd; }
        .cl-table tbody tr.no-nav { cursor: default; }

        /* Frozen first three columns: Date, Voucher Type, Document No */
        .freeze-1, .freeze-2, .freeze-3 { position: sticky; background: #fff; z-index: 2; }
        .cl-table tbody tr:hover .freeze-1,
        .cl-table tbody tr:hover .freeze-2,
        .cl-table tbody tr:hover .freeze-3 { background: #f9f9fd; }
        .freeze-1 { left: 0; min-width: 90px; }
        .freeze-2 { left: 90px; min-width: 140px; }
        .freeze-3 { left: 230px; min-width: 140px; box-shadow: 2px 0 4px rgba(0,0,0,0.04); }
        .cl-table thead th.freeze-1 { left: 0; z-index: 6; }
        .cl-table thead th.freeze-2 { left: 90px; z-index: 6; }
        .cl-table thead th.freeze-3 { left: 230px; z-index: 6; box-shadow: 2px 0 4px rgba(0,0,0,0.08); }

        .money-cell { font-family: 'JetBrains Mono', monospace; font-weight: 600; text-align: right; }
        .money-cell.debit { color: #b35d00; }
        .money-cell.credit { color: #1a8a4a; }
        .money-cell.running { font-weight: 700; color: #1a1a2e; }
        .money-cell.running.running-dr { color: #b35d00; }
        .money-cell.running.running-cr { color: #1a8a4a; }
        .dash { color: #d8d5df; }
        .narration-cell { color: #666; font-size: 12px; white-space: normal; max-width: 220px; }

        .voucher-badge { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; }
        .badge-invoice { background: #fff2e0; color: #b35d00; }
        .badge-receipt { background: #e8f9ee; color: #1a8a4a; }
        .badge-credit-note { background: #e6f0ff; color: #1d5fd6; }
        .badge-opening { background: #f0f0f4; color: #777; }

        .status-pill { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 10px; font-weight: 700; }
        .status-unpaid { background: #fff0f0; color: #c0392b; }
        .status-partial { background: #fff8e0; color: #b38600; }
        .status-paid { background: #e8f9ee; color: #1a8a4a; }

        .row-invoice td.freeze-1 { border-left: 3px solid #f5a623; }
        .row-receipt td.freeze-1 { border-left: 3px solid #1a8a4a; }
        .row-credit-note td.freeze-1 { border-left: 3px solid #1d5fd6; }
        .row-credit-note .money-cell.credit { color: #2563eb; }
        .row-opening td.freeze-1 { border-left: 3px solid #aaa; background-color: #fafafa; }
        .row-opening:hover .freeze-1, .row-opening:hover .freeze-2, .row-opening:hover .freeze-3 { background-color: #fafafa; }

        .cl-totals-row { position: sticky; bottom: 0; background: var(--indigo-bg); border-top: 2px solid var(--indigo-border); cursor: default; }
        .cl-totals-row td { background: var(--indigo-bg); }
        .cl-totals-row:hover td { background: var(--indigo-bg); }
        .cl-totals-row td.freeze-3 { color: var(--indigo); }

        /* ── CLOSING BALANCE STRIP ── */
        .closing-strip {
          display: flex; justify-content: flex-end; align-items: center; gap: 10px;
          padding: 16px 22px; border-top: 1.5px solid #e0e0ef; background: var(--indigo-bg);
        }
        .closing-strip-label { font-size: 13px; font-weight: 700; color: var(--indigo); }
        .closing-strip-value { font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 700; color: var(--indigo); }

        /* ── EMPTY / SKELETON ── */
        .cl-empty { text-align: center; padding: 52px 20px; }
        .cl-empty-text { font-size: 14px; font-weight: 500; color: #c0bdc8; margin-top: 14px; }
        .skeleton-row { height: 40px; background: linear-gradient(90deg, #f3f3f9 25%, #ececf5 37%, #f3f3f9 63%); background-size: 400% 100%; animation: shimmer 1.4s ease infinite; border-bottom: 1px solid #f3f2f9; }
        @keyframes shimmer { 0% { background-position: 100% 50%; } 100% { background-position: 0 50%; } }

        /* ── PRINT ── */
        @media print {
          .cl-header-row button,
          .cl-filter-grid,
          .cl-card-header,
          .cust-dropdown { display: none !important; }
          .cl-root { padding: 0; background: #fff; }
          .cl-table-wrap { max-height: none; overflow: visible; }
        }
      `}</style>

      <div className="cl-root">
        {/* ── HEADER ── */}
        <div className="cl-header-row">
          <div>
            <div className="cl-eyebrow">Accounts · Customer Ledger</div>
            <div className="cl-title">Customer Ledger</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-outline" onClick={() => exportFile("excel")} disabled={!ledger || visibleEntries.length === 0}>
              <FileSpreadsheet size={14} /> Export Excel
            </button>
            <button className="btn btn-outline" onClick={() => exportFile("pdf")} disabled={!ledger || visibleEntries.length === 0}>
              <FileDown size={14} /> Export PDF
            </button>
            <button className="btn btn-outline" onClick={printLedger} disabled={!ledger}>
              <Printer size={14} /> Print
            </button>
          </div>
        </div>

        {/* ── FILTERS ── */}
        <div className="cl-card">
          <div className="cl-card-header">
            <span className="cl-card-label">Filters</span>
          </div>
          <div className="cl-body">
            <div className="cl-filter-grid">

              {/* CUSTOMER (mandatory, searchable) */}
              <div className="cust-box" ref={customerBoxRef}>
                <label className="field-label">Customer <span className="req">*</span></label>
                <div className="cust-input-wrap">
                  <span className="cust-input-icon"><Search size={14} /></span>
                  <input
                    className="cl-input cust-input"
                    placeholder="Select customer"
                    value={customerQuery}
                    onFocus={() => setShowCustomerDropdown(true)}
                    onChange={e => {
                      setCustomerQuery(e.target.value)
                      setCustomerId("")
                      setShowCustomerDropdown(true)
                    }}
                    onKeyDown={e => {
                      if (e.key === "Enter" && customerId) {
                        setShowCustomerDropdown(false)
                        loadLedger()
                      }
                    }}
                  />
                </div>
                {showCustomerDropdown && (
                  <div className="cust-dropdown">
                    {filteredCustomers.length > 0 ? (
                      filteredCustomers.map(c => (
                        <div key={c.id} className="cust-option" onClick={() => selectCustomer(c)}>
                          {c.name}
                        </div>
                      ))
                    ) : (
                      <div className="cust-empty">No matching customers</div>
                    )}
                  </div>
                )}
              </div>

              {/* DATE RANGE */}
              <div>
                <label className="field-label">From Date</label>
                <input type="date" className="cl-input" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
              </div>
              <div>
                <label className="field-label">To Date</label>
                <input type="date" className="cl-input" value={dateTo} onChange={e => setDateTo(e.target.value)} />
              </div>

              {/* VOUCHER TYPE */}
              <div>
                <label className="field-label">Voucher Type</label>
                <div className="cl-select-wrap">
                  <select className="cl-select" value={voucherFilter} onChange={e => setVoucherFilter(e.target.value as any)}>
                    <option value="ALL">All</option>
                    <option value="INVOICE">Invoice</option>
                    <option value="RECEIPT">Receipt</option>
                    <option value="CREDIT_NOTE">Credit Note</option>
                    <option value="OPENING_BALANCE">Opening Balance</option>
                  </select>
                  <span className="cl-select-icon"><ChevronDown size={14} /></span>
                </div>
              </div>

              {/* STATUS */}
              <div>
                <label className="field-label">Status</label>
                <div className="cl-select-wrap">
                  <select className="cl-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value as any)}>
                    <option value="ALL">All</option>
                    <option value="UNPAID">UNPAID</option>
                    <option value="PARTIAL_PAID">PARTIAL_PAID</option>
                    <option value="PAID">PAID</option>
                  </select>
                  <span className="cl-select-icon"><ChevronDown size={14} /></span>
                </div>
              </div>

              <div>
                <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={loadLedger} disabled={loading}>
                  {loading ? "Loading…" : "Load Ledger"}
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* ── SUMMARY CARDS ── */}
        {ledger && (
          <div className="cl-kpi-grid">
            <div className="cl-kpi-card">
              <span className="cl-kpi-label">Opening Balance</span>
              <span className="cl-kpi-value">{formatMoney(ledger.summary.opening_balance)}</span>
            </div>
            <div className="cl-kpi-card debit">
              <span className="cl-kpi-label">Total Debit</span>
              <span className="cl-kpi-value">{formatMoney(ledger.summary.total_debit)}</span>
            </div>
            <div className="cl-kpi-card credit">
              <span className="cl-kpi-label">Total Credit</span>
              <span className="cl-kpi-value">{formatMoney(ledger.summary.total_credit)}</span>
            </div>
            <div className="cl-kpi-card closing">
              <span className="cl-kpi-label">Closing Balance</span>
              <span className="cl-kpi-value">{formatSignedMoney(ledger.summary.closing_balance)}</span>
            </div>
            <div className="cl-kpi-card outstanding">
              <span className="cl-kpi-label">Current Outstanding</span>
              <span className="cl-kpi-value">{formatMoney(ledger.summary.outstanding_amount)}</span>
            </div>
          </div>
        )}

        {/* ── LEDGER TABLE ── */}
        <div className="cl-card">
          <div className="cl-card-header">
            <span className="cl-card-label">
              {ledger ? `${ledger.customer_name} · ${visibleEntries.length} entries` : "Ledger"}
            </span>
          </div>

          {loading ? (
            <div>
              {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton-row" />)}
            </div>
          ) : !hasLoaded ? (
            <div className="cl-empty">
              <Receipt size={40} strokeWidth={1} color="#c7d2fe" />
              <div className="cl-empty-text">Select a customer and click "Load Ledger" to begin</div>
            </div>
          ) : !ledger || visibleEntries.length === 0 ? (
            <div className="cl-empty">
              <Receipt size={40} strokeWidth={1} color="#c7d2fe" />
              <div className="cl-empty-text">No Ledger Transactions Found</div>
            </div>
          ) : (
            <>
              <div className="cl-table-wrap">
                <table className="cl-table">
                  <thead>
                    <tr>
                      <th className="freeze-1">Date</th>
                      <th className="freeze-2">Voucher Type</th>
                      <th className="freeze-3">Document No</th>
                      <th>Reference</th>
                      <th>Narration</th>
                      <th className="r">Debit</th>
                      <th className="r">Credit</th>
                      <th className="r">Running Balance</th>
                      <th className="c">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleEntries.map(entry => {
                      const route = sourceRoute(entry)
                      const runningDir = toNumber(entry.running_balance) > 0 ? "running-dr" : toNumber(entry.running_balance) < 0 ? "running-cr" : ""
                      return (
                        <tr
                          key={entry.id}
                          className={`${voucherRowClass(entry.voucher_type)} ${!route ? "no-nav" : ""}`}
                          onClick={() => { if (route) handleRowClick(entry) }}
                        >
                          <td className="freeze-1">{formatDate(entry.date)}</td>
                          <td className="freeze-2">
                            <span className={`voucher-badge ${voucherBadgeClass(entry.voucher_type)}`}>
                              {VOUCHER_LABELS[entry.voucher_type]}
                            </span>
                          </td>
                          <td className="freeze-3">{entry.document_no}</td>
                          <td>{entry.reference_no || <span className="dash">—</span>}</td>
                          <td className="narration-cell">{narrationFor(entry) || <span className="dash">—</span>}</td>
                          <td className="money-cell debit">{toNumber(entry.debit) > 0 ? formatMoney(entry.debit) : <span className="dash">—</span>}</td>
                          <td className="money-cell credit">{toNumber(entry.credit) > 0 ? formatMoney(entry.credit) : <span className="dash">—</span>}</td>
                          <td className={`money-cell running ${runningDir}`}>{formatSignedMoney(entry.running_balance)}</td>
                          <td style={{ textAlign: "center" }}>
                            {entry.status ? (
                              <span className={`status-pill ${statusBadgeClass(entry.status)}`}>{entry.status}</span>
                            ) : <span className="dash">—</span>}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="cl-totals-row">
                      <td className="freeze-1">&nbsp;</td>
                      <td className="freeze-2">&nbsp;</td>
                      <td className="freeze-3" style={{ fontWeight: 700 }}>TOTAL</td>
                      <td></td>
                      <td></td>
                      <td className="money-cell debit" style={{ fontWeight: 700 }}>{formatMoney(visibleTotals.debit)}</td>
                      <td className="money-cell credit" style={{ fontWeight: 700 }}>{formatMoney(visibleTotals.credit)}</td>
                      <td className="money-cell running" style={{ fontWeight: 700 }}>
                        {visibleEntries.length > 0 ? formatSignedMoney(visibleEntries[visibleEntries.length - 1].running_balance) : "-"}
                      </td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* CLOSING BALANCE — reconciliation strip */}
              <div className="closing-strip">
                <span className="closing-strip-label">Closing Balance</span>
                <span className="closing-strip-value">{formatSignedMoney(ledger.summary.closing_balance)}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}