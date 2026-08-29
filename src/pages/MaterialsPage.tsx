"use client"

import { useEffect, useState } from "react"
import { api } from "../lib/api"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { useNavigate } from "react-router-dom"

import AddMaterialForm from "../components/Materials/AddMaterialForm"
import EditMaterialForm from "../components/Materials/EditMaterialForm"
import DeleteMaterialDialog from "../components/Materials/DeleteMaterialDialog"


/* ---------------- TYPES ---------------- */

interface Material {
  id: number

  brand: string

  category_name: string

  sub_item_name: string

  code: string

  product: string

  purchase_price: number

  selling_price: number

  mrp: number

  gst: number

  status: boolean
}


/* ---------------- PAGE ---------------- */

export default function MaterialsPage() {

  const navigate = useNavigate()

  const [materials, setMaterials] = useState<Material[]>([])

  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState("")

  const [category, setCategory] = useState("")

  const [showAdd, setShowAdd] = useState(false)

  const [editMaterial, setEditMaterial] =
    useState<Material | null>(null)

  const [deleteMaterial, setDeleteMaterial] =
    useState<Material | null>(null)


  /* ---------------- API CALLS ---------------- */

  const fetchMaterials = async () => {

    setLoading(true)

    try {

      const res = await api.get("/materials/")

      setMaterials(
        Array.isArray(res.data)
          ? res.data
          : []
      )

    } finally {

      setLoading(false)
    }
  }


  useEffect(() => {

    fetchMaterials()

  }, [])


  /* ---------------- FILTER HANDLERS ---------------- */

  const handleSearch = async (q: string) => {

    setSearch(q)

    setCategory("")

    if (!q) return fetchMaterials()

    const res = await api.get(
      `/materials/search/${q}`
    )

    setMaterials(
      Array.isArray(res.data)
        ? res.data
        : []
    )
  }


  const handleCategoryFilter = async (
    cat: string
  ) => {

    setCategory(cat)

    setSearch("")

    if (!cat) return fetchMaterials()

    const res = await api.get(
      `/materials/category/${cat}`
    )

    setMaterials(
      Array.isArray(res.data)
        ? res.data
        : []
    )
  }


  if (loading) {

    return (
      <div className="p-6">
        Loading materials...
      </div>
    )
  }


  /* ---------------- UI ---------------- */

  return (

    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

      {/* HEADER */}

      <div className="flex justify-between items-center">

        <h1 className="text-3xl font-bold text-indigo-700">
          Materials
        </h1>

        <button
          onClick={() => setShowAdd(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <Plus size={16} />

          Add Material
        </button>

      </div>


      {/* SEARCH + FILTERS */}

      <div className="bg-white rounded shadow p-4 flex gap-4 flex-wrap">

        <input
          value={search}
          onChange={(e) =>
            handleSearch(e.target.value)
          }
          placeholder="Search material / brand / code"
          className="border px-3 py-2 rounded w-64"
        />

        <input
          value={category}
          onChange={(e) =>
            handleCategoryFilter(
              e.target.value
            )
          }
          placeholder="Filter by category"
          className="border px-3 py-2 rounded w-64"
        />

      </div>


      {/* TABLE */}

      <div className="bg-white rounded shadow overflow-x-auto">

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

            <tr>

              <th className="px-4 py-3">
                Material
              </th>

              <th className="px-4 py-3">
                Brand
              </th>

              <th className="px-4 py-3">
                Category
              </th>

              <th className="px-4 py-3 text-right">
                Purchase
              </th>

              <th className="px-4 py-3 text-right">
                Selling
              </th>

              <th className="px-4 py-3 text-right">
                MRP
              </th>

              <th className="px-4 py-3 text-right">
                GST
              </th>

              <th className="px-4 py-3 text-center">
                Actions
              </th>

            </tr>

          </thead>


          <tbody>

            {materials.map((m) => (

              <tr
                key={m.id}
                className="border-b hover:bg-indigo-50"
              >

                <td
                  onClick={() =>
                    navigate(`/materials/${m.id}`)
                  }
                  className="px-4 py-3 font-medium text-indigo-600 cursor-pointer hover:underline"
                >
                  {m.product}
                </td>

                <td className="px-4 py-3">
                  {m.brand}
                </td>

                <td className="px-4 py-3">
                  {m.category_name}
                </td>

                <td className="px-4 py-3 text-right">
                  ₹{m.purchase_price}
                </td>

                <td className="px-4 py-3 text-right">
                  ₹{m.selling_price}
                </td>

                <td className="px-4 py-3 text-right">
                  ₹{m.mrp}
                </td>

                <td className="px-4 py-3 text-right">
                  {m.gst}%
                </td>

                <td className="px-4 py-3 flex justify-center gap-3">

                  <button
                    onClick={() =>
                      setEditMaterial(m)
                    }
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() =>
                      setDeleteMaterial(m)
                    }
                  >
                    <Trash2 size={16} />
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


      {/* MODALS */}

      {showAdd && (

        <AddMaterialForm
          onClose={() => setShowAdd(false)}
          onCreated={fetchMaterials}
        />

      )}


      {editMaterial && (

        <EditMaterialForm
          material={editMaterial}
          onClose={() =>
            setEditMaterial(null)
          }
          onUpdated={fetchMaterials}
        />

      )}


      {deleteMaterial && (

        <DeleteMaterialDialog
          material={deleteMaterial}
          onClose={() =>
            setDeleteMaterial(null)
          }
          onDeleted={fetchMaterials}
        />

      )}

    </div>
  )
}