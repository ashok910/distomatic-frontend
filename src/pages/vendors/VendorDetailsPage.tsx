// // v1 before extrea 



// import { useEffect, useState } from "react"
// import { useParams } from "react-router-dom"
// import { api } from "../../lib/api"
// import { Pencil, Trash2 } from "lucide-react"

// /* ================= TYPES ================= */

// interface Vendor {
//   id: number
//   name: string
//   owner_name: string
//   gst_number: string
//   phone: string
//   billing_address: string
//   shipping_address: string
// }

// interface Product {
//   id: number
//   product: string
//   code: string
//   purchase_price: number
//   gst: number
// }

// /* ================= PAGE ================= */

// export default function VendorDetailsPage() {
//   const { id } = useParams()
//   const vendorId = Number(id)

//   const [vendor, setVendor] = useState<Vendor | null>(null)
//   const [products, setProducts] = useState<Product[]>([])
//   const [showForm, setShowForm] = useState(false)
//   const [editingId, setEditingId] = useState<number | null>(null)

//   const [form, setForm] = useState({
//     product: "",
//     code: "",
//     pcs_per_box: 48,
//     box_per_crate: 10,
//     purchase_price: 0,
//     gst: 18,
//   })

//   /* ================= LOAD DATA ================= */

//   useEffect(() => {
//     loadVendor()
//     loadProducts()
//   }, [])

//   const loadVendor = async () => {
//     const res = await api.get(`/vendors/${vendorId}`)
//     setVendor(res.data)
//   }

//   const loadProducts = async () => {
//     const res = await api.get("/products/")
//     setProducts(res.data)
//   }

//   /* ================= PRODUCT ACTIONS ================= */

//   const openAddForm = () => {
//     setEditingId(null)
//     setForm({
//       product: "",
//       code: "",
//       pcs_per_box: 48,
//       box_per_crate: 10,
//       purchase_price: 0,
//       gst: 18,
//     })
//     setShowForm(true)
//   }

//   const saveProduct = async () => {
//     if (!form.product || !form.code) {
//       alert("Product name and item code are required")
//       return
//     }

//     // ✅ EXACT backend payload
//     const payload = {
//       brand: "Dove",
//       category_name: "Personal Care",
//       category_type: "Soap",
//       sub_item_name: form.product,
//       product: form.product,
//       code: form.code,

//       net_weight: 100,
//       gross_weight: 110,
//       hsn: "34011190",

//       purchase_uom: "PCS",
//       shelf_life: 24,
//       shelf_life_deduction_days: 30,

//       purchase_price: form.purchase_price,
//       selling_price: form.purchase_price + 5,
//       mrp: form.purchase_price + 10,

//       gst: form.gst,
//       return_allow: false,
//       purchase_order_enable: true,
//       status: true,
//     }

//     try {
//       await api.post("/products/", payload)
//       setShowForm(false)
//       loadProducts()
//     } catch (err) {
//       console.error(err)
//       alert("Failed to save product")
//     }
//   }

//   const deleteProduct = async (id: number) => {
//     if (!confirm("Delete product?")) return
//     await api.delete(`/products/${id}`)
//     loadProducts()
//   }

//   /* ================= UI ================= */

//   if (!vendor) return <div className="p-6">Loading...</div>

//   return (
//     <div className="p-6 space-y-6">

//       {/* ================= VENDOR INFO ================= */}
//       <div className="bg-white p-6 rounded shadow">
//         <h1 className="text-2xl font-bold">{vendor.name}</h1>
//         <p><b>Owner:</b> {vendor.owner_name}</p>
//         <p><b>GST:</b> {vendor.gst_number}</p>
//         <p><b>Phone:</b> {vendor.phone}</p>
//         <p><b>Billing:</b> {vendor.billing_address}</p>
//         <p><b>Shipping:</b> {vendor.shipping_address}</p>
//       </div>

//       {/* ================= PRODUCTS ================= */}
//       <div className="bg-white p-6 rounded shadow">
//         <div className="flex justify-between mb-4">
//           <h2 className="text-lg font-semibold">Products</h2>
//           <button
//             onClick={openAddForm}
//             className="bg-indigo-600 text-white px-3 py-1 rounded"
//           >
//             + Add Product
//           </button>
//         </div>

//         {showForm && (
//           <div className="grid grid-cols-3 gap-4 mb-6">

//             <div>
//               <label>Product Name</label>
//               <input
//                 className="w-full border p-2"
//                 value={form.product}
//                 onChange={e => setForm({ ...form, product: e.target.value })}
//               />
//             </div>

//             <div>
//               <label>Item Code</label>
//               <input
//                 className="w-full border p-2"
//                 value={form.code}
//                 onChange={e => setForm({ ...form, code: e.target.value })}
//               />
//             </div>

//             <div>
//               <label>PCS / BOX</label>
//               <input
//                 type="number"
//                 className="w-full border p-2"
//                 value={form.pcs_per_box}
//                 disabled
//               />
//             </div>

//             <div>
//               <label>BOX / CRATE</label>
//               <input
//                 type="number"
//                 className="w-full border p-2"
//                 value={form.box_per_crate}
//                 disabled
//               />
//             </div>

//             <div>
//               <label>PCS Price (₹)</label>
//               <input
//                 type="number"
//                 className="w-full border p-2"
//                 value={form.purchase_price}
//                 onChange={e =>
//                   setForm({ ...form, purchase_price: +e.target.value })
//                 }
//               />
//             </div>

//             <div>
//               <label>GST %</label>
//               <input
//                 type="number"
//                 className="w-full border p-2"
//                 value={form.gst}
//                 onChange={e =>
//                   setForm({ ...form, gst: +e.target.value })
//                 }
//               />
//             </div>

//             <div className="col-span-3 flex justify-end gap-3">
//               <button onClick={() => setShowForm(false)}>Cancel</button>
//               <button
//                 onClick={saveProduct}
//                 className="bg-green-600 text-white px-4 py-2 rounded"
//               >
//                 Save Product
//               </button>
//             </div>
//           </div>
//         )}

//         <table className="w-full text-sm border">
//           <thead className="bg-gray-100">
//             <tr>
//               <th>Name</th>
//               <th>Item Code</th>
//               <th>PCS Price</th>
//               <th>GST %</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {products.length === 0 && (
//               <tr>
//                 <td colSpan={5} className="text-center p-4 text-gray-500">
//                   No products added
//                 </td>
//               </tr>
//             )}

//             {products.map(p => (
//               <tr key={p.id}>
//                 <td>{p.product}</td>
//                 <td>{p.code}</td>
//                 <td>₹{p.purchase_price}</td>
//                 <td>{p.gst}%</td>
//                 <td>
//                   <button
//                     onClick={() => deleteProduct(p.id)}
//                     className="text-red-600"
//                   >
//                     <Trash2 size={16} />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//       </div>
//     </div>
//   )
// }




// v2 

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { api } from "../../lib/api"
import { Pencil, Trash2 } from "lucide-react"

/* ================= TYPES ================= */

interface Vendor {
  id: number

  // BASIC
  vendor_code: string
  name: string
  owner_name: string
  vendor_type: string

  // CONTACT
  phone: string
  alternate_phone: string
  email: string
  website: string

  // ADDRESS
  address: string
  billing_address: string
  shipping_address: string

  // TAX & COMPLIANCE
  gst_number: string
  pan_number: string
  fssai_number: string
  drug_license_number: string
  iso_certified: boolean
  qc_required: boolean

  // PURCHASING
  lead_time_days: number
  preferred_vendor: boolean
  emergency_supplier: boolean

  // PAYMENT
  payment_terms_id: number
  payment_terms?: { term_name: string }
  credit_days: number
  credit_limit: number
  currency: string

  // BANK
  bank_name: string
  account_number: string
  ifsc_code: string
  upi_id: string

  // CONTRACT
  contract_start_date: string
  contract_end_date: string

  // REMARKS
  remarks: string

  // SYSTEM
  status: boolean
}

interface Product {
  id: number
  product: string
  code: string
  purchase_price: number
  gst: number
}

/* ================= HELPERS ================= */

function Row({ label, value }: { label: string; value?: any }) {
  if (!value && value !== 0) return null
  return (
    <div className="flex flex-col">
      <span className="text-xs text-gray-400 uppercase tracking-wide font-medium">
        {label}
      </span>
      <span className="text-sm text-gray-800 mt-0.5">
        {value}
      </span>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border rounded-2xl p-6 space-y-4">
      <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">
        {title}
      </h3>
      <div className="grid md:grid-cols-3 gap-5">
        {children}
      </div>
    </div>
  )
}

/* ================= PAGE ================= */

export default function VendorDetailsPage() {
  const { id } = useParams()
  const vendorId = Number(id)
  const navigate = useNavigate()

  const [vendor, setVendor] = useState<Vendor | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [showForm, setShowForm] = useState(false)

  const [form, setForm] = useState({
    product: "",
    code: "",
    pcs_per_box: 48,
    box_per_crate: 10,
    purchase_price: 0,
    gst: 18,
  })

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    loadVendor()
    loadProducts()
  }, [])

  const loadVendor = async () => {
    const res = await api.get(`/vendors/${vendorId}`)
    setVendor(res.data)
  }

  const loadProducts = async () => {
    const res = await api.get("/products/")
    setProducts(res.data)
  }

  /* ================= PRODUCT ACTIONS ================= */

  const openAddForm = () => {
    setForm({
      product: "",
      code: "",
      pcs_per_box: 48,
      box_per_crate: 10,
      purchase_price: 0,
      gst: 18,
    })
    setShowForm(true)
  }

  const saveProduct = async () => {
    if (!form.product || !form.code) {
      alert("Product name and item code are required")
      return
    }

    const payload = {
      brand: "Dove",
      category_name: "Personal Care",
      category_type: "Soap",
      sub_item_name: form.product,
      product: form.product,
      code: form.code,
      net_weight: 100,
      gross_weight: 110,
      hsn: "34011190",
      purchase_uom: "PCS",
      shelf_life: 24,
      shelf_life_deduction_days: 30,
      purchase_price: form.purchase_price,
      selling_price: form.purchase_price + 5,
      mrp: form.purchase_price + 10,
      gst: form.gst,
      return_allow: false,
      purchase_order_enable: true,
      status: true,
    }

    try {
      await api.post("/products/", payload)
      setShowForm(false)
      loadProducts()
    } catch (err) {
      console.error(err)
      alert("Failed to save product")
    }
  }

  const deleteProduct = async (id: number) => {
    if (!confirm("Delete product?")) return
    await api.delete(`/products/${id}`)
    loadProducts()
  }

  /* ================= UI ================= */

  if (!vendor) return (
    <div className="p-6 text-gray-500">Loading...</div>
  )

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="flex items-start justify-between">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {vendor.name}
          </h1>
          <p className="text-gray-500 mt-1">
            Vendor Master — Details View
          </p>
        </div>

        {/* <div className="flex gap-3">
          <button
            onClick={() => navigate(`/vendors/${vendorId}/edit`)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-medium"
          >
          
            <Pencil size={15} />
            Edit Vendor
          </button>
        </div> */}
        <div className="flex gap-3">

        <button
          onClick={() => navigate(`/vendors/edit/${vendorId}`)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-medium"
        >

          <Pencil size={15} />

          Edit Vendor

        </button>

        </div>

      </div>

      {/* ================================================= */}
      {/* BASIC */}
      {/* ================================================= */}

      <Section title="Basic Information">
        <Row label="Vendor Code"  value={vendor.vendor_code} />
        <Row label="Vendor Name"  value={vendor.name} />
        <Row label="Owner Name"   value={vendor.owner_name} />
        <Row label="Vendor Type"  value={vendor.vendor_type} />
        <div className="flex flex-col">
          <span className="text-xs text-gray-400 uppercase tracking-wide font-medium">
            Status
          </span>
          <span className="mt-0.5">
            {vendor.status ? (
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-md text-xs font-semibold">
                ACTIVE
              </span>
            ) : (
              <span className="bg-red-100 text-red-600 px-3 py-1 rounded-md text-xs font-semibold">
                INACTIVE
              </span>
            )}
          </span>
        </div>
        <div className="flex gap-4 md:col-span-2">
          {vendor.preferred_vendor && (
            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-md text-xs font-semibold">
              ⭐ Preferred Vendor
            </span>
          )}
          {vendor.emergency_supplier && (
            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-md text-xs font-semibold">
              🚨 Emergency Supplier
            </span>
          )}
        </div>
      </Section>

      {/* ================================================= */}
      {/* CONTACT */}
      {/* ================================================= */}

      <Section title="Contact Information">
        <Row label="Phone"           value={vendor.phone} />
        <Row label="Alternate Phone" value={vendor.alternate_phone} />
        <Row label="Email"           value={vendor.email} />
        <Row label="Website"         value={vendor.website} />
      </Section>

      {/* ================================================= */}
      {/* ADDRESS */}
      {/* ================================================= */}

      <Section title="Address">
        <Row label="Address"          value={vendor.address} />
        <Row label="Billing Address"  value={vendor.billing_address} />
        <Row label="Shipping Address" value={vendor.shipping_address} />
      </Section>

      {/* ================================================= */}
      {/* TAX & COMPLIANCE */}
      {/* ================================================= */}

      <Section title="Tax & Compliance">
        <Row label="GST Number"          value={vendor.gst_number} />
        <Row label="PAN Number"          value={vendor.pan_number} />
        <Row label="FSSAI Number"        value={vendor.fssai_number} />
        <Row label="Drug License Number" value={vendor.drug_license_number} />
        <div className="flex gap-4 md:col-span-3">
          {vendor.iso_certified && (
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-md text-xs font-semibold">
              ✅ ISO Certified
            </span>
          )}
          {vendor.qc_required && (
            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-md text-xs font-semibold">
              🔍 QC Required
            </span>
          )}
        </div>
      </Section>

      {/* ================================================= */}
      {/* PURCHASING */}
      {/* ================================================= */}

      <Section title="Purchasing">
        <Row label="Lead Time Days" value={vendor.lead_time_days ? `${vendor.lead_time_days} days` : undefined} />
      </Section>

      {/* ================================================= */}
      {/* PAYMENT */}
      {/* ================================================= */}

      <Section title="Payment">
        <Row label="Payment Terms" value={vendor.payment_terms?.term_name} />
        <Row label="Credit Days"   value={vendor.credit_days ? `${vendor.credit_days} days` : undefined} />
        <Row label="Credit Limit"  value={vendor.credit_limit ? `${vendor.currency || "INR"} ${vendor.credit_limit.toLocaleString()}` : undefined} />
        <Row label="Currency"      value={vendor.currency} />
      </Section>

      {/* ================================================= */}
      {/* BANK */}
      {/* ================================================= */}

      <Section title="Bank Details">
        <Row label="Bank Name"       value={vendor.bank_name} />
        <Row label="Account Number"  value={vendor.account_number} />
        <Row label="IFSC Code"       value={vendor.ifsc_code} />
        <Row label="UPI ID"          value={vendor.upi_id} />
      </Section>

      {/* ================================================= */}
      {/* CONTRACT */}
      {/* ================================================= */}

      <Section title="Contract">
        <Row label="Contract Start Date" value={vendor.contract_start_date} />
        <Row label="Contract End Date"   value={vendor.contract_end_date} />
      </Section>

      {/* ================================================= */}
      {/* REMARKS */}
      {/* ================================================= */}

      {vendor.remarks && (
        <div className="border rounded-2xl p-6 space-y-2">
          <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">
            Remarks
          </h3>
          <p className="text-sm text-gray-700 whitespace-pre-line">
            {vendor.remarks}
          </p>
        </div>
      )}

      {/* ================================================= */}
      {/* PRODUCTS */}
      {/* ================================================= */}



    </div>
  )
}