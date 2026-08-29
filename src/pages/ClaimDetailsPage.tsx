// import { useEffect, useState } from "react"
// import { useNavigate, useParams } from "react-router-dom"
// import { api } from "../lib/api"

// /* ================= WORKFLOW ================= */

// const workflowSteps = [
//   "DRAFT",
//   "SUBMITTED",
//   "APPROVED",
//   "SETTLED",
// ]

// const getStatusColor = (status?: string) => {
//   switch (status) {
//     case "DRAFT":
//       return "bg-yellow-100 text-yellow-800"

//     case "SUBMITTED":
//       return "bg-blue-100 text-blue-700"

//     case "APPROVED":
//       return "bg-green-100 text-green-700"

//     case "REJECTED":
//       return "bg-red-100 text-red-700"

//     case "SETTLED":
//       return "bg-purple-100 text-purple-700"

//     default:
//       return "bg-gray-200 text-gray-700"
//   }
// }

// /* ================= TYPES ================= */

// interface ClaimDetail {
//   id: number
//   product_id?: number
//   invoice_no?: string
//   qty?: number
//   amount?: number 
//   remarks?: string
// }

// interface Claim {
//   id: number
//   claim_no: string
//   customer_id: number
//   scheme_id?: number
//   claim_date: string
//   claim_type?: string
//   claim_value?: number
//   status: string
//   remarks?: string
//   created_at?: string

//   details: ClaimDetail[]
// }

// /* ================= PAGE ================= */

// export default function ClaimDetailsPage() {
//   const { id } = useParams()

//   const navigate = useNavigate()

//   const [claim, setClaim] = useState<Claim | null>(null)

//   const [loading, setLoading] = useState(true)

//   const [showTimeline, setShowTimeline] = useState(false)

//   const user = JSON.parse(
//     localStorage.getItem("user") || "{}"
//   )

//   const role = user?.role

//   const isSales =
//     role === "SALES_AGENT"

//   const isFinancial =
//     role === "FINANCIAL_AGENT"

//   const isOwner =
//     role === "OWNER_AGENT" ||
//     role === "OWNER"

//   useEffect(() => {
//     loadClaim()
//   }, [id])

//   const loadClaim = async () => {
//     try {
//       setLoading(true)

//       const res = await api.get(
//         `/claims/${id}`
//       )

//       setClaim(res.data)
//     } catch (err: any) {
//       alert(
//         err?.response?.data?.detail ||
//           "Failed to load claim"
//       )
//     } finally {
//       setLoading(false)
//     }
//   }

//   const changeStatus = async (
//     action: string
//   ) => {
//     try {
//       await api.post(
//         `/claims/${id}/${action}`
//       )

//       await loadClaim()
//     } catch (err: any) {
//       alert(
//         err?.response?.data?.detail ||
//           "Action failed"
//       )
//     }
//   }

//   if (loading)
//     return (
//       <div className="p-6">
//         Loading...
//       </div>
//     )

//   if (!claim)
//     return (
//       <div className="p-6">
//         Claim not found
//       </div>
//     )

//   const currentStepIndex =
//     claim.status === "REJECTED"
//       ? 1
//       : workflowSteps.indexOf(
//           claim.status || "DRAFT"
//         )

//   return (
//     <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

//       {/* HEADER */}

//       <div className="bg-white p-6 rounded-2xl shadow">

//         <div className="flex justify-between items-start">

//           <div>
//             <h1 className="text-2xl font-bold">
//               {claim.claim_no}
//             </h1>

//             <p className="text-gray-600 mt-2">
//               Claim Workflow
//             </p>

//             <span
//               className={`inline-block mt-3 px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(
//                 claim.status
//               )}`}
//             >
//               {claim.status}
//             </span>
//           </div>

//           <button
//             onClick={() =>
//               setShowTimeline(true)
//             }
//             className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
//           >
//             🕒 Activity
//           </button>

//         </div>

//         {/* STEPPER */}

//         <div className="flex justify-between mt-8">

//           {workflowSteps.map(
//             (step, idx) => {

//               const active =
//                 idx <= currentStepIndex

//               return (
//                 <div
//                   key={step}
//                   className="flex-1 text-center"
//                 >
//                   <div
//                     className={`mx-auto w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
//                       active
//                         ? "bg-indigo-600 text-white"
//                         : "bg-gray-200 text-gray-600"
//                     }`}
//                   >
//                     {idx + 1}
//                   </div>

//                   <p className="text-xs mt-2">
//                     {step}
//                   </p>
//                 </div>
//               )
//             }
//           )}

//         </div>

//       </div>

//       {/* ACTION BAR */}

//       <div className="bg-white p-4 rounded-2xl shadow flex gap-3">

//         {claim.status === "DRAFT" &&
//           (isSales || isOwner) && (
//             <>
//               <button
//                 onClick={() =>
//                   navigate(
//                     `/claim_master?edit=${claim.id}`
//                   )
//                 }
//                 className="px-4 py-2 bg-blue-600 text-white rounded"
//               >
//                 Edit
//               </button>

//               <button
//                 onClick={() =>
//                   changeStatus("submit")
//                 }
//                 className="px-4 py-2 bg-indigo-600 text-white rounded"
//               >
//                 Submit
//               </button>
//             </>
//           )}

//         {claim.status === "SUBMITTED" &&
//           (isFinancial || isOwner) && (
//             <>
//               <button
//                 onClick={() =>
//                   changeStatus("approve")
//                 }
//                 className="px-4 py-2 bg-green-600 text-white rounded"
//               >
//                 Approve
//               </button>

//               <button
//                 onClick={() =>
//                   changeStatus("reject")
//                 }
//                 className="px-4 py-2 bg-red-600 text-white rounded"
//               >
//                 Reject
//               </button>
//             </>
//           )}

//         {claim.status === "APPROVED" &&
//           (isFinancial || isOwner) && (
//             <button
//               onClick={() =>
//                 changeStatus("settle")
//               }
//               className="px-4 py-2 bg-purple-600 text-white rounded"
//             >
//               Settle
//             </button>
//           )}

//       </div>

//       {/* CLAIM DETAILS */}

//       <div className="bg-white rounded-2xl shadow p-6">

//         <h2 className="text-lg font-semibold mb-4">
//           Claim Information
//         </h2>

//         <div className="space-y-3">

//           <DetailRow
//             label="Claim No"
//             value={claim.claim_no}
//           />

//           <DetailRow
//             label="Customer ID"
//             value={claim.customer_id}
//           />

//           <DetailRow
//             label="Scheme ID"
//             value={claim.scheme_id}
//           />

//           <DetailRow
//             label="Claim Date"
//             value={claim.claim_date}
//           />

//           <DetailRow
//             label="Claim Type"
//             value={claim.claim_type}
//           />

//           <DetailRow
//             label="Claim Value"
//             value={claim.claim_value}
//           />

//           <DetailRow
//             label="Remarks"
//             value={claim.remarks}
//           />

//         </div>

//       </div>

//       {/* ITEMS */}

//       <div className="bg-white rounded-2xl shadow p-6">

//         <h2 className="text-lg font-semibold mb-4">
//           Claim Items
//         </h2>

//         <div className="overflow-x-auto">

//           <table className="w-full text-sm">

//             <thead>
//               <tr className="border-b">
//                 <th className="text-left p-3">
//                   Product
//                 </th>

//                 <th className="text-left p-3">
//                   Invoice
//                 </th>

//                 <th className="text-left p-3">
//                   Qty
//                 </th>

//                 <th className="text-left p-3">
//                   Amount
//                 </th>

//                 <th className="text-left p-3">
//                   Remarks
//                 </th>
//               </tr>
//             </thead>

//             <tbody>

//               {claim.details?.map(
//                 (item) => (
//                   <tr
//                     key={item.id}
//                     className="border-b"
//                   >
//                     <td className="p-3">
//                       {item.product_id}
//                     </td>

//                     <td className="p-3">
//                       {item.invoice_no}
//                     </td>

//                     <td className="p-3">
//                       {item.qty}
//                     </td>

//                     <td className="p-3">
//                       {item.amount}
//                     </td>

//                     <td className="p-3">
//                       {item.remarks}
//                     </td>
//                   </tr>
//                 )
//               )}

//             </tbody>

//           </table>

//         </div>

//       </div>

//       {/* TIMELINE */}

//       {showTimeline && (

//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

//           <div className="bg-white w-[500px] rounded-2xl p-6 shadow-xl">

//             <h2 className="text-lg font-semibold mb-4">
//               Claim Activity
//             </h2>

//             <div className="space-y-4">

//               <div className="border-l-4 border-green-500 pl-4">
//                 <p className="font-semibold">
//                   Created
//                 </p>

//                 <p className="text-gray-500">
//                   {claim.created_at
//                     ? new Date(
//                         claim.created_at
//                       ).toLocaleString()
//                     : "-"}
//                 </p>
//               </div>

//               <div className="border-l-4 border-blue-500 pl-4">
//                 <p className="font-semibold">
//                   Current Status
//                 </p>

//                 <p>
//                   {claim.status}
//                 </p>
//               </div>

//             </div>

//             <div className="text-right mt-6">

//               <button
//                 onClick={() =>
//                   setShowTimeline(false)
//                 }
//                 className="px-4 py-2 bg-indigo-600 text-white rounded"
//               >
//                 Close
//               </button>

//             </div>

//           </div>

//         </div>

//       )}

//     </div>
//   )
// }

// /* ================= HELPER ================= */

// function DetailRow({
//   label,
//   value,
// }: any) {
//   return (
//     <div className="flex justify-between border-b pb-2">
//       <span className="text-gray-600">
//         {label}
//       </span>

//       <span className="font-medium">
//         {value ?? "-"}
//       </span>
//     </div>
//   )
// }












"use client"

import React, { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { api } from "../lib/api"
import {
  ArrowLeft,
  Clock,
  Pencil,
  Send,
  CheckCircle2,
  XCircle,
  Wallet,
  X,
  Loader2,
  AlertCircle,
  Info,
  FileText,
  Package,
  ReceiptText,
  Download,
  Check,
} from "lucide-react"

/* ───────────────────────────────────────────── */
/* Types                                          */
/* ───────────────────────────────────────────── */

interface ClaimDetailItem {
  id: number
  product_id?: number
  product_name?: string
  invoice_no?: string
  qty?: number
  amount?: number
  remarks?: string
}

interface CreditNote {
  id: number
  credit_note_no: string
  amount: number
  status: string
}

interface Claim {
  id: number
  claim_no: string
  customer_id: number
  customer_name?: string
  scheme_id?: number
  scheme_name?: string
  claim_date: string
  claim_type?: string
  claim_value?: number
  status: string
  remarks?: string
  created_at?: string
  approved_at?: string
  rejected_at?: string
  rejection_reason?: string
  settled_at?: string
  details: ClaimDetailItem[]
  credit_note?: CreditNote | null
}

type ActionKey = "submit" | "approve" | "reject" | "settle"

/* ───────────────────────────────────────────── */
/* Constants — kept in sync with ClaimMasterPage  */
/* ───────────────────────────────────────────── */

const CLAIM_TYPE_LABELS: Record<string, string> = {
  SCHEME: "Scheme Claim",
  SCHEME_PAYOUT: "Scheme Payout",
  DAMAGE: "Damage Claim",
  SHORTAGE: "Shortage Claim",
  EXPIRY: "Expiry Claim",
  OTHER: "Other",
}

const STATUS_LABELS: Record<string, string> = {
  DRAFT: "Draft",
  SUBMITTED: "Submitted",
  APPROVED: "Approved",
  SETTLED: "Settled",
  REJECTED: "Rejected",
}

const STATUS_BADGE: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-500 border border-gray-200",
  SUBMITTED: "bg-amber-50 text-amber-600 border border-amber-200",
  APPROVED: "bg-sky-50 text-sky-600 border border-sky-200",
  SETTLED: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  REJECTED: "bg-red-50 text-red-600 border border-red-200",
}

const WORKFLOW_STEPS = ["DRAFT", "SUBMITTED", "APPROVED", "SETTLED"]

/* ───────────────────────────────────────────── */
/* Shared style tokens — copied from ClaimMasterPage */
/* ───────────────────────────────────────────── */

const card = "bg-white border border-gray-100 rounded-xl overflow-hidden"
const cardHeader = "flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-100"
const cardIconBox = "w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0"
const cardTitle = "text-sm font-semibold text-gray-900"
const btnPrimary =
  "inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
const btnSecondary =
  "inline-flex items-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
const label = "block text-[11px] font-medium text-gray-500 uppercase tracking-wide mb-1.5"
const inputOk =
  "w-full px-3 py-2 text-sm border rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition border-gray-200"
const errText = "text-[11px] text-red-500 mt-1"

function fmtINR(value?: number | string) {
  const n = Number(value ?? 0)
  return n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function fmtDateTime(value?: string) {
  if (!value) return "—"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
}

/* ───────────────────────────────────────────── */
/* Safe role read (was unguarded JSON.parse)      */
/* ───────────────────────────────────────────── */

function useCurrentUserRole() {
  const [role, setRole] = useState<string | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem("user")
      const parsed = raw ? JSON.parse(raw) : {}
      setRole(parsed?.role ?? null)
    } catch {
      setRole(null)
    }
  }, [])

  return role
}

/* ───────────────────────────────────────────── */
/* Component                                      */
/* ───────────────────────────────────────────── */

export default function ClaimDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const role = useCurrentUserRole()

  const isSales = role === "SALES_AGENT"
  const isFinancial = role === "FINANCIAL_AGENT"
  const isOwner = role === "OWNER_AGENT" || role === "OWNER"

  const [claim, setClaim] = useState<Claim | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  const [showTimeline, setShowTimeline] = useState(false)

  // Which action is mid-flight — used to disable just that action's
  // button(s) rather than freezing the whole action bar.
  const [actionLoading, setActionLoading] = useState<ActionKey | null>(null)

  // Simple confirm dialogs for submit / approve / settle.
  const [confirmAction, setConfirmAction] = useState<"submit" | "approve" | "settle" | null>(null)

  // Reject needs its own modal since it requires a reason.
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [rejectReason, setRejectReason] = useState("")
  const [rejectError, setRejectError] = useState<string | null>(null)

  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null)
  const showToast = (msg: string, type: "success" | "error" | "info" = "success") => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  useEffect(() => {
    loadClaim()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const loadClaim = async () => {
    setLoading(true)
    setLoadError(null)
    try {
      const res = await api.get(`/claims/${id}`)
      setClaim(res.data)
    } catch (err: any) {
      setLoadError(err?.response?.data?.detail || "Failed to load claim")
    } finally {
      setLoading(false)
    }
  }

  /* ───────────────────────────────────────────── */
  /* Actions                                        */
  /* ───────────────────────────────────────────── */

  const runAction = async (action: ActionKey, body?: Record<string, unknown>) => {
    setActionLoading(action)
    try {
      await api.post(`/claims/${id}/${action}`, body)
      showToast(
        action === "submit"
          ? "Claim submitted"
          : action === "approve"
          ? "Claim approved"
          : action === "reject"
          ? "Claim rejected"
          : "Claim settled — credit note generated"
      )
      await loadClaim()
    } catch (err: any) {
      showToast(err?.response?.data?.detail || "Action failed", "error")
    } finally {
      setActionLoading(null)
      setConfirmAction(null)
      setShowRejectModal(false)
    }
  }

  const handleReject = () => {
    if (!rejectReason.trim()) {
      setRejectError("A reason is required to reject a claim.")
      return
    }
    setRejectError(null)
    void runAction("reject", { rejection_reason: rejectReason.trim() })
  }

  /* ───────────────────────────────────────────── */
  /* Loading / error / not-found states             */
  /* ───────────────────────────────────────────── */

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <span className="inline-flex items-center gap-2 text-gray-400 text-sm">
          <Loader2 size={16} className="animate-spin" />
          Loading claim…
        </span>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-3">
        <span className="inline-flex items-center gap-2 text-red-500 text-sm font-medium">
          <AlertCircle size={16} />
          {loadError}
        </span>
        <button onClick={loadClaim} className={btnSecondary}>
          Try Again
        </button>
      </div>
    )
  }

  if (!claim) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-400 text-sm">
        Claim not found
      </div>
    )
  }

  const currentStepIndex = WORKFLOW_STEPS.indexOf(claim.status)
  const isRejected = claim.status === "REJECTED"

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

      {/* ── BACK ── */}
      <button
        onClick={() => navigate("/claim_master")}
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 transition-colors"
      >
        <ArrowLeft size={15} />
        Back to Claims
      </button>

      {/* ── HEADER ── */}
      <div className={card}>
        <div className="p-6">
          <div className="flex justify-between items-start flex-wrap gap-3">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">{claim.claim_no}</h1>
              <p className="text-gray-500 text-sm mt-1">Claim Workflow</p>
              <span
                className={`inline-flex items-center mt-3 px-3 py-1 rounded-full text-xs font-semibold ${
                  STATUS_BADGE[claim.status] ?? STATUS_BADGE.DRAFT
                }`}
              >
                {STATUS_LABELS[claim.status] ?? claim.status}
              </span>
            </div>

            <button onClick={() => setShowTimeline(true)} className={btnSecondary}>
              <Clock size={15} />
              Activity
            </button>
          </div>

          {/* ── STEPPER ── */}
          <div className="flex justify-between mt-8">
            {isRejected ? (
              <>
                <Step label="Draft" state="done" />
                <StepConnector state="done" />
                <Step label="Submitted" state="done" />
                <StepConnector state="rejected" />
                <Step label="Rejected" state="rejected" />
              </>
            ) : (
              WORKFLOW_STEPS.map((step, idx) => {
                const state = idx < currentStepIndex ? "done" : idx === currentStepIndex ? "current" : "pending"
                return (
                  <React.Fragment key={step}>
                    {idx > 0 && <StepConnector state={idx <= currentStepIndex ? "done" : "pending"} />}
                    <Step label={STATUS_LABELS[step]} state={state} />
                  </React.Fragment>
                )
              })
            )}
          </div>
        </div>
      </div>

      {/* ── ACTION BAR ── */}
      <div className={`${card} p-4 flex gap-3 flex-wrap`}>
        {claim.status === "DRAFT" && (isSales || isOwner) && (
          <>
            <button
              onClick={() => navigate(`/claim_master?edit=${claim.id}`)}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
            >
              <Pencil size={15} />
              Edit
            </button>

            <button onClick={() => setConfirmAction("submit")} className={btnPrimary}>
              <Send size={15} />
              Submit
            </button>
          </>
        )}

        {claim.status === "SUBMITTED" && (isFinancial || isOwner) && (
          <>
            <button
              onClick={() => setConfirmAction("approve")}
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
            >
              <CheckCircle2 size={15} />
              Approve
            </button>

            <button
              onClick={() => setShowRejectModal(true)}
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
            >
              <XCircle size={15} />
              Reject
            </button>
          </>
        )}

        {claim.status === "APPROVED" && (isFinancial || isOwner) && (
          <button
            onClick={() => setConfirmAction("settle")}
            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
          >
            <Wallet size={15} />
            Settle
          </button>
        )}

        {claim.status === "REJECTED" && (
          <p className="text-sm text-gray-500 flex items-center gap-2">
            <XCircle size={15} className="text-red-500" />
            Rejected{claim.rejection_reason ? `: ${claim.rejection_reason}` : "."}
          </p>
        )}

        {claim.status === "SETTLED" && (
          <p className="text-sm text-gray-500 flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-500" />
            This claim is fully settled — no further action needed.
          </p>
        )}
      </div>

      {/* ── SUMMARY CARDS ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Claim Value", value: `₹${fmtINR(claim.claim_value)}` },
          { label: "Status", value: STATUS_LABELS[claim.status] ?? claim.status },
          // { label: "Customer", value: claim.customer_name || "—" },
          // { label: "Scheme", value: claim.scheme_name || "—" },
          { label: "Customer", value: claim.customer?.name || "—" },
          { label: "Scheme", value: claim.scheme?.scheme_name || "—" },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
            <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
            <p className="text-lg font-semibold text-gray-900 truncate">{s.value}</p>
          </div>
        ))}
      </div>

      {/* ── CLAIM INFORMATION ── */}
      <div className={card}>
        <div className={cardHeader}>
          <div className={cardIconBox}>
            <FileText size={15} />
          </div>
          <span className={cardTitle}>Claim Information</span>
        </div>
        <div className="p-6 space-y-3">
          <DetailRow label="Claim No" value={claim.claim_no} />
          <DetailRow label="Customer" value={claim.customer?.name} />
          <DetailRow label="Scheme" value={claim.scheme?.scheme_name} />
          <DetailRow label="Claim Date" value={claim.claim_date} />
          <DetailRow label="Claim Type" value={CLAIM_TYPE_LABELS[claim.claim_type ?? ""] ?? claim.claim_type} />
          <DetailRow label="Claim Value" value={claim.claim_value != null ? `₹${fmtINR(claim.claim_value)}` : undefined} />
          <DetailRow label="Remarks" value={claim.remarks} />
        </div>
      </div>

      {/* ── CLAIM ITEMS ── */}
      <div className={card}>
        <div className={cardHeader}>
          <div className={cardIconBox}>
            <Package size={15} />
          </div>
          <span className={cardTitle}>Claim Items</span>
          {claim.details?.length > 0 && (
            <span className="ml-auto text-xs text-indigo-500 font-medium">
              {claim.details.length} item{claim.details.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                {["Product", "Invoice No", "Qty", "Amount", "Remarks"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {claim.details?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-10 text-gray-400 text-sm">
                    No items on this claim.
                  </td>
                </tr>
              ) : (
                claim.details.map((item) => (
                  <tr key={item.id} className="border-t border-gray-100">
                    <td className="px-4 py-3 text-gray-900">
                      {item.product?.product || (item.product_id ? `#${item.product_id}` : "—")}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{item.invoice_no || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{item.qty ?? "—"}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {item.amount != null ? `₹${fmtINR(item.amount)}` : "—"}
                    </td>
                    <td className="px-4 py-3 text-gray-500">{item.remarks || "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── CREDIT NOTE ── */}
      {claim.status === "SETTLED" && claim.credit_note && (
        <div className={card}>
          <div className={cardHeader}>
            <div className={cardIconBox}>
              <ReceiptText size={15} />
            </div>
            <span className={cardTitle}>Credit Note</span>
          </div>
          <div className="p-6 flex items-center justify-between flex-wrap gap-4">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-wide text-gray-400 font-medium">Credit Note No</p>
              <p className="text-lg font-semibold text-gray-900">{claim.credit_note.credit_note_no}</p>
              <p className="text-sm text-gray-500">₹{fmtINR(claim.credit_note.amount)}</p>
            </div>
            <button
              onClick={() =>
                showToast("PDF export isn't wired up on the backend yet.", "info")
              }
              className={btnSecondary}
            >
              <Download size={15} />
              Download PDF
            </button>
          </div>
        </div>
      )}

      {/* ══════════ TIMELINE ══════════ */}
      {showTimeline && (
        <Modal onClose={() => setShowTimeline(false)} title="Claim Activity" icon={<Clock size={15} />}>
          <div className="space-y-4">
            <TimelineEntry
              color="border-gray-400"
              title="Created"
              subtitle={fmtDateTime(claim.created_at)}
            />
            <TimelineEntry
              color="border-amber-500"
              title="Submitted"
              subtitle={
                claim.status === "DRAFT"
                  ? "Not yet submitted"
                  : fmtDateTime(claim.created_at) /* no submitted_at column today — see backend note */
              }
              muted={claim.status === "DRAFT"}
            />
            {claim.status === "REJECTED" ? (
              <TimelineEntry
                color="border-red-500"
                title="Rejected"
                subtitle={`${fmtDateTime(claim.rejected_at)}${
                  claim.rejection_reason ? ` — ${claim.rejection_reason}` : ""
                }`}
              />
            ) : (
              <TimelineEntry
                color="border-green-500"
                title="Approved"
                subtitle={claim.approved_at ? fmtDateTime(claim.approved_at) : "Not yet approved"}
                muted={!claim.approved_at}
              />
            )}
            <TimelineEntry
              color="border-purple-500"
              title="Settled"
              subtitle={claim.settled_at ? fmtDateTime(claim.settled_at) : "Not yet settled"}
              muted={!claim.settled_at}
            />
          </div>

          <div className="text-right mt-6">
            <button onClick={() => setShowTimeline(false)} className={btnPrimary}>
              Close
            </button>
          </div>
        </Modal>
      )}

      {/* ══════════ SUBMIT / APPROVE / SETTLE CONFIRM ══════════ */}
      {confirmAction && (
        <Modal
          onClose={() => setConfirmAction(null)}
          title={
            confirmAction === "submit"
              ? "Submit Claim?"
              : confirmAction === "approve"
              ? "Approve Claim?"
              : "Settle Claim?"
          }
          icon={
            confirmAction === "submit" ? (
              <Send size={15} />
            ) : confirmAction === "approve" ? (
              <CheckCircle2 size={15} />
            ) : (
              <Wallet size={15} />
            )
          }
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Claim No</span>
              <span className="font-medium text-gray-900">{claim.claim_no}</span>
            </div>
            <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
              <span className="text-gray-500">Amount</span>
              <span className="font-semibold text-indigo-600">₹{fmtINR(claim.claim_value)}</span>
            </div>
            {confirmAction === "settle" && (
              <p className="text-xs text-gray-400 pt-1">
                Settling this claim will generate a credit note automatically.
              </p>
            )}
          </div>

          <div className="flex gap-2.5 mt-6">
            <button onClick={() => setConfirmAction(null)} className={`${btnSecondary} flex-1 justify-center`}>
              Cancel
            </button>
            <button
              onClick={() => runAction(confirmAction)}
              disabled={actionLoading === confirmAction}
              className={`${btnPrimary} flex-1 justify-center`}
            >
              {actionLoading === confirmAction ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Check size={15} />
              )}
              {confirmAction === "submit" ? "Submit" : confirmAction === "approve" ? "Approve" : "Settle"}
            </button>
          </div>
        </Modal>
      )}

      {/* ══════════ REJECT MODAL ══════════ */}
      {showRejectModal && (
        <Modal
          onClose={() => {
            setShowRejectModal(false)
            setRejectReason("")
            setRejectError(null)
          }}
          title="Reject Claim?"
          icon={<XCircle size={15} />}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Claim No</span>
              <span className="font-medium text-gray-900">{claim.claim_no}</span>
            </div>

            <div>
              <label className={label}>Reason *</label>
              <textarea
                autoFocus
                className={`${rejectError ? "border-red-300" : inputOk} min-h-[80px] resize-y`}
                placeholder="Explain why this claim is being rejected…"
                value={rejectReason}
                onChange={(e) => {
                  setRejectReason(e.target.value)
                  if (rejectError) setRejectError(null)
                }}
              />
              {rejectError && <div className={errText}>{rejectError}</div>}
            </div>
          </div>

          <div className="flex gap-2.5 mt-6">
            <button
              onClick={() => {
                setShowRejectModal(false)
                setRejectReason("")
                setRejectError(null)
              }}
              className={`${btnSecondary} flex-1 justify-center`}
            >
              Cancel
            </button>
            <button
              onClick={handleReject}
              disabled={actionLoading === "reject"}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {actionLoading === "reject" ? <Loader2 size={15} className="animate-spin" /> : <XCircle size={15} />}
              Reject
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}

/* ───────────────────────────────────────────── */
/* Small subcomponents                            */
/* ───────────────────────────────────────────── */

function DetailRow({ label: rowLabel, value }: { label: string; value?: string | number | null }) {
  return (
    <div className="flex justify-between border-b border-gray-50 pb-2.5">
      <span className="text-gray-500 text-sm">{rowLabel}</span>
      <span className="font-medium text-gray-900 text-sm">{value ?? "—"}</span>
    </div>
  )
}

function Step({ label: stepLabel, state }: { label: string; state: "done" | "current" | "pending" | "rejected" }) {
  return (
    <div className="flex-1 text-center">
      <div
        className={`mx-auto w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
          state === "done"
            ? "bg-indigo-600 text-white"
            : state === "current"
            ? "bg-indigo-600 text-white ring-4 ring-indigo-100"
            : state === "rejected"
            ? "bg-red-500 text-white"
            : "bg-gray-200 text-gray-500"
        }`}
      >
        {state === "done" ? <Check size={15} /> : state === "rejected" ? <X size={15} /> : null}
      </div>
      <p className={`text-xs mt-2 ${state === "pending" ? "text-gray-400" : "text-gray-700 font-medium"}`}>
        {stepLabel}
      </p>
    </div>
  )
}

function StepConnector({ state }: { state: "done" | "pending" | "rejected" }) {
  return (
    <div className="flex-1 flex items-center -mx-1 mt-4">
      <div
        className={`h-0.5 w-full ${
          state === "done" ? "bg-indigo-600" : state === "rejected" ? "bg-red-400" : "bg-gray-200"
        }`}
      />
    </div>
  )
}

function TimelineEntry({
  color,
  title,
  subtitle,
  muted = false,
}: {
  color: string
  title: string
  subtitle: string
  muted?: boolean
}) {
  return (
    <div className={`border-l-4 pl-4 ${color} ${muted ? "opacity-40" : ""}`}>
      <p className="font-semibold text-sm text-gray-900">{title}</p>
      <p className="text-gray-500 text-sm">{subtitle}</p>
    </div>
  )
}

function Modal({
  title,
  icon,
  onClose,
  children,
}: {
  title: string
  icon: React.ReactNode
  onClose: () => void
  children: React.ReactNode
}) {
  return (
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-gray-900/40 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-white rounded-xl border border-gray-100 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900">
            {icon}
            {title}
          </span>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors"
            aria-label="Close"
          >
            <X size={15} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}