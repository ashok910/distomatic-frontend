import { useEffect, useState } from "react"
import { api } from "../lib/api"

interface Brand {
  id: number
  name: string
}

export default function BrandSwitcher() {
  const [brands, setBrands] = useState<Brand[]>([])
  const [currentId, setCurrentId] = useState(localStorage.getItem("currentBrandId") || "")

  useEffect(() => {
    api.get("/brands/").then((res) => setBrands(res.data)).catch(() => {})
  }, [])

  if (brands.length === 0) return null

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value
    const brand = brands.find((b) => String(b.id) === id)
    if (!brand) return
    localStorage.setItem("currentBrandId", id)
    localStorage.setItem("currentBrandName", brand.name)
    setCurrentId(id)
    // Full reload, not a client-side navigate -- every already-loaded
    // page's data needs to be refetched under the new brand filter,
    // and a reload is the simplest way to guarantee nothing shows
    // stale data from the previous brand.
    window.location.href = "/dashboard"
  }

  return (
    <select
      value={currentId}
      onChange={handleChange}
      className="text-sm border rounded-lg px-2 py-1 bg-white"
    >
      {!currentId && <option value="">All brands</option>}
      {brands.map((b) => (
        <option key={b.id} value={b.id}>{b.name}</option>
      ))}
    </select>
  )
}
