"use client"

import { useState, useEffect } from "react"
import { api } from "../../lib/api"

export default function AddMaterialForm({ onClose, onCreated }: any) {
  const [uoms, setUoms] = useState<any[]>([])

  const [form, setForm] = useState({
    // BASIC INFORMATION
    material_name: "",
    brand: "",
    category_name: "",
    category_type: "",
    sub_item_name: "",
    material_code: "",

    // WEIGHT & UOM
    net_weight: "",
    gross_weight: "",
    hsn_code: "",
    base_uom_id: "",
    sales_uom_id: "",
    purchase_uom_id: "",
    pcs_per_box: "1",
    box_per_crate: "1",

    // SHELF LIFE
    shelf_life: "",
    shelf_life_deduction_days: "",

    // PRICING
    purchase_price: "",
    selling_price: "",
    mrp: "",
    gst: "18",

    // FLAGS
    return_allow: false,
    purchase_order_enable: true,
    status: true,
  })

  /* ---------------- FETCH UOMS ---------------- */

  useEffect(() => {
    const fetchData = async () => {
      const uomRes = await api.get("/uom/")
      setUoms(uomRes.data)
    }

    fetchData()
  }, [])

  /* ---------------- HANDLERS ---------------- */

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    })
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()

    await api.post("/materials/", {
      product: form.material_name,

      brand: form.brand,
      category_name: form.category_name,
      category_type: form.category_type,
      sub_item_name: form.sub_item_name,
      code: form.material_code,

      net_weight: form.net_weight
        ? Number(form.net_weight)
        : null,

      gross_weight: form.gross_weight
        ? Number(form.gross_weight)
        : null,

      hsn: form.hsn_code,

      base_uom_id: form.base_uom_id
        ? Number(form.base_uom_id)
        : null,

      sales_uom_id: form.sales_uom_id
        ? Number(form.sales_uom_id)
        : null,

      purchase_uom_id: form.purchase_uom_id
        ? Number(form.purchase_uom_id)
        : null,

      pcs_per_box: Number(form.pcs_per_box),

      box_per_crate: Number(form.box_per_crate),

      shelf_life: form.shelf_life
        ? Number(form.shelf_life)
        : null,

      shelf_life_deduction_days:
        form.shelf_life_deduction_days
          ? Number(form.shelf_life_deduction_days)
          : null,

      purchase_price: Number(form.purchase_price),

      selling_price: Number(form.selling_price),

      mrp: Number(form.mrp),

      gst: Number(form.gst),

      return_allow: form.return_allow,

      purchase_order_enable:
        form.purchase_order_enable,

      status: form.status,
    })

    onCreated()
    onClose()
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded w-[520px] max-h-[90vh] overflow-y-auto space-y-5"
      >
        <h2 className="text-xl font-bold">
          Add Material
        </h2>

        {/* BASIC INFO */}
        <Section title="Basic Information">
          <Field
            label="Material Name"
            name="material_name"
            value={form.material_name}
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
            name="material_code"
            value={form.material_code}
            onChange={handleChange}
          />
        </Section>

        {/* WEIGHT & UOM */}
        <Section title="Weight & UOM">
          <Field
            type="number"
            label="Net Weight"
            name="net_weight"
            value={form.net_weight}
            onChange={handleChange}
          />

          <Field
            type="number"
            label="Gross Weight"
            name="gross_weight"
            value={form.gross_weight}
            onChange={handleChange}
          />

          <Field
            label="HSN Code"
            name="hsn_code"
            value={form.hsn_code}
            onChange={handleChange}
          />

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Base UOM
            </label>

            <select
              name="base_uom_id"
              value={form.base_uom_id}
              onChange={handleChange}
              className="border p-2 w-full rounded focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">
                Select Base UOM
              </option>

              {uoms.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.uom_name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Sales UOM
            </label>

            <select
              name="sales_uom_id"
              value={form.sales_uom_id}
              onChange={handleChange}
              className="border p-2 w-full rounded focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">
                Select Sales UOM
              </option>

              {uoms.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.uom_name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Purchase UOM
            </label>

            <select
              name="purchase_uom_id"
              value={form.purchase_uom_id}
              onChange={handleChange}
              className="border p-2 w-full rounded focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">
                Select Purchase UOM
              </option>

              {uoms.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.uom_name}
                </option>
              ))}
            </select>
          </div>

          <Field
            type="number"
            label="PCS Per Box"
            name="pcs_per_box"
            value={form.pcs_per_box}
            onChange={handleChange}
          />

          <Field
            type="number"
            label="Box Per Crate"
            name="box_per_crate"
            value={form.box_per_crate}
            onChange={handleChange}
          />
        </Section>

        {/* SHELF LIFE */}
        <Section title="Shelf Life">
          <Field
            type="number"
            label="Shelf Life (Days)"
            name="shelf_life"
            value={form.shelf_life}
            onChange={handleChange}
          />

          <Field
            type="number"
            label="Shelf Life Deduction Days"
            name="shelf_life_deduction_days"
            value={form.shelf_life_deduction_days}
            onChange={handleChange}
          />
        </Section>

        {/* PRICING */}
        <Section title="Pricing">
          <Field
            type="number"
            label="Purchase Price"
            name="purchase_price"
            value={form.purchase_price}
            onChange={handleChange}
          />

          <Field
            type="number"
            label="Selling Price"
            name="selling_price"
            value={form.selling_price}
            onChange={handleChange}
          />

          <Field
            type="number"
            label="MRP"
            name="mrp"
            value={form.mrp}
            onChange={handleChange}
          />

          <Field
            type="number"
            label="GST (%)"
            name="gst"
            value={form.gst}
            onChange={handleChange}
          />
        </Section>

        {/* FLAGS */}
        <Section title="Flags">
          <Checkbox
            label="Return Allowed"
            name="return_allow"
            checked={form.return_allow}
            onChange={handleChange}
          />

          <Checkbox
            label="Purchase Order Enabled"
            name="purchase_order_enable"
            checked={form.purchase_order_enable}
            onChange={handleChange}
          />

          <Checkbox
            label="Active Status"
            name="status"
            checked={form.status}
            onChange={handleChange}
          />
        </Section>

        {/* ACTIONS */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2"
          >
            Cancel
          </button>

          <button className="bg-indigo-600 text-white px-4 py-2 rounded">
            Save Material
          </button>
        </div>
      </form>
    </div>
  )
}

/* ---------------- REUSABLE UI ---------------- */

function Field({
  label,
  type = "text",
  ...props
}: any) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        type={type}
        {...props}
        className="border p-2 w-full rounded focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  )
}

function Checkbox({
  label,
  name,
  checked,
  onChange,
}: any) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
      />

      {label}
    </label>
  )
}

function Section({
  title,
  children,
}: any) {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-800 border-b pb-1">
        {title}
      </h3>

      {children}
    </div>
  )
}