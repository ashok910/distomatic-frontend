// // v1

// "use client"

// import { useState, useEffect } from "react"
// import { api } from "../../lib/api"

// export default function AddProductForm({ onClose, onCreated }: any) {
//   // const [vendors, setVendors] = useState<any[]>([])
//   const [uoms, setUoms] = useState<any[]>([])

//   const [form, setForm] = useState({
//     // ✅ VENDOR
//     // vendor_id: "",

//     // BASIC INFORMATION
//     product_name: "",
//     brand: "",
//     category_name: "",
//     category_type: "",
//     sub_item_name: "",
//     product_code: "",

//     // WEIGHT & UOM
//     net_weight: "",
//     gross_weight: "",
//     hsn_code: "",
//     base_uom_id: "",
//     sales_uom_id: "",
//     purchase_uom_id: "",
//     pcs_per_box: "1",
//     box_per_crate: "1",

//     // SHELF LIFE
//     shelf_life: "",
//     shelf_life_deduction_days: "",

//     // PRICING
//     purchase_price: "",
//     selling_price: "",
//     mrp: "",
//     gst: "18",

//     // FLAGS
//     return_allow: false,
//     purchase_order_enable: true,
//     status: true,
//   })

//   /* ---------------- FETCH VENDORS + UOMS ---------------- */

//   useEffect(() => {
//     const fetchData = async () => {
//       // const vendorRes = await api.get("/vendors/")
//       // setVendors(vendorRes.data)

//       const uomRes = await api.get("/uom/")
//       setUoms(uomRes.data)
//     }

//     fetchData()
//   }, [])

//   /* ---------------- HANDLERS ---------------- */

//   const handleChange = (e: any) => {
//     const { name, value, type, checked } = e.target
//     setForm({
//       ...form,
//       [name]: type === "checkbox" ? checked : value,
//     })
//   }

//   const handleSubmit = async (e: any) => {
//     e.preventDefault()

//     await api.post("/products/", {
//       // vendor_id: Number(form.vendor_id),

//       product: form.product_name,
//       brand: form.brand,
//       category_name: form.category_name,
//       category_type: form.category_type,
//       sub_item_name: form.sub_item_name,
//       code: form.product_code,

//       net_weight: form.net_weight ? Number(form.net_weight) : null,
//       gross_weight: form.gross_weight ? Number(form.gross_weight) : null,
//       hsn: form.hsn_code,
//       base_uom_id: Number(form.base_uom_id),
//       sales_uom_id: Number(form.sales_uom_id),
//       purchase_uom_id: Number(form.purchase_uom_id),
//       pcs_per_box: Number(form.pcs_per_box),
//       box_per_crate: Number(form.box_per_crate),

//       shelf_life: form.shelf_life ? Number(form.shelf_life) : null,
//       shelf_life_deduction_days: form.shelf_life_deduction_days ? Number(form.shelf_life_deduction_days) : null,

//       purchase_price: Number(form.purchase_price),
//       selling_price: Number(form.selling_price),
//       mrp: Number(form.mrp),
//       gst: Number(form.gst),

//       return_allow: form.return_allow,
//       purchase_order_enable: form.purchase_order_enable,
//       status: form.status ? "ACTIVE" : "INACTIVE",
//     })

//     onCreated()
//     onClose()
//   }

//   /* ---------------- UI ---------------- */

//   return (
//     <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded w-[520px] max-h-[90vh] overflow-y-auto space-y-5"
//       >
//         <h2 className="text-xl font-bold">Add Product</h2>

//         {/* VENDOR */}
//         {/* <Section title="Vendor">
//           <div className="space-y-1">
//             <label className="text-sm font-medium text-gray-700">Vendor</label>
//             <select
//               name="vendor_id"
//               value={form.vendor_id}
//               onChange={handleChange}
//               required
//               className="border p-2 w-full rounded focus:ring-2 focus:ring-indigo-500"
//             >
//               <option value="">Select Vendor</option>
//               {vendors.map((v) => (
//                 <option key={v.id} value={v.id}>
//                   {v.name}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </Section> */}

//         {/* BASIC INFO */}
//         <Section title="Basic Information">
//           <Field label="Product Name" name="product_name" value={form.product_name} onChange={handleChange} />
//           <Field label="Brand" name="brand" value={form.brand} onChange={handleChange} />
//           <Field label="Category Name" name="category_name" value={form.category_name} onChange={handleChange} />
//           <Field label="Category Type" name="category_type" value={form.category_type} onChange={handleChange} />
//           <Field label="Sub Item Name" name="sub_item_name" value={form.sub_item_name} onChange={handleChange} />
//           <Field label="Product Code" name="product_code" value={form.product_code} onChange={handleChange} />
//         </Section>

//         {/* WEIGHT & UOM */}
//         <Section title="Weight & UOM">
//           <Field type="number" label="Net Weight" name="net_weight" value={form.net_weight} onChange={handleChange} />
//           <Field type="number" label="Gross Weight" name="gross_weight" value={form.gross_weight} onChange={handleChange} />
//           <Field label="HSN Code" name="hsn_code" value={form.hsn_code} onChange={handleChange} />

//           <div className="space-y-1">
//             <label className="text-sm font-medium text-gray-700">Base UOM</label>
//             <select
//               name="base_uom_id"
//               value={form.base_uom_id}
//               onChange={handleChange}
//               className="border p-2 w-full rounded focus:ring-2 focus:ring-indigo-500"
//             >
//               <option value="">Select Base UOM</option>
//               {uoms.map((u) => (
//                 <option key={u.id} value={u.id}>
//                   {u.uom_name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="space-y-1">
//             <label className="text-sm font-medium text-gray-700">Sales UOM</label>
//             <select
//               name="sales_uom_id"
//               value={form.sales_uom_id}
//               onChange={handleChange}
//               className="border p-2 w-full rounded focus:ring-2 focus:ring-indigo-500"
//             >
//               <option value="">Select Sales UOM</option>
//               {uoms.map((u) => (
//                 <option key={u.id} value={u.id}>
//                   {u.uom_name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="space-y-1">
//             <label className="text-sm font-medium text-gray-700">Purchase UOM</label>
//             <select
//               name="purchase_uom_id"
//               value={form.purchase_uom_id}
//               onChange={handleChange}
//               className="border p-2 w-full rounded focus:ring-2 focus:ring-indigo-500"
//             >
//               <option value="">Select Purchase UOM</option>
//               {uoms.map((u) => (
//                 <option key={u.id} value={u.id}>
//                   {u.uom_name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <Field type="number" label="PCS Per Box" name="pcs_per_box" value={form.pcs_per_box} onChange={handleChange} />
//           <Field type="number" label="Box Per Crate" name="box_per_crate" value={form.box_per_crate} onChange={handleChange} />
//         </Section>

//         {/* SHELF LIFE */}
//         <Section title="Shelf Life">
//           <Field type="number" label="Shelf Life (Days)" name="shelf_life" value={form.shelf_life} onChange={handleChange} />
//           <Field
//             type="number"
//             label="Shelf Life Deduction Days"
//             name="shelf_life_deduction_days"
//             value={form.shelf_life_deduction_days}
//             onChange={handleChange}
//           />
//         </Section>

//         {/* PRICING */}
//         <Section title="Pricing">
//           <Field type="number" label="Purchase Price" name="purchase_price" value={form.purchase_price} onChange={handleChange} />
//           <Field type="number" label="Selling Price" name="selling_price" value={form.selling_price} onChange={handleChange} />
//           <Field type="number" label="MRP" name="mrp" value={form.mrp} onChange={handleChange} />
//           <Field type="number" label="GST (%)" name="gst" value={form.gst} onChange={handleChange} />
//         </Section>

//         {/* FLAGS */}
//         <Section title="Flags">
//           <Checkbox label="Return Allowed" name="return_allow" checked={form.return_allow} onChange={handleChange} />
//           <Checkbox
//             label="Purchase Order Enabled"
//             name="purchase_order_enable"
//             checked={form.purchase_order_enable}
//             onChange={handleChange}
//           />
//           <Checkbox label="Active Status" name="status" checked={form.status} onChange={handleChange} />
//         </Section>

//         {/* ACTIONS */}
//         <div className="flex justify-end gap-3 pt-4 border-t">
//           <button type="button" onClick={onClose} className="px-4 py-2">
//             Cancel
//           </button>
//           <button className="bg-indigo-600 text-white px-4 py-2 rounded">
//             Save Product
//           </button>
//         </div>
//       </form>
//     </div>
//   )
// }

// /* ---------------- REUSABLE UI ---------------- */

// function Field({ label, type = "text", ...props }: any) {
//   return ( 
//     <div className="space-y-1">
//       <label className="text-sm font-medium text-gray-700">{label}</label>
//       <input
//         type={type}
//         {...props}
//         className="border p-2 w-full rounded focus:ring-2 focus:ring-indigo-500"
//       />
//     </div>
//   )
// }

// function Checkbox({ label, name, checked, onChange }: any) {
//   return (
//     <label className="flex items-center gap-2 text-sm">
//       <input type="checkbox" name={name} checked={checked} onChange={onChange} />
//       {label}
//     </label>
//   )
// }

// function Section({ title, children }: any) {
//   return (
//     <div className="space-y-3">
//       <h3 className="font-semibold text-gray-800 border-b pb-1">{title}</h3>
//       {children}
//     </div>
//   )
// }







// v2


"use client"

import { useEffect, useRef, useState } from "react"
import { api } from "../../lib/api"

// =========================================================
// FIELD METADATA — powers the (i) tooltips + validation
// =========================================================

type FieldMeta = {
  label: string
  hint: string
  example?: string
  required?: boolean
  validate?: (value: any, form: Record<string, any>) => string
}

const FIELD_META: Record<string, FieldMeta> = {
  product_name: {
    label: "Product Name",
    hint: "The full name of the product as it should appear on invoices and labels.",
    example: "Amul Toned Milk 500ml",
    required: true,
    validate: (v) => (!v || !String(v).trim() ? "Product name is required" : ""),
  },
  brand: {
    label: "Brand",
    hint: "The brand or manufacturer name printed on the packaging.",
    example: "Amul",
  },
  category_name: {
    label: "Category Name",
    hint: "The broad product category this item belongs to.",
    example: "Dairy",
  },
  category_type: {
    label: "Category Type",
    hint: "A more specific sub-grouping within the category.",
    example: "Milk & Milk Products",
  },
  sub_item_name: {
    label: "Sub Item Name",
    hint: "Variant or pack-level identifier, if this product has multiple variants.",
    example: "500ml Pouch",
  },
  product_code: {
    label: "Product Code",
    hint: "Your internal SKU / item code for this product.",
    example: "SKU-00123",
  },
  net_weight: {
    label: "Net Weight",
    hint: "Weight of the product itself, excluding packaging. In kilograms.",
    example: "0.5",
    validate: (v) =>
      v !== "" && v !== null && v !== undefined && (isNaN(Number(v)) || Number(v) <= 0)
        ? "Enter a weight greater than 0"
        : "",
  },
  gross_weight: {
    label: "Gross Weight",
    hint: "Total weight including packaging. In kilograms. Should be equal to or more than net weight.",
    example: "0.55",
    validate: (v, form) => {
      if (v === "" || v === null || v === undefined) return ""
      if (isNaN(Number(v)) || Number(v) <= 0) return "Enter a weight greater than 0"
      if (form.net_weight && Number(v) < Number(form.net_weight))
        return "Gross weight can't be less than net weight"
      return ""
    },
  },
  hsn_code: {
    label: "HSN Code",
    hint: "4, 6, or 8-digit HSN/SAC code used for GST classification.",
    example: "04012000",
    validate: (v) =>
      v && !/^\d{4}(\d{2}){0,2}$/.test(String(v).trim())
        ? "Enter a valid 4, 6, or 8-digit HSN code"
        : "",
  },
  base_uom_id: {
    label: "Base UOM",
    hint: "The fundamental unit this product is stocked and tracked in.",
    required: true,
    validate: (v) => (!v ? "Select a base unit of measure" : ""),
  },
  sales_uom_id: {
    label: "Sales UOM",
    hint: "The unit customers buy this product in. Can be the same as the base UOM.",
    required: true,
    validate: (v) => (!v ? "Select a sales unit of measure" : ""),
  },
  purchase_uom_id: {
    label: "Purchase UOM",
    hint: "The unit you purchase this product from vendors in.",
    required: true,
    validate: (v) => (!v ? "Select a purchase unit of measure" : ""),
  },
  pcs_per_box: {
    label: "PCS Per Box",
    hint: "How many individual pieces make up one box. Whole number, at least 1.",
    example: "24",
    validate: (v) =>
      v !== "" && v !== null && v !== undefined && (!Number.isInteger(Number(v)) || Number(v) < 1)
        ? "Enter a whole number of 1 or more"
        : "",
  },
  box_per_crate: {
    label: "Box Per Crate",
    hint: "How many boxes make up one crate. Whole number, at least 1.",
    example: "12",
    validate: (v) =>
      v !== "" && v !== null && v !== undefined && (!Number.isInteger(Number(v)) || Number(v) < 1)
        ? "Enter a whole number of 1 or more"
        : "",
  },
  shelf_life: {
    label: "Shelf Life (Days)",
    hint: "Total number of days the product stays sellable from the date of manufacture.",
    example: "180",
    validate: (v) =>
      v !== "" && v !== null && v !== undefined && (isNaN(Number(v)) || Number(v) < 0)
        ? "Enter a whole number of days, 0 or more"
        : "",
  },
  shelf_life_deduction_days: {
    label: "Shelf Life Deduction Days",
    hint: "Buffer days subtracted from shelf life for internal handling. Must not exceed shelf life.",
    example: "7",
    validate: (v, form) => {
      if (v === "" || v === null || v === undefined) return ""
      if (isNaN(Number(v)) || Number(v) < 0) return "Enter a whole number of days, 0 or more"
      if (form.shelf_life && Number(v) > Number(form.shelf_life))
        return "Can't be more than the shelf life"
      return ""
    },
  },
  purchase_price: {
    label: "Purchase Price",
    hint: "The price you pay to the vendor per purchase unit, excluding GST.",
    example: "180.00",
    required: true,
    validate: (v) =>
      v === "" || v === null || v === undefined || isNaN(Number(v)) || Number(v) <= 0
        ? "Enter a purchase price greater than 0"
        : "",
  },
  selling_price: {
    label: "Selling Price",
    hint: "The price this product is sold at, excluding GST. Should not exceed the MRP.",
    example: "220.00",
    required: true,
    validate: (v, form) => {
      if (v === "" || v === null || v === undefined || isNaN(Number(v)) || Number(v) <= 0)
        return "Enter a selling price greater than 0"
      if (form.mrp && Number(v) > Number(form.mrp)) return "Selling price can't be more than MRP"
      return ""
    },
  },
  mrp: {
    label: "MRP",
    hint: "Maximum Retail Price printed on the package, inclusive of all taxes.",
    example: "250.00",
    required: true,
    validate: (v) =>
      v === "" || v === null || v === undefined || isNaN(Number(v)) || Number(v) <= 0
        ? "Enter an MRP greater than 0"
        : "",
  },
  gst: {
    label: "GST (%)",
    hint: "Applicable GST slab for this product.",
    example: "18",
    validate: (v) =>
      v !== "" && v !== null && v !== undefined && (isNaN(Number(v)) || Number(v) < 0 || Number(v) > 28)
        ? "Enter a valid GST rate between 0 and 28"
        : "",
  },
  return_allow: {
    label: "Return Allowed",
    hint: "Check this if customers are allowed to return this product.",
  },
  purchase_order_enable: {
    label: "Purchase Order Enabled",
    hint: "Check this if this product can be added to purchase orders.",
  },
  status: {
    label: "Active Status",
    hint: "Uncheck to hide this product from new transactions without deleting it.",
  },
}

// =========================================================
// SMALL UI HELPERS — info icon tooltip + inline error text
// =========================================================

function InfoTooltip({ text, example }: { text: string; example?: string }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return
    const onClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", onClickOutside)
    return () => document.removeEventListener("mousedown", onClickOutside)
  }, [open])

  return (
    <span className="relative inline-block" ref={wrapRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Field format help"
        className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full
                   bg-indigo-100 text-indigo-600 text-[10px] font-bold leading-none
                   hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-400
                   align-middle"
      >
        i
      </button>

      {open && (
        <div
          className="absolute z-20 top-6 left-0 w-60 bg-gray-900 text-white text-xs
                     rounded-lg shadow-lg p-3 leading-relaxed"
        >
          <p>{text}</p>
          {example && (
            <p className="mt-1.5 text-gray-300">
              Example: <span className="text-white font-mono">{example}</span>
            </p>
          )}
          <div className="absolute -top-1 left-2 w-2 h-2 bg-gray-900 rotate-45" />
        </div>
      )}
    </span>
  )
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
      <span aria-hidden>⚠</span> {message}
    </p>
  )
}

// =========================================================
// ERROR SUMMARY POPUP — replaces silent/idle failure
// =========================================================

function ErrorSummaryModal({
  errors,
  onClose,
}: {
  errors: Record<string, string>
  onClose: () => void
}) {
  const entries = Object.entries(errors).filter(([, v]) => v)
  if (entries.length === 0) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-lg font-bold shrink-0">
            !
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Please fix the following before saving
            </h3>
            <p className="text-sm text-gray-500 mt-0.5">
              {entries.length} field{entries.length > 1 ? "s need" : " needs"} your attention.
            </p>
          </div>
        </div>

        <ul className="mt-4 space-y-2 max-h-64 overflow-y-auto pr-1">
          {entries.map(([field, message]) => (
            <li
              key={field}
              className="text-sm bg-red-50 border border-red-100 rounded-xl px-3 py-2"
            >
              <span className="font-medium text-gray-800">
                {FIELD_META[field]?.label || field}:
              </span>{" "}
              <span className="text-red-700">{message}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl"
          >
            Okay, let me fix it
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AddProductForm({ onClose, onCreated }: any) {
  const [uoms, setUoms] = useState<any[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showErrorModal, setShowErrorModal] = useState(false)
  const [saveFailed, setSaveFailed] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const [form, setForm] = useState({
    // BASIC INFORMATION
    product_name: "",
    brand: "",
    category_name: "",
    category_type: "",
    sub_item_name: "",
    product_code: "",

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

  /* ---------------- VALIDATION ---------------- */

  const validateField = (name: string, value: any, nextForm: Record<string, any> = form) => {
    const meta = FIELD_META[name]
    if (!meta?.validate) return ""
    return meta.validate(value, nextForm)
  }

  const validateAll = (targetForm: Record<string, any> = form) => {
    const nextErrors: Record<string, string> = {}
    Object.keys(FIELD_META).forEach((name) => {
      const msg = validateField(name, (targetForm as any)[name], targetForm)
      if (msg) nextErrors[name] = msg
    })
    return nextErrors
  }

  /* ---------------- HANDLERS ---------------- */

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target
    const nextValue = type === "checkbox" ? checked : value
    const nextForm = { ...form, [name]: nextValue }
    setForm(nextForm)

    // live validation, so problems surface immediately instead of only on submit
    const msg = validateField(name, nextValue, nextForm)
    setErrors((prev) => {
      const next = { ...prev, [name]: msg }
      if (!msg) delete next[name]
      return next
    })

    // re-check dependent fields when a field they depend on changes
    const dependents: Record<string, string[]> = {
      net_weight: ["gross_weight"],
      shelf_life: ["shelf_life_deduction_days"],
      mrp: ["selling_price"],
    }
    if (dependents[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        dependents[name].forEach((dep) => {
          const depMsg = validateField(dep, (nextForm as any)[dep], nextForm)
          if (depMsg) next[dep] = depMsg
          else delete next[dep]
        })
        return next
      })
    }
  }

  const handleBlur = (e: any) => {
    const { name, value } = e.target
    const msg = validateField(name, value, form)
    setErrors((prev) => {
      const next = { ...prev, [name]: msg }
      if (!msg) delete next[name]
      return next
    })
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setSaveFailed(null)

    const allErrors = validateAll(form)
    setErrors(allErrors)

    if (Object.keys(allErrors).length > 0) {
      setShowErrorModal(true)
      return
    }

    setSaving(true)
    try {
      await api.post("/products/", {
        product: form.product_name,
        brand: form.brand,
        category_name: form.category_name,
        category_type: form.category_type,
        sub_item_name: form.sub_item_name,
        code: form.product_code,

        net_weight: form.net_weight ? Number(form.net_weight) : null,
        gross_weight: form.gross_weight ? Number(form.gross_weight) : null,
        hsn: form.hsn_code,
        base_uom_id: Number(form.base_uom_id),
        sales_uom_id: Number(form.sales_uom_id),
        purchase_uom_id: Number(form.purchase_uom_id),
        pcs_per_box: Number(form.pcs_per_box),
        box_per_crate: Number(form.box_per_crate),

        shelf_life: form.shelf_life ? Number(form.shelf_life) : null,
        shelf_life_deduction_days: form.shelf_life_deduction_days
          ? Number(form.shelf_life_deduction_days)
          : null,

        purchase_price: Number(form.purchase_price),
        selling_price: Number(form.selling_price),
        mrp: Number(form.mrp),
        gst: Number(form.gst),

        return_allow: form.return_allow,
        purchase_order_enable: form.purchase_order_enable,
        status: form.status ? "ACTIVE" : "INACTIVE",
      })

      onCreated()
      onClose()
    } catch (error) {
      console.error(error)
      setSaveFailed("Something went wrong while saving this product. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      {showErrorModal && (
        <ErrorSummaryModal errors={errors} onClose={() => setShowErrorModal(false)} />
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded w-[520px] max-h-[90vh] overflow-y-auto space-y-5"
      >
        <h2 className="text-xl font-bold">Add Product</h2>

        {saveFailed && (
          <div className="text-sm bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-2">
            {saveFailed}
          </div>
        )}

        {/* BASIC INFO */}
        <Section title="Basic Information">
          <Field
            name="product_name"
            value={form.product_name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.product_name}
          />
          <Field name="brand" value={form.brand} onChange={handleChange} />
          <Field name="category_name" value={form.category_name} onChange={handleChange} />
          <Field name="category_type" value={form.category_type} onChange={handleChange} />
          <Field name="sub_item_name" value={form.sub_item_name} onChange={handleChange} />
          <Field name="product_code" value={form.product_code} onChange={handleChange} />
        </Section>

        {/* WEIGHT & UOM */}
        <Section title="Weight & UOM">
          <Field
            type="number"
            name="net_weight"
            value={form.net_weight}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.net_weight}
          />
          <Field
            type="number"
            name="gross_weight"
            value={form.gross_weight}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.gross_weight}
          />
          <Field
            name="hsn_code"
            value={form.hsn_code}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.hsn_code}
          />

          <SelectField
            name="base_uom_id"
            value={form.base_uom_id}
            onChange={handleChange}
            error={errors.base_uom_id}
            placeholder="Select Base UOM"
            options={uoms}
          />

          <SelectField
            name="sales_uom_id"
            value={form.sales_uom_id}
            onChange={handleChange}
            error={errors.sales_uom_id}
            placeholder="Select Sales UOM"
            options={uoms}
          />

          <SelectField
            name="purchase_uom_id"
            value={form.purchase_uom_id}
            onChange={handleChange}
            error={errors.purchase_uom_id}
            placeholder="Select Purchase UOM"
            options={uoms}
          />

          <Field
            type="number"
            name="pcs_per_box"
            value={form.pcs_per_box}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.pcs_per_box}
          />
          <Field
            type="number"
            name="box_per_crate"
            value={form.box_per_crate}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.box_per_crate}
          />
        </Section>

        {/* SHELF LIFE */}
        <Section title="Shelf Life">
          <Field
            type="number"
            name="shelf_life"
            value={form.shelf_life}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.shelf_life}
          />
          <Field
            type="number"
            name="shelf_life_deduction_days"
            value={form.shelf_life_deduction_days}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.shelf_life_deduction_days}
          />
        </Section>

        {/* PRICING */}
        <Section title="Pricing">
          <Field
            type="number"
            name="purchase_price"
            value={form.purchase_price}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.purchase_price}
          />
          <Field
            type="number"
            name="selling_price"
            value={form.selling_price}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.selling_price}
          />
          <Field
            type="number"
            name="mrp"
            value={form.mrp}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.mrp}
          />
          <Field
            type="number"
            name="gst"
            value={form.gst}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.gst}
          />
        </Section>

        {/* FLAGS */}
        <Section title="Flags">
          <Checkbox name="return_allow" checked={form.return_allow} onChange={handleChange} />
          <Checkbox
            name="purchase_order_enable"
            checked={form.purchase_order_enable}
            onChange={handleChange}
          />
          <Checkbox name="status" checked={form.status} onChange={handleChange} />
        </Section>

        {/* ACTIONS */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <button type="button" onClick={onClose} className="px-4 py-2">
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="bg-indigo-600 text-white px-4 py-2 rounded disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Product"}
          </button>
        </div>
      </form>
    </div>
  )
}

/* ---------------- REUSABLE UI ---------------- */

function Field({ name, type = "text", error, ...props }: any) {
  const meta = FIELD_META[name]
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-700">
        {meta?.label || name}
        {meta?.required && <span className="text-red-500"> *</span>}
        {meta && <InfoTooltip text={meta.hint} example={meta.example} />}
      </label>
      <input
        type={type}
        name={name}
        {...props}
        className={
          error
            ? "border border-red-400 bg-red-50 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-red-300"
            : "border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
        }
      />
      <FieldError message={error} />
    </div>
  )
}

function SelectField({ name, value, onChange, error, placeholder, options }: any) {
  const meta = FIELD_META[name]
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-700">
        {meta?.label || name}
        {meta?.required && <span className="text-red-500"> *</span>}
        {meta && <InfoTooltip text={meta.hint} example={meta.example} />}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={
          error
            ? "border border-red-400 bg-red-50 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-red-300"
            : "border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
        }
      >
        <option value="">{placeholder}</option>
        {options.map((u: any) => (
          <option key={u.id} value={u.id}>
            {u.uom_name}
          </option>
        ))}
      </select>
      <FieldError message={error} />
    </div>
  )
}

function Checkbox({ name, checked, onChange }: any) {
  const meta = FIELD_META[name]
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" name={name} checked={checked} onChange={onChange} />
      {meta?.label || name}
      {meta && <InfoTooltip text={meta.hint} />}
    </label>
  )
}

function Section({ title, children }: any) {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-800 border-b pb-1">{title}</h3>
      {children}
    </div>
  )
}