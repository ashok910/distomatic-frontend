"use client"

import { useEffect, useState } from "react"
import { api } from "../lib/api"
import { useNavigate } from "react-router-dom"

/* ================= TYPES ================= */
interface VendorPayment {
  id: number
  purchase_invoice_id: number
  vendor_id: number
  vendor_name?: string
  invoice_no?: string
  amount: number
  payment_method: string
  reference_no?: string
  remarks?: string
  payment_date: string
  created_at: string
}

/* ================= FORMATTER ================= */
const formatMoney = (value: number) =>
  `₹${Number(value || 0).toFixed(2)}`

/* ================= PAGE ================= */
export default function VendorPaymentListPage() {
  const navigate = useNavigate()

  const [payments, setPayments] = useState<VendorPayment[]>([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    loadPayments()
  }, [])

  const loadPayments = async () => {
    try {
      const res = await api.get("/vendor-payments/")
      setPayments(res.data?.data || res.data || [])
    } catch (err) {
      alert("Failed to load vendor payments")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-6">Loading...</div>
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* ── HEADER ── */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-indigo-700">
          Vendor Payment History
        </h1>
        <button
          onClick={() => navigate("/purchase-invoices")}
          className="px-4 py-2 bg-gray-300 rounded"
        >
          Back
        </button>
      </div>

      {/* ── TABLE ── */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">

          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-4 text-left">Payment ID</th>
              <th className="p-4 text-left">Invoice No</th>
              <th className="p-4 text-left">Vendor</th>
              <th className="p-4 text-right">Amount</th>
              <th className="p-4 text-left">Method</th>
              <th className="p-4 text-left">Reference</th>
              <th className="p-4 text-left">Date</th>
            </tr>
          </thead>

          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center p-6 text-gray-400">
                  No vendor payments found
                </td>
              </tr>
            ) : (
              payments.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50">

                  <td className="p-4">{p.id}</td>

                  <td className="p-4">
                    {p.invoice_no || `PI-${p.purchase_invoice_id}`}
                  </td>

                  <td className="p-4">
                    {p.vendor_name || `Vendor ${p.vendor_id}`}
                  </td>

                  <td className="p-4 text-right font-semibold">
                    {formatMoney(p.amount)}
                  </td>

                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      p.payment_method === "CASH"
                        ? "bg-green-100 text-green-700"
                        : p.payment_method === "BANK"
                        ? "bg-blue-100 text-blue-700"
                        : p.payment_method === "UPI"
                        ? "bg-purple-100 text-purple-700"
                        : p.payment_method === "CHEQUE"
                        ? "bg-yellow-100 text-yellow-700"
                        : p.payment_method === "NEFT"
                        ? "bg-cyan-100 text-cyan-700"
                        : "bg-gray-100 text-gray-700"
                    }`}>
                      {p.payment_method}
                    </span>
                  </td>

                  <td className="p-4">{p.reference_no || "-"}</td>

                  <td className="p-4">
                    {new Date(p.payment_date || p.created_at).toLocaleDateString("en-IN")}
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>

    </div>
  )
}