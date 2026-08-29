


// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { getVendors, deleteVendor } from "../../services/vendorService"

// /* ================= TYPES ================= */

// interface Vendor {
//   id: number
//   name: string
//   owner_name: string
//   gst_number: string
//   phone: string
// }

// /* ================= PAGE ================= */

// export default function VendorsListPage() {
//   const [vendors, setVendors] = useState<Vendor[]>([])
//   const navigate = useNavigate()

//   useEffect(() => {
//     loadVendors()
//   }, [])

//   const loadVendors = async () => {
//     const data = await getVendors()
//     setVendors(data)
//   }

//   const handleDelete = async (id: number) => {
//     if (!confirm("Delete this vendor?")) return
//     await deleteVendor(id)
//     loadVendors()
//   }

//   return (
//     <div className="p-6">
//       <div className="flex justify-between mb-4">
//         {/* <h1 className="text-2xl font-bold">Vendors</h1> */}
//         {/* <h1 className="text-3xl font-bold text-gray-800">Vendors Info</h1> */}
//         <h1 className="text-3xl font-bold text-indigo-700">Vendors Information</h1>

//         <button
//           onClick={() => navigate("/vendors/new")}
//           className="bg-indigo-600 text-white px-4 py-2 rounded"
//         >
//           + Add Vendor
//         </button>
//       </div>

//       {/* TABLE  */}





      

//       <table className="w-full bg-white border rounded shadow">
//         <thead className="bg-indigo-600 text-white">
//           <tr>
//             <th className="p-3 text-left">Name</th>
//             <th className="p-3">Phone</th>
//             <th className="p-3">GST</th>
//             <th className="p-3">Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {vendors.length === 0 && (
//             <tr>
//               <td colSpan={4} className="p-4 text-center">
//                 No vendors found
//               </td>
//             </tr>
//           )}

//           {vendors.map(v => (
//             <tr key={v.id} className="border-t">
//               {/* ✅ CLICKABLE NAME */}
//               <td
//                 className="p-3 text-indigo-600 underline cursor-pointer"
//                 onClick={() => navigate(`/vendors/${v.id}`)}
//               >
//                 {v.name}
//               </td>

//               <td className="p-3">{v.phone}</td>
//               <td className="p-3">{v.gst_number}</td>

//               <td className="p-3 space-x-3">
//                 <button
//                   onClick={() => navigate(`/vendors/edit/${v.id}`)}
//                   className="text-blue-600"
//                 >
//                   Edit
//                 </button>

//                 <button
//                   onClick={() => handleDelete(v.id)}
//                   className="text-red-600"
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )
// }




// v2 


import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getVendors, deleteVendor } from "../../services/vendorService"

/* ================= TYPES ================= */

interface Vendor {
  id: number
  name: string
  owner_name: string
  vendor_code: string
  vendor_type: string
  gst_number: string
  phone: string
  preferred_vendor: boolean
  emergency_supplier: boolean
  status: boolean
}

/* ================= PAGE ================= */

export default function VendorsListPage() {

  const [vendors, setVendors]         = useState<Vendor[]>([])
  const [search, setSearch]           = useState("")
  const [filterType, setFilterType]   = useState("")
  const [filterStatus, setFilterStatus] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    loadVendors()
  }, [])

  const loadVendors = async () => {
    const data = await getVendors()
    setVendors(data)
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this vendor?")) return
    await deleteVendor(id)
    loadVendors()
  }

  // =====================================================
  // FILTERS
  // =====================================================

  const filtered = vendors.filter((v) => {

    const matchSearch =
      !search ||
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.phone?.includes(search) ||
      v.gst_number?.includes(search) ||
      v.vendor_code?.toLowerCase().includes(search.toLowerCase())

    const matchType =
      !filterType || v.vendor_type === filterType

    const matchStatus =
      filterStatus === ""
        ? true
        : filterStatus === "active"
        ? v.status === true
        : v.status === false

    return matchSearch && matchType && matchStatus
  })

  const vendorTypes = [
    ...new Set(vendors.map((v) => v.vendor_type).filter(Boolean))
  ]

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="p-6 space-y-6">

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold text-indigo-700">
            Vendors Information
          </h1>
          <p className="text-gray-500 mt-1">
            {filtered.length} vendor{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>

        <button
          onClick={() => navigate("/vendors/new")}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-medium"
        >
          + Add Vendor
        </button>

      </div>

      {/* ================================================= */}
      {/* FILTERS */}
      {/* ================================================= */}

      <div className="grid md:grid-cols-3 gap-4">

        {/* FILTER 1 — SEARCH */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Search
          </label>
          <input
            type="text"
            placeholder="Name, phone, GST, code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border p-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        {/* FILTER 2 — VENDOR TYPE */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Vendor Type
          </label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full border p-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            <option value="">All Types</option>
            {vendorTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* FILTER 3 — STATUS */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Status
          </label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full border p-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

      </div>

      {/* ================================================= */}
      {/* TABLE */}
      {/* ================================================= */}

      <div className="bg-white rounded-2xl shadow-md overflow-hidden border">
        <table className="w-full">

          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Vendor Code
              </th>
              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Name
              </th>
              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Owner
              </th>
              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Type
              </th>
              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Phone
              </th>
              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                GST
              </th>
              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Status
              </th>
              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>

            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="p-8 text-center text-gray-400">
                  No vendors found
                </td>
              </tr>
            )}

            {filtered.map((v) => (
              <tr
                key={v.id}
                className="border-t hover:bg-indigo-50 cursor-pointer transition"
                onClick={() => navigate(`/vendors/${v.id}`)}
              >

                <td className="px-4 py-3 text-sm text-gray-500">
                  {v.vendor_code || "—"}
                </td>

                <td className="px-4 py-3 text-sm font-medium text-indigo-700">
                  <div className="flex items-center gap-2">
                    {v.name}
                    {v.preferred_vendor && (
                      <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">
                        ⭐ Preferred
                      </span>
                    )}
                    {v.emergency_supplier && (
                      <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">
                        🚨 Emergency
                      </span>
                    )}
                  </div>
                </td>

                <td className="px-4 py-3 text-sm">
                  {v.owner_name || "—"}
                </td>

                <td className="px-4 py-3 text-sm">
                  {v.vendor_type || "—"}
                </td>

                <td className="px-4 py-3 text-sm">
                  {v.phone || "—"}
                </td>

                <td className="px-4 py-3 text-sm">
                  {v.gst_number || "—"}
                </td>

                <td className="px-4 py-3 text-sm">
                  {v.status ? (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-md text-xs font-semibold">
                      ACTIVE
                    </span>
                  ) : (
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-md text-xs font-semibold">
                      INACTIVE
                    </span>
                  )}
                </td>

                <td
                  className="px-4 py-3 text-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex gap-3">
                    <button
                      onClick={() => navigate(`/vendors/edit/${v.id}`)}
                      className="text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(v.id)}
                      className="text-red-500 hover:text-red-700 font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </td>

              </tr>
            ))}

          </tbody>
        </table>
      </div>

    </div>
  )
}