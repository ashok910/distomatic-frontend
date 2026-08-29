"use client"

import { useEffect, useState } from "react"
import { api } from "../lib/api"
import toast from "react-hot-toast"

interface PaymentTerm {
  id: number
  term_name: string
  term_type: string
  days?: number
  is_active: boolean
}

export default function PaymentTermMasterPage() {
  const [terms, setTerms] = useState<PaymentTerm[]>([])
  const [editingId, setEditingId] = useState<number | null>(null)

  const [form, setForm] = useState({
    term_name: "",
    term_type: "NET",
    days: 0,
  })

  /* ================= LOAD ================= */

  const loadTerms = async () => {
    const res = await api.get("/payment-terms/")
    setTerms(res.data || [])
  }

  useEffect(() => {
    loadTerms()
  }, [])

  /* ================= SAVE ================= */

  const handleSubmit = async () => {
    if (!form.term_name) {
      alert("Enter term name")
      return
    }

    if (editingId) {
      await api.put(`/payment-terms/${editingId}`, form)
      toast.success("Payment term updated")
    } else {
      await api.post("/payment-terms/", form)
      toast.success("Payment term added")
    }

    setForm({ term_name: "", term_type: "NET", days: 0 })
    setEditingId(null)
    loadTerms()
  }

  /* ================= EDIT ================= */

  const handleEdit = (t: PaymentTerm) => {
    setEditingId(t.id)
    setForm({
      term_name: t.term_name,
      term_type: t.term_type,
      days: t.days || 0,
    })
  }

  /* ================= DELETE ================= */

  const handleDelete = async (id: number) => {
    if (!confirm("Disable this payment term?")) return
    await api.delete(`/payment-terms/${id}`)
    toast.success("Payment term disabled")
    loadTerms()
  }

  /* ================= UI ================= */

  return (
    <div className="p-6 space-y-6">

      <h1 className="text-2xl font-bold">Payment Term Master</h1>

      {/* FORM */}
      <div className="bg-white p-4 rounded shadow max-w-xl">
        <h2 className="font-semibold mb-3">
          {editingId ? "Edit Payment Term" : "Add Payment Term"}
        </h2>

        <input
          className="border p-2 w-full mb-3"
          placeholder="Term Name (NET 30)"
          value={form.term_name}
          onChange={e => setForm({ ...form, term_name: e.target.value })}
        />

        <select
          className="border p-2 w-full mb-3"
          value={form.term_type}
          onChange={e => setForm({ ...form, term_type: e.target.value })}
        >
          <option value="NET">NET</option>
          <option value="ON_RECEIPT">On Receipt</option>
          <option value="MANUAL">Manual</option>
        </select>

        {form.term_type === "NET" && (
          <input
            type="number"
            className="border p-2 w-full mb-3"
            placeholder="Days"
            value={form.days}
            onChange={e =>
              setForm({ ...form, days: Number(e.target.value) })
            }
          />
        )}

        <button
          onClick={handleSubmit}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          {editingId ? "Update" : "Save"}
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3">Term</th>
              <th className="p-3">Type</th>
              <th className="p-3">Days</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {terms.map(t => (
              <tr key={t.id} className="border-b">
                <td className="p-3">{t.term_name}</td>
                <td className="p-3">{t.term_type}</td>
                <td className="p-3">{t.days ?? "-"}</td>
                <td className="p-3 space-x-3">
                  <button
                    onClick={() => handleEdit(t)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(t.id)}
                    className="text-red-600"
                  >
                    Disable
                  </button>
                </td>
              </tr>
            ))}

            {terms.length === 0 && (
              <tr>
                <td colSpan={4} className="p-6 text-center text-gray-500">
                  No payment terms
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  )
}
