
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
} from "lucide-react"

/* ───────────────────────────────────────────── */
/* Types                                          */
/* ───────────────────────────────────────────── */

type BenefitType = "BUY_GET" | "FLAT" | "DISCOUNT" | "CASHBACK" | "GIFT"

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

/* ───────────────────────────────────────────── */
/* Constants                                      */
/* ───────────────────────────────────────────── */

const BENEFIT_TYPE_LABELS: Record<BenefitType, string> = {
  BUY_GET: "Buy & Get",
  FLAT: "Flat",
  DISCOUNT: "Discount",
  CASHBACK: "Cashback",
  GIFT: "Gift",
}

// Same visual language as STATUS_BADGE in ClaimMasterPage.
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

function formatINR(value: number) {
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

const STATUS_BADGE: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-500 border border-gray-200",
}

const BENEFIT_FILTER_OPTIONS = ["all", "BUY_GET", "FLAT", "DISCOUNT", "CASHBACK", "GIFT"] as const
const STATUS_FILTER_OPTIONS = ["all", "DRAFT"] as const

const PAGE_SIZE = 10

/* ───────────────────────────────────────────── */
/* Shared style tokens — copied verbatim from     */
/* ClaimMasterPage.tsx so both pages stay in sync */
/* ───────────────────────────────────────────── */

const card = "bg-white border border-gray-100 rounded-xl overflow-hidden"
const cardHeader = "flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-100"
const cardIconBox = "w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0"
const cardTitle = "text-sm font-semibold text-gray-900"
const btnPrimary =
  "inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
const btnSecondary =
  "inline-flex items-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"

/* ───────────────────────────────────────────── */
/* Component                                      */
/* ───────────────────────────────────────────── */

const PendingSchemeClaimsPage: React.FC = () => {
  const navigate = useNavigate()

  const [rows, setRows] = useState<PendingSchemeTransaction[]>([])
  const [listLoading, setListLoading] = useState(false)
  const [listError, setListError] = useState<string | null>(null)

  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<(typeof STATUS_FILTER_OPTIONS)[number]>("all")
  const [benefitFilter, setBenefitFilter] = useState<(typeof BENEFIT_FILTER_OPTIONS)[number]>("all")
  const [page, setPage] = useState(1)

  // Only the row whose "Create Claim" button was clicked shows a
  // spinner / gets disabled — the rest of the table stays usable.
  const [creatingId, setCreatingId] = useState<number | null>(null)

  // The row pending confirmation in the "Create Claim?" dialog.
  // null = dialog closed.
  const [confirmRow, setConfirmRow] = useState<PendingSchemeTransaction | null>(null)

  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null)

  const showToast = (msg: string, type: "success" | "error" | "info" = "success") => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  /* ───────────────────────────────────────────── */
  /* API calls                                      */
  /* ───────────────────────────────────────────── */

  const fetchPending = async () => {
    setListLoading(true)
    setListError(null)
    try {
      const res = await api.get("/claims/pending-scheme-transactions")
      setRows(Array.isArray(res.data) ? res.data : [])
    } catch (err) {
      console.error("fetchPending failed", err)
      setListError("Could not load pending scheme transactions.")
    } finally {
      setListLoading(false)
    }
  }

  useEffect(() => {
    fetchPending()
  }, [])

  /* ───────────────────────────────────────────── */
  /* Derived                                        */
  /* ───────────────────────────────────────────── */

  const totalPending = rows.length
  const totalBenefitValue = useMemo(
    () => rows.reduce((sum, r) => sum + Number(r.benefit_value || 0), 0),
    [rows]
  )
  const buyGetCount = rows.filter((r) => r.benefit_type === "BUY_GET").length
  const otherCount = totalPending - buyGetCount

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return rows.filter((r) => {
      const matchSearch =
        !q ||
        r.invoice_no.toLowerCase().includes(q) ||
        r.customer_name.toLowerCase().includes(q) ||
        r.scheme_name.toLowerCase().includes(q)
      const matchStatus = statusFilter === "all" || r.status === statusFilter
      const matchBenefit = benefitFilter === "all" || r.benefit_type === benefitFilter
      return matchSearch && matchStatus && matchBenefit
    })
  }, [rows, search, statusFilter, benefitFilter])

  useEffect(() => {
    setPage(1)
  }, [search, statusFilter, benefitFilter])

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE))
  const paginatedRows = useMemo(
    () => filteredRows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredRows, page]
  )

  /* ───────────────────────────────────────────── */
  /* Create claim  (POST /claims/from-scheme/{id})  */
  /* ───────────────────────────────────────────── */

  const handleCreateClaim = async (schemeTransactionId: number) => {
    setConfirmRow(null)
    setCreatingId(schemeTransactionId)
    try {
      const res = await api.post<CreateClaimFromSchemeResponse>(
        `/claims/from-scheme/${schemeTransactionId}`
      )
      showToast("Claim Created Successfully")

      // Drop the row locally first so the UI feels instant, then
      // resync with the server. Other users may have claimed other
      // rows, or new transactions may have become eligible, since we
      // last loaded — a local filter alone can't know about that.
      setRows((prev) => prev.filter((r) => r.scheme_transaction_id !== schemeTransactionId))
      void fetchPending()

      const claimId = res.data?.claim_id ?? res.data?.id
      if (claimId != null) {
        navigate(`/claims/${claimId}`)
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

  /* ───────────────────────────────────────────── */
  /* Render                                         */
  /* ───────────────────────────────────────────── */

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
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">Pending Scheme Claims</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Create distributor claims from eligible scheme transactions.
          </p>
        </div>
        <button onClick={fetchPending} disabled={listLoading} className={btnSecondary}>
          {listLoading ? <Loader2 size={15} className="animate-spin" /> : <RefreshCw size={15} />}
          Refresh
        </button>
      </div>

      {/* ── STAT CARDS ── */}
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

      {/* ══════════ TOOLBAR ══════════ */}
      <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoice, customer, or scheme…"
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 flex-wrap">
          {STATUS_FILTER_OPTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
                statusFilter === s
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

        {(search || statusFilter !== "all" || benefitFilter !== "all") && (
          <button
            onClick={() => {
              setSearch("")
              setStatusFilter("all")
              setBenefitFilter("all")
            }}
            className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors px-2 py-1"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* ══════════ TABLE ══════════ */}
      <div className={card}>
        <div className={cardHeader}>
          <div className={cardIconBox}>
            <ClipboardList size={15} />
          </div>
          <span className={cardTitle}>Pending Scheme Transactions</span>
          <span className="ml-auto text-xs text-indigo-500 font-medium">
            {listLoading ? "Loading…" : `${filteredRows.length} record${filteredRows.length !== 1 ? "s" : ""}`}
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
              {listLoading ? (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-gray-400 text-sm">
                    <span className="inline-flex items-center gap-2">
                      <Loader2 size={15} className="animate-spin" />
                      Loading pending scheme transactions…
                    </span>
                  </td>
                </tr>
              ) : listError ? (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-sm">
                    <div className="inline-flex flex-col items-center gap-2">
                      <span className="inline-flex items-center gap-2 text-red-500 font-medium">
                        <AlertCircle size={15} />
                        {listError}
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
                    <td className="px-4 py-3 text-gray-700">
                      ₹{formatINR(Number(r.benefit_value))}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          STATUS_BADGE[r.status] ?? STATUS_BADGE.DRAFT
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

        {/* ── FOOTER / PAGINATION ── */}
        {!listLoading && !listError && filteredRows.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
            <p className="text-xs text-gray-400">
              Showing{" "}
              <span className="font-medium text-gray-600">
                {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredRows.length)}
              </span>{" "}
              of <span className="font-medium text-gray-600">{filteredRows.length}</span> transaction
              {filteredRows.length !== 1 ? "s" : ""}
              {filteredRows.length !== rows.length && (
                <span className="text-gray-400"> (filtered from {rows.length})</span>
              )}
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
        )}
      </div>

      {/* ══════════ CONFIRM DIALOG ══════════ */}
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

export default PendingSchemeClaimsPage