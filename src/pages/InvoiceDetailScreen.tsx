// import { useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react"
// import { api } from "../lib/api"



// const STATUS_CONFIG: Record<string, { bg: string; text: string; border: string }> = {
//   PAID:    { bg: "#F0FDF4", text: "#16A34A", border: "#BBF7D0" },
//   UNPAID:  { bg: "#FEF2F2", text: "#DC2626", border: "#FECACA" },
//   PARTIAL: { bg: "#FFFBEB", text: "#D97706", border: "#FDE68A" },
//   CREDIT:  { bg: "#EEF2FF", text: "#4F46E5", border: "#C7D2FE" },
// }

// function StatusBadge({ status }: { status: string }) {
//   const key = status?.toUpperCase() ?? "UNPAID"
//   const s = STATUS_CONFIG[key] ?? STATUS_CONFIG["UNPAID"]
//   return (
//     <span
//       style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}` }}
//       className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase"
//     >
//       <span style={{ background: s.text }} className="w-1.5 h-1.5 rounded-full inline-block" />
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

// export default function InvoiceDetailScreen() {
//   const navigate = useNavigate();
//   const [invoices, setInvoices] = useState<any[]>([])
//   const [selected, setSelected] = useState<any>(null)
//   const [loading, setLoading]   = useState(true)
//   const [search, setSearch]     = useState("")
//   const [filter, setFilter]     = useState("ALL")

//   useEffect(() => { fetchInvoices() }, [])

//   const fetchInvoices = async () => {
//     setLoading(true)
//     try {
//       const res  = await api.get("/invoice/")
//       // const data = res.data.data || []
//       const data = res.data.items || [];
//       setInvoices(data)
//       if (data.length > 0) setSelected(data[0])
//     } catch (err) {
//       console.error("Invoice fetch error:", err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const filtered = invoices.filter((inv) => {
//     const q = search.toLowerCase()
//     const matchSearch =
//       String(inv.id).includes(q) ||
//       (inv.outlet_name || "").toLowerCase().includes(q) ||
//       (inv.invoice_no  || "").toLowerCase().includes(q)
//     const matchFilter =
//       filter === "ALL" || inv.status?.toUpperCase() === filter
//     return matchSearch && matchFilter
//   })

//   const stats = {
//     total:  invoices.length,
//     paid:   invoices.filter(i => i.status?.toUpperCase() === "PAID").length,
//     unpaid: invoices.filter(i => i.status?.toUpperCase() === "UNPAID").length,
//     // value:  invoices.reduce((s, i) => s + Number(i.final_amount || 0), 0),
//     value: invoices.reduce(
//         (s, i) => s + Number(i.grand_total || 0),
//         0
//     ),
    
//   }

//   const [pdfUrl, setPdfUrl] = useState<string | null>(null)

//   useEffect(() => {
//     let objectUrl: string | null = null

//     const loadPdf = async () => {
//       if (!selected) {
//         setPdfUrl(null)
//         return
//       }
//       try {
//         const res = await api.get(`/invoice/${selected.id}/pdf`, {
//           responseType: "blob",
//         })
//         objectUrl = URL.createObjectURL(res.data)
//         setPdfUrl(objectUrl)
//       } catch (err) {
//         console.error("PDF fetch error:", err)
//         setPdfUrl(null)
//       }
//     }

//     loadPdf()

//     return () => {
//       if (objectUrl) URL.revokeObjectURL(objectUrl)
//     }
//   }, [selected])

//   return (
//     <div className="h-screen flex flex-col bg-[#F8FAFC]" style={{ fontFamily: "system-ui, sans-serif" }}>
//       <div className="flex items-center justify-between mb-4">

//         <h1 className="text-3xl font-bold text-indigo-700">
//           Sales Invoices Details 
//         </h1>
// {/* 
//         <button
//           onClick={() => {
//             if (!selected) return;
//             // navigate(`/invoices/edit/${selected.id}`);
//             navigate(`/invoices/${selected.id}/edit`);
//           }}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg shadow-sm"
//         >
//           Edit
//         </button> */}

//       </div>
      


//       {/* ── STAT STRIP ──────────────────────────────────────────────── */}
//       <div className="shrink-0 grid grid-cols-4 gap-4 px-6 py-4 bg-white border-b border-gray-200">
//         {[
//           { label: "Total Invoices", value: stats.total,  accent: "#4F46E5" },
//           { label: "Paid",           value: stats.paid,   accent: "#16A34A" },
//           { label: "Unpaid",         value: stats.unpaid, accent: "#DC2626" },
//           {
//             label: "Total Value",
//             value: `₹ ${stats.value.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`,
//             accent: "#4F46E5",
//           },
//         ].map((s, i) => (
//           <div
//             key={i}
//             className="bg-white rounded-lg border border-gray-200 px-4 py-3"
//             style={{ borderTop: `3px solid ${s.accent}` }}
//           >
//             <div className="text-xs text-gray-500 mb-1">{s.label}</div>
//             <div className="text-xl font-bold" style={{ color: s.accent }}>{s.value}</div>
//           </div>
//         ))}
//       </div>

//       {/* ── MAIN SPLIT ──────────────────────────────────────────────── */}
//       <div className="flex flex-1 overflow-hidden">

//         {/* ── LEFT PANEL ─────────────────────────────────────────────── */}
//         <aside className="w-[300px] shrink-0 flex flex-col bg-white border-r border-gray-200">

//           {/* Search */}
//           <div className="px-3 pt-3 pb-2 shrink-0">
//             <input
//               value={search}
//               onChange={e => setSearch(e.target.value)}
//               placeholder="Search invoices..."
//               className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-800 placeholder-gray-400
//                          focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//             />
//           </div>

//           {/* Filter pills */}
//           <div className="flex gap-1.5 px-3 pb-2 shrink-0 flex-wrap">
//             {["ALL", "PAID", "UNPAID", "PARTIAL"].map(f => (
//               <button
//                 key={f}
//                 onClick={() => setFilter(f)}
//                 className="px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors"
//                 style={
//                   filter === f
//                     ? { background: "#4F46E5", color: "#fff", borderColor: "#4F46E5" }
//                     : { background: "#fff", color: "#6B7280", borderColor: "#E5E7EB" }
//                 }
//               >
//                 {f}
//               </button>
//             ))}
//           </div>

//           {/* Record count */}
//           <div className="px-3 pb-1 text-xs text-gray-400 shrink-0">
//             {filtered.length} record{filtered.length !== 1 ? "s" : ""}
//           </div>

//           {/* Invoice list */}
//           <div className="flex-1 overflow-y-auto">
//             {loading
//               ? [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
//               : filtered.length === 0
//               ? <div className="p-6 text-center text-gray-400 text-sm">No invoices found</div>
//               : filtered.map((inv) => (
//                 <div
//                   key={inv.id}
//                   onClick={() => setSelected(inv)}
//                   className="px-3 py-3 border-b border-gray-100 cursor-pointer transition-colors"
//                   style={
//                     selected?.id === inv.id
//                       ? { background: "#EEF2FF", borderLeft: "3px solid #4F46E5" }
//                       : { borderLeft: "3px solid transparent" }
//                   }
//                   onMouseEnter={e => {
//                     if (selected?.id !== inv.id)
//                       (e.currentTarget as HTMLDivElement).style.background = "#F9FAFB"
//                   }}
//                   onMouseLeave={e => {
//                     if (selected?.id !== inv.id)
//                       (e.currentTarget as HTMLDivElement).style.background = ""
//                   }}
//                 >
//                   <div className="flex justify-between items-start mb-1">
//                     <span className="text-sm font-semibold text-indigo-700">
//                       {inv.invoice_no || `INV-${inv.id}`}
//                     </span>
//                     <StatusBadge status={inv.status} />
//                   </div>
//                   <div className="text-xs text-gray-500 truncate mb-1">
//                     {inv.outlet_name || inv.customer_name || `Customer ${inv.customer_id}`}
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-[11px] text-gray-400">
//                       {inv.invoice_date
//                         ? new Date(inv.invoice_date).toLocaleDateString("en-IN", {
//                             day: "2-digit", month: "short", year: "numeric"
//                           })
//                         : "—"}
//                     </span>
//                     <span className="text-sm font-semibold text-gray-800">
//                       {/* ₹ {Number(inv.final_amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
//                       ₹ {Number(selected.final_amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })} */}
//                       ₹ {Number(inv.grand_total || 0).toLocaleString("en-IN", {
//                           minimumFractionDigits: 2,
//                       })}
//                     </span>
//                   </div>
//                 </div>
//               ))
//             }
//           </div>

//           {/* Refresh */}
//           <div className="px-3 py-3 border-t border-gray-200 shrink-0">
//             <button
//               onClick={fetchInvoices}
//               className="w-full text-sm font-medium text-indigo-600 border border-indigo-200 rounded-md py-1.5
//                          hover:bg-indigo-50 transition-colors"
//             >
//               ↻ Refresh
//             </button>
//           </div>
//         </aside>

//         {/* ── RIGHT PANEL ────────────────────────────────────────────── */}
//         <main className="flex-1 flex flex-col overflow-hidden">

//           {!selected ? (
//             <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-3">
//               <div className="text-5xl opacity-20">🧾</div>
//               <p className="text-sm">Select an invoice to preview</p>
//             </div>
//           ) : (
//             <>
//               {/* Toolbar */}
//               <div className="shrink-0 bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between">
//                 <div className="flex items-center gap-4">
//                   <div>
//                     <div className="flex items-center gap-2">
//                       <span className="text-base font-bold text-gray-900">
//                         {selected.invoice_no || `INV-${selected.id}`}
//                       </span>
//                       <StatusBadge status={selected.status} />
//                     </div>
//                     <div className="text-xs text-gray-500 mt-0.5">
//                       {selected.outlet_name || `Customer ${selected.customer_id}`}
//                       {selected.invoice_date && (
//                         <> · {new Date(selected.invoice_date).toLocaleDateString("en-IN", {
//                           day: "2-digit", month: "short", year: "numeric"
//                         })}</>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <div className="text-right mr-2">
//                     <div className="text-xs text-gray-400">Net Amount</div>
//                     <div className="text-base font-bold text-gray-900">
//                       ₹ {Number(selected.grand_total).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
//                     </div>
//                   </div>

//                   {pdfUrl && (
//                     <>
//                       <a
//                         href={pdfUrl}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="px-4 py-1.5 rounded-md text-sm font-medium text-white transition-colors"
//                         style={{ background: "#4F46E5" }}
//                         onMouseEnter={e => (e.currentTarget.style.background = "#3730A3")}
//                         onMouseLeave={e => (e.currentTarget.style.background = "#4F46E5")}
//                       >
//                         Open PDF
//                       </a>
//                       <a
//                         href={pdfUrl}
//                         download
//                         className="px-4 py-1.5 rounded-md text-sm font-medium border border-gray-300
//                                    text-gray-700 hover:bg-gray-50 transition-colors"
//                       >
//                         Download
//                       </a>
//                     </>
//                   )}
//                 </div>
//               </div>

//               {/* PDF iframe */}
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
























import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react"
import { api } from "../lib/api"



const STATUS_CONFIG: Record<string, { bg: string; text: string; border: string }> = {
  DRAFT:           { bg: "#F1F5F9", text: "#475569", border: "#E2E8F0" },
  UNPAID:          { bg: "#FEF2F2", text: "#DC2626", border: "#FECACA" },
  PARTIALLY_PAID:  { bg: "#FFFBEB", text: "#D97706", border: "#FDE68A" },
  PAID:            { bg: "#F0FDF4", text: "#16A34A", border: "#BBF7D0" },
  CANCELLED:       { bg: "#F3F4F6", text: "#6B7280", border: "#E5E7EB" },
  CREDIT:          { bg: "#EEF2FF", text: "#4F46E5", border: "#C7D2FE" },
}

const FILTERS = ["ALL", "DRAFT", "UNPAID", "PARTIALLY_PAID", "PAID", "CANCELLED"]

function StatusBadge({ status }: { status: string }) {
  const key = status?.toUpperCase() ?? "UNPAID"
  const s = STATUS_CONFIG[key] ?? STATUS_CONFIG["UNPAID"]
  return (
    <span
      style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}` }}
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase"
    >
      <span style={{ background: s.text }} className="w-1.5 h-1.5 rounded-full inline-block" />
      {status?.replace(/_/g, " ")}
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

function InfoField({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] text-gray-400 mb-0.5">{label}</div>
      <div className="text-sm font-medium text-gray-800">{value ?? "—"}</div>
    </div>
  )
}

export default function InvoiceDetailScreen() {
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState<any[]>([])
  const [selected, setSelected] = useState<any>(null)
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState("")
  const [filter, setFilter]     = useState("ALL")
  const [cancelling, setCancelling] = useState(false)

  useEffect(() => { fetchInvoices() }, [])

  const fetchInvoices = async () => {
    setLoading(true)
    try {
      const res  = await api.get("/invoice/")
      const data = res.data.items || [];
      setInvoices(data)
      if (data.length > 0) setSelected(prev => data.find((d: any) => d.id === prev?.id) || data[0])
    } catch (err) {
      console.error("Invoice fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleCancelInvoice = async () => {
    if (!selected) return
    if (!window.confirm(`Cancel invoice ${selected.invoice_no || selected.id}? This cannot be undone.`)) return
    setCancelling(true)
    try {
      await api.post(`/invoice/${selected.id}/cancel`)
      await fetchInvoices()
    } catch (err) {
      console.error("Cancel invoice error:", err)
    } finally {
      setCancelling(false)
    }
  }

  const filtered = invoices.filter((inv) => {
    const q = search.toLowerCase()
    const matchSearch =
      String(inv.id).includes(q) ||
      (inv.customer_name || "").toLowerCase().includes(q) ||
      (inv.invoice_no  || "").toLowerCase().includes(q)
    const matchFilter =
      filter === "ALL" || inv.status?.toUpperCase() === filter
    return matchSearch && matchFilter
  })

  const stats = {
    total:  invoices.length,
    paid:   invoices.filter(i => i.status?.toUpperCase() === "PAID").length,
    unpaid: invoices.filter(i => i.status?.toUpperCase() === "UNPAID").length,
    value: invoices.reduce(
        (s, i) => s + Number(i.grand_total || 0),
        0
    ),
  }

  const [pdfUrl, setPdfUrl] = useState<string | null>(null)

  useEffect(() => {
    let objectUrl: string | null = null

    const loadPdf = async () => {
      if (!selected) {
        setPdfUrl(null)
        return
      }
      try {
        const res = await api.get(`/invoice/${selected.id}/pdf`, {
          responseType: "blob",
        })
        objectUrl = URL.createObjectURL(res.data)
        setPdfUrl(objectUrl)
      } catch (err) {
        console.error("PDF fetch error:", err)
        setPdfUrl(null)
      }
    }

    loadPdf()

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [selected])

  const canCancel = selected && ["UNPAID", "DRAFT"].includes(selected.status?.toUpperCase())
  const items = selected?.items || []

  return (
    <div className="h-screen flex flex-col bg-[#F8FAFC]" style={{ fontFamily: "system-ui, sans-serif" }}>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold text-indigo-700">
          Sales Invoices Details
        </h1>
      </div>

      {/* ── STAT STRIP ──────────────────────────────────────────────── */}
      <div className="shrink-0 grid grid-cols-4 gap-4 px-6 py-4 bg-white border-b border-gray-200">
        {[
          { label: "Total Invoices", value: stats.total,  accent: "#4F46E5" },
          { label: "Paid",           value: stats.paid,   accent: "#16A34A" },
          { label: "Unpaid",         value: stats.unpaid, accent: "#DC2626" },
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

      {/* ── MAIN SPLIT ──────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── LEFT PANEL ─────────────────────────────────────────────── */}
        <aside className="w-[300px] shrink-0 flex flex-col bg-white border-r border-gray-200">

          {/* Search */}
          <div className="px-3 pt-3 pb-2 shrink-0">
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search invoices..."
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-800 placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Filter pills */}
          <div className="flex gap-1.5 px-3 pb-2 shrink-0 flex-wrap">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors"
                style={
                  filter === f
                    ? { background: "#4F46E5", color: "#fff", borderColor: "#4F46E5" }
                    : { background: "#fff", color: "#6B7280", borderColor: "#E5E7EB" }
                }
              >
                {f.replace(/_/g, " ")}
              </button>
            ))}
          </div>

          {/* Record count */}
          <div className="px-3 pb-1 text-xs text-gray-400 shrink-0">
            {filtered.length} record{filtered.length !== 1 ? "s" : ""}
          </div>

          {/* Invoice list */}
          <div className="flex-1 overflow-y-auto">
            {loading
              ? [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
              : filtered.length === 0
              ? <div className="p-6 text-center text-gray-400 text-sm">No invoices found</div>
              : filtered.map((inv) => (
                <div
                  key={inv.id}
                  onClick={() => setSelected(inv)}
                  className="px-3 py-3 border-b border-gray-100 cursor-pointer transition-colors"
                  style={
                    selected?.id === inv.id
                      ? { background: "#EEF2FF", borderLeft: "3px solid #4F46E5" }
                      : { borderLeft: "3px solid transparent" }
                  }
                  onMouseEnter={e => {
                    if (selected?.id !== inv.id)
                      (e.currentTarget as HTMLDivElement).style.background = "#F9FAFB"
                  }}
                  onMouseLeave={e => {
                    if (selected?.id !== inv.id)
                      (e.currentTarget as HTMLDivElement).style.background = ""
                  }}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm font-semibold text-indigo-700">
                      {inv.invoice_no || `INV-${inv.id}`}
                    </span>
                    <StatusBadge status={inv.status} />
                  </div>
                  <div className="text-xs text-gray-500 truncate mb-1">
                    {inv.customer_name || `Customer ${inv.customer_id}`}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-400">
                      {inv.invoice_date
                        ? new Date(inv.invoice_date).toLocaleDateString("en-IN", {
                            day: "2-digit", month: "short", year: "numeric"
                          })
                        : "—"}
                    </span>
                    <span className="text-sm font-semibold text-gray-800">
                      ₹ {Number(inv.grand_total || 0).toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              ))
            }
          </div>

          {/* Refresh */}
          <div className="px-3 py-3 border-t border-gray-200 shrink-0">
            <button
              onClick={fetchInvoices}
              className="w-full text-sm font-medium text-indigo-600 border border-indigo-200 rounded-md py-1.5
                         hover:bg-indigo-50 transition-colors"
            >
              ↻ Refresh
            </button>
          </div>
        </aside>

        {/* ── RIGHT PANEL ────────────────────────────────────────────── */}
        <main className="flex-1 flex flex-col overflow-y-auto">

          {!selected ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-3">
              <div className="text-5xl opacity-20">🧾</div>
              <p className="text-sm">Select an invoice to preview</p>
            </div>
          ) : (
            <>
              {/* Toolbar */}
              <div className="shrink-0 bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-gray-900">
                    {selected.invoice_no || `INV-${selected.id}`}
                  </span>
                  <StatusBadge status={selected.status} />
                </div>

                <div className="flex items-center gap-2">
                  {selected.sales_order_id && (
                    <button
                      onClick={() => navigate(`/sales-orders/${selected.sales_order_id}`)}
                      className="px-4 py-1.5 rounded-md text-sm font-medium border border-gray-300
                                 text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Open Sales Order
                    </button>
                  )}

                  {pdfUrl && (
                    <>
                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-1.5 rounded-md text-sm font-medium text-white transition-colors"
                        style={{ background: "#4F46E5" }}
                        onMouseEnter={e => (e.currentTarget.style.background = "#3730A3")}
                        onMouseLeave={e => (e.currentTarget.style.background = "#4F46E5")}
                      >
                        Print / Open PDF
                      </a>
                      <a
                        href={pdfUrl}
                        download
                        className="px-4 py-1.5 rounded-md text-sm font-medium border border-gray-300
                                   text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        Download
                      </a>
                    </>
                  )}

                  {canCancel && (
                    <button
                      onClick={handleCancelInvoice}
                      disabled={cancelling}
                      className="px-4 py-1.5 rounded-md text-sm font-medium text-white transition-colors disabled:opacity-50"
                      style={{ background: "#DC2626" }}
                      onMouseEnter={e => !cancelling && (e.currentTarget.style.background = "#B91C1C")}
                      onMouseLeave={e => !cancelling && (e.currentTarget.style.background = "#DC2626")}
                    >
                      {cancelling ? "Cancelling…" : "Cancel Invoice"}
                    </button>
                  )}
                </div>
              </div>

              <div className="p-5 flex flex-col gap-4">

                {/* Invoice Information */}
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <div className="text-sm font-semibold text-gray-700 mb-4">Invoice Information</div>
                  <div className="grid grid-cols-4 gap-y-4 gap-x-6">
                    <InfoField label="Invoice No" value={selected.invoice_no || `INV-${selected.id}`} />
                    <InfoField
                      label="Invoice Date"
                      value={selected.invoice_date
                        ? new Date(selected.invoice_date).toLocaleDateString("en-IN", {
                            day: "2-digit", month: "short", year: "numeric"
                          })
                        : "—"}
                    />
                    <InfoField label="Customer" value={selected.customer_name || `Customer ${selected.customer_id}`} />
                    <InfoField label="Beat" value={selected.beat_name} />
                    <InfoField label="Sales Order" value={selected.sales_order_no} />
                    <InfoField label="Payment Term" value={selected.payment_term} />
                    <InfoField label="Status" value={<StatusBadge status={selected.status} />} />
                  </div>
                </div>

                {/* Payment Summary */}
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <div className="text-sm font-semibold text-gray-700 mb-4">Payment Summary</div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="rounded-lg px-4 py-3" style={{ background: "#EEF2FF" }}>
                      <div className="text-xs text-gray-500 mb-1">Grand Total</div>
                      <div className="text-lg font-bold" style={{ color: "#4F46E5" }}>
                        ₹ {Number(selected.grand_total || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </div>
                    </div>
                    <div className="rounded-lg px-4 py-3" style={{ background: "#F0FDF4" }}>
                      <div className="text-xs text-gray-500 mb-1">Paid</div>
                      <div className="text-lg font-bold" style={{ color: "#16A34A" }}>
                        ₹ {Number(selected.paid_amount || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </div>
                    </div>
                    <div className="rounded-lg px-4 py-3" style={{ background: "#FEF2F2" }}>
                      <div className="text-xs text-gray-500 mb-1">Balance</div>
                      <div className="text-lg font-bold" style={{ color: "#DC2626" }}>
                        ₹ {Number(selected.balance ?? (selected.grand_total || 0) - (selected.paid_amount || 0))
                            .toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Invoice Items */}
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <div className="text-sm font-semibold text-gray-700 mb-4">Invoice Items</div>
                  {items.length === 0 ? (
                    <div className="text-sm text-gray-400 text-center py-6">No line items available</div>
                  ) : (
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-[11px] uppercase text-gray-400 border-b border-gray-200">
                          <th className="py-2 pr-2">Product</th>
                          <th className="py-2 px-2 text-right">Qty</th>
                          <th className="py-2 px-2 text-right">Rate</th>
                          <th className="py-2 px-2 text-right">GST</th>
                          <th className="py-2 px-2 text-right">Discount</th>
                          <th className="py-2 pl-2 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((it: any, idx: number) => (
                          <tr key={it.id ?? idx} className="border-b border-gray-100">
                            <td className="py-2 pr-2 text-gray-800">{it.product_name || it.name}</td>
                            <td className="py-2 px-2 text-right text-gray-600">{it.qty ?? it.quantity}</td>
                            <td className="py-2 px-2 text-right text-gray-600">
                              ₹ {Number(it.rate || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                            </td>
                            <td className="py-2 px-2 text-right text-gray-600">
                              {it.gst != null ? `${it.gst}%` : "—"}
                            </td>
                            <td className="py-2 px-2 text-right text-gray-600">
                              {it.discount != null
                                ? `₹ ${Number(it.discount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                : "—"}
                            </td>
                            <td className="py-2 pl-2 text-right font-semibold text-gray-800">
                              ₹ {Number(it.amount || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>

                {/* PDF Preview */}
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <div className="text-sm font-semibold text-gray-700 mb-4">PDF Preview</div>
                  <div className="h-[600px]">
                    {pdfUrl ? (
                      <iframe
                        key={selected.id}
                        src={pdfUrl}
                        className="w-full h-full rounded-lg border border-gray-200 bg-white"
                        style={{ border: "1px solid #E5E7EB" }}
                      />
                    ) : (
                      <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                        PDF not available
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}