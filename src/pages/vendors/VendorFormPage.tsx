// // v1

// import { useEffect, useState } from "react"
// import { useNavigate, useParams } from "react-router-dom"
// import {
//   createVendor,
//   getVendorById,
//   updateVendor,
// } from "../../services/vendorService"
// import { Vendor } from "../../types/vendor"

// export default function VendorFormPage() {
//   const { id } = useParams()
//   const isEdit = Boolean(id)
//   const navigate = useNavigate()

//   const [form, setForm] = useState<Partial<Vendor>>({
//     name: "",
//     owner_name: "",
//     phone: "",
//     gst_number: "",
//     billing_address: "",
//     shipping_address: "",
//   })

//   useEffect(() => {
//     if (isEdit && id) {
//       getVendorById(Number(id)).then((data) => {
//         setForm({
//           name: data.name,
//           owner_name: data.owner_name,
//           phone: data.phone,
//           gst_number: data.gst_number,
//           billing_address: data.billing_address,
//           shipping_address: data.shipping_address,
//         })
//       })
//     }
//   }, [id, isEdit])

//   const submit = async (e: React.FormEvent) => {
//     e.preventDefault()

//     if (!form.name || !form.owner_name) {
//       alert("Vendor name and owner name are required")
//       return
//     }

//     if (isEdit && id) {
//       await updateVendor(Number(id), form)
//     } else {
//       await createVendor(form)
//     }

//     navigate("/vendors")
//   }

//   return (
//     <form
//       onSubmit={submit}
//       className="max-w-xl space-y-4 bg-white p-6 rounded shadow"
//     >
//       <h2 className="text-xl font-semibold">
//         {isEdit ? "Edit Vendor" : "Add Vendor"}
//       </h2>

//       <input
//         placeholder="Vendor Name *"
//         value={form.name || ""}
//         onChange={(e) => setForm({ ...form, name: e.target.value })}
//         required
//         className="w-full border p-2 rounded"
//       />

//       <input
//         placeholder="Owner Name *"
//         value={form.owner_name || ""}
//         onChange={(e) => setForm({ ...form, owner_name: e.target.value })}
//         required
//         className="w-full border p-2 rounded"
//       />

//       <input
//         placeholder="Phone"
//         value={form.phone || ""}
//         onChange={(e) => setForm({ ...form, phone: e.target.value })}
//         className="w-full border p-2 rounded"
//       />

//       <input
//         placeholder="GST Number"
//         value={form.gst_number || ""}
//         onChange={(e) => setForm({ ...form, gst_number: e.target.value })}
//         className="w-full border p-2 rounded"
//       />

//       <textarea
//         placeholder="Billing Address"
//         value={form.billing_address || ""}
//         onChange={(e) =>
//           setForm({ ...form, billing_address: e.target.value })
//         }
//         className="w-full border p-2 rounded"
//         rows={3}
//       />

//       <textarea
//         placeholder="Shipping Address"
//         value={form.shipping_address || ""}
//         onChange={(e) =>
//           setForm({ ...form, shipping_address: e.target.value })
//         }
//         className="w-full border p-2 rounded"
//         rows={3}
//       />

//       <div className="flex gap-3 justify-end">
//         <button
//           type="button"
//           onClick={() => navigate("/vendors")}
//           className="px-4 py-2 border rounded"
//         >
//           Cancel
//         </button>

//         <button type="submit" className="btn-primary">
//           {isEdit ? "Update Vendor" : "Create Vendor"}
//         </button>
//       </div>
//     </form>
//   )
// }



// v2 


// import { useEffect, useState } from "react"
// import { useNavigate, useParams } from "react-router-dom"

// import {
//   createVendor,
//   getVendorById,
//   updateVendor,
// } from "../../services/vendorService"

// import { Vendor } from "../../types/vendor"
// import { api } from "../../lib/api"

// export default function VendorFormPage() {

//   const { id } = useParams()
//   const isEdit = Boolean(id)
//   const navigate = useNavigate()

//   const [paymentTerms, setPaymentTerms] = useState<any[]>([])

//   // =====================================================
//   // FORM STATE
//   // =====================================================

//   const [form, setForm] = useState<Partial<Vendor>>({

//     // BASIC
//     vendor_code: "",
//     name: "",
//     owner_name: "",
//     vendor_type: "",

//     // CONTACT
//     phone: "",
//     alternate_phone: "",
//     email: "",
//     website: "",

//     // ADDRESS
//     address: "",
//     billing_address: "",
//     shipping_address: "",

//     // TAX & COMPLIANCE
//     gst_number: "",
//     pan_number: "",
//     fssai_number: "",
//     drug_license_number: "",
//     iso_certified: false,
//     qc_required: false,

//     // PURCHASING
//     lead_time_days: 0,
//     preferred_vendor: false,
//     emergency_supplier: false,

//     // PAYMENT
//     payment_terms_id: undefined,
//     credit_days: 0,
//     credit_limit: 0,
//     currency: "INR",

//     // BANK
//     bank_name: "",
//     account_number: "",
//     ifsc_code: "",
//     upi_id: "",

//     // CONTRACT
//     contract_start_date: "",
//     contract_end_date: "",

//     // REMARKS
//     remarks: "",

//     // SYSTEM
//     status: true,
//   })

//   // =====================================================
//   // FETCH DROPDOWNS + LOAD EDIT DATA
//   // =====================================================

//   useEffect(() => {

//     api.get("/payment-terms/").then((res) => {
//       setPaymentTerms(res.data)
//     })

//     if (isEdit && id) {
//       getVendorById(Number(id)).then((data) => {
//         setForm(data)
//       })
//     }

//   }, [id, isEdit])

//   // =====================================================
//   // HANDLE CHANGE
//   // =====================================================

//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement |
//       HTMLTextAreaElement |
//       HTMLSelectElement
//     >
//   ) => {
//     const { name, value, type } = e.target
//     const checked = (e.target as HTMLInputElement).checked

//     setForm({
//       ...form,
//       [name]:
//         type === "checkbox"
//           ? checked
//           : type === "number"
//           ? Number(value)
//           : value
//     })
//   }

//   // =====================================================
//   // SUBMIT
//   // =====================================================

//   const submit = async (e: React.FormEvent) => {

//     e.preventDefault()

//     if (!form.name) {
//       alert("Vendor name is required")
//       return
//     }

//     const payload = {
//       ...form,
//       contract_start_date: form.contract_start_date || null,
//       contract_end_date:   form.contract_end_date   || null,
//     }

//     try {

//       if (isEdit && id) {
//         await updateVendor(Number(id), payload)
//       } else {
//         await createVendor(payload)
//       }

//       navigate("/vendors")

//     } catch (error) {
//       console.error(error)
//       alert("Failed to save vendor")
//     }
//   }

//   // =====================================================
//   // UI
//   // =====================================================

//   return (

//     <form
//       onSubmit={submit}
//       className="space-y-8 bg-white p-6 rounded-2xl shadow-sm border max-w-6xl mx-auto"
//     >

//       {/* ================================================= */}
//       {/* HEADER */}
//       {/* ================================================= */}

//       <div>
//         <h2 className="text-3xl font-bold">
//           {isEdit ? "Edit Vendor" : "Add Vendor"}
//         </h2>
//         <p className="text-gray-500 mt-1">
//           ERP Vendor Master Management
//         </p>
//       </div>

//       {/* ================================================= */}
//       {/* BASIC */}
//       {/* ================================================= */}

//       <div className="border rounded-2xl p-6 space-y-5">

//         <h3 className="text-xl font-semibold">Basic Information</h3>

//         <div className="grid md:grid-cols-2 gap-5">

//           <div>
//             <label className="block text-sm font-medium mb-1">Vendor Code</label>
//             <input
//               value={form.vendor_code || "AUTO GENERATED"}
//               disabled
//               className="border p-3 rounded-xl w-full bg-gray-100 text-gray-500 cursor-not-allowed"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Vendor Name *</label>
//             <input
//               placeholder="Vendor Name"
//               name="name"
//               value={form.name || ""}
//               onChange={handleChange}
//               required
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Owner Name</label>
//             <input
//               placeholder="Owner Name"
//               name="owner_name"
//               value={form.owner_name || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Vendor Type</label>
//             <select
//               name="vendor_type"
//               value={form.vendor_type || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             >
//               <option value="">Select Vendor Type</option>
//               <option value="Distributor">Distributor</option>
//               <option value="Manufacturer">Manufacturer</option>
//               <option value="Wholesaler">Wholesaler</option>
//               <option value="Importer">Importer</option>
//             </select>
//           </div>

//         </div>

//         <div className="flex flex-wrap gap-6 pt-2">
//           <label className="flex items-center gap-2">
//             <input
//               type="checkbox"
//               name="preferred_vendor"
//               checked={form.preferred_vendor || false}
//               onChange={handleChange}
//             />
//             Preferred Vendor
//           </label>
//           <label className="flex items-center gap-2">
//             <input
//               type="checkbox"
//               name="emergency_supplier"
//               checked={form.emergency_supplier || false}
//               onChange={handleChange}
//             />
//             Emergency Supplier
//           </label>
//           <label className="flex items-center gap-2">
//             <input
//               type="checkbox"
//               name="status"
//               checked={form.status || false}
//               onChange={handleChange}
//             />
//             Active Status
//           </label>
//         </div>

//       </div>

//       {/* ================================================= */}
//       {/* CONTACT */}
//       {/* ================================================= */}

//       <div className="border rounded-2xl p-6 space-y-5">

//         <h3 className="text-xl font-semibold">Contact Information</h3>

//         <div className="grid md:grid-cols-2 gap-5">

//           <div>
//             <label className="block text-sm font-medium mb-1">Phone</label>
//             <input
//               placeholder="Phone"
//               name="phone"
//               value={form.phone || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Alternate Phone</label>
//             <input
//               placeholder="Alternate Phone"
//               name="alternate_phone"
//               value={form.alternate_phone || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Email</label>
//             <input
//               placeholder="Email"
//               name="email"
//               value={form.email || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Website</label>
//             <input
//               placeholder="Website"
//               name="website"
//               value={form.website || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//         </div>

//       </div>

//       {/* ================================================= */}
//       {/* ADDRESS */}
//       {/* ================================================= */}

//       <div className="border rounded-2xl p-6 space-y-5">

//         <h3 className="text-xl font-semibold">Address</h3>

//         <div className="space-y-4">

//           <div>
//             <label className="block text-sm font-medium mb-1">Address</label>
//             <input
//               placeholder="Address"
//               name="address"
//               value={form.address || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Billing Address</label>
//             <textarea
//               placeholder="Billing Address"
//               name="billing_address"
//               value={form.billing_address || ""}
//               onChange={handleChange}
//               rows={2}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Shipping Address</label>
//             <textarea
//               placeholder="Shipping Address"
//               name="shipping_address"
//               value={form.shipping_address || ""}
//               onChange={handleChange}
//               rows={2}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//         </div>

//       </div>

//       {/* ================================================= */}
//       {/* TAX & COMPLIANCE */}
//       {/* ================================================= */}

//       <div className="border rounded-2xl p-6 space-y-5">

//         <h3 className="text-xl font-semibold">Tax & Compliance</h3>

//         <div className="grid md:grid-cols-2 gap-5">

//           <div>
//             <label className="block text-sm font-medium mb-1">GST Number</label>
//             <input
//               placeholder="GST Number"
//               name="gst_number"
//               value={form.gst_number || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">PAN Number</label>
//             <input
//               placeholder="PAN Number"
//               name="pan_number"
//               value={form.pan_number || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">FSSAI Number</label>
//             <input
//               placeholder="FSSAI Number"
//               name="fssai_number"
//               value={form.fssai_number || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Drug License Number</label>
//             <input
//               placeholder="Drug License Number"
//               name="drug_license_number"
//               value={form.drug_license_number || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//         </div>

//         <div className="flex gap-8 pt-2">
//           <label className="flex items-center gap-2">
//             <input
//               type="checkbox"
//               name="iso_certified"
//               checked={form.iso_certified || false}
//               onChange={handleChange}
//             />
//             ISO Certified
//           </label>
//           <label className="flex items-center gap-2">
//             <input
//               type="checkbox"
//               name="qc_required"
//               checked={form.qc_required || false}
//               onChange={handleChange}
//             />
//             QC Required
//           </label>
//         </div>

//       </div>

//       {/* ================================================= */}
//       {/* PURCHASING */}
//       {/* ================================================= */}

//       <div className="border rounded-2xl p-6 space-y-5">

//         <h3 className="text-xl font-semibold">Purchasing</h3>

//         <div className="grid md:grid-cols-2 gap-5">

//           <div>
//             <label className="block text-sm font-medium mb-1">Lead Time Days</label>
//             <input
//               type="number"
//               placeholder="Lead Time Days"
//               name="lead_time_days"
//               value={form.lead_time_days || 0}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//         </div>

//       </div>

//       {/* ================================================= */}
//       {/* PAYMENT */}
//       {/* ================================================= */}

//       <div className="border rounded-2xl p-6 space-y-5">

//         <h3 className="text-xl font-semibold">Payment</h3>

//         <div className="grid md:grid-cols-2 gap-5">

//           {/* ERP: Payment Terms → auto-fills Credit Days */}
//           <div>
//             <label className="block text-sm font-medium mb-1">Payment Terms</label>
//             <select
//               name="payment_terms_id"
//               value={form.payment_terms_id || ""}
//               onChange={(e) => {
//                 const selectedId = Number(e.target.value)
//                 const selectedTerm = paymentTerms.find(
//                   (t) => t.id === selectedId
//                 )
//                 setForm({
//                   ...form,
//                   payment_terms_id: selectedId,
//                   credit_days: selectedTerm?.days || 0,
//                 })
//               }}
//               className="w-full border p-3 rounded-xl"
//             >
//               <option value="">Select Payment Terms</option>
//               {paymentTerms.map((term) => (
//                 <option key={term.id} value={term.id}>
//                   {term.term_name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Credit Days
//               <span className="ml-2 text-xs text-indigo-500 font-normal">
//                 auto-filled from Payment Terms
//               </span>
//             </label>
//             <input
//               type="number"
//               name="credit_days"
//               value={form.credit_days || 0}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl bg-gray-50"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Credit Limit</label>
//             <input
//               type="number"
//               step="0.01"
//               placeholder="Credit Limit"
//               name="credit_limit"
//               value={form.credit_limit || 0}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Currency</label>
//             <select
//               name="currency"
//               value={form.currency || "INR"}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             >
//               <option value="INR">INR — Indian Rupee</option>
//               <option value="USD">USD — US Dollar</option>
//               <option value="EUR">EUR — Euro</option>
//             </select>
//           </div>

//         </div>

//       </div>

//       {/* ================================================= */}
//       {/* BANK */}
//       {/* ================================================= */}

//       <div className="border rounded-2xl p-6 space-y-5">

//         <h3 className="text-xl font-semibold">Bank Details</h3>

//         <div className="grid md:grid-cols-2 gap-5">

//           <div>
//             <label className="block text-sm font-medium mb-1">Bank Name</label>
//             <input
//               placeholder="Bank Name"
//               name="bank_name"
//               value={form.bank_name || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Account Number</label>
//             <input
//               placeholder="Account Number"
//               name="account_number"
//               value={form.account_number || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">IFSC Code</label>
//             <input
//               placeholder="IFSC Code"
//               name="ifsc_code"
//               value={form.ifsc_code || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">UPI ID</label>
//             <input
//               placeholder="UPI ID"
//               name="upi_id"
//               value={form.upi_id || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//         </div>

//       </div>

//       {/* ================================================= */}
//       {/* CONTRACT */}
//       {/* ================================================= */}

//       <div className="border rounded-2xl p-6 space-y-5">

//         <h3 className="text-xl font-semibold">Contract</h3>

//         <div className="grid md:grid-cols-2 gap-5">

//           <div>
//             <label className="block text-sm font-medium mb-1">Contract Start Date</label>
//             <input
//               type="date"
//               name="contract_start_date"
//               value={form.contract_start_date || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">Contract End Date</label>
//             <input
//               type="date"
//               name="contract_end_date"
//               value={form.contract_end_date || ""}
//               onChange={handleChange}
//               className="w-full border p-3 rounded-xl"
//             />
//           </div>

//         </div>

//       </div>

//       {/* ================================================= */}
//       {/* REMARKS */}
//       {/* ================================================= */}

//       <div className="border rounded-2xl p-6 space-y-5">

//         <h3 className="text-xl font-semibold">Remarks</h3>

//         <textarea
//           placeholder="Remarks"
//           name="remarks"
//           value={form.remarks || ""}
//           onChange={handleChange}
//           rows={3}
//           className="w-full border p-3 rounded-xl"
//         />

//       </div>

//       {/* ================================================= */}
//       {/* ACTIONS */}
//       {/* ================================================= */}

//       <div className="flex justify-end gap-4">

//         <button
//           type="button"
//           onClick={() => navigate("/vendors")}
//           className="border px-5 py-2 rounded-xl"
//         >
//           Cancel
//         </button>

//         <button
//           type="submit"
//           className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl"
//         >
//           {isEdit ? "Update Vendor" : "Create Vendor"}
//         </button>

//       </div>

//     </form>
//   )
// }



// v3


import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

import {
  createVendor,
  getVendorById,
  updateVendor,
} from "../../services/vendorService"

import { Vendor } from "../../types/vendor"
import { api } from "../../lib/api"

// =========================================================
// FIELD METADATA — powers the (i) tooltips + validation
// =========================================================

type FieldMeta = {
  label: string
  hint: string
  example?: string
  required?: boolean
  // returns an error string, or "" if valid
  validate?: (value: any, form: Partial<Vendor>) => string
}

const FIELD_META: Record<string, FieldMeta> = {
  vendor_code: {
    label: "Vendor Code",
    hint: "Generated automatically when the vendor is created. You can't edit this.",
  },
  name: {
    label: "Vendor Name",
    hint: "The legal or trading name of the vendor. This is required.",
    example: "Sunrise Pharma Distributors",
    required: true,
    validate: (v) => (!v || !String(v).trim() ? "Vendor name is required" : ""),
  },
  owner_name: {
    label: "Owner Name",
    hint: "Name of the proprietor, director, or main point of contact.",
    example: "Rajesh Kumar",
  },
  vendor_type: {
    label: "Vendor Type",
    hint: "Choose the category that best describes this vendor.",
  },
  phone: {
    label: "Phone",
    hint: "10-digit Indian mobile number, no country code or spaces.",
    example: "9876543210",
    validate: (v) =>
      v && !/^[6-9]\d{9}$/.test(String(v).trim())
        ? "Enter a valid 10-digit phone number (e.g. 9876543210)"
        : "",
  },
  alternate_phone: {
    label: "Alternate Phone",
    hint: "Optional secondary contact number, same 10-digit format.",
    example: "9876543210",
    validate: (v) =>
      v && !/^[6-9]\d{9}$/.test(String(v).trim())
        ? "Enter a valid 10-digit phone number (e.g. 9876543210)"
        : "",
  },
  email: {
    label: "Email",
    hint: "A valid email address to reach the vendor.",
    example: "accounts@vendor.com",
    validate: (v) =>
      v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim())
        ? "Enter a valid email address (e.g. name@company.com)"
        : "",
  },
  website: {
    label: "Website",
    hint: "Full URL including https://",
    example: "https://vendor.com",
    validate: (v) =>
      v && !/^https?:\/\/[^\s]+\.[^\s]+$/.test(String(v).trim())
        ? "Enter a full URL starting with http:// or https://"
        : "",
  },
  address: {
    label: "Address",
    hint: "Primary registered address of the vendor.",
  },
  billing_address: {
    label: "Billing Address",
    hint: "Address to use on invoices, if different from the primary address.",
  },
  shipping_address: {
    label: "Shipping Address",
    hint: "Address goods should be shipped from, if different from the primary address.",
  },
  gst_number: {
    label: "GST Number",
    hint: "15-character GSTIN: 2 digits (state code) + 10-character PAN + 3 more characters.",
    example: "29ABCDE1234F1Z5",
    validate: (v) =>
      v && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(String(v).trim().toUpperCase())
        ? "Enter a valid 15-character GSTIN (e.g. 29ABCDE1234F1Z5)"
        : "",
  },
  pan_number: {
    label: "PAN Number",
    hint: "10-character PAN: 5 letters + 4 digits + 1 letter.",
    example: "ABCDE1234F",
    validate: (v) =>
      v && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(String(v).trim().toUpperCase())
        ? "Enter a valid 10-character PAN (e.g. ABCDE1234F)"
        : "",
  },
  fssai_number: {
    label: "FSSAI Number",
    hint: "14-digit FSSAI license number.",
    example: "12345678901234",
    validate: (v) =>
      v && !/^\d{14}$/.test(String(v).trim())
        ? "Enter a valid 14-digit FSSAI number"
        : "",
  },
  drug_license_number: {
    label: "Drug License Number",
    hint: "State drug control license number, as printed on the license certificate.",
    example: "TN/DL/2024/00123",
  },
  iso_certified: {
    label: "ISO Certified",
    hint: "Check this if the vendor holds a current ISO certification.",
  },
  qc_required: {
    label: "QC Required",
    hint: "Check this if incoming goods from this vendor must go through quality control.",
  },
  lead_time_days: {
    label: "Lead Time Days",
    hint: "Typical number of days between placing a PO and receiving goods. Whole number, 0 or more.",
    example: "7",
    validate: (v) =>
      v !== undefined && v !== null && v !== "" && (isNaN(Number(v)) || Number(v) < 0)
        ? "Enter a whole number of 0 or more"
        : "",
  },
  payment_terms_id: {
    label: "Payment Terms",
    hint: "Choose the agreed payment terms. Credit days will fill in automatically.",
  },
  credit_days: {
    label: "Credit Days",
    hint: "Auto-filled from Payment Terms, but can be adjusted manually if needed.",
    validate: (v) =>
      v !== undefined && v !== null && v !== "" && (isNaN(Number(v)) || Number(v) < 0)
        ? "Credit days can't be negative"
        : "",
  },
  credit_limit: {
    label: "Credit Limit",
    hint: "Maximum outstanding amount allowed for this vendor, in the selected currency.",
    example: "50000.00",
    validate: (v) =>
      v !== undefined && v !== null && v !== "" && (isNaN(Number(v)) || Number(v) < 0)
        ? "Enter an amount of 0 or more"
        : "",
  },
  currency: {
    label: "Currency",
    hint: "Currency used for all transactions with this vendor.",
  },
  bank_name: {
    label: "Bank Name",
    hint: "Name of the vendor's bank.",
    example: "HDFC Bank",
  },
  account_number: {
    label: "Account Number",
    hint: "Bank account number, digits only, 9–18 characters.",
    example: "123456789012",
    validate: (v) =>
      v && !/^\d{9,18}$/.test(String(v).trim())
        ? "Enter a valid account number (9-18 digits)"
        : "",
  },
  ifsc_code: {
    label: "IFSC Code",
    hint: "11-character IFSC: 4 letters + 0 + 6 alphanumeric branch code.",
    example: "HDFC0001234",
    validate: (v) =>
      v && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(String(v).trim().toUpperCase())
        ? "Enter a valid 11-character IFSC code (e.g. HDFC0001234)"
        : "",
  },
  upi_id: {
    label: "UPI ID",
    hint: "UPI handle in the form name@bank.",
    example: "vendor@okhdfcbank",
    validate: (v) =>
      v && !/^[\w.\-]{2,256}@[a-zA-Z]{2,64}$/.test(String(v).trim())
        ? "Enter a valid UPI ID (e.g. vendor@okhdfcbank)"
        : "",
  },
  contract_start_date: {
    label: "Contract Start Date",
    hint: "Date the contract with this vendor begins.",
  },
  contract_end_date: {
    label: "Contract End Date",
    hint: "Date the contract with this vendor ends. Must be after the start date.",
    validate: (v, form) =>
      v && form.contract_start_date && new Date(v) < new Date(form.contract_start_date)
        ? "End date must be after the start date"
        : "",
  },
  remarks: {
    label: "Remarks",
    hint: "Any additional notes about this vendor.",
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
          className="absolute z-20 top-6 left-0 w-64 bg-gray-900 text-white text-xs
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

function FieldLabel({ name }: { name: string }) {
  const meta = FIELD_META[name]
  if (!meta) return null
  return (
    <label className="block text-sm font-medium mb-1">
      {meta.label}
      {meta.required && <span className="text-red-500"> *</span>}
      <InfoTooltip text={meta.hint} example={meta.example} />
    </label>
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

function inputBorder(hasError?: string) {
  return hasError
    ? "w-full border border-red-400 p-3 rounded-xl bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-300"
    : "w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
}

// =========================================================
// ERROR SUMMARY POPUP — replaces window.alert()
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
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

export default function VendorFormPage() {

  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [paymentTerms, setPaymentTerms] = useState<any[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showErrorModal, setShowErrorModal] = useState(false)
  const [saveFailed, setSaveFailed] = useState<string | null>(null)

  // =====================================================
  // FORM STATE
  // =====================================================

  const [form, setForm] = useState<Partial<Vendor>>({

    // BASIC
    vendor_code: "",
    name: "",
    owner_name: "",
    vendor_type: "",

    // CONTACT
    phone: "",
    alternate_phone: "",
    email: "",
    website: "",

    // ADDRESS
    address: "",
    billing_address: "",
    shipping_address: "",

    // TAX & COMPLIANCE
    gst_number: "",
    pan_number: "",
    fssai_number: "",
    drug_license_number: "",
    iso_certified: false,
    qc_required: false,

    // PURCHASING
    lead_time_days: 0,
    preferred_vendor: false,
    emergency_supplier: false,

    // PAYMENT
    payment_terms_id: undefined,
    credit_days: 0,
    credit_limit: 0,
    currency: "INR",

    // BANK
    bank_name: "",
    account_number: "",
    ifsc_code: "",
    upi_id: "",

    // CONTRACT
    contract_start_date: "",
    contract_end_date: "",

    // REMARKS
    remarks: "",

    // SYSTEM
    status: true,
  })

  // =====================================================
  // FETCH DROPDOWNS + LOAD EDIT DATA
  // =====================================================

  useEffect(() => {

    api.get("/payment-terms/").then((res) => {
      setPaymentTerms(res.data)
    })

    if (isEdit && id) {
      getVendorById(Number(id)).then((data) => {
        setForm(data)
      })
    }

  }, [id, isEdit])

  // =====================================================
  // VALIDATION HELPERS
  // =====================================================

  const validateField = (name: string, value: any, nextForm = form) => {
    const meta = FIELD_META[name]
    if (!meta?.validate) return ""
    return meta.validate(value, nextForm)
  }

  const validateAll = (targetForm = form) => {
    const nextErrors: Record<string, string> = {}
    Object.keys(FIELD_META).forEach((name) => {
      const msg = validateField(name, (targetForm as any)[name], targetForm)
      if (msg) nextErrors[name] = msg
    })
    return nextErrors
  }

  // =====================================================
  // HANDLE CHANGE
  // =====================================================

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked

    const nextValue =
      type === "checkbox"
        ? checked
        : type === "number"
        ? Number(value)
        : value

    const nextForm = { ...form, [name]: nextValue }
    setForm(nextForm)

    // live validation, so the person sees issues right away instead of only on submit
    const msg = validateField(name, nextValue, nextForm)
    setErrors((prev) => {
      const next = { ...prev, [name]: msg }
      if (!msg) delete next[name]
      return next
    })
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    const msg = validateField(name, value, form)
    setErrors((prev) => {
      const next = { ...prev, [name]: msg }
      if (!msg) delete next[name]
      return next
    })
  }

  // =====================================================
  // SUBMIT
  // =====================================================

  const submit = async (e: React.FormEvent) => {

    e.preventDefault()
    setSaveFailed(null)

    const allErrors = validateAll(form)
    setErrors(allErrors)

    if (Object.keys(allErrors).length > 0) {
      setShowErrorModal(true)
      return
    }

    const payload = {
      ...form,
      contract_start_date: form.contract_start_date || null,
      contract_end_date:   form.contract_end_date   || null,
    }

    try {

      if (isEdit && id) {
        await updateVendor(Number(id), payload)
      } else {
        await createVendor(payload)
      }

      navigate("/vendors")

    } catch (error: any) {
      console.error(error)
      // BUG FIX: this always showed a generic message regardless of
      // WHY the save actually failed -- the backend's real reason
      // (e.g. "Invalid GST Number", "Phone number must be in
      // +91XXXXXXXXXX format") was sitting right there in the error
      // response the whole time, just never read. FastAPI validation
      // errors come back as detail: [{msg, loc, ...}, ...]; other
      // backend errors come back as detail: "some string". Falling
      // back to the generic message only when neither shape is
      // present, so a genuinely unexpected error still gets a
      // reasonable message instead of a crash.
      const detail = error?.response?.data?.detail
      let message = "Something went wrong while saving this vendor. Please try again."
      if (Array.isArray(detail) && detail.length > 0) {
        message = detail
          .map((d: any) => (d?.loc?.length ? `${d.loc[d.loc.length - 1]}: ${d.msg}` : d.msg))
          .join(" | ")
      } else if (typeof detail === "string") {
        message = detail
      }
      setSaveFailed(message)
    }
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <>
      {showErrorModal && (
        <ErrorSummaryModal errors={errors} onClose={() => setShowErrorModal(false)} />
      )}

      <form
        onSubmit={submit}
        className="space-y-8 bg-white p-6 rounded-2xl shadow-sm border max-w-6xl mx-auto"
      >

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div>
          <h2 className="text-3xl font-bold">
            {isEdit ? "Edit Vendor" : "Add Vendor"}
          </h2>
          <p className="text-gray-500 mt-1">
            ERP Vendor Master Management
          </p>
          {saveFailed && (
            <div className="mt-3 text-sm bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-2">
              {saveFailed}
            </div>
          )}
        </div>

        {/* ================================================= */}
        {/* BASIC */}
        {/* ================================================= */}

        <div className="border rounded-2xl p-6 space-y-5">

          <h3 className="text-xl font-semibold">Basic Information</h3>

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <FieldLabel name="vendor_code" />
              <input
                value={form.vendor_code || "AUTO GENERATED"}
                disabled
                className="border p-3 rounded-xl w-full bg-gray-100 text-gray-500 cursor-not-allowed"
              />
            </div>

            <div>
              <FieldLabel name="name" />
              <input
                placeholder="Vendor Name"
                name="name"
                value={form.name || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className={inputBorder(errors.name)}
              />
              <FieldError message={errors.name} />
            </div>

            <div>
              <FieldLabel name="owner_name" />
              <input
                placeholder="Owner Name"
                name="owner_name"
                value={form.owner_name || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.owner_name)}
              />
              <FieldError message={errors.owner_name} />
            </div>

            <div>
              <FieldLabel name="vendor_type" />
              <select
                name="vendor_type"
                value={form.vendor_type || ""}
                onChange={handleChange}
                className={inputBorder(errors.vendor_type)}
              >
                <option value="">Select Vendor Type</option>
                <option value="Distributor">Distributor</option>
                <option value="Manufacturer">Manufacturer</option>
                <option value="Wholesaler">Wholesaler</option>
                <option value="Importer">Importer</option>
              </select>
            </div>

          </div>

          <div className="flex flex-wrap gap-6 pt-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="preferred_vendor"
                checked={form.preferred_vendor || false}
                onChange={handleChange}
              />
              Preferred Vendor
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="emergency_supplier"
                checked={form.emergency_supplier || false}
                onChange={handleChange}
              />
              Emergency Supplier
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="status"
                checked={form.status || false}
                onChange={handleChange}
              />
              Active Status
            </label>
          </div>

        </div>

        {/* ================================================= */}
        {/* CONTACT */}
        {/* ================================================= */}

        <div className="border rounded-2xl p-6 space-y-5">

          <h3 className="text-xl font-semibold">Contact Information</h3>

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <FieldLabel name="phone" />
              <input
                placeholder="Phone"
                name="phone"
                value={form.phone || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.phone)}
              />
              <FieldError message={errors.phone} />
            </div>

            <div>
              <FieldLabel name="alternate_phone" />
              <input
                placeholder="Alternate Phone"
                name="alternate_phone"
                value={form.alternate_phone || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.alternate_phone)}
              />
              <FieldError message={errors.alternate_phone} />
            </div>

            <div>
              <FieldLabel name="email" />
              <input
                placeholder="Email"
                name="email"
                value={form.email || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.email)}
              />
              <FieldError message={errors.email} />
            </div>

            <div>
              <FieldLabel name="website" />
              <input
                placeholder="Website"
                name="website"
                value={form.website || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.website)}
              />
              <FieldError message={errors.website} />
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* ADDRESS */}
        {/* ================================================= */}

        <div className="border rounded-2xl p-6 space-y-5">

          <h3 className="text-xl font-semibold">Address</h3>

          <div className="space-y-4">

            <div>
              <FieldLabel name="address" />
              <input
                placeholder="Address"
                name="address"
                value={form.address || ""}
                onChange={handleChange}
                className={inputBorder(errors.address)}
              />
            </div>

            <div>
              <FieldLabel name="billing_address" />
              <textarea
                placeholder="Billing Address"
                name="billing_address"
                value={form.billing_address || ""}
                onChange={handleChange}
                rows={2}
                className={inputBorder(errors.billing_address)}
              />
            </div>

            <div>
              <FieldLabel name="shipping_address" />
              <textarea
                placeholder="Shipping Address"
                name="shipping_address"
                value={form.shipping_address || ""}
                onChange={handleChange}
                rows={2}
                className={inputBorder(errors.shipping_address)}
              />
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* TAX & COMPLIANCE */}
        {/* ================================================= */}

        <div className="border rounded-2xl p-6 space-y-5">

          <h3 className="text-xl font-semibold">Tax & Compliance</h3>

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <FieldLabel name="gst_number" />
              <input
                placeholder="GST Number"
                name="gst_number"
                value={form.gst_number || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.gst_number)}
              />
              <FieldError message={errors.gst_number} />
            </div>

            <div>
              <FieldLabel name="pan_number" />
              <input
                placeholder="PAN Number"
                name="pan_number"
                value={form.pan_number || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.pan_number)}
              />
              <FieldError message={errors.pan_number} />
            </div>

            <div>
              <FieldLabel name="fssai_number" />
              <input
                placeholder="FSSAI Number"
                name="fssai_number"
                value={form.fssai_number || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.fssai_number)}
              />
              <FieldError message={errors.fssai_number} />
            </div>

            <div>
              <FieldLabel name="drug_license_number" />
              <input
                placeholder="Drug License Number"
                name="drug_license_number"
                value={form.drug_license_number || ""}
                onChange={handleChange}
                className={inputBorder(errors.drug_license_number)}
              />
            </div>

          </div>

          <div className="flex gap-8 pt-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="iso_certified"
                checked={form.iso_certified || false}
                onChange={handleChange}
              />
              ISO Certified
              <InfoTooltip text={FIELD_META.iso_certified.hint} />
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="qc_required"
                checked={form.qc_required || false}
                onChange={handleChange}
              />
              QC Required
              <InfoTooltip text={FIELD_META.qc_required.hint} />
            </label>
          </div>

        </div>

        {/* ================================================= */}
        {/* PURCHASING */}
        {/* ================================================= */}

        <div className="border rounded-2xl p-6 space-y-5">

          <h3 className="text-xl font-semibold">Purchasing</h3>

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <FieldLabel name="lead_time_days" />
              <input
                type="number"
                placeholder="Lead Time Days"
                name="lead_time_days"
                value={form.lead_time_days || 0}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.lead_time_days)}
              />
              <FieldError message={errors.lead_time_days} />
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* PAYMENT */}
        {/* ================================================= */}

        <div className="border rounded-2xl p-6 space-y-5">

          <h3 className="text-xl font-semibold">Payment</h3>

          <div className="grid md:grid-cols-2 gap-5">

            {/* ERP: Payment Terms → auto-fills Credit Days */}
            <div>
              <FieldLabel name="payment_terms_id" />
              <select
                name="payment_terms_id"
                value={form.payment_terms_id || ""}
                onChange={(e) => {
                  const selectedId = Number(e.target.value)
                  const selectedTerm = paymentTerms.find(
                    (t) => t.id === selectedId
                  )
                  setForm({
                    ...form,
                    payment_terms_id: selectedId,
                    credit_days: selectedTerm?.days || 0,
                  })
                }}
                className={inputBorder(errors.payment_terms_id)}
              >
                <option value="">Select Payment Terms</option>
                {paymentTerms.map((term) => (
                  <option key={term.id} value={term.id}>
                    {term.term_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Credit Days
                <InfoTooltip text={FIELD_META.credit_days.hint} />
                <span className="ml-2 text-xs text-indigo-500 font-normal">
                  auto-filled from Payment Terms
                </span>
              </label>
              <input
                type="number"
                name="credit_days"
                value={form.credit_days || 0}
                onChange={handleChange}
                onBlur={handleBlur}
                className={
                  errors.credit_days
                    ? "w-full border border-red-400 p-3 rounded-xl bg-red-50"
                    : "w-full border p-3 rounded-xl bg-gray-50"
                }
              />
              <FieldError message={errors.credit_days} />
            </div>

            <div>
              <FieldLabel name="credit_limit" />
              <input
                type="number"
                step="0.01"
                placeholder="Credit Limit"
                name="credit_limit"
                value={form.credit_limit || 0}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.credit_limit)}
              />
              <FieldError message={errors.credit_limit} />
            </div>

            <div>
              <FieldLabel name="currency" />
              <select
                name="currency"
                value={form.currency || "INR"}
                onChange={handleChange}
                className={inputBorder(errors.currency)}
              >
                <option value="INR">INR — Indian Rupee</option>
                <option value="USD">USD — US Dollar</option>
                <option value="EUR">EUR — Euro</option>
              </select>
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* BANK */}
        {/* ================================================= */}

        <div className="border rounded-2xl p-6 space-y-5">

          <h3 className="text-xl font-semibold">Bank Details</h3>

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <FieldLabel name="bank_name" />
              <input
                placeholder="Bank Name"
                name="bank_name"
                value={form.bank_name || ""}
                onChange={handleChange}
                className={inputBorder(errors.bank_name)}
              />
            </div>

            <div>
              <FieldLabel name="account_number" />
              <input
                placeholder="Account Number"
                name="account_number"
                value={form.account_number || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.account_number)}
              />
              <FieldError message={errors.account_number} />
            </div>

            <div>
              <FieldLabel name="ifsc_code" />
              <input
                placeholder="IFSC Code"
                name="ifsc_code"
                value={form.ifsc_code || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.ifsc_code)}
              />
              <FieldError message={errors.ifsc_code} />
            </div>

            <div>
              <FieldLabel name="upi_id" />
              <input
                placeholder="UPI ID"
                name="upi_id"
                value={form.upi_id || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.upi_id)}
              />
              <FieldError message={errors.upi_id} />
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* CONTRACT */}
        {/* ================================================= */}

        <div className="border rounded-2xl p-6 space-y-5">

          <h3 className="text-xl font-semibold">Contract</h3>

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <FieldLabel name="contract_start_date" />
              <input
                type="date"
                name="contract_start_date"
                value={form.contract_start_date || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.contract_start_date)}
              />
              <FieldError message={errors.contract_start_date} />
            </div>

            <div>
              <FieldLabel name="contract_end_date" />
              <input
                type="date"
                name="contract_end_date"
                value={form.contract_end_date || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputBorder(errors.contract_end_date)}
              />
              <FieldError message={errors.contract_end_date} />
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* REMARKS */}
        {/* ================================================= */}

        <div className="border rounded-2xl p-6 space-y-5">

          <h3 className="text-xl font-semibold">Remarks</h3>

          <textarea
            placeholder="Remarks"
            name="remarks"
            value={form.remarks || ""}
            onChange={handleChange}
            rows={3}
            className={inputBorder(errors.remarks)}
          />

        </div>

        {/* ================================================= */}
        {/* ACTIONS */}
        {/* ================================================= */}

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() => navigate("/vendors")}
            className="border px-5 py-2 rounded-xl"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl"
          >
            {isEdit ? "Update Vendor" : "Create Vendor"}
          </button>

        </div>

      </form>
    </>
  )
}