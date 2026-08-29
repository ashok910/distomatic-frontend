import { useEffect, useState, ReactNode } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { api } from "../lib/api"

// Wraps the main app. If the tenant has active brands configured but
// the user hasn't picked one yet, redirects to the picker before
// rendering anything -- otherwise every page would load unfiltered
// once, then jarringly refilter after a late pick. A tenant with no
// brands at all skips this entirely and behaves exactly as before
// this feature existed.
export default function BrandGate({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    if (location.pathname === "/brand-picker" || location.pathname === "/login") {
      setChecked(true)
      return
    }

    const alreadySelected = localStorage.getItem("currentBrandId")
    if (alreadySelected) {
      setChecked(true)
      return
    }

    api.get("/brands/")
      .then((res) => {
        if (res.data.length > 0) {
          navigate("/brand-picker")
        } else {
          setChecked(true)
        }
      })
      .catch(() => setChecked(true)) // fail open -- don't block the whole app if this check itself fails
  }, [location.pathname])

  if (!checked) {
    return <div className="p-8 text-center text-gray-500">Loading…</div>
  }

  return <>{children}</>
}
