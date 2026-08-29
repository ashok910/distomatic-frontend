// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import EditPIRForm from "../components/PIR/EditPIRForm"

// import AddPIRForm from "../components/PIR/AddPIRForm"


// export default function PIRPage() {

//   const [pirList, setPirList] = useState<any[]>([])
//   const navigate = useNavigate()
//   const [showAddForm, setShowAddForm] = useState(false)
//   const [showEditForm, setShowEditForm] = useState(false)

//   const [selectedPIR, setSelectedPIR] = useState<any>(null)

//   // =====================================================
//   // FETCH PIR
//   // =====================================================

//   const fetchPIR = async () => {

//     const res = await api.get("/pir/")

//     setPirList(res.data)
//   }

//   useEffect(() => {

//     fetchPIR()

//   }, [])

//   // =====================================================
//   // UI
//   // =====================================================

//   return (

//     <div className="p-6 space-y-6">

//       {/* ================================================= */}
//       {/* HEADER */}
//       {/* ================================================= */}

//       <div className="flex justify-between items-center">

//         <div>

          
          
//           <h1 className="text-3xl font-bold text-indigo-700">Product Information Record</h1>

//           <p className="text-gray-500">
//             Vendor-wise Product Purchase Configuration
//           </p>

//         </div>

//         <button
//           onClick={() => setShowAddForm(true)}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-medium"
//         >
//           Add PIR
//         </button>

//       </div>

//       {/* ================================================= */}
//       {/* TABLE */}
//       {/* ================================================= */}

//       <div className="bg-white rounded-2xl shadow-md overflow-hidden border">

//         <table className="w-full">

//           <thead className="bg-indigo-600 text-white">

//             <tr>

//               <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
//                 PIR Code
//               </th>

//               <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
//                 Product
//               </th>

//               <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
//                 Vendor
//               </th>

//               <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
//                 Purchase Price
//               </th>

//               <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
//                 Purchase UOM
//               </th>

//               <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
//                 MOQ
//               </th>

//               <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
//                 Lead Time
//               </th>

//               <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
//                 Status
//               </th>

//             </tr>

//           </thead>

//           <tbody>

//             {pirList.map((pir) => (

//             //   <tr
//             //     key={pir.id}
//             //     className="border-t"
//             //   >
//             <tr
//             key={pir.id}
//             onClick={() => navigate(`/pir/${pir.id}`)}
//             className="border-t hover:bg-indigo-50 cursor-pointer transition"
//             >

//                 <td className="px-4 py-3 text-sm">
//                   {pir.pir_code}
//                 </td>

//                 <td className="px-4 py-3 text-sm">
//                   {pir.product?.product}
//                 </td>

//                 <td className="px-4 py-3 text-sm">
//                   {pir.vendor?.name}
//                 </td>

//                 <td className="px-4 py-3 text-sm">
//                   ₹ {pir.purchase_price}
//                 </td>

//                 <td className="px-4 py-3 text-sm">
//                   {pir.purchase_uom?.uom_name}
//                 </td>

//                 <td className="px-4 py-3 text-sm">
//                   {pir.minimum_order_qty}
//                 </td>

//                 <td className="px-4 py-3 text-sm">
//                   {pir.lead_time_days} Days
//                 </td>

//                 <td className="px-4 py-3 text-sm">

//                   {pir.status ? (

//                     <span className="bg-green-100 text-green-700 px-3 py-1 rounded-md text-xs font-semibold">
//                     ACTIVE
//                     </span>

//                   ) : (

//                     <span className="text-red-600 font-medium">
//                       Inactive
//                     </span>

//                   )}

//                 </td>

//               </tr>

//             ))}

//           </tbody>

//         </table>

//       </div>

//       {/* ================================================= */}
//       {/* MODAL */}
//       {/* ================================================= */}

//       {showAddForm && (

//         <AddPIRForm
//           onClose={() => setShowAddForm(false)}
//           onCreated={fetchPIR}
//         />

//       )}

//     </div>
//   )
// }





"use client"
import { Trash2 } from "lucide-react"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"
import AddPIRForm from "../components/PIR/AddPIRForm"
import EditPIRForm from "../components/PIR/EditPIRForm"

export default function PIRPage() {

  const [pirList, setPirList] = useState<any[]>([])
  const navigate = useNavigate()
  const [showAddForm, setShowAddForm] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)
  const [selectedPIR, setSelectedPIR] = useState<any>(null)

  // =====================================================
  // FETCH PIR
  // =====================================================

  const fetchPIR = async () => {
    const res = await api.get("/pir/")
    setPirList(res.data)
  }

  useEffect(() => {
    fetchPIR()
  }, [])

  const handleDelete = async (id: number) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this PIR?"
    )
  
    if (!confirmDelete) return
  
    await api.delete(`/pir/${id}`)
  
    fetchPIR()
  }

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
          <h1 className="text-3xl font-bold text-indigo-700">Product Information Record</h1>
          <p className="text-gray-500">
            Vendor-wise Product Purchase Configuration
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-medium"
        >
          Add PIR
        </button>

      </div>

      {/* ================================================= */}
      {/* TABLE */}
      {/* ================================================= */}

      <div className="bg-white rounded-2xl shadow-md overflow-hidden border">

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">
            <tr>

              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                PIR Code
              </th>

              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Product
              </th>

              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Vendor
              </th>

              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Purchase Price
              </th>

              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Purchase UOM
              </th>

              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                MOQ
              </th>

              <th className="text-left px-4 py-3 font-semibold text-sm uppercase tracking-wide">
                Lead Time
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

            {pirList.map((pir) => (

              <tr
                key={pir.id}
                onClick={() => navigate(`/pir/${pir.id}`)}
                className="border-t hover:bg-indigo-50 cursor-pointer transition"
              >

                <td className="px-4 py-3 text-sm">
                  {pir.pir_code}
                </td>

                <td className="px-4 py-3 text-sm">
                  {pir.product?.product}
                </td>

                <td className="px-4 py-3 text-sm">
                  {pir.vendor?.name}
                </td>

                <td className="px-4 py-3 text-sm">
                  ₹ {pir.purchase_price}
                </td>

                <td className="px-4 py-3 text-sm">
                  {pir.purchase_uom?.uom_name}
                </td>

                <td className="px-4 py-3 text-sm">
                  {pir.minimum_order_qty}
                </td>

                <td className="px-4 py-3 text-sm">
                  {pir.lead_time_days} Days
                </td>

                <td className="px-4 py-3 text-sm">
                  {pir.status ? (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-md text-xs font-semibold">
                      ACTIVE
                    </span>
                  ) : (
                    <span className="text-red-600 font-medium">
                      Inactive
                    </span>
                  )}
                </td>

                <td className="px-4 py-3 text-sm">

                <div className="flex items-center gap-4">

                    {/* EDIT */}

                    <button
                    onClick={(e) => {

                        e.stopPropagation()

                        setSelectedPIR(pir)

                        setShowEditForm(true)
                    }}
                    className="text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                    Edit
                    </button>

                    {/* DELETE */}

                    <button
                    onClick={(e) => {

                        e.stopPropagation()

                        handleDelete(pir.id)
                    }}
                    className="text-red-500 hover:text-red-700"
                    >
                    <Trash2 size={18} />
                    </button>

                </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* ================================================= */}
      {/* MODALS */}
      {/* ================================================= */}

      {showAddForm && (
        <AddPIRForm
          onClose={() => setShowAddForm(false)}
          onCreated={fetchPIR}
        />
      )}

      {showEditForm && selectedPIR && (
        <EditPIRForm
          pir={selectedPIR}
          onClose={() => {
            setShowEditForm(false)
            setSelectedPIR(null)
          }}
          onUpdated={fetchPIR}
        />
      )}

    </div>
  )
}



