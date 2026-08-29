// // import { useState } from "react"
// // import { api } from "../lib/api"

// // interface Props {
// //   customer: any
// //   onClose: () => void
// //   onUpdated: () => void
// // }

// // export default function EditCustomerForm({
// //   customer,
// //   onClose,
// //   onUpdated,
// // }: Props) {
// //   const [form, setForm] = useState({
// //     name: customer.name || "",
// //     short_name: customer.short_name || "",
// //     owner_name: customer.owner_name || "",
// //     phone: customer.phone || "",

// //     address: customer.address || "",
// //     city: customer.city || "",
// //     state: customer.state || "",
// //     country: customer.country || "",
// //     pincode: customer.pincode || "",

// //     customer_type: customer.customer_type || "",
// //     beat: customer.beat || "",

// //     latitude: customer.latitude || 0,
// //     longitude: customer.longitude || 0,

// //     credit_limit: customer.credit_limit || 0,
// //     outstanding_amount: customer.outstanding_amount || 0,
// //     demand_level: customer.demand_level || "LOW",
// //   })

// //   const [loading, setLoading] = useState(false)
// //   const [error, setError] = useState("")
// //   const [beats, setBeats] = useState<any[]>([])

  
// //   const handleChange = (e: any) => {
// //     const { name, value } = e.target
// //     setForm({ ...form, [name]: value })
// //   }

// //   const handleSubmit = async (e: any) => {
// //     e.preventDefault()
// //     setLoading(true)
// //     setError("")

// //     try {
// //       await api.put(`/customers/${customer.id}`, {
// //         ...form,
// //         latitude: Number(form.latitude),
// //         longitude: Number(form.longitude),
// //         credit_limit: Number(form.credit_limit),
// //         outstanding_amount: Number(form.outstanding_amount),
// //       })

// //       onUpdated()
// //       onClose()
// //     } catch (err: any) {
// //       setError(err?.response?.data?.detail || "Update failed")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   return (
// //     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
// //       <form
// //         onSubmit={handleSubmit}
// //         className="bg-white w-[900px] max-h-[90vh] overflow-y-auto rounded-xl p-6"
// //       >
// //         <h2 className="text-2xl font-bold text-indigo-700 mb-6">
// //           Edit Customer
// //         </h2>

// //         {error && <p className="text-red-600 mb-4">{error}</p>}

// //         {/* BASIC DETAILS */}
// //         <Section title="Basic Details">
// //           <Field label="Customer Name *">
// //             <input name="name" value={form.name} onChange={handleChange} className="input" required />
// //           </Field>
// //           <Field label="Short Name">
// //             <input name="short_name" value={form.short_name} onChange={handleChange} className="input" />
// //           </Field>
// //           <Field label="Owner Name">
// //             <input name="owner_name" value={form.owner_name} onChange={handleChange} className="input" />
// //           </Field>
// //           <Field label="Phone Number">
// //             <input name="phone" value={form.phone} onChange={handleChange} className="input" />
// //           </Field>
// //         </Section>

// //         {/* ADDRESS */}
// //         <Section title="Address Details">
// //           <Field label="Address" full>
// //             <input name="address" value={form.address} onChange={handleChange} className="input" />
// //           </Field>
// //           <Field label="City">
// //             <input name="city" value={form.city} onChange={handleChange} className="input" />
// //           </Field>
// //           <Field label="State">
// //             <input name="state" value={form.state} onChange={handleChange} className="input" />
// //           </Field>
// //           <Field label="Country">
// //             <input name="country" value={form.country} onChange={handleChange} className="input" />
// //           </Field>
// //           <Field label="Pincode">
// //             <input name="pincode" value={form.pincode} onChange={handleChange} className="input" />
// //           </Field>
// //         </Section>

// //         {/* BUSINESS */}
// //         <Section title="Business Details">
// //           <Field label="Customer Type">
// //             <input name="customer_type" value={form.customer_type} onChange={handleChange} className="input" />
// //           </Field>
// //           <Field label="Beat / Route">
// //             <input name="beat" value={form.beat} onChange={handleChange} className="input" />
// //           </Field>
// //           <Field label="Demand Level">
// //             <select name="demand_level" value={form.demand_level} onChange={handleChange} className="input">
// //               <option value="LOW">LOW</option>
// //               <option value="MEDIUM">MEDIUM</option>
// //               <option value="HIGH">HIGH</option>
// //             </select>
// //           </Field>
// //         </Section>

// //         {/* LOCATION */}
// //         <Section title="Location">
// //           <Field label="Latitude">
// //             <input type="number" name="latitude" value={form.latitude} onChange={handleChange} className="input" />
// //           </Field>
// //           <Field label="Longitude">
// //             <input type="number" name="longitude" value={form.longitude} onChange={handleChange} className="input" />
// //           </Field>
// //         </Section>

// //         {/* FINANCE */}
// //         <Section title="Financial Details">
// //           <Field label="Credit Limit">
// //             <input type="number" name="credit_limit" value={form.credit_limit} onChange={handleChange} className="input" />
// //           </Field>
// //           <Field label="Outstanding Amount">
// //             <input type="number" name="outstanding_amount" value={form.outstanding_amount} onChange={handleChange} className="input" />
// //           </Field>
// //         </Section>

// //         {/* ACTIONS */}
// //         <div className="flex justify-end gap-4 mt-6">
// //           <button type="button" onClick={onClose} className="border px-4 py-2 rounded">
// //             Cancel
// //           </button>
// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="bg-indigo-600 text-white px-6 py-2 rounded"
// //           >
// //             {loading ? "Saving..." : "Update Customer"}
// //           </button>
// //         </div>
// //       </form>
// //     </div>
// //   )
// // }

// // /* ================= UI HELPERS ================= */

// // function Section({ title, children }: any) {
// //   return (
// //     <div className="mb-6">
// //       <h3 className="font-semibold text-gray-700 mb-3">{title}</h3>
// //       <div className="grid grid-cols-2 gap-4">{children}</div>
// //     </div>
// //   )
// // }

// // function Field({ label, children, full = false }: any) {
// //   return (
// //     <div className={full ? "col-span-2" : ""}>
// //       <label className="text-sm text-gray-600 mb-1 block">
// //         {label}
// //       </label>
// //       {children}
// //     </div>
// //   )
// // }













// import { useState, useEffect } from "react"
// import { api } from "../lib/api"

// interface Props {
//   customer: any
//   onClose: () => void
//   onUpdated: () => void
// }

// export default function EditCustomerForm({
//   customer,
//   onClose,
//   onUpdated,
// }: Props) {

//   const [beats, setBeats] = useState<any[]>([])
//   const [paymentTerms, setPaymentTerms] = useState<any[]>([]) // ✅ FIXED (was missing)

//   const [form, setForm] = useState({
//     name: customer?.name || "",
//     short_name: customer?.short_name || "",
//     owner_name: customer?.owner_name || "",
//     phone: customer?.phone || "",

//     address: customer?.address || "",
//     city: customer?.city || "",
//     state: customer?.state || "",
//     country: customer?.country || "",
//     pincode: customer?.pincode || "",

//     customer_type: customer?.customer_type || "",

//     beat: customer?.beat || "",

//     beat_id: customer?.beat_id ?? "",
//     payment_term_id: customer?.payment_term_id ?? "",

//     latitude: customer?.latitude || 0,
//     longitude: customer?.longitude || 0,

//     credit_limit: customer?.credit_limit || 0,
//     outstanding_amount: customer?.outstanding_amount || 0,
//     demand_level: customer?.demand_level || "LOW",
//   })

//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState("")

//   /* ================= LOAD BEATS + PAYMENT TERMS ================= */

//   useEffect(() => {
//     api.get("/beats/")
//       .then(res => setBeats(res.data || []))
//       .catch(() => setBeats([]))

//     api.get("/payment-terms/")
//       .then(res => setPaymentTerms(res.data || []))
//       .catch(() => setPaymentTerms([]))
//   }, [])

//   const handleChange = (e: any) => {
//     const { name, value } = e.target
//     setForm({ ...form, [name]: value })
//   }

//   const handleSubmit = async (e: any) => {
//     e.preventDefault()
//     setLoading(true)
//     setError("")

//     try {
//       await api.put(`/customers/${customer.id}`, {
//         ...form,
//         beat_id: form.beat_id ? Number(form.beat_id) : null,
//         payment_term_id: form.payment_term_id ? Number(form.payment_term_id) : null,
//         latitude: Number(form.latitude),
//         longitude: Number(form.longitude),
//         credit_limit: Number(form.credit_limit),
//         outstanding_amount: Number(form.outstanding_amount),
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
//         <h2 className="text-2xl font-bold text-indigo-700 mb-6">
//           Edit Customer
//         </h2>

//         {error && <p className="text-red-600 mb-4">{error}</p>}

//         {/* BASIC DETAILS */}
//         <Section title="Basic Details">
//           <Field label="Customer Name *">
//             <input name="name" value={form.name} onChange={handleChange} className="input" required />
//           </Field>
//           <Field label="Short Name">
//             <input name="short_name" value={form.short_name} onChange={handleChange} className="input" />
//           </Field>
//           <Field label="Owner Name">
//             <input name="owner_name" value={form.owner_name} onChange={handleChange} className="input" />
//           </Field>
//           <Field label="Phone Number">
//             <input name="phone" value={form.phone} onChange={handleChange} className="input" />
//           </Field>
//         </Section>

//         {/* ADDRESS */}
//         <Section title="Address Details">
//           <Field label="Address" full>
//             <input name="address" value={form.address} onChange={handleChange} className="input" />
//           </Field>
//           <Field label="City">
//             <input name="city" value={form.city} onChange={handleChange} className="input" />
//           </Field>
//           <Field label="State">
//             <input name="state" value={form.state} onChange={handleChange} className="input" />
//           </Field>
//           <Field label="Country">
//             <input name="country" value={form.country} onChange={handleChange} className="input" />
//           </Field>
//           <Field label="Pincode">
//             <input name="pincode" value={form.pincode} onChange={handleChange} className="input" />
//           </Field>
//         </Section>

//         {/* BUSINESS */}
//         <Section title="Business Details">

//           <Field label="Customer Type">
//             <input name="customer_type" value={form.customer_type} onChange={handleChange} className="input" />
//           </Field>

//           {/* BEAT DROPDOWN */}
//           <Field label="Beat / Route">
//             <select
//               name="beat_id"
//               value={form.beat_id}
//               onChange={(e) =>
//                 setForm({
//                   ...form,
//                   beat_id: e.target.value,
//                 })
//               }
//               className="input"
//             >
//               <option value="">Select Beat</option>
//               {beats.map((b) => (
//                 <option key={b.id} value={b.id}>
//                   {b.beat_name}
//                 </option>
//               ))}
//             </select>
//           </Field>

//           {/* PAYMENT TERM DROPDOWN */}
//           <Field label="Payment Term">
//             <select
//               name="payment_term_id"
//               value={form.payment_term_id}
//               onChange={handleChange}
//               className="input"
//             >
//               <option value="">Select Payment Term</option>
//               {paymentTerms.map(pt => (
//                 <option key={pt.id} value={pt.id}>
//                   {pt.term_name} ({pt.days} days)
//                 </option>
//               ))}
//             </select>
//           </Field>

//           <Field label="Demand Level">
//             <select
//               name="demand_level"
//               value={form.demand_level}
//               onChange={handleChange}
//               className="input"
//             >
//               <option value="LOW">LOW</option>
//               <option value="MEDIUM">MEDIUM</option>
//               <option value="HIGH">HIGH</option>
//             </select>
//           </Field>
//         </Section>

//         {/* LOCATION */}
//         <Section title="Location">
//           <Field label="Latitude">
//             <input type="number" name="latitude" value={form.latitude} onChange={handleChange} className="input" />
//           </Field>
//           <Field label="Longitude">
//             <input type="number" name="longitude" value={form.longitude} onChange={handleChange} className="input" />
//           </Field>
//         </Section>

//         {/* FINANCE */}
//         <Section title="Financial Details">
//           <Field label="Credit Limit">
//             <input type="number" name="credit_limit" value={form.credit_limit} onChange={handleChange} className="input" />
//           </Field>
//           <Field label="Outstanding Amount">
//             <input type="number" name="outstanding_amount" value={form.outstanding_amount} onChange={handleChange} className="input" />
//           </Field>
//         </Section>

//         {/* ACTIONS */}
//         <div className="flex justify-end gap-4 mt-6">
//           <button type="button" onClick={onClose} className="border px-4 py-2 rounded">
//             Cancel
//           </button>
//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-indigo-600 text-white px-6 py-2 rounded"
//           >
//             {loading ? "Saving..." : "Update Customer"}
//           </button>
//         </div>

//       </form>
//     </div>
//   )
// }

// /* ================= UI HELPERS ================= */

// function Section({ title, children }: any) {
//   return (
//     <div className="mb-6">
//       <h3 className="font-semibold text-gray-700 mb-3">{title}</h3>
//       <div className="grid grid-cols-2 gap-4">{children}</div>
//     </div>
//   )
// }

// function Field({ label, children, full = false }: any) {
//   return (
//     <div className={full ? "col-span-2" : ""}>
//       <label className="text-sm text-gray-600 mb-1 block">
//         {label}
//       </label>
//       {children}
//     </div>
//   )
// }




// updated customer 
import { useEffect, useState } from "react"
import { api } from "../lib/api"

interface Props {
  customer: any
  onClose: () => void
  onUpdated: () => void
}

interface Beat {
  id: number
  beat_name: string
}

interface PaymentTerm {
  id: number
  term_name?: string
  name?: string
  days: number
}

export default function EditCustomerForm({
  customer,
  onClose,
  onUpdated,
}: Props) {

  const [beats, setBeats] = useState<Beat[]>([])
  const [paymentTerms, setPaymentTerms] = useState<PaymentTerm[]>([])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const [form, setForm] = useState({
    /* =====================================================
       BASIC
    ===================================================== */

    name: customer?.name || "",
    short_name: customer?.short_name || "",
    owner_name: customer?.owner_name || "",
    phone: customer?.phone || "",
    alternate_phone: customer?.alternate_phone || "",
    email: customer?.email || "",

    /* =====================================================
       CONTACT
    ===================================================== */

    contact_person: customer?.contact_person || "",
    contact_person_phone:
      customer?.contact_person_phone || "",

    whatsapp_number:
      customer?.whatsapp_number || "",

    /* =====================================================
       ADDRESS
    ===================================================== */

    address: customer?.address || "",
    city: customer?.city || "",
    state: customer?.state || "",
    country: customer?.country || "India",
    pincode: customer?.pincode || "",

    /* =====================================================
       BILLING ADDRESS
    ===================================================== */

    billing_address:
      customer?.billing_address || "",

    billing_city:
      customer?.billing_city || "",

    billing_state:
      customer?.billing_state || "",

    billing_pincode:
      customer?.billing_pincode || "",

    /* =====================================================
       SHIPPING ADDRESS
    ===================================================== */

    shipping_address:
      customer?.shipping_address || "",

    shipping_city:
      customer?.shipping_city || "",

    shipping_state:
      customer?.shipping_state || "",

    shipping_pincode:
      customer?.shipping_pincode || "",

    /* =====================================================
       CUSTOMER CLASSIFICATION
    ===================================================== */

    customer_type:
      customer?.customer_type || "",

    customer_category:
      customer?.customer_category || "",

    channel_type:
      customer?.channel_type || "",

    customer_group:
      customer?.customer_group || "",

    customer_segment:
      customer?.customer_segment || "",

    /* =====================================================
       TAX
    ===================================================== */

    gst: customer?.gst || "",

    gst_number:
      customer?.gst_number || "",

    pan_number:
      customer?.pan_number || "",

    gst_type:
      customer?.gst_type || "",

    tax_state_code:
      customer?.tax_state_code || "",

    /* =====================================================
       BEAT
    ===================================================== */

    beat_id:
      customer?.beat_id ?? "",

    beat:
      typeof customer?.beat === "string"
        ? customer.beat
        : "",

    /* =====================================================
       PAYMENT
    ===================================================== */

    payment_term_id:
      customer?.payment_term_id ?? "",

    /* =====================================================
       LOCATION
    ===================================================== */

    latitude:
      customer?.latitude ?? 0,

    longitude:
      customer?.longitude ?? 0,

    /* =====================================================
       FINANCE
    ===================================================== */

    credit_limit:
      customer?.credit_limit ?? 0,

    outstanding_amount:
      customer?.outstanding_amount ?? 0,

    opening_balance:
      customer?.opening_balance ?? 0,

    opening_balance_type:
      customer?.opening_balance_type || "DEBIT",

    credit_days:
      customer?.credit_days ?? 0,

    discount_percent:
      customer?.discount_percent ?? 0,

    special_discount_percent:
      customer?.special_discount_percent ?? 0,

    billing_cycle:
      customer?.billing_cycle || "",

    price_list_id:
      customer?.price_list_id ?? null,

    /* =====================================================
       INTELLIGENCE
    ===================================================== */

    demand_level:
      customer?.demand_level || "LOW",

    priority:
      customer?.priority || "NORMAL",

    risk_level:
      customer?.risk_level || "LOW",

    visit_frequency:
      customer?.visit_frequency || "",

    /* =====================================================
       BANK
    ===================================================== */

    bank_name:
      customer?.bank_name || "",

    bank_account_number:
      customer?.bank_account_number || "",

    bank_ifsc:
      customer?.bank_ifsc || "",

    bank_branch:
      customer?.bank_branch || "",

    /* =====================================================
       DATES
    ===================================================== */

    activation_date:
      customer?.activation_date
        ? String(customer.activation_date).slice(0, 10)
        : "",

    deactivation_date:
      customer?.deactivation_date
        ? String(customer.deactivation_date).slice(0, 10)
        : "",

    /* =====================================================
       EXTERNAL / NOTES
    ===================================================== */

    external_customer_code:
      customer?.external_customer_code || "",

    notes:
      customer?.notes || "",

    remarks:
      customer?.remarks || "",
  })

  /* =====================================================
     LOAD BEATS + PAYMENT TERMS
  ===================================================== */

  useEffect(() => {

    api
      .get("/beats/")
      .then((res) => {
        setBeats(res.data || [])
      })
      .catch(() => {
        setBeats([])
      })

    api
      .get("/payment-terms/")
      .then((res) => {
        setPaymentTerms(res.data || [])
      })
      .catch(() => {
        setPaymentTerms([])
      })

  }, [])

  /* =====================================================
     CHANGE
  ===================================================== */

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement |
      HTMLTextAreaElement
    >
  ) => {

    const {
      name,
      value,
    } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  /* =====================================================
     COPY BILLING → SHIPPING
  ===================================================== */

  const copyBillingToShipping = () => {

    setForm((prev) => ({
      ...prev,

      shipping_address:
        prev.billing_address,

      shipping_city:
        prev.billing_city,

      shipping_state:
        prev.billing_state,

      shipping_pincode:
        prev.billing_pincode,
    }))
  }

  /* =====================================================
     SUBMIT
  ===================================================== */

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault()

    setLoading(true)
    setError("")

    try {

      const payload = {

        /* =================================================
           BASIC
        ================================================= */

        name: form.name,
        short_name: form.short_name || null,
        owner_name: form.owner_name || null,
        phone: form.phone || null,
        alternate_phone:
          form.alternate_phone || null,
        email:
          form.email || null,

        /* =================================================
           CONTACT
        ================================================= */

        contact_person:
          form.contact_person || null,

        contact_person_phone:
          form.contact_person_phone || null,

        whatsapp_number:
          form.whatsapp_number || null,

        /* =================================================
           ADDRESS
        ================================================= */

        address:
          form.address || null,

        city:
          form.city || null,

        state:
          form.state || null,

        country:
          form.country || null,

        pincode:
          form.pincode || null,

        /* =================================================
           BILLING
        ================================================= */

        billing_address:
          form.billing_address || null,

        billing_city:
          form.billing_city || null,

        billing_state:
          form.billing_state || null,

        billing_pincode:
          form.billing_pincode || null,

        /* =================================================
           SHIPPING
        ================================================= */

        shipping_address:
          form.shipping_address || null,

        shipping_city:
          form.shipping_city || null,

        shipping_state:
          form.shipping_state || null,

        shipping_pincode:
          form.shipping_pincode || null,

        /* =================================================
           CLASSIFICATION
        ================================================= */

        customer_type:
          form.customer_type || null,

        customer_category:
          form.customer_category || null,

        channel_type:
          form.channel_type || null,

        customer_group:
          form.customer_group || null,

        customer_segment:
          form.customer_segment || null,

        /* =================================================
           TAX
        ================================================= */

        gst:
          form.gst || null,

        gst_number:
          form.gst_number || null,

        pan_number:
          form.pan_number || null,

        gst_type:
          form.gst_type || null,

        tax_state_code:
          form.tax_state_code || null,

        /* =================================================
           BEAT
        ================================================= */

        beat_id:
          form.beat_id
            ? Number(form.beat_id)
            : null,

        /* =================================================
           PAYMENT
        ================================================= */

        payment_term_id:
          form.payment_term_id
            ? Number(form.payment_term_id)
            : null,

        /* =================================================
           LOCATION
        ================================================= */

        latitude:
          form.latitude === ""
            ? 0
            : Number(form.latitude),

        longitude:
          form.longitude === ""
            ? 0
            : Number(form.longitude),

        /* =================================================
           FINANCE
        ================================================= */

        credit_limit:
          form.credit_limit === ""
            ? 0
            : Number(form.credit_limit),

        outstanding_amount:
          form.outstanding_amount === ""
            ? 0
            : Number(form.outstanding_amount),

        opening_balance:
          form.opening_balance === ""
            ? 0
            : Number(form.opening_balance),

        opening_balance_type:
          form.opening_balance_type,

        credit_days:
          form.credit_days === ""
            ? 0
            : Number(form.credit_days),

        discount_percent:
          form.discount_percent === ""
            ? 0
            : Number(form.discount_percent),

        special_discount_percent:
          form.special_discount_percent === ""
            ? 0
            : Number(
                form.special_discount_percent
              ),

        billing_cycle:
          form.billing_cycle || null,

        price_list_id:
          form.price_list_id
            ? Number(form.price_list_id)
            : null,

        /* =================================================
           INTELLIGENCE
           =================================================

           IMPORTANT:
           demand_level is intentionally NOT sent.
           Backend calculates it from outstanding/credit.
        */

        priority:
          form.priority || null,

        risk_level:
          form.risk_level || null,

        visit_frequency:
          form.visit_frequency || null,

        /* =================================================
           BANK
        ================================================= */

        bank_name:
          form.bank_name || null,

        bank_account_number:
          form.bank_account_number || null,

        bank_ifsc:
          form.bank_ifsc || null,

        bank_branch:
          form.bank_branch || null,

        /* =================================================
           DATES
        ================================================= */

        activation_date:
          form.activation_date || null,

        deactivation_date:
          form.deactivation_date || null,

        /* =================================================
           OTHER
        ================================================= */

        external_customer_code:
          form.external_customer_code || null,

        notes:
          form.notes || null,

        remarks:
          form.remarks || null,
      }

      await api.put(
        `/customers/${customer.id}`,
        payload
      )

      onUpdated()
      onClose()

    } catch (err: any) {

      console.error(err)

      setError(
        err?.response?.data?.detail ||
        "Update failed"
      )

    } finally {

      setLoading(false)

    }
  }

  /* =====================================================
     UI
  ===================================================== */

  return (

    <div className="
      fixed inset-0
      bg-black/40
      flex items-center
      justify-center
      z-50
      p-4
    ">

      <form
        onSubmit={handleSubmit}
        className="
          bg-white
          w-[1000px]
          max-w-[95vw]
          max-h-[92vh]
          overflow-y-auto
          rounded-xl
          p-6
          shadow-xl
        "
      >

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="
          flex items-center
          justify-between
          mb-6
        ">

          <h2 className="
            text-2xl
            font-bold
            text-indigo-700
          ">
            Edit Customer
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="
              text-gray-500
              hover:text-gray-800
              text-xl
            "
          >
            ×
          </button>

        </div>

        {error && (
          <div className="
            bg-red-50
            border border-red-200
            text-red-700
            rounded-lg
            px-4 py-3
            mb-5
            text-sm
          ">
            {error}
          </div>
        )}

        {/* =================================================
            BASIC
        ================================================= */}

        <Section title="Basic Information">

          <Field label="Customer Name *">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="input"
              required
            />
          </Field>

          <Field label="Short Name">
            <input
              name="short_name"
              value={form.short_name}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Owner Name">
            <input
              name="owner_name"
              value={form.owner_name}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Customer Type">
            <select
              name="customer_type"
              value={form.customer_type}
              onChange={handleChange}
              className="input"
            >

              <option value="">
                Select Customer Type
              </option>

              <option value="RETAIL">
                Retail
              </option>

              <option value="WHOLESALE">
                Wholesale
              </option>

              <option value="DISTRIBUTOR">
                Distributor
              </option>

              <option value="HORECA">
                HORECA
              </option>

              <option value="OTHER">
                Other
              </option>

            </select>
          </Field>

          <Field label="Customer Category">
            <input
              name="customer_category"
              value={form.customer_category}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Customer Group">
            <input
              name="customer_group"
              value={form.customer_group}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Channel Type">
            <select
              name="channel_type"
              value={form.channel_type}
              onChange={handleChange}
              className="input"
            >

              <option value="">
                Select Channel
              </option>

              <option value="GENERAL_TRADE">
                General Trade
              </option>

              <option value="MODERN_TRADE">
                Modern Trade
              </option>

              <option value="WHOLESALE">
                Wholesale
              </option>

              <option value="HORECA">
                HORECA
              </option>

              <option value="ONLINE">
                Online
              </option>

            </select>
          </Field>

        </Section>

        {/* =================================================
            CONTACT
        ================================================= */}

        <Section title="Contact Information">

          <Field label="Phone">
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Alternate Phone">
            <input
              name="alternate_phone"
              value={form.alternate_phone}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Email">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="WhatsApp Number">
            <input
              name="whatsapp_number"
              value={form.whatsapp_number}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Contact Person">
            <input
              name="contact_person"
              value={form.contact_person}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Contact Person Phone">
            <input
              name="contact_person_phone"
              value={form.contact_person_phone}
              onChange={handleChange}
              className="input"
            />
          </Field>

        </Section>

        {/* =================================================
            ADDRESS
        ================================================= */}

        <Section title="Address Details">

          <Field
            label="Address"
            full
          >
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              className="input"
              rows={2}
            />
          </Field>

          <Field label="City">
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="State">
            <input
              name="state"
              value={form.state}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Country">
            <input
              name="country"
              value={form.country}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Pincode">
            <input
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              className="input"
            />
          </Field>

        </Section>

        {/* =================================================
            BILLING
        ================================================= */}

        <Section title="Billing Address">

          <Field
            label="Billing Address"
            full
          >
            <textarea
              name="billing_address"
              value={form.billing_address}
              onChange={handleChange}
              className="input"
              rows={2}
            />
          </Field>

          <Field label="Billing City">
            <input
              name="billing_city"
              value={form.billing_city}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Billing State">
            <input
              name="billing_state"
              value={form.billing_state}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Billing Pincode">
            <input
              name="billing_pincode"
              value={form.billing_pincode}
              onChange={handleChange}
              className="input"
            />
          </Field>

        </Section>

        {/* =================================================
            SHIPPING
        ================================================= */}

        <Section title="Shipping Address">

          <div className="col-span-2 flex justify-end">

            <button
              type="button"
              onClick={
                copyBillingToShipping
              }
              className="
                text-sm
                text-indigo-600
                hover:text-indigo-800
                font-medium
              "
            >
              Same as Billing
            </button>

          </div>

          <Field
            label="Shipping Address"
            full
          >
            <textarea
              name="shipping_address"
              value={form.shipping_address}
              onChange={handleChange}
              className="input"
              rows={2}
            />
          </Field>

          <Field label="Shipping City">
            <input
              name="shipping_city"
              value={form.shipping_city}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Shipping State">
            <input
              name="shipping_state"
              value={form.shipping_state}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="Shipping Pincode">
            <input
              name="shipping_pincode"
              value={form.shipping_pincode}
              onChange={handleChange}
              className="input"
            />
          </Field>

        </Section>

        {/* =================================================
            TAX
        ================================================= */}

        <Section title="Tax Information">

          <Field label="GST">
            <input
              name="gst"
              value={form.gst}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="GST Number">
            <input
              name="gst_number"
              value={form.gst_number}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="PAN Number">
            <input
              name="pan_number"
              value={form.pan_number}
              onChange={handleChange}
              className="input"
            />
          </Field>

          <Field label="GST Type">
            <select
              name="gst_type"
              value={form.gst_type}
              onChange={handleChange}
              className="input"
            >

              <option value="">
                Select GST Type
              </option>

              <option value="REGULAR">
                Regular
              </option>

              <option value="COMPOSITION">
                Composition
              </option>

              <option value="UNREGISTERED">
                Unregistered
              </option>

            </select>
          </Field>

          <Field label="Tax State Code">
            <input
              name="tax_state_code"
              value={form.tax_state_code}
              onChange={handleChange}
              className="input"
            />
          </Field>

        </Section>

        {/* =================================================
            SALES SETUP
        ================================================= */}

        <Section title="Sales & Payment Setup">

          <Field label="Beat / Route">

            <select
              name="beat_id"
              value={form.beat_id}
              onChange={handleChange}
              className="input"
            >

              <option value="">
                Select Beat
              </option>

              {beats.map((b) => (

                <option
                  key={b.id}
                  value={b.id}
                >
                  {b.beat_name}
                </option>

              ))}

            </select>

          </Field>

          <Field label="Payment Term">

            <select
              name="payment_term_id"
              value={form.payment_term_id}
              onChange={handleChange}
              className="input"
            >

              <option value="">
                Select Payment Term
              </option>

              {paymentTerms.map((pt) => (

                <option
                  key={pt.id}
                  value={pt.id}
                >
                  {pt.term_name ||
                    pt.name ||
                    "Payment Term"}{" "}
                  ({pt.days} days)
                </option>

              ))}

            </select>

          </Field>

          <Field label="Credit Days">

            <input
              type="number"
              name="credit_days"
              min="0"
              value={form.credit_days}
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="Billing Cycle">

            <select
              name="billing_cycle"
              value={form.billing_cycle}
              onChange={handleChange}
              className="input"
            >

              <option value="">
                Select Billing Cycle
              </option>

              <option value="WEEKLY">
                Weekly
              </option>

              <option value="BIWEEKLY">
                Biweekly
              </option>

              <option value="MONTHLY">
                Monthly
              </option>

              <option value="QUARTERLY">
                Quarterly
              </option>

            </select>

          </Field>

        </Section>

        {/* =================================================
            FINANCE
        ================================================= */}

        <Section title="Financial Details">

          <Field label="Credit Limit">

            <input
              type="number"
              min="0"
              step="0.01"
              name="credit_limit"
              value={form.credit_limit}
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="Outstanding Amount">

            <input
              type="number"
              min="0"
              step="0.01"
              name="outstanding_amount"
              value={
                form.outstanding_amount
              }
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="Opening Balance">

            <input
              type="number"
              min="0"
              step="0.01"
              name="opening_balance"
              value={form.opening_balance}
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="Opening Balance Type">

            <select
              name="opening_balance_type"
              value={
                form.opening_balance_type
              }
              onChange={handleChange}
              className="input"
            >

              <option value="DEBIT">
                Debit
              </option>

              <option value="CREDIT">
                Credit
              </option>

            </select>

          </Field>

          <Field label="Discount %">

            <input
              type="number"
              min="0"
              max="100"
              step="0.01"
              name="discount_percent"
              value={
                form.discount_percent
              }
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="Special Discount %">

            <input
              type="number"
              min="0"
              max="100"
              step="0.01"
              name="special_discount_percent"
              value={
                form.special_discount_percent
              }
              onChange={handleChange}
              className="input"
            />

          </Field>

        </Section>

        {/* =================================================
            INTELLIGENCE
        ================================================= */}

        <Section title="Customer Intelligence">

          <Field label="Customer Segment">

            <select
              name="customer_segment"
              value={
                form.customer_segment
              }
              onChange={handleChange}
              className="input"
            >

              <option value="">
                Select Segment
              </option>

              <option value="PREMIUM">
                Premium
              </option>

              <option value="STANDARD">
                Standard
              </option>

              <option value="VALUE">
                Value
              </option>

            </select>

          </Field>

          <Field label="Priority">

            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="input"
            >

              <option value="LOW">
                Low
              </option>

              <option value="NORMAL">
                Normal
              </option>

              <option value="HIGH">
                High
              </option>

              <option value="CRITICAL">
                Critical
              </option>

            </select>

          </Field>

          <Field label="Risk Level">

            <select
              name="risk_level"
              value={form.risk_level}
              onChange={handleChange}
              className="input"
            >

              <option value="LOW">
                Low
              </option>

              <option value="MEDIUM">
                Medium
              </option>

              <option value="HIGH">
                High
              </option>

            </select>

          </Field>

          <Field label="Visit Frequency">

            <select
              name="visit_frequency"
              value={
                form.visit_frequency
              }
              onChange={handleChange}
              className="input"
            >

              <option value="">
                Select Frequency
              </option>

              <option value="WEEKLY">
                Weekly
              </option>

              <option value="BIWEEKLY">
                Biweekly
              </option>

              <option value="MONTHLY">
                Monthly
              </option>

              <option value="QUARTERLY">
                Quarterly
              </option>

            </select>

          </Field>

          <Field label="Demand Level">

            <input
              value={
                form.demand_level
              }
              disabled
              className="
                input
                bg-gray-100
                text-gray-500
                cursor-not-allowed
              "
            />

            <p className="
              text-xs
              text-gray-500
              mt-1
            ">
              Automatically calculated by
              the backend.
            </p>

          </Field>

        </Section>

        {/* =================================================
            LOCATION
        ================================================= */}

        <Section title="Location">

          <Field label="Latitude">

            <input
              type="number"
              step="any"
              name="latitude"
              value={form.latitude}
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="Longitude">

            <input
              type="number"
              step="any"
              name="longitude"
              value={form.longitude}
              onChange={handleChange}
              className="input"
            />

          </Field>

        </Section>

        {/* =================================================
            BANK
        ================================================= */}

        <Section title="Bank Information">

          <Field label="Bank Name">

            <input
              name="bank_name"
              value={form.bank_name}
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="Bank Branch">

            <input
              name="bank_branch"
              value={form.bank_branch}
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="Bank Account Number">

            <input
              name="bank_account_number"
              value={
                form.bank_account_number
              }
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="IFSC">

            <input
              name="bank_ifsc"
              value={form.bank_ifsc}
              onChange={handleChange}
              className="input"
            />

          </Field>

        </Section>

        {/* =================================================
            ADDITIONAL
        ================================================= */}

        <Section title="Additional Information">

          <Field label="External Customer Code">

            <input
              name="external_customer_code"
              value={
                form.external_customer_code
              }
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="Activation Date">

            <input
              type="date"
              name="activation_date"
              value={
                form.activation_date
              }
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="Deactivation Date">

            <input
              type="date"
              name="deactivation_date"
              value={
                form.deactivation_date
              }
              onChange={handleChange}
              className="input"
            />

          </Field>

          <Field label="Notes" full>

            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              className="input"
              rows={3}
            />

          </Field>

          <Field label="Remarks" full>

            <textarea
              name="remarks"
              value={form.remarks}
              onChange={handleChange}
              className="input"
              rows={3}
            />

          </Field>

        </Section>

        {/* =================================================
            ACTIONS
        ================================================= */}

        <div className="
          flex
          justify-end
          gap-4
          mt-8
          pt-5
          border-t
        ">

          <button
            type="button"
            onClick={onClose}
            className="
              border
              border-gray-300
              px-5
              py-2
              rounded-lg
              hover:bg-gray-50
            "
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              px-6
              py-2
              rounded-lg
              disabled:opacity-60
            "
          >
            {loading
              ? "Saving..."
              : "Update Customer"}
          </button>

        </div>

      </form>
    </div>
  )
}

/* =========================================================
   UI HELPERS
========================================================= */

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {

  return (

    <div className="mb-7">

      <h3 className="
        font-semibold
        text-gray-800
        mb-3
        pb-2
        border-b
      ">
        {title}
      </h3>

      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        gap-4
      ">
        {children}
      </div>

    </div>
  )
}

function Field({
  label,
  children,
  full = false,
}: {
  label: string
  children: React.ReactNode
  full?: boolean
}) {

  return (

    <div
      className={
        full
          ? "col-span-1 md:col-span-2"
          : ""
      }
    >

      <label className="
        text-sm
        text-gray-600
        mb-1
        block
      ">
        {label}
      </label>

      {children}

    </div>
  )
}