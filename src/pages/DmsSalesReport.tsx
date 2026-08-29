import { useEffect, useRef } from "react"
import { embedDashboard } from "@superset-ui/embedded-sdk"

export default function DmsSalesReport() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/superset/token", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        })

        const data = await res.json()

        console.log("SUPSET TOKEN RESPONSE:", data)

        if (!data.token) {
          console.error("NO TOKEN RECEIVED")
          return
        }

        await embedDashboard({
          id: "627449c3-4219-4162-8dfe-4507d0de5577",
          supersetDomain: "http://127.0.0.1:9088",
          mountPoint: containerRef.current!,
          fetchGuestToken: () => Promise.resolve(data.token),
          dashboardUiConfig: {
            hideTitle: false,
            hideChartControls: false,
            hideTab: false,
          },
        })
      } catch (err) {
        console.error("SUPERSET EMBED ERROR:", err)
      }
    }

    loadDashboard()
  }, [])

  return (
    <div style={{ height: "100%", width: "100%" }}>
      <div
        ref={containerRef}
        style={{
          height: "100vh",
          width: "100%",
          background: "#fff",
        }}
      />
    </div>
  )
}
