

// // // // // THE CUSTOMER PAGE AFTER BEAT MASTER INTEGRATION 


// import { useEffect, useState } from "react"
// import { api } from "../lib/api"
// import AddCustomerForm from "../components/AddCustomerForm"
// import EditCustomerForm from "../components/EditCustomerForm"
// import ViewCustomerModal from "../components/ViewCustomerModal"
// import { Eye } from "lucide-react"
// import { useNavigate } from "react-router-dom"


// interface Customer {
//   id: number
//   name: string
//   phone?: string
//   short_name?: string
//   address?: string
//   city?: string
//   state?: string
//   country?: string
//   pincode?: string
//   customer_type?: string
//   status : string
//   beat_id?: number
//   beat_rel?: {
//     id: number
//     beat_name: string
//   }
//   credit_limit?: number
//   outstanding_amount?: number
//   demand_level?: string
// }

// interface Beat {
//   id: number
//   beat_name: string
// }

// export default function CustomersPage() {
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [beats, setBeats] = useState<Beat[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")
//   const [search, setSearch] = useState("")
//   const [beatFilter, setBeatFilter] = useState<number | "">("")
//   const [showAdd, setShowAdd] = useState(false)
//   const [editCustomer, setEditCustomer] = useState<Customer | null>(null)
//   const [viewCustomer, setViewCustomer] = useState<Customer | null>(null)
//   const navigate = useNavigate()
//   const [deleteId, setDeleteId] = useState<number | null>(null)
//   const [confirmText, setConfirmText] = useState("")

//   // FETCH CUSTOMERS
//   const fetchCustomers = async () => {
//     setLoading(true)
//     setError("")
//     try {
//       const res = await api.get("/customers/")
//       setCustomers(Array.isArray(res.data) ? res.data : [])
//     } catch (err) {
//       console.error(err)
//       setError("Failed to load customers")
//       setCustomers([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   // FETCH BEATS
//   const fetchBeats = async () => {
//     try {
//       const res = await api.get("/beats/")
//       setBeats(Array.isArray(res.data) ? res.data : [])
//     } catch (err) {
//       console.error("Failed to load beats")
//     }
//   }

//   // SEARCH
//   const handleSearch = async (q: string) => {
//     setSearch(q)
//     if (!q) return fetchCustomers()

//     try {
//       const res = await api.get(`/customers/search/${q}`)
//       setCustomers(Array.isArray(res.data) ? res.data : [])
//     } catch {
//       setCustomers([])
//     }
//   }

//   // FILTER BY BEAT
//   const handleBeatFilter = async (beatId: number | "") => {
//     setBeatFilter(beatId)
//     if (!beatId) return fetchCustomers()

//     try {
//       const res = await api.get(`/customers/beat/${beatId}`)
//       setCustomers(Array.isArray(res.data) ? res.data : [])
//     } catch {
//       setCustomers([])
//     }
//   }

//   // DELETE
//   // const deleteCustomer = async (id: number) => {
//   //   if (!confirm("Delete this customer?")) return
//   //   await api.delete(`/customers/${id}`)
//   //   fetchCustomers()
//   // }




//   const handleDeleteConfirm = async () => {
//     try {
//       await api.delete(`/customers/${deleteId}`)
  
//       // remove instantly
//       setCustomers(prev => prev.filter(c => c.id !== deleteId))
  
//       setDeleteId(null)
//       setConfirmText("")
  
//     } catch (err: any) {
//       alert(err?.response?.data?.detail || "Delete failed")
//     }
//   }






//   const viewCustomerDetails = async (id: number) => {
//     const res = await api.get(`/customers/${id}`)
//     setViewCustomer(res.data)
//   }

//   useEffect(() => {
//     fetchCustomers()
//     fetchBeats()
//   }, [])

//   if (loading) return <div className="p-6">Loading customers...</div>
//   if (error) return <div className="p-6 text-red-600">{error}</div>

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">

//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-6">
//         <div>
//           <h1 className="text-3xl font-bold text-indigo-700">Customers</h1>
//           <p className="text-gray-600">Manage distributors & retailers</p>
//         </div>

//         <button
//           onClick={() => setShowAdd(!showAdd)}
//           className="bg-indigo-600 text-white px-4 py-2 rounded"
//         >
//           {showAdd ? "Close" : "+ Add Customer"}
//         </button>
//       </div>

//       {/* ADD CUSTOMER */}
//       {showAdd && (
//         <div className="bg-white rounded shadow p-4 mb-6">
//           <AddCustomerForm
//             onSuccess={() => {
//               setShowAdd(false)
//               fetchCustomers()
//             }}
//           />
//         </div>
//       )}

//       {/* FILTERS */}
//       <div className="bg-white rounded shadow p-4 mb-6 flex gap-4">
//         <input
//           placeholder="Search customer"
//           value={search}
//           onChange={(e) => handleSearch(e.target.value)}
//           className="border px-3 py-2 rounded w-64"
//         />

//         {/* 🔥 BEAT DROPDOWN
//         <select
//           value={beatFilter}
//           onChange={(e) =>
//             handleBeatFilter(e.target.value ? Number(e.target.value) : "")
//           }
//           className="border px-3 py-2 rounded w-64"
//         >
//           <option value="">All Beats</option>
//           {beats.map((b) => (
//             <option key={b.id} value={b.id}>
//               {b.beat_name}
//             </option>
//           ))}
//           </select> */}
//       </div> 

//       {/* TABLE */}
//       <div className="bg-white rounded shadow overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="px-4 py-3 text-left">Name</th>
//               <th className="px-4 py-3 text-left">Phone</th>
//               <th className="px-4 py-3 text-left">Outstandings</th>
//               <th className="px-4 py-3 text-left">Status</th>
//               <th className="px-4 py-3 text-center">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {customers.length === 0 ? (
//               <tr>
//                 <td colSpan={4} className="text-center py-6 text-gray-500">
//                   No customers found
//                 </td>
//               </tr>
//             ) : (
//               customers.map((c) => (
//                 <tr key={c.id} className="border-b hover:bg-indigo-50">
//                   <td className="px-4 py-3">{c.name}</td>
//                   <td className="px-4 py-3">{c.phone || "-"}</td>

//                   {/* SHOW OUTSTANDINGS */}
//                   {/* <td className="px-4 py-3">
//                       ₹ {c.outstanding_amount ?? 0}
//                   </td> */}
//                   <td className="px-4 py-3">
//                     <span
//                       className={`font-semibold ${
//                         (c.outstanding_amount ?? 0) === 0
//                           ? "text-green-600"
//                           : (c.outstanding_amount ?? 0) > 50000
//                           ? "text-red-600"
//                           : "text-orange-500"
//                       }`}
//                     >
//                       ₹ {c.outstanding_amount ?? 0}
//                     </span>
//                   </td>

                  
//                   <td>
//                     <span
//                       style={{
//                         padding: "4px 10px",
//                         borderRadius: "20px",
//                         fontSize: "12px",
//                         fontWeight: 600,
//                         backgroundColor:
//                           c.status === "APPROVED"
//                             ? "#d4edda"
//                             : c.status === "DRAFT"
//                             ? "#fff3cd"
//                             : c.status === "SUBMITTED"
//                             ? "#cce5ff"
//                             : c.status === "REJECTED"
//                             ? "#f8d7da"
//                             : "#e2e3e5",
//                         color:
//                           c.status === "APPROVED"
//                             ? "#155724"
//                             : c.status === "DRAFT"
//                             ? "#856404"
//                             : c.status === "SUBMITTED"
//                             ? "#004085"
//                             : c.status === "REJECTED"
//                             ? "#721c24"
//                             : "#383d41",
//                       }}
//                     >
//                       {c.status}
//                     </span>
//                   </td>

//                   <td className="px-4 py-3 text-center space-x-4">
//                     <button
//                       onClick={() => viewCustomerDetails(c.id)}
//                       className="text-indigo-600 hover:underline"
//                     >
//                       View
//                     </button>

//                     <button
//                       onClick={() => setEditCustomer(c)}
//                       className="text-blue-600 hover:underline"
//                     >
                      
//                       Edit
//                     </button>



                 

//                   <button
//                     title="View Details"
//                     onClick={() => navigate(`/customers/${c.id}`)}
//                     className="p-1 rounded hover:bg-indigo-100 transition"
//                   >
//                     <Eye size={18} className="text-indigo-600" />
//                   </button>






//                     <button
//                       onClick={() => setDeleteId(c.id)}
//                       className="text-red-600 hover:underline"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* VIEW MODAL */}
//       {viewCustomer && (
//         <ViewCustomerModal
//           customer={viewCustomer}
//           onClose={() => setViewCustomer(null)}
//         />
//       )}

//       {/* EDIT MODAL */}
//       {editCustomer && (
//         <EditCustomerForm
//           customer={editCustomer}
//           onClose={() => setEditCustomer(null)}
//           onUpdated={fetchCustomers}
//         />
//       )}



//       {/* UI */}


//       {deleteId && (
//       <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">

//         <div className="bg-white rounded-2xl p-6 w-[400px] shadow-xl space-y-4">

//           <h2 className="text-xl font-bold text-red-600">
//             ⚠️ Delete Customer
//           </h2>

//           <p className="text-sm text-gray-600">
//             This action cannot be undone.  
//             Type <span className="font-bold">DELETE</span> to confirm.
//           </p>

//           <input
//             value={confirmText}
//             onChange={(e) => setConfirmText(e.target.value)}
//             placeholder="Type DELETE"
//             className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-red-400"
//           />

//           <div className="flex justify-end gap-3">

//             <button
//               onClick={() => {
//                 setDeleteId(null)
//                 setConfirmText("")
//               }}
//               className="px-4 py-2 border rounded-lg hover:bg-gray-100"
//             >
//               Cancel
//             </button>

//             <button
//               disabled={confirmText !== "DELETE"}
//               onClick={handleDeleteConfirm}
//               className={`px-4 py-2 rounded-lg text-white ${
//                 confirmText === "DELETE"
//                   ? "bg-red-600 hover:bg-red-700"
//                   : "bg-gray-300 cursor-not-allowed"
//               }`}
//             >
//               Delete
//             </button>

//           </div>

//         </div>
//       </div>
//     )}
//     </div>
    
    
//   )
// }










// import { useEffect, useState } from "react"
// import { api } from "../lib/api"
// import AddCustomerForm from "../components/AddCustomerForm"
// import EditCustomerForm from "../components/EditCustomerForm"
// import ViewCustomerModal from "../components/ViewCustomerModal"
// import { Eye, Pencil, Trash2, Search, Plus, ChevronLeft, ChevronRight } from "lucide-react"
// import { useNavigate } from "react-router-dom"

// /* ---------------- TYPES ---------------- */

// interface Customer {
//   id: number
//   name: string
//   phone?: string
//   short_name?: string
//   address?: string
//   city?: string
//   state?: string
//   country?: string
//   pincode?: string
//   customer_type?: string
//   status: string
//   beat_id?: number
//   beat_rel?: {
//     id: number
//     beat_name: string
//   }
//   credit_limit?: number
//   outstanding_amount?: number
//   demand_level?: string
// }

// interface Beat {
//   id: number
//   beat_name: string
// }

// /* ---------------- HELPERS ---------------- */

// const statusStyles: Record<string, { bg: string; text: string; dot: string }> = {
//   APPROVED: {
//     bg: "bg-green-50",
//     text: "text-green-700",
//     dot: "bg-green-500",
//   },
//   DRAFT: {
//     bg: "bg-yellow-50",
//     text: "text-yellow-700",
//     dot: "bg-yellow-400",
//   },
//   SUBMITTED: {
//     bg: "bg-blue-50",
//     text: "text-blue-700",
//     dot: "bg-blue-500",
//   },
//   REJECTED: {
//     bg: "bg-red-50",
//     text: "text-red-700",
//     dot: "bg-red-500",
//   },
// }

// const getStatusStyle = (status: string) =>
//   statusStyles[status] ?? { bg: "bg-gray-100", text: "text-gray-600", dot: "bg-gray-400" }

// const fmtAmount = (n: number) =>
//   "₹" + n.toLocaleString("en-IN")

// /* ---------------- PAGE ---------------- */

// export default function CustomersPage() {
//   const navigate = useNavigate()

//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [beats, setBeats] = useState<Beat[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")

//   const [search, setSearch] = useState("")
//   const [beatFilter, setBeatFilter] = useState<number | "">("")

//   const [showAdd, setShowAdd] = useState(false)
//   const [editCustomer, setEditCustomer] = useState<Customer | null>(null)
//   const [viewCustomer, setViewCustomer] = useState<Customer | null>(null)

//   const [deleteId, setDeleteId] = useState<number | null>(null)
//   const [confirmText, setConfirmText] = useState("")

//   /* ---------------- API CALLS ---------------- */

//   const fetchCustomers = async () => {
//     setLoading(true)
//     setError("")
//     try {
//       const res = await api.get("/customers/")
//       setCustomers(Array.isArray(res.data) ? res.data : [])
//     } catch (err) {
//       console.error(err)
//       setError("Failed to load customers")
//       setCustomers([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const fetchBeats = async () => {
//     try {
//       const res = await api.get("/beats/")
//       setBeats(Array.isArray(res.data) ? res.data : [])
//     } catch (err) {
//       console.error("Failed to load beats")
//     }
//   }

//   useEffect(() => {
//     fetchCustomers()
//     fetchBeats()
//   }, [])

//   /* ---------------- FILTER HANDLERS ---------------- */

//   const handleSearch = async (q: string) => {
//     setSearch(q)
//     if (!q) return fetchCustomers()
//     try {
//       const res = await api.get(`/customers/search/${q}`)
//       setCustomers(Array.isArray(res.data) ? res.data : [])
//     } catch {
//       setCustomers([])
//     }
//   }

//   const handleBeatFilter = async (beatId: number | "") => {
//     setBeatFilter(beatId)
//     if (!beatId) return fetchCustomers()
//     try {
//       const res = await api.get(`/customers/beat/${beatId}`)
//       setCustomers(Array.isArray(res.data) ? res.data : [])
//     } catch {
//       setCustomers([])
//     }
//   }

//   /* ---------------- DELETE ---------------- */

//   const handleDeleteConfirm = async () => {
//     try {
//       await api.delete(`/customers/${deleteId}`)
//       setCustomers((prev) => prev.filter((c) => c.id !== deleteId))
//       setDeleteId(null)
//       setConfirmText("")
//     } catch (err: any) {
//       alert(err?.response?.data?.detail || "Delete failed")
//     }
//   }

//   /* ---------------- VIEW ---------------- */

//   const viewCustomerDetails = async (id: number) => {
//     const res = await api.get(`/customers/${id}`)
//     setViewCustomer(res.data)
//   }

//   /* ---------------- STATS ---------------- */

//   const approved = customers.filter((c) => c.status === "APPROVED").length
//   const totalOutstanding = customers.reduce((acc, c) => acc + (c.outstanding_amount ?? 0), 0)
//   const highRisk = customers.filter((c) => (c.outstanding_amount ?? 0) > 50000).length

//   /* ---------------- LOADING / ERROR ---------------- */

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500 font-medium">Loading customers…</p>
//         </div>
//       </div>
//     )
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <p className="text-sm text-red-500">{error}</p>
//       </div>
//     )
//   }

//   /* ---------------- UI ---------------- */

//   return (
//     <div
//       className="min-h-screen bg-gray-50 p-6 space-y-5"
//       style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//     >

//       {/* ── HEADER ── */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">Customers</h1>
//           <p className="text-sm text-gray-500 mt-0.5">Manage distributors &amp; retailers</p>
//         </div>
//         <button
//           onClick={() => setShowAdd(true)}
//           className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
//         >
//           <Plus size={15} />
//           Add Customer
//         </button>
//       </div>

//       {/* ── STAT CARDS ── */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//         {[
//           { label: "Total Customers", value: customers.length, sub: "all records" },
//           { label: "Approved", value: approved, sub: `${customers.length ? Math.round((approved / customers.length) * 100) : 0}% approval rate` },
//           { label: "Total Outstanding", value: fmtAmount(totalOutstanding), sub: "across all customers" },
//           { label: "High Risk", value: highRisk, sub: "outstanding > ₹50,000" },
//         ].map((s) => (
//           <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
//             <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
//             <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
//             <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
//           </div>
//         ))}
//       </div>

//       {/* ── TOOLBAR ── */}
//       <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
//         <div className="relative flex-1 min-w-[180px]">
//           <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//           <input
//             value={search}
//             onChange={(e) => handleSearch(e.target.value)}
//             placeholder="Search customer…"
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
//           />
//         </div>

//         <select
//           value={beatFilter}
//           onChange={(e) => handleBeatFilter(e.target.value ? Number(e.target.value) : "")}
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition min-w-[160px] cursor-pointer"
//         >
//           <option value="">All Beats</option>
//           {beats.map((b) => (
//             <option key={b.id} value={b.id}>{b.beat_name}</option>
//           ))}
//         </select>
//       </div>

//       {/* ── ADD FORM ── */}
//       {showAdd && (
//         <div className="bg-white border border-gray-100 rounded-xl p-5">
//           <AddCustomerForm
//             onSuccess={() => {
//               setShowAdd(false)
//               fetchCustomers()
//             }}
//           />
//         </div>
//       )}

//       {/* ── TABLE ── */}
//       <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse">
//             <thead>
//               <tr className="bg-indigo-600">
//                 {[
//                   { label: "Name", align: "left" },
//                   { label: "Phone", align: "left" },
//                   { label: "Outstanding", align: "right" },
//                   { label: "Status", align: "left" },
//                   { label: "Actions", align: "center" },
//                 ].map((col) => (
//                   <th
//                     key={col.label}
//                     className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide text-${col.align}`}
//                   >
//                     {col.label}
//                   </th>
//                 ))}
//               </tr>
//             </thead>

//             <tbody>
//               {customers.length === 0 ? (
//                 <tr>
//                   <td colSpan={5} className="text-center py-16 text-gray-400 text-sm">
//                     No customers found
//                   </td>
//                 </tr>
//               ) : (
//                 customers.map((c, idx) => {
//                   const outstanding = c.outstanding_amount ?? 0
//                   const outstandingColor =
//                     outstanding === 0
//                       ? "text-green-600"
//                       : outstanding > 50000
//                       ? "text-red-600"
//                       : "text-orange-500"
//                   const st = getStatusStyle(c.status)

//                   return (
//                     <tr
//                       key={c.id}
//                       className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
//                         idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
//                       }`}
//                     >
//                       {/* Name */}
//                       <td className="px-4 py-3">
//                         <p
//                           onClick={() => navigate(`/customers/${c.id}`)}
//                           className="font-medium text-indigo-600 hover:underline cursor-pointer leading-snug"
//                         >
//                           {c.name}
//                         </p>
//                         {c.short_name && (
//                           <p className="text-[11px] text-gray-400 mt-0.5">{c.short_name}</p>
//                         )}
//                       </td>

//                       {/* Phone */}
//                       <td className="px-4 py-3 text-gray-600 font-mono text-[13px]">
//                         {c.phone || <span className="text-gray-300">—</span>}
//                       </td>

//                       {/* Outstanding */}
//                       <td className={`px-4 py-3 text-right font-mono font-semibold text-[13px] ${outstandingColor}`}>
//                         {fmtAmount(outstanding)}
//                       </td>

//                       {/* Status */}
//                       <td className="px-4 py-3">
//                         <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${st.bg} ${st.text}`}>
//                           <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
//                           {c.status}
//                         </span>
//                       </td>

//                       {/* Actions */}
//                       <td className="px-4 py-3">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             onClick={() => viewCustomerDetails(c.id)}
//                             className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
//                             aria-label={`View ${c.name}`}
//                           >
//                             <Eye size={13} />
//                           </button>

//                           <button
//                             onClick={() => setEditCustomer(c)}
//                             className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
//                             aria-label={`Edit ${c.name}`}
//                           >
//                             <Pencil size={13} />
//                           </button>

//                           <button
//                             onClick={() => setDeleteId(c.id)}
//                             className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
//                             aria-label={`Delete ${c.name}`}
//                           >
//                             <Trash2 size={13} />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   )
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Footer / Pagination */}
//         <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
//           <p className="text-xs text-gray-400">
//             Showing {customers.length} customer{customers.length !== 1 ? "s" : ""}
//           </p>
//           <div className="flex items-center gap-1">
//             <button
//               className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors"
//               aria-label="Previous page"
//             >
//               <ChevronLeft size={14} />
//             </button>
//             <button
//               className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors"
//               aria-label="Next page"
//             >
//               <ChevronRight size={14} />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ── VIEW MODAL ── */}
//       {viewCustomer && (
//         <ViewCustomerModal customer={viewCustomer} onClose={() => setViewCustomer(null)} />
//       )}

//       {/* ── EDIT MODAL ── */}
//       {editCustomer && (
//         <EditCustomerForm
//           customer={editCustomer}
//           onClose={() => setEditCustomer(null)}
//           onUpdated={fetchCustomers}
//         />
//       )}

//       {/* ── DELETE CONFIRM MODAL ── */}
//       {deleteId && (
//         <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
//           <div
//             className="bg-white rounded-2xl p-6 w-[400px] shadow-2xl space-y-4"
//             style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//           >
//             {/* Icon + title */}
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
//                 <Trash2 size={18} className="text-red-500" />
//               </div>
//               <div>
//                 <h2 className="text-[15px] font-semibold text-gray-900">Delete Customer</h2>
//                 <p className="text-[12px] text-gray-400">This action cannot be undone</p>
//               </div>
//             </div>

//             <div className="border-t border-gray-100" />

//             <p className="text-sm text-gray-600">
//               Type{" "}
//               <span className="font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
//                 DELETE
//               </span>{" "}
//               to confirm permanent removal.
//             </p>

//             <input
//               value={confirmText}
//               onChange={(e) => setConfirmText(e.target.value)}
//               placeholder="Type DELETE"
//               className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400/30 focus:border-red-400 transition"
//             />

//             <div className="flex justify-end gap-2 pt-1">
//               <button
//                 onClick={() => { setDeleteId(null); setConfirmText("") }}
//                 className="px-4 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 disabled={confirmText !== "DELETE"}
//                 onClick={handleDeleteConfirm}
//                 className={`px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${
//                   confirmText === "DELETE"
//                     ? "bg-red-600 hover:bg-red-700"
//                     : "bg-gray-200 text-gray-400 cursor-not-allowed"
//                 }`}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }











// import { useEffect, useState, useMemo } from "react"
// import { api } from "../lib/api"
// import AddCustomerForm from "../components/AddCustomerForm"
// import EditCustomerForm from "../components/EditCustomerForm"
// import ViewCustomerModal from "../components/ViewCustomerModal"
// import { Eye, Pencil, Trash2, Search, Plus, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react"
// import { useNavigate } from "react-router-dom"

// /* ---------------- TYPES ---------------- */

// interface Customer {
//   id: number
//   name: string
//   phone?: string
//   short_name?: string
//   address?: string
//   city?: string
//   state?: string
//   country?: string
//   pincode?: string
//   customer_type?: string
//   status: string
//   beat_id?: number
//   beat_rel?: {
//     id: number
//     beat_name: string
//   }
//   credit_limit?: number
//   outstanding_amount?: number
//   demand_level?: string
// }

// interface Beat {
//   id: number
//   beat_name: string
// }

// /* ---------------- SORT OPTIONS ---------------- */

// type SortKey = "name_asc" | "name_desc" | "outstanding_desc" | "outstanding_asc" | "status_asc" | ""

// const SORT_OPTIONS: { value: SortKey; label: string }[] = [
//   { value: "", label: "Default Order" },
//   { value: "name_asc", label: "Name: A → Z" },
//   { value: "name_desc", label: "Name: Z → A" },
//   { value: "outstanding_desc", label: "Outstanding: High → Low" },
//   { value: "outstanding_asc", label: "Outstanding: Low → High" },
//   { value: "status_asc", label: "Status: A → Z" },
// ]

// const sortCustomers = (customers: Customer[], sortKey: SortKey): Customer[] => {
//   if (!sortKey) return customers
//   const sorted = [...customers]
//   switch (sortKey) {
//     case "name_asc":
//       return sorted.sort((a, b) => a.name.localeCompare(b.name))
//     case "name_desc":
//       return sorted.sort((a, b) => b.name.localeCompare(a.name))
//     case "outstanding_desc":
//       return sorted.sort((a, b) => (b.outstanding_amount ?? 0) - (a.outstanding_amount ?? 0))
//     case "outstanding_asc":
//       return sorted.sort((a, b) => (a.outstanding_amount ?? 0) - (b.outstanding_amount ?? 0))
//     case "status_asc":
//       return sorted.sort((a, b) => a.status.localeCompare(b.status))
//     default:
//       return sorted
//   }
// }

// /* ---------------- HELPERS ---------------- */

// const statusStyles: Record<string, { bg: string; text: string; dot: string }> = {
//   APPROVED: {
//     bg: "bg-green-50",
//     text: "text-green-700",
//     dot: "bg-green-500",
//   },
//   DRAFT: {
//     bg: "bg-yellow-50",
//     text: "text-yellow-700",
//     dot: "bg-yellow-400",
//   },
//   SUBMITTED: {
//     bg: "bg-blue-50",
//     text: "text-blue-700",
//     dot: "bg-blue-500",
//   },
//   REJECTED: {
//     bg: "bg-red-50",
//     text: "text-red-700",
//     dot: "bg-red-500",
//   },
// }

// const getStatusStyle = (status: string) =>
//   statusStyles[status] ?? { bg: "bg-gray-100", text: "text-gray-600", dot: "bg-gray-400" }

// const fmtAmount = (n: number) =>
//   "₹" + n.toLocaleString("en-IN")

// /* ---------------- PAGE ---------------- */

// export default function CustomersPage() {
//   const navigate = useNavigate()

//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [beats, setBeats] = useState<Beat[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")

//   const [search, setSearch] = useState("")
//   const [beatFilter, setBeatFilter] = useState<number | "">("")
//   const [sortKey, setSortKey] = useState<SortKey>("")

//   const [showAdd, setShowAdd] = useState(false)
//   const [editCustomer, setEditCustomer] = useState<Customer | null>(null)
//   const [viewCustomer, setViewCustomer] = useState<Customer | null>(null)

//   const [deleteId, setDeleteId] = useState<number | null>(null)
//   const [confirmText, setConfirmText] = useState("")

//   /* ---------------- API CALLS ---------------- */

//   const fetchCustomers = async () => {
//     setLoading(true)
//     setError("")
//     try {
//       const res = await api.get("/customers/")
//       setCustomers(Array.isArray(res.data) ? res.data : [])
//     } catch (err) {
//       console.error(err)
//       setError("Failed to load customers")
//       setCustomers([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const fetchBeats = async () => {
//     try {
//       const res = await api.get("/beats/")
//       setBeats(Array.isArray(res.data) ? res.data : [])
//     } catch (err) {
//       console.error("Failed to load beats")
//     }
//   }

//   useEffect(() => {
//     fetchCustomers()
//     fetchBeats()
//   }, [])

//   /* ---------------- FILTER HANDLERS ---------------- */

//   const handleSearch = async (q: string) => {
//     setSearch(q)
//     if (!q) return fetchCustomers()
//     try {
//       const res = await api.get(`/customers/search/${q}`)
//       setCustomers(Array.isArray(res.data) ? res.data : [])
//     } catch {
//       setCustomers([])
//     }
//   }

//   const handleBeatFilter = async (beatId: number | "") => {
//     setBeatFilter(beatId)
//     if (!beatId) return fetchCustomers()
//     try {
//       const res = await api.get(`/customers/beat/${beatId}`)
//       setCustomers(Array.isArray(res.data) ? res.data : [])
//     } catch {
//       setCustomers([])
//     }
//   }

//   /* ---------------- SORTED CUSTOMERS ---------------- */

//   const displayedCustomers = useMemo(
//     () => sortCustomers(customers, sortKey),
//     [customers, sortKey]
//   )

//   /* ---------------- DELETE ---------------- */

//   const handleDeleteConfirm = async () => {
//     try {
//       await api.delete(`/customers/${deleteId}`)
//       setCustomers((prev) => prev.filter((c) => c.id !== deleteId))
//       setDeleteId(null)
//       setConfirmText("")
//     } catch (err: any) {
//       alert(err?.response?.data?.detail || "Delete failed")
//     }
//   }

//   /* ---------------- VIEW ---------------- */

//   const viewCustomerDetails = async (id: number) => {
//     const res = await api.get(`/customers/${id}`)
//     setViewCustomer(res.data)
//   }

//   /* ---------------- STATS ---------------- */

//   const approved = customers.filter((c) => c.status === "APPROVED").length
//   const totalOutstanding = customers.reduce((acc, c) => acc + (c.outstanding_amount ?? 0), 0)
//   const highRisk = customers.filter((c) => (c.outstanding_amount ?? 0) > 50000).length

//   /* ---------------- LOADING / ERROR ---------------- */

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500 font-medium">Loading customers…</p>
//         </div>
//       </div>
//     )
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <p className="text-sm text-red-500">{error}</p>
//       </div>
//     )
//   }

//   /* ---------------- UI ---------------- */

//   return (
//     <div
//       className="min-h-screen bg-gray-50 p-6 space-y-5"
//       style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//     >

//       {/* ── HEADER ── */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">Customers</h1>
//           <p className="text-sm text-gray-500 mt-0.5">Manage distributors &amp; retailers</p>
//         </div>
//         <button
//           onClick={() => setShowAdd(true)}
//           className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
//         >
//           <Plus size={15} />
//           Add Customer
//         </button>
//       </div>

//       {/* ── STAT CARDS ── */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//         {[
//           { label: "Total Customers", value: customers.length, sub: "all records" },
//           { label: "Approved", value: approved, sub: `${customers.length ? Math.round((approved / customers.length) * 100) : 0}% approval rate` },
//           { label: "Total Outstanding", value: fmtAmount(totalOutstanding), sub: "across all customers" },
//           { label: "High Risk", value: highRisk, sub: "outstanding > ₹50,000" },
//         ].map((s) => (
//           <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
//             <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
//             <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
//             <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
//           </div>
//         ))}
//       </div>

//       {/* ── TOOLBAR ── */}
//       <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
//         {/* Search */}
//         <div className="relative flex-1 min-w-[180px]">
//           <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//           <input
//             value={search}
//             onChange={(e) => handleSearch(e.target.value)}
//             placeholder="Search customer…"
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
//           />
//         </div>

//         {/* Beat filter */}
//         <select
//           value={beatFilter}
//           onChange={(e) => handleBeatFilter(e.target.value ? Number(e.target.value) : "")}
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition min-w-[160px] cursor-pointer"
//         >
//           <option value="">All Beats</option>
//           {beats.map((b) => (
//             <option key={b.id} value={b.id}>{b.beat_name}</option>
//           ))}
//         </select>

//         {/* Sort */}
//         <div className="relative">
//           <ArrowUpDown
//             size={14}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
//           />
//           <select
//             value={sortKey}
//             onChange={(e) => setSortKey(e.target.value as SortKey)}
//             className="py-2 pl-8 pr-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition min-w-[190px] cursor-pointer"
//           >
//             {SORT_OPTIONS.map((opt) => (
//               <option key={opt.value} value={opt.value}>
//                 {opt.label}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* ── ADD FORM ── */}
//       {showAdd && (
//         <div className="bg-white border border-gray-100 rounded-xl p-5">
//           <AddCustomerForm
//             onSuccess={() => {
//               setShowAdd(false)
//               fetchCustomers()
//             }}
//           />
//         </div>
//       )}

//       {/* ── TABLE ── */}
//       <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse">
//             <thead>
//               <tr className="bg-indigo-600">
//                 {[
//                   { label: "Name", align: "left" },
//                   { label: "Phone", align: "left" },
//                   { label: "Outstanding", align: "right" },
//                   { label: "Status", align: "left" },
//                   { label: "Actions", align: "center" },
//                 ].map((col) => (
//                   <th
//                     key={col.label}
//                     className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide text-${col.align}`}
//                   >
//                     {col.label}
//                   </th>
//                 ))}
//               </tr>
//             </thead>

//             <tbody>
//               {displayedCustomers.length === 0 ? (
//                 <tr>
//                   <td colSpan={5} className="text-center py-16 text-gray-400 text-sm">
//                     No customers found
//                   </td>
//                 </tr>
//               ) : (
//                 displayedCustomers.map((c, idx) => {
//                   const outstanding = c.outstanding_amount ?? 0
//                   const outstandingColor =
//                     outstanding === 0
//                       ? "text-green-600"
//                       : outstanding > 50000
//                       ? "text-red-600"
//                       : "text-orange-500"
//                   const st = getStatusStyle(c.status)

//                   return (
//                     <tr
//                       key={c.id}
//                       className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
//                         idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
//                       }`}
//                     >
//                       {/* Name */}
//                       <td className="px-4 py-3">
//                         <p
//                           onClick={() => navigate(`/customers/${c.id}`)}
//                           className="font-medium text-indigo-600 hover:underline cursor-pointer leading-snug"
//                         >
//                           {c.name}
//                         </p>
//                         {c.short_name && (
//                           <p className="text-[11px] text-gray-400 mt-0.5">{c.short_name}</p>
//                         )}
//                       </td>

//                       {/* Phone */}
//                       <td className="px-4 py-3 text-gray-600 font-mono text-[13px]">
//                         {c.phone || <span className="text-gray-300">—</span>}
//                       </td>

//                       {/* Outstanding */}
//                       <td className={`px-4 py-3 text-right font-mono font-semibold text-[13px] ${outstandingColor}`}>
//                         {fmtAmount(outstanding)}
//                       </td>

//                       {/* Status */}
//                       <td className="px-4 py-3">
//                         <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${st.bg} ${st.text}`}>
//                           <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
//                           {c.status}
//                         </span>
//                       </td>

//                       {/* Actions */}
//                       <td className="px-4 py-3">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             onClick={() => viewCustomerDetails(c.id)}
//                             className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
//                             aria-label={`View ${c.name}`}
//                           >
//                             <Eye size={13} />
//                           </button>

//                           <button
//                             onClick={() => setEditCustomer(c)}
//                             className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
//                             aria-label={`Edit ${c.name}`}
//                           >
//                             <Pencil size={13} />
//                           </button>

//                           <button
//                             onClick={() => setDeleteId(c.id)}
//                             className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
//                             aria-label={`Delete ${c.name}`}
//                           >
//                             <Trash2 size={13} />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   )
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Footer / Pagination */}
//         <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
//           <p className="text-xs text-gray-400">
//             Showing {displayedCustomers.length} customer{displayedCustomers.length !== 1 ? "s" : ""}
//             {sortKey && (
//               <span className="ml-2 text-indigo-400 font-medium">
//                 · sorted by {SORT_OPTIONS.find((o) => o.value === sortKey)?.label}
//               </span>
//             )}
//           </p>
//           <div className="flex items-center gap-1">
//             <button
//               className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors"
//               aria-label="Previous page"
//             >
//               <ChevronLeft size={14} />
//             </button>
//             <button
//               className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors"
//               aria-label="Next page"
//             >
//               <ChevronRight size={14} />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ── VIEW MODAL ── */}
//       {viewCustomer && (
//         <ViewCustomerModal customer={viewCustomer} onClose={() => setViewCustomer(null)} />
//       )}

//       {/* ── EDIT MODAL ── */}
//       {editCustomer && (
//         <EditCustomerForm
//           customer={editCustomer}
//           onClose={() => setEditCustomer(null)}
//           onUpdated={fetchCustomers}
//         />
//       )}

//       {/* ── DELETE CONFIRM MODAL ── */}
//       {deleteId && (
//         <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
//           <div
//             className="bg-white rounded-2xl p-6 w-[400px] shadow-2xl space-y-4"
//             style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//           >
//             {/* Icon + title */}
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
//                 <Trash2 size={18} className="text-red-500" />
//               </div>
//               <div>
//                 <h2 className="text-[15px] font-semibold text-gray-900">Delete Customer</h2>
//                 <p className="text-[12px] text-gray-400">This action cannot be undone</p>
//               </div>
//             </div>

//             <div className="border-t border-gray-100" />

//             <p className="text-sm text-gray-600">
//               Type{" "}
//               <span className="font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
//                 DELETE
//               </span>{" "}
//               to confirm permanent removal.
//             </p>

//             <input
//               value={confirmText}
//               onChange={(e) => setConfirmText(e.target.value)}
//               placeholder="Type DELETE"
//               className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400/30 focus:border-red-400 transition"
//             />

//             <div className="flex justify-end gap-2 pt-1">
//               <button
//                 onClick={() => { setDeleteId(null); setConfirmText("") }}
//                 className="px-4 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 disabled={confirmText !== "DELETE"}
//                 onClick={handleDeleteConfirm}
//                 className={`px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${
//                   confirmText === "DELETE"
//                     ? "bg-red-600 hover:bg-red-700"
//                     : "bg-gray-200 text-gray-400 cursor-not-allowed"
//                 }`}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }





import { useEffect, useState, useMemo } from "react"
import { api } from "../lib/api"
import AddCustomerForm from "../components/AddCustomerForm"
import EditCustomerForm from "../components/EditCustomerForm"
import ViewCustomerModal from "../components/ViewCustomerModal"
import {
  Eye, Pencil, Trash2, Search, Plus, ChevronLeft, ChevronRight,
  ArrowUpDown, Filter, X, ChevronsLeft, ChevronsRight,
} from "lucide-react"
import { useNavigate } from "react-router-dom"

/* ─────────────────────────── TYPES ─────────────────────────── */

interface Customer {
  id: number
  name: string
  phone?: string
  short_name?: string
  address?: string
  city?: string
  state?: string
  country?: string
  pincode?: string
  customer_type?: string
  status: string
  beat_id?: number
  beat_rel?: { id: number; beat_name: string }
  credit_limit?: number
  outstanding_amount?: number
  demand_level?: string
}

interface Beat {
  id: number
  beat_name: string
}

/* ─────────────────────────── SORT ─────────────────────────── */

type SortKey = "name_asc" | "name_desc" | "outstanding_desc" | "outstanding_asc" | "status_asc" | "credit_desc" | "credit_asc" | ""

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "", label: "Default Order" },
  { value: "name_asc", label: "Name: A → Z" },
  { value: "name_desc", label: "Name: Z → A" },
  { value: "outstanding_desc", label: "Outstanding: High → Low" },
  { value: "outstanding_asc", label: "Outstanding: Low → High" },
  { value: "credit_desc", label: "Credit Limit: High → Low" },
  { value: "credit_asc", label: "Credit Limit: Low → High" },
  { value: "status_asc", label: "Status: A → Z" },
]

const sortCustomers = (customers: Customer[], key: SortKey): Customer[] => {
  if (!key) return customers
  const s = [...customers]
  switch (key) {
    case "name_asc":         return s.sort((a, b) => a.name.localeCompare(b.name))
    case "name_desc":        return s.sort((a, b) => b.name.localeCompare(a.name))
    case "outstanding_desc": return s.sort((a, b) => (b.outstanding_amount ?? 0) - (a.outstanding_amount ?? 0))
    case "outstanding_asc":  return s.sort((a, b) => (a.outstanding_amount ?? 0) - (b.outstanding_amount ?? 0))
    case "credit_desc":      return s.sort((a, b) => (b.credit_limit ?? 0) - (a.credit_limit ?? 0))
    case "credit_asc":       return s.sort((a, b) => (a.credit_limit ?? 0) - (b.credit_limit ?? 0))
    case "status_asc":       return s.sort((a, b) => a.status.localeCompare(b.status))
    default:                 return s
  }
}

/* ─────────────────────────── CONSTANTS ─────────────────────── */

const PAGE_SIZE = 10

const STATUS_OPTIONS = ["APPROVED", "DRAFT", "SUBMITTED", "REJECTED"]
const CUSTOMER_TYPE_OPTIONS = ["DISTRIBUTOR", "RETAILER", "WHOLESALER", "DIRECT"]
const DEMAND_LEVEL_OPTIONS = ["HIGH", "MEDIUM", "LOW"]

const statusStyles: Record<string, { bg: string; text: string; dot: string }> = {
  APPROVED:  { bg: "bg-green-50",  text: "text-green-700",  dot: "bg-green-500"  },
  DRAFT:     { bg: "bg-yellow-50", text: "text-yellow-700", dot: "bg-yellow-400" },
  SUBMITTED: { bg: "bg-blue-50",   text: "text-blue-700",   dot: "bg-blue-500"   },
  REJECTED:  { bg: "bg-red-50",    text: "text-red-700",    dot: "bg-red-500"    },
}
const getStatusStyle = (s: string) =>
  statusStyles[s] ?? { bg: "bg-gray-100", text: "text-gray-600", dot: "bg-gray-400" }

const fmtAmount = (n: number) => "₹" + n.toLocaleString("en-IN")

/* ─────────────────────────── PAGE ──────────────────────────── */

export default function CustomersPage() {
  const navigate = useNavigate()

  /* raw data */
  const [allCustomers, setAllCustomers] = useState<Customer[]>([])
  const [beats, setBeats] = useState<Beat[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  /* filters */
  const [search, setSearch] = useState("")
  const [beatFilter, setBeatFilter] = useState<number | "">("")
  const [statusFilter, setStatusFilter] = useState("")
  const [typeFilter, setTypeFilter] = useState("")
  const [demandFilter, setDemandFilter] = useState("")
  const [cityFilter, setCityFilter] = useState("")
  const [minOutstanding, setMinOutstanding] = useState("")
  const [maxOutstanding, setMaxOutstanding] = useState("")
  const [minCredit, setMinCredit] = useState("")
  const [maxCredit, setMaxCredit] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  /* sort + pagination */
  const [sortKey, setSortKey] = useState<SortKey>("")
  const [page, setPage] = useState(1)

  /* modals */
  const [showAdd, setShowAdd] = useState(false)
  const [editCustomer, setEditCustomer] = useState<Customer | null>(null)
  const [viewCustomer, setViewCustomer] = useState<Customer | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [confirmText, setConfirmText] = useState("")

  /* ── Fetch ── */
  const fetchCustomers = async () => {
    setLoading(true); setError("")
    try {
      const res = await api.get("/customers/")
      setAllCustomers(Array.isArray(res.data) ? res.data : [])
    } catch {
      setError("Failed to load customers")
      setAllCustomers([])
    } finally { setLoading(false) }
  }

  const fetchBeats = async () => {
    try {
      const res = await api.get("/beats/")
      setBeats(Array.isArray(res.data) ? res.data : [])
    } catch { /* ignore */ }
  }

  useEffect(() => { fetchCustomers(); fetchBeats() }, [])

  /* ── Client-side filter pipeline ── */
  const filtered = useMemo(() => {
    let list = [...allCustomers]

    if (search.trim())
      list = list.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.phone?.includes(search) ||
        c.short_name?.toLowerCase().includes(search.toLowerCase())
      )

    if (beatFilter)
      list = list.filter(c => c.beat_id === beatFilter)

    if (statusFilter)
      list = list.filter(c => c.status === statusFilter)

    if (typeFilter)
      list = list.filter(c => c.customer_type === typeFilter)

    if (demandFilter)
      list = list.filter(c => c.demand_level === demandFilter)

    if (cityFilter.trim())
      list = list.filter(c => c.city?.toLowerCase().includes(cityFilter.toLowerCase()))

    if (minOutstanding !== "")
      list = list.filter(c => (c.outstanding_amount ?? 0) >= Number(minOutstanding))

    if (maxOutstanding !== "")
      list = list.filter(c => (c.outstanding_amount ?? 0) <= Number(maxOutstanding))

    if (minCredit !== "")
      list = list.filter(c => (c.credit_limit ?? 0) >= Number(minCredit))

    if (maxCredit !== "")
      list = list.filter(c => (c.credit_limit ?? 0) <= Number(maxCredit))

    return sortCustomers(list, sortKey)
  }, [
    allCustomers, search, beatFilter, statusFilter, typeFilter,
    demandFilter, cityFilter, minOutstanding, maxOutstanding,
    minCredit, maxCredit, sortKey,
  ])

  /* ── Reset page whenever filters change ── */
  useEffect(() => setPage(1), [
    search, beatFilter, statusFilter, typeFilter,
    demandFilter, cityFilter, minOutstanding, maxOutstanding,
    minCredit, maxCredit, sortKey,
  ])

  /* ── Pagination ── */
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  /* ── Active filter count ── */
  const activeFilterCount = [
    beatFilter, statusFilter, typeFilter, demandFilter, cityFilter,
    minOutstanding, maxOutstanding, minCredit, maxCredit,
  ].filter(Boolean).length

  const clearAllFilters = () => {
    setBeatFilter(""); setStatusFilter(""); setTypeFilter(""); setDemandFilter("")
    setCityFilter(""); setMinOutstanding(""); setMaxOutstanding("")
    setMinCredit(""); setMaxCredit(""); setSearch("")
  }

  /* ── Stats (from full list, not filtered) ── */
  const approved = allCustomers.filter(c => c.status === "APPROVED").length
  const totalOutstanding = allCustomers.reduce((a, c) => a + (c.outstanding_amount ?? 0), 0)
  const highRisk = allCustomers.filter(c => (c.outstanding_amount ?? 0) > 50000).length

  /* ── Delete ── */
  const handleDeleteConfirm = async () => {
    try {
      await api.delete(`/customers/${deleteId}`)
      setAllCustomers(prev => prev.filter(c => c.id !== deleteId))
      setDeleteId(null); setConfirmText("")
    } catch (err: any) {
      alert(err?.response?.data?.detail || "Delete failed")
    }
  }

  /* ── View ── */
  const viewCustomerDetails = async (id: number) => {
    const res = await api.get(`/customers/${id}`)
    setViewCustomer(res.data)
  }

  /* ── Unique cities for filter ── */
  const cities = useMemo(() =>
    [...new Set(allCustomers.map(c => c.city).filter(Boolean))] as string[],
    [allCustomers]
  )

  /* ── Loading / Error ── */
  if (loading)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 font-medium">Loading customers…</p>
        </div>
      </div>
    )

  if (error)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-sm text-red-500">{error}</p>
      </div>
    )

  /* ─────────────────────────── UI ─────────────────────────── */
  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-5" style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}>

      {/* ── HEADER ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">Customers</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage distributors &amp; retailers</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={15} /> Add Customer
        </button>
      </div>

      {/* ── STAT CARDS ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Customers",    value: allCustomers.length, sub: "all records" },
          { label: "Approved",           value: approved, sub: `${allCustomers.length ? Math.round((approved / allCustomers.length) * 100) : 0}% approval rate` },
          { label: "Total Outstanding",  value: fmtAmount(totalOutstanding), sub: "across all customers" },
          { label: "High Risk",          value: highRisk, sub: "outstanding > ₹50,000" },
        ].map(s => (
          <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
            <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
            <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
            <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* ── TOOLBAR ── */}
      <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
        {/* Search */}
        <div className="relative flex-1 min-w-[180px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, phone, short name…"
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        {/* Sort */}
        <div className="relative">
          <ArrowUpDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <select
            value={sortKey}
            onChange={e => setSortKey(e.target.value as SortKey)}
            className="py-2 pl-8 pr-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition min-w-[200px] cursor-pointer"
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Filter toggle */}
        <button
          onClick={() => setShowFilters(p => !p)}
          className={`inline-flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-lg border transition-colors ${
            showFilters || activeFilterCount > 0
              ? "bg-indigo-50 border-indigo-300 text-indigo-700"
              : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
          }`}
        >
          <Filter size={14} />
          Filters
          {activeFilterCount > 0 && (
            <span className="bg-indigo-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>

        {/* Clear all */}
        {(activeFilterCount > 0 || search) && (
          <button
            onClick={clearAllFilters}
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-500 transition-colors"
          >
            <X size={13} /> Clear
          </button>
        )}
      </div>

      {/* ── ADVANCED FILTERS PANEL ── */}
      {showFilters && (
        <div className="bg-white border border-gray-100 rounded-xl px-4 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">

          {/* Beat */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Beat</label>
            <select
              value={beatFilter}
              onChange={e => setBeatFilter(e.target.value ? Number(e.target.value) : "")}
              className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition cursor-pointer"
            >
              <option value="">All Beats</option>
              {beats.map(b => <option key={b.id} value={b.id}>{b.beat_name}</option>)}
            </select>
          </div>

          {/* Status */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Status</label>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition cursor-pointer"
            >
              <option value="">All Statuses</option>
              {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Customer Type */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Customer Type</label>
            <select
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
              className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition cursor-pointer"
            >
              <option value="">All Types</option>
              {CUSTOMER_TYPE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {/* Demand Level */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Demand Level</label>
            <select
              value={demandFilter}
              onChange={e => setDemandFilter(e.target.value)}
              className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition cursor-pointer"
            >
              <option value="">All Levels</option>
              {DEMAND_LEVEL_OPTIONS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          {/* City */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">City</label>
            <select
              value={cityFilter}
              onChange={e => setCityFilter(e.target.value)}
              className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition cursor-pointer"
            >
              <option value="">All Cities</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Outstanding range */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Outstanding Min (₹)</label>
            <input
              type="number" min={0}
              value={minOutstanding}
              onChange={e => setMinOutstanding(e.target.value)}
              placeholder="e.g. 0"
              className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Outstanding Max (₹)</label>
            <input
              type="number" min={0}
              value={maxOutstanding}
              onChange={e => setMaxOutstanding(e.target.value)}
              placeholder="e.g. 100000"
              className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
            />
          </div>

          {/* Credit limit range */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Credit Limit Min (₹)</label>
            <input
              type="number" min={0}
              value={minCredit}
              onChange={e => setMinCredit(e.target.value)}
              placeholder="e.g. 0"
              className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Credit Limit Max (₹)</label>
            <input
              type="number" min={0}
              value={maxCredit}
              onChange={e => setMaxCredit(e.target.value)}
              placeholder="e.g. 500000"
              className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
            />
          </div>
        </div>
      )}

      {/* ── ADD FORM ── */}
      {showAdd && (
        <div className="bg-white border border-gray-100 rounded-xl p-5">
          <AddCustomerForm onSuccess={() => { setShowAdd(false); fetchCustomers() }} />
        </div>
      )}

      {/* ── TABLE ── */}
      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-600">
                {[
                  { label: "#",           align: "left"   },
                  { label: "Name",        align: "left"   },
                  { label: "Phone",       align: "left"   },
                  { label: "Type",        align: "left"   },
                  { label: "City",        align: "left"   },
                  { label: "Beat",        align: "left"   },
                  { label: "Credit Limit",align: "right"  },
                  { label: "Outstanding", align: "right"  },
                  { label: "Demand",      align: "center" },
                  { label: "Status",      align: "left"   },
                  { label: "Actions",     align: "center" },
                ].map(col => (
                  <th
                    key={col.label}
                    className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide text-${col.align}`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={11} className="text-center py-16 text-gray-400 text-sm">
                    No customers found
                  </td>
                </tr>
              ) : (
                paginated.map((c, idx) => {
                  const outstanding = c.outstanding_amount ?? 0
                  const outColor = outstanding === 0 ? "text-green-600" : outstanding > 50000 ? "text-red-600" : "text-orange-500"
                  const st = getStatusStyle(c.status)
                  const rowNum = (page - 1) * PAGE_SIZE + idx + 1

                  const demandColors: Record<string, string> = {
                    HIGH:   "bg-red-50 text-red-600",
                    MEDIUM: "bg-yellow-50 text-yellow-600",
                    LOW:    "bg-green-50 text-green-600",
                  }

                  return (
                    <tr
                      key={c.id}
                      className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}
                    >
                      {/* Row # */}
                      <td className="px-4 py-3 text-[12px] text-gray-400 font-mono">{rowNum}</td>

                      {/* Name */}
                      <td className="px-4 py-3">
                        <p
                          onClick={() => navigate(`/customers/${c.id}`)}
                          className="font-medium text-indigo-600 hover:underline cursor-pointer leading-snug"
                        >
                          {c.name}
                        </p>
                        {c.short_name && <p className="text-[11px] text-gray-400 mt-0.5">{c.short_name}</p>}
                      </td>

                      {/* Phone */}
                      <td className="px-4 py-3 text-gray-600 font-mono text-[13px]">
                        {c.phone || <span className="text-gray-300">—</span>}
                      </td>

                      {/* Type */}
                      <td className="px-4 py-3 text-gray-500 text-[12px]">
                        {c.customer_type || <span className="text-gray-300">—</span>}
                      </td>

                      {/* City */}
                      <td className="px-4 py-3 text-gray-500 text-[12px]">
                        {c.city || <span className="text-gray-300">—</span>}
                      </td>

                      {/* Beat */}
                      <td className="px-4 py-3 text-gray-500 text-[12px]">
                        {c.beat_rel?.beat_name || <span className="text-gray-300">—</span>}
                      </td>

                      {/* Credit Limit */}
                      <td className="px-4 py-3 text-right font-mono text-[13px] text-gray-600">
                        {c.credit_limit != null ? fmtAmount(c.credit_limit) : <span className="text-gray-300">—</span>}
                      </td>

                      {/* Outstanding */}
                      <td className={`px-4 py-3 text-right font-mono font-semibold text-[13px] ${outColor}`}>
                        {fmtAmount(outstanding)}
                      </td>

                      {/* Demand */}
                      <td className="px-4 py-3 text-center">
                        {c.demand_level ? (
                          <span className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full ${demandColors[c.demand_level] ?? "bg-gray-100 text-gray-500"}`}>
                            {c.demand_level}
                          </span>
                        ) : <span className="text-gray-300 text-[12px]">—</span>}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${st.bg} ${st.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                          {c.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => viewCustomerDetails(c.id)}
                            className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                            aria-label={`View ${c.name}`}
                          ><Eye size={13} /></button>

                          <button
                            onClick={() => setEditCustomer(c)}
                            className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                            aria-label={`Edit ${c.name}`}
                          ><Pencil size={13} /></button>

                          <button
                            onClick={() => setDeleteId(c.id)}
                            className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
                            aria-label={`Delete ${c.name}`}
                          ><Trash2 size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* ── PAGINATION FOOTER ── */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 flex-wrap gap-2">
          {/* Left: result info */}
          <p className="text-xs text-gray-400">
            Showing{" "}
            <span className="font-medium text-gray-600">
              {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)}
            </span>{" "}
            of{" "}
            <span className="font-medium text-gray-600">{filtered.length}</span>{" "}
            customer{filtered.length !== 1 ? "s" : ""}
            {activeFilterCount > 0 && (
              <span className="ml-1 text-indigo-400">(filtered from {allCustomers.length})</span>
            )}
          </p>

          {/* Right: page controls */}
          <div className="flex items-center gap-1">
            {/* First */}
            <button
              onClick={() => setPage(1)}
              disabled={page === 1}
              className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="First page"
            ><ChevronsLeft size={13} /></button>

            {/* Prev */}
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            ><ChevronLeft size={14} /></button>

            {/* Page numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .reduce<(number | "...")[]>((acc, p, idx, arr) => {
                if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("...")
                acc.push(p)
                return acc
              }, [])
              .map((p, i) =>
                p === "..." ? (
                  <span key={`ellipsis-${i}`} className="text-xs text-gray-300 px-1">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p as number)}
                    className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                      page === p
                        ? "bg-indigo-600 text-white border border-indigo-600"
                        : "border border-gray-200 text-gray-500 hover:bg-gray-50"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}

            {/* Next */}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            ><ChevronRight size={14} /></button>

            {/* Last */}
            <button
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
              className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Last page"
            ><ChevronsRight size={13} /></button>
          </div>
        </div>
      </div>

      {/* ── VIEW MODAL ── */}
      {viewCustomer && (
        <ViewCustomerModal customer={viewCustomer} onClose={() => setViewCustomer(null)} />
      )}

      {/* ── EDIT MODAL ── */}
      {editCustomer && (
        <EditCustomerForm
          customer={editCustomer}
          onClose={() => setEditCustomer(null)}
          onUpdated={fetchCustomers}
        />
      )}

      {/* ── DELETE CONFIRM ── */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[400px] shadow-2xl space-y-4" style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                <Trash2 size={18} className="text-red-500" />
              </div>
              <div>
                <h2 className="text-[15px] font-semibold text-gray-900">Delete Customer</h2>
                <p className="text-[12px] text-gray-400">This action cannot be undone</p>
              </div>
            </div>

            <div className="border-t border-gray-100" />

            <p className="text-sm text-gray-600">
              Type{" "}
              <span className="font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">DELETE</span>{" "}
              to confirm permanent removal.
            </p>

            <input
              value={confirmText}
              onChange={e => setConfirmText(e.target.value)}
              placeholder="Type DELETE"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400/30 focus:border-red-400 transition"
            />

            <div className="flex justify-end gap-2 pt-1">
              <button
                onClick={() => { setDeleteId(null); setConfirmText("") }}
                className="px-4 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
              >Cancel</button>
              <button
                disabled={confirmText !== "DELETE"}
                onClick={handleDeleteConfirm}
                className={`px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors ${
                  confirmText === "DELETE" ? "bg-red-600 hover:bg-red-700" : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}