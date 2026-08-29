import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"

interface Brand {
  id: number
  name: string
  code: string | null
}

export default function BrandPickerPage() {
  const navigate = useNavigate()
  const [brands, setBrands] = useState<Brand[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    api.get("/brands/")
      .then((res) => setBrands(res.data))
      .catch(() => setError("Could not load brands."))
      .finally(() => setLoading(false))
  }, [])

  const selectBrand = (brand: Brand) => {
    localStorage.setItem("currentBrandId", String(brand.id))
    localStorage.setItem("currentBrandName", brand.name)
    navigate("/dashboard")
  }

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading brands…</div>
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-2xl w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Select a brand</h1>
        <p className="text-gray-500 mb-6">Everything you see next will be filtered to this brand.</p>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {brands.map((brand) => (
            <button
              key={brand.id}
              onClick={() => selectBrand(brand)}
              className="bg-white border rounded-xl p-6 text-center hover:border-indigo-500 hover:shadow-md transition"
            >
              <div className="text-lg font-semibold text-gray-800">{brand.name}</div>
              {brand.code && <div className="text-xs text-gray-400 mt-1">{brand.code}</div>}
            </button>
          ))}
        </div>

        {brands.length === 0 && !error && (
          <p className="text-gray-500">No brands set up yet. Ask an admin to add one, or continue without brand filtering.</p>
        )}
      </div>
    </div>
  )
}
