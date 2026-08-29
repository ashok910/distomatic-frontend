// "use client"

// import { useNavigate } from "react-router-dom"
// import { useEffect, useState } from "react"
// import { api } from "../lib/api"

// const STATUS_CONFIG: Record<
//   string,
//   { bg: string; text: string; border: string }
// > = {
//   PAID: {
//     bg: "#F0FDF4",
//     text: "#16A34A",
//     border: "#BBF7D0",
//   },

//   UNPAID: {
//     bg: "#FEF2F2",
//     text: "#DC2626",
//     border: "#FECACA",
//   },

//   PARTIAL: {
//     bg: "#FFFBEB",
//     text: "#D97706",
//     border: "#FDE68A",
//   },

//   CREATED: {
//     bg: "#EFF6FF",
//     text: "#2563EB",
//     border: "#BFDBFE",
//   },
// }

// function StatusBadge({ status }: { status: string }) {

//   const key = status?.toUpperCase() ?? "UNPAID"

//   const s = STATUS_CONFIG[key]
//     ?? STATUS_CONFIG["UNPAID"]

//   return (
//     <span
//       style={{
//         background: s.bg,
//         color: s.text,
//         border: `1px solid ${s.border}`,
//       }}
//       className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase"
//     >
//       <span
//         style={{ background: s.text }}
//         className="w-1.5 h-1.5 rounded-full inline-block"
//       />

//       {status}
//     </span>
//   )
// }

// function SkeletonRow() {
//   return (
//     <div className="animate-pulse px-3 py-3 border-b border-gray-100">

//       <div className="h-3 bg-gray-200 rounded w-2/3 mb-2" />

//       <div className="h-2 bg-gray-100 rounded w-1/2 mb-2" />

//       <div className="h-2 bg-gray-100 rounded w-1/3" />

//     </div>
//   )
// }

// export default function PurchaseInvoiceDetailScreen() {

//   const navigate = useNavigate()

//   const [invoices, setInvoices] = useState<any[]>([])

//   const [selected, setSelected] = useState<any>(null)

//   const [loading, setLoading] = useState(true)

//   const [search, setSearch] = useState("")

//   const [filter, setFilter] = useState("ALL")

//   useEffect(() => {
//     fetchInvoices()
//   }, [])

//   const fetchInvoices = async () => {

//     setLoading(true)

//     try {

//       const res = await api.get(
//         "/purchase-invoice/"
//       )

//       const data = res.data.data || []

//       setInvoices(data)

//       if (data.length > 0) {
//         setSelected(data[0])
//       }

//     } catch (err) {

//       console.error(
//         "Purchase Invoice fetch error:",
//         err
//       )

//     } finally {

//       setLoading(false)
//     }
//   }

//   const filtered = invoices.filter((inv) => {

//     const q = search.toLowerCase()

//     const matchSearch =

//       String(inv.id).includes(q)

//       ||

//       (inv.vendor_name || "")
//         .toLowerCase()
//         .includes(q)

//       ||

//       (inv.invoice_no || "")
//         .toLowerCase()
//         .includes(q)

//     const matchFilter =

//       filter === "ALL"

//       ||

//       inv.status?.toUpperCase() === filter

//     return matchSearch && matchFilter
//   })

//   const stats = {

//     total: invoices.length,

//     paid: invoices.filter(
//       i => i.status?.toUpperCase() === "PAID"
//     ).length,

//     unpaid: invoices.filter(
//       i => i.status?.toUpperCase() === "UNPAID"
//     ).length,

//     value: invoices.reduce(
//       (s, i) => s + Number(i.final_amount || 0),
//       0
//     ),
//   }

//   const pdfUrl = selected
//     ? `${import.meta.env.VITE_API_BASE_URL}/purchase-invoice/${selected.id}/pdf`
//     : null

//   return (

//     <div
//       className="h-screen flex flex-col bg-[#F8FAFC]"
//       style={{ fontFamily: "system-ui, sans-serif" }}
//     >

//       {/* HEADER */}

//       <div className="flex items-center justify-between mb-4 px-6 pt-5">

//         <h1 className="text-3xl font-bold text-indigo-700">
//           Purchase Invoice Details
//         </h1>

//         <button
//           onClick={() => {

//             if (!selected) return

//             navigate(
//               `/purchase-invoices/${selected.id}/edit`
//             )
//           }}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg shadow-sm"
//         >
//           Edit
//         </button>

//       </div>

//       {/* STATS */}

//       <div className="shrink-0 grid grid-cols-4 gap-4 px-6 py-4 bg-white border-b border-gray-200">

//         {[
//           {
//             label: "Total Purchase Invoices",
//             value: stats.total,
//             accent: "#4F46E5",
//           },

//           {
//             label: "Paid",
//             value: stats.paid,
//             accent: "#16A34A",
//           },

//           {
//             label: "Unpaid",
//             value: stats.unpaid,
//             accent: "#DC2626",
//           },

//           {
//             label: "Total Value",

//             value:
//               `₹ ${stats.value.toLocaleString(
//                 "en-IN",
//                 {
//                   minimumFractionDigits: 2,
//                 }
//               )}`,

//             accent: "#4F46E5",
//           },

//         ].map((s, i) => (

//           <div
//             key={i}
//             className="bg-white rounded-lg border border-gray-200 px-4 py-3"
//             style={{
//               borderTop: `3px solid ${s.accent}`,
//             }}
//           >

//             <div className="text-xs text-gray-500 mb-1">
//               {s.label}
//             </div>

//             <div
//               className="text-xl font-bold"
//               style={{ color: s.accent }}
//             >
//               {s.value}
//             </div>

//           </div>
//         ))}
//       </div>

//       {/* MAIN */}

//       <div className="flex flex-1 overflow-hidden">

//         {/* LEFT */}

//         <aside className="w-[300px] shrink-0 flex flex-col bg-white border-r border-gray-200">

//           {/* SEARCH */}

//           <div className="px-3 pt-3 pb-2 shrink-0">

//             <input
//               value={search}
//               onChange={e =>
//                 setSearch(e.target.value)
//               }

//               placeholder="Search purchase invoices..."

//               className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
//             />

//           </div>

//           {/* FILTER */}

//           <div className="flex gap-1.5 px-3 pb-2 shrink-0 flex-wrap">

//             {[
//               "ALL",
//               "PAID",
//               "UNPAID",
//               "PARTIAL",
//               "CREATED",
//             ].map(f => (

//               <button
//                 key={f}
//                 onClick={() => setFilter(f)}
//                 className="px-2.5 py-1 rounded-md text-[11px] font-medium border"
//                 style={
//                   filter === f
//                     ? {
//                         background: "#4F46E5",
//                         color: "#fff",
//                         borderColor: "#4F46E5",
//                       }
//                     : {
//                         background: "#fff",
//                         color: "#6B7280",
//                         borderColor: "#E5E7EB",
//                       }
//                 }
//               >
//                 {f}
//               </button>

//             ))}
//           </div>

//           {/* COUNT */}

//           <div className="px-3 pb-1 text-xs text-gray-400 shrink-0">

//             {filtered.length} record
//             {filtered.length !== 1 ? "s" : ""}

//           </div>

//           {/* LIST */}

//           <div className="flex-1 overflow-y-auto">

//             {loading ? (

//               [...Array(5)].map((_, i) => (
//                 <SkeletonRow key={i} />
//               ))

//             ) : filtered.length === 0 ? (

//               <div className="p-6 text-center text-gray-400 text-sm">
//                 No purchase invoices found
//               </div>

//             ) : (

//               filtered.map((inv) => (

//                 <div
//                   key={inv.id}

//                   onClick={() => setSelected(inv)}

//                   className="px-3 py-3 border-b border-gray-100 cursor-pointer transition-colors"

//                   style={
//                     selected?.id === inv.id
//                       ? {
//                           background: "#EEF2FF",
//                           borderLeft: "3px solid #4F46E5",
//                         }
//                       : {
//                           borderLeft: "3px solid transparent",
//                         }
//                   }
//                 >

//                   <div className="flex justify-between items-start mb-1">

//                     <span className="text-sm font-semibold text-indigo-700">

//                       {inv.invoice_no || `PI-${inv.id}`}

//                     </span>

//                     <StatusBadge
//                       status={inv.status}
//                     />

//                   </div>

//                   <div className="text-xs text-gray-500 truncate mb-1">

//                     {inv.vendor_name
//                       || `Vendor ${inv.vendor_id}`}

//                   </div>

//                   <div className="flex justify-between items-center">

//                     <span className="text-[11px] text-gray-400">

//                       {inv.invoice_date
//                         ? new Date(
//                             inv.invoice_date
//                           ).toLocaleDateString(
//                             "en-IN",
//                             {
//                               day: "2-digit",
//                               month: "short",
//                               year: "numeric",
//                             }
//                           )
//                         : "—"}

//                     </span>

//                     <span className="text-sm font-semibold text-gray-800">

//                       ₹ {Number(
//                         inv.final_amount
//                       ).toLocaleString(
//                         "en-IN",
//                         {
//                           minimumFractionDigits: 2,
//                         }
//                       )}

//                     </span>

//                   </div>

//                 </div>
//               ))
//             )}
//           </div>

//           {/* REFRESH */}

//           <div className="px-3 py-3 border-t border-gray-200 shrink-0">

//             <button
//               onClick={fetchInvoices}
//               className="w-full text-sm font-medium text-indigo-600 border border-indigo-200 rounded-md py-1.5 hover:bg-indigo-50"
//             >
//               ↻ Refresh
//             </button>

//           </div>

//         </aside>

//         {/* RIGHT */}

//         <main className="flex-1 flex flex-col overflow-hidden">

//           {!selected ? (

//             <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-3">

//               <div className="text-5xl opacity-20">
//                 🧾
//               </div>

//               <p className="text-sm">
//                 Select a purchase invoice to preview
//               </p>

//             </div>

//           ) : (

//             <>

//               {/* TOOLBAR */}

//               <div className="shrink-0 bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between">

//                 <div className="flex items-center gap-4">

//                   <div>

//                     <div className="flex items-center gap-2">

//                       <span className="text-base font-bold text-gray-900">

//                         {selected.invoice_no
//                           || `PI-${selected.id}`}

//                       </span>

//                       <StatusBadge
//                         status={selected.status}
//                       />

//                     </div>

//                     <div className="text-xs text-gray-500 mt-0.5">

//                       {selected.vendor_name
//                         || `Vendor ${selected.vendor_id}`}

//                     </div>

//                   </div>

//                 </div>

//                 <div className="flex items-center gap-3">

//                   <div className="text-right mr-2">

//                     <div className="text-xs text-gray-400">
//                       Net Amount
//                     </div>

//                     <div className="text-base font-bold text-gray-900">

//                       ₹ {Number(
//                         selected.final_amount
//                       ).toLocaleString(
//                         "en-IN",
//                         {
//                           minimumFractionDigits: 2,
//                         }
//                       )}

//                     </div>

//                   </div>

//                   {pdfUrl && (

//                     <>

//                       <a
//                         href={pdfUrl}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="px-4 py-1.5 rounded-md text-sm font-medium text-white"
//                         style={{
//                           background: "#4F46E5",
//                         }}
//                       >
//                         Open PDF
//                       </a>

//                       <a
//                         href={pdfUrl}
//                         download
//                         className="px-4 py-1.5 rounded-md text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50"
//                       >
//                         Download
//                       </a>

//                     </>
//                   )}

//                 </div>

//               </div>

//               {/* PDF */}

//               <div className="flex-1 overflow-hidden bg-[#F8FAFC] p-4">

//                 {pdfUrl ? (

//                   <iframe
//                     key={selected.id}
//                     src={pdfUrl}
//                     className="w-full h-full rounded-lg shadow-sm border border-gray-200 bg-white"
//                     style={{ border: "none" }}
//                   />

//                 ) : (

//                   <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">

//                     PDF not available

//                   </div>
//                 )}
//               </div>

//             </>
//           )}
//         </main>
//       </div>
//     </div>
//   )
// }








// v2


"use client"

import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { api } from "../lib/api"

const STATUS_CONFIG: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  PAID: { bg: "#F0FDF4", text: "#16A34A", border: "#BBF7D0" },
  UNPAID: { bg: "#FEF2F2", text: "#DC2626", border: "#FECACA" },
  PARTIAL: { bg: "#FFFBEB", text: "#D97706", border: "#FDE68A" },
  CREATED: { bg: "#EFF6FF", text: "#2563EB", border: "#BFDBFE" },
}

function StatusBadge({ status }: { status: string }) {
  const key = status?.toUpperCase() ?? "UNPAID"
  const s = STATUS_CONFIG[key] ?? STATUS_CONFIG["UNPAID"]

  return (
    <span
      style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}` }}
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase"
    >
      <span style={{ background: s.text }} className="w-1.5 h-1.5 rounded-full inline-block" />
      {status}
    </span>
  )
}

function SkeletonRow() {
  return (
    <div className="animate-pulse px-3 py-3 border-b border-gray-100">
      <div className="h-3 bg-gray-200 rounded w-2/3 mb-2" />
      <div className="h-2 bg-gray-100 rounded w-1/2 mb-2" />
      <div className="h-2 bg-gray-100 rounded w-1/3" />
    </div>
  )
}

export default function PurchaseInvoiceDetailScreen() {

  const navigate = useNavigate()

  const [invoices, setInvoices] = useState<any[]>([])
  const [selected, setSelected] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("ALL")

  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null)
  const [pdfLoading, setPdfLoading] = useState(false)
  const [pdfError, setPdfError] = useState(false)

  useEffect(() => {
    fetchInvoices()
  }, [])

  useEffect(() => {
    let currentUrl: string | null = null

    const loadPdf = async () => {
      if (!selected) {
        setPdfBlobUrl(null)
        return
      }

      setPdfLoading(true)
      setPdfError(false)

      try {
        const res = await api.get(
          `/purchase-invoice/${selected.id}/pdf`,
          { responseType: "blob" }
        )

        const blob = new Blob([res.data], { type: "application/pdf" })
        currentUrl = URL.createObjectURL(blob)
        setPdfBlobUrl(currentUrl)

      } catch (err) {
        console.error("PDF fetch error:", err)
        setPdfError(true)
        setPdfBlobUrl(null)

      } finally {
        setPdfLoading(false)
      }
    }

    loadPdf()

    return () => {
      if (currentUrl) URL.revokeObjectURL(currentUrl)
    }
  }, [selected?.id])

  const fetchInvoices = async () => {
    setLoading(true)
    try {
      const res = await api.get("/purchase-invoice/")
      const data = res.data.data || []
      setInvoices(data)
      if (data.length > 0) {
        setSelected(data[0])
      }
    } catch (err) {
      console.error("Purchase Invoice fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const filtered = invoices.filter((inv) => {
    const q = search.toLowerCase()

    const matchSearch =
      String(inv.id).includes(q) ||
      (inv.vendor_name || "").toLowerCase().includes(q) ||
      (inv.invoice_no || "").toLowerCase().includes(q)

    const matchFilter = filter === "ALL" || inv.status?.toUpperCase() === filter

    return matchSearch && matchFilter
  })

  const stats = {
    total: invoices.length,
    paid: invoices.filter(i => i.status?.toUpperCase() === "PAID").length,
    unpaid: invoices.filter(i => i.status?.toUpperCase() === "UNPAID").length,
    value: invoices.reduce((s, i) => s + Number(i.final_amount || 0), 0),
  }

  return (
    <div className="h-screen flex flex-col bg-[#F8FAFC]" style={{ fontFamily: "system-ui, sans-serif" }}>

      {/* HEADER */}
      <div className="flex items-center justify-between mb-4 px-6 pt-5">
        <h1 className="text-3xl font-bold text-indigo-700">
          Purchase Invoice Details
        </h1>

        <button
          onClick={() => {
            if (!selected) return
            navigate(`/purchase-invoices/${selected.id}/edit`)
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg shadow-sm"
        >
          Edit
        </button>
      </div>

      {/* STATS */}
      <div className="shrink-0 grid grid-cols-4 gap-4 px-6 py-4 bg-white border-b border-gray-200">
        {[
          { label: "Total Purchase Invoices", value: stats.total, accent: "#4F46E5" },
          { label: "Paid", value: stats.paid, accent: "#16A34A" },
          { label: "Unpaid", value: stats.unpaid, accent: "#DC2626" },
          {
            label: "Total Value",
            value: `₹ ${stats.value.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`,
            accent: "#4F46E5",
          },
        ].map((s, i) => (
          <div
            key={i}
            className="bg-white rounded-lg border border-gray-200 px-4 py-3"
            style={{ borderTop: `3px solid ${s.accent}` }}
          >
            <div className="text-xs text-gray-500 mb-1">{s.label}</div>
            <div className="text-xl font-bold" style={{ color: s.accent }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* MAIN */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT */}
        <aside className="w-[300px] shrink-0 flex flex-col bg-white border-r border-gray-200">

          <div className="px-3 pt-3 pb-2 shrink-0">
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search purchase invoices..."
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div className="flex gap-1.5 px-3 pb-2 shrink-0 flex-wrap">
            {["ALL", "PAID", "UNPAID", "PARTIAL", "CREATED"].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-2.5 py-1 rounded-md text-[11px] font-medium border"
                style={
                  filter === f
                    ? { background: "#4F46E5", color: "#fff", borderColor: "#4F46E5" }
                    : { background: "#fff", color: "#6B7280", borderColor: "#E5E7EB" }
                }
              >
                {f}
              </button>
            ))}
          </div>

          <div className="px-3 pb-1 text-xs text-gray-400 shrink-0">
            {filtered.length} record{filtered.length !== 1 ? "s" : ""}
          </div>

          <div className="flex-1 overflow-y-auto">
            {loading ? (
              [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
            ) : filtered.length === 0 ? (
              <div className="p-6 text-center text-gray-400 text-sm">
                No purchase invoices found
              </div>
            ) : (
              filtered.map((inv) => (
                <div
                  key={inv.id}
                  onClick={() => setSelected(inv)}
                  className="px-3 py-3 border-b border-gray-100 cursor-pointer transition-colors"
                  style={
                    selected?.id === inv.id
                      ? { background: "#EEF2FF", borderLeft: "3px solid #4F46E5" }
                      : { borderLeft: "3px solid transparent" }
                  }
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm font-semibold text-indigo-700">
                      {inv.invoice_no || `PI-${inv.id}`}
                    </span>
                    <StatusBadge status={inv.status} />
                  </div>

                  <div className="text-xs text-gray-500 truncate mb-1">
                    {inv.vendor_name || `Vendor ${inv.vendor_id}`}
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-400">
                      {inv.invoice_date
                        ? new Date(inv.invoice_date).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "—"}
                    </span>
                    <span className="text-sm font-semibold text-gray-800">
                      ₹ {Number(inv.final_amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="px-3 py-3 border-t border-gray-200 shrink-0">
            <button
              onClick={fetchInvoices}
              className="w-full text-sm font-medium text-indigo-600 border border-indigo-200 rounded-md py-1.5 hover:bg-indigo-50"
            >
              ↻ Refresh
            </button>
          </div>

        </aside>

        {/* RIGHT */}
        <main className="flex-1 flex flex-col overflow-hidden">

          {!selected ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-3">
              <div className="text-5xl opacity-20">🧾</div>
              <p className="text-sm">Select a purchase invoice to preview</p>
            </div>
          ) : (
            <>
              {/* TOOLBAR */}
              <div className="shrink-0 bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-gray-900">
                        {selected.invoice_no || `PI-${selected.id}`}
                      </span>
                      <StatusBadge status={selected.status} />
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {selected.vendor_name || `Vendor ${selected.vendor_id}`}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right mr-2">
                    <div className="text-xs text-gray-400">Net Amount</div>
                    <div className="text-base font-bold text-gray-900">
                      ₹ {Number(selected.final_amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </div>
                  </div>

                  {pdfBlobUrl && (
                    <>
                      <a
                        href={pdfBlobUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-1.5 rounded-md text-sm font-medium text-white"
                        style={{ background: "#4F46E5" }}
                      >
                        Open PDF
                      </a>

                      <a
                        href={pdfBlobUrl}
                        download={`${selected.invoice_no || selected.id}.pdf`}
                        className="px-4 py-1.5 rounded-md text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50"
                      >
                        Download
                      </a>
                    </>
                  )}
                </div>
              </div>

              {/* PDF */}
              <div className="flex-1 overflow-hidden bg-[#F8FAFC] p-4">
                {pdfLoading ? (
                  <div className="flex-1 flex items-center justify-center text-gray-400 text-sm h-full">
                    Loading PDF...
                  </div>
                ) : pdfError ? (
                  <div className="flex-1 flex items-center justify-center text-gray-400 text-sm h-full">
                    Failed to load PDF
                  </div>
                ) : pdfBlobUrl ? (
                  <iframe
                    key={selected.id}
                    src={pdfBlobUrl}
                    className="w-full h-full rounded-lg shadow-sm border border-gray-200 bg-white"
                    style={{ border: "none" }}
                  />
                ) : (
                  <div className="flex-1 flex items-center justify-center text-gray-400 text-sm h-full">
                    PDF not available
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}