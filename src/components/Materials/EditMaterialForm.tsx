"use client"

import { useState, useEffect } from "react"
import { api } from "../../lib/api"

interface Props {
  material: any
  onClose: () => void
  onUpdated: () => void
}

export default function EditMaterialForm({
  material,
  onClose,
  onUpdated,
}: Props) {
  const [form, setForm] = useState({
    material: material.material || "",
    brand: material.brand || "",
    category_name: material.category_name || "",
    category_type: material.category_type || "",
    sub_item_name: material.sub_item_name || "",
    code: material.code || "",

    base_uom_id: material.base_uom_id || "",
    purchase_uom_id: material.purchase_uom_id || "",

    purchase_price: material.purchase_price || "",
    gst: material.gst || 18,

    status: material.status ?? true,
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [uoms, setUoms] = useState<any[]>([])

  useEffect(() => {
    const fetchUoms = async () => {
      const res = await api.get("/uom/")
      setUoms(res.data)
    }

    fetchUoms()
  }, [])

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    })
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()

    setLoading(true)
    setError("")

    try {
      await api.put(`/materials/${material.id}`, {
        ...form,

        purchase_price: Number(form.purchase_price),
        gst: Number(form.gst),

        base_uom_id: form.base_uom_id
          ? Number(form.base_uom_id)
          : null,

        purchase_uom_id: form.purchase_uom_id
          ? Number(form.purchase_uom_id)
          : null,
      })

      onUpdated()
      onClose()
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Update failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-[800px] max-h-[90vh] overflow-y-auto rounded-xl p-6"
      >
        <h2 className="text-2xl font-bold text-indigo-700 mb-4">
          Edit Material
        </h2>

        {error && (
          <p className="text-red-600 mb-4">
            {error}
          </p>
        )}

        {/* BASIC INFO */}
        <h3 className="font-semibold text-gray-700 mb-2">
          Basic Information
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <Field
            label="Material Name"
            name="material"
            value={form.material}
            onChange={handleChange}
          />

          <Field
            label="Brand"
            name="brand"
            value={form.brand}
            onChange={handleChange}
          />

          <Field
            label="Category Name"
            name="category_name"
            value={form.category_name}
            onChange={handleChange}
          />

          <Field
            label="Category Type"
            name="category_type"
            value={form.category_type}
            onChange={handleChange}
          />

          <Field
            label="Sub Item Name"
            name="sub_item_name"
            value={form.sub_item_name}
            onChange={handleChange}
          />

          <Field
            label="Material Code"
            name="code"
            value={form.code}
            onChange={handleChange}
          />
        </div>

        {/* UOM */}
        <h3 className="font-semibold text-gray-700 mt-6 mb-2">
          UOM
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-600">
              Base UOM
            </label>

            <select
              name="base_uom_id"
              value={form.base_uom_id}
              onChange={handleChange}
              className="border p-2 rounded w-full mt-1"
            >
              <option value="">Select Base UOM</option>

              {uoms.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.uom_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Purchase UOM
            </label>

            <select
              name="purchase_uom_id"
              value={form.purchase_uom_id}
              onChange={handleChange}
              className="border p-2 rounded w-full mt-1"
            >
              <option value="">Select Purchase UOM</option>

              {uoms.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.uom_name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* PRICING */}
        <h3 className="font-semibold text-gray-700 mt-6 mb-2">
          Pricing
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <Field
            label="Purchase Price"
            name="purchase_price"
            type="number"
            value={form.purchase_price}
            onChange={handleChange}
          />

          <Field
            label="GST (%)"
            name="gst"
            type="number"
            value={form.gst}
            onChange={handleChange}
          />
        </div>

        {/* STATUS */}
        <h3 className="font-semibold text-gray-700 mt-6 mb-2">
          Status
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <Checkbox
            label="Active Status"
            name="status"
            checked={form.status}
            onChange={handleChange}
          />
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-4 mt-8">
          <button
            type="button"
            onClick={onClose}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white px-6 py-2 rounded"
          >
            {loading ? "Saving..." : "Update Material"}
          </button>
        </div>
      </form>
    </div>
  )
}

/* ---------- REUSABLE COMPONENTS ---------- */

function Field({ label, type = "text", ...props }: any) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-600">
        {label}
      </label>

      <input
        type={type}
        {...props}
        className="border p-2 rounded w-full mt-1"
      />
    </div>
  )
}

function Checkbox({ label, ...props }: any) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-700">
      <input type="checkbox" {...props} />
      {label}
    </label>
  )
}