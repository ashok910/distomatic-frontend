// // before uom

// "use client"

// import { useState } from "react"
// import { api } from "../../lib/api"

// interface Props {
//   product: any
//   onClose: () => void
//   onUpdated: () => void
// }

// export default function EditProductForm({
//   product,
//   onClose,
//   onUpdated,
// }: Props) {
//   const [form, setForm] = useState({
//     brand: product.brand || "",
//     category_name: product.category_name || "",
//     category_type: product.category_type || "",
//     sub_item_name: product.sub_item_name || "",
//     code: product.code || "",
//     product: product.product || "",

//     net_weight: product.net_weight || "",
//     gross_weight: product.gross_weight || "",

//     hsn: product.hsn || "",
//     purchase_uom: product.purchase_uom || "",

//     shelf_life: product.shelf_life || "",
//     shelf_life_deduction_days: product.shelf_life_deduction_days || "",

//     purchase_price: product.purchase_price || "",
//     selling_price: product.selling_price || "",
//     mrp: product.mrp || "",
//     gst: product.gst || 18,

//     return_allow: product.return_allow ?? false,
//     purchase_order_enable: product.purchase_order_enable ?? true,
//     status: product.status ?? true,
//   })

//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState("")

//   const handleChange = (e: any) => {
//     const { name, value, type, checked } = e.target
//     setForm({
//       ...form,
//       [name]: type === "checkbox" ? checked : value,
//     })
//   }

//   const handleSubmit = async (e: any) => {
//     e.preventDefault()
//     setLoading(true)
//     setError("")

//     try {
//       await api.put(`/products/${product.id}`, {
//         ...form,
//         net_weight: Number(form.net_weight),
//         gross_weight: Number(form.gross_weight),
//         shelf_life: Number(form.shelf_life),
//         shelf_life_deduction_days: Number(form.shelf_life_deduction_days),
//         purchase_price: Number(form.purchase_price),
//         selling_price: Number(form.selling_price),
//         mrp: Number(form.mrp),
//         gst: Number(form.gst),
//       })

//       onUpdated()
//       onClose()
//     } catch (err: any) {
//       setError(err?.response?.data?.detail || "Update failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white w-[900px] max-h-[90vh] overflow-y-auto rounded-xl p-6"
//       >
//         <h2 className="text-2xl font-bold text-indigo-700 mb-4">
//           Edit Product
//         </h2>

//         {error && <p className="text-red-600 mb-4">{error}</p>}

//         {/* BASIC INFO */}
//         <h3 className="font-semibold text-gray-700 mb-2">Basic Information</h3>
//         <div className="grid grid-cols-2 gap-4">
//           <Field label="Product Name" name="product" value={form.product} onChange={handleChange} />
//           <Field label="Brand" name="brand" value={form.brand} onChange={handleChange} />
//           <Field label="Category Name" name="category_name" value={form.category_name} onChange={handleChange} />
//           <Field label="Category Type" name="category_type" value={form.category_type} onChange={handleChange} />
//           <Field label="Sub Item Name" name="sub_item_name" value={form.sub_item_name} onChange={handleChange} />
//           <Field label="Product Code" name="code" value={form.code} onChange={handleChange} />
//         </div>

//         {/* WEIGHT & UOM */}
//         <h3 className="font-semibold text-gray-700 mt-6 mb-2">Weight & UOM</h3>
//         <div className="grid grid-cols-2 gap-4">
//           <Field label="Net Weight" name="net_weight" type="number" value={form.net_weight} onChange={handleChange} />
//           <Field label="Gross Weight" name="gross_weight" type="number" value={form.gross_weight} onChange={handleChange} />
//           <Field label="HSN Code" name="hsn" value={form.hsn} onChange={handleChange} />
//           <Field label="Purchase UOM" name="purchase_uom" value={form.purchase_uom} onChange={handleChange} />
//         </div>

//         {/* SHELF LIFE */}
//         <h3 className="font-semibold text-gray-700 mt-6 mb-2">Shelf Life</h3>
//         <div className="grid grid-cols-2 gap-4">
//           <Field label="Shelf Life (Days)" name="shelf_life" type="number" value={form.shelf_life} onChange={handleChange} />
//           <Field
//             label="Shelf Life Deduction Days"
//             name="shelf_life_deduction_days"
//             type="number"
//             value={form.shelf_life_deduction_days}
//             onChange={handleChange}
//           />
//         </div>

//         {/* PRICING */}
//         <h3 className="font-semibold text-gray-700 mt-6 mb-2">Pricing</h3>
//         <div className="grid grid-cols-2 gap-4">
//           <Field label="Purchase Price" name="purchase_price" type="number" value={form.purchase_price} onChange={handleChange} />
//           <Field label="Selling Price" name="selling_price" type="number" value={form.selling_price} onChange={handleChange} />
//           <Field label="MRP" name="mrp" type="number" value={form.mrp} onChange={handleChange} />
//           <Field label="GST (%)" name="gst" type="number" value={form.gst} onChange={handleChange} />
//         </div>

//         {/* FLAGS */}
//         <h3 className="font-semibold text-gray-700 mt-6 mb-2">Flags</h3>
//         <div className="grid grid-cols-3 gap-4">
//           <Checkbox label="Return Allowed" name="return_allow" checked={form.return_allow} onChange={handleChange} />
//           <Checkbox label="Purchase Order Enabled" name="purchase_order_enable" checked={form.purchase_order_enable} onChange={handleChange} />
//           <Checkbox label="Active Status" name="status" checked={form.status} onChange={handleChange} />
//         </div>

//         {/* ACTIONS */}
//         <div className="flex justify-end gap-4 mt-8">
//           <button type="button" onClick={onClose} className="border px-4 py-2 rounded">
//             Cancel
//           </button>
//           <button type="submit" disabled={loading} className="bg-indigo-600 text-white px-6 py-2 rounded">
//             {loading ? "Saving..." : "Update Product"}
//           </button>
//         </div>
//       </form>
//     </div>
//   )
// }

// /* ---------- SMALL REUSABLE COMPONENTS ---------- */

// function Field({ label, ...props }: any) {
//   return (
//     <div>
//       <label className="text-sm font-medium text-gray-600">{label}</label>
//       <input {...props} className="border p-2 rounded w-full mt-1" />
//     </div>
//   )
// }

// function Checkbox({ label, ...props }: any) {
//   return (
//     <label className="flex items-center gap-2 text-sm text-gray-700">
//       <input type="checkbox" {...props} />
//       {label}
//     </label>
//   )
// }











//after uom

"use client"

import { useState, useEffect } from "react"
import { api } from "../../lib/api"

interface Props {
  product: any
  onClose: () => void
  onUpdated: () => void
}

export default function EditProductForm({
  product,
  onClose,
  onUpdated,
}: Props) {

  console.log("PRODUCT DATA:", product);

  const [form, setForm] = useState({
    brand: product.brand || "",
    category_name: product.category_name || "",
    category_type: product.category_type || "",
    sub_item_name: product.sub_item_name || "",
    code: product.code || "",
    product: product.product || "",

    net_weight: product.net_weight || "",
    gross_weight: product.gross_weight || "",

    hsn: product.hsn || "",
    base_uom_id: product.base_uom_id || "",
    sales_uom_id: product.sales_uom_id || "",
    purchase_uom_id: product.purchase_uom_id || "",

    pcs_per_box: product.pcs_per_box || 1,
    box_per_crate: product.box_per_crate || 1,

    shelf_life: product.shelf_life || "",
    shelf_life_deduction_days: product.shelf_life_deduction_days || "",

    purchase_price: product.purchase_price || "",
    selling_price: product.selling_price || "",
    mrp: product.mrp || "",
    gst: product.gst || 18,

    return_allow: product.return_allow ?? false,
    purchase_order_enable: product.purchase_order_enable ?? true,
    status: product.status ?? true,
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [uoms, setUoms] = useState<any[]>([])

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
      await api.put(`/products/${product.id}`, {
        ...form,
        net_weight: Number(form.net_weight),
        gross_weight: Number(form.gross_weight),
        shelf_life: Number(form.shelf_life),
        shelf_life_deduction_days: Number(form.shelf_life_deduction_days),
        purchase_price: Number(form.purchase_price),
        selling_price: Number(form.selling_price),
        mrp: Number(form.mrp),
        gst: Number(form.gst),

        base_uom_id: Number(form.base_uom_id),
      sales_uom_id: Number(form.sales_uom_id),
      purchase_uom_id: Number(form.purchase_uom_id),

      pcs_per_box: Number(form.pcs_per_box),
      box_per_crate: Number(form.box_per_crate),
      })

      onUpdated()
      onClose()
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Update failed")
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {

    const fetchUoms = async () => {
  
      const res = await api.get("/uom/")
  
      setUoms(res.data)
    }
  
    fetchUoms()
  
  }, [])

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-[900px] max-h-[90vh] overflow-y-auto rounded-xl p-6"
      >
        <h2 className="text-2xl font-bold text-indigo-700 mb-4">
          Edit Product
        </h2>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        {/* BASIC INFO */}
        <h3 className="font-semibold text-gray-700 mb-2">Basic Information</h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Product Name" name="product" value={form.product} onChange={handleChange} />
          <Field label="Brand" name="brand" value={form.brand} onChange={handleChange} />
          <Field label="Category Name" name="category_name" value={form.category_name} onChange={handleChange} />
          <Field label="Category Type" name="category_type" value={form.category_type} onChange={handleChange} />
          <Field label="Sub Item Name" name="sub_item_name" value={form.sub_item_name} onChange={handleChange} />
          <Field label="Product Code" name="code" value={form.code} onChange={handleChange} />
        </div>

        {/* WEIGHT & UOM */}
        <h3 className="font-semibold text-gray-700 mt-6 mb-2">Weight & UOM</h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Net Weight" name="net_weight" type="number" value={form.net_weight} onChange={handleChange} />
          <Field label="Gross Weight" name="gross_weight" type="number" value={form.gross_weight} onChange={handleChange} />
          <Field label="HSN Code" name="hsn" value={form.hsn} onChange={handleChange} />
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
    Sales UOM
  </label>

  <select
    name="sales_uom_id"
    value={form.sales_uom_id}
    onChange={handleChange}
    className="border p-2 rounded w-full mt-1"
  >
    <option value="">Select Sales UOM</option>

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


<Field
  label="PCS Per Box"
  name="pcs_per_box"
  type="number"
  value={form.pcs_per_box}
  onChange={handleChange}
/>


<Field
  label="Box Per Crate"
  name="box_per_crate"
  type="number"
  value={form.box_per_crate}
  onChange={handleChange}
/>
        </div>

        {/* SHELF LIFE */}
        <h3 className="font-semibold text-gray-700 mt-6 mb-2">Shelf Life</h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Shelf Life (Days)" name="shelf_life" type="number" value={form.shelf_life} onChange={handleChange} />
          <Field
            label="Shelf Life Deduction Days"
            name="shelf_life_deduction_days"
            type="number"
            value={form.shelf_life_deduction_days}
            onChange={handleChange}
          />
        </div>

        {/* PRICING */}
        <h3 className="font-semibold text-gray-700 mt-6 mb-2">Pricing</h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Purchase Price" name="purchase_price" type="number" value={form.purchase_price} onChange={handleChange} />
          <Field label="Selling Price" name="selling_price" type="number" value={form.selling_price} onChange={handleChange} />
          <Field label="MRP" name="mrp" type="number" value={form.mrp} onChange={handleChange} />
          <Field label="GST (%)" name="gst" type="number" value={form.gst} onChange={handleChange} />
        </div>

        {/* FLAGS */}
        <h3 className="font-semibold text-gray-700 mt-6 mb-2">Flags</h3>
        <div className="grid grid-cols-3 gap-4">
          <Checkbox label="Return Allowed" name="return_allow" checked={form.return_allow} onChange={handleChange} />
          <Checkbox label="Purchase Order Enabled" name="purchase_order_enable" checked={form.purchase_order_enable} onChange={handleChange} />
          <Checkbox label="Active Status" name="status" checked={form.status} onChange={handleChange} />
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-4 mt-8">
          <button type="button" onClick={onClose} className="border px-4 py-2 rounded">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="bg-indigo-600 text-white px-6 py-2 rounded">
            {loading ? "Saving..." : "Update Product"}
          </button>
        </div>
      </form>
    </div>
  )
}

/* ---------- SMALL REUSABLE COMPONENTS ---------- */


function Field({ label, type = "text", ...props }: any) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-600">{label}</label>
      <input type={type} {...props} className="border p-2 rounded w-full mt-1" />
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

