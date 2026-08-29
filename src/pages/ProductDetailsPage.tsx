// "use client"

// import { useEffect, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { api } from "../lib/api"

// interface Product {
//   id: number
//   brand: string
//   category_name: string
//   category_type?: string
//   sub_item_name?: string

//   code: string
//   product: string

//   net_weight?: number
//   gross_weight?: number

//   hsn?: string
//   purchase_uom?: string

//   shelf_life?: number
//   shelf_life_deduction_days?: number

//   pcs_per_box: number
//   box_per_crate: number

//   purchase_price: number
//   selling_price: number
//   mrp: number
//   gst: number

//   return_allow: boolean
//   purchase_order_enable: boolean
//   status: boolean
// }

// export default function ProductDetailsPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [product, setProduct] = useState<Product | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")

//   useEffect(() => {
//     fetchProduct()
//   }, [])

//   const fetchProduct = async () => {
//     try {
//       setLoading(true)
//       const res = await api.get(`/products/${id}`)
//       setProduct(res.data)
//     } catch (err) {
//       console.error(err)
//       setError("Failed to load product details")
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading) {
//     return <div className="p-6 text-lg">Loading product details...</div>
//   }

//   if (error || !product) {
//     return <div className="p-6 text-red-600">{error}</div>
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-3xl font-bold text-indigo-700">
//           {product.product}
//         </h1>
//         <button
//           onClick={() => navigate(-1)}
//           className="border px-4 py-2 rounded"
//         >
//           ← Back
//         </button>
//       </div>

//       {/* DETAILS CARD */}
//       <div className="bg-white rounded-xl shadow p-6 grid grid-cols-2 gap-6">
//         <Detail label="Brand" value={product.brand} />
//         <Detail label="Category" value={product.category_name} />
//         <Detail label="Category Type" value={product.category_type} />
//         <Detail label="Sub Item" value={product.sub_item_name} />

//         <Detail label="Product Code" value={product.code} />
//         <Detail label="HSN" value={product.hsn} />

//         <Detail label="Net Weight" value={product.net_weight} />
//         <Detail label="Gross Weight" value={product.gross_weight} />

//         <Detail label="Purchase UOM" value={product.purchase_uom} />

//         <Detail label="Shelf Life (Days)" value={product.shelf_life} />
//         <Detail
//           label="Shelf Life Deduction"
//           value={product.shelf_life_deduction_days}
//         />

//         <Detail label="Purchase Price" value={`₹${product.purchase_price}`} />
//         <Detail label="Selling Price" value={`₹${product.selling_price}`} />
//         <Detail label="MRP" value={`₹${product.mrp}`} />
//         <Detail label="GST %" value={`${product.gst}%`} />
//         <Detail label="PCS PER BOX" value={`${product.pcs_per_box}`} />
//         <Detail label="BOX PER CRATE" value={`${product.box_per_crate}`} />

//         <Detail
//           label="Return Allowed"
//           value={product.return_allow ? "Yes" : "No"}
//         />
//         <Detail
//           label="Purchase Order Enabled"
//           value={product.purchase_order_enable ? "Yes" : "No"}
//         />
//         <Detail
//           label="Status"
//           value={product.status ? "Active" : "Inactive"}
//         />
//       </div>
//     </div>
//   )
// }

// /* SMALL REUSABLE COMPONENT */
// function Detail({ label, value }: { label: string; value: any }) {
//   return (
//     <div>
//       <p className="text-sm text-gray-500">{label}</p>
//       <p className="font-medium text-gray-800">
//         {value ?? "-"}
//       </p>
//     </div>
//   )
// }






// WITH UOM 
// "use client"

// import { useEffect, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { api } from "../lib/api"


// interface UOM {
//   id: number
//   uom_name: string
//   uom_code: string
// }


// interface Product {

//   id: number

//   brand: string

//   category_name: string

//   category_type?: string

//   sub_item_name?: string

//   code: string

//   product: string

//   net_weight?: number

//   gross_weight?: number

//   hsn?: string

//   shelf_life?: number

//   shelf_life_deduction_days?: number

//   pcs_per_box: number

//   box_per_crate: number

//   purchase_price: number

//   selling_price: number

//   mrp: number

//   gst: number

//   return_allow: boolean

//   purchase_order_enable: boolean

//   status: boolean

//   base_uom?: UOM

//   sales_uom?: UOM

//   purchase_uom?: UOM
// }


// export default function ProductDetailsPage() {

//   const { id } = useParams()

//   const navigate = useNavigate()

//   const [product, setProduct] =
//     useState<Product | null>(null)

//   const [loading, setLoading] =
//     useState(true)

//   const [error, setError] =
//     useState("")


//   /* =====================================================
//      FETCH PRODUCT
//   ===================================================== */

//   useEffect(() => {

//     fetchProduct()

//   }, [])


//   const fetchProduct = async () => {

//     try {

//       setLoading(true)

//       const res = await api.get(
//         `/products/${id}`
//       )

//       setProduct(res.data)

//     } catch (err) {

//       console.error(err)

//       setError(
//         "Failed to load product details"
//       )

//     } finally {

//       setLoading(false)
//     }
//   }


//   /* =====================================================
//      LOADING
//   ===================================================== */

//   if (loading) {

//     return (

//       <div className="p-6 text-lg">

//         Loading product details...

//       </div>
//     )
//   }


//   /* =====================================================
//      ERROR
//   ===================================================== */

//   if (error || !product) {

//     return (

//       <div className="p-6 text-red-600">

//         {error}

//       </div>
//     )
//   }


//   return (

//     <div className="min-h-screen bg-gray-50 p-6">


//       {/* =====================================================
//           HEADER
//       ===================================================== */}

//       <div className="flex justify-between items-center mb-6">

//         <h1 className="text-3xl font-bold text-indigo-700">

//           {product.product}

//         </h1>

//         <button
//           onClick={() => navigate(-1)}
//           className="border px-4 py-2 rounded hover:bg-gray-100"
//         >

//           ← Back

//         </button>

//       </div>


//       {/* =====================================================
//           DETAILS CARD
//       ===================================================== */}

//       <div className="bg-white rounded-xl shadow p-6 grid grid-cols-2 gap-6">


//         {/* BASIC */}

//         <Detail
//           label="Brand"
//           value={product.brand}
//         />

//         <Detail
//           label="Category"
//           value={product.category_name}
//         />

//         <Detail
//           label="Category Type"
//           value={product.category_type}
//         />

//         <Detail
//           label="Sub Item"
//           value={product.sub_item_name}
//         />


//         {/* IDENTIFICATION */}

//         <Detail
//           label="Product Code"
//           value={product.code}
//         />

//         <Detail
//           label="HSN Code"
//           value={product.hsn}
//         />


//         {/* WEIGHT */}

//         <Detail
//           label="Net Weight"
//           value={product.net_weight}
//         />

//         <Detail
//           label="Gross Weight"
//           value={product.gross_weight}
//         />


//         {/* UOM */}

//         <Detail
//           label="Base UOM"
//           value={
//             product.base_uom?.uom_name
//           }
//         />

//         <Detail
//           label="Sales UOM"
//           value={
//             product.sales_uom?.uom_name
//           }
//         />

//         <Detail
//           label="Purchase UOM"
//           value={
//             product.purchase_uom?.uom_name
//           }
//         />


//         {/* PACKAGING */}

//         <Detail
//           label="PCS Per Box"
//           value={product.pcs_per_box}
//         />

//         <Detail
//           label="Box Per Crate"
//           value={product.box_per_crate}
//         />


//         {/* LIVE PACKAGING EXPLANATION */}

//         <Detail
//           label="1 BOX Equals"
//           value={`${product.pcs_per_box} PCS`}
//         />

//         <Detail
//           label="1 CTN Equals"
//           value={
//             `${product.box_per_crate * product.pcs_per_box} PCS`
//           }
//         />


//         {/* SHELF LIFE */}

//         <Detail
//           label="Shelf Life (Days)"
//           value={product.shelf_life}
//         />

//         <Detail
//           label="Shelf Life Deduction"
//           value={
//             product.shelf_life_deduction_days
//           }
//         />


//         {/* PRICING */}

//         <Detail
//           label="Purchase Price"
//           value={`₹${product.purchase_price}`}
//         />

//         <Detail
//           label="Selling Price"
//           value={`₹${product.selling_price}`}
//         />

//         <Detail
//           label="MRP"
//           value={`₹${product.mrp}`}
//         />

//         <Detail
//           label="GST %"
//           value={`${product.gst}%`}
//         />


//         {/* FLAGS */}

//         <Detail
//           label="Return Allowed"
//           value={
//             product.return_allow
//               ? "Yes"
//               : "No"
//           }
//         />

//         <Detail
//           label="Purchase Order Enabled"
//           value={
//             product.purchase_order_enable
//               ? "Yes"
//               : "No"
//           }
//         />

//         <Detail
//           label="Status"
//           value={
//             product.status
//               ? "Active"
//               : "Inactive"
//           }
//         />

//       </div>

//     </div>
//   )
// }


// /* =====================================================
//    SMALL REUSABLE COMPONENT
// ===================================================== */

// function Detail({
//   label,
//   value,
// }: {
//   label: string
//   value: any
// }) {

//   return (

//     <div>

//       <p className="text-sm text-gray-500">

//         {label}

//       </p>

//       <p className="font-medium text-gray-800">

//         {value ?? "-"}

//       </p>

//     </div>
//   )
// }













"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { api } from "../lib/api"

interface UOM {
  id: number
  uom_name: string
  uom_code: string
}

interface Product {
  id: number
  brand: string
  category_name: string
  category_type?: string
  sub_item_name?: string
  code: string
  product: string
  net_weight?: number
  gross_weight?: number
  hsn?: string
  shelf_life?: number
  shelf_life_deduction_days?: number
  pcs_per_box: number
  box_per_crate: number
  purchase_price: number
  selling_price: number
  mrp: number
  gst: number
  return_allow: boolean
  purchase_order_enable: boolean
  status: boolean
  base_uom?: UOM
  sales_uom?: UOM
  purchase_uom?: UOM
}

export default function ProductDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchProduct()
  }, [])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      const res = await api.get(`/products/${id}`)
      setProduct(res.data)
    } catch (err) {
      console.error(err)
      setError("Failed to load product details")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-6 text-lg">Loading product details...</div>
  }

  if (error || !product) {
    return <div className="p-6 text-red-600">{error}</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-indigo-700">{product.product}</h1>
        <button
          onClick={() => navigate(-1)}
          className="border px-4 py-2 rounded hover:bg-gray-100"
        >
          ← Back
        </button>
      </div>

      <div className="space-y-5">

        {/* ── BASIC INFORMATION ── */}
        <Section title="Basic Information">
          <Detail label="Brand" value={product.brand} />
          <Detail label="Category" value={product.category_name} />
          <Detail label="Category Type" value={product.category_type} />
          <Detail label="Sub Item" value={product.sub_item_name} />
        </Section>

        {/* ── IDENTIFICATION ── */}
        <Section title="Identification">
          <Detail label="Product Code" value={product.code} />
          <Detail label="HSN Code" value={product.hsn} />
        </Section>

        {/* ── WEIGHT ── */}
        <Section title="Weight">
          <Detail label="Net Weight" value={product.net_weight} />
          <Detail label="Gross Weight" value={product.gross_weight} />
        </Section>

        {/* ── UNITS OF MEASURE ── */}
        <Section title="Units of Measure">
          <Detail label="Base UOM" value={product.base_uom?.uom_name} />
          <Detail label="Sales UOM" value={product.sales_uom?.uom_name} />
          <Detail label="Purchase UOM" value={product.purchase_uom?.uom_name} />
        </Section>

        {/* ── PACKAGING ── */}
        <Section title="Packaging">
          <Detail label="PCS Per Box" value={product.pcs_per_box} />
          <Detail label="Box Per Crate" value={product.box_per_crate} />
          <Detail label="1 BOX Equals" value={`${product.pcs_per_box} PCS`} />
          <Detail label="1 CTN Equals" value={`${product.box_per_crate * product.pcs_per_box} PCS`} />
        </Section>

        {/* ── SHELF LIFE ── */}
        <Section title="Shelf Life">
          <Detail label="Shelf Life (Days)" value={product.shelf_life} />
          <Detail label="Shelf Life Deduction" value={product.shelf_life_deduction_days} />
        </Section>

        {/* ── PRICING ── */}
        <Section title="Pricing">
          <Detail label="Purchase Price" value={`₹${product.purchase_price}`} />
          <Detail label="Selling Price" value={`₹${product.selling_price}`} />
          <Detail label="MRP" value={`₹${product.mrp}`} />
          <Detail label="GST %" value={`${product.gst}%`} />
        </Section>

        {/* ── SETTINGS & STATUS ── */}
        <Section title="Settings & Status">
          <Detail label="Return Allowed" value={product.return_allow ? "Yes" : "No"} />
          <Detail label="Purchase Order Enabled" value={product.purchase_order_enable ? "Yes" : "No"} />
          <Detail label="Status" value={product.status ? "Active" : "Inactive"} />
        </Section>

      </div>
    </div>
  )
}

/* ── SECTION WRAPPER ── */
function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-sm font-semibold text-indigo-600 uppercase tracking-widest mb-4 border-b border-gray-100 pb-2">
        {title}
      </h2>
      <div className="grid grid-cols-2 gap-6">
        {children}
      </div>
    </div>
  )
}

/* ── DETAIL FIELD ── */
function Detail({
  label,
  value,
}: {
  label: string
  value: any
}) {
  return (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-medium text-gray-800">{value ?? "-"}</p>
    </div>
  )
}