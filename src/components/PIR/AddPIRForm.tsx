

// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../../lib/api"

// interface Props {
//   onClose: () => void
//   onCreated: () => void
// }

// export default function AddPIRForm({
//   onClose,
//   onCreated
// }: Props) {

//   const [products, setProducts] = useState<any[]>([])
//   const [vendors, setVendors] = useState<any[]>([])
//   const [uoms, setUoms] = useState<any[]>([])

//   const [formData, setFormData] = useState({
//     pir_code: "",

//     product_id: "",
//     vendor_id: "",

//     purchase_price: "",

//     purchase_uom_id: "",

//     minimum_order_qty: 1,

//     lead_time_days: 0,

//     vendor_product_name: "",
//     vendor_product_code: "",

//     gst: 0,
//     cess: 0,
//     discount_percent: 0,

//     reorder_qty: 0,
//     inner_pack_qty: 0,
//     master_pack_qty: 0,

//     delivery_location: "",
//     transportation_mode: "",

//     payment_terms: "",
//     credit_days: 0,
//     currency: "INR",

//     quality_grade: "",
//     qc_required: false,
//     batch_required: false,
//     expiry_required: false,

//     shelf_life: 0,
//     shelf_life_deduction_days: 0,

//     preferred_vendor: false,

//     // ── NEW FIELDS ──────────────────────────────────────

//     unloading_required: false,

//     emergency_supplier: false,

//     last_purchase_price: 0,

//     average_purchase_price: 0,

//     rate_contract_no: "",

//     agreement_expiry: "",

//     price_effective_from: "",

//     price_effective_to: "",

//     last_purchase_date: "",

//     // ────────────────────────────────────────────────────

//     purchase_frequency: "",

//     remarks: "",

//     status: true
//   })

//   // =====================================================
//   // FETCH DROPDOWNS
//   // =====================================================

//   useEffect(() => {
//     fetchProducts()
//     fetchVendors()
//     fetchUOMs()
//   }, [])

//   const fetchProducts = async () => {
//     const res = await api.get("/products/")
//     setProducts(res.data)
//   }

//   const fetchVendors = async () => {
//     const res = await api.get("/vendors/")
//     setVendors(res.data)
//   }

//   const fetchUOMs = async () => {
//     const res = await api.get("/uom/")
//     setUoms(res.data)
//   }

//   // =====================================================
//   // HANDLE CHANGE
//   // =====================================================

//   const handleChange = (e: any) => {
//     const { name, value, type, checked } = e.target
//     setFormData({
//       ...formData,
//       [name]: type === "checkbox" ? checked : value
//     })
//   }

//   // =====================================================
//   // SUBMIT
//   // =====================================================

//   const handleSubmit = async (e: any) => {

//     e.preventDefault()
//     console.log("SAVE CLICKED")

//     const handleSubmit = async (e: any) => {

//         e.preventDefault()
      
//         const payload = {
      
//           ...formData,
      
//           // =================================================
//           // IDS
//           // =================================================
      
//           product_id:
//             Number(formData.product_id),
      
//           vendor_id:
//             Number(formData.vendor_id),
      
//           purchase_uom_id:
//             formData.purchase_uom_id
//               ? Number(formData.purchase_uom_id)
//               : null,
      
//           // =================================================
//           // NUMBERS
//           // =================================================
      
//           purchase_price:
//             Number(formData.purchase_price),
      
//           minimum_order_qty:
//             Number(formData.minimum_order_qty),
      
//           lead_time_days:
//             Number(formData.lead_time_days),
      
//           gst:
//             Number(formData.gst),
      
//           cess:
//             Number(formData.cess),
      
//           discount_percent:
//             Number(formData.discount_percent),
      
//           reorder_qty:
//             Number(formData.reorder_qty),
      
//           inner_pack_qty:
//             Number(formData.inner_pack_qty),
      
//           master_pack_qty:
//             Number(formData.master_pack_qty),
      
//           credit_days:
//             Number(formData.credit_days),
      
//           shelf_life:
//             Number(formData.shelf_life),
      
//           shelf_life_deduction_days:
//             Number(formData.shelf_life_deduction_days),
      
//           last_purchase_price:
//             Number(formData.last_purchase_price),
      
//           average_purchase_price:
//             Number(formData.average_purchase_price),
      
//           // =================================================
//           // DATE FIXES
//           // =================================================
      
//           agreement_expiry:
//             formData.agreement_expiry || null,
      
//           price_effective_from:
//             formData.price_effective_from || null,
      
//           price_effective_to:
//             formData.price_effective_to || null,
      
//           last_purchase_date:
//             formData.last_purchase_date || null,
      
//         }
      
//         try {
      
//           await api.post("/pir/", payload)
      
//           onCreated()
      
//           onClose()
      
//         } catch (error) {
      
//           console.error(error)
      
//           alert("Failed to save PIR")
//         }
//       }

//     onCreated()
//     onClose()
//   }

//   // =====================================================
//   // UI
//   // =====================================================

//   return (

//     <div className="fixed inset-0 bg-black/40 flex justify-center items-start overflow-auto p-6 z-50">

//       <form
//         onSubmit={handleSubmit}
//         className="bg-white w-full max-w-5xl max-h-[95vh] overflow-y-auto rounded-2xl p-6 space-y-8"
//       >

//         <h2 className="text-2xl font-bold">
//           Add PIR
//         </h2>

//         {/* ================================================= */}
//         {/* BASIC */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Basic Info
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">PIR Code</label>
//               <input
//                 type="text"
//                 name="pir_code"
//                 value={formData.pir_code}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               />
//             </div>

//             <div>
//               <label className="font-medium">Product</label>
//               <select
//                 name="product_id"
//                 value={formData.product_id}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               >
//                 <option value="">Select Product</option>
//                 {products.map((product) => (
//                   <option key={product.id} value={product.id}>
//                     {product.product}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="font-medium">Vendor</label>
//               <select
//                 name="vendor_id"
//                 value={formData.vendor_id}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               >
//                 <option value="">Select Vendor</option>
//                 {vendors.map((vendor) => (
//                   <option key={vendor.id} value={vendor.id}>
//                     {vendor.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* VENDOR PRODUCT INFO */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Vendor Product Info
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Vendor Product Name</label>
//               <input
//                 type="text"
//                 name="vendor_product_name"
//                 value={formData.vendor_product_name}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Vendor Product Code</label>
//               <input
//                 type="text"
//                 name="vendor_product_code"
//                 value={formData.vendor_product_code}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* PURCHASE */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Purchase
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Purchase Price</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="purchase_price"
//                 value={formData.purchase_price}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               />
//             </div>

//             <div>
//               <label className="font-medium">Purchase UOM</label>
//               <select
//                 name="purchase_uom_id"
//                 value={formData.purchase_uom_id}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               >
//                 <option value="">Select UOM</option>
//                 {uoms.map((uom) => (
//                   <option key={uom.id} value={uom.id}>
//                     {uom.uom_name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="font-medium">Minimum Order Qty</label>
//               <input
//                 type="number"
//                 name="minimum_order_qty"
//                 value={formData.minimum_order_qty}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Lead Time Days</label>
//               <input
//                 type="number"
//                 name="lead_time_days"
//                 value={formData.lead_time_days}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">GST (%)</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="gst"
//                 value={formData.gst}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">CESS (%)</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="cess"
//                 value={formData.cess}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Discount (%)</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="discount_percent"
//                 value={formData.discount_percent}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Last Purchase Price</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="last_purchase_price"
//                 value={formData.last_purchase_price}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Average Purchase Price</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="average_purchase_price"
//                 value={formData.average_purchase_price}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Rate Contract No</label>
//               <input
//                 type="text"
//                 name="rate_contract_no"
//                 value={formData.rate_contract_no}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Price Effective From</label>
//               <input
//                 type="date"
//                 name="price_effective_from"
//                 value={formData.price_effective_from}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Price Effective To</label>
//               <input
//                 type="date"
//                 name="price_effective_to"
//                 value={formData.price_effective_to}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Last Purchase Date</label>
//               <input
//                 type="date"
//                 name="last_purchase_date"
//                 value={formData.last_purchase_date}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* PACKAGING */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Packaging
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Reorder Qty</label>
//               <input
//                 type="number"
//                 name="reorder_qty"
//                 value={formData.reorder_qty}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Inner Pack Qty</label>
//               <input
//                 type="number"
//                 name="inner_pack_qty"
//                 value={formData.inner_pack_qty}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Master Pack Qty</label>
//               <input
//                 type="number"
//                 name="master_pack_qty"
//                 value={formData.master_pack_qty}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* DELIVERY */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Delivery
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Delivery Location</label>
//               <input
//                 type="text"
//                 name="delivery_location"
//                 value={formData.delivery_location}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Transportation Mode</label>
//               <input
//                 type="text"
//                 name="transportation_mode"
//                 value={formData.transportation_mode}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//           <div className="flex items-center gap-2">
//             <input
//               type="checkbox"
//               name="unloading_required"
//               checked={formData.unloading_required}
//               onChange={handleChange}
//             />
//             <label>Unloading Required</label>
//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* PAYMENT */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Payment
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Payment Terms</label>
//               <input
//                 type="text"
//                 name="payment_terms"
//                 value={formData.payment_terms}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Credit Days</label>
//               <input
//                 type="number"
//                 name="credit_days"
//                 value={formData.credit_days}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Currency</label>
//               <input
//                 type="text"
//                 name="currency"
//                 value={formData.currency}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Agreement Expiry</label>
//               <input
//                 type="date"
//                 name="agreement_expiry"
//                 value={formData.agreement_expiry}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* QUALITY */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Quality
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Quality Grade</label>
//               <input
//                 type="text"
//                 name="quality_grade"
//                 value={formData.quality_grade}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//           <div className="flex flex-wrap gap-6">

//             <div className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="qc_required"
//                 checked={formData.qc_required}
//                 onChange={handleChange}
//               />
//               <label>QC Required</label>
//             </div>

//             <div className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="batch_required"
//                 checked={formData.batch_required}
//                 onChange={handleChange}
//               />
//               <label>Batch Required</label>
//             </div>

//             <div className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="expiry_required"
//                 checked={formData.expiry_required}
//                 onChange={handleChange}
//               />
//               <label>Expiry Required</label>
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* INVENTORY */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Inventory
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Shelf Life (days)</label>
//               <input
//                 type="number"
//                 name="shelf_life"
//                 value={formData.shelf_life}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Shelf Life Deduction Days</label>
//               <input
//                 type="number"
//                 name="shelf_life_deduction_days"
//                 value={formData.shelf_life_deduction_days}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Purchase Frequency</label>
//               <input
//                 type="text"
//                 name="purchase_frequency"
//                 value={formData.purchase_frequency}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//           <div className="flex flex-wrap gap-6">

//             <div className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="preferred_vendor"
//                 checked={formData.preferred_vendor}
//                 onChange={handleChange}
//               />
//               <label>Preferred Vendor</label>
//             </div>

//             <div className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="emergency_supplier"
//                 checked={formData.emergency_supplier}
//                 onChange={handleChange}
//               />
//               <label>Emergency Supplier</label>
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* REMARKS */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Remarks
//           </h3>

//           <textarea
//             name="remarks"
//             value={formData.remarks}
//             onChange={handleChange}
//             rows={3}
//             className="w-full border p-2 rounded"
//           />

//         </div>

//         {/* ================================================= */}
//         {/* STATUS */}
//         {/* ================================================= */}

//         <div className="flex items-center gap-2">
//           <input
//             type="checkbox"
//             name="status"
//             checked={formData.status}
//             onChange={handleChange}
//           />
//           <label>Active Status</label>
//         </div>

//         {/* ================================================= */}
//         {/* ACTIONS */}
//         {/* ================================================= */}

//         <div className="flex justify-end gap-4">

//           <button
//             type="button"
//             onClick={onClose}
//             className="border px-4 py-2 rounded"
//           >
//             Cancel
//           </button>

//           <button
//             type="submit"
//             className="bg-black text-white px-4 py-2 rounded"
//           >
//             Save PIR
//           </button>

//         </div>

//       </form>

//     </div>
//   )
// }














// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../../lib/api"

// interface Props {
//   onClose: () => void
//   onCreated: () => void
// }

// export default function AddPIRForm({
//   onClose,
//   onCreated
// }: Props) {

//   const [products, setProducts] = useState<any[]>([])
//   const [vendors, setVendors] = useState<any[]>([])
//   const [uoms, setUoms] = useState<any[]>([])

//   const [formData, setFormData] = useState({
//     pir_code: "",
//     product_id: "",
//     vendor_id: "",
//     purchase_price: "",
//     purchase_uom_id: "",
//     minimum_order_qty: 1,
//     lead_time_days: 0,
//     vendor_product_name: "",
//     vendor_product_code: "",
//     gst: 0,
//     cess: 0,
//     discount_percent: 0,
//     reorder_qty: 0,
//     inner_pack_qty: 0,
//     master_pack_qty: 0,
//     delivery_location: "",
//     transportation_mode: "",
//     payment_terms: "",
//     credit_days: 0,
//     currency: "INR",
//     quality_grade: "",
//     qc_required: false,
//     batch_required: false,
//     expiry_required: false,
//     shelf_life: 0,
//     shelf_life_deduction_days: 0,
//     preferred_vendor: false,
//     unloading_required: false,
//     emergency_supplier: false,
//     last_purchase_price: 0,
//     average_purchase_price: 0,
//     rate_contract_no: "",
//     agreement_expiry: "",
//     price_effective_from: "",
//     price_effective_to: "",
//     last_purchase_date: "",
//     purchase_frequency: "",
//     remarks: "",
//     status: true
//   })

//   // =====================================================
//   // FETCH DROPDOWNS
//   // =====================================================

//   useEffect(() => {
//     fetchProducts()
//     fetchVendors()
//     fetchUOMs()
//   }, [])

//   const fetchProducts = async () => {
//     const res = await api.get("/products/")
//     setProducts(res.data)
//   }

//   const fetchVendors = async () => {
//     const res = await api.get("/vendors/")
//     setVendors(res.data)
//   }

//   const fetchUOMs = async () => {
//     const res = await api.get("/uom/")
//     setUoms(res.data)
//   }

//   // =====================================================
//   // HANDLE CHANGE
//   // =====================================================

//   const handleChange = (e: any) => {
//     const { name, value, type, checked } = e.target
//     setFormData({
//       ...formData,
//       [name]: type === "checkbox" ? checked : value
//     })
//   }

//   // =====================================================
//   // SUBMIT
//   // =====================================================

//   const handleSubmit = async (e: any) => {

//     e.preventDefault()
//     console.log("SAVE CLICKED")

//     const payload = {

//       ...formData,

//       product_id:
//         Number(formData.product_id),

//       vendor_id:
//         Number(formData.vendor_id),

//       purchase_uom_id:
//         formData.purchase_uom_id
//           ? Number(formData.purchase_uom_id)
//           : null,

//       purchase_price:
//         Number(formData.purchase_price),

//       minimum_order_qty:
//         Number(formData.minimum_order_qty),

//       lead_time_days:
//         Number(formData.lead_time_days),

//       gst:
//         Number(formData.gst),

//       cess:
//         Number(formData.cess),

//       discount_percent:
//         Number(formData.discount_percent),

//       reorder_qty:
//         Number(formData.reorder_qty),

//       inner_pack_qty:
//         Number(formData.inner_pack_qty),

//       master_pack_qty:
//         Number(formData.master_pack_qty),

//       credit_days:
//         Number(formData.credit_days),

//       shelf_life:
//         Number(formData.shelf_life),

//       shelf_life_deduction_days:
//         Number(formData.shelf_life_deduction_days),

//       last_purchase_price:
//         Number(formData.last_purchase_price),

//       average_purchase_price:
//         Number(formData.average_purchase_price),

//       agreement_expiry:
//         formData.agreement_expiry || null,

//       price_effective_from:
//         formData.price_effective_from || null,

//       price_effective_to:
//         formData.price_effective_to || null,

//       last_purchase_date:
//         formData.last_purchase_date || null,
//     }

//     try {

//       await api.post("/pir/", payload)

//       onCreated()

//       onClose()

//     } catch (error) {

//       console.error(error)

//       alert("Failed to save PIR")
//     }
//   }

//   // =====================================================
//   // UI
//   // =====================================================

//   return (

//     <div className="fixed inset-0 bg-black/40 flex justify-center items-start overflow-auto p-6 z-50">

//       <form
//         onSubmit={handleSubmit}
//         className="bg-white w-full max-w-5xl max-h-[95vh] overflow-y-auto rounded-2xl p-6 space-y-8"
//       >

//         <h2 className="text-2xl font-bold">
//           Add PIR
//         </h2>

//         {/* ================================================= */}
//         {/* BASIC */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Basic Info
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">PIR Code</label>
//               <input
//                 type="text"
//                 name="pir_code"
//                 value={formData.pir_code}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               />
//             </div>

//             <div>
//               <label className="font-medium">Product</label>
//               <select
//                 name="product_id"
//                 value={formData.product_id}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               >
//                 <option value="">Select Product</option>
//                 {products.map((product) => (
//                   <option key={product.id} value={product.id}>
//                     {product.product}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="font-medium">Vendor</label>
//               <select
//                 name="vendor_id"
//                 value={formData.vendor_id}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               >
//                 <option value="">Select Vendor</option>
//                 {vendors.map((vendor) => (
//                   <option key={vendor.id} value={vendor.id}>
//                     {vendor.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* VENDOR PRODUCT INFO */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Vendor Product Info
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Vendor Product Name</label>
//               <input
//                 type="text"
//                 name="vendor_product_name"
//                 value={formData.vendor_product_name}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Vendor Product Code</label>
//               <input
//                 type="text"
//                 name="vendor_product_code"
//                 value={formData.vendor_product_code}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* PURCHASE */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Purchase
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Purchase Price</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="purchase_price"
//                 value={formData.purchase_price}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               />
//             </div>

//             <div>
//               <label className="font-medium">Purchase UOM</label>
//               <select
//                 name="purchase_uom_id"
//                 value={formData.purchase_uom_id}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               >
//                 <option value="">Select UOM</option>
//                 {uoms.map((uom) => (
//                   <option key={uom.id} value={uom.id}>
//                     {uom.uom_name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="font-medium">Minimum Order Qty</label>
//               <input
//                 type="number"
//                 name="minimum_order_qty"
//                 value={formData.minimum_order_qty}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Lead Time Days</label>
//               <input
//                 type="number"
//                 name="lead_time_days"
//                 value={formData.lead_time_days}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">GST (%)</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="gst"
//                 value={formData.gst}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">CESS (%)</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="cess"
//                 value={formData.cess}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Discount (%)</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="discount_percent"
//                 value={formData.discount_percent}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Last Purchase Price</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="last_purchase_price"
//                 value={formData.last_purchase_price}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Average Purchase Price</label>
//               <input
//                 type="number"
//                 step="0.01"
//                 name="average_purchase_price"
//                 value={formData.average_purchase_price}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Rate Contract No</label>
//               <input
//                 type="text"
//                 name="rate_contract_no"
//                 value={formData.rate_contract_no}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Price Effective From</label>
//               <input
//                 type="date"
//                 name="price_effective_from"
//                 value={formData.price_effective_from}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Price Effective To</label>
//               <input
//                 type="date"
//                 name="price_effective_to"
//                 value={formData.price_effective_to}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Last Purchase Date</label>
//               <input
//                 type="date"
//                 name="last_purchase_date"
//                 value={formData.last_purchase_date}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* PACKAGING */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Packaging
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Reorder Qty</label>
//               <input
//                 type="number"
//                 name="reorder_qty"
//                 value={formData.reorder_qty}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Inner Pack Qty</label>
//               <input
//                 type="number"
//                 name="inner_pack_qty"
//                 value={formData.inner_pack_qty}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Master Pack Qty</label>
//               <input
//                 type="number"
//                 name="master_pack_qty"
//                 value={formData.master_pack_qty}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* DELIVERY */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Delivery
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Delivery Location</label>
//               <input
//                 type="text"
//                 name="delivery_location"
//                 value={formData.delivery_location}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Transportation Mode</label>
//               <input
//                 type="text"
//                 name="transportation_mode"
//                 value={formData.transportation_mode}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//           <div className="flex items-center gap-2">
//             <input
//               type="checkbox"
//               name="unloading_required"
//               checked={formData.unloading_required}
//               onChange={handleChange}
//             />
//             <label>Unloading Required</label>
//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* PAYMENT */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Payment
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Payment Terms</label>
//               <input
//                 type="text"
//                 name="payment_terms"
//                 value={formData.payment_terms}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Credit Days</label>
//               <input
//                 type="number"
//                 name="credit_days"
//                 value={formData.credit_days}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Currency</label>
//               <input
//                 type="text"
//                 name="currency"
//                 value={formData.currency}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Agreement Expiry</label>
//               <input
//                 type="date"
//                 name="agreement_expiry"
//                 value={formData.agreement_expiry}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* QUALITY */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Quality
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Quality Grade</label>
//               <input
//                 type="text"
//                 name="quality_grade"
//                 value={formData.quality_grade}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//           <div className="flex flex-wrap gap-6">

//             <div className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="qc_required"
//                 checked={formData.qc_required}
//                 onChange={handleChange}
//               />
//               <label>QC Required</label>
//             </div>

//             <div className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="batch_required"
//                 checked={formData.batch_required}
//                 onChange={handleChange}
//               />
//               <label>Batch Required</label>
//             </div>

//             <div className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="expiry_required"
//                 checked={formData.expiry_required}
//                 onChange={handleChange}
//               />
//               <label>Expiry Required</label>
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* INVENTORY */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Inventory
//           </h3>

//           <div className="grid grid-cols-2 gap-4">

//             <div>
//               <label className="font-medium">Shelf Life (days)</label>
//               <input
//                 type="number"
//                 name="shelf_life"
//                 value={formData.shelf_life}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Shelf Life Deduction Days</label>
//               <input
//                 type="number"
//                 name="shelf_life_deduction_days"
//                 value={formData.shelf_life_deduction_days}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="font-medium">Purchase Frequency</label>
//               <input
//                 type="text"
//                 name="purchase_frequency"
//                 value={formData.purchase_frequency}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//           </div>

//           <div className="flex flex-wrap gap-6">

//             <div className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="preferred_vendor"
//                 checked={formData.preferred_vendor}
//                 onChange={handleChange}
//               />
//               <label>Preferred Vendor</label>
//             </div>

//             <div className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="emergency_supplier"
//                 checked={formData.emergency_supplier}
//                 onChange={handleChange}
//               />
//               <label>Emergency Supplier</label>
//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* REMARKS */}
//         {/* ================================================= */}

//         <div className="border rounded-xl p-5 space-y-4">

//           <h3 className="font-semibold text-lg">
//             Remarks
//           </h3>

//           <textarea
//             name="remarks"
//             value={formData.remarks}
//             onChange={handleChange}
//             rows={3}
//             className="w-full border p-2 rounded"
//           />

//         </div>

//         {/* ================================================= */}
//         {/* STATUS */}
//         {/* ================================================= */}

//         <div className="flex items-center gap-2">
//           <input
//             type="checkbox"
//             name="status"
//             checked={formData.status}
//             onChange={handleChange}
//           />
//           <label>Active Status</label>
//         </div>

//         {/* ================================================= */}
//         {/* ACTIONS */}
//         {/* ================================================= */}

//         <div className="flex justify-end gap-4">

//           <button
//             type="button"
//             onClick={onClose}
//             className="border px-4 py-2 rounded"
//           >
//             Cancel
//           </button>

//           <button
//             type="submit"
//             className="bg-black text-white px-4 py-2 rounded"
//           >
//             Save PIR
//           </button>

//         </div>

//       </form>

//     </div>
//   )
// }








"use client"

import { useEffect, useState } from "react"
import { api } from "../../lib/api"

interface Props {
  onClose: () => void
  onCreated: () => void
}

export default function AddPIRForm({
  onClose,
  onCreated
}: Props) {

  const [products, setProducts] = useState<any[]>([])
  const [vendors, setVendors] = useState<any[]>([])
  const [uoms, setUoms] = useState<any[]>([])

  // CHANGE 1 — generated code state
  const [generatedCode, setGeneratedCode] = useState("")

  const [formData, setFormData] = useState({
    // CHANGE 2 — pir_code removed from formData
    product_id: "",
    vendor_id: "",
    purchase_price: "",
    purchase_uom_id: "",
    minimum_order_qty: 1,
    lead_time_days: 0,
    vendor_product_name: "",
    vendor_product_code: "",
    gst: 0,
    cess: 0,
    discount_percent: 0,
    reorder_qty: 0,
    inner_pack_qty: 0,
    master_pack_qty: 0,
    delivery_location: "",
    transportation_mode: "",
    payment_terms: "",
    credit_days: 0,
    currency: "INR",
    quality_grade: "",
    qc_required: false,
    batch_required: false,
    expiry_required: false,
    shelf_life: 0,
    shelf_life_deduction_days: 0,
    preferred_vendor: false,
    unloading_required: false,
    emergency_supplier: false,
    last_purchase_price: 0,
    average_purchase_price: 0,
    rate_contract_no: "",
    agreement_expiry: "",
    price_effective_from: "",
    price_effective_to: "",
    last_purchase_date: "",
    purchase_frequency: "",
    remarks: "",
    status: true
  })

  // =====================================================
  // FETCH DROPDOWNS
  // =====================================================

  // CHANGE 4 — generatePIRCode() added to useEffect
  useEffect(() => {

    fetchProducts()

    fetchVendors()

    fetchUOMs()

    generatePIRCode()

  }, [])

  const fetchProducts = async () => {
    const res = await api.get("/products/")
    setProducts(res.data)
  }

  const fetchVendors = async () => {
    const res = await api.get("/vendors/")
    setVendors(res.data)
  }

  const fetchUOMs = async () => {
    const res = await api.get("/uom/")
    setUoms(res.data)
  }

  // CHANGE 3 — generatePIRCode function
  const generatePIRCode = async () => {

    try {

      const res = await api.get("/pir/")

      const pirList = res.data || []

      if (pirList.length > 0) {

        const latest = pirList[0]

        const lastNumber = Number(

          latest.pir_code.replace(
            "PIR-",
            ""
          )
        )

        setGeneratedCode(
          `PIR-${lastNumber + 1}`
        )

      } else {

        setGeneratedCode(
          "PIR-100000"
        )
      }

    } catch {

      setGeneratedCode(
        "PIR-100000"
      )
    }
  }

  // =====================================================
  // HANDLE CHANGE
  // =====================================================

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    })
  }

  // =====================================================
  // SUBMIT
  // =====================================================

  const handleSubmit = async (e: any) => {

    e.preventDefault()
    console.log("SAVE CLICKED")

    const payload = {

      ...formData,

      product_id:
        Number(formData.product_id),

      vendor_id:
        Number(formData.vendor_id),

      purchase_uom_id:
        formData.purchase_uom_id
          ? Number(formData.purchase_uom_id)
          : null,

      purchase_price:
        Number(formData.purchase_price),

      minimum_order_qty:
        Number(formData.minimum_order_qty),

      lead_time_days:
        Number(formData.lead_time_days),

      gst:
        Number(formData.gst),

      cess:
        Number(formData.cess),

      discount_percent:
        Number(formData.discount_percent),

      reorder_qty:
        Number(formData.reorder_qty),

      inner_pack_qty:
        Number(formData.inner_pack_qty),

      master_pack_qty:
        Number(formData.master_pack_qty),

      credit_days:
        Number(formData.credit_days),

      shelf_life:
        Number(formData.shelf_life),

      shelf_life_deduction_days:
        Number(formData.shelf_life_deduction_days),

      last_purchase_price:
        Number(formData.last_purchase_price),

      average_purchase_price:
        Number(formData.average_purchase_price),

      agreement_expiry:
        formData.agreement_expiry || null,

      price_effective_from:
        formData.price_effective_from || null,

      price_effective_to:
        formData.price_effective_to || null,

      last_purchase_date:
        formData.last_purchase_date || null,
    }

    try {

      await api.post("/pir/", payload)

      onCreated()

      onClose()

    } catch (error) {

      console.error(error)

      alert("Failed to save PIR")
    }
  }

  // =====================================================
  // UI
  // =====================================================

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-start overflow-auto p-6 z-50">

      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-5xl max-h-[95vh] overflow-y-auto rounded-2xl p-6 space-y-8"
      >

        <h2 className="text-2xl font-bold">
          Add PIR
        </h2>

        {/* ================================================= */}
        {/* BASIC */}
        {/* ================================================= */}

        <div className="border rounded-xl p-5 space-y-4">

          <h3 className="font-semibold text-lg">
            Basic Info
          </h3>

          <div className="grid grid-cols-2 gap-4">

            {/* CHANGE 5 — PIR Code replaced with read-only generated code display */}
            <div>

              <label className="font-medium">
                PIR Code
              </label>

              <input
                type="text"
                value={generatedCode}
                readOnly
                className="
                  w-full
                  border
                  p-2
                  rounded
                  bg-gray-100
                  text-gray-600
                  cursor-not-allowed
                "
              />

            </div>

            <div>
              <label className="font-medium">Product</label>
              <select
                name="product_id"
                value={formData.product_id}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              >
                <option value="">Select Product</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.product}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-medium">Vendor</label>
              <select
                name="vendor_id"
                value={formData.vendor_id}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              >
                <option value="">Select Vendor</option>
                {vendors.map((vendor) => (
                  <option key={vendor.id} value={vendor.id}>
                    {vendor.name}
                  </option>
                ))}
              </select>
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* VENDOR PRODUCT INFO */}
        {/* ================================================= */}

        <div className="border rounded-xl p-5 space-y-4">

          <h3 className="font-semibold text-lg">
            Vendor Product Info
          </h3>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="font-medium">Vendor Product Name</label>
              <input
                type="text"
                name="vendor_product_name"
                value={formData.vendor_product_name}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Vendor Product Code</label>
              <input
                type="text"
                name="vendor_product_code"
                value={formData.vendor_product_code}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* PURCHASE */}
        {/* ================================================= */}

        <div className="border rounded-xl p-5 space-y-4">

          <h3 className="font-semibold text-lg">
            Purchase
          </h3>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="font-medium">Purchase Price</label>
              <input
                type="number"
                step="0.01"
                name="purchase_price"
                value={formData.purchase_price}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />
            </div>

            <div>
              <label className="font-medium">Purchase UOM</label>
              <select
                name="purchase_uom_id"
                value={formData.purchase_uom_id}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              >
                <option value="">Select UOM</option>
                {uoms.map((uom) => (
                  <option key={uom.id} value={uom.id}>
                    {uom.uom_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-medium">Minimum Order Qty</label>
              <input
                type="number"
                name="minimum_order_qty"
                value={formData.minimum_order_qty}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Lead Time Days</label>
              <input
                type="number"
                name="lead_time_days"
                value={formData.lead_time_days}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">GST (%)</label>
              <input
                type="number"
                step="0.01"
                name="gst"
                value={formData.gst}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">CESS (%)</label>
              <input
                type="number"
                step="0.01"
                name="cess"
                value={formData.cess}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Discount (%)</label>
              <input
                type="number"
                step="0.01"
                name="discount_percent"
                value={formData.discount_percent}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Last Purchase Price</label>
              <input
                type="number"
                step="0.01"
                name="last_purchase_price"
                value={formData.last_purchase_price}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Average Purchase Price</label>
              <input
                type="number"
                step="0.01"
                name="average_purchase_price"
                value={formData.average_purchase_price}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Rate Contract No</label>
              <input
                type="text"
                name="rate_contract_no"
                value={formData.rate_contract_no}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Price Effective From</label>
              <input
                type="date"
                name="price_effective_from"
                value={formData.price_effective_from}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Price Effective To</label>
              <input
                type="date"
                name="price_effective_to"
                value={formData.price_effective_to}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Last Purchase Date</label>
              <input
                type="date"
                name="last_purchase_date"
                value={formData.last_purchase_date}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* PACKAGING */}
        {/* ================================================= */}

        <div className="border rounded-xl p-5 space-y-4">

          <h3 className="font-semibold text-lg">
            Packaging
          </h3>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="font-medium">Reorder Qty</label>
              <input
                type="number"
                name="reorder_qty"
                value={formData.reorder_qty}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Inner Pack Qty</label>
              <input
                type="number"
                name="inner_pack_qty"
                value={formData.inner_pack_qty}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Master Pack Qty</label>
              <input
                type="number"
                name="master_pack_qty"
                value={formData.master_pack_qty}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* DELIVERY */}
        {/* ================================================= */}

        <div className="border rounded-xl p-5 space-y-4">

          <h3 className="font-semibold text-lg">
            Delivery
          </h3>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="font-medium">Delivery Location</label>
              <input
                type="text"
                name="delivery_location"
                value={formData.delivery_location}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Transportation Mode</label>
              <input
                type="text"
                name="transportation_mode"
                value={formData.transportation_mode}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="unloading_required"
              checked={formData.unloading_required}
              onChange={handleChange}
            />
            <label>Unloading Required</label>
          </div>

        </div>

        {/* ================================================= */}
        {/* PAYMENT */}
        {/* ================================================= */}

        <div className="border rounded-xl p-5 space-y-4">

          <h3 className="font-semibold text-lg">
            Payment
          </h3>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="font-medium">Payment Terms</label>
              <input
                type="text"
                name="payment_terms"
                value={formData.payment_terms}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Credit Days</label>
              <input
                type="number"
                name="credit_days"
                value={formData.credit_days}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Currency</label>
              <input
                type="text"
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Agreement Expiry</label>
              <input
                type="date"
                name="agreement_expiry"
                value={formData.agreement_expiry}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* QUALITY */}
        {/* ================================================= */}

        <div className="border rounded-xl p-5 space-y-4">

          <h3 className="font-semibold text-lg">
            Quality
          </h3>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="font-medium">Quality Grade</label>
              <input
                type="text"
                name="quality_grade"
                value={formData.quality_grade}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

          </div>

          <div className="flex flex-wrap gap-6">

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="qc_required"
                checked={formData.qc_required}
                onChange={handleChange}
              />
              <label>QC Required</label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="batch_required"
                checked={formData.batch_required}
                onChange={handleChange}
              />
              <label>Batch Required</label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="expiry_required"
                checked={formData.expiry_required}
                onChange={handleChange}
              />
              <label>Expiry Required</label>
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* INVENTORY */}
        {/* ================================================= */}

        <div className="border rounded-xl p-5 space-y-4">

          <h3 className="font-semibold text-lg">
            Inventory
          </h3>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="font-medium">Shelf Life (days)</label>
              <input
                type="number"
                name="shelf_life"
                value={formData.shelf_life}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Shelf Life Deduction Days</label>
              <input
                type="number"
                name="shelf_life_deduction_days"
                value={formData.shelf_life_deduction_days}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="font-medium">Purchase Frequency</label>
              <input
                type="text"
                name="purchase_frequency"
                value={formData.purchase_frequency}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

          </div>

          <div className="flex flex-wrap gap-6">

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="preferred_vendor"
                checked={formData.preferred_vendor}
                onChange={handleChange}
              />
              <label>Preferred Vendor</label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="emergency_supplier"
                checked={formData.emergency_supplier}
                onChange={handleChange}
              />
              <label>Emergency Supplier</label>
            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* REMARKS */}
        {/* ================================================= */}

        <div className="border rounded-xl p-5 space-y-4">

          <h3 className="font-semibold text-lg">
            Remarks
          </h3>

          <textarea
            name="remarks"
            value={formData.remarks}
            onChange={handleChange}
            rows={3}
            className="w-full border p-2 rounded"
          />

        </div>

        {/* ================================================= */}
        {/* STATUS */}
        {/* ================================================= */}

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="status"
            checked={formData.status}
            onChange={handleChange}
          />
          <label>Active Status</label>
        </div>

        {/* ================================================= */}
        {/* ACTIONS */}
        {/* ================================================= */}

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={onClose}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="bg-black text-white px-4 py-2 rounded"
          >
            Save PIR
          </button>

        </div>

      </form>

    </div>
  )
}