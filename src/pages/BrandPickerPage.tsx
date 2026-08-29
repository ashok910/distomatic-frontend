import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Boxes, Building2, ChevronRight } from "lucide-react"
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

  return (
    <div className="min-h-screen flex bg-white">

      {/* Left panel -- same indigo-gradient brand treatment as the login page */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 text-white flex-col justify-between overflow-hidden">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl"
        />

        <div className="relative px-12 pt-12">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white shadow-sm shadow-black/10">
              <Boxes size={18} className="text-indigo-600" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-semibold tracking-tight">
              i3DMS
            </span>
          </div>
        </div>

        <div className="relative px-12 pb-16 max-w-md">
          <h2 className="text-[28px] leading-tight font-semibold tracking-tight text-white">
            One workspace, every brand.
          </h2>
          <p className="mt-4 text-sm text-indigo-100/80 leading-relaxed">
            Pick a brand to continue -- everything you see next, from the dashboard
            to your reports, will be scoped to it. You can switch anytime from
            the top bar.
          </p>
        </div>

      </div>

      {/* Right panel -- the actual picker */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">

          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-indigo-600">
              <Boxes size={16} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="text-base font-semibold tracking-tight text-slate-900">
              i3DMS
            </span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Select a brand
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Choose which brand's workspace to open.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {loading ? (
            <p className="text-sm text-slate-400">Loading brands…</p>
          ) : (
            <div className="space-y-2.5">
              {brands.map((brand) => (
                <button
                  key={brand.id}
                  onClick={() => selectBrand(brand)}
                  className="w-full flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-left transition-all hover:border-indigo-300 hover:bg-indigo-50/40 hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
                      <Building2 size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">{brand.name}</div>
                      {brand.code && (
                        <div className="text-xs text-slate-400">{brand.code}</div>
                      )}
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-300" />
                </button>
              ))}
            </div>
          )}

          {!loading && brands.length === 0 && !error && (
            <p className="text-sm text-slate-500">
              No brands set up yet. Ask an admin to add one, or continue without brand filtering.
            </p>
          )}

        </div>
      </div>

    </div>
  )
}
