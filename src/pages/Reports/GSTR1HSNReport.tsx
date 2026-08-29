// import React, { useEffect, useState, useMemo } from "react";
// import {
//   FileSpreadsheet, Download, Search, Package,
//   Receipt, IndianRupee, X,
// } from "lucide-react";
// import {
//   ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
//   CartesianGrid, Tooltip, PieChart, Pie, Cell,
//   TooltipProps, Legend,
// } from "recharts";
// import { api } from "../../lib/api";

// /* ─── TYPES ─── */
// interface HSNRow {
//   hsn_code: string;
//   product_name: string;
//   category: string;
//   gst_percent: number;
//   total_qty: number;
//   taxable_value: number;
//   gst_amount: number;
// }
// interface Summary {
//   total_hsn_codes: number;
//   total_quantity: number;
//   total_taxable_value: number;
//   total_gst_amount: number;
// }

// /* ─── PALETTE (same white + indigo-600) ─── */
// const C = {
//   indigo:   "#4f46e5",
//   indigoL:  "#6366f1",
//   indigoXL: "#818cf8",
//   indigoBg:  "#eef2ff",
//   indigoBg2: "#e0e7ff",
//   indigoBg3: "#c7d2fe",
//   emerald:  "#059669",
//   rose:     "#e11d48",
//   amber:    "#d97706",
//   violet:   "#7c3aed",
//   slate900: "#0f172a",
//   slate600: "#475569",
//   slate400: "#94a3b8",
//   border:   "#e0e7ff",
//   white:    "#ffffff",
// }

// const PIE_COLORS = [C.indigo, C.indigoXL, C.emerald, C.amber, C.violet, C.rose, "#06b6d4", "#ec4899"]

// /* ─── HELPERS ─── */
// const fmt = (n: number) =>
//   "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// const fmtShort = (n: number) => {
//   if (n >= 1_00_00_000) return "₹" + (n / 1_00_00_000).toFixed(1) + " Cr"
//   if (n >= 1_00_000)    return "₹" + (n / 1_00_000).toFixed(1)    + " L"
//   if (n >= 1_000)       return "₹" + (n / 1_000).toFixed(1)       + "K"
//   return "₹" + n.toFixed(2)
// }

// /* ─── CUSTOM TOOLTIP ─── */
// const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
//   if (!active || !payload?.length) return null
//   return (
//     <div style={{
//       background: C.white, border: `1.5px solid ${C.indigoBg3}`,
//       borderRadius: 10, padding: "10px 14px",
//       boxShadow: "0 8px 24px rgba(79,70,229,0.12)",
//       fontFamily: "'DM Sans', sans-serif",
//     }}>
//       <p style={{ color: C.slate400, fontSize: 11, marginBottom: 6, letterSpacing: 1, fontWeight: 600 }}>
//         {String(label).toUpperCase()}
//       </p>
//       {payload.map((p, i) => (
//         <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 700, margin: "2px 0" }}>
//           {p.name}: {typeof p.value === "number" && p.name !== "Qty" ? fmtShort(p.value) : p.value}
//         </p>
//       ))}
//     </div>
//   )
// }

// /* ══════════════════════ COMPONENT ══════════════════════ */
// const GSTR1HSNReport = () => {
//   const [rows,    setRows]    = useState<HSNRow[]>([])
//   const [summary, setSummary] = useState<Summary | null>(null)
//   const [loading, setLoading] = useState(false)

//   /* ── filters ── */
//   const [search,     setSearch]     = useState("")
//   const [catFilter,  setCatFilter]  = useState("")
//   const [gstFilter,  setGstFilter]  = useState("")
//   const [minTaxable, setMinTaxable] = useState("")
//   const [maxTaxable, setMaxTaxable] = useState("")
//   const [sortField,  setSortField]  = useState<keyof HSNRow>("taxable_value")
//   const [sortDir,    setSortDir]    = useState<"asc" | "desc">("desc")

//   /* ── fetch ── */
//   const fetchReport = async () => {
//     try {
//       setLoading(true)
//       const res = await api.get("/reports/gstr1-hsn-report")
//       setRows(res.data.rows || [])
//       setSummary(res.data.summary)
//     } catch (err) {
//       console.error("HSN Report Error:", err)
//     } finally {
//       setLoading(false)
//     }
//   }
//   useEffect(() => { fetchReport() }, [])

//   /* ── unique filter options ── */
//   const categories = useMemo(() => [...new Set(rows.map(r => r.category).filter(Boolean))].sort(), [rows])
//   const gstRates   = useMemo(() => [...new Set(rows.map(r => r.gst_percent))].sort((a, b) => a - b), [rows])

//   /* ── filtered + sorted rows ── */
//   const filtered = useMemo(() => {
//     let data = [...rows]
//     const q = search.toLowerCase()
//     if (q)         data = data.filter(r => r.hsn_code?.toLowerCase().includes(q) || r.product_name?.toLowerCase().includes(q))
//     if (catFilter) data = data.filter(r => r.category === catFilter)
//     if (gstFilter) data = data.filter(r => String(r.gst_percent) === gstFilter)
//     if (minTaxable) data = data.filter(r => r.taxable_value >= Number(minTaxable))
//     if (maxTaxable) data = data.filter(r => r.taxable_value <= Number(maxTaxable))

//     data.sort((a, b) => {
//       const av = a[sortField] as any
//       const bv = b[sortField] as any
//       return sortDir === "asc"
//         ? String(av).localeCompare(String(bv), undefined, { numeric: true })
//         : String(bv).localeCompare(String(av), undefined, { numeric: true })
//     })
//     return data
//   }, [rows, search, catFilter, gstFilter, minTaxable, maxTaxable, sortField, sortDir])

//   /* ── filtered summary ── */
//   const fSummary = useMemo(() => ({
//     total_hsn_codes:      filtered.length,
//     total_quantity:       filtered.reduce((s, r) => s + r.total_qty, 0),
//     total_taxable_value:  filtered.reduce((s, r) => s + r.taxable_value, 0),
//     total_gst_amount:     filtered.reduce((s, r) => s + r.gst_amount, 0),
//   }), [filtered])

//   /* ── chart data ── */
//   const barData = useMemo(() =>
//     [...filtered]
//       .sort((a, b) => b.taxable_value - a.taxable_value)
//       .slice(0, 8)
//       .map(r => ({ name: r.hsn_code, "Taxable Value": r.taxable_value, "GST Amount": r.gst_amount, Qty: r.total_qty }))
//   , [filtered])

//   const pieData = useMemo(() => {
//     const byCategory: Record<string, number> = {}
//     filtered.forEach(r => { byCategory[r.category] = (byCategory[r.category] || 0) + r.taxable_value })
//     return Object.entries(byCategory).map(([name, value]) => ({ name, value }))
//   }, [filtered])

//   /* ── sort toggle ── */
//   const toggleSort = (field: keyof HSNRow) => {
//     if (sortField === field) setSortDir(d => d === "asc" ? "desc" : "asc")
//     else { setSortField(field); setSortDir("desc") }
//   }
//   const sortIcon = (field: keyof HSNRow) =>
//     sortField === field ? (sortDir === "asc" ? " ↑" : " ↓") : " ↕"

//   /* ── clear ── */
//   const hasFilters = search || catFilter || gstFilter || minTaxable || maxTaxable
//   const clearAll = () => { setSearch(""); setCatFilter(""); setGstFilter(""); setMinTaxable(""); setMaxTaxable("") }

//   /* ── export ── */
//   const exportCSV = () => {
//     const headers = ["HSN Code","Product","Category","GST %","Quantity","Taxable Value","GST Amount"]
//     const csvRows = filtered.map(r => [r.hsn_code, r.product_name, r.category, r.gst_percent, r.total_qty, r.taxable_value, r.gst_amount])
//     const content = [headers, ...csvRows].map(row => row.map(v => `"${v ?? ""}"`).join(",")).join("\n")
//     const link = document.createElement("a")
//     link.href = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8;" }))
//     link.download = "gstr1_hsn_report.csv"
//     link.click()
//   }

//   /* ── shared styles ── */
//   const S = {
//     card: {
//       background: C.white, border: `1px solid ${C.border}`,
//       borderRadius: 16, boxShadow: "0 2px 12px rgba(79,70,229,0.07)",
//     },
//     th: {
//       padding: "11px 14px", textAlign: "left" as const, fontSize: 11,
//       fontWeight: 700, color: C.white, letterSpacing: "0.07em",
//       textTransform: "uppercase" as const, background: C.indigo,
//       cursor: "pointer", userSelect: "none" as const,
//       whiteSpace: "nowrap" as const,
//     },
//     td: { padding: "11px 14px", fontSize: 13, color: C.slate600, borderBottom: `1px solid ${C.border}` },
//     label: { display: "block" as const, fontSize: 11, fontWeight: 700, color: C.slate400, marginBottom: 4, letterSpacing: "0.06em", textTransform: "uppercase" as const },
//     input: {
//       border: `1px solid ${C.border}`, borderRadius: 8, padding: "7px 12px",
//       fontSize: 13, color: C.slate900, background: C.white, outline: "none",
//       fontFamily: "inherit",
//     },
//   }

//   return (
//     <div style={{ minHeight: "100vh", background: C.white, padding: "28px 24px", fontFamily: "'DM Sans','Inter',sans-serif", position: "relative" }}>

//       {/* dot grid bg */}
//       <div style={{
//         position: "absolute", inset: 0,
//         backgroundImage: `radial-gradient(${C.indigoBg2} 1px, transparent 1px)`,
//         backgroundSize: "24px 24px", opacity: 0.5, pointerEvents: "none",
//       }} />

//       {/* ── HEADER ── */}
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, position: "relative" }}>
//         <div>
//           <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
//             <div style={{
//               width: 36, height: 36, borderRadius: 10,
//               background: `linear-gradient(135deg, ${C.indigo}, ${C.indigoXL})`,
//               display: "flex", alignItems: "center", justifyContent: "center",
//               boxShadow: "0 4px 14px rgba(79,70,229,0.35)",
//             }}>
//               <FileSpreadsheet size={17} color={C.white} />
//             </div>
//             <h1 style={{ fontSize: 22, fontWeight: 800, color: C.slate900, margin: 0, letterSpacing: "-0.4px" }}>
//               GSTR1 HSN Summary Report
//             </h1>
//           </div>
//           <p style={{ fontSize: 13, color: C.slate400, margin: 0, marginLeft: 46 }}>
//             GST HSN-wise outward supply summary
//           </p>
//         </div>
//         <button
//           onClick={exportCSV}
//           style={{
//             display: "flex", alignItems: "center", gap: 8,
//             background: `linear-gradient(135deg, ${C.indigo}, ${C.indigoL})`,
//             color: C.white, border: "none", borderRadius: 10,
//             padding: "10px 18px", fontSize: 13, fontWeight: 700,
//             cursor: "pointer", boxShadow: "0 4px 16px rgba(79,70,229,0.3)",
//           }}
//         >
//           <Download size={15} /> Export CSV
//         </button>
//       </div>

//       {/* ── KPI CARDS ── */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20, position: "relative" }}>
//         {[
//           { label: "HSN Codes",     value: fSummary.total_hsn_codes,                          icon: FileSpreadsheet, accent: C.indigo,  bg: C.indigoBg,  border: C.indigoBg3, fmt: false },
//           { label: "Total Quantity",value: fSummary.total_quantity,                            icon: Package,        accent: C.emerald, bg: "#ecfdf5",   border: "#a7f3d0",   fmt: false },
//           { label: "Taxable Value", value: fmt(fSummary.total_taxable_value),                  icon: IndianRupee,    accent: C.violet,  bg: "#f5f3ff",   border: "#ddd6fe",   fmt: false },
//           { label: "GST Amount",    value: fmt(fSummary.total_gst_amount),                     icon: Receipt,        accent: C.rose,    bg: "#fff1f2",   border: "#fecdd3",   fmt: false },
//         ].map(k => (
//           <div key={k.label} style={{ ...S.card, padding: "18px 20px", borderColor: k.border, background: k.bg, position: "relative", overflow: "hidden" }}>
//             <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: k.accent, borderRadius: "16px 16px 0 0" }} />
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginTop: 4 }}>
//               <div>
//                 <p style={{ fontSize: 11, color: C.slate400, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", margin: "0 0 6px" }}>{k.label}</p>
//                 <p style={{ fontSize: 24, fontWeight: 800, color: k.accent, margin: 0, letterSpacing: "-0.5px" }}>{k.value}</p>
//                 {filtered.length !== rows.length && (
//                   <p style={{ fontSize: 10, color: C.slate400, margin: "3px 0 0" }}>filtered from {rows.length}</p>
//                 )}
//               </div>
//               <div style={{ width: 38, height: 38, borderRadius: 10, background: C.white, display: "flex", alignItems: "center", justifyContent: "center", border: `1.5px solid ${k.border}`, flexShrink: 0 }}>
//                 <k.icon size={18} color={k.accent} />
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* ── CHARTS ── */}
//       <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16, marginBottom: 20, position: "relative" }}>

//         {/* Bar chart — Top HSN by taxable value */}
//         <div style={{ ...S.card, padding: "20px 20px 14px" }}>
//           <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
//             <p style={{ fontSize: 14, fontWeight: 700, color: C.slate900, margin: 0 }}>Top HSN Codes by Value</p>
//             <div style={{ display: "flex", gap: 14 }}>
//               {[[ C.indigo, "Taxable Value"], [C.rose, "GST Amount"]].map(([c, l]) => (
//                 <div key={l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
//                   <div style={{ width: 10, height: 10, borderRadius: 3, background: c }} />
//                   <span style={{ fontSize: 11, color: C.slate400, fontWeight: 600 }}>{l}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div style={{ height: 250 }}>
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={barData} barSize={14} barGap={3}>
//                 <CartesianGrid strokeDasharray="3 3" stroke={C.indigoBg2} />
//                 <XAxis dataKey="name" tick={{ fill: C.slate400, fontSize: 10, fontWeight: 500 }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fill: C.slate400, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={fmtShort} />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Bar dataKey="Taxable Value" fill={C.indigo}  radius={[4,4,0,0]} background={{ fill: C.indigoBg, radius: 4 }} />
//                 <Bar dataKey="GST Amount"    fill={C.rose}    radius={[4,4,0,0]} background={{ fill: "#fff1f2", radius: 4 }} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Pie chart — taxable value by category */}
//         <div style={{ ...S.card, padding: "20px 20px 14px" }}>
//           <p style={{ fontSize: 14, fontWeight: 700, color: C.slate900, margin: "0 0 16px" }}>Category Share (Taxable Value)</p>
//           <div style={{ height: 250 }}>
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={pieData}
//                   dataKey="value"
//                   nameKey="name"
//                   cx="50%"
//                   cy="45%"
//                   outerRadius={90}
//                   innerRadius={48}
//                   paddingAngle={2}
//                   label={({ name, percent }) => percent > 0.05 ? `${(percent * 100).toFixed(0)}%` : ""}
//                   labelLine={false}
//                 >
//                   {pieData.map((_, i) => (
//                     <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Tooltip
//                   formatter={(value: number) => [fmtShort(value), "Value"]}
//                   contentStyle={{ background: C.white, border: `1.5px solid ${C.indigoBg3}`, borderRadius: 10, fontSize: 12 }}
//                 />
//                 <Legend
//                   iconType="circle"
//                   iconSize={8}
//                   formatter={(value) => <span style={{ fontSize: 11, color: C.slate600, fontWeight: 500 }}>{value}</span>}
//                 />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* ── FILTER PANEL ── */}
//       <div style={{ ...S.card, padding: "16px 20px", marginBottom: 20, position: "relative" }}>
//         <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-end" }}>

//           {/* Search */}
//           <div style={{ flex: "1 1 200px" }}>
//             <label style={S.label}>Search</label>
//             <div style={{ position: "relative" }}>
//               <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: C.slate400 }} />
//               <input
//                 value={search}
//                 onChange={e => setSearch(e.target.value)}
//                 placeholder="HSN code or product…"
//                 style={{ ...S.input, paddingLeft: 32, width: "100%", boxSizing: "border-box" }}
//               />
//             </div>
//           </div>

//           {/* Category */}
//           <div>
//             <label style={S.label}>Category</label>
//             <select value={catFilter} onChange={e => setCatFilter(e.target.value)} style={{ ...S.input, minWidth: 150 }}>
//               <option value="">All Categories</option>
//               {categories.map(c => <option key={c} value={c}>{c}</option>)}
//             </select>
//           </div>

//           {/* GST Rate */}
//           <div>
//             <label style={S.label}>GST Rate</label>
//             <select value={gstFilter} onChange={e => setGstFilter(e.target.value)} style={{ ...S.input, minWidth: 120 }}>
//               <option value="">All Rates</option>
//               {gstRates.map(g => <option key={g} value={String(g)}>{g}%</option>)}
//             </select>
//           </div>

//           {/* Min taxable */}
//           <div>
//             <label style={S.label}>Min Taxable (₹)</label>
//             <input type="number" placeholder="0" value={minTaxable} onChange={e => setMinTaxable(e.target.value)} style={{ ...S.input, width: 120 }} />
//           </div>

//           {/* Max taxable */}
//           <div>
//             <label style={S.label}>Max Taxable (₹)</label>
//             <input type="number" placeholder="No limit" value={maxTaxable} onChange={e => setMaxTaxable(e.target.value)} style={{ ...S.input, width: 120 }} />
//           </div>

//           {hasFilters && (
//             <button
//               onClick={clearAll}
//               style={{ display: "flex", alignItems: "center", gap: 5, background: "#fff1f2", border: "1px solid #fecdd3", color: C.rose, borderRadius: 8, padding: "7px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer", marginBottom: 1 }}
//             >
//               <X size={12} /> Clear filters
//             </button>
//           )}
//         </div>

//         {/* Active chips */}
//         {hasFilters && (
//           <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
//             {[
//               { label: search,     clear: () => setSearch(""),      prefix: "Search: " },
//               { label: catFilter,  clear: () => setCatFilter(""),   prefix: "Category: " },
//               { label: gstFilter,  clear: () => setGstFilter(""),   prefix: "GST: " + gstFilter + "%" },
//               { label: minTaxable, clear: () => setMinTaxable(""),  prefix: "Min: ₹" },
//               { label: maxTaxable, clear: () => setMaxTaxable(""),  prefix: "Max: ₹" },
//             ]
//               .filter(c => c.label)
//               .map(c => (
//                 <span key={c.prefix} style={{
//                   display: "inline-flex", alignItems: "center", gap: 6,
//                   background: C.indigoBg, border: `1px solid ${C.indigoBg3}`,
//                   color: C.indigo, fontSize: 11, fontWeight: 700,
//                   padding: "3px 10px", borderRadius: 20,
//                 }}>
//                   {c.prefix}{c.label}
//                   <button onClick={c.clear} style={{ background: "none", border: "none", cursor: "pointer", color: C.indigo, padding: 0, display: "flex" }}>
//                     <X size={11} />
//                   </button>
//                 </span>
//               ))}
//           </div>
//         )}
//       </div>

//       {/* ── TABLE ── */}
//       <div style={{ ...S.card, overflow: "hidden", position: "relative" }}>
//         <div style={{ overflowX: "auto" }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr>
//                 {[
//                   { label: "HSN Code",      field: "hsn_code",      align: "left"  },
//                   { label: "Product",       field: "product_name",  align: "left"  },
//                   { label: "Category",      field: "category",      align: "left"  },
//                   { label: "GST %",         field: "gst_percent",   align: "right" },
//                   { label: "Qty Sold",      field: "total_qty",     align: "right" },
//                   { label: "Taxable Value", field: "taxable_value", align: "right" },
//                   { label: "GST Amount",    field: "gst_amount",    align: "right" },
//                 ].map(col => (
//                   <th
//                     key={col.field}
//                     onClick={() => toggleSort(col.field as keyof HSNRow)}
//                     style={{ ...S.th, textAlign: col.align as any }}
//                   >
//                     {col.label}{sortIcon(col.field as keyof HSNRow)}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr><td colSpan={7} style={{ ...S.td, textAlign: "center", padding: 48, color: C.slate400 }}>Loading…</td></tr>
//               ) : filtered.length === 0 ? (
//                 <tr><td colSpan={7} style={{ ...S.td, textAlign: "center", padding: 48, color: C.slate400 }}>No records found</td></tr>
//               ) : (
//                 filtered.map((row, i) => (
//                   <tr
//                     key={i}
//                     style={{ background: i % 2 === 0 ? C.white : C.indigoBg, transition: "background 0.12s" }}
//                     onMouseEnter={e => (e.currentTarget.style.background = C.indigoBg2)}
//                     onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? C.white : C.indigoBg)}
//                   >
//                     <td style={{ ...S.td, fontWeight: 700, color: C.indigo, fontFamily: "monospace" }}>{row.hsn_code}</td>
//                     <td style={{ ...S.td, fontWeight: 500, color: C.slate900 }}>{row.product_name}</td>
//                     <td style={{ ...S.td }}>
//                       <span style={{ background: C.indigoBg, color: C.indigo, borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 700, border: `1px solid ${C.indigoBg3}` }}>
//                         {row.category}
//                       </span>
//                     </td>
//                     <td style={{ ...S.td, textAlign: "right", fontWeight: 700, color: C.amber }}>{row.gst_percent}%</td>
//                     <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{row.total_qty.toLocaleString("en-IN")}</td>
//                     <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", fontWeight: 600, color: C.indigo }}>{fmt(row.taxable_value)}</td>
//                     <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", fontWeight: 700, color: C.rose }}>{fmt(row.gst_amount)}</td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* footer */}
//         <div style={{ padding: "12px 16px", borderTop: `1px solid ${C.border}`, background: C.indigoBg, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <p style={{ fontSize: 12, color: C.slate400, margin: 0, fontWeight: 600 }}>
//             Showing <span style={{ color: C.indigo }}>{filtered.length}</span> of <span style={{ color: C.indigo }}>{rows.length}</span> records
//           </p>
//           <p style={{ fontSize: 12, color: C.slate400, margin: 0, fontWeight: 600 }}>
//             Total GST: <span style={{ color: C.rose, fontWeight: 800 }}>{fmt(fSummary.total_gst_amount)}</span>
//           </p>
//         </div>
//       </div>

//       {/* loading overlay */}
//       {loading && (
//         <div style={{ position: "fixed", inset: 0, background: "rgba(255,255,255,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, backdropFilter: "blur(4px)" }}>
//           <div style={{ textAlign: "center" }}>
//             <div style={{ width: 40, height: 40, borderRadius: "50%", border: `2px solid ${C.indigoBg3}`, borderTopColor: C.indigo, animation: "spin 0.8s linear infinite", margin: "0 auto 12px" }} />
//             <p style={{ color: C.slate400, fontSize: 13, fontWeight: 500 }}>Loading report…</p>
//           </div>
//         </div>
//       )}

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
//         @keyframes spin { to { transform: rotate(360deg); } }
//       `}</style>
//     </div>
//   )
// }

// export default GSTR1HSNReport;


import React, { useEffect, useState, useMemo } from "react";
import {
  FileSpreadsheet, Download, Search, Package,
  Receipt, IndianRupee, X,
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, PieChart, Pie, Cell,
  TooltipProps, Legend,
} from "recharts";
import { api } from "../../lib/api";

interface HSNRow {
  hsn_code: string;
  product_name: string;
  category: string;
  gst_percent: number;
  total_qty: number;
  taxable_value: number;
  gst_amount: number;
}
interface Summary {
  total_hsn_codes: number;
  total_quantity: number;
  total_taxable_value: number;
  total_gst_amount: number;
}

const C = {
  indigo:    "#4f46e5",
  indigoL:   "#6366f1",
  indigoXL:  "#818cf8",
  indigoBg:  "#eef2ff",
  indigoBg2: "#e0e7ff",
  indigoBg3: "#c7d2fe",
  emerald:   "#059669",
  emeraldBg: "#ecfdf5",
  rose:      "#e11d48",
  roseBg:    "#fff1f2",
  amber:     "#d97706",
  amberBg:   "#fffbeb",
  violet:    "#7c3aed",
  slate900:  "#0f172a",
  slate700:  "#334155",
  slate600:  "#475569",
  slate400:  "#94a3b8",
  border:    "#e0e7ff",
  rowBorder: "#f1f5f9",
  white:     "#ffffff",
}

/* per-category pill color cycling */
const CAT_PALETTE = [
  { bg: "#eef2ff", color: "#4f46e5", border: "#c7d2fe" },
  { bg: "#ecfdf5", color: "#059669", border: "#a7f3d0" },
  { bg: "#fffbeb", color: "#d97706", border: "#fde68a" },
  { bg: "#f5f3ff", color: "#7c3aed", border: "#ddd6fe" },
  { bg: "#fff1f2", color: "#e11d48", border: "#fecdd3" },
  { bg: "#f0f9ff", color: "#0284c7", border: "#bae6fd" },
  { bg: "#fdf4ff", color: "#a21caf", border: "#f0abfc" },
  { bg: "#fff7ed", color: "#c2410c", border: "#fed7aa" },
]
const catColorMap: Record<string, typeof CAT_PALETTE[0]> = {}
let catColorIdx = 0
const getCatStyle = (cat: string) => {
  if (!catColorMap[cat]) { catColorMap[cat] = CAT_PALETTE[catColorIdx++ % CAT_PALETTE.length] }
  return catColorMap[cat]
}

const PIE_COLORS = [C.indigo, C.indigoXL, C.emerald, C.amber, C.violet, C.rose, "#06b6d4", "#ec4899"]

const fmt = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const fmtShort = (n: number) => {
  if (n >= 1_00_00_000) return "₹" + (n / 1_00_00_000).toFixed(1) + " Cr"
  if (n >= 1_00_000)    return "₹" + (n / 1_00_000).toFixed(1)    + " L"
  if (n >= 1_000)       return "₹" + (n / 1_000).toFixed(1)       + "K"
  return "₹" + n.toFixed(2)
}

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: C.white, border: `1.5px solid ${C.indigoBg3}`, borderRadius: 10, padding: "10px 14px", boxShadow: "0 8px 24px rgba(79,70,229,0.12)", fontFamily: "'DM Sans',sans-serif" }}>
      <p style={{ color: C.slate400, fontSize: 11, marginBottom: 6, letterSpacing: 1, fontWeight: 600 }}>{String(label).toUpperCase()}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 700, margin: "2px 0" }}>
          {p.name}: {typeof p.value === "number" && p.name !== "Qty" ? fmtShort(p.value) : p.value}
        </p>
      ))}
    </div>
  )
}

const GSTR1HSNReport = () => {
  const [rows,    setRows]    = useState<HSNRow[]>([])
  const [summary, setSummary] = useState<Summary | null>(null)
  const [loading, setLoading] = useState(false)
  const [search,     setSearch]     = useState("")
  const [catFilter,  setCatFilter]  = useState("")
  const [gstFilter,  setGstFilter]  = useState("")
  const [minTaxable, setMinTaxable] = useState("")
  const [maxTaxable, setMaxTaxable] = useState("")
  const [sortField,  setSortField]  = useState<keyof HSNRow>("taxable_value")
  const [sortDir,    setSortDir]    = useState<"asc" | "desc">("desc")

  const fetchReport = async () => {
    try {
      setLoading(true)
      const res = await api.get("/reports/gstr1-hsn-report")
      setRows(res.data.rows || [])
      setSummary(res.data.summary)
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }
  useEffect(() => { fetchReport() }, [])

  const categories = useMemo(() => [...new Set(rows.map(r => r.category).filter(Boolean))].sort(), [rows])
  const gstRates   = useMemo(() => [...new Set(rows.map(r => r.gst_percent))].sort((a,b) => a-b), [rows])

  const filtered = useMemo(() => {
    let data = [...rows]
    const q = search.toLowerCase()
    if (q)          data = data.filter(r => r.hsn_code?.toLowerCase().includes(q) || r.product_name?.toLowerCase().includes(q))
    if (catFilter)  data = data.filter(r => r.category === catFilter)
    if (gstFilter)  data = data.filter(r => String(r.gst_percent) === gstFilter)
    if (minTaxable) data = data.filter(r => r.taxable_value >= Number(minTaxable))
    if (maxTaxable) data = data.filter(r => r.taxable_value <= Number(maxTaxable))
    data.sort((a, b) => {
      const av = a[sortField] as any, bv = b[sortField] as any
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv), undefined, { numeric: true })
        : String(bv).localeCompare(String(av), undefined, { numeric: true })
    })
    return data
  }, [rows, search, catFilter, gstFilter, minTaxable, maxTaxable, sortField, sortDir])

  const fSummary = useMemo(() => ({
    total_hsn_codes:     filtered.length,
    total_quantity:      filtered.reduce((s,r) => s+r.total_qty, 0),
    total_taxable_value: filtered.reduce((s,r) => s+r.taxable_value, 0),
    total_gst_amount:    filtered.reduce((s,r) => s+r.gst_amount, 0),
  }), [filtered])

  const barData = useMemo(() =>
    [...filtered].sort((a,b) => b.taxable_value-a.taxable_value).slice(0,8)
      .map(r => ({ name: r.hsn_code, "Taxable Value": r.taxable_value, "GST Amount": r.gst_amount }))
  , [filtered])

  const pieData = useMemo(() => {
    const byCategory: Record<string,number> = {}
    filtered.forEach(r => { byCategory[r.category] = (byCategory[r.category]||0) + r.taxable_value })
    return Object.entries(byCategory).map(([name,value]) => ({ name, value }))
  }, [filtered])

  const toggleSort = (field: keyof HSNRow) => {
    if (sortField === field) setSortDir(d => d==="asc"?"desc":"asc")
    else { setSortField(field); setSortDir("desc") }
  }
  const sortIcon = (field: keyof HSNRow) =>
    sortField === field ? (sortDir === "asc" ? " ↑" : " ↓") : " ↕"

  const hasFilters = search || catFilter || gstFilter || minTaxable || maxTaxable
  const clearAll = () => { setSearch(""); setCatFilter(""); setGstFilter(""); setMinTaxable(""); setMaxTaxable("") }

  const exportCSV = () => {
    const headers = ["HSN Code","Product","Category","GST %","Quantity","Taxable Value","GST Amount"]
    const csvRows = filtered.map(r => [r.hsn_code,r.product_name,r.category,r.gst_percent,r.total_qty,r.taxable_value,r.gst_amount])
    const content = [headers,...csvRows].map(row => row.map(v => `"${v??""}"`).join(",")).join("\n")
    const link = document.createElement("a")
    link.href = URL.createObjectURL(new Blob([content],{type:"text/csv;charset=utf-8;"}))
    link.download = "gstr1_hsn_report.csv"
    link.click()
  }

  const S = {
    card:  { background: C.white, border: `1px solid ${C.border}`, borderRadius: 16, boxShadow: "0 2px 12px rgba(79,70,229,0.07)" },
    label: { display: "block" as const, fontSize: 11, fontWeight: 700, color: C.slate400, marginBottom: 4, letterSpacing: "0.06em", textTransform: "uppercase" as const },
    input: { border: `1px solid ${C.border}`, borderRadius: 8, padding: "7px 12px", fontSize: 13, color: C.slate900, background: C.white, outline: "none", fontFamily: "inherit" },
  }

  const COLS = [
    { label: "HSN Code",      field: "hsn_code",      align: "left"  },
    { label: "Product",       field: "product_name",  align: "left"  },
    { label: "Category",      field: "category",      align: "left"  },
    { label: "GST %",         field: "gst_percent",   align: "right" },
    { label: "Qty Sold",      field: "total_qty",     align: "right" },
    { label: "Taxable Value", field: "taxable_value", align: "right" },
    { label: "GST Amount",    field: "gst_amount",    align: "right" },
  ]

  return (
    <div style={{ minHeight: "100vh", background: C.white, padding: "28px 24px", fontFamily: "'DM Sans','Inter',sans-serif", position: "relative" }}>

      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${C.indigoBg2} 1px, transparent 1px)`, backgroundSize: "24px 24px", opacity: 0.5, pointerEvents: "none" }} />

      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, position: "relative" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg,${C.indigo},${C.indigoXL})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(79,70,229,0.35)" }}>
              <FileSpreadsheet size={17} color={C.white} />
            </div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: C.slate900, margin: 0, letterSpacing: "-0.4px" }}>GSTR1 HSN Summary Report</h1>
          </div>
          <p style={{ fontSize: 13, color: C.slate400, margin: 0, marginLeft: 46 }}>GST HSN-wise outward supply summary</p>
        </div>
        <button onClick={exportCSV} style={{ display: "flex", alignItems: "center", gap: 8, background: `linear-gradient(135deg,${C.indigo},${C.indigoL})`, color: C.white, border: "none", borderRadius: 10, padding: "10px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(79,70,229,0.3)" }}>
          <Download size={15} /> Export CSV
        </button>
      </div>

      {/* KPI CARDS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20, position: "relative" }}>
        {[
          { label: "HSN Codes",     value: fSummary.total_hsn_codes,         icon: FileSpreadsheet, accent: C.indigo,  bg: C.indigoBg,  border: C.indigoBg3 },
          { label: "Total Quantity",value: fSummary.total_quantity,           icon: Package,        accent: C.emerald, bg: C.emeraldBg, border: "#a7f3d0"   },
          { label: "Taxable Value", value: fmt(fSummary.total_taxable_value), icon: IndianRupee,    accent: C.violet,  bg: "#f5f3ff",   border: "#ddd6fe"   },
          { label: "GST Amount",    value: fmt(fSummary.total_gst_amount),    icon: Receipt,        accent: C.rose,    bg: C.roseBg,    border: "#fecdd3"   },
        ].map(k => (
          <div key={k.label} style={{ ...S.card, padding: "18px 20px", borderColor: k.border, background: k.bg, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: k.accent, borderRadius: "16px 16px 0 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginTop: 4 }}>
              <div>
                <p style={{ fontSize: 11, color: C.slate400, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", margin: "0 0 6px" }}>{k.label}</p>
                <p style={{ fontSize: 24, fontWeight: 800, color: k.accent, margin: 0 }}>{k.value}</p>
              </div>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: C.white, display: "flex", alignItems: "center", justifyContent: "center", border: `1.5px solid ${k.border}`, flexShrink: 0 }}>
                <k.icon size={18} color={k.accent} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CHARTS */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16, marginBottom: 20, position: "relative" }}>
        <div style={{ ...S.card, padding: "20px 20px 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: C.slate900, margin: 0 }}>Top HSN Codes by Value</p>
            <div style={{ display: "flex", gap: 14 }}>
              {[[C.indigo,"Taxable Value"],[C.rose,"GST Amount"]].map(([c,l]) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: c }} />
                  <span style={{ fontSize: 11, color: C.slate400, fontWeight: 600 }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ height: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} barSize={14} barGap={3}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.indigoBg2} />
                <XAxis dataKey="name" tick={{ fill: C.slate400, fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: C.slate400, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={fmtShort} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="Taxable Value" fill={C.indigo} radius={[4,4,0,0]} background={{ fill: C.indigoBg, radius: 4 }} />
                <Bar dataKey="GST Amount"    fill={C.rose}   radius={[4,4,0,0]} background={{ fill: C.roseBg,  radius: 4 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div style={{ ...S.card, padding: "20px 20px 14px" }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: C.slate900, margin: "0 0 16px" }}>Category Share (Taxable Value)</p>
          <div style={{ height: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="45%" outerRadius={90} innerRadius={48} paddingAngle={2}
                  label={({ percent }) => percent > 0.05 ? `${(percent*100).toFixed(0)}%` : ""} labelLine={false}>
                  {pieData.map((_,i) => <Cell key={i} fill={PIE_COLORS[i%PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v:number) => [fmtShort(v),"Value"]} contentStyle={{ background: C.white, border: `1.5px solid ${C.indigoBg3}`, borderRadius: 10, fontSize: 12 }} />
                <Legend iconType="circle" iconSize={8} formatter={v => <span style={{ fontSize:11, color:C.slate600, fontWeight:500 }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div style={{ ...S.card, padding: "16px 20px", marginBottom: 20, position: "relative" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-end" }}>
          <div style={{ flex: "1 1 200px" }}>
            <label style={S.label}>Search</label>
            <div style={{ position: "relative" }}>
              <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: C.slate400 }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="HSN code or product…" style={{ ...S.input, paddingLeft: 32, width: "100%", boxSizing: "border-box" as const }} />
            </div>
          </div>
          <div>
            <label style={S.label}>Category</label>
            <select value={catFilter} onChange={e => setCatFilter(e.target.value)} style={{ ...S.input, minWidth: 150 }}>
              <option value="">All Categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>GST Rate</label>
            <select value={gstFilter} onChange={e => setGstFilter(e.target.value)} style={{ ...S.input, minWidth: 120 }}>
              <option value="">All Rates</option>
              {gstRates.map(g => <option key={g} value={String(g)}>{g}%</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Min Taxable (₹)</label>
            <input type="number" placeholder="0" value={minTaxable} onChange={e => setMinTaxable(e.target.value)} style={{ ...S.input, width: 120 }} />
          </div>
          <div>
            <label style={S.label}>Max Taxable (₹)</label>
            <input type="number" placeholder="No limit" value={maxTaxable} onChange={e => setMaxTaxable(e.target.value)} style={{ ...S.input, width: 120 }} />
          </div>
          {hasFilters && (
            <button onClick={clearAll} style={{ display: "flex", alignItems: "center", gap: 5, background: C.roseBg, border: "1px solid #fecdd3", color: C.rose, borderRadius: 8, padding: "7px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
              <X size={12} /> Clear filters
            </button>
          )}
        </div>
        {hasFilters && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
            {[
              { label: search,     clear: () => setSearch(""),     prefix: "Search: "   },
              { label: catFilter,  clear: () => setCatFilter(""),  prefix: "Category: " },
              { label: gstFilter,  clear: () => setGstFilter(""),  prefix: "GST: "      },
              { label: minTaxable, clear: () => setMinTaxable(""), prefix: "Min: ₹"     },
              { label: maxTaxable, clear: () => setMaxTaxable(""), prefix: "Max: ₹"     },
            ].filter(c => c.label).map(c => (
              <span key={c.prefix} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: C.indigoBg, border: `1px solid ${C.indigoBg3}`, color: C.indigo, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>
                {c.prefix}{c.label}
                <button onClick={c.clear} style={{ background: "none", border: "none", cursor: "pointer", color: C.indigo, padding: 0, display: "flex" }}><X size={11} /></button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* TABLE */}
      <div style={{ ...S.card, overflow: "hidden", position: "relative" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>

            {/* ── INDIGO HEADER ── */}
            <thead>
              <tr style={{ background: C.indigo }}>
                {COLS.map(col => (
                  <th key={col.field} onClick={() => toggleSort(col.field as keyof HSNRow)}
                    style={{ padding: "14px 16px", textAlign: col.align as any, fontSize: 13, fontWeight: 700, color: C.white, letterSpacing: "0.02em", cursor: "pointer", userSelect: "none", whiteSpace: "nowrap", borderRight: "1px solid rgba(255,255,255,0.1)" }}>
                    {col.label}{sortIcon(col.field as keyof HSNRow)}
                  </th>
                ))}
              </tr>
            </thead>

            {/* ── BODY ── */}
            <tbody>
              {loading ? (
                <tr><td colSpan={7} style={{ textAlign: "center", padding: 48, color: C.slate400, fontSize: 13 }}>Loading…</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: "center", padding: 48, color: C.slate400, fontSize: 13 }}>No records found</td></tr>
              ) : filtered.map((row, i) => {
                const cs = getCatStyle(row.category)
                return (
                  <tr key={i}
                    style={{ background: C.white, borderBottom: `1px solid ${C.rowBorder}`, transition: "background 0.1s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = C.indigoBg)}
                    onMouseLeave={e => (e.currentTarget.style.background = C.white)}
                  >
                    {/* HSN Code — mono */}
                    <td style={{ padding: "13px 16px", fontSize: 13, color: C.slate700, fontFamily: "monospace", fontWeight: 600 }}>
                      {row.hsn_code}
                    </td>

                    {/* Product — bold dark, like screenshot */}
                    <td style={{ padding: "13px 16px", fontSize: 13, fontWeight: 700, color: C.slate900 }}>
                      {row.product_name}
                    </td>

                    {/* Category pill — per-category color */}
                    <td style={{ padding: "13px 16px" }}>
                      <span style={{ background: cs.bg, color: cs.color, border: `1px solid ${cs.border}`, borderRadius: 20, padding: "3px 12px", fontSize: 11, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                        {row.category}
                      </span>
                    </td>

                    {/* GST % — amber pill like screenshot's margin % */}
                    <td style={{ padding: "13px 16px", textAlign: "right" }}>
                      <span style={{ display: "inline-block", background: C.amberBg, color: C.amber, border: "1px solid #fde68a", borderRadius: 20, padding: "2px 10px", fontSize: 12, fontWeight: 700 }}>
                        {row.gst_percent}%
                      </span>
                    </td>

                    {/* Qty — plain dark, tabular */}
                    <td style={{ padding: "13px 16px", textAlign: "right", fontSize: 13, fontWeight: 600, color: C.slate700, fontVariantNumeric: "tabular-nums" }}>
                      {row.total_qty.toLocaleString("en-IN")}
                    </td>

                    {/* Taxable Value — indigo bold like "Revenue" */}
                    <td style={{ padding: "13px 16px", textAlign: "right", fontSize: 13, fontWeight: 700, color: C.indigo, fontVariantNumeric: "tabular-nums" }}>
                      {fmt(row.taxable_value)}
                    </td>

                    {/* GST Amount — rose like screenshot's GST column */}
                    <td style={{ padding: "13px 16px", textAlign: "right", fontSize: 13, fontWeight: 700, color: C.rose, fontVariantNumeric: "tabular-nums" }}>
                      {fmt(row.gst_amount)}
                    </td>
                  </tr>
                )
              })}
            </tbody>

            {/* ── TOTALS ROW — like screenshot's bold Totals row ── */}
            {filtered.length > 0 && (
              <tfoot>
                <tr style={{ background: C.indigoBg2, borderTop: `2px solid ${C.indigoBg3}` }}>
                  <td colSpan={3} style={{ padding: "13px 16px", fontSize: 13, fontWeight: 800, color: C.slate900 }}>
                    Totals ({filtered.length} {filtered.length === 1 ? "record" : "records"})
                  </td>
                  <td style={{ padding: "13px 16px" }} />
                  <td style={{ padding: "13px 16px", textAlign: "right", fontSize: 13, fontWeight: 800, color: C.slate900, fontVariantNumeric: "tabular-nums" }}>
                    {fSummary.total_quantity.toLocaleString("en-IN")}
                  </td>
                  <td style={{ padding: "13px 16px", textAlign: "right", fontSize: 13, fontWeight: 800, color: C.indigo, fontVariantNumeric: "tabular-nums" }}>
                    {fmt(fSummary.total_taxable_value)}
                  </td>
                  <td style={{ padding: "13px 16px", textAlign: "right", fontSize: 13, fontWeight: 800, color: C.rose, fontVariantNumeric: "tabular-nums" }}>
                    {fmt(fSummary.total_gst_amount)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* footer */}
        <div style={{ padding: "11px 16px", borderTop: `1px solid ${C.border}`, background: C.indigoBg, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontSize: 12, color: C.slate400, margin: 0, fontWeight: 600 }}>
            Showing <span style={{ color: C.indigo, fontWeight: 800 }}>{filtered.length}</span> of <span style={{ color: C.indigo, fontWeight: 800 }}>{rows.length}</span> records
          </p>
          <p style={{ fontSize: 12, color: C.slate400, margin: 0, fontWeight: 600 }}>
            Total GST: <span style={{ color: C.rose, fontWeight: 800 }}>{fmt(fSummary.total_gst_amount)}</span>
          </p>
        </div>
      </div>

      {loading && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(255,255,255,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, backdropFilter: "blur(4px)" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", border: `2px solid ${C.indigoBg3}`, borderTopColor: C.indigo, animation: "spin 0.8s linear infinite", margin: "0 auto 12px" }} />
            <p style={{ color: C.slate400, fontSize: 13, fontWeight: 500 }}>Loading report…</p>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}

export default GSTR1HSNReport;