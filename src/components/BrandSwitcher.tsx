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

    // BUG FIX: "All brands" (empty value) used to silently do nothing
    // here -- brands.find() found no match for "", and the function
    // returned early without ever clearing the selection. This is
    // what made switching back to the unfiltered main dashboard look
    // impossible once any brand had been picked.
    if (id === "") {
      localStorage.removeItem("currentBrandId")
      localStorage.removeItem("currentBrandName")
      setCurrentId("")
      window.location.href = "/dashboard"
      return
    }

    const brand = brands.find((b) => String(b.id) === id)
    if (!brand) return
    localStorage.setItem("currentBrandId", id)
    localStorage.setItem("currentBrandName", brand.name)
    setCurrentId(id)
    window.location.href = "/dashboard"
  }

  return (
    <select
      value={currentId}
      onChange={handleChange}
      className="text-sm border rounded-lg px-2 py-1 bg-white"
    >
      {/* BUG FIX: this was conditional on !currentId, so it vanished
          from the list the moment any brand was selected -- there was
          genuinely no way back to it from the dropdown at all. Always
          present now. */}
      <option value="">All brands</option>
      {brands.map((b) => (
        <option key={b.id} value={b.id}>{b.name}</option>
      ))}
    </select>
  )
}
