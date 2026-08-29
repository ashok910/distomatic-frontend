// // // "use client"

// // // import { useEffect, useState } from "react"
// // // import { useNavigate, useParams } from "react-router-dom"
// // // import { api } from "../lib/api"
// // // import EditCustomerForm from "../components/EditCustomerForm"

// // // /* ================= WORKFLOW ================= */

// // // const workflowSteps = [
// // //   "DRAFT",
// // //   "SUBMITTED",
// // //   "APPROVED",
  
// // // ]

// // // const getStatusColor = (status?: string) => {
// // //   switch (status) {
// // //     case "DRAFT":
// // //       return "bg-yellow-100 text-yellow-800"
// // //     case "SUBMITTED":
// // //       return "bg-blue-100 text-blue-700"
// // //     case "APPROVED":
// // //       return "bg-indigo-100 text-indigo-700"
// // //     case "REJECTED":
// // //       return "bg-red-100 text-red-700"
// // //     default:
// // //       return "bg-gray-200 text-gray-700"
// // //   }
// // // }

// // // interface Customer {
// // //   id: number
// // //   name: string
// // //   status: string
// // //   rejection_reason?: string
// // //   short_name?: string
// // //   owner_name?: string
// // //   phone?: string
// // //   address?: string
// // //   city?: string
// // //   state?: string
// // //   country?: string
// // //   pincode?: string
// // //   beat_name?: string
// // //   customer_type?: string
// // //   credit_limit?: number
// // //   outstanding_amount?: number
// // //   latitude?: number
// // //   longitude?: number
// // // }

// // // /* ================= COMPONENT ================= */

// // // export default function CustomerDetailsPage() {
// // //   const { id } = useParams()
// // //   const navigate = useNavigate()

// // //   const [customer, setCustomer] = useState<Customer | null>(null)
// // //   const [loading, setLoading] = useState(true)

// // //   const [isEditing, setIsEditing] = useState(false)
// // //   const user = JSON.parse(localStorage.getItem("user") || "{}")
// // //   const role = user?.role

// // //   const isSales = role === "SALES_AGENT"
// // //   const isFinancial = role === "FINANCIAL_AGENT"
// // //   const isOwner = role === "OWNER_AGENT" || role === "OWNER"

// // //   useEffect(() => {
// // //     loadCustomer()
// // //   }, [id])

// // //   const loadCustomer = async () => {
// // //     try {
// // //       setLoading(true)
// // //       const res = await api.get(`/customers/${id}`)
// // //       setCustomer(res.data)
// // //     } catch (err: any) {
// // //       alert(err?.response?.data?.detail || "Failed to load customer")
// // //     } finally {
// // //       setLoading(false)
// // //     }
// // //   }

// // //   /* ================= ACTION HANDLER ================= */

// // //   const changeStatus = async (action: string, payload?: any) => {
// // //     try {
// // //       await api.put(`/customers/${id}/${action}`, payload || {})
// // //       await loadCustomer()
// // //     } catch (err: any) {
// // //       alert(err?.response?.data?.detail || "Action failed")
// // //     }
// // //   }

// // //   if (loading) return <div className="p-6">Loading...</div>
// // //   if (!customer) return <div className="p-6">Customer not found</div>

// // //   if (isEditing && customer) {
// // //     return (
// // //       <EditCustomerForm
// // //         customer={customer}
// // //         onClose={() => setIsEditing(false)}
// // //         onUpdated={loadCustomer}
// // //       />
// // //     )
// // //   }
// // //   const currentStepIndex =
// // //   customer.status === "REJECTED"
// // //     ? 1
// // //     : workflowSteps.indexOf(customer.status || "DRAFT")

// // //   const canEdit =
// // //     ["DRAFT", "REJECTED"].includes(customer.status) &&
// // //     (isSales || isOwner)

// // //   return (
// // //     <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

// // //       {/* ================= HEADER ================= */}

// // //       <div className="bg-white p-6 rounded-2xl shadow space-y-4">

// // //         <div className="flex justify-between flex-wrap gap-6">

// // //           <div>
// // //             <h1 className="text-2xl font-bold">
// // //               {customer.name}
// // //             </h1>

// // //             <p className="text-gray-600 mt-1">
// // //               Beat: {customer.beat_name || "-"}
// // //             </p>

// // //             <span
// // //               className={`inline-block mt-3 px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(customer.status)}`}
// // //             >
// // //               {customer.status}
// // //             </span>

// // //             {customer.status === "REJECTED" &&
// // //               customer.rejection_reason && (
// // //                 <p className="mt-2 text-sm text-red-600">
// // //                   Reason: {customer.rejection_reason}
// // //                 </p>
// // //               )}
// // //           </div>

// // //           <div className="mt-4 bg-white p-4 rounded-xl shadow border">
// // //   <h3 className="font-semibold text-gray-800 mb-4">
// // //     Activity Timeline
// // //   </h3>

// // //   <div className="relative border-l-2 border-gray-200 ml-3">

// // //     {/* CREATED */}
// // //     {customer.created_at && (
// // //       <div className="mb-6 ml-4">
// // //         <div className="absolute w-3 h-3 bg-green-500 rounded-full -left-1.5"></div>
// // //         <p className="text-sm font-medium text-gray-800">
// // //           Created
// // //         </p>
// // //         <p className="text-xs text-gray-500">
// // //           {new Date(customer.created_at).toLocaleString()}
// // //         </p>
// // //         {customer.created_by_user && (
// // //           <p className="text-xs text-gray-600">
// // //             by {customer.created_by_user.name} ({customer.created_by_user.role})
// // //           </p>
// // //         )}
// // //       </div>
// // //     )}

// // //     {/* UPDATED */}
// // //     {customer.updated_at && (
// // //       <div className="mb-6 ml-4">
// // //         <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-1.5"></div>
// // //         <p className="text-sm font-medium text-gray-800">
// // //           Updated
// // //         </p>
// // //         <p className="text-xs text-gray-500">
// // //           {new Date(customer.updated_at).toLocaleString()}
// // //         </p>
// // //         {customer.updated_by_user && (
// // //           <p className="text-xs text-gray-600">
// // //             by {customer.updated_by_user.name} ({customer.updated_by_user.role})
// // //           </p>
// // //         )}
// // //       </div>
// // //     )}

// // //     {/* APPROVED */}
// // //     {customer.approved_at && (
// // //       <div className="mb-6 ml-4">
// // //         <div className="absolute w-3 h-3 bg-green-600 rounded-full -left-1.5"></div>
// // //         <p className="text-sm font-medium text-green-700">
// // //           Approved
// // //         </p>
// // //         <p className="text-xs text-gray-500">
// // //           {new Date(customer.approved_at).toLocaleString()}
// // //         </p>
// // //         {customer.approved_by_user && (
// // //           <p className="text-xs text-gray-600">
// // //             by {customer.approved_by_user.name} ({customer.approved_by_user.role})
// // //           </p>
// // //         )}
// // //       </div>
// // //     )}

// // //     {/* DELETED */}
// // //     {customer.deleted_at && (
// // //       <div className="mb-2 ml-4">
// // //         <div className="absolute w-3 h-3 bg-red-500 rounded-full -left-1.5"></div>
// // //         <p className="text-sm font-medium text-red-600">
// // //           Deleted
// // //         </p>
// // //         <p className="text-xs text-gray-500">
// // //           {new Date(customer.deleted_at).toLocaleString()}
// // //         </p>
// // //         {customer.deleted_by_user && (
// // //           <p className="text-xs text-gray-600">
// // //             by {customer.deleted_by_user.name} ({customer.deleted_by_user.role})
// // //           </p>
// // //         )}
// // //       </div>
// // //     )}

// // //   </div>
// // // </div>

// // //         </div>


        

// // //         {/* WORKFLOW STEPPER */}
        

        
// // //         <div className="flex justify-between mt-6">
// // //           {workflowSteps.map((step, idx) => {
// // //             const active = idx <= currentStepIndex

// // //             return (
// // //               <div key={step} className="flex-1 text-center">
// // //                 <div
// // //                   className={`mx-auto w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
// // //                     active
// // //                       ? "bg-indigo-600 text-white"
// // //                       : "bg-gray-200 text-gray-600"
// // //                   }`}
// // //                 >
// // //                   {idx + 1}
// // //                 </div>
// // //                 <p className="text-xs mt-2">
// // //                   {step}
// // //                 </p>
// // //               </div>
// // //             )
// // //           })}
// // //         </div>
// // //       </div>

// // //       {/* ================= ACTION BAR ================= */}

// // //       <div className="bg-white p-4 rounded-2xl shadow flex flex-wrap gap-3">

// // //         {/* EDIT */}
// // //         {/* {canEdit && (
// // //           <button
// // //             onClick={() => navigate(`/customers/edit/${id}`)}
// // //             className="px-4 py-2 bg-blue-600 text-white rounded"
// // //           >
// // //             Edit
// // //           </button>
// // //         )} */}

// // //         {canEdit && (
// // //         <button
// // //             onClick={() => setIsEditing(true)}
// // //             className="px-4 py-2 bg-blue-600 text-white rounded"
// // //         >
// // //             Edit
// // //         </button>
// // //         )}

// // //         {/* SUBMIT */}
// // //         {(customer.status === "DRAFT" ||
// // //         customer.status === "REJECTED") &&
// // //         (isSales || isOwner) && (
// // //             <button
// // //               onClick={() => changeStatus("release")}
// // //               className="px-4 py-2 bg-indigo-600 text-white rounded"
// // //             >
// // //               Submit
// // //             </button>
// // //           )}

// // //         {/* APPROVE / REJECT */}
// // //         {customer.status === "SUBMITTED" &&
// // //           (isFinancial || isOwner) && (
// // //             <>
// // //               <button
// // //                 onClick={() => changeStatus("approve")}
// // //                 className="px-4 py-2 bg-green-600 text-white rounded"
// // //               >
// // //                 Approve
// // //               </button>

// // //               <button
// // //                 onClick={() => {
// // //                   const reason = prompt("Enter rejection reason")
// // //                   if (!reason) return
// // //                   changeStatus("reject", { reason })
// // //                 }}
// // //                 className="px-4 py-2 bg-red-600 text-white rounded"
// // //               >
// // //                 Reject
// // //               </button>
// // //             </>
// // //           )}

// // //        {/* RIGHT SIDE REJECT BOX */}
// // //         {customer.status === "REJECTED" && customer.reject_reason && (
// // //           <div className="bg-red-100 text-red-700 px-4 py-2 rounded-lg text-sm shadow-sm">
// // //             ❌ {customer.reject_reason}
// // //             <div className="text-xs text-gray-600">
// // //               by {customer.updated_by_user?.name} ({customer.updated_by_user?.role})
// // //             </div>
// // //           </div>
// // //         )}
        
// // //       </div>

// // //       {/* ================= DETAILS CARD ================= */}

// // //       <div className="bg-white rounded-2xl shadow p-6 space-y-3 text-sm">

// // //         <DetailRow label="Short Name" value={customer.short_name} />
// // //         <DetailRow label="Owner Name" value={customer.owner_name} />
// // //         <DetailRow label="Phone" value={customer.phone} />
// // //         <DetailRow label="Address" value={customer.address} />
// // //         <DetailRow label="City" value={customer.city} />
// // //         <DetailRow label="State" value={customer.state} />
// // //         <DetailRow label="Country" value={customer.country} />
// // //         <DetailRow label="Pincode" value={customer.pincode} />
// // //         <DetailRow label="Customer Type" value={customer.customer_type} />
// // //         <DetailRow label="Credit Limit" value={customer.credit_limit} />
// // //         <DetailRow label="Outstanding" value={customer.outstanding_amount} />
// // //         <DetailRow label="Latitude" value={customer.latitude} />
// // //         <DetailRow label="Longitude" value={customer.longitude} />

// // //       </div>


      

// // //     </div>
// // //   )
// // // }

// // // /* ================= HELPER COMPONENT ================= */

// // // function DetailRow({ label, value }: any) {
// // //   return (
// // //     <div className="flex justify-between border-b pb-2">
// // //       <span className="text-gray-600">{label}</span>
// // //       <span className="font-medium">{value ?? "-"}</span>
// // //     </div>
// // //   )
// // // }













// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate, useParams } from "react-router-dom"
// import { api } from "../lib/api"
// import EditCustomerForm from "../components/EditCustomerForm"

// /* ================= WORKFLOW ================= */

// const workflowSteps = [
//   "DRAFT",
//   "SUBMITTED",
//   "APPROVED",
  
// ]

// const getStatusColor = (status?: string) => {
//   switch (status) {
//     case "DRAFT":
//       return "bg-yellow-100 text-yellow-800"
//     case "SUBMITTED":
//       return "bg-blue-100 text-blue-700"
//     case "APPROVED":
//       return "bg-indigo-100 text-indigo-700"
//     case "REJECTED":
//       return "bg-red-100 text-red-700"
//     default:
//       return "bg-gray-200 text-gray-700"
//   }
// }

// interface Customer {
//   id: number
//   name: string
//   status: string
//   reject_reason?: string
//   short_name?: string
//   owner_name?: string
//   phone?: string
//   address?: string
//   city?: string
//   state?: string
//   country?: string
//   pincode?: string
//   beat_name?: string
//   customer_type?: string
//   credit_limit?: number
//   outstanding_amount?: number
//   latitude?: number
//   longitude?: number
// }

// /* ================= COMPONENT ================= */

// export default function CustomerDetailsPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [customer, setCustomer] = useState<Customer | null>(null)
//   const [loading, setLoading] = useState(true)

//   const [isEditing, setIsEditing] = useState(false)
//   const user = JSON.parse(localStorage.getItem("user") || "{}")
//   const role = user?.role

//   const isSales = role === "SALES_AGENT"
//   const isFinancial = role === "FINANCIAL_AGENT"
//   const isOwner = role === "OWNER_AGENT" || role === "OWNER"
//   const [showTimeline, setShowTimeline] = useState(false)

//   useEffect(() => {
//     loadCustomer()
//   }, [id])

//   const loadCustomer = async () => {
//     try {
//       setLoading(true)
//       const res = await api.get(`/customers/${id}`)
//       setCustomer(res.data)
//     } catch (err: any) {
//       alert(err?.response?.data?.detail || "Failed to load customer")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= ACTION HANDLER ================= */

//   const changeStatus = async (action: string, payload?: any) => {
//     try {
//       await api.put(`/customers/${id}/${action}`, payload || {})
//       await loadCustomer()
//     } catch (err: any) {
//       alert(err?.response?.data?.detail || "Action failed")
//     }
//   }

//   if (loading) return <div className="p-6">Loading...</div>
//   if (!customer) return <div className="p-6">Customer not found</div>

//   if (isEditing && customer) {
//     return (
//       <EditCustomerForm
//         customer={customer}
//         onClose={() => setIsEditing(false)}
//         onUpdated={loadCustomer}
//       />
//     )
//   }
//   const currentStepIndex =
//   customer.status === "REJECTED"
//     ? 1
//     : workflowSteps.indexOf(customer.status || "DRAFT")

//   const canEdit =
//     ["DRAFT", "REJECTED"].includes(customer.status) &&
//     (isSales || isOwner)

//   return (
//     <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

//       {/* ================= HEADER ================= */}

//       <div className="bg-white p-6 rounded-2xl shadow space-y-4">

//         <div className="flex justify-between flex-wrap gap-6">

//           <div>
//             <h1 className="text-2xl font-bold">
//               {customer.name}
//             </h1>

//             <p className="text-gray-600 mt-1">
//               Beat: {customer.beat_name || "-"}
//             </p>

//             <span
//               className={`inline-block mt-3 px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(customer.status)}`}
//             >
//               {customer.status}
//             </span>

//             {/* {customer.status === "REJECTED" &&
//               customer.reject_reason && (
//                 <p className="mt-2 text-sm text-red-600">
//                   Reason: {customer.reject_reason}
//                 </p>
//               )} */}
//           </div>
//           <button
//             onClick={() => setShowTimeline(true)}
//             className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium shadow"
//           >
//             🕒 Activity
//           </button>
//         </div>


        

//         {/* WORKFLOW STEPPER */}
        

        
//         <div className="flex justify-between mt-6">
//           {workflowSteps.map((step, idx) => {
//             const active = idx <= currentStepIndex

//             return (
//               <div key={step} className="flex-1 text-center">
//                 <div
//                   className={`mx-auto w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
//                     active
//                       ? "bg-indigo-600 text-white"
//                       : "bg-gray-200 text-gray-600"
//                   }`}
//                 >
//                   {idx + 1}
//                 </div>
//                 <p className="text-xs mt-2">
//                   {step}
//                 </p>
//               </div>
//             )
//           })}
//         </div>
//       </div>

//       {/* ================= ACTION BAR ================= */}

//       <div className="bg-white p-4 rounded-2xl shadow flex items-center justify-between">

//       {/* LEFT SIDE BUTTONS */}
//       <div className="flex gap-3">

//         {canEdit && (
//           <button
//             onClick={() => setIsEditing(true)}
//             className="px-4 py-2 bg-blue-600 text-white rounded"
//           >
//             Edit
//           </button>
//         )}

//         {(customer.status === "DRAFT" || customer.status === "REJECTED") &&
//           (isSales || isOwner) && (
//             <button
//               onClick={() => changeStatus("release")}
//               className="px-4 py-2 bg-indigo-600 text-white rounded"
//             >
//               Submit
//             </button>
//           )}

//         {customer.status === "SUBMITTED" &&
//           (isFinancial || isOwner) && (
//             <>
//               <button
//                 onClick={() => changeStatus("approve")}
//                 className="px-4 py-2 bg-green-600 text-white rounded"
//               >
//                 Approve
//               </button>

//               <button
//                 onClick={() => {
//                   const reason = prompt("Enter rejection reason")
//                   if (!reason) return
//                   changeStatus("reject", { reason })
//                 }}
//                 className="px-4 py-2 bg-red-600 text-white rounded"
//               >
//                 Reject
//               </button>
//             </>
//           )}

//       </div>

//       {/* RIGHT SIDE REJECT BOX */}
//       {customer.status === "REJECTED" && (
//         <div className="bg-red-100 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm shadow-sm min-w-[220px] text-right">
          
//           <div className="font-semibold">
//             ❌ {customer.reject_reason || "No reason provided"}
//           </div>

//           <div className="text-xs text-gray-600 mt-1">
//             by {customer.updated_by_user?.name || "Unknown"} 
//             {" "}
//             ({customer.updated_by_user?.role || "—"})
//           </div>

//         </div>
//       )}

//     </div>

//       {/* ================= DETAILS CARD ================= */}

//       <div className="bg-white rounded-2xl shadow p-6 space-y-3 text-sm">

//         <DetailRow label="Short Name" value={customer.short_name} />
//         <DetailRow label="Owner Name" value={customer.owner_name} />
//         <DetailRow label="Phone" value={customer.phone} />
//         <DetailRow label="Address" value={customer.address} />
//         <DetailRow label="City" value={customer.city} />
//         <DetailRow label="State" value={customer.state} />
//         <DetailRow label="Country" value={customer.country} />
//         <DetailRow label="Pincode" value={customer.pincode} />
//         <DetailRow label="Customer Type" value={customer.customer_type} />
//         <DetailRow label="Credit Limit" value={customer.credit_limit} />
//         <DetailRow label="Outstanding" value={customer.outstanding_amount} />
//         <DetailRow label="Latitude" value={customer.latitude} />
//         <DetailRow label="Longitude" value={customer.longitude} />

//       </div>

//       {showTimeline && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

//           <div className="bg-white w-[500px] max-h-[80vh] overflow-y-auto rounded-2xl shadow-xl p-6">

//             <h2 className="text-lg font-semibold mb-4">
//               Customer Activity
//             </h2>

//             <div className="space-y-5 text-sm">

//               {/* CREATED */}
//               {customer.created_at && (
//                 <div className="border-l-4 border-green-500 pl-4">
//                   <p className="font-semibold">Created</p>
//                   <p className="text-gray-500">
//                     {new Date(customer.created_at).toLocaleString()}
//                   </p>
//                   <p className="text-gray-600">
//                     by {customer.created_by_user?.name || "Unknown"} 
//                     ({customer.created_by_user?.role || "—"})
//                   </p>
//                 </div>
//               )}

//               {/* UPDATED */}
//               {customer.updated_at && (
//                 <div className="border-l-4 border-blue-500 pl-4">
//                   <p className="font-semibold">Updated</p>
//                   <p className="text-gray-500">
//                     {new Date(customer.updated_at).toLocaleString()}
//                   </p>
//                   <p className="text-gray-600">
//                     by {customer.updated_by_user?.name || "Unknown"} 
//                     ({customer.updated_by_user?.role || "—"})
//                   </p>
//                 </div>
//               )}

//               {/* SUBMITTED */}
//               {(customer.status === "SUBMITTED" || customer.status === "APPROVED") && (
//                 <div className="border-l-4 border-indigo-500 pl-4">
//                   <p className="font-semibold">Submitted</p>
//                   <p className="text-gray-600">
//                     by {customer.updated_by_user?.name || "Unknown"}
//                   </p>
//                 </div>
//               )}

//               {/* REJECTED */}
//               {customer.status === "REJECTED" && (
//                 <div className="border-l-4 border-red-500 pl-4">
//                   <p className="font-semibold text-red-600">Rejected</p>

//                   <p className="text-red-500 font-medium">
//                     Reason: {customer.reject_reason || "No reason"}
//                   </p>

//                   <p className="text-gray-600">
//                     by {customer.updated_by_user?.name || "Unknown"} 
//                     ({customer.updated_by_user?.role || "—"})
//                   </p>
//                 </div>
//               )}

//               {/* APPROVED */}
//               {customer.approved_at && (
//                 <div className="border-l-4 border-green-600 pl-4">
//                   <p className="font-semibold text-green-600">Approved</p>

//                   <p className="text-gray-500">
//                     {new Date(customer.approved_at).toLocaleString()}
//                   </p>

//                   <p className="text-gray-600">
//                     by {customer.approved_by_user?.name || "Unknown"} 
//                     ({customer.approved_by_user?.role || "—"})
//                   </p>
//                 </div>
//               )}

//               {/* DELETED */}
//               {customer.deleted_at && (
//                 <div className="border-l-4 border-gray-500 pl-4">
//                   <p className="font-semibold text-gray-600">Deleted</p>

//                   <p className="text-gray-500">
//                     {new Date(customer.deleted_at).toLocaleString()}
//                   </p>

//                   <p className="text-gray-600">
//                     by {customer.deleted_by_user?.name || "Unknown"} 
//                     ({customer.deleted_by_user?.role || "—"})
//                   </p>
//                 </div>
//               )}

//             </div>

//             <div className="mt-6 text-right">
//               <button
//                 onClick={() => setShowTimeline(false)}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
//               >
//                 Close
//               </button>
//             </div>

//           </div>
//         </div>
//       )}
      

//     </div>
//   )
// }

// /* ================= HELPER COMPONENT ================= */

// function DetailRow({ label, value }: any) {
//   return (
//     <div className="flex justify-between border-b pb-2">
//       <span className="text-gray-600">{label}</span>
//       <span className="font-medium">{value ?? "-"}</span>
//     </div>
//   )
// }


// function TimelineItem({
//   color,
//   title,
//   time,
//   user,
//   reason,
// }: any) {
//   return (
//     <div className="relative ml-4">
//       <div className={`absolute w-3 h-3 ${color} rounded-full -left-1.5`}></div>

//       <p className="text-sm font-semibold text-gray-800">{title}</p>

//       {time && (
//         <p className="text-xs text-gray-500">
//           {new Date(time).toLocaleString()}
//         </p>
//       )}

//       {reason && (
//         <p className="text-xs text-red-600 font-medium mt-1">
//           Reason: {reason}
//         </p>
//       )}

//       {user && (
//         <p className="text-xs text-gray-600">
//           by {user.name} ({user.role})
//         </p>
//       )}
//     </div>
//   )
// }


// // above is for customer below is ffor product 









// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate, useParams } from "react-router-dom"
// import { api } from "../lib/api"
// import EditCustomerForm from "../components/EditCustomerForm"

// /* ================= WORKFLOW ================= */

// const workflowSteps = [
//   "DRAFT",
//   "SUBMITTED",
//   "APPROVED",
  
// ]

// const getStatusColor = (status?: string) => {
//   switch (status) {
//     case "DRAFT":
//       return "bg-yellow-100 text-yellow-800"
//     case "SUBMITTED":
//       return "bg-blue-100 text-blue-700"
//     case "APPROVED":
//       return "bg-indigo-100 text-indigo-700"
//     case "REJECTED":
//       return "bg-red-100 text-red-700"
//     default:
//       return "bg-gray-200 text-gray-700"
//   }
// }

// interface Customer {
//   id: number
//   name: string
//   status: string
//   reject_reason?: string
//   short_name?: string
//   owner_name?: string
//   phone?: string
//   address?: string
//   city?: string
//   state?: string
//   country?: string
//   pincode?: string
//   beat_name?: string
//   customer_type?: string
//   credit_limit?: number
//   outstanding_amount?: number
//   latitude?: number
//   longitude?: number
// }

// /* ================= COMPONENT ================= */

// export default function CustomerDetailsPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [customer, setCustomer] = useState<Customer | null>(null)
//   const [loading, setLoading] = useState(true)

//   const [isEditing, setIsEditing] = useState(false)
//   const user = JSON.parse(localStorage.getItem("user") || "{}")
//   const role = user?.role

//   const isSales = role === "SALES_AGENT"
//   const isFinancial = role === "FINANCIAL_AGENT"
//   const isOwner = role === "OWNER_AGENT" || role === "OWNER"
//   const [showTimeline, setShowTimeline] = useState(false)

//   useEffect(() => {
//     loadCustomer()
//   }, [id])

//   const loadCustomer = async () => {
//     try {
//       setLoading(true)
//       const res = await api.get(`/customers/${id}`)
//       setCustomer(res.data)
//     } catch (err: any) {
//       alert(err?.response?.data?.detail || "Failed to load customer")
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= ACTION HANDLER ================= */

//   const changeStatus = async (action: string, payload?: any) => {
//     try {
//       await api.put(`/customers/${id}/${action}`, payload || {})
//       await loadCustomer()
//     } catch (err: any) {
//       alert(err?.response?.data?.detail || "Action failed")
//     }
//   }

//   if (loading) return <div className="p-6">Loading...</div>
//   if (!customer) return <div className="p-6">Customer not found</div>

//   if (isEditing && customer) {
//     return (
//       <EditCustomerForm
//         customer={customer}
//         onClose={() => setIsEditing(false)}
//         onUpdated={loadCustomer}
//       />
//     )
//   }
//   const currentStepIndex =
//   customer.status === "REJECTED"
//     ? 1
//     : workflowSteps.indexOf(customer.status || "DRAFT")

//   const canEdit =
//     ["DRAFT", "REJECTED"].includes(customer.status) &&
//     (isSales || isOwner)

//   return (
//     <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

//       {/* ================= HEADER ================= */}

//       <div className="bg-white p-6 rounded-2xl shadow space-y-4">

//         <div className="flex justify-between flex-wrap gap-6">

//           <div>
//             <h1 className="text-2xl font-bold">
//               {customer.name}
//             </h1>

//             <p className="text-gray-600 mt-1">
//               Beat: {customer.beat_name || "-"}
//             </p>

//             <span
//               className={`inline-block mt-3 px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(customer.status)}`}
//             >
//               {customer.status}
//             </span>

//             {/* {customer.status === "REJECTED" &&
//               customer.reject_reason && (
//                 <p className="mt-2 text-sm text-red-600">
//                   Reason: {customer.reject_reason}
//                 </p>
//               )} */}
//           </div>
//           <button
//             onClick={() => setShowTimeline(true)}
//             className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium shadow"
//           >
//             🕒 Activity
//           </button>
//         </div>


        

//         {/* WORKFLOW STEPPER */}
        

        
//         <div className="flex justify-between mt-6">
//           {workflowSteps.map((step, idx) => {
//             const active = idx <= currentStepIndex

//             return (
//               <div key={step} className="flex-1 text-center">
//                 <div
//                   className={`mx-auto w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
//                     active
//                       ? "bg-indigo-600 text-white"
//                       : "bg-gray-200 text-gray-600"
//                   }`}
//                 >
//                   {idx + 1}
//                 </div>
//                 <p className="text-xs mt-2">
//                   {step}
//                 </p>
//               </div>
//             )
//           })}
//         </div>
//       </div>

//       {/* ================= ACTION BAR ================= */}

//       <div className="bg-white p-4 rounded-2xl shadow flex items-center justify-between">

//       {/* LEFT SIDE BUTTONS */}
//       <div className="flex gap-3">

//         {canEdit && (
//           <button
//             onClick={() => setIsEditing(true)}
//             className="px-4 py-2 bg-blue-600 text-white rounded"
//           >
//             Edit
//           </button>
//         )}

//         {(customer.status === "DRAFT" || customer.status === "REJECTED") &&
//           (isSales || isOwner) && (
//             <button
//               onClick={() => changeStatus("release")}
//               className="px-4 py-2 bg-indigo-600 text-white rounded"
//             >
//               Submit
//             </button>
//           )}

//         {customer.status === "SUBMITTED" &&
//           (isFinancial || isOwner) && (
//             <>
//               <button
//                 onClick={() => changeStatus("approve")}
//                 className="px-4 py-2 bg-green-600 text-white rounded"
//               >
//                 Approve
//               </button>

//               <button
//                 onClick={() => {
//                   const reason = prompt("Enter rejection reason")
//                   if (!reason) return
//                   changeStatus("reject", { reason })
//                 }}
//                 className="px-4 py-2 bg-red-600 text-white rounded"
//               >
//                 Reject
//               </button>
//             </>
//           )}

//       </div>

//       {/* RIGHT SIDE REJECT BOX */}
//       {customer.status === "REJECTED" && (
//         <div className="bg-red-100 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm shadow-sm min-w-[220px] text-right">
          
//           <div className="font-semibold">
//             ❌ {customer.reject_reason || "No reason provided"}
//           </div>

//           <div className="text-xs text-gray-600 mt-1">
//             by {customer.updated_by_user?.name || "Unknown"} 
//             {" "}
//             ({customer.updated_by_user?.role || "—"})
//           </div>

//         </div>
//       )}

//     </div>

//       {/* ================= DETAILS CARD ================= */}

//       <div className="bg-white rounded-2xl shadow p-6 space-y-3 text-sm">

//         <DetailRow label="Short Name" value={customer.short_name} />
//         <DetailRow label="Owner Name" value={customer.owner_name} />
//         <DetailRow label="Phone" value={customer.phone} />
//         <DetailRow label="Address" value={customer.address} />
//         <DetailRow label="City" value={customer.city} />
//         <DetailRow label="State" value={customer.state} />
//         <DetailRow label="Country" value={customer.country} />
//         <DetailRow label="Pincode" value={customer.pincode} />
//         <DetailRow label="Customer Type" value={customer.customer_type} />
//         <DetailRow label="Credit Limit" value={customer.credit_limit} />
//         <DetailRow label="Outstanding" value={customer.outstanding_amount} />
//         <DetailRow label="Latitude" value={customer.latitude} />
//         <DetailRow label="Longitude" value={customer.longitude} />

//       </div>

//       {showTimeline && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

//           <div className="bg-white w-[500px] max-h-[80vh] overflow-y-auto rounded-2xl shadow-xl p-6">

//             <h2 className="text-lg font-semibold mb-4">
//               Customer Activity
//             </h2>

//             <div className="space-y-5 text-sm">

//               {/* CREATED */}
//               {customer.created_at && (
//                 <div className="border-l-4 border-green-500 pl-4">
//                   <p className="font-semibold">Created</p>
//                   <p className="text-gray-500">
//                     {new Date(customer.created_at).toLocaleString()}
//                   </p>
//                   <p className="text-gray-600">
//                     by {customer.created_by_user?.name || "Unknown"} 
//                     ({customer.created_by_user?.role || "—"})
//                   </p>
//                 </div>
//               )}

//               {/* UPDATED */}
//               {customer.updated_at && (
//                 <div className="border-l-4 border-blue-500 pl-4">
//                   <p className="font-semibold">Updated</p>
//                   <p className="text-gray-500">
//                     {new Date(customer.updated_at).toLocaleString()}
//                   </p>
//                   <p className="text-gray-600">
//                     by {customer.updated_by_user?.name || "Unknown"} 
//                     ({customer.updated_by_user?.role || "—"})
//                   </p>
//                 </div>
//               )}

//               {/* SUBMITTED */}
//               {(customer.status === "SUBMITTED" || customer.status === "APPROVED") && (
//                 <div className="border-l-4 border-indigo-500 pl-4">
//                   <p className="font-semibold">Submitted</p>
//                   <p className="text-gray-600">
//                     by {customer.updated_by_user?.name || "Unknown"}
//                   </p>
//                 </div>
//               )}

//               {/* REJECTED */}
//               {customer.status === "REJECTED" && (
//                 <div className="border-l-4 border-red-500 pl-4">
//                   <p className="font-semibold text-red-600">Rejected</p>

//                   <p className="text-red-500 font-medium">
//                     Reason: {customer.reject_reason || "No reason"}
//                   </p>

//                   <p className="text-gray-600">
//                     by {customer.updated_by_user?.name || "Unknown"} 
//                     ({customer.updated_by_user?.role || "—"})
//                   </p>
//                 </div>
//               )}

//               {/* APPROVED */}
//               {customer.approved_at && (
//                 <div className="border-l-4 border-green-600 pl-4">
//                   <p className="font-semibold text-green-600">Approved</p>

//                   <p className="text-gray-500">
//                     {new Date(customer.approved_at).toLocaleString()}
//                   </p>

//                   <p className="text-gray-600">
//                     by {customer.approved_by_user?.name || "Unknown"} 
//                     ({customer.approved_by_user?.role || "—"})
//                   </p>
//                 </div>
//               )}

//               {/* DELETED */}
//               {customer.deleted_at && (
//                 <div className="border-l-4 border-gray-500 pl-4">
//                   <p className="font-semibold text-gray-600">Deleted</p>

//                   <p className="text-gray-500">
//                     {new Date(customer.deleted_at).toLocaleString()}
//                   </p>

//                   <p className="text-gray-600">
//                     by {customer.deleted_by_user?.name || "Unknown"} 
//                     ({customer.deleted_by_user?.role || "—"})
//                   </p>
//                 </div>
//               )}

//             </div>

//             <div className="mt-6 text-right">
//               <button
//                 onClick={() => setShowTimeline(false)}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
//               >
//                 Close
//               </button>
//             </div>

//           </div>
//         </div>
//       )}
      

//     </div>
//   )
// }

// /* ================= HELPER COMPONENT ================= */

// function DetailRow({ label, value }: any) {
//   return (
//     <div className="flex justify-between border-b pb-2">
//       <span className="text-gray-600">{label}</span>
//       <span className="font-medium">{value ?? "-"}</span>
//     </div>
//   )
// }


// function TimelineItem({
//   color,
//   title,
//   time,
//   user,
//   reason,
// }: any) {
//   return (
//     <div className="relative ml-4">
//       <div className={`absolute w-3 h-3 ${color} rounded-full -left-1.5`}></div>

//       <p className="text-sm font-semibold text-gray-800">{title}</p>

//       {time && (
//         <p className="text-xs text-gray-500">
//           {new Date(time).toLocaleString()}
//         </p>
//       )}

//       {reason && (
//         <p className="text-xs text-red-600 font-medium mt-1">
//           Reason: {reason}
//         </p>
//       )}

//       {user && (
//         <p className="text-xs text-gray-600">
//           by {user.name} ({user.role})
//         </p>
//       )}
//     </div>
//   )
// }




// affter update 


import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { api } from "../lib/api"

interface Customer {
  id: number

  // =====================================================
  // BASIC
  // =====================================================
  name: string
  short_name?: string
  owner_name?: string
  phone?: string
  alternate_phone?: string
  whatsapp_number?: string
  email?: string

  customer_code?: string
  external_customer_code?: string
  customer_type?: string
  customer_category?: string
  customer_group?: string
  customer_segment?: string
  channel_type?: string

  // =====================================================
  // CONTACT
  // =====================================================
  contact_person?: string
  contact_person_phone?: string

  // =====================================================
  // TAX
  // =====================================================
  gst?: string
  gst_number?: string
  gst_type?: string
  pan_number?: string
  tax_state_code?: string

  // =====================================================
  // ADDRESS
  // =====================================================
  address?: string
  city?: string
  state?: string
  country?: string
  pincode?: string

  // =====================================================
  // BILLING
  // =====================================================
  billing_address?: string
  billing_city?: string
  billing_state?: string
  billing_pincode?: string
  billing_cycle?: string

  // =====================================================
  // SHIPPING
  // =====================================================
  shipping_address?: string
  shipping_city?: string
  shipping_state?: string
  shipping_pincode?: string

  // =====================================================
  // BEAT / PAYMENT
  // =====================================================
  beat_id?: number
  beat_name?: string

  payment_term_id?: number
  payment_term_name?: string
  payment_term_days?: number
  credit_days?: number
  visit_frequency?: string

  // =====================================================
  // FINANCE
  // =====================================================
  credit_limit?: number
  outstanding_amount?: number
  opening_balance?: number
  opening_balance_type?: string
  discount_percent?: number
  special_discount_percent?: number
  demand_level?: string
  price_list_id?: number

  // =====================================================
  // PRIORITY / RISK
  // =====================================================
  priority?: string
  risk_level?: string

  // =====================================================
  // LOCATION
  // =====================================================
  latitude?: number
  longitude?: number

  // =====================================================
  // ACTIVITY
  // =====================================================
  last_order_at?: string
  last_payment_at?: string
  last_visit_at?: string
  activation_date?: string
  deactivation_date?: string

  // =====================================================
  // BANK
  // =====================================================
  bank_name?: string
  bank_branch?: string
  bank_account_number?: string
  bank_ifsc?: string

  // =====================================================
  // NOTES
  // =====================================================
  notes?: string
  remarks?: string
  reject_reason?: string

  // =====================================================
  // WORKFLOW
  // =====================================================
  status: string

  // =====================================================
  // AUDIT
  // =====================================================
  created_by?: number
  updated_by?: number
  approved_by?: number
  rejected_by?: number
  deleted_by?: number

  created_by_user?: {
    name?: string
    role?: string
  }

  updated_by_user?: {
    name?: string
    role?: string
  }

  approved_by_user?: {
    name?: string
    role?: string
  }

  deleted_by_user?: {
    name?: string
    role?: string
  }

  created_at?: string
  updated_at?: string
  approved_at?: string
  rejected_at?: string
  deleted_at?: string
}


// =====================================================
// HELPERS
// =====================================================

function formatDate(value?: string) {
  if (!value) return "-"

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return date.toLocaleDateString()
}


function formatDateTime(value?: string) {
  if (!value) return "-"

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return date.toLocaleString()
}


function formatMoney(value?: number) {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "-"
  }

  const number = Number(value)

  if (Number.isNaN(number)) {
    return "-"
  }

  return number.toFixed(2)
}


// =====================================================
// MAIN PAGE
// =====================================================

export default function CustomerDetailsPage() {

  const { id } = useParams()

  const navigate = useNavigate()

  const [customer, setCustomer] =
    useState<Customer | null>(null)

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState("")


  // =====================================================
  // LOAD CUSTOMER
  // =====================================================

  const loadCustomer = async () => {

    if (!id) {
      setError("Customer ID is missing")
      setLoading(false)
      return
    }

    try {

      setLoading(true)
      setError("")

      const res = await api.get(
        `/customers/${id}`
      )

      setCustomer(res.data)

    } catch (err: any) {

      setError(
        err?.response?.data?.detail ||
        "Failed to load customer"
      )

    } finally {

      setLoading(false)

    }
  }


  // =====================================================
  // APPROVE / REJECT
  // =====================================================
  // Genuinely missing before this -- no button anywhere in this
  // page called either endpoint. Combined with the backend fix that
  // makes approval reachable from DRAFT (not just an unreachable
  // SUBMITTED state), this is what actually lets a newly created
  // customer become sellable.

  const [actionLoading, setActionLoading] = useState(false)
  const [actionError, setActionError] = useState("")

  const approveCustomer = async () => {
    if (!id) return
    try {
      setActionLoading(true)
      setActionError("")
      await api.put(`/customers/${id}/approve`)
      await loadCustomer()
    } catch (err: any) {
      setActionError(err?.response?.data?.detail || "Failed to approve customer")
    } finally {
      setActionLoading(false)
    }
  }

  const rejectCustomer = async () => {
    if (!id) return
    const reason = prompt("Reason for rejecting this customer:")
    if (!reason) return
    try {
      setActionLoading(true)
      setActionError("")
      await api.put(`/customers/${id}/reject`, { reason })
      await loadCustomer()
    } catch (err: any) {
      setActionError(err?.response?.data?.detail || "Failed to reject customer")
    } finally {
      setActionLoading(false)
    }
  }


  useEffect(() => {
    loadCustomer()
  }, [id])


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="p-6">
        <p className="text-gray-600">
          Loading customer...
        </p>
      </div>
    )
  }


  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="p-6">

        <button
          onClick={() => navigate("/customers")}
          className="mb-4 border px-4 py-2 rounded"
        >
          ← Back
        </button>

        <div className="bg-red-50 text-red-600 p-4 rounded">
          {error}
        </div>

      </div>
    )
  }


  if (!customer) {
    return (
      <div className="p-6">

        <button
          onClick={() => navigate("/customers")}
          className="border px-4 py-2 rounded"
        >
          ← Back
        </button>

        <p className="mt-4 text-gray-500">
          Customer not found
        </p>

      </div>
    )
  }


  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="p-6 space-y-6">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="flex justify-between items-start">

        <div>

          <button
            onClick={() => navigate("/customers")}
            className="text-sm text-gray-600 hover:text-indigo-600 mb-3"
          >
            ← Back to Customers
          </button>

          <h1 className="text-3xl font-bold text-indigo-700">
            {customer.name}
          </h1>

          <div className="flex gap-3 mt-2 items-center">

            <span className="text-gray-500">
              {customer.customer_code ||
                `Customer #${customer.id}`}
            </span>

            <StatusBadge
              status={customer.status}
            />

          </div>

        </div>


        <div className="flex gap-3">

          <button
            onClick={() =>
              navigate("/customers")
            }
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Customers
          </button>

        </div>

      </div>


      {/* =================================================
          BASIC INFORMATION
      ================================================= */}

      <Section title="Basic Information">

        <Row
          label="Customer Code"
          value={customer.customer_code}
        />

        <Row
          label="External Customer Code"
          value={customer.external_customer_code}
        />

        <Row
          label="Customer Name"
          value={customer.name}
        />

        <Row
          label="Short Name"
          value={customer.short_name}
        />

        <Row
          label="Owner Name"
          value={customer.owner_name}
        />

        <Row
          label="Customer Type"
          value={customer.customer_type}
        />

        <Row
          label="Customer Category"
          value={customer.customer_category}
        />

        <Row
          label="Customer Group"
          value={customer.customer_group}
        />

        <Row
          label="Customer Segment"
          value={customer.customer_segment}
        />

        <Row
          label="Channel Type"
          value={customer.channel_type}
        />

        <Row
          label="Priority"
          value={customer.priority}
        />

        <Row
          label="Risk Level"
          value={customer.risk_level}
        />

        <Row
          label="Demand Level"
          value={customer.demand_level}
        />

      </Section>


      {/* =================================================
          CONTACT INFORMATION
      ================================================= */}

      <Section title="Contact Information">

        <Row
          label="Phone"
          value={customer.phone}
        />

        <Row
          label="Alternate Phone"
          value={customer.alternate_phone}
        />

        <Row
          label="WhatsApp Number"
          value={customer.whatsapp_number}
        />

        <Row
          label="Email"
          value={customer.email}
        />

        <Row
          label="Contact Person"
          value={customer.contact_person}
        />

        <Row
          label="Contact Person Phone"
          value={customer.contact_person_phone}
        />

      </Section>


      {/* =================================================
          TAX INFORMATION
      ================================================= */}

      <Section title="Tax & Compliance">

        <Row
          label="GST Number"
          value={
            customer.gst_number ||
            customer.gst
          }
        />

        <Row
          label="GST Type"
          value={customer.gst_type}
        />

        <Row
          label="PAN Number"
          value={customer.pan_number}
        />

        <Row
          label="Tax State Code"
          value={customer.tax_state_code}
        />

      </Section>


      {/* =================================================
          ADDRESS
      ================================================= */}

      <Section title="Address">

        <Row
          label="Address"
          value={customer.address}
        />

        <Row
          label="City"
          value={customer.city}
        />

        <Row
          label="State"
          value={customer.state}
        />

        <Row
          label="Country"
          value={customer.country}
        />

        <Row
          label="Pincode"
          value={customer.pincode}
        />

      </Section>


      {/* =================================================
          BILLING ADDRESS
      ================================================= */}

      <Section title="Billing Address">

        <Row
          label="Billing Address"
          value={customer.billing_address}
        />

        <Row
          label="Billing City"
          value={customer.billing_city}
        />

        <Row
          label="Billing State"
          value={customer.billing_state}
        />

        <Row
          label="Billing Pincode"
          value={customer.billing_pincode}
        />

        <Row
          label="Billing Cycle"
          value={customer.billing_cycle}
        />

      </Section>


      {/* =================================================
          SHIPPING ADDRESS
      ================================================= */}

      <Section title="Shipping Address">

        <Row
          label="Shipping Address"
          value={customer.shipping_address}
        />

        <Row
          label="Shipping City"
          value={customer.shipping_city}
        />

        <Row
          label="Shipping State"
          value={customer.shipping_state}
        />

        <Row
          label="Shipping Pincode"
          value={customer.shipping_pincode}
        />

      </Section>


      {/* =================================================
          SALES / ROUTE
      ================================================= */}

      <Section title="Sales & Route">

        <Row
          label="Beat"
          value={customer.beat_name}
        />

        <Row
          label="Beat ID"
          value={customer.beat_id}
        />

        <Row
          label="Payment Term"
          value={
            customer.payment_term_name
              ? `${customer.payment_term_name} (${customer.payment_term_days ?? 0} days)`
              : "-"
          }
        />

        <Row
          label="Credit Days"
          value={customer.credit_days}
        />

        <Row
          label="Visit Frequency"
          value={customer.visit_frequency}
        />

        <Row
          label="Price List"
          value={customer.price_list_id}
        />

      </Section>


      {/* =================================================
          FINANCIAL DETAILS
      ================================================= */}

      <Section title="Financial Details">

        <Row
          label="Credit Limit"
          value={formatMoney(
            customer.credit_limit
          )}
        />

        <Row
          label="Outstanding Amount"
          value={formatMoney(
            customer.outstanding_amount
          )}
        />

        <Row
          label="Opening Balance"
          value={formatMoney(
            customer.opening_balance
          )}
        />

        <Row
          label="Opening Balance Type"
          value={customer.opening_balance_type}
        />

        <Row
          label="Discount %"
          value={
            customer.discount_percent !== undefined &&
            customer.discount_percent !== null
              ? `${customer.discount_percent}%`
              : "-"
          }
        />

        <Row
          label="Special Discount %"
          value={
            customer.special_discount_percent !== undefined &&
            customer.special_discount_percent !== null
              ? `${customer.special_discount_percent}%`
              : "-"
          }
        />

      </Section>


      {/* =================================================
          BANK DETAILS
      ================================================= */}

      <Section title="Bank Details">

        <Row
          label="Bank Name"
          value={customer.bank_name}
        />

        <Row
          label="Bank Branch"
          value={customer.bank_branch}
        />

        <Row
          label="Account Number"
          value={customer.bank_account_number}
        />

        <Row
          label="IFSC"
          value={customer.bank_ifsc}
        />

      </Section>


      {/* =================================================
          LOCATION
      ================================================= */}

      <Section title="Location">

        <Row
          label="Latitude"
          value={customer.latitude}
        />

        <Row
          label="Longitude"
          value={customer.longitude}
        />

      </Section>


      {/* =================================================
          CUSTOMER ACTIVITY
      ================================================= */}

      <Section title="Customer Activity">

        <Row
          label="Last Order"
          value={formatDateTime(
            customer.last_order_at
          )}
        />

        <Row
          label="Last Payment"
          value={formatDateTime(
            customer.last_payment_at
          )}
        />

        <Row
          label="Last Visit"
          value={formatDateTime(
            customer.last_visit_at
          )}
        />

        <Row
          label="Activation Date"
          value={formatDate(
            customer.activation_date
          )}
        />

        <Row
          label="Deactivation Date"
          value={formatDate(
            customer.deactivation_date
          )}
        />

      </Section>


      {/* =================================================
          NOTES
      ================================================= */}

      <Section title="Notes & Remarks">

        <Row
          label="Notes"
          value={customer.notes}
        />

        <Row
          label="Remarks"
          value={customer.remarks}
        />

        <Row
          label="Reject Reason"
          value={customer.reject_reason}
        />

      </Section>


      {/* =================================================
          AUDIT
      ================================================= */}

      <Section title="Audit Information">

        <Row
          label="Created By"
          value={
            customer.created_by_user?.name
              ? `${customer.created_by_user.name} (${customer.created_by_user.role ?? "-"})`
              : customer.created_by
          }
        />

        <Row
          label="Updated By"
          value={
            customer.updated_by_user?.name
              ? `${customer.updated_by_user.name} (${customer.updated_by_user.role ?? "-"})`
              : customer.updated_by
          }
        />

        <Row
          label="Approved By"
          value={
            customer.approved_by_user?.name
              ? `${customer.approved_by_user.name} (${customer.approved_by_user.role ?? "-"})`
              : customer.approved_by
          }
        />

        <Row
          label="Deleted By"
          value={
            customer.deleted_by_user?.name
              ? `${customer.deleted_by_user.name} (${customer.deleted_by_user.role ?? "-"})`
              : customer.deleted_by
          }
        />

        <Row
          label="Created At"
          value={formatDateTime(
            customer.created_at
          )}
        />

        <Row
          label="Updated At"
          value={formatDateTime(
            customer.updated_at
          )}
        />

        <Row
          label="Approved At"
          value={formatDateTime(
            customer.approved_at
          )}
        />

        <Row
          label="Rejected At"
          value={formatDateTime(
            customer.rejected_at
          )}
        />

        <Row
          label="Deleted At"
          value={formatDateTime(
            customer.deleted_at
          )}
        />

      </Section>


      {/* =================================================
          ACTION FOOTER
      ================================================= */}

      {actionError && (
        <p className="text-sm text-red-600 text-right mb-2">{actionError}</p>
      )}

      <div className="flex justify-end gap-3 pb-6">

        <button
          onClick={() => navigate("/customers")}
          className="border px-5 py-2 rounded hover:bg-gray-50"
        >
          Back
        </button>

        {(customer.status === "DRAFT" || customer.status === "SUBMITTED") && (
          <>
            <button
              onClick={rejectCustomer}
              disabled={actionLoading}
              className="border border-red-300 text-red-700 hover:bg-red-50 px-5 py-2 rounded disabled:opacity-50"
            >
              Reject
            </button>
            <button
              onClick={approveCustomer}
              disabled={actionLoading}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded disabled:opacity-50"
            >
              {actionLoading ? "Approving…" : "Approve"}
            </button>
          </>
        )}

        <button
          onClick={() =>
            navigate(`/customers/${customer.id}/edit`)
          }
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded"
        >
          Edit Customer
        </button>

      </div>

    </div>
  )
}


// =====================================================
// SECTION COMPONENT
// =====================================================

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5">

      <h2 className="text-lg font-semibold text-indigo-700 mb-4 border-b pb-3">
        {title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
        {children}
      </div>

    </div>
  )
}


// =====================================================
// ROW COMPONENT
// =====================================================

function Row({
  label,
  value,
}: {
  label: string
  value: any
}) {
  return (
    <div className="flex justify-between gap-4 py-2 border-b border-gray-100">

      <span className="text-sm text-gray-500">
        {label}
      </span>

      <span className="text-sm font-medium text-gray-900 text-right break-words">
        {value !== undefined &&
        value !== null &&
        value !== ""
          ? value
          : "-"}
      </span>

    </div>
  )
}


// =====================================================
// STATUS BADGE
// =====================================================

function StatusBadge({
  status,
}: {
  status?: string
}) {

  const normalized =
    status?.toUpperCase() || "UNKNOWN"

  let classes =
    "bg-gray-100 text-gray-700"

  if (normalized === "APPROVED") {
    classes =
      "bg-green-100 text-green-700"
  }

  if (normalized === "SUBMITTED") {
    classes =
      "bg-blue-100 text-blue-700"
  }

  if (normalized === "REJECTED") {
    classes =
      "bg-red-100 text-red-700"
  }

  if (normalized === "DRAFT") {
    classes =
      "bg-yellow-100 text-yellow-700"
  }

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${classes}`}
    >
      {normalized}
    </span>
  )
}