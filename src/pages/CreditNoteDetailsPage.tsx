// // "use client"

// // import { useEffect, useState } from "react"
// // import { useParams, useNavigate } from "react-router-dom"
// // import { api } from "../lib/api"
// // import { ArrowLeft, FileCheck2, BookCheck, Ban, BookOpenCheck } from "lucide-react"
// // import toast from "react-hot-toast"

// // interface CreditNote {
// //   id: number
// //   credit_note_no: string
// //   customer_id: number
// //   customer_name: string
// //   source_type: string
// //   claim_no?: string
// //   invoice_no?: string
// //   amount: number
// //   status: "DRAFT" | "ISSUED" | "POSTED" | "CANCELLED"
// //   reason?: string
// //   remarks?: string
// //   created_by: string
// //   created_by_name?: string
// //   created_at: string
// //   updated_at?: string
// // }

// // const formatMoney = (v?: number) => (typeof v === "number" ? `₹${v.toFixed(2)}` : "₹0.00")
// // const formatDateTime = (v?: string) => {
// //   if (!v) return "-"
// //   const d = new Date(v)
// //   return isNaN(d.getTime()) ? "-" : d.toLocaleString("en-IN")
// // }

// // export default function CreditNoteDetailsPage() {
// //   const { id } = useParams()
// //   const navigate = useNavigate()
// //   const [cn, setCn] = useState<CreditNote | null>(null)
// //   const [loading, setLoading] = useState(true)
// //   const [acting, setActing] = useState(false)

// //   useEffect(() => {
// //     loadData()
// //   }, [id])

// //   const loadData = async () => {
// //     try {
// //       setLoading(true)
// //       const res = await api.get(`/finance/credit-notes/${id}`)
// //       setCn(res.data)
// //     } catch (err: any) {
// //       toast.error(err?.response?.data?.detail || "Failed to load credit note")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   const runAction = async (action: string, successMsg: string) => {
// //     try {
// //       setActing(true)
// //       await api.post(`/finance/credit-notes/${id}/${action}`, {})
// //       await loadData()
// //       toast.success(successMsg)
// //     } catch (err: any) {
// //       toast.error(err?.response?.data?.detail || `Failed to ${action} credit note`)
// //     } finally {
// //       setActing(false)
// //     }
// //   }

// //   if (loading) {
// //     return <div style={{ padding: 40, fontFamily: "sans-serif" }}>Loading…</div>
// //   }

// //   if (!cn) {
// //     return (
// //       <div style={{ padding: 40, fontFamily: "sans-serif" }}>
// //         <p>Credit note not found.</p>
// //         <button onClick={() => navigate("/finance/credit-notes")}>Back to list</button>
// //       </div>
// //     )
// //   }

// //   return (
// //     <div style={{ padding: "36px 32px", fontFamily: "'DM Sans', sans-serif", maxWidth: 800 }}>
// //       <button
// //         onClick={() => navigate("/finance/credit-notes")}
// //         style={{
// //           display: "inline-flex", alignItems: "center", gap: 6,
// //           background: "none", border: "none", cursor: "pointer",
// //           color: "#4338ca", fontWeight: 700, fontSize: 13, marginBottom: 20,
// //         }}
// //       >
// //         <ArrowLeft size={14} /> Back to Credit Notes
// //       </button>

// //       <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>{cn.credit_note_no}</h1>
// //       <p style={{ color: "#888", fontSize: 13, marginBottom: 24 }}>{cn.customer_name}</p>

// //       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
// //         <Field label="Status" value={cn.status} />
// //         <Field label="Amount" value={formatMoney(cn.amount)} />
// //         <Field label="Source Type" value={cn.source_type} />
// //         <Field label="Source Reference" value={cn.claim_no || cn.invoice_no || "-"} />
// //         <Field label="Created By" value={cn.created_by_name || cn.created_by} />
// //         <Field label="Created At" value={formatDateTime(cn.created_at)} />
// //         <Field label="Updated At" value={formatDateTime(cn.updated_at)} />
// //         <Field label="Reason" value={cn.reason || "-"} />
// //       </div>

// //       {cn.remarks && (
// //         <div style={{ marginBottom: 24 }}>
// //           <Field label="Remarks" value={cn.remarks} />
// //         </div>
// //       )}

// //       <div style={{ display: "flex", gap: 10 }}>
// //         {cn.status === "DRAFT" && (
// //           <ActionButton icon={<FileCheck2 size={14} />} label="Issue" disabled={acting}
// //             onClick={() => runAction("issue", "Credit note issued")} />
// //         )}
// //         {cn.status === "ISSUED" && (
// //           <ActionButton icon={<BookCheck size={14} />} label="Post to Ledger" disabled={acting}
// //             onClick={() => runAction("post", "Credit note posted")} />
// //         )}
// //         {(cn.status === "DRAFT" || cn.status === "ISSUED") && (
// //           <ActionButton icon={<Ban size={14} />} label="Cancel" disabled={acting} variant="danger"
// //             onClick={() => {
// //               if (confirm("Cancel this credit note? This cannot be undone.")) {
// //                 runAction("cancel", "Credit note cancelled")
// //               }
// //             }} />
// //         )}
// //         {cn.status === "POSTED" && (
// //           <ActionButton icon={<BookOpenCheck size={14} />} label="View Ledger" disabled={acting}
// //             onClick={() => navigate(`/finance/credit-notes/${cn.id}/ledger`)} />
// //         )}
// //       </div>
// //     </div>
// //   )
// // }

// // function Field({ label, value }: { label: string; value: string }) {
// //   return (
// //     <div>
// //       <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#b0adc4", marginBottom: 4 }}>
// //         {label}
// //       </div>
// //       <div style={{ fontSize: 14, fontWeight: 500 }}>{value}</div>
// //     </div>
// //   )
// // }

// // function ActionButton({
// //   icon, label, onClick, disabled, variant,
// // }: { icon: React.ReactNode; label: string; onClick: () => void; disabled?: boolean; variant?: "danger" }) {
// //   const bg = variant === "danger" ? "#fff0f0" : "#eef2ff"
// //   const color = variant === "danger" ? "#c0392b" : "#4338ca"
// //   const border = variant === "danger" ? "#f5c6c6" : "#c7d2fe"
// //   return (
// //     <button
// //       onClick={onClick}
// //       disabled={disabled}
// //       style={{
// //         display: "inline-flex", alignItems: "center", gap: 6,
// //         background: bg, color, border: `1px solid ${border}`,
// //         borderRadius: 9, padding: "9px 16px", fontSize: 13, fontWeight: 700,
// //         cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1,
// //       }}
// //     >
// //       {icon} {label}
// //     </button>
// //   )
// // }



// "use client"

// import { useEffect, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import { ArrowLeft, FileCheck2, BookCheck, Ban, BookOpenCheck, Copy, Receipt } from "lucide-react"
// import toast from "react-hot-toast"

// /* ================= TYPES ================= */

// type CreditNoteStatus = "DRAFT" | "ISSUED" | "POSTED" | "CANCELLED"

// interface CreditNote {
//   id: number
//   credit_note_no: string
//   customer_id: number
//   customer_name: string
//   source_type: string
//   claim_no?: string
//   invoice_no?: string
//   amount: number | string // ✅ backend may send this as a string, e.g. "90.0"
//   status: CreditNoteStatus
//   reason?: string
//   remarks?: string
//   created_by: string
//   created_by_name?: string
//   created_at: string
//   updated_at?: string
// }

// const STATUS_LABELS: Record<CreditNoteStatus, string> = {
//   DRAFT: "Draft",
//   ISSUED: "Issued",
//   POSTED: "Posted",
//   CANCELLED: "Cancelled",
// }

// const SOURCE_TYPE_LABELS: Record<string, string> = {
//   CLAIM: "Claim",
//   SALES_RETURN: "Sales Return",
//   PURCHASE_RETURN: "Purchase Return",
//   DAMAGE: "Damage",
//   EXPIRY: "Expiry",
//   PRICE_DIFFERENCE: "Price Difference",
//   MANUAL: "Manual",
// }

// /* ================= HELPERS ================= */

// // ✅ FIX: coerce with Number() instead of a typeof check, so string amounts work too
// const formatMoney = (v?: number | string) => {
//   const amount = Number(v)
//   if (v === undefined || v === null || isNaN(amount)) return "₹0.00"
//   return `₹${amount.toFixed(2)}`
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

// export default function CreditNoteDetailsPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()
//   const [cn, setCn] = useState<CreditNote | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [acting, setActing] = useState(false)

//   useEffect(() => {
//     loadData()
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [id])

//   const loadData = async () => {
//     try {
//       setLoading(true)
//       const res = await api.get(`/finance/credit-notes/${id}`)
//       setCn(res.data)
//     } catch (err: any) {
//       toast.error(err?.response?.data?.detail || "Failed to load credit note")
//     } finally {
//       setLoading(false)
//     }
//   }

//   const runAction = async (action: string, successMsg: string, confirmMsg?: string) => {
//     if (confirmMsg && !confirm(confirmMsg)) return
//     try {
//       setActing(true)
//       await api.post(`/finance/credit-notes/${id}/${action}`, {})
//       await loadData()
//       toast.success(successMsg)
//     } catch (err: any) {
//       toast.error(err?.response?.data?.detail || `Failed to ${action} credit note`)
//     } finally {
//       setActing(false)
//     }
//   }

//   const copyCreditNoteNo = () => {
//     if (!cn) return
//     navigator.clipboard.writeText(cn.credit_note_no)
//     toast.success(`Copied ${cn.credit_note_no}`)
//   }

//   const viewLedger = () => {
//     if (!cn) return
//     navigate(`/ledger?accountId=${cn.customer_id}&ref=CREDIT_NOTE-${cn.id}`)
//   }

//   if (loading) {
//     return (
//       <>
//         <PageStyles />
//         <div className="cnd-root">
//           <div className="cnd-empty">
//             <Receipt size={40} strokeWidth={1} color="#c7d2fe" />
//             <div className="cnd-empty-text">Loading…</div>
//           </div>
//         </div>
//       </>
//     )
//   }

//   if (!cn) {
//     return (
//       <>
//         <PageStyles />
//         <div className="cnd-root">
//           <div className="cnd-empty">
//             <Receipt size={40} strokeWidth={1} color="#c7d2fe" />
//             <div className="cnd-empty-text">Credit note not found</div>
//             <button className="btn btn-outline" style={{ marginTop: 16 }} onClick={() => navigate("/finance/credit-notes")}>
//               <ArrowLeft size={14} /> Back to Credit Notes
//             </button>
//           </div>
//         </div>
//       </>
//     )
//   }

//   const sourceRef = cn.claim_no || cn.invoice_no
//   const sourceRefLabel = cn.claim_no ? "Claim" : cn.invoice_no ? "Invoice" : null

//   return (
//     <>
//       <PageStyles />
//       <div className="cnd-root">
//         <button className="back-link" onClick={() => navigate("/finance/credit-notes")}>
//           <ArrowLeft size={14} /> Back to Credit Notes
//         </button>

//         {/* HEADER CARD */}
//         <div className="cnd-header-card">
//           <div className="cnd-header-top">
//             <div>
//               <div className="cnd-eyebrow">Credit Note</div>
//               <div className="cnd-title-row">
//                 <span className="cnd-no">{cn.credit_note_no}</span>
//                 <button className="copy-btn" title="Copy" onClick={copyCreditNoteNo}>
//                   <Copy size={14} />
//                 </button>
//               </div>
//               <div className="cnd-customer">{cn.customer_name}</div>
//             </div>
//             <div className="cnd-header-right">
//               <StatusPill status={cn.status} />
//               <div className="cnd-amount">{formatMoney(cn.amount)}</div>
//             </div>
//           </div>
//         </div>

//         {/* DETAILS CARD */}
//         <div className="cnd-card">
//           <div className="cnd-card-label">Details</div>
//           <div className="cnd-grid">
//             <Field label="Source Type" value={SOURCE_TYPE_LABELS[cn.source_type] || cn.source_type} />
//             <Field label="Source Reference" value={sourceRef ? `${sourceRefLabel}: ${sourceRef}` : "-"} />
//             <Field label="Created By" value={cn.created_by_name || cn.created_by} />
//             <Field label="Created At" value={formatDateTime(cn.created_at)} />
//             <Field label="Last Updated" value={formatDateTime(cn.updated_at)} />
//             <Field label="Reason" value={cn.reason || "-"} />
//           </div>
//           {cn.remarks && (
//             <div style={{ marginTop: 16 }}>
//               <Field label="Remarks" value={cn.remarks} />
//             </div>
//           )}
//         </div>

//         {/* ACTIONS CARD */}
//         <div className="cnd-card">
//           <div className="cnd-card-label">Actions</div>
//           <div className="cnd-actions">
//             {cn.status === "DRAFT" && (
//               <ActionButton icon={<FileCheck2 size={14} />} label="Issue" disabled={acting}
//                 onClick={() => runAction("issue", "Credit note issued", "Issue this credit note?")} />
//             )}
//             {cn.status === "ISSUED" && (
//               <ActionButton icon={<BookCheck size={14} />} label="Post to Ledger" disabled={acting} variant="success"
//                 onClick={() => runAction("post", "Credit note posted to ledger", "Post this credit note? This will update the finance ledger.")} />
//             )}
//             {(cn.status === "DRAFT" || cn.status === "ISSUED") && (
//               <ActionButton icon={<Ban size={14} />} label="Cancel" disabled={acting} variant="danger"
//                 onClick={() => runAction("cancel", "Credit note cancelled", "Cancel this credit note? This cannot be undone.")} />
//             )}
//             {cn.status === "POSTED" && (
//               <ActionButton icon={<BookOpenCheck size={14} />} label="View Ledger" disabled={acting} variant="ledger"
//                 onClick={viewLedger} />
//             )}
//             {cn.status === "CANCELLED" && (
//               <span className="cnd-no-actions">No actions available — this credit note is cancelled.</span>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

// /* ================= SUBCOMPONENTS ================= */

// function Field({ label, value }: { label: string; value: string }) {
//   return (
//     <div>
//       <div className="field-label">{label}</div>
//       <div className="field-value">{value}</div>
//     </div>
//   )
// }

// function ActionButton({
//   icon, label, onClick, disabled, variant,
// }: { icon: React.ReactNode; label: string; onClick: () => void; disabled?: boolean; variant?: "danger" | "success" | "ledger" }) {
//   return (
//     <button className={`action-btn ${variant || ""}`} onClick={onClick} disabled={disabled}>
//       {icon} {label}
//     </button>
//   )
// }

// function PageStyles() {
//   return (
//     <style>{`
//       @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
//       *, *::before, *::after { box-sizing: border-box; }

//       :root {
//         --indigo: #4338ca;
//         --indigo-xlight: #e0e7ff;
//         --indigo-bg: #eef2ff;
//         --indigo-border: #c7d2fe;
//       }

//       .cnd-root {
//         font-family: 'DM Sans', sans-serif;
//         background: #f5f5f8;
//         min-height: 100vh;
//         padding: 36px 32px 64px;
//         color: #1a1a2e;
//         max-width: 820px;
//       }

//       .back-link {
//         display: inline-flex; align-items: center; gap: 6px;
//         background: none; border: none; cursor: pointer;
//         color: var(--indigo); font-weight: 700; font-size: 13px;
//         margin-bottom: 20px; padding: 0;
//       }
//       .back-link:hover { opacity: 0.8; }

//       .cnd-header-card {
//         background: #fff; border: 1.5px solid #e0e0ef; border-radius: 14px;
//         padding: 22px 24px; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(67,56,202,0.06);
//       }
//       .cnd-header-top { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 14px; }
//       .cnd-eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--indigo); margin-bottom: 6px; }
//       .cnd-title-row { display: flex; align-items: center; gap: 8px; }
//       .cnd-no { font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 20px; color: #1a1a2e; }
//       .copy-btn { background: none; border: none; cursor: pointer; color: #bbb; display: inline-flex; padding: 3px; border-radius: 4px; }
//       .copy-btn:hover { color: var(--indigo); background: var(--indigo-bg); }
//       .cnd-customer { font-size: 13px; color: #888; margin-top: 4px; }
//       .cnd-header-right { text-align: right; }
//       .cnd-amount { font-family: 'JetBrains Mono', monospace; font-size: 22px; font-weight: 700; color: var(--indigo); margin-top: 8px; }

//       .cnd-card {
//         background: #fff; border: 1.5px solid #e0e0ef; border-radius: 14px;
//         padding: 20px 24px; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(67,56,202,0.06);
//       }
//       .cnd-card-label { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #aaa; margin-bottom: 16px; }

//       .cnd-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 24px; }
//       @media (max-width: 600px) { .cnd-grid { grid-template-columns: 1fr; } }

//       .field-label { font-size: 9.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #b0adc4; margin-bottom: 4px; }
//       .field-value { font-size: 14px; font-weight: 500; color: #1a1a2e; }

//       .status-pill { display: inline-block; padding: 4px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; }
//       .pill-draft { background: #fff8e0; color: #b38600; }
//       .pill-issued { background: #e6f0ff; color: #1d5fd6; }
//       .pill-posted { background: #e8f9ee; color: #1a8a4a; }
//       .pill-cancelled { background: #fff0f0; color: #c0392b; }

//       .cnd-actions { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
//       .action-btn {
//         display: inline-flex; align-items: center; gap: 6px;
//         background: var(--indigo-bg); color: var(--indigo); border: 1px solid var(--indigo-border);
//         border-radius: 9px; padding: 10px 18px; font-size: 13px; font-weight: 700;
//         font-family: 'DM Sans', sans-serif; cursor: pointer; transition: opacity 0.15s, background 0.15s;
//       }
//       .action-btn:hover { opacity: 0.9; }
//       .action-btn:disabled { opacity: 0.4; cursor: not-allowed; }
//       .action-btn.success { background: #e8f9ee; border-color: #bdeccf; color: #1a8a4a; }
//       .action-btn.danger { background: #fff0f0; border-color: #f5c6c6; color: #c0392b; }
//       .action-btn.ledger { background: #f2edff; border-color: #d9caff; color: #6d28d9; }
//       .cnd-no-actions { font-size: 13px; color: #b0adc4; }

//       .cnd-empty { text-align: center; padding: 80px 20px; }
//       .cnd-empty-text { font-size: 14px; font-weight: 500; color: #c0bdc8; margin-top: 14px; }
//       .btn { display: inline-flex; align-items: center; gap: 6px; border-radius: 9px; padding: 9px 18px; font-size: 13px; font-weight: 700; cursor: pointer; }
//       .btn-outline { background: #fff; color: #444; border: 1.5px solid #d0d0e8; }
//       .btn-outline:hover { border-color: var(--indigo); color: var(--indigo); }
//     `}</style>
//   )
// }







// v2
// v2

"use client"

import { useEffect, useState } from "react"
import {
  useParams,
  useNavigate,
} from "react-router-dom"
import { api } from "../lib/api"
import {
  ArrowLeft,
  FileCheck2,
  BookCheck,
  Ban,
  BookOpenCheck,
  Copy,
  Receipt,
} from "lucide-react"
import toast from "react-hot-toast"

/* ================= TYPES ================= */

type CreditNoteStatus =
  | "DRAFT"
  | "ISSUED"
  | "POSTED"
  | "CANCELLED"

interface CreditNote {
  id: number
  credit_note_no: string

  customer_id?: number | null
  customer_name?: string | null

  vendor_id?: number | null
  vendor_name?: string | null

  source_type: string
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

  txn_id?: string | null

  created_by?: string | number
  created_by_name?: string

  created_at: string
  updated_by?: string | number
  updated_at?: string
}

/* ================= LABELS ================= */

const STATUS_LABELS: Record<
  CreditNoteStatus,
  string
> = {
  DRAFT: "Draft",
  ISSUED: "Issued",
  POSTED: "Posted",
  CANCELLED: "Cancelled",
}

const SOURCE_TYPE_LABELS: Record<
  string,
  string
> = {
  CLAIM: "Claim",
  SALES_RETURN: "Sales Return",
  PURCHASE_RETURN: "Purchase Return",
  DAMAGE: "Damage",
  EXPIRY: "Expiry",
  PRICE_DIFFERENCE: "Price Difference",
  MANUAL: "Manual",
}

/* ================= HELPERS ================= */

const formatMoney = (
  v?: number | string,
) => {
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

const formatDateTime = (
  v?: string,
) => {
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
    <span
      className={`status-pill ${cls}`}
    >
      {STATUS_LABELS[status]}
    </span>
  )
}

/* ================= PAGE ================= */

export default function CreditNoteDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [cn, setCn] =
    useState<CreditNote | null>(null)

  const [loading, setLoading] =
    useState(true)

  const [acting, setActing] =
    useState(false)

  useEffect(() => {
    loadData()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const loadData = async () => {
    try {
      setLoading(true)

      const res = await api.get(
        `/finance/credit-notes/${id}`,
      )

      setCn(res.data)
    } catch (err: any) {
      toast.error(
        err?.response?.data?.detail ||
          "Failed to load credit note",
      )
    } finally {
      setLoading(false)
    }
  }

  const runAction = async (
    action: string,
    successMsg: string,
    confirmMsg?: string,
  ) => {
    if (
      confirmMsg &&
      !confirm(confirmMsg)
    ) {
      return
    }

    try {
      setActing(true)

      await api.post(
        `/finance/credit-notes/${id}/${action}`,
        {},
      )

      await loadData()

      toast.success(successMsg)
    } catch (err: any) {
      toast.error(
        err?.response?.data?.detail ||
          `Failed to ${action} credit note`,
      )
    } finally {
      setActing(false)
    }
  }

  const copyCreditNoteNo = () => {
    if (!cn) return

    navigator.clipboard.writeText(
      cn.credit_note_no,
    )

    toast.success(
      `Copied ${cn.credit_note_no}`,
    )
  }

  const viewLedger = () => {
    if (!cn) return

    navigate(
      `/finance/credit-notes/${cn.id}/ledger`,
    )
  }

  /* ================= PARTY ================= */

  const isPurchaseReturn =
    cn?.source_type ===
    "PURCHASE_RETURN"

  const partyType =
    cn?.vendor_id
      ? "Vendor"
      : cn?.customer_id
        ? "Customer"
        : "-"

  const partyName =
    cn?.vendor_id
      ? cn.vendor_name ||
        `Vendor #${cn.vendor_id}`
      : cn?.customer_id
        ? cn.customer_name ||
          `Customer #${cn.customer_id}`
        : "-"

  /* ================= SOURCE ================= */

  const getSourceReference = () => {
    if (!cn) return "-"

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

      if (
        returnRef &&
        invoiceRef
      ) {
        return `PR: ${returnRef} · PI: ${invoiceRef}`
      }

      if (returnRef) {
        return `Purchase Return: ${returnRef}`
      }

      if (invoiceRef) {
        return `Purchase Invoice: ${invoiceRef}`
      }

      return "-"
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

  if (loading) {
    return (
      <>
        <PageStyles />

        <div className="cnd-root">
          <div className="cnd-empty">

            <Receipt
              size={40}
              strokeWidth={1}
              color="#c7d2fe"
            />

            <div className="cnd-empty-text">
              Loading…
            </div>

          </div>
        </div>
      </>
    )
  }

  if (!cn) {
    return (
      <>
        <PageStyles />

        <div className="cnd-root">
          <div className="cnd-empty">

            <Receipt
              size={40}
              strokeWidth={1}
              color="#c7d2fe"
            />

            <div className="cnd-empty-text">
              Credit note not found
            </div>

            <button
              className="btn btn-outline"
              style={{
                marginTop: 16,
              }}
              onClick={() =>
                navigate(
                  "/finance/credit-notes",
                )
              }
            >
              <ArrowLeft size={14} />
              Back to Credit Notes
            </button>

          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <PageStyles />

      <div className="cnd-root">

        {/* BACK */}

        <button
          className="back-link"
          onClick={() =>
            navigate(
              "/finance/credit-notes",
            )
          }
        >
          <ArrowLeft size={14} />
          Back to Credit Notes
        </button>

        {/* HEADER */}

        <div className="cnd-header-card">

          <div className="cnd-header-top">

            <div>

              <div className="cnd-eyebrow">
                Credit Note
              </div>

              <div className="cnd-title-row">

                <span className="cnd-no">
                  {cn.credit_note_no}
                </span>

                <button
                  className="copy-btn"
                  title="Copy"
                  onClick={
                    copyCreditNoteNo
                  }
                >
                  <Copy size={14} />
                </button>

              </div>

              <div className="cnd-party-type">
                {partyType}
              </div>

              <div className="cnd-party-name">
                {partyName}
              </div>

            </div>

            <div className="cnd-header-right">

              <StatusPill
                status={cn.status}
              />

              <div className="cnd-amount">
                {formatMoney(
                  cn.amount,
                )}
              </div>

            </div>

          </div>

        </div>

        {/* DETAILS */}

        <div className="cnd-card">

          <div className="cnd-card-label">
            Details
          </div>

          <div className="cnd-grid">

            <Field
              label="Party Type"
              value={partyType}
            />

            <Field
              label="Party"
              value={partyName}
            />

            <Field
              label="Source Type"
              value={
                SOURCE_TYPE_LABELS[
                  cn.source_type
                ] ||
                cn.source_type
              }
            />

            <Field
              label="Source Reference"
              value={
                getSourceReference()
              }
            />

            {isPurchaseReturn && (
              <>
                <Field
                  label="Purchase Return"
                  value={
                    cn.purchase_return_id
                      ? cn.purchase_return_no ||
                        `#${cn.purchase_return_id}`
                      : "-"
                  }
                />

                <Field
                  label="Purchase Invoice"
                  value={
                    cn.purchase_invoice_id
                      ? cn.purchase_invoice_no ||
                        `#${cn.purchase_invoice_id}`
                      : "-"
                  }
                />
              </>
            )}

            {!isPurchaseReturn &&
              cn.claim_id && (
                <Field
                  label="Claim"
                  value={
                    cn.claim_no ||
                    `#${cn.claim_id}`
                  }
                />
              )}

            {!isPurchaseReturn &&
              cn.invoice_id && (
                <Field
                  label="Invoice"
                  value={
                    cn.invoice_no ||
                    `#${cn.invoice_id}`
                  }
                />
              )}

            <Field
              label="Amount"
              value={formatMoney(
                cn.amount,
              )}
            />

            <Field
              label="Created By"
              value={
                cn.created_by_name ||
                String(
                  cn.created_by ??
                    "-",
                )
              }
            />

            <Field
              label="Created At"
              value={formatDateTime(
                cn.created_at,
              )}
            />

            <Field
              label="Last Updated"
              value={formatDateTime(
                cn.updated_at,
              )}
            />

            <Field
              label="Reason"
              value={
                cn.reason || "-"
              }
            />

            {cn.txn_id && (
              <Field
                label="Ledger Transaction"
                value={cn.txn_id}
              />
            )}

          </div>

          {cn.remarks && (
            <div
              style={{
                marginTop: 16,
              }}
            >
              <Field
                label="Remarks"
                value={cn.remarks}
              />
            </div>
          )}

        </div>

        {/* PURCHASE ACCOUNTING */}

        {isPurchaseReturn &&
          cn.status === "POSTED" && (
            <div className="cnd-card">

              <div className="cnd-card-label">
                Accounting
              </div>

              <div className="accounting-grid">

                <div className="accounting-row">
                  <div>
                    <div className="account-name">
                      Accounts Payable
                    </div>

                    <div className="account-type">
                      Vendor liability adjustment
                    </div>
                  </div>

                  <div className="debit">
                    DR{" "}
                    {formatMoney(
                      cn.amount,
                    )}
                  </div>
                </div>

                <div className="accounting-row">
                  <div>
                    <div className="account-name">
                      Inventory Account
                    </div>

                    <div className="account-type">
                      Inventory reduction
                    </div>
                  </div>

                  <div className="credit">
                    CR{" "}
                    {formatMoney(
                      cn.amount,
                    )}
                  </div>
                </div>

              </div>

            </div>
          )}

        {/* ACTIONS */}

        <div className="cnd-card">

          <div className="cnd-card-label">
            Actions
          </div>

          <div className="cnd-actions">

            {cn.status ===
              "DRAFT" && (
              <ActionButton
                icon={
                  <FileCheck2
                    size={14}
                  />
                }
                label="Issue"
                disabled={acting}
                onClick={() =>
                  runAction(
                    "issue",
                    "Credit note issued",
                    "Issue this credit note?",
                  )
                }
              />
            )}

            {cn.status ===
              "ISSUED" && (
              <ActionButton
                icon={
                  <BookCheck
                    size={14}
                  />
                }
                label="Post to Ledger"
                disabled={acting}
                variant="success"
                onClick={() =>
                  runAction(
                    "post",
                    "Credit note posted to ledger",
                    "Post this credit note? This will update the finance ledger.",
                  )
                }
              />
            )}

            {(cn.status ===
              "DRAFT" ||
              cn.status ===
                "ISSUED") && (
              <ActionButton
                icon={
                  <Ban size={14} />
                }
                label="Cancel"
                disabled={acting}
                variant="danger"
                onClick={() =>
                  runAction(
                    "cancel",
                    "Credit note cancelled",
                    "Cancel this credit note? This cannot be undone.",
                  )
                }
              />
            )}

            {cn.status ===
              "POSTED" && (
              <ActionButton
                icon={
                  <BookOpenCheck
                    size={14}
                  />
                }
                label="View Ledger"
                disabled={acting}
                variant="ledger"
                onClick={
                  viewLedger
                }
              />
            )}

            {cn.status ===
              "CANCELLED" && (
              <span className="cnd-no-actions">
                No actions available — this credit note is cancelled.
              </span>
            )}

          </div>

        </div>

      </div>
    </>
  )
}

/* ================= FIELD ================= */

function Field({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div>
      <div className="field-label">
        {label}
      </div>

      <div className="field-value">
        {value}
      </div>
    </div>
  )
}

/* ================= ACTION ================= */

function ActionButton({
  icon,
  label,
  onClick,
  disabled,
  variant,
}: {
  icon: React.ReactNode
  label: string
  onClick: () => void
  disabled?: boolean
  variant?:
    | "danger"
    | "success"
    | "ledger"
}) {
  return (
    <button
      className={`action-btn ${
        variant || ""
      }`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon}
      {label}
    </button>
  )
}

/* ================= STYLES ================= */

function PageStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

      *, *::before, *::after {
        box-sizing: border-box;
      }

      :root {
        --indigo: #4338ca;
        --indigo-xlight: #e0e7ff;
        --indigo-bg: #eef2ff;
        --indigo-border: #c7d2fe;
      }

      .cnd-root {
        font-family: 'DM Sans', sans-serif;
        background: #f5f5f8;
        min-height: 100vh;
        padding: 36px 32px 64px;
        color: #1a1a2e;
        max-width: 920px;
      }

      .back-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: none;
        border: none;
        cursor: pointer;
        color: var(--indigo);
        font-weight: 700;
        font-size: 13px;
        margin-bottom: 20px;
        padding: 0;
      }

      .cnd-header-card,
      .cnd-card {
        background: #fff;
        border: 1.5px solid #e0e0ef;
        border-radius: 14px;
        padding: 22px 24px;
        margin-bottom: 16px;
        box-shadow: 0 2px 8px rgba(67,56,202,0.06);
      }

      .cnd-header-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-wrap: wrap;
        gap: 14px;
      }

      .cnd-eyebrow {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--indigo);
        margin-bottom: 6px;
      }

      .cnd-title-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .cnd-no {
        font-family: 'JetBrains Mono', monospace;
        font-weight: 700;
        font-size: 20px;
      }

      .copy-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: #bbb;
        display: inline-flex;
        padding: 3px;
      }

      .cnd-party-type {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: #aaa;
        margin-top: 8px;
      }

      .cnd-party-name {
        font-size: 14px;
        font-weight: 600;
        color: #555;
        margin-top: 2px;
      }

      .cnd-header-right {
        text-align: right;
      }

      .cnd-amount {
        font-family: 'JetBrains Mono', monospace;
        font-size: 22px;
        font-weight: 700;
        color: var(--indigo);
        margin-top: 8px;
      }

      .cnd-card-label {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #aaa;
        margin-bottom: 16px;
      }

      .cnd-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 18px 24px;
      }

      @media (max-width: 600px) {
        .cnd-grid {
          grid-template-columns: 1fr;
        }
      }

      .field-label {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #b0adc4;
        margin-bottom: 4px;
      }

      .field-value {
        font-size: 14px;
        font-weight: 500;
        color: #1a1a2e;
        word-break: break-word;
      }

      .status-pill {
        display: inline-block;
        padding: 4px 14px;
        border-radius: 20px;
        font-size: 12px;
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

      .cnd-actions {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        align-items: center;
      }

      .action-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: var(--indigo-bg);
        color: var(--indigo);
        border: 1px solid var(--indigo-border);
        border-radius: 9px;
        padding: 10px 18px;
        font-size: 13px;
        font-weight: 700;
        font-family: 'DM Sans', sans-serif;
        cursor: pointer;
      }

      .action-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .action-btn.success {
        background: #e8f9ee;
        border-color: #bdeccf;
        color: #1a8a4a;
      }

      .action-btn.danger {
        background: #fff0f0;
        border-color: #f5c6c6;
        color: #c0392b;
      }

      .action-btn.ledger {
        background: #f2edff;
        border-color: #d9caff;
        color: #6d28d9;
      }

      .accounting-grid {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .accounting-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
        padding: 12px 14px;
        border: 1px solid #ededf7;
        border-radius: 9px;
      }

      .account-name {
        font-weight: 700;
        font-size: 13px;
      }

      .account-type {
        font-size: 11px;
        color: #999;
        margin-top: 2px;
      }

      .debit,
      .credit {
        font-family: 'JetBrains Mono', monospace;
        font-weight: 700;
        white-space: nowrap;
      }

      .debit {
        color: #c0392b;
      }

      .credit {
        color: #1a8a4a;
      }

      .cnd-no-actions {
        font-size: 13px;
        color: #b0adc4;
      }

      .cnd-empty {
        text-align: center;
        padding: 80px 20px;
      }

      .cnd-empty-text {
        font-size: 14px;
        font-weight: 500;
        color: #c0bdc8;
        margin-top: 14px;
      }

      .btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border-radius: 9px;
        padding: 9px 18px;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
      }

      .btn-outline {
        background: #fff;
        color: #444;
        border: 1.5px solid #d0d0e8;
      }
    `}</style>
  )
}