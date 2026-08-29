// // // // // // // // "use client"

// // // // // // // // import { useEffect, useState } from "react"
// // // // // // // // import { useNavigate } from "react-router-dom"

// // // // // // // // export default function SalesReportPage() {
// // // // // // // //   const navigate = useNavigate()
// // // // // // // //   const [loading, setLoading] = useState(true)

// // // // // // // //   /**
// // // // // // // //    * 🔗 SUPERSET DASHBOARD URL
// // // // // // // //    * Replace dashboard_id if needed
// // // // // // // //    * Example: /superset/dashboard/5/
// // // // // // // //    */
// // // // // // // //   const SUPERSET_DASHBOARD_URL =
// // // // // // // //     "http://127.0.0.1:9088/superset/dashboard/5/?standalone=1"

// // // // // // // //   useEffect(() => {
// // // // // // // //     // small delay for smooth UX
// // // // // // // //     const t = setTimeout(() => setLoading(false), 500)
// // // // // // // //     return () => clearTimeout(t)
// // // // // // // //   }, [])

// // // // // // // //   return (
// // // // // // // //     <div className="space-y-4">
// // // // // // // //       {/* HEADER */}
// // // // // // // //       <div className="flex items-center justify-between">
// // // // // // // //         <h1 className="text-2xl font-bold text-indigo-700">
// // // // // // // //           Sales Report Dashboard
// // // // // // // //         </h1>

// // // // // // // //         <button
// // // // // // // //           onClick={() => navigate("/dashboard")}
// // // // // // // //           className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
// // // // // // // //         >
// // // // // // // //           ← Back
// // // // // // // //         </button>
// // // // // // // //       </div>

// // // // // // // //       {/* INFO BAR */}
// // // // // // // //       <div className="bg-indigo-50 border border-indigo-200 p-3 rounded text-sm text-indigo-700">
// // // // // // // //         Live sales analytics powered by Superset (real-time).
// // // // // // // //       </div>

// // // // // // // //       {/* DASHBOARD */}
// // // // // // // //       <div className="bg-white rounded-xl shadow overflow-hidden">
// // // // // // // //         {loading ? (
// // // // // // // //           <div className="p-12 text-center text-gray-500">
// // // // // // // //             Loading sales dashboard...
// // // // // // // //           </div>
// // // // // // // //         ) : (
// // // // // // // //           <iframe
// // // // // // // //             src={SUPERSET_DASHBOARD_URL}
// // // // // // // //             className="w-full"
// // // // // // // //             style={{ height: "80vh", border: "none" }}
// // // // // // // //             loading="lazy"
// // // // // // // //             allow="fullscreen"
// // // // // // // //           />
// // // // // // // //         )}
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   )
// // // // // // // // }




// // // // // // // // "use client"

// // // // // // // // export default function SalesReportPage() {
// // // // // // // //   return (
// // // // // // // //     <div className="space-y-6">
// // // // // // // //       {/* HEADER */}
// // // // // // // //       <div className="flex items-center justify-between">
// // // // // // // //         <h1 className="text-2xl font-bold text-indigo-700">
// // // // // // // //           Sales Report
// // // // // // // //         </h1>
// // // // // // // //       </div>

// // // // // // // //       {/* DASHBOARD */}
// // // // // // // //       <div className="bg-white rounded-xl shadow overflow-hidden">
// // // // // // // //         <iframe
// // // // // // // //           src="http://127.0.0.1:9088/superset/dashboard/5/?standalone=1&native_filters_key=myoGT_zAdTQ"
// // // // // // // //           title="Sales Dashboard"
// // // // // // // //           className="w-full"
// // // // // // // //           style={{ height: "85vh", border: "none" }}
// // // // // // // //         />
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   )
// // // // // // // // }









// // // // // // // // "use client"

// // // // // // // // export default function SalesReportPage() {
// // // // // // // //   return (
// // // // // // // //     <div className="space-y-6">
// // // // // // // //       <h1 className="text-2xl font-bold text-indigo-700">
// // // // // // // //         Sales Report
// // // // // // // //       </h1>

// // // // // // // //       <div className="bg-white rounded-xl shadow overflow-hidden">
// // // // // // // //         <iframe
// // // // // // // //           // src="http://127.0.0.1:9088/superset/dashboard/5/?standalone=1"
// // // // // // // //           src = "http://127.0.0.1:9088/superset/dashboard/5/?native_filters_key=zNG9W-k7ceU"
// // // // // // // //           title="Sales Dashboard"
// // // // // // // //           className="w-full"
// // // // // // // //           style={{
// // // // // // // //             height: "85vh",
// // // // // // // //             border: "none",
// // // // // // // //           }}
// // // // // // // //         />
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   )
// // // // // // // // }





// // // // // // // // "use client"

// // // // // // // // export default function SalesReportPage() {
// // // // // // // //   return (
// // // // // // // //     <div className="h-[calc(100vh-120px)] w-full">
// // // // // // // //       <h1 className="text-2xl font-bold text-indigo-700 mb-4">
// // // // // // // //         Sales Report
// // // // // // // //       </h1>

// // // // // // // //       <div className="w-full h-full rounded-xl overflow-hidden border bg-white">
// // // // // // // //         <iframe
// // // // // // // //           src="http://127.0.0.1:9088/superset/dashboard/5/?standalone=1"
// // // // // // // //           title="Sales Dashboard"
// // // // // // // //           className="w-full h-full border-0"
// // // // // // // //           allow="fullscreen"
// // // // // // // //         />
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   )
// // // // // // // // }





// // // // // // // // "use client"

// // // // // // // // import { useEffect, useState } from "react"
// // // // // // // // import { api } from "../lib/api"

// // // // // // // // export default function SalesReportPage() {
// // // // // // // //   const [token, setToken] = useState<string | null>(null)

// // // // // // // //   useEffect(() => {
// // // // // // // //     api.get("/superset/guest-token").then((res) => {
// // // // // // // //       setToken(res.data.token)
// // // // // // // //     })
// // // // // // // //   }, [])

// // // // // // // //   if (!token) {
// // // // // // // //     return <div className="p-6">Loading Sales Report...</div>
// // // // // // // //   }

// // // // // // // //   const dashboardUrl =
// // // // // // // //     "http://127.0.0.1:9088/superset/dashboard/p/9d4bb970-d2fe-4f01-81c3-f9e8d3259094/?standalone=1"

// // // // // // // //   return (
// // // // // // // //     <div className="w-full h-[85vh] bg-white rounded-xl shadow overflow-hidden">
// // // // // // // //       <iframe
// // // // // // // //         src={dashboardUrl}
// // // // // // // //         width="100%"
// // // // // // // //         height="100%"
// // // // // // // //         style={{ border: "none" }}
// // // // // // // //         allow="fullscreen"
// // // // // // // //         sandbox="allow-scripts allow-same-origin allow-forms"
// // // // // // // //       />
// // // // // // // //     </div>
// // // // // // // //   )
// // // // // // // // }




// // // // // // // // useEffect(() => {
// // // // // // // //   api.get("/superset/guest-token").then((res) => {
// // // // // // // //     console.log("GUEST TOKEN:", res.data)
// // // // // // // //     setToken(res.data.token)
// // // // // // // //   }).catch(err => {
// // // // // // // //     console.error("TOKEN ERROR", err)
// // // // // // // //   })
// // // // // // // // }, [])



// // // // // // // "use client"

// // // // // // // import { useEffect, useState } from "react"
// // // // // // // import { api } from "../lib/api"

// // // // // // // export default function SalesReportPage() {
// // // // // // //   const [token, setToken] = useState("")

// // // // // // //   useEffect(() => {
// // // // // // //     api.get("/superset/guest-token").then(res => {
// // // // // // //       setToken(res.data.token)
// // // // // // //     })
// // // // // // //   }, [])

// // // // // // //   if (!token) {
// // // // // // //     return <div className="p-6">Loading Sales Report…</div>
// // // // // // //   }

// // // // // // //   const src = `http://127.0.0.1:9088/superset/dashboard/p/9d4bb970-d2fe-4f01-81c3-f9e8d3259094/?standalone=1`

// // // // // // //   return (
// // // // // // //     <iframe
// // // // // // //       src={src}
// // // // // // //       style={{
// // // // // // //         width: "100%",
// // // // // // //         height: "calc(100vh - 80px)",
// // // // // // //         border: "none",
// // // // // // //       }}
// // // // // // //       allow="fullscreen"
// // // // // // //     />
// // // // // // //   )
// // // // // // // }





// // // // // // // "use client"

// // // // // // // import { useEffect, useRef } from "react"
// // // // // // // import { embedDashboard } from "@superset-ui/embedded-sdk"

// // // // // // // const SUPERSET_DOMAIN = "http://127.0.0.1:9088"
// // // // // // // const DASHBOARD_UUID = "9d4bb970-d2fe-4f01-81c3-f9e8d3259094"
// // // // // // // const GUEST_TOKEN_API = "http://127.0.0.1:8000/superset/guest-token"

// // // // // // // export default function SalesReportPage() {
// // // // // // //   const mountRef = useRef<HTMLDivElement | null>(null)

// // // // // // //   useEffect(() => {
// // // // // // //     if (!mountRef.current) return

// // // // // // //     embedDashboard({
// // // // // // //       id: DASHBOARD_UUID,
// // // // // // //       supersetDomain: SUPERSET_DOMAIN,
// // // // // // //       mountPoint: mountRef.current,
// // // // // // //       fetchGuestToken: async () => {
// // // // // // //         const res = await fetch(GUEST_TOKEN_API)
// // // // // // //         const data: { token: string } = await res.json()
// // // // // // //         return data.token
// // // // // // //       },
// // // // // // //       dashboardUiConfig: {
// // // // // // //         hideTitle: true,
// // // // // // //         hideTab: true,
// // // // // // //         hideChartControls: true,
// // // // // // //       },
// // // // // // //     })
// // // // // // //   }, [])

// // // // // // //   return (
// // // // // // //     <div style={{ width: "100%", height: "calc(100vh - 120px)" }}>
// // // // // // //       <div ref={mountRef} style={{ width: "100%", height: "100%" }} />
// // // // // // //     </div>
// // // // // // //   )
// // // // // // // }




// // // // // // // // "use client"

// // // // // // // // import { useEffect, useRef } from "react"
// // // // // // // // import { embedDashboard } from "@superset-ui/embedded-sdk"

// // // // // // // // const SUPERSET_DOMAIN = "http://127.0.0.1:9088"
// // // // // // // // const DASHBOARD_UUID = "9d4bb970-d2fe-4f01-81c3-f9e8d3259094"
// // // // // // // // const GUEST_TOKEN_API = "http://127.0.0.1:8000/superset/guest-token"

// // // // // // // // export default function SalesReportPage() {
// // // // // // // //   const mountRef = useRef<HTMLDivElement | null>(null)
// // // // // // // //   const isMounted = useRef(false); // Track if already embedded

// // // // // // // //   useEffect(() => {
// // // // // // // //     // Prevent double-embedding in React Strict Mode
// // // // // // // //     if (!mountRef.current || isMounted.current) return;
    
// // // // // // // //     isMounted.current = true;

// // // // // // // //     const embed = async () => {
// // // // // // // //       try {
// // // // // // // //         await embedDashboard({
// // // // // // // //           id: DASHBOARD_UUID,
// // // // // // // //           supersetDomain: SUPERSET_DOMAIN,
// // // // // // // //           mountPoint: mountRef.current!,
// // // // // // // //           fetchGuestToken: async () => {
// // // // // // // //             const res = await fetch(GUEST_TOKEN_API)
// // // // // // // //             if (!res.ok) throw new Error("Failed to fetch guest token")
// // // // // // // //             const data = await res.json()
// // // // // // // //             return data.token
// // // // // // // //           },
// // // // // // // //           dashboardUiConfig: {
// // // // // // // //             hideTitle: true,
// // // // // // // //             hideTab: false, // Set to false if you have multiple tabs
// // // // // // // //             hideChartControls: false,
// // // // // // // //             filters: {
// // // // // // // //                 visible: true, // Shows native filters if you have them
// // // // // // // //                 expanded: false,
// // // // // // // //             }
// // // // // // // //           },
// // // // // // // //         })
// // // // // // // //       } catch (error) {
// // // // // // // //         console.error("Superset Embedding Error:", error);
// // // // // // // //       }
// // // // // // // //     }

// // // // // // // //     embed();

// // // // // // // //     // Cleanup function: Removes the iframe when the component unmounts
// // // // // // // //     return () => {
// // // // // // // //       if (mountRef.current) {
// // // // // // // //         mountRef.current.innerHTML = "";
// // // // // // // //         isMounted.current = false;
// // // // // // // //       }
// // // // // // // //     }
// // // // // // // //   }, [])

// // // // // // // //   return (
// // // // // // // //     <div className="dashboard-container" style={{ width: "100%", height: "calc(100vh - 120px)" }}>
// // // // // // // //       <div 
// // // // // // // //         ref={mountRef} 
// // // // // // // //         style={{ width: "100%", height: "100%" }} 
// // // // // // // //       />
// // // // // // // //     </div>
// // // // // // // //   )
// // // // // // // // }










// // // // // // "use client"

// // // // // // import { useEffect, useRef } from "react"
// // // // // // import { embedDashboard } from "@superset-ui/embedded-sdk"
// // // // // // import { api } from "../lib/api"

// // // // // // export default function SalesReportPage() {
// // // // // //   const dashboardRef = useRef<HTMLDivElement>(null)

// // // // // //   useEffect(() => {
// // // // // //     async function loadDashboard() {
// // // // // //       // 1️⃣ Get guest token from backend
// // // // // //       const res = await api.get("/superset/guest-token")

// // // // // //       // 2️⃣ Embed Superset dashboard
// // // // // //       embedDashboard({
// // // // // //         id: "9d4bb970-d2fe-4f01-81c3-f9e8d3259094", // dashboard UUID
// // // // // //         supersetDomain: "http://127.0.0.1:9088",
// // // // // //         mountPoint: dashboardRef.current!,
// // // // // //         fetchGuestToken: () => res.data.token,
// // // // // //         dashboardUiConfig: {
// // // // // //           hideTitle: true,
// // // // // //           hideTab: true,
// // // // // //           hideChartControls: true,
// // // // // //         },
// // // // // //       })
// // // // // //     }

// // // // // //     loadDashboard()
// // // // // //   }, [])

// // // // // //   return (
// // // // // //     <div
// // // // // //       ref={dashboardRef}
// // // // // //       style={{ width: "100%", height: "calc(100vh - 80px)" }}
// // // // // //     />
// // // // // //   )
// // // // // // }







// // // // // "use client"

// // // // // import { useEffect, useRef } from "react"
// // // // // import { embedDashboard } from "@superset-ui/embedded-sdk"
// // // // // import { api } from "../lib/api"

// // // // // export default function SalesReportPage() {
// // // // //   const containerRef = useRef<HTMLDivElement>(null)
// // // // //   console.log("SalesReportPage rendered")

// // // // //   useEffect(() => {
// // // // //     if (!containerRef.current) return

// // // // //     embedDashboard({
// // // // //       id: "627449c3-4219-4162-8dfe-4507d0de5577", // EMBED ID (not dashboard UUID)
// // // // //       supersetDomain: "http://127.0.0.1:9088",
// // // // //       mountPoint: containerRef.current,
// // // // //       fetchGuestToken: async () => {
// // // // //         const res = await api.get("/superset/guest-token")
// // // // //         return res.data.token
// // // // //       },
// // // // //       dashboardUiConfig: {
// // // // //         hideTitle: true,
// // // // //         hideChartControls: true,
// // // // //         hideTab: false,
// // // // //       },
// // // // //     })
// // // // //   }, [])


// // // // //   return (
// // // // //     <div style={{ height: "100vh", background: "red", color: "white" }}>
// // // // //       SALES REPORT PAGE LOADED
// // // // //     </div>
// // // // //   )
  
// // // // //   return (
// // // // //     <div
// // // // //       ref={containerRef}
// // // // //       style={{
// // // // //         width: "100%",
// // // // //         height: "calc(100vh - 80px)",
// // // // //       }}
// // // // //     />
// // // // //   )
// // // // // }


// // // // // import { useEffect, useRef } from "react"
// // // // // import { embedDashboard } from "@superset-ui/embedded-sdk"

// // // // // export default function SalesReportPage() {
// // // // //   const ref = useRef<HTMLDivElement>(null)

// // // // //   useEffect(() => {
// // // // //     if (!ref.current) return

// // // // //     embedDashboard({
// // // // //       id: "0f670124-7e1f-43ad-99f8-397c290bde8f", // ✅ correct UUID
// // // // //       supersetDomain: "http://localhost:9088",
// // // // //       mountPoint: ref.current,
// // // // //       fetchGuestToken: async () => {
// // // // //         const res = await fetch("http://localhost:8000/api/superset/token")
// // // // //         const data = await res.json()
// // // // //         return data.token
// // // // //       },
// // // // //       dashboardUiConfig: {
// // // // //         hideTitle: true,
// // // // //         hideTab: true,
// // // // //         hideChartControls: true,
// // // // //       },
// // // // //     })
// // // // //   }, [])

// // // // //   return (
// // // // //     <div
// // // // //       style={{
// // // // //         display: "flex",
// // // // //         flexDirection: "column",
// // // // //         height: "100%",
// // // // //         width: "100%",
// // // // //       }}
// // // // //     >
// // // // //       <div
// // // // //         ref={ref}
// // // // //         style={{
// // // // //           flex: 1,
// // // // //           width: "100%",
// // // // //           minHeight: "600px",
// // // // //         }}
// // // // //       />
// // // // //     </div>
// // // // //   )
// // // // // }

// // // // // above workeed


// // // // import { useEffect } from "react"
// // // // import { embedDashboard } from "@superset-ui/embedded-sdk"


// // // // export default function SalesReportPage() {
// // // //   useEffect(() => {
// // // //     const mount = document.getElementById("superset-dashboard")
// // // //     if (!mount) return

// // // //     mount.innerHTML = ""

// // // //     embedDashboard({
// // // //       id: "627449c3-4219-4162-8dfe-4507d0de5577",
// // // //       supersetDomain: "http://localhost:9088",
// // // //       mountPoint: mount,
// // // //       fetchGuestToken: async () => {
// // // //         const res = await fetch("http://localhost:8000/api/superset/token")
// // // //         const data = await res.json()
// // // //         return data.token
// // // //       },
// // // //       dashboardUiConfig: {
// // // //         hideTitle: true,
// // // //         hideTab: true,
// // // //         hideChartControls: true,
// // // //       },
// // // //     })
// // // //   }, [])

// // // //   return (
// // // //     <div style={{ width: "100%", height: "100%" }}>
// // // //       <div
// // // //         id="superset-dashboard"
// // // //         style={{
// // // //           width: "100%",
// // // //           height: "100%",
// // // //           minHeight: "100%",
// // // //         }}
// // // //       />
// // // //     </div>
// // // //   )
// // // // }







// // // import { useEffect, useRef } from "react"
// // // import { embedDashboard } from "@superset-ui/embedded-sdk"

// // // export default function SalesReportPage() {
// // //   const mountRef = useRef<HTMLDivElement>(null)

// // //   useEffect(() => {
// // //     if (!mountRef.current) return

// // //     mountRef.current.innerHTML = ""

// // //     embedDashboard({
// // //       id: "0f670124-7e1f-43ad-99f8-397c290bde8f",
// // //       supersetDomain: "http://localhost:9088",
// // //       mountPoint: mountRef.current,
// // //       fetchGuestToken: async () => {
// // //         const res = await fetch("http://localhost:8000/api/superset/token")
// // //         const data = await res.json()
// // //         return data.token
// // //       },
// // //       dashboardUiConfig: {
// // //         hideTitle: true,
// // //         hideTab: true,
// // //         hideChartControls: true,
// // //       },
// // //     })
// // //   }, [])

// // //   return (
// // //     <div
// // //       style={{
// // //         position: "fixed",
// // //         top: "73px",          // header height
// // //         left: "256px",        // sidebar width
// // //         right: 0,
// // //         bottom: 0,
// // //         background: "#fff",
// // //         zIndex: 1,
// // //       }}
// // //     >
// // //       <div
// // //         ref={mountRef}
// // //         style={{
// // //           width: "100%",
// // //           height: "100%",
// // //         }}
// // //       />
// // //     </div>
// // //   )
// // // }



// // "use client"

// // import { useEffect, useRef } from "react"
// // import { embedDashboard } from "@superset-ui/embedded-sdk"

// // export default function SalesReportPage() {
// //   const mountRef = useRef<HTMLDivElement>(null)

// //   useEffect(() => {
// //     if (!mountRef.current) return

// //     embedDashboard({
// //       id: "0f670124-7e1f-43ad-99f8-397c290bde8f", // EMBED UUID
// //       supersetDomain: "http://localhost:9088",
// //       mountPoint: mountRef.current,
// //       fetchGuestToken: async () => {
// //         const res = await fetch("http://localhost:8000/api/superset/token")
// //         const data = await res.json()
// //         return data.token
// //       },
// //       dashboardUiConfig: {
// //         hideTitle: true,
// //         hideTab: true,
// //         hideChartControls: true,
// //       },
// //     })
// //   }, [])

// //   return (
// //     <div
// //       style={{
// //         position: "fixed",
// //         top: "73px",        // below header
// //         left: "256px",      // after sidebar
// //         width: "calc(100vw - 256px)",
// //         height: "calc(100vh - 73px)",
// //         background: "#fff",
// //         zIndex: 0,
// //       }}
// //     >
// //       <div
// //         ref={mountRef}
// //         style={{
// //           width: "100%",
// //           height: "100%",
// //         }}
// //       />
// //     </div>
// //   )
// // }





// // gemini


// "use client"

// import { useEffect, useRef } from "react"
// import { embedDashboard } from "@superset-ui/embedded-sdk"

// export default function SalesReportPage() {
//   const ref = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     if (!ref.current) return

//     embedDashboard({
//       id: "627449c3-4219-4162-8dfe-4507d0de5577",
//       supersetDomain: "http://localhost:9088",
//       mountPoint: ref.current,
//       fetchGuestToken: async () => {
//         const res = await fetch("http://localhost:8000/api/superset/token")
//         const data = await res.json()
//         return data.token
//       },
//       dashboardUiConfig: {
//         hideTitle: true,
//         hideTab: true,
//         hideChartControls: true,
//         hideHeader: true,
//       },
//     })
//   }, [])

//   return (
//     <div
//       style={{
//         width: "100vw",
//         height: "100%",
//         overflow: "hidden",
//       }}
//     >
//       <div
//         ref={ref}
//         style={{
//           width: "100%",
//           height: "100%",
//           transform: "scale(1)",
//           transformOrigin: "top left",
//         }}
//       />
//     </div>
//   )
// }


"use client"

import { useEffect, useRef } from "react"
import { embedDashboard } from "@superset-ui/embedded-sdk"

export default function SalesReportPage() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    embedDashboard({
      id: "0f670124-7e1f-43ad-99f8-397c290bde8f", // dashboard UUID
      supersetDomain: "http://localhost:9088",
      mountPoint: ref.current,
      fetchGuestToken: async () => {
        const res = await fetch("http://localhost:8000/api/superset/token")
        const data = await res.json()
        return data.token
      },
      dashboardUiConfig: {
        hideTitle: true,
        hideTab: true,
        hideChartControls: true,
        filters: { expanded: true },
      },
    })
  }, [])

  return (
    <>
      {/* 🚀 ESCAPE ALL LAYOUT CONSTRAINTS */}
      <div
        ref={ref}
        style={{
          position: "fixed",
          top: "73px",        // header height
          left: "256px",      // sidebar width
          width: "calc(100vw - 256px)",
          height: "calc(100vh - 73px)",
          background: "#fff",
          zIndex: 10,
        }}
      />
    </>
  )
}
