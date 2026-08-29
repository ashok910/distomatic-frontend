"use client"

import { useEffect, useState } from "react"
import { api } from "../../lib/api"
import {
  User,
  Calendar,
  AlertCircle,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Building2,
  FileText,
  Clock,
} from "lucide-react"

/* =====================================================
   HELPERS
===================================================== */
const fmt = (n: any) => {
  const num = Number(n || 0)
  return "₹" + num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const fmtInt = (n: any) => {
  const num = Number(n || 0)
  return "₹" + num.toLocaleString("en-IN", { maximumFractionDigits: 0 })
}

/* =====================================================
   PAGE
===================================================== */
export default function AccountSummaryReport() {
  const [customerId, setCustomerId] = useState<string>("")
  const [customers, setCustomers] = useState<any[]>([])
  
  const [fromDate, setFromDate] = useState<string>("")
  const [toDate, setToDate] = useState<string>("")

  const [tableData, setTableData] = useState<any[]>([])
  const [summary, setSummary] = useState<any>(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = async () => {
    try {
      const res = await api.get("/customers")
      setCustomers(res.data.data || res.data || [])
    } catch (err) {
      console.error("Failed to load customers list", err)
    }
  }

  const fetchReport = async () => {
    if (!customerId) {
      setError("Please select a customer")
      return
    }
    if (!fromDate || !toDate) {
      setError("Please select both From and To dates")
      return
    }

    setError(null)
    setLoading(true)

    try {
      const res = await api.get("/reports/account-summary", {
        params: {
          customer_id: customerId,
          from_date: fromDate,
          to_date: toDate,
        },
      })
      setSummary(res.data.summary)
      setTableData(res.data.data || [])
    } catch (err) {
      console.error(err)
      setError("Failed to load account summary report")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen bg-gray-50 p-6 space-y-5"
      style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
    >
      {/* ── HEADER ── */}
      <div>
        <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
          Account Summary Report
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">Outlet-level sales and outstanding ledger matrix</p>
      </div>

      {/* ── ERROR MESSAGE BANNER ── */}
      {error && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3 text-red-600 text-sm animate-fade-in">
          <AlertCircle size={16} className="shrink-0" />
          <p className="font-medium">{error}</p>
        </div>
      )}

      {/* ── FILTERS ── */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-wrap gap-4 items-end shadow-sm">
        <div className="flex-1 min-w-[240px] space-y-1.5">
          <label className="text-[11px] text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1">
            <User size={12} /> Customer
          </label>
          <div className="relative">
            <select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="w-full pl-3 pr-8 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition appearance-none"
            >
              <option value="">Select Customer</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-400 w-0 h-0" />
          </div>
        </div>

        <div className="w-full sm:w-auto min-w-[160px] space-y-1.5">
          <label className="text-[11px] text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1">
            <Calendar size={12} /> From Date
          </label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="w-full py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <div className="w-full sm:w-auto min-w-[160px] space-y-1.5">
          <label className="text-[11px] text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1">
            <Calendar size={12} /> To Date
          </label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="w-full py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <button
          onClick={fetchReport}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors disabled:opacity-50 h-[40px] flex items-center justify-center gap-2"
        >
          {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
          Generate
        </button>
      </div>

      {/* ── REPORT DASHBOARD DATA ── */}
      {summary && (
        <>
          {/* ── KPI CARDS ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                label: "Invoice Amount",
                value: fmtInt(summary.invoice_amount),
                sub: "gross dispatch value",
                icon: TrendingUp,
                color: "bg-indigo-50 text-indigo-600",
              },
              {
                label: "Collection Amount",
                value: fmtInt(summary.collection_amount),
                sub: "realized ledger income",
                icon: CheckCircle2,
                color: "bg-emerald-50 text-emerald-600",
              },
              {
                label: "Outstanding",
                value: fmtInt(summary.total_current_outstanding),
                sub: "net current deficit",
                icon: AlertTriangle,
                color: "bg-amber-50 text-amber-600",
              },
            ].map((s) => {
              const Icon = s.icon
              return (
                <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-5 py-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-gray-400 font-bold mb-1.5">{s.label}</p>
                      <p className="text-2xl font-bold text-gray-900 font-mono tracking-tight">{s.value}</p>
                      <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
                    </div>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
                      <Icon size={18} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* ── DATA TABLE ── */}
          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
            <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-800">Account Summary Breakdown</h3>
              <span className="text-xs bg-indigo-50 text-indigo-600 font-medium px-2.5 py-1 rounded-full">
                {tableData.length} Outlets
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-indigo-600 text-white">
                    {[
                      { label: "S.No", align: "left" },
                      { label: "Beat Name", align: "left" },
                      { label: "Outlet Name", align: "left" },
                      { label: "Outlet Code", align: "left" },
                      { label: "Invoice Amount", align: "right" },
                      { label: "Collection Amount", align: "right" },
                      { label: "Cheque In Progress", align: "right" },
                      { label: "Cheque Bounced", align: "right" },
                      { label: "Balance Outstanding", align: "right" },
                      { label: "Total Outstanding", align: "right" },
                    ].map((col) => (
                      <th
                        key={col.label}
                        className={`px-4 py-3.5 text-[12px] font-bold tracking-wide text-${col.align} whitespace-nowrap`}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {tableData.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="text-center py-16 text-gray-400 text-sm">
                        No summary parameters found for selected range.
                      </td>
                    </tr>
                  ) : (
                    tableData.map((row, idx) => (
                      <tr
                        key={row.s_no || idx}
                        className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
                          idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                        }`}
                      >
                        <td className="px-4 py-3 font-mono text-xs text-gray-400">{row.s_no ?? idx + 1}</td>
                        <td className="px-4 py-3 font-medium text-indigo-600 whitespace-nowrap">{row.beat_name || "-"}</td>
                        <td className="px-4 py-3 font-medium text-gray-800 min-w-[200px]">{row.outlet_name || "-"}</td>
                        <td className="px-4 py-3 text-gray-500 font-mono text-xs whitespace-nowrap">
                          <span className="bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200">
                            {row.outlet_code || "-"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-gray-700">{fmt(row.invoice_amount)}</td>
                        <td className="px-4 py-3 text-right font-mono text-emerald-600">{fmt(row.collection_amount)}</td>
                        <td className="px-4 py-3 text-right font-mono text-amber-600 whitespace-nowrap">
                          {Number(row.cheque_in_progress_amount) > 0 ? (
                            <span className="inline-flex items-center gap-1">
                              <Clock size={11} className="text-amber-500" />
                              {fmt(row.cheque_in_progress_amount)}
                            </span>
                          ) : (
                            fmt(row.cheque_in_progress_amount)
                          )}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-rose-600">{fmt(row.cheque_bounced_amount)}</td>
                        <td className="px-4 py-3 text-right font-mono text-gray-900">{fmt(row.balance_outstanding_amount)}</td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-slate-900 bg-indigo-50/20 whitespace-nowrap">
                          {fmt(row.total_current_outstanding)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}