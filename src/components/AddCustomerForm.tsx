// v1

// import { useEffect, useState } from "react"
// import { api } from "../lib/api"

// /* ================= TYPES ================= */
// interface Beat {
//   id: number
//   beat_name: string
// }

// /* 🔹 NEW: Payment Term type */
// interface PaymentTerm {
//   id: number
//   name: string
//   days: number
// }

// export default function AddCustomerForm({
//   onSuccess,
// }: {
//   onSuccess: () => void
// }) {

//   const [beats, setBeats] = useState<Beat[]>([])

//   /* 🔹 NEW: Payment Terms state */
//   const [paymentTerms, setPaymentTerms] = useState<PaymentTerm[]>([])

//   const [form, setForm] = useState({
//     name: "",
//     short_name: "",
//     owner_name: "",
//     phone: "",
//     address: "",
//     city: "",
//     state: "",
//     country: "",
//     pincode: "",
//     customer_type: "",

//     // ✅ Beat Master
//     beat_id: "",

//     // ⚠️ OLD FIELD (kept for compatibility)
//     beat: "",

//     /* 🔹 NEW */
//     payment_term_id: "",

//     latitude: 0,
//     longitude: 0,
//     credit_limit: 0,
//     outstanding_amount: 0,
//     demand_level: "LOW",
//   })

//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState("")

//   /* ================= LOAD BEATS ================= */
//   useEffect(() => {
//     api.get("/beats/")
//       .then(res => setBeats(res.data || []))
//       .catch(() => setBeats([]))
//   }, [])

//   /* ================= LOAD PAYMENT TERMS ================= */
//   useEffect(() => {
//     api.get("/payment-terms/")
//       .then(res => setPaymentTerms(res.data || []))
//       .catch(() => setPaymentTerms([]))
//   }, [])

//   /* ================= HANDLE CHANGE ================= */
//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target

//     setForm({
//       ...form,
//       [name]:
//         ["latitude", "longitude", "credit_limit", "outstanding_amount"].includes(name)
//           ? Number(value)
//           : value,
//     })
//   }

//   /* ================= SUBMIT ================= */
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setError("")
//     setLoading(true)

//     try {
//       await api.post("/customers/", form)
//       onSuccess()
//     } catch (err: any) {
//       console.error(err)
//       setError(err?.response?.data?.detail || "Failed to add customer")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= UI ================= */
//   return (
//     <form onSubmit={handleSubmit} className="space-y-3">
//       <h2 className="text-xl font-bold">Add Customer</h2>

//       {error && <p className="text-red-600">{error}</p>}

//       <input name="name" placeholder="Customer Name *" required onChange={handleChange} className="border p-2 w-full" />
//       <input name="short_name" placeholder="Short Name" onChange={handleChange} className="border p-2 w-full" />
//       <input name="owner_name" placeholder="Owner Name" onChange={handleChange} className="border p-2 w-full" />
//       <input name="phone" placeholder="Phone" onChange={handleChange} className="border p-2 w-full" />
//       <input name="address" placeholder="Address" onChange={handleChange} className="border p-2 w-full" />
//       <input name="city" placeholder="City" onChange={handleChange} className="border p-2 w-full" />
//       <input name="state" placeholder="State" onChange={handleChange} className="border p-2 w-full" />
//       <input name="country" placeholder="Country" onChange={handleChange} className="border p-2 w-full" />
//       <input name="pincode" placeholder="Pincode" onChange={handleChange} className="border p-2 w-full" />

//       <input name="customer_type" placeholder="Customer Type" onChange={handleChange} className="border p-2 w-full" />

//       {/* ================= BEAT DROPDOWN ================= */}
//       <select
//         name="beat_id"
//         value={form.beat_id}
//         onChange={handleChange}
//         className="border p-2 w-full"
//       >
//         <option value="">Select Beat *</option>
//         {beats.map(b => (
//           <option key={b.id} value={b.id}>
//             {b.beat_name}
//           </option>
//         ))}
//       </select>

//       {/* ================= PAYMENT TERM DROPDOWN ================= */}
//       <select
//         name="payment_term_id"
//         value={form.payment_term_id}
//         onChange={handleChange}
//         className="border p-2 w-full"
//       >
//         <option value="">Select Payment Term *</option>
//         {paymentTerms.map(pt => (
//           <option key={pt.id} value={pt.id}>
//             {pt.name} ({pt.days} days)
//           </option>
//         ))}
//       </select>

//       {/* ⚠️ OLD FIELD (hidden, kept safe) */}
//       <input type="hidden" name="beat" value={form.beat} />

//       <input name="credit_limit" type="number" placeholder="Credit Limit" onChange={handleChange} className="border p-2 w-full" />
//       <input name="outstanding_amount" type="number" placeholder="Outstanding Amount" onChange={handleChange} className="border p-2 w-full" />
//       <input name="latitude" type="number" step="any" placeholder="Latitude" onChange={handleChange} className="border p-2 w-full" />
//       <input name="longitude" type="number" step="any" placeholder="Longitude" onChange={handleChange} className="border p-2 w-full" />

//       <select name="demand_level" onChange={handleChange} className="border p-2 w-full">
//         <option value="LOW">LOW</option>
//         <option value="MEDIUM">MEDIUM</option>
//         <option value="HIGH">HIGH</option>
//       </select>

//       <button
//         type="submit"
//         disabled={loading}
//         className="bg-indigo-600 text-white px-4 py-2 rounded w-full"
//       >
//         {loading ? "Saving..." : "Save Customer"}
//       </button>
//     </form>
//   )
// }




// v2


// import { useEffect, useRef, useState } from "react"
// import { api } from "../lib/api"

// /* ================= TYPES ================= */
// interface Beat {
//   id: number
//   beat_name: string
// }

// interface PaymentTerm {
//   id: number
//   name: string
//   days: number
// }

// // =========================================================
// // FIELD METADATA — powers the (i) tooltips + validation
// // =========================================================

// type FieldMeta = {
//   label: string
//   hint: string
//   example?: string
//   required?: boolean
//   validate?: (value: any, form: Record<string, any>) => string
// }

// const FIELD_META: Record<string, FieldMeta> = {
//   name: {
//     label: "Customer Name",
//     hint: "The registered or trading name of the customer/store.",
//     example: "Sri Balaji General Store",
//     required: true,
//     validate: (v) => (!v || !String(v).trim() ? "Customer name is required" : ""),
//   },
//   short_name: {
//     label: "Short Name",
//     hint: "A shorter internal name, useful for lists and search.",
//     example: "Balaji Store",
//   },
//   owner_name: {
//     label: "Owner Name",
//     hint: "Name of the proprietor or main contact person.",
//     example: "Suresh Kumar",
//   },
//   phone: {
//     label: "Phone",
//     hint: "10-digit mobile number, no country code or spaces.",
//     example: "9876543210",
//     validate: (v) =>
//       v && !/^[6-9]\d{9}$/.test(String(v).trim())
//         ? "Enter a valid 10-digit phone number (e.g. 9876543210)"
//         : "",
//   },
//   address: {
//     label: "Address",
//     hint: "Street address / shop location.",
//     example: "12 Market Road",
//   },
//   city: {
//     label: "City",
//     hint: "City or town the customer is located in.",
//     example: "Chennai",
//   },
//   state: {
//     label: "State",
//     hint: "State the customer is located in.",
//     example: "Tamil Nadu",
//   },
//   country: {
//     label: "Country",
//     hint: "Country the customer is located in.",
//     example: "India",
//   },
//   pincode: {
//     label: "Pincode",
//     hint: "6-digit Indian postal code.",
//     example: "600001",
//     validate: (v) =>
//       v && !/^\d{6}$/.test(String(v).trim()) ? "Enter a valid 6-digit pincode" : "",
//   },
//   customer_type: {
//     label: "Customer Type",
//     hint: "The trade channel this customer belongs to.",
//     example: "Retail / Wholesale / HORECA",
//   },
//   beat_id: {
//     label: "Beat",
//     hint: "The sales beat/route this customer is visited on. Required for route planning.",
//     required: true,
//     validate: (v) => (!v ? "Select a beat" : ""),
//   },
//   payment_term_id: {
//     label: "Payment Term",
//     hint: "The agreed payment terms for this customer's invoices.",
//     required: true,
//     validate: (v) => (!v ? "Select a payment term" : ""),
//   },
//   credit_limit: {
//     label: "Credit Limit",
//     hint: "Maximum outstanding amount allowed for this customer.",
//     example: "50000",
//     validate: (v) =>
//       v !== "" && v !== null && v !== undefined && (isNaN(Number(v)) || Number(v) < 0)
//         ? "Enter an amount of 0 or more"
//         : "",
//   },
//   outstanding_amount: {
//     label: "Outstanding Amount",
//     hint: "Current unpaid balance for this customer, if any.",
//     example: "0",
//     validate: (v) =>
//       v !== "" && v !== null && v !== undefined && (isNaN(Number(v)) || Number(v) < 0)
//         ? "Enter an amount of 0 or more"
//         : "",
//   },
//   latitude: {
//     label: "Latitude",
//     hint: "GPS latitude of the customer's location, between -90 and 90.",
//     example: "13.0827",
//     validate: (v) =>
//       v !== "" && v !== null && v !== undefined && (isNaN(Number(v)) || Number(v) < -90 || Number(v) > 90)
//         ? "Enter a valid latitude between -90 and 90"
//         : "",
//   },
//   longitude: {
//     label: "Longitude",
//     hint: "GPS longitude of the customer's location, between -180 and 180.",
//     example: "80.2707",
//     validate: (v) =>
//       v !== "" && v !== null && v !== undefined && (isNaN(Number(v)) || Number(v) < -180 || Number(v) > 180)
//         ? "Enter a valid longitude between -180 and 180"
//         : "",
//   },
//   demand_level: {
//     label: "Demand Level",
//     hint: "How frequently/heavily this customer typically orders. Used for stock planning.",
//   },
// }

// // =========================================================
// // SMALL UI HELPERS — info icon tooltip + inline error text
// // =========================================================

// function InfoTooltip({ text, example }: { text: string; example?: string }) {
//   const [open, setOpen] = useState(false)
//   const wrapRef = useRef<HTMLSpanElement>(null)

//   useEffect(() => {
//     if (!open) return
//     const onClickOutside = (e: MouseEvent) => {
//       if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
//         setOpen(false)
//       }
//     }
//     document.addEventListener("mousedown", onClickOutside)
//     return () => document.removeEventListener("mousedown", onClickOutside)
//   }, [open])

//   return (
//     <span className="relative inline-block" ref={wrapRef}>
//       <button
//         type="button"
//         onClick={() => setOpen((o) => !o)}
//         aria-label="Field format help"
//         className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full
//                    bg-indigo-100 text-indigo-600 text-[10px] font-bold leading-none
//                    hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-400
//                    align-middle"
//       >
//         i
//       </button>

//       {open && (
//         <div
//           className="absolute z-20 top-6 left-0 w-60 bg-gray-900 text-white text-xs
//                      rounded-lg shadow-lg p-3 leading-relaxed"
//         >
//           <p>{text}</p>
//           {example && (
//             <p className="mt-1.5 text-gray-300">
//               Example: <span className="text-white font-mono">{example}</span>
//             </p>
//           )}
//           <div className="absolute -top-1 left-2 w-2 h-2 bg-gray-900 rotate-45" />
//         </div>
//       )}
//     </span>
//   )
// }

// function FieldLabel({ name }: { name: string }) {
//   const meta = FIELD_META[name]
//   if (!meta) return null
//   return (
//     <label className="text-sm font-medium text-gray-700 flex items-center">
//       {meta.label}
//       {meta.required && <span className="text-red-500 ml-0.5">*</span>}
//       <InfoTooltip text={meta.hint} example={meta.example} />
//     </label>
//   )
// }

// function FieldError({ message }: { message?: string }) {
//   if (!message) return null
//   return (
//     <p className="text-xs text-red-600 mt-0.5 flex items-center gap-1">
//       <span aria-hidden>⚠</span> {message}
//     </p>
//   )
// }

// function inputClass(hasError?: string) {
//   return hasError
//     ? "border border-red-400 bg-red-50 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-red-300"
//     : "border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
// }

// // =========================================================
// // ERROR SUMMARY POPUP — replaces silent/idle failure
// // =========================================================

// function ErrorSummaryModal({
//   errors,
//   onClose,
// }: {
//   errors: Record<string, string>
//   onClose: () => void
// }) {
//   const entries = Object.entries(errors).filter(([, v]) => v)
//   if (entries.length === 0) return null

//   return (
//     <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
//       <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
//         <div className="flex items-start gap-3">
//           <div className="w-9 h-9 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-lg font-bold shrink-0">
//             !
//           </div>
//           <div>
//             <h3 className="text-lg font-semibold text-gray-900">
//               Please fix the following before saving
//             </h3>
//             <p className="text-sm text-gray-500 mt-0.5">
//               {entries.length} field{entries.length > 1 ? "s need" : " needs"} your attention.
//             </p>
//           </div>
//         </div>

//         <ul className="mt-4 space-y-2 max-h-64 overflow-y-auto pr-1">
//           {entries.map(([field, message]) => (
//             <li
//               key={field}
//               className="text-sm bg-red-50 border border-red-100 rounded-xl px-3 py-2"
//             >
//               <span className="font-medium text-gray-800">
//                 {FIELD_META[field]?.label || field}:
//               </span>{" "}
//               <span className="text-red-700">{message}</span>
//             </li>
//           ))}
//         </ul>

//         <div className="mt-5 flex justify-end">
//           <button
//             type="button"
//             onClick={onClose}
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl"
//           >
//             Okay, let me fix it
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default function AddCustomerForm({
//   onSuccess,
// }: {
//   onSuccess: () => void
// }) {

//   const [beats, setBeats] = useState<Beat[]>([])
//   const [paymentTerms, setPaymentTerms] = useState<PaymentTerm[]>([])

//   const [form, setForm] = useState({
//     name: "",
//     short_name: "",
//     owner_name: "",
//     phone: "",
//     address: "",
//     city: "",
//     state: "",
//     country: "",
//     pincode: "",
//     customer_type: "",

//     // ✅ Beat Master
//     beat_id: "",

//     // ⚠️ OLD FIELD (kept for compatibility)
//     beat: "",

//     payment_term_id: "",

//     latitude: 0,
//     longitude: 0,
//     credit_limit: 0,
//     outstanding_amount: 0,
//     demand_level: "LOW",
//   })

//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState("")
//   const [errors, setErrors] = useState<Record<string, string>>({})
//   const [showErrorModal, setShowErrorModal] = useState(false)

//   /* ================= LOAD BEATS ================= */
//   useEffect(() => {
//     api.get("/beats/")
//       .then(res => setBeats(res.data || []))
//       .catch(() => setBeats([]))
//   }, [])

//   /* ================= LOAD PAYMENT TERMS ================= */
//   useEffect(() => {
//     api.get("/payment-terms/")
//       .then(res => setPaymentTerms(res.data || []))
//       .catch(() => setPaymentTerms([]))
//   }, [])

//   /* ================= VALIDATION ================= */

//   const validateField = (name: string, value: any, nextForm: Record<string, any> = form) => {
//     const meta = FIELD_META[name]
//     if (!meta?.validate) return ""
//     return meta.validate(value, nextForm)
//   }

//   const validateAll = (targetForm: Record<string, any> = form) => {
//     const nextErrors: Record<string, string> = {}
//     Object.keys(FIELD_META).forEach((name) => {
//       const msg = validateField(name, (targetForm as any)[name], targetForm)
//       if (msg) nextErrors[name] = msg
//     })
//     return nextErrors
//   }

//   /* ================= HANDLE CHANGE ================= */
//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target

//     const nextValue =
//       ["latitude", "longitude", "credit_limit", "outstanding_amount"].includes(name)
//         ? Number(value)
//         : value

//     const nextForm = { ...form, [name]: nextValue }
//     setForm(nextForm)

//     // live validation, so problems surface immediately instead of only on submit
//     const msg = validateField(name, nextValue, nextForm)
//     setErrors((prev) => {
//       const next = { ...prev, [name]: msg }
//       if (!msg) delete next[name]
//       return next
//     })
//   }

//   const handleBlur = (
//     e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target
//     const msg = validateField(name, value, form)
//     setErrors((prev) => {
//       const next = { ...prev, [name]: msg }
//       if (!msg) delete next[name]
//       return next
//     })
//   }

//   /* ================= SUBMIT ================= */
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setError("")

//     const allErrors = validateAll(form)
//     setErrors(allErrors)

//     if (Object.keys(allErrors).length > 0) {
//       setShowErrorModal(true)
//       return
//     }

//     setLoading(true)

//     try {
//       await api.post("/customers/", form)
//       onSuccess()
//     } catch (err: any) {
//       console.error(err)
//       setError(err?.response?.data?.detail || "Failed to add customer")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= UI ================= */
//   return (
//     <form onSubmit={handleSubmit} className="space-y-3">
//       {showErrorModal && (
//         <ErrorSummaryModal errors={errors} onClose={() => setShowErrorModal(false)} />
//       )}

//       <h2 className="text-xl font-bold">Add Customer</h2>

//       {error && (
//         <p className="text-sm bg-red-50 border border-red-200 text-red-700 rounded px-3 py-2">
//           {error}
//         </p>
//       )}

//       <div>
//         <FieldLabel name="name" />
//         <input
//           name="name"
//           placeholder="Customer Name"
//           value={form.name}
//           onChange={handleChange}
//           onBlur={handleBlur}
//           className={inputClass(errors.name)}
//         />
//         <FieldError message={errors.name} />
//       </div>

//       <div>
//         <FieldLabel name="short_name" />
//         <input
//           name="short_name"
//           placeholder="Short Name"
//           value={form.short_name}
//           onChange={handleChange}
//           className={inputClass(errors.short_name)}
//         />
//       </div>

//       <div>
//         <FieldLabel name="owner_name" />
//         <input
//           name="owner_name"
//           placeholder="Owner Name"
//           value={form.owner_name}
//           onChange={handleChange}
//           className={inputClass(errors.owner_name)}
//         />
//       </div>

//       <div>
//         <FieldLabel name="phone" />
//         <input
//           name="phone"
//           placeholder="Phone"
//           value={form.phone}
//           onChange={handleChange}
//           onBlur={handleBlur}
//           className={inputClass(errors.phone)}
//         />
//         <FieldError message={errors.phone} />
//       </div>

//       <div>
//         <FieldLabel name="address" />
//         <input
//           name="address"
//           placeholder="Address"
//           value={form.address}
//           onChange={handleChange}
//           className={inputClass(errors.address)}
//         />
//       </div>

//       <div>
//         <FieldLabel name="city" />
//         <input
//           name="city"
//           placeholder="City"
//           value={form.city}
//           onChange={handleChange}
//           className={inputClass(errors.city)}
//         />
//       </div>

//       <div>
//         <FieldLabel name="state" />
//         <input
//           name="state"
//           placeholder="State"
//           value={form.state}
//           onChange={handleChange}
//           className={inputClass(errors.state)}
//         />
//       </div>

//       <div>
//         <FieldLabel name="country" />
//         <input
//           name="country"
//           placeholder="Country"
//           value={form.country}
//           onChange={handleChange}
//           className={inputClass(errors.country)}
//         />
//       </div>

//       <div>
//         <FieldLabel name="pincode" />
//         <input
//           name="pincode"
//           placeholder="Pincode"
//           value={form.pincode}
//           onChange={handleChange}
//           onBlur={handleBlur}
//           className={inputClass(errors.pincode)}
//         />
//         <FieldError message={errors.pincode} />
//       </div>

//       <div>
//         <FieldLabel name="customer_type" />
//         <input
//           name="customer_type"
//           placeholder="Customer Type"
//           value={form.customer_type}
//           onChange={handleChange}
//           className={inputClass(errors.customer_type)}
//         />
//       </div>

//       {/* ================= BEAT DROPDOWN ================= */}
//       <div>
//         <FieldLabel name="beat_id" />
//         <select
//           name="beat_id"
//           value={form.beat_id}
//           onChange={handleChange}
//           onBlur={handleBlur}
//           className={inputClass(errors.beat_id)}
//         >
//           <option value="">Select Beat</option>
//           {beats.map(b => (
//             <option key={b.id} value={b.id}>
//               {b.beat_name}
//             </option>
//           ))}
//         </select>
//         <FieldError message={errors.beat_id} />
//       </div>

//       {/* ================= PAYMENT TERM DROPDOWN ================= */}
//       <div>
//         <FieldLabel name="payment_term_id" />
//         <select
//           name="payment_term_id"
//           value={form.payment_term_id}
//           onChange={handleChange}
//           onBlur={handleBlur}
//           className={inputClass(errors.payment_term_id)}
//         >
//           <option value="">Select Payment Term</option>
//           {paymentTerms.map(pt => (
//             <option key={pt.id} value={pt.id}>
//               {pt.name} ({pt.days} days)
//             </option>
//           ))}
//         </select>
//         <FieldError message={errors.payment_term_id} />
//       </div>

//       {/* ⚠️ OLD FIELD (hidden, kept safe) */}
//       <input type="hidden" name="beat" value={form.beat} />

//       <div>
//         <FieldLabel name="credit_limit" />
//         <input
//           name="credit_limit"
//           type="number"
//           placeholder="Credit Limit"
//           value={form.credit_limit}
//           onChange={handleChange}
//           onBlur={handleBlur}
//           className={inputClass(errors.credit_limit)}
//         />
//         <FieldError message={errors.credit_limit} />
//       </div>

//       <div>
//         <FieldLabel name="outstanding_amount" />
//         <input
//           name="outstanding_amount"
//           type="number"
//           placeholder="Outstanding Amount"
//           value={form.outstanding_amount}
//           onChange={handleChange}
//           onBlur={handleBlur}
//           className={inputClass(errors.outstanding_amount)}
//         />
//         <FieldError message={errors.outstanding_amount} />
//       </div>

//       <div>
//         <FieldLabel name="latitude" />
//         <input
//           name="latitude"
//           type="number"
//           step="any"
//           placeholder="Latitude"
//           value={form.latitude}
//           onChange={handleChange}
//           onBlur={handleBlur}
//           className={inputClass(errors.latitude)}
//         />
//         <FieldError message={errors.latitude} />
//       </div>

//       <div>
//         <FieldLabel name="longitude" />
//         <input
//           name="longitude"
//           type="number"
//           step="any"
//           placeholder="Longitude"
//           value={form.longitude}
//           onChange={handleChange}
//           onBlur={handleBlur}
//           className={inputClass(errors.longitude)}
//         />
//         <FieldError message={errors.longitude} />
//       </div>

//       <div>
//         <FieldLabel name="demand_level" />
//         <select
//           name="demand_level"
//           value={form.demand_level}
//           onChange={handleChange}
//           className={inputClass(errors.demand_level)}
//         >
//           <option value="LOW">LOW</option>
//           <option value="MEDIUM">MEDIUM</option>
//           <option value="HIGH">HIGH</option>
//         </select>
//       </div>

//       <button
//         type="submit"
//         disabled={loading}
//         className="bg-indigo-600 text-white px-4 py-2 rounded w-full disabled:opacity-60"
//       >
//         {loading ? "Saving..." : "Save Customer"}
//       </button>
//     </form>
//   )
// }




// after customer update 
import { useEffect, useRef, useState } from "react"
import { api } from "../lib/api"

/* =========================================================
   TYPES
========================================================= */

interface Beat {
  id: number
  beat_name: string
}

interface PaymentTerm {
  id: number
  name: string
  days: number
}

/* =========================================================
   FIELD METADATA
========================================================= */

type FieldMeta = {
  label: string
  hint: string
  example?: string
  required?: boolean
  validate?: (value: any, form: Record<string, any>) => string
}

const FIELD_META: Record<string, FieldMeta> = {
  name: {
    label: "Customer Name",
    hint: "The registered or trading name of the customer/store.",
    example: "Sri Balaji General Store",
    required: true,
    validate: (v) =>
      !v || !String(v).trim()
        ? "Customer name is required"
        : "",
  },

  short_name: {
    label: "Short Name",
    hint: "A shorter internal name useful for lists and search.",
    example: "Balaji Store",
  },

  owner_name: {
    label: "Owner Name",
    hint: "Name of the proprietor or main contact person.",
    example: "Suresh Kumar",
  },

  phone: {
    label: "Phone",
    hint: "10-digit Indian mobile number.",
    example: "9876543210",
    validate: (v) =>
      v && !/^[6-9]\d{9}$/.test(String(v).trim())
        ? "Enter a valid 10-digit phone number"
        : "",
  },

  alternate_phone: {
    label: "Alternate Phone",
    hint: "Secondary contact number.",
    example: "9876543211",
    validate: (v) =>
      v && !/^[6-9]\d{9}$/.test(String(v).trim())
        ? "Enter a valid 10-digit phone number"
        : "",
  },

  email: {
    label: "Email",
    hint: "Customer contact email address.",
    example: "store@example.com",
    validate: (v) =>
      v &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim())
        ? "Enter a valid email address"
        : "",
  },

  contact_person: {
    label: "Contact Person",
    hint: "Primary person responsible for purchases or communication.",
    example: "Ramesh Kumar",
  },

  contact_person_phone: {
    label: "Contact Person Phone",
    hint: "Phone number of the primary contact person.",
    example: "9876543210",
    validate: (v) =>
      v && !/^[6-9]\d{9}$/.test(String(v).trim())
        ? "Enter a valid 10-digit phone number"
        : "",
  },

  whatsapp_number: {
    label: "WhatsApp Number",
    hint: "WhatsApp contact number.",
    example: "9876543210",
    validate: (v) =>
      v && !/^[6-9]\d{9}$/.test(String(v).trim())
        ? "Enter a valid 10-digit phone number"
        : "",
  },

  pincode: {
    label: "Pincode",
    hint: "6-digit Indian postal code.",
    example: "600001",
    validate: (v) =>
      v && !/^\d{6}$/.test(String(v).trim())
        ? "Enter a valid 6-digit pincode"
        : "",
  },

  billing_pincode: {
    label: "Billing Pincode",
    hint: "Billing address postal code.",
    example: "600001",
    validate: (v) =>
      v && !/^\d{6}$/.test(String(v).trim())
        ? "Enter a valid 6-digit pincode"
        : "",
  },

  shipping_pincode: {
    label: "Shipping Pincode",
    hint: "Shipping address postal code.",
    example: "600001",
    validate: (v) =>
      v && !/^\d{6}$/.test(String(v).trim())
        ? "Enter a valid 6-digit pincode"
        : "",
  },

  customer_type: {
    label: "Customer Type",
    hint: "The trade type of this customer.",
    example: "Retail",
  },

  customer_category: {
    label: "Customer Category",
    hint: "Business category or classification.",
    example: "General Trade",
  },

  channel_type: {
    label: "Channel Type",
    hint: "Sales channel through which the customer is served.",
    example: "Retail",
  },

  customer_group: {
    label: "Customer Group",
    hint: "Internal customer grouping.",
    example: "Premium Customers",
  },

  gst: {
    label: "GST",
    hint: "Existing GST field kept for compatibility.",
    example: "33ABCDE1234F1Z5",
  },

  gst_number: {
    label: "GST Number",
    hint: "Customer GST registration number.",
    example: "33ABCDE1234F1Z5",
  },

  pan_number: {
    label: "PAN Number",
    hint: "Customer PAN number.",
    example: "ABCDE1234F",
  },

  gst_type: {
    label: "GST Type",
    hint: "GST registration type.",
    example: "REGULAR",
  },

  tax_state_code: {
    label: "Tax State Code",
    hint: "GST state code.",
    example: "33",
  },

  // BUG FIX: the backend's actual GST calculation (see
  // gst_compliance/calculator.py) reads state_code, not the
  // tax_state_code field above -- that field isn't referenced
  // anywhere in real tax calculation, it's effectively inert. Without
  // exposing THIS field here, there was no way to set a customer's
  // real, functional GST state through the main creation form at all.
  state_code: {
    label: "GST State Code",
    hint: "The 2-digit GST state code used for CGST/SGST vs IGST calculation on this customer's invoices.",
    example: "33",
    validate: (v) => {
      if (!v) return "";
      return /^\d{2}$/.test(v) ? "" : "Must be a 2-digit code, e.g. 33";
    },
  },

  supply_type: {
    label: "Supply Type",
    hint: "DOMESTIC for a normal in-country customer; EXPORT or SEZ if this customer is outside India or an SEZ unit.",
    example: "DOMESTIC",
  },

  credit_limit: {
    label: "Credit Limit",
    hint: "Maximum outstanding amount allowed.",
    example: "50000",
    validate: (v) =>
      v !== "" &&
      v !== null &&
      v !== undefined &&
      (isNaN(Number(v)) || Number(v) < 0)
        ? "Enter an amount of 0 or more"
        : "",
  },

  outstanding_amount: {
    label: "Outstanding Amount",
    hint: "Current unpaid balance.",
    example: "0",
    validate: (v) =>
      v !== "" &&
      v !== null &&
      v !== undefined &&
      (isNaN(Number(v)) || Number(v) < 0)
        ? "Enter an amount of 0 or more"
        : "",
  },

  opening_balance: {
    label: "Opening Balance",
    hint: "Opening financial balance of the customer.",
    example: "10000",
    validate: (v) =>
      v !== "" &&
      v !== null &&
      v !== undefined &&
      (isNaN(Number(v)) || Number(v) < 0)
        ? "Enter an amount of 0 or more"
        : "",
  },

  credit_days: {
    label: "Credit Days",
    hint: "Number of days allowed for payment.",
    example: "30",
    validate: (v) =>
      v !== "" &&
      v !== null &&
      v !== undefined &&
      (isNaN(Number(v)) || Number(v) < 0)
        ? "Enter 0 or more days"
        : "",
  },

  discount_percent: {
    label: "Discount %",
    hint: "Standard customer discount percentage.",
    example: "5",
    validate: (v) =>
      v !== "" &&
      v !== null &&
      v !== undefined &&
      (isNaN(Number(v)) || Number(v) < 0 || Number(v) > 100)
        ? "Enter a percentage between 0 and 100"
        : "",
  },

  special_discount_percent: {
    label: "Special Discount %",
    hint: "Additional special discount percentage.",
    example: "2",
    validate: (v) =>
      v !== "" &&
      v !== null &&
      v !== undefined &&
      (isNaN(Number(v)) || Number(v) < 0 || Number(v) > 100)
        ? "Enter a percentage between 0 and 100"
        : "",
  },

  latitude: {
    label: "Latitude",
    hint: "GPS latitude between -90 and 90.",
    example: "13.0827",
    validate: (v) =>
      v !== "" &&
      v !== null &&
      v !== undefined &&
      (isNaN(Number(v)) || Number(v) < -90 || Number(v) > 90)
        ? "Enter a valid latitude"
        : "",
  },

  longitude: {
    label: "Longitude",
    hint: "GPS longitude between -180 and 180.",
    example: "80.2707",
    validate: (v) =>
      v !== "" &&
      v !== null &&
      v !== undefined &&
      (isNaN(Number(v)) || Number(v) < -180 || Number(v) > 180)
        ? "Enter a valid longitude"
        : "",
  },

  beat_id: {
    label: "Beat",
    hint: "Sales beat or route for this customer.",
    required: true,
    validate: (v) =>
      !v ? "Select a beat" : "",
  },

  payment_term_id: {
    label: "Payment Term",
    hint: "Agreed payment terms.",
    // BUG FIX: this was required=true with a hard validation block,
    // but the backend schema (CustomerCreate.payment_term_id) is
    // genuinely Optional -- and a tenant with zero payment terms
    // configured yet had literally no way to satisfy this, blocking
    // customer creation entirely. Optional here matches what the
    // backend actually requires; a customer can always have a
    // payment term assigned later once terms exist.
    required: false,
    validate: () => "",
  },

  demand_level: {
    label: "Demand Level",
    hint: "Calculated automatically by the backend.",
  },
}

/* =========================================================
   HELPERS
========================================================= */

function InfoTooltip({
  text,
  example,
}: {
  text: string
  example?: string
}) {
  const [open, setOpen] = useState(false)

  const wrapRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return

    const onClickOutside = (e: MouseEvent) => {
      if (
        wrapRef.current &&
        !wrapRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener(
      "mousedown",
      onClickOutside
    )

    return () =>
      document.removeEventListener(
        "mousedown",
        onClickOutside
      )
  }, [open])

  return (
    <span
      className="relative inline-block"
      ref={wrapRef}
    >
      <button
        type="button"
        onClick={() =>
          setOpen((o) => !o)
        }
        aria-label="Field format help"
        className="
          ml-1.5 inline-flex items-center
          justify-center w-4 h-4 rounded-full
          bg-indigo-100 text-indigo-600
          text-[10px] font-bold leading-none
          hover:bg-indigo-200
          focus:outline-none
          focus:ring-2 focus:ring-indigo-400
          align-middle
        "
      >
        i
      </button>

      {open && (
        <div
          className="
            absolute z-20 top-6 left-0
            w-64 bg-gray-900 text-white
            text-xs rounded-lg shadow-lg
            p-3 leading-relaxed
          "
        >
          <p>{text}</p>

          {example && (
            <p className="mt-1.5 text-gray-300">
              Example:{" "}
              <span className="text-white font-mono">
                {example}
              </span>
            </p>
          )}

          <div
            className="
              absolute -top-1 left-2
              w-2 h-2 bg-gray-900
              rotate-45
            "
          />
        </div>
      )}
    </span>
  )
}

function FieldLabel({
  name,
}: {
  name: string
}) {
  const meta = FIELD_META[name]

  if (!meta) return null

  return (
    <label className="text-sm font-medium text-gray-700 flex items-center">
      {meta.label}

      {meta.required && (
        <span className="text-red-500 ml-0.5">
          *
        </span>
      )}

      <InfoTooltip
        text={meta.hint}
        example={meta.example}
      />
    </label>
  )
}

function FieldError({
  message,
}: {
  message?: string
}) {
  if (!message) return null

  return (
    <p className="text-xs text-red-600 mt-0.5 flex items-center gap-1">
      <span aria-hidden>⚠</span>
      {message}
    </p>
  )
}

function inputClass(
  hasError?: string
) {
  return hasError
    ? `
      border border-red-400
      bg-red-50 p-2 w-full rounded
      focus:outline-none
      focus:ring-2 focus:ring-red-300
    `
    : `
      border p-2 w-full rounded
      focus:outline-none
      focus:ring-2 focus:ring-indigo-500
    `
}

/* =========================================================
   ERROR SUMMARY
========================================================= */

function ErrorSummaryModal({
  errors,
  onClose,
}: {
  errors: Record<string, string>
  onClose: () => void
}) {
  const entries =
    Object.entries(errors).filter(
      ([, value]) => value
    )

  if (entries.length === 0)
    return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">

        <div className="flex items-start gap-3">

          <div className="
            w-9 h-9 rounded-full
            bg-red-100 text-red-600
            flex items-center justify-center
            text-lg font-bold shrink-0
          ">
            !
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Please fix the following before saving
            </h3>

            <p className="text-sm text-gray-500 mt-0.5">
              {entries.length} field
              {entries.length > 1
                ? "s need"
                : " needs"}{" "}
              your attention.
            </p>
          </div>

        </div>

        <ul className="mt-4 space-y-2 max-h-64 overflow-y-auto pr-1">

          {entries.map(
            ([field, message]) => (
              <li
                key={field}
                className="
                  text-sm bg-red-50
                  border border-red-100
                  rounded-xl px-3 py-2
                "
              >
                <span className="font-medium text-gray-800">
                  {FIELD_META[field]?.label ||
                    field}
                  :
                </span>{" "}

                <span className="text-red-700">
                  {message}
                </span>
              </li>
            )
          )}

        </ul>

        <div className="mt-5 flex justify-end">

          <button
            type="button"
            onClick={onClose}
            className="
              bg-indigo-600
              hover:bg-indigo-700
              text-white px-5 py-2
              rounded-xl
            "
          >
            Okay, let me fix it
          </button>

        </div>
      </div>
    </div>
  )
}

/* =========================================================
   ADD CUSTOMER
========================================================= */

export default function AddCustomerForm({
  onSuccess,
}: {
  onSuccess: () => void
}) {

  const [beats, setBeats] =
    useState<Beat[]>([])

  const [paymentTerms, setPaymentTerms] =
    useState<PaymentTerm[]>([])

  /* =====================================================
     FORM
  ===================================================== */

  const [form, setForm] =
    useState({

      // BASIC
      name: "",
      short_name: "",
      owner_name: "",
      phone: "",

      // CONTACT
      alternate_phone: "",
      email: "",
      contact_person: "",
      contact_person_phone: "",
      whatsapp_number: "",

      // ADDRESS
      address: "",
      city: "",
      state: "",
      country: "India",
      pincode: "",

      // CUSTOMER CLASSIFICATION
      customer_type: "",
      customer_category: "",
      channel_type: "",
      customer_group: "",

      // TAX
      gst: "",
      gst_number: "",
      pan_number: "",
      gst_type: "",
      tax_state_code: "",
      state_code: "",
      supply_type: "DOMESTIC",

      // BEAT
      beat_id: "",

      // OLD FIELD
      beat: "",

      // PAYMENT
      payment_term_id: "",

      // BILLING
      billing_address: "",
      billing_city: "",
      billing_state: "",
      billing_pincode: "",

      // SHIPPING
      shipping_address: "",
      shipping_city: "",
      shipping_state: "",
      shipping_pincode: "",

      // LOCATION
      latitude: 0,
      longitude: 0,

      // FINANCE
      credit_limit: 0,
      outstanding_amount: 0,
      opening_balance: 0,
      opening_balance_type: "DEBIT",
      credit_days: 0,
      discount_percent: 0,
      special_discount_percent: 0,
      billing_cycle: "",

      // PRICE LIST
      // Kept as a simple ID because no Price List
      // master/API currently exists.
      price_list_id: null as number | null,

      // INTELLIGENCE
      demand_level: "LOW",
      customer_segment: "",
      priority: "NORMAL",
      risk_level: "LOW",
      visit_frequency: "",

      // BANK
      bank_name: "",
      bank_account_number: "",
      bank_ifsc: "",
      bank_branch: "",

      // ACTIVATION
      activation_date: "",
      deactivation_date: "",

      // INTEGRATION
      external_customer_code: "",

      // NOTES
      notes: "",
      remarks: "",
    })

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState("")

  const [errors, setErrors] =
    useState<Record<string, string>>({})

  const [showErrorModal, setShowErrorModal] =
    useState(false)

  /* =====================================================
     LOAD BEATS
  ===================================================== */

  useEffect(() => {

    api
      .get("/beats/")
      .then((res) =>
        setBeats(res.data || [])
      )
      .catch(() =>
        setBeats([])
      )

  }, [])

  /* =====================================================
     LOAD PAYMENT TERMS
  ===================================================== */

  useEffect(() => {

    api
      .get("/payment-terms/")
      .then((res) =>
        setPaymentTerms(
          res.data || []
        )
      )
      .catch(() =>
        setPaymentTerms([])
      )

  }, [])

  /* =====================================================
     VALIDATION
  ===================================================== */

  const validateField = (
    name: string,
    value: any,
    nextForm: Record<string, any> = form
  ) => {

    const meta =
      FIELD_META[name]

    if (!meta?.validate)
      return ""

    return meta.validate(
      value,
      nextForm
    )
  }

  const validateAll = (
    targetForm: Record<string, any> = form
  ) => {

    const nextErrors:
      Record<string, string> = {}

    Object.keys(FIELD_META)
      .forEach((name) => {

        const msg =
          validateField(
            name,
            (targetForm as any)[name],
            targetForm
          )

        if (msg)
          nextErrors[name] = msg
      })

    return nextErrors
  }

  /* =====================================================
     HANDLE CHANGE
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

    const numericFields = [
      "latitude",
      "longitude",
      "credit_limit",
      "outstanding_amount",
      "opening_balance",
      "credit_days",
      "discount_percent",
      "special_discount_percent",
      "price_list_id",
    ]

    const nextValue =
      numericFields.includes(name)
        ? value === ""
          ? ""
          : Number(value)
        : value

    const nextForm = {
      ...form,
      [name]: nextValue,
    }

    setForm(nextForm)

    const msg =
      validateField(
        name,
        nextValue,
        nextForm
      )

    setErrors((prev) => {

      const next = {
        ...prev,
        [name]: msg,
      }

      if (!msg)
        delete next[name]

      return next
    })
  }

  /* =====================================================
     BLUR
  ===================================================== */

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement |
      HTMLSelectElement |
      HTMLTextAreaElement
    >
  ) => {

    const {
      name,
      value,
    } = e.target

    const msg =
      validateField(
        name,
        value,
        form
      )

    setErrors((prev) => {

      const next = {
        ...prev,
        [name]: msg,
      }

      if (!msg)
        delete next[name]

      return next
    })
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

    setError("")

    const allErrors =
      validateAll(form)

    setErrors(allErrors)

    if (
      Object.keys(allErrors).length > 0
    ) {

      setShowErrorModal(true)

      return
    }

    setLoading(true)

    try {

      const payload = {
        ...form,

        // Existing compatibility field
        beat:
          form.beat || undefined,

        // Demand is calculated by backend.
        // Keep the field for compatibility.
        demand_level:
          undefined,

        // Empty optional numeric values
        price_list_id:
          form.price_list_id || null,

        // Empty dates
        activation_date:
          form.activation_date || null,

        deactivation_date:
          form.deactivation_date || null,
      }

      await api.post(
        "/customers/",
        payload
      )

      onSuccess()

    } catch (err: any) {

      console.error(err)

      setError(
        err?.response?.data?.detail ||
        "Failed to add customer"
      )

    } finally {

      setLoading(false)

    }
  }

  /* =====================================================
     UI
  ===================================================== */

  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >

      {showErrorModal && (
        <ErrorSummaryModal
          errors={errors}
          onClose={() =>
            setShowErrorModal(false)
          }
        />
      )}

      <h2 className="text-xl font-bold">
        Add Customer
      </h2>

      {error && (
        <p className="
          text-sm bg-red-50
          border border-red-200
          text-red-700
          rounded px-3 py-2
        ">
          {error}
        </p>
      )}

      {/* =================================================
          BASIC INFORMATION
      ================================================= */}

      <section className="space-y-4">

        <h3 className="
          text-base font-semibold
          text-gray-800
          border-b pb-2
        ">
          Basic Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <FieldLabel name="name" />

            <input
              name="name"
              placeholder="Customer Name"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.name
              )}
            />

            <FieldError
              message={errors.name}
            />
          </div>

          <div>
            <FieldLabel name="short_name" />

            <input
              name="short_name"
              placeholder="Short Name"
              value={form.short_name}
              onChange={handleChange}
              className={inputClass(
                errors.short_name
              )}
            />
          </div>

          <div>
            <FieldLabel name="owner_name" />

            <input
              name="owner_name"
              placeholder="Owner Name"
              value={form.owner_name}
              onChange={handleChange}
              className={inputClass(
                errors.owner_name
              )}
            />
          </div>

          <div>
            <FieldLabel name="customer_type" />

            <select
              name="customer_type"
              value={form.customer_type}
              onChange={handleChange}
              className={inputClass(
                errors.customer_type
              )}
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
          </div>

          <div>
            <FieldLabel name="customer_category" />

            <input
              name="customer_category"
              placeholder="Customer Category"
              value={form.customer_category}
              onChange={handleChange}
              className={inputClass(
                errors.customer_category
              )}
            />
          </div>

          <div>
            <FieldLabel name="channel_type" />

            <select
              name="channel_type"
              value={form.channel_type}
              onChange={handleChange}
              className={inputClass(
                errors.channel_type
              )}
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

              <option value="HORECA">
                HORECA
              </option>

              <option value="WHOLESALE">
                Wholesale
              </option>

              <option value="ONLINE">
                Online
              </option>
            </select>
          </div>

          <div>
            <FieldLabel name="customer_group" />

            <input
              name="customer_group"
              placeholder="Customer Group"
              value={form.customer_group}
              onChange={handleChange}
              className={inputClass(
                errors.customer_group
              )}
            />
          </div>

        </div>
      </section>

      {/* =================================================
          CONTACT
      ================================================= */}

      <section className="space-y-4">

        <h3 className="
          text-base font-semibold
          text-gray-800 border-b pb-2
        ">
          Contact Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <FieldLabel name="phone" />

            <input
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.phone
              )}
            />

            <FieldError
              message={errors.phone}
            />
          </div>

          <div>
            <FieldLabel name="alternate_phone" />

            <input
              name="alternate_phone"
              placeholder="Alternate Phone"
              value={form.alternate_phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.alternate_phone
              )}
            />

            <FieldError
              message={errors.alternate_phone}
            />
          </div>

          <div>
            <FieldLabel name="email" />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.email
              )}
            />

            <FieldError
              message={errors.email}
            />
          </div>

          <div>
            <FieldLabel name="whatsapp_number" />

            <input
              name="whatsapp_number"
              placeholder="WhatsApp Number"
              value={form.whatsapp_number}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.whatsapp_number
              )}
            />

            <FieldError
              message={errors.whatsapp_number}
            />
          </div>

          <div>
            <FieldLabel name="contact_person" />

            <input
              name="contact_person"
              placeholder="Contact Person"
              value={form.contact_person}
              onChange={handleChange}
              className={inputClass(
                errors.contact_person
              )}
            />
          </div>

          <div>
            <FieldLabel name="contact_person_phone" />

            <input
              name="contact_person_phone"
              placeholder="Contact Person Phone"
              value={form.contact_person_phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.contact_person_phone
              )}
            />

            <FieldError
              message={
                errors.contact_person_phone
              }
            />
          </div>

        </div>
      </section>

      {/* =================================================
          TAX
      ================================================= */}

      <section className="space-y-4">

        <h3 className="
          text-base font-semibold
          text-gray-800 border-b pb-2
        ">
          Tax Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <FieldLabel name="gst" />

            <input
              name="gst"
              placeholder="GST"
              value={form.gst}
              onChange={handleChange}
              className={inputClass(
                errors.gst
              )}
            />
          </div>

          <div>
            <FieldLabel name="gst_number" />

            <input
              name="gst_number"
              placeholder="GST Number"
              value={form.gst_number}
              onChange={handleChange}
              className={inputClass(
                errors.gst_number
              )}
            />
          </div>

          <div>
            <FieldLabel name="pan_number" />

            <input
              name="pan_number"
              placeholder="PAN Number"
              value={form.pan_number}
              onChange={handleChange}
              className={inputClass(
                errors.pan_number
              )}
            />
          </div>

          <div>
            <FieldLabel name="gst_type" />

            <select
              name="gst_type"
              value={form.gst_type}
              onChange={handleChange}
              className={inputClass(
                errors.gst_type
              )}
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
          </div>

          <div>
            <FieldLabel name="tax_state_code" />

            <input
              name="tax_state_code"
              placeholder="GST State Code"
              value={form.tax_state_code}
              onChange={handleChange}
              className={inputClass(
                errors.tax_state_code
              )}
            />
          </div>

          <div>
            <FieldLabel name="state_code" />

            <input
              name="state_code"
              placeholder="e.g. 33"
              maxLength={2}
              value={form.state_code}
              onChange={handleChange}
              className={inputClass(
                errors.state_code
              )}
            />
            <FieldError message={errors.state_code} />
          </div>

          <div>
            <FieldLabel name="supply_type" />

            <select
              name="supply_type"
              value={form.supply_type}
              onChange={handleChange}
              className={inputClass(
                errors.supply_type
              )}
            >
              <option value="DOMESTIC">Domestic</option>
              <option value="EXPORT">Export</option>
              <option value="SEZ_WITH_PAYMENT">SEZ (with payment)</option>
              <option value="SEZ_WITHOUT_PAYMENT">SEZ (without payment)</option>
            </select>
          </div>

        </div>
      </section>

      {/* =================================================
          ADDRESS
      ================================================= */}

      <section className="space-y-4">

        <h3 className="
          text-base font-semibold
          text-gray-800 border-b pb-2
        ">
          Address
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="md:col-span-2">
            <FieldLabel name="address" />

            <textarea
              name="address"
              placeholder="Address"
              value={form.address}
              onChange={handleChange}
              className={inputClass(
                errors.address
              )}
              rows={2}
            />
          </div>

          <div>
            <FieldLabel name="city" />

            <input
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              className={inputClass(
                errors.city
              )}
            />
          </div>

          <div>
            <FieldLabel name="state" />

            <input
              name="state"
              placeholder="State"
              value={form.state}
              onChange={handleChange}
              className={inputClass(
                errors.state
              )}
            />
          </div>

          <div>
            <FieldLabel name="country" />

            <input
              name="country"
              placeholder="Country"
              value={form.country}
              onChange={handleChange}
              className={inputClass(
                errors.country
              )}
            />
          </div>

          <div>
            <FieldLabel name="pincode" />

            <input
              name="pincode"
              placeholder="Pincode"
              value={form.pincode}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.pincode
              )}
            />

            <FieldError
              message={errors.pincode}
            />
          </div>

        </div>
      </section>

      {/* =================================================
          BILLING ADDRESS
      ================================================= */}

      <section className="space-y-4">

        <h3 className="
          text-base font-semibold
          text-gray-800 border-b pb-2
        ">
          Billing Address
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="md:col-span-2">

            <FieldLabel name="billing_address" />

            <textarea
              name="billing_address"
              placeholder="Billing Address"
              value={form.billing_address}
              onChange={handleChange}
              className={inputClass(
                errors.billing_address
              )}
              rows={2}
            />

          </div>

          <div>

            <FieldLabel name="billing_city" />

            <input
              name="billing_city"
              placeholder="Billing City"
              value={form.billing_city}
              onChange={handleChange}
              className={inputClass(
                errors.billing_city
              )}
            />

          </div>

          <div>

            <FieldLabel name="billing_state" />

            <input
              name="billing_state"
              placeholder="Billing State"
              value={form.billing_state}
              onChange={handleChange}
              className={inputClass(
                errors.billing_state
              )}
            />

          </div>

          <div>

            <FieldLabel name="billing_pincode" />

            <input
              name="billing_pincode"
              placeholder="Billing Pincode"
              value={form.billing_pincode}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.billing_pincode
              )}
            />

            <FieldError
              message={errors.billing_pincode}
            />

          </div>

        </div>
      </section>

      {/* =================================================
          SHIPPING ADDRESS
      ================================================= */}

      <section className="space-y-4">

        <div className="
          flex items-center
          justify-between
          border-b pb-2
        ">

          <h3 className="
            text-base font-semibold
            text-gray-800
          ">
            Shipping Address
          </h3>

          <button
            type="button"
            onClick={copyBillingToShipping}
            className="
              text-sm text-indigo-600
              hover:text-indigo-800
              font-medium
            "
          >
            Same as Billing
          </button>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="md:col-span-2">

            <FieldLabel name="shipping_address" />

            <textarea
              name="shipping_address"
              placeholder="Shipping Address"
              value={form.shipping_address}
              onChange={handleChange}
              className={inputClass(
                errors.shipping_address
              )}
              rows={2}
            />

          </div>

          <div>

            <FieldLabel name="shipping_city" />

            <input
              name="shipping_city"
              placeholder="Shipping City"
              value={form.shipping_city}
              onChange={handleChange}
              className={inputClass(
                errors.shipping_city
              )}
            />

          </div>

          <div>

            <FieldLabel name="shipping_state" />

            <input
              name="shipping_state"
              placeholder="Shipping State"
              value={form.shipping_state}
              onChange={handleChange}
              className={inputClass(
                errors.shipping_state
              )}
            />

          </div>

          <div>

            <FieldLabel name="shipping_pincode" />

            <input
              name="shipping_pincode"
              placeholder="Shipping Pincode"
              value={form.shipping_pincode}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.shipping_pincode
              )}
            />

            <FieldError
              message={
                errors.shipping_pincode
              }
            />

          </div>

        </div>
      </section>

      {/* =================================================
          BEAT / PAYMENT
      ================================================= */}

      <section className="space-y-4">

        <h3 className="
          text-base font-semibold
          text-gray-800 border-b pb-2
        ">
          Sales & Payment Setup
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>

            <FieldLabel name="beat_id" />

            <select
              name="beat_id"
              value={form.beat_id}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.beat_id
              )}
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

            <FieldError
              message={errors.beat_id}
            />

          </div>

          <div>

            <FieldLabel name="payment_term_id" />

            <select
              name="payment_term_id"
              value={form.payment_term_id}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.payment_term_id
              )}
            >

              <option value="">
                Select Payment Term
              </option>

              {paymentTerms.map((pt) => (
                <option
                  key={pt.id}
                  value={pt.id}
                >
                  {pt.name} ({pt.days} days)
                </option>
              ))}

            </select>

            <FieldError
              message={
                errors.payment_term_id
              }
            />

          </div>

        </div>

        {/* Compatibility field */}
        <input
          type="hidden"
          name="beat"
          value={form.beat}
        />

      </section>

      {/* =================================================
          FINANCE
      ================================================= */}

      <section className="space-y-4">

        <h3 className="
          text-base font-semibold
          text-gray-800 border-b pb-2
        ">
          Finance & Credit
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>

            <FieldLabel name="credit_limit" />

            <input
              name="credit_limit"
              type="number"
              min="0"
              step="0.01"
              placeholder="Credit Limit"
              value={form.credit_limit}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.credit_limit
              )}
            />

            <FieldError
              message={
                errors.credit_limit
              }
            />

          </div>

          <div>

            <FieldLabel name="outstanding_amount" />

            <input
              name="outstanding_amount"
              type="number"
              min="0"
              step="0.01"
              placeholder="Outstanding Amount"
              value={form.outstanding_amount}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.outstanding_amount
              )}
            />

            <FieldError
              message={
                errors.outstanding_amount
              }
            />

          </div>

          <div>

            <FieldLabel name="opening_balance" />

            <input
              name="opening_balance"
              type="number"
              min="0"
              step="0.01"
              placeholder="Opening Balance"
              value={form.opening_balance}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.opening_balance
              )}
            />

            <FieldError
              message={
                errors.opening_balance
              }
            />

          </div>

          <div>

            <FieldLabel name="opening_balance_type" />

            <select
              name="opening_balance_type"
              value={
                form.opening_balance_type
              }
              onChange={handleChange}
              className={inputClass(
                errors.opening_balance_type
              )}
            >

              <option value="DEBIT">
                Debit
              </option>

              <option value="CREDIT">
                Credit
              </option>

            </select>

          </div>

          <div>

            <FieldLabel name="credit_days" />

            <input
              name="credit_days"
              type="number"
              min="0"
              placeholder="Credit Days"
              value={form.credit_days}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.credit_days
              )}
            />

            <FieldError
              message={
                errors.credit_days
              }
            />

          </div>

          <div>

            <FieldLabel name="billing_cycle" />

            <select
              name="billing_cycle"
              value={form.billing_cycle}
              onChange={handleChange}
              className={inputClass(
                errors.billing_cycle
              )}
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

          </div>

          <div>

            <FieldLabel name="discount_percent" />

            <input
              name="discount_percent"
              type="number"
              min="0"
              max="100"
              step="0.01"
              placeholder="Discount %"
              value={form.discount_percent}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.discount_percent
              )}
            />

            <FieldError
              message={
                errors.discount_percent
              }
            />

          </div>

          <div>

            <FieldLabel name="special_discount_percent" />

            <input
              name="special_discount_percent"
              type="number"
              min="0"
              max="100"
              step="0.01"
              placeholder="Special Discount %"
              value={
                form.special_discount_percent
              }
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.special_discount_percent
              )}
            />

            <FieldError
              message={
                errors.special_discount_percent
              }
            />

          </div>

        </div>

      </section>

      {/* =================================================
          CUSTOMER INTELLIGENCE
      ================================================= */}

      <section className="space-y-4">

        <h3 className="
          text-base font-semibold
          text-gray-800 border-b pb-2
        ">
          Customer Intelligence
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>

            <FieldLabel name="customer_segment" />

            <select
              name="customer_segment"
              value={
                form.customer_segment
              }
              onChange={handleChange}
              className={inputClass(
                errors.customer_segment
              )}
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

          </div>

          <div>

            <FieldLabel name="priority" />

            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className={inputClass(
                errors.priority
              )}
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

          </div>

          <div>

            <FieldLabel name="risk_level" />

            <select
              name="risk_level"
              value={form.risk_level}
              onChange={handleChange}
              className={inputClass(
                errors.risk_level
              )}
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

          </div>

          <div>

            <FieldLabel name="visit_frequency" />

            <select
              name="visit_frequency"
              value={
                form.visit_frequency
              }
              onChange={handleChange}
              className={inputClass(
                errors.visit_frequency
              )}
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

          </div>

          <div>

            <FieldLabel name="demand_level" />

            <select
              name="demand_level"
              value={form.demand_level}
              disabled
              className="
                border p-2 w-full
                rounded bg-gray-100
                text-gray-500
              "
            >

              <option value="LOW">
                Calculated automatically
              </option>

            </select>

            <p className="
              text-xs text-gray-500 mt-1
            ">
              Demand level is calculated
              automatically from credit
              limit and outstanding amount.
            </p>

          </div>

        </div>

      </section>

      {/* =================================================
          LOCATION
      ================================================= */}

      <section className="space-y-4">

        <h3 className="
          text-base font-semibold
          text-gray-800 border-b pb-2
        ">
          Location
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>

            <FieldLabel name="latitude" />

            <input
              name="latitude"
              type="number"
              step="any"
              placeholder="Latitude"
              value={form.latitude}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.latitude
              )}
            />

            <FieldError
              message={errors.latitude}
            />

          </div>

          <div>

            <FieldLabel name="longitude" />

            <input
              name="longitude"
              type="number"
              step="any"
              placeholder="Longitude"
              value={form.longitude}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass(
                errors.longitude
              )}
            />

            <FieldError
              message={errors.longitude}
            />

          </div>

        </div>
      </section>

      {/* =================================================
          BANK
      ================================================= */}

      <section className="space-y-4">

        <h3 className="
          text-base font-semibold
          text-gray-800 border-b pb-2
        ">
          Bank Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>

            <FieldLabel name="bank_name" />

            <input
              name="bank_name"
              placeholder="Bank Name"
              value={form.bank_name}
              onChange={handleChange}
              className={inputClass(
                errors.bank_name
              )}
            />

          </div>

          <div>

            <FieldLabel name="bank_branch" />

            <input
              name="bank_branch"
              placeholder="Bank Branch"
              value={form.bank_branch}
              onChange={handleChange}
              className={inputClass(
                errors.bank_branch
              )}
            />

          </div>

          <div>

            <FieldLabel name="bank_account_number" />

            <input
              name="bank_account_number"
              placeholder="Bank Account Number"
              value={
                form.bank_account_number
              }
              onChange={handleChange}
              className={inputClass(
                errors.bank_account_number
              )}
            />

          </div>

          <div>

            <FieldLabel name="bank_ifsc" />

            <input
              name="bank_ifsc"
              placeholder="IFSC Code"
              value={form.bank_ifsc}
              onChange={handleChange}
              className={inputClass(
                errors.bank_ifsc
              )}
            />

          </div>

        </div>
      </section>

      {/* =================================================
          OTHER
      ================================================= */}

      <section className="space-y-4">

        <h3 className="
          text-base font-semibold
          text-gray-800 border-b pb-2
        ">
          Additional Information
        </h3>

        <div className="grid grid-cols-1 gap-4">

          <div>

            <FieldLabel name="external_customer_code" />

            <input
              name="external_customer_code"
              placeholder="External Customer Code"
              value={
                form.external_customer_code
              }
              onChange={handleChange}
              className={inputClass(
                errors.external_customer_code
              )}
            />

          </div>

          <div>

            <FieldLabel name="notes" />

            <textarea
              name="notes"
              placeholder="Notes"
              value={form.notes}
              onChange={handleChange}
              className={inputClass(
                errors.notes
              )}
              rows={3}
            />

          </div>

          <div>

            <FieldLabel name="remarks" />

            <textarea
              name="remarks"
              placeholder="Remarks"
              value={form.remarks}
              onChange={handleChange}
              className={inputClass(
                errors.remarks
              )}
              rows={3}
            />

          </div>

        </div>
      </section>

      {/* =================================================
          SAVE
      ================================================= */}

      <button
        type="submit"
        disabled={loading}
        className="
          bg-indigo-600
          hover:bg-indigo-700
          text-white
          px-4 py-3
          rounded
          w-full
          disabled:opacity-60
          font-medium
        "
      >
        {loading
          ? "Saving..."
          : "Save Customer"}
      </button>

    </form>
  )
}