"use client"

import { useEffect, useState } from "react"
import { api } from "../lib/api"
import { useNavigate } from "react-router-dom"

interface Payment {
  id: number
  order_id: number
  amount: number
  payment_method: string
  reference?: string
  notes?: string
  created_at: string
}

const formatMoney = (value: number) =>
  `₹${Number(value || 0).toFixed(2)}`

export default function SalesPaymentsListPage() {
  const navigate = useNavigate()

  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPayments()
  }, [])

  const loadPayments = async () => {
    try {
      const res = await api.get("/orders/payments/list")
      setPayments(res.data)
    } catch (err) {
      alert("Failed to load payments")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-6">Loading...</div>
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      <div className="flex justify-between items-center mb-6">
        {/* <h1 className="text-2xl font-bold">
          Sales Payments 
        </h1>  */}
        <h1 className="text-3xl font-bold text-indigo-700">Sales Payment History</h1>

        <button
          onClick={() => navigate("/orders")}
          className="px-4 py-2 bg-gray-300 rounded"
        >
          Back
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          {/* <thead className="bg-gray-100"> */}
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-4 text-left">Payment ID</th>
              <th className="p-4 text-left">Order ID</th>
              <th className="p-4 text-right">Amount</th>
              <th className="p-4 text-left">Method</th>
              <th className="p-4 text-left">Reference</th>
              <th className="p-4 text-left">Date</th>
            </tr>
          </thead>

          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center p-6">
                  No payments found
                </td>
              </tr>
            ) : (
              payments.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{p.id}</td>
                  <td className="p-4">{p.order_id}</td>
                  <td className="p-4 text-right font-semibold">
                    {formatMoney(p.amount)}
                  </td>
                  {/* <td className="p-4">{p.payment_method}</td> */}
                  <td className="p-4"><span className={`px-3 py-1 rounded-full text-xs font-bold ${p.payment_method === 'CASH'   ? 'bg-green-100 text-green-700'  : p.payment_method === 'BANK' ? 'bg-blue-100 text-blue-700'   : 'bg-gray-100 text-gray-700'}`}>
                    {p.payment_method}</span>   </td>



                  <td className="p-4">{p.reference || "-"}</td>
                  <td className="p-4">
                    {new Date(p.created_at).toLocaleDateString("en-IN")}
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
