// import React, { useEffect, useState } from "react";

// import {
//   TrendingUp,
//   IndianRupee,
//   BarChart3,
//   Boxes,
//   Download,
// } from "lucide-react";

// import {
//   ResponsiveContainer,
//   LineChart,
//   Line,
//   CartesianGrid,
//   XAxis,
//   YAxis,
//   Tooltip,
//   BarChart,
//   Bar,
// } from "recharts";

// import { api } from "../../lib/api";

// interface MonthlyTrend {
//   month: string;
//   sales: number;
//   forecast_sales: number;
//   growth_percent: number;
// }

// interface ProductTrend {
//   product: string;
//   sales: number;
// }

// interface BeatTrend {
//   beat: string;
//   sales: number;
// }

// interface Summary {
//   total_sales: number;
//   avg_monthly_sales: number;
//   predicted_next_month_sales: number;
//   growth_percent: number;
// }

// export default function SalesForecastReport() {

//   const [summary, setSummary] =
//     useState<Summary | null>(null);

//   const [monthlyTrends, setMonthlyTrends] =
//     useState<MonthlyTrend[]>([]);

//   const [topProducts, setTopProducts] =
//     useState<ProductTrend[]>([]);

//   const [beatTrends, setBeatTrends] =
//     useState<BeatTrend[]>([]);

//   const [loading, setLoading] =
//     useState(false);

//   const fetchReport = async () => {

//     try {

//       setLoading(true);

//       const res = await api.get(
//         "/reports/sales-forecast"
//       );

//       setSummary(res.data.summary);

//       setMonthlyTrends(
//         res.data.monthly_trends || []
//       );

//       setTopProducts(
//         res.data.top_products || []
//       );

//       setBeatTrends(
//         res.data.beat_trends || []
//       );

//     } catch (err) {

//       console.error(err);

//     } finally {

//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchReport();
//   }, []);

//   const exportCSV = () => {

//     const headers = [
//       "Month",
//       "Sales",
//       "Forecast",
//       "Growth %",
//     ];

//     const rows = monthlyTrends.map((r) => [
//       r.month,
//       r.sales,
//       r.forecast_sales,
//       r.growth_percent,
//     ]);

//     const csvContent = [
//       headers.join(","),
//       ...rows.map((e) => e.join(",")),
//     ].join("\n");

//     const blob = new Blob([csvContent], {
//       type: "text/csv;charset=utf-8;",
//     });

//     const link = document.createElement("a");

//     link.href = URL.createObjectURL(blob);

//     link.download =
//       "sales_forecast_report.csv";

//     link.click();
//   };

//   return (

//     <div className="p-4 bg-gray-100 min-h-screen">

//       {/* HEADER */}

//       <div className="flex items-center justify-between mb-5">

//         <div>

//           <h1 className="text-2xl font-bold text-gray-800">
//             Sales Trend Forecast Report
//           </h1>

//           <p className="text-sm text-gray-500">
//             Predictive sales analytics dashboard
//           </p>

//         </div>

//         <button
//           onClick={exportCSV}
//           className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
//         >
//           <Download size={18} />
//           Export CSV
//         </button>

//       </div>

//       {/* KPI CARDS */}

//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">

//         <div className="bg-white rounded-xl shadow p-4">

//           <div className="flex justify-between">

//             <div>

//               <p className="text-sm text-gray-500">
//                 Total Sales
//               </p>

//               <h2 className="text-2xl font-bold">
//                 ₹
//                 {summary?.total_sales?.toFixed(2) ||
//                   "0.00"}
//               </h2>

//             </div>

//             <IndianRupee className="text-green-600" />

//           </div>

//         </div>

//         <div className="bg-white rounded-xl shadow p-4">

//           <div className="flex justify-between">

//             <div>

//               <p className="text-sm text-gray-500">
//                 Avg Monthly Sales
//               </p>

//               <h2 className="text-2xl font-bold">
//                 ₹
//                 {summary?.avg_monthly_sales?.toFixed(
//                   2
//                 ) || "0.00"}
//               </h2>

//             </div>

//             <BarChart3 className="text-blue-600" />

//           </div>

//         </div>

//         <div className="bg-white rounded-xl shadow p-4">

//           <div className="flex justify-between">

//             <div>

//               <p className="text-sm text-gray-500">
//                 Forecast Next Month
//               </p>

//               <h2 className="text-2xl font-bold">
//                 ₹
//                 {summary?.predicted_next_month_sales?.toFixed(
//                   2
//                 ) || "0.00"}
//               </h2>

//             </div>

//             <TrendingUp className="text-indigo-600" />

//           </div>

//         </div>

//         <div className="bg-white rounded-xl shadow p-4">

//           <div className="flex justify-between">

//             <div>

//               <p className="text-sm text-gray-500">
//                 Growth %
//               </p>

//               <h2 className="text-2xl font-bold">
//                 {summary?.growth_percent?.toFixed(
//                   2
//                 ) || "0.00"}
//                 %
//               </h2>

//             </div>

//             <Boxes className="text-orange-600" />

//           </div>

//         </div>

//       </div>

//       {/* SALES TREND CHART */}

//       <div className="bg-white rounded-xl shadow p-4 mb-5">

//         <h2 className="font-semibold mb-4">
//           Monthly Sales Forecast Trend
//         </h2>

//         <div className="h-80">

//           <ResponsiveContainer width="100%" height="100%">

//             <LineChart data={monthlyTrends}>

//               <CartesianGrid strokeDasharray="3 3" />

//               <XAxis dataKey="month" />

//               <YAxis />

//               <Tooltip />

//               <Line
//                 type="monotone"
//                 dataKey="sales"
//                 stroke="#4f46e5"
//                 strokeWidth={3}
//               />

//               <Line
//                 type="monotone"
//                 dataKey="forecast_sales"
//                 stroke="#10b981"
//                 strokeWidth={3}
//               />

//             </LineChart>

//           </ResponsiveContainer>

//         </div>

//       </div>

//       {/* PRODUCT + BEAT */}

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

//         {/* TOP PRODUCTS */}

//         <div className="bg-white rounded-xl shadow p-4">

//           <h2 className="font-semibold mb-4">
//             Top Trending Products
//           </h2>

//           <div className="h-80">

//             <ResponsiveContainer width="100%" height="100%">

//               <BarChart data={topProducts}>

//                 <CartesianGrid strokeDasharray="3 3" />

//                 <XAxis dataKey="product" />

//                 <YAxis />

//                 <Tooltip />

//                 <Bar
//                   dataKey="sales"
//                   fill="#6366f1"
//                 />

//               </BarChart>

//             </ResponsiveContainer>

//           </div>

//         </div>

//         {/* BEAT TRENDS */}

//         <div className="bg-white rounded-xl shadow p-4">

//           <h2 className="font-semibold mb-4">
//             Beat Wise Sales Trend
//           </h2>

//           <div className="h-80">

//             <ResponsiveContainer width="100%" height="100%">

//               <BarChart data={beatTrends}>

//                 <CartesianGrid strokeDasharray="3 3" />

//                 <XAxis dataKey="beat" />

//                 <YAxis />

//                 <Tooltip />

//                 <Bar
//                   dataKey="sales"
//                   fill="#10b981"
//                 />

//               </BarChart>

//             </ResponsiveContainer>

//           </div>

//         </div>

//       </div>

//       {loading && (

//         <div className="text-center mt-5 text-gray-500">
//           Loading...
//         </div>

//       )}

//     </div>
//   );
// }






// import React, { useEffect, useState } from "react";
// import {
//   TrendingUp, IndianRupee, BarChart3, Boxes, Download,
//   TrendingDown, Minus, ArrowUpRight,
// } from "lucide-react";
// import {
//   ResponsiveContainer, LineChart, Line, CartesianGrid,
//   XAxis, YAxis, Tooltip, BarChart, Bar, Area, AreaChart,
//   TooltipProps,
// } from "recharts";
// import { api } from "../../lib/api";

// /* ─── TYPES ─── */
// interface MonthlyTrend {
//   month: string;
//   sales: number;
//   forecast_sales: number;
//   growth_percent: number;
// }
// interface ProductTrend { product: string; sales: number }
// interface BeatTrend    { beat: string;    sales: number }
// interface Summary {
//   total_sales: number;
//   avg_monthly_sales: number;
//   predicted_next_month_sales: number;
//   growth_percent: number;
// }

// /* ─── HELPERS ─── */
// const fmt = (n: number) =>
//   "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// const fmtShort = (n: number) => {
//   if (n >= 1_00_00_000) return "₹" + (n / 1_00_00_000).toFixed(2) + " Cr"
//   if (n >= 1_00_000)    return "₹" + (n / 1_00_000).toFixed(2)    + " L"
//   if (n >= 1_000)       return "₹" + (n / 1_000).toFixed(1)       + "K"
//   return "₹" + n.toFixed(2)
// }

// /* ─── CUSTOM TOOLTIP ─── */
// const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
//   if (!active || !payload?.length) return null
//   return (
//     <div
//       style={{
//         background: "rgba(15,23,42,0.92)",
//         border: "1px solid rgba(99,102,241,0.3)",
//         borderRadius: 10,
//         padding: "10px 14px",
//         fontFamily: "'DM Sans', sans-serif",
//         backdropFilter: "blur(8px)",
//       }}
//     >
//       <p style={{ color: "#94a3b8", fontSize: 11, marginBottom: 6, letterSpacing: 1 }}>
//         {label?.toUpperCase()}
//       </p>
//       {payload.map((p, i) => (
//         <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 600, margin: "2px 0" }}>
//           {p.name === "sales" ? "Actual" : p.name === "forecast_sales" ? "Forecast" : p.name}:{" "}
//           {fmtShort(p.value as number)}
//         </p>
//       ))}
//     </div>
//   )
// }

// /* ─── RANK BADGE ─── */
// const Rank = ({ rank }: { rank: number }) => {
//   const colors = ["#f59e0b", "#94a3b8", "#b45309"]
//   const bg     = rank <= 3 ? colors[rank - 1] : "transparent"
//   const border = rank <= 3 ? "none" : "1px solid rgba(99,102,241,0.3)"
//   return (
//     <span style={{
//       display: "inline-flex", alignItems: "center", justifyContent: "center",
//       width: 24, height: 24, borderRadius: "50%",
//       background: rank <= 3 ? bg + "22" : "transparent",
//       border,
//       color: rank <= 3 ? bg : "#64748b",
//       fontSize: 11, fontWeight: 700,
//     }}>
//       {rank}
//     </span>
//   )
// }

// /* ══════════════════ COMPONENT ══════════════════ */
// export default function SalesForecastReport() {
//   const [summary,       setSummary]       = useState<Summary | null>(null)
//   const [monthlyTrends, setMonthlyTrends] = useState<MonthlyTrend[]>([])
//   const [topProducts,   setTopProducts]   = useState<ProductTrend[]>([])
//   const [beatTrends,    setBeatTrends]    = useState<BeatTrend[]>([])
//   const [loading,       setLoading]       = useState(false)

//   const fetchReport = async () => {
//     try {
//       setLoading(true)
//       const res = await api.get("/reports/sales-forecast")
//       setSummary(res.data.summary)
//       setMonthlyTrends(res.data.monthly_trends || [])
//       setTopProducts(res.data.top_products    || [])
//       setBeatTrends(res.data.beat_trends      || [])
//     } catch (err) {
//       console.error(err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => { fetchReport() }, [])

//   const exportCSV = () => {
//     const headers = ["Month", "Sales", "Forecast", "Growth %"]
//     const rows = monthlyTrends.map(r => [r.month, r.sales, r.forecast_sales, r.growth_percent])
//     const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n")
//     const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
//     const link = document.createElement("a")
//     link.href = URL.createObjectURL(blob)
//     link.download = "sales_forecast_report.csv"
//     link.click()
//   }

//   /* growth indicator */
//   const growth = summary?.growth_percent ?? 0
//   const GrowthIcon = growth > 0 ? TrendingUp : growth < 0 ? TrendingDown : Minus
//   const growthColor = growth > 0 ? "#10b981" : growth < 0 ? "#f43f5e" : "#94a3b8"

//   const totalProducts = topProducts.reduce((a, p) => a + p.sales, 0)
//   const totalBeats    = beatTrends.reduce((a, b) => a + b.sales, 0)

//   /* ─── STYLES ─── */
//   const S = {
//     page: {
//       minHeight: "100vh",
//       background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
//       padding: "28px 24px",
//       fontFamily: "'DM Sans', 'Sora', sans-serif",
//       position: "relative" as const,
//       overflow: "hidden",
//     },
//     /* subtle grid bg */
//     gridOverlay: {
//       position: "absolute" as const,
//       inset: 0,
//       backgroundImage:
//         "linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)",
//       backgroundSize: "40px 40px",
//       pointerEvents: "none" as const,
//     },
//     card: {
//       background: "rgba(255,255,255,0.04)",
//       border: "1px solid rgba(255,255,255,0.08)",
//       borderRadius: 16,
//       backdropFilter: "blur(12px)",
//       boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
//     },
//     label: { fontSize: 11, color: "#64748b", letterSpacing: "0.08em", textTransform: "uppercase" as const, fontWeight: 600 },
//     value: { fontSize: 28, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.5px", lineHeight: 1.1 },
//     sectionTitle: { fontSize: 14, fontWeight: 600, color: "#e2e8f0", marginBottom: 16 },
//     th: {
//       padding: "10px 14px",
//       textAlign: "left" as const,
//       fontSize: 11,
//       fontWeight: 600,
//       color: "#64748b",
//       letterSpacing: "0.06em",
//       textTransform: "uppercase" as const,
//       borderBottom: "1px solid rgba(255,255,255,0.06)",
//       background: "rgba(99,102,241,0.06)",
//     },
//     td: {
//       padding: "11px 14px",
//       fontSize: 13,
//       color: "#cbd5e1",
//       borderBottom: "1px solid rgba(255,255,255,0.04)",
//     },
//     tr: { transition: "background 0.15s" },
//   }

//   /* KPI data */
//   const kpis = [
//     {
//       label: "Total Sales",
//       value: summary ? fmtShort(summary.total_sales) : "—",
//       sub: summary ? fmt(summary.total_sales) : "",
//       icon: IndianRupee,
//       accent: "#10b981",
//       glow: "rgba(16,185,129,0.15)",
//     },
//     {
//       label: "Avg Monthly Sales",
//       value: summary ? fmtShort(summary.avg_monthly_sales) : "—",
//       sub: summary ? fmt(summary.avg_monthly_sales) : "",
//       icon: BarChart3,
//       accent: "#6366f1",
//       glow: "rgba(99,102,241,0.15)",
//     },
//     {
//       label: "Forecast Next Month",
//       value: summary ? fmtShort(summary.predicted_next_month_sales) : "—",
//       sub: summary ? fmt(summary.predicted_next_month_sales) : "",
//       icon: TrendingUp,
//       accent: "#f59e0b",
//       glow: "rgba(245,158,11,0.15)",
//     },
//     {
//       label: "Growth",
//       value: summary ? `${summary.growth_percent.toFixed(2)}%` : "—",
//       sub: growth > 0 ? "Upward trend" : growth < 0 ? "Declining" : "Flat",
//       icon: GrowthIcon,
//       accent: growthColor,
//       glow: `${growthColor}22`,
//     },
//   ]

//   return (
//     <div style={S.page}>
//       <div style={S.gridOverlay} />

//       {/* ── HEADER ── */}
//       <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24, position: "relative" }}>
//         <div>
//           <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
//             <div style={{
//               width: 32, height: 32, borderRadius: 8,
//               background: "linear-gradient(135deg, #6366f1, #818cf8)",
//               display: "flex", alignItems: "center", justifyContent: "center",
//               boxShadow: "0 0 16px rgba(99,102,241,0.5)",
//             }}>
//               <TrendingUp size={16} color="#fff" />
//             </div>
//             <h1 style={{ fontSize: 22, fontWeight: 700, color: "#f1f5f9", margin: 0, letterSpacing: "-0.3px" }}>
//               Sales Trend Forecast
//             </h1>
//           </div>
//           <p style={{ fontSize: 13, color: "#475569", margin: 0 }}>
//             Predictive sales analytics dashboard
//           </p>
//         </div>
//         <button
//           onClick={exportCSV}
//           style={{
//             display: "flex", alignItems: "center", gap: 8,
//             background: "linear-gradient(135deg, #6366f1, #4f46e5)",
//             color: "#fff", border: "none", borderRadius: 10,
//             padding: "10px 18px", fontSize: 13, fontWeight: 600,
//             cursor: "pointer",
//             boxShadow: "0 4px 16px rgba(99,102,241,0.4)",
//             letterSpacing: "0.01em",
//           }}
//         >
//           <Download size={15} />
//           Export CSV
//         </button>
//       </div>

//       {/* ── KPI CARDS ── */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
//         {kpis.map(k => (
//           <div key={k.label} style={{
//             ...S.card,
//             padding: "18px 20px",
//             position: "relative",
//             overflow: "hidden",
//           }}>
//             {/* glow blob */}
//             <div style={{
//               position: "absolute", right: -20, top: -20,
//               width: 80, height: 80, borderRadius: "50%",
//               background: k.glow, filter: "blur(20px)",
//               pointerEvents: "none",
//             }} />
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
//               <div>
//                 <p style={S.label}>{k.label}</p>
//                 <p style={{ ...S.value, color: k.accent, marginTop: 6 }}>{k.value}</p>
//                 {k.sub && (
//                   <p style={{ fontSize: 11, color: "#475569", marginTop: 4 }}>{k.sub}</p>
//                 )}
//               </div>
//               <div style={{
//                 width: 36, height: 36, borderRadius: 10,
//                 background: k.glow,
//                 display: "flex", alignItems: "center", justifyContent: "center",
//                 border: `1px solid ${k.accent}44`,
//                 flexShrink: 0,
//               }}>
//                 <k.icon size={17} color={k.accent} />
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* ── LINE CHART ── */}
//       <div style={{ ...S.card, padding: "20px 20px 12px", marginBottom: 20 }}>
//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
//           <p style={S.sectionTitle}>Monthly Sales &amp; Forecast Trend</p>
//           <div style={{ display: "flex", gap: 16 }}>
//             {[["#6366f1", "Actual Sales"], ["#10b981", "Forecast"]].map(([color, label]) => (
//               <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
//                 <div style={{ width: 24, height: 3, borderRadius: 2, background: color }} />
//                 <span style={{ fontSize: 12, color: "#64748b" }}>{label}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//         <div style={{ height: 280 }}>
//           <ResponsiveContainer width="100%" height="100%">
//             <AreaChart data={monthlyTrends}>
//               <defs>
//                 <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.25} />
//                   <stop offset="95%" stopColor="#6366f1" stopOpacity={0}    />
//                 </linearGradient>
//                 <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%"  stopColor="#10b981" stopOpacity={0.2} />
//                   <stop offset="95%" stopColor="#10b981" stopOpacity={0}   />
//                 </linearGradient>
//               </defs>
//               <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
//               <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
//               <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => fmtShort(v)} />
//               <Tooltip content={<CustomTooltip />} />
//               <Area type="monotone" dataKey="sales"          stroke="#6366f1" strokeWidth={2.5} fill="url(#salesGrad)"    dot={false} />
//               <Area type="monotone" dataKey="forecast_sales" stroke="#10b981" strokeWidth={2.5} fill="url(#forecastGrad)" dot={false} strokeDasharray="6 3" />
//             </AreaChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       {/* ── CHARTS ROW ── */}
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
//         {/* Top Products Chart */}
//         <div style={{ ...S.card, padding: "20px 20px 12px" }}>
//           <p style={S.sectionTitle}>Top Trending Products</p>
//           <div style={{ height: 240 }}>
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={topProducts} barSize={18}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
//                 <XAxis dataKey="product" tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => fmtShort(v)} />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]}
//                   background={{ fill: "rgba(99,102,241,0.04)", radius: 4 }} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Beat Trends Chart */}
//         <div style={{ ...S.card, padding: "20px 20px 12px" }}>
//           <p style={S.sectionTitle}>Beat Wise Sales Trend</p>
//           <div style={{ height: 240 }}>
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={beatTrends} barSize={18}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
//                 <XAxis dataKey="beat" tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => fmtShort(v)} />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]}
//                   background={{ fill: "rgba(16,185,129,0.04)", radius: 4 }} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* ── TABLES ROW ── */}
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 20 }}>

//         {/* Monthly Trends Table */}
//         <div style={{ ...S.card, overflow: "hidden", gridColumn: "span 1" }}>
//           <div style={{ padding: "16px 18px 12px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
//             <p style={{ ...S.sectionTitle, marginBottom: 0 }}>Monthly Breakdown</p>
//           </div>
//           <div style={{ overflowX: "auto" }}>
//             <table style={{ width: "100%", borderCollapse: "collapse" }}>
//               <thead>
//                 <tr>
//                   <th style={S.th}>Month</th>
//                   <th style={{ ...S.th, textAlign: "right" }}>Sales</th>
//                   <th style={{ ...S.th, textAlign: "right" }}>Growth</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {monthlyTrends.length === 0 ? (
//                   <tr><td colSpan={3} style={{ ...S.td, textAlign: "center", color: "#334155", padding: 24 }}>No data</td></tr>
//                 ) : monthlyTrends.map((r, i) => {
//                   const isPos = r.growth_percent > 0
//                   const isNeg = r.growth_percent < 0
//                   return (
//                     <tr key={i} style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)" }}>
//                       <td style={S.td}>{r.month}</td>
//                       <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", color: "#e2e8f0", fontWeight: 500 }}>
//                         {fmtShort(r.sales)}
//                       </td>
//                       <td style={{ ...S.td, textAlign: "right" }}>
//                         <span style={{
//                           display: "inline-flex", alignItems: "center", gap: 3,
//                           color: isPos ? "#10b981" : isNeg ? "#f43f5e" : "#64748b",
//                           fontWeight: 600, fontSize: 12,
//                         }}>
//                           {isPos ? <ArrowUpRight size={11} /> : isNeg ? <TrendingDown size={11} /> : <Minus size={11} />}
//                           {r.growth_percent.toFixed(1)}%
//                         </span>
//                       </td>
//                     </tr>
//                   )
//                 })}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Top Products Table */}
//         <div style={{ ...S.card, overflow: "hidden" }}>
//           <div style={{ padding: "16px 18px 12px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
//             <p style={{ ...S.sectionTitle, marginBottom: 0 }}>Top Products</p>
//           </div>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr>
//                 <th style={{ ...S.th, width: 36 }}>#</th>
//                 <th style={S.th}>Product</th>
//                 <th style={{ ...S.th, textAlign: "right" }}>Sales</th>
//                 <th style={{ ...S.th, textAlign: "right" }}>Share</th>
//               </tr>
//             </thead>
//             <tbody>
//               {topProducts.length === 0 ? (
//                 <tr><td colSpan={4} style={{ ...S.td, textAlign: "center", color: "#334155", padding: 24 }}>No data</td></tr>
//               ) : topProducts.map((p, i) => {
//                 const share = totalProducts > 0 ? ((p.sales / totalProducts) * 100).toFixed(1) : "0.0"
//                 return (
//                   <tr key={i} style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)" }}>
//                     <td style={{ ...S.td, textAlign: "center" }}><Rank rank={i + 1} /></td>
//                     <td style={{ ...S.td, fontWeight: 500, color: "#e2e8f0" }}>{p.product}</td>
//                     <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", color: "#6366f1", fontWeight: 600 }}>
//                       {fmtShort(p.sales)}
//                     </td>
//                     <td style={{ ...S.td, textAlign: "right" }}>
//                       <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3 }}>
//                         <span style={{ fontSize: 11, color: "#64748b" }}>{share}%</span>
//                         <div style={{ width: 40, height: 3, borderRadius: 2, background: "rgba(99,102,241,0.15)" }}>
//                           <div style={{ width: `${share}%`, height: "100%", borderRadius: 2, background: "#6366f1" }} />
//                         </div>
//                       </div>
//                     </td>
//                   </tr>
//                 )
//               })}
//             </tbody>
//           </table>
//         </div>

//         {/* Beat Trends Table */}
//         <div style={{ ...S.card, overflow: "hidden" }}>
//           <div style={{ padding: "16px 18px 12px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
//             <p style={{ ...S.sectionTitle, marginBottom: 0 }}>Beat Performance</p>
//           </div>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr>
//                 <th style={{ ...S.th, width: 36 }}>#</th>
//                 <th style={S.th}>Beat</th>
//                 <th style={{ ...S.th, textAlign: "right" }}>Sales</th>
//                 <th style={{ ...S.th, textAlign: "right" }}>Share</th>
//               </tr>
//             </thead>
//             <tbody>
//               {beatTrends.length === 0 ? (
//                 <tr><td colSpan={4} style={{ ...S.td, textAlign: "center", color: "#334155", padding: 24 }}>No data</td></tr>
//               ) : beatTrends.map((b, i) => {
//                 const share = totalBeats > 0 ? ((b.sales / totalBeats) * 100).toFixed(1) : "0.0"
//                 return (
//                   <tr key={i} style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)" }}>
//                     <td style={{ ...S.td, textAlign: "center" }}><Rank rank={i + 1} /></td>
//                     <td style={{ ...S.td, fontWeight: 500, color: "#e2e8f0" }}>{b.beat}</td>
//                     <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", color: "#10b981", fontWeight: 600 }}>
//                       {fmtShort(b.sales)}
//                     </td>
//                     <td style={{ ...S.td, textAlign: "right" }}>
//                       <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3 }}>
//                         <span style={{ fontSize: 11, color: "#64748b" }}>{share}%</span>
//                         <div style={{ width: 40, height: 3, borderRadius: 2, background: "rgba(16,185,129,0.15)" }}>
//                           <div style={{ width: `${share}%`, height: "100%", borderRadius: 2, background: "#10b981" }} />
//                         </div>
//                       </div>
//                     </td>
//                   </tr>
//                 )
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* ── FULL MONTHLY TABLE ── */}
//       <div style={{ ...S.card, overflow: "hidden" }}>
//         <div style={{ padding: "16px 20px 12px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <p style={{ ...S.sectionTitle, marginBottom: 0 }}>Full Monthly Forecast Table</p>
//           <span style={{ fontSize: 11, color: "#475569" }}>{monthlyTrends.length} months</span>
//         </div>
//         <div style={{ overflowX: "auto" }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr>
//                 <th style={S.th}>Month</th>
//                 <th style={{ ...S.th, textAlign: "right" }}>Actual Sales</th>
//                 <th style={{ ...S.th, textAlign: "right" }}>Forecast Sales</th>
//                 <th style={{ ...S.th, textAlign: "right" }}>Variance</th>
//                 <th style={{ ...S.th, textAlign: "right" }}>Variance %</th>
//                 <th style={{ ...S.th, textAlign: "right" }}>Growth %</th>
//               </tr>
//             </thead>
//             <tbody>
//               {monthlyTrends.length === 0 ? (
//                 <tr>
//                   <td colSpan={6} style={{ ...S.td, textAlign: "center", color: "#334155", padding: 32 }}>
//                     No data available
//                   </td>
//                 </tr>
//               ) : monthlyTrends.map((r, i) => {
//                 const variance = r.sales - r.forecast_sales
//                 const variancePct = r.forecast_sales !== 0
//                   ? ((variance / r.forecast_sales) * 100).toFixed(1)
//                   : "—"
//                 const isPos = r.growth_percent > 0
//                 const isNeg = r.growth_percent < 0
//                 const vPos  = variance >= 0

//                 return (
//                   <tr
//                     key={i}
//                     style={{
//                       background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)",
//                       transition: "background 0.15s",
//                     }}
//                     onMouseEnter={e => (e.currentTarget.style.background = "rgba(99,102,241,0.07)")}
//                     onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)")}
//                   >
//                     <td style={{ ...S.td, fontWeight: 500, color: "#e2e8f0" }}>{r.month}</td>
//                     <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", color: "#c7d2fe", fontWeight: 600 }}>
//                       {fmt(r.sales)}
//                     </td>
//                     <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", color: "#6ee7b7" }}>
//                       {fmt(r.forecast_sales)}
//                     </td>
//                     <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", color: vPos ? "#10b981" : "#f43f5e", fontWeight: 600 }}>
//                       {vPos ? "+" : ""}{fmtShort(variance)}
//                     </td>
//                     <td style={{ ...S.td, textAlign: "right", color: vPos ? "#10b981" : "#f43f5e" }}>
//                       {typeof variancePct === "string" && variancePct !== "—"
//                         ? `${vPos ? "+" : ""}${variancePct}%`
//                         : variancePct}
//                     </td>
//                     <td style={{ ...S.td, textAlign: "right" }}>
//                       <span style={{
//                         display: "inline-flex", alignItems: "center", gap: 4,
//                         color: isPos ? "#10b981" : isNeg ? "#f43f5e" : "#64748b",
//                         fontWeight: 600, fontSize: 12,
//                         background: isPos ? "rgba(16,185,129,0.1)" : isNeg ? "rgba(244,63,94,0.1)" : "rgba(100,116,139,0.1)",
//                         borderRadius: 6, padding: "2px 8px",
//                       }}>
//                         {isPos ? <ArrowUpRight size={11} /> : isNeg ? <TrendingDown size={11} /> : <Minus size={11} />}
//                         {r.growth_percent.toFixed(2)}%
//                       </span>
//                     </td>
//                   </tr>
//                 )
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* ── LOADING OVERLAY ── */}
//       {loading && (
//         <div style={{
//           position: "fixed", inset: 0,
//           background: "rgba(15,23,42,0.7)",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           zIndex: 100, backdropFilter: "blur(4px)",
//         }}>
//           <div style={{ textAlign: "center" }}>
//             <div style={{
//               width: 40, height: 40, borderRadius: "50%",
//               border: "2px solid rgba(99,102,241,0.3)",
//               borderTopColor: "#6366f1",
//               animation: "spin 0.8s linear infinite",
//               margin: "0 auto 12px",
//             }} />
//             <p style={{ color: "#64748b", fontSize: 13 }}>Loading report…</p>
//           </div>
//         </div>
//       )}

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');
//         @keyframes spin { to { transform: rotate(360deg); } }
//       `}</style>
//     </div>
//   )
// }






import React, { useEffect, useState } from "react";
import {
  TrendingUp, IndianRupee, BarChart3, Boxes, Download,
  TrendingDown, Minus, ArrowUpRight,
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, CartesianGrid,
  XAxis, YAxis, Tooltip, BarChart, Bar, TooltipProps,
} from "recharts";
import { api } from "../../lib/api";

/* ─── TYPES ─── */
interface MonthlyTrend {
  month: string;
  sales: number;
  forecast_sales: number;
  growth_percent: number;
}
interface ProductTrend { product: string; sales: number }
interface BeatTrend    { beat: string;    sales: number }
interface Summary {
  total_sales: number;
  avg_monthly_sales: number;
  predicted_next_month_sales: number;
  growth_percent: number;
}

/* ─── PALETTE ─── */
const C = {
  indigo:     "#4f46e5",   // indigo-600
  indigoL:    "#6366f1",   // indigo-500 (lighter for gradients)
  indigoXL:   "#818cf8",   // indigo-400
  indigoBg:   "#eef2ff",   // indigo-50
  indigoBg2:  "#e0e7ff",   // indigo-100
  indigoBg3:  "#c7d2fe",   // indigo-200
  emerald:    "#059669",   // accent positive
  rose:       "#e11d48",   // accent negative
  amber:      "#d97706",   // accent warning
  slate900:   "#0f172a",
  slate600:   "#475569",
  slate400:   "#94a3b8",
  slate200:   "#e2e8f0",
  white:      "#ffffff",
  border:     "#e0e7ff",   // indigo-100
}

/* ─── HELPERS ─── */
const fmt = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const fmtShort = (n: number) => {
  if (n >= 1_00_00_000) return "₹" + (n / 1_00_00_000).toFixed(2) + " Cr"
  if (n >= 1_00_000)    return "₹" + (n / 1_00_000).toFixed(2)    + " L"
  if (n >= 1_000)       return "₹" + (n / 1_000).toFixed(1)       + "K"
  return "₹" + n.toFixed(2)
}

/* ─── CUSTOM TOOLTIP ─── */
const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: C.white,
      border: `1.5px solid ${C.indigoBg3}`,
      borderRadius: 10,
      padding: "10px 14px",
      fontFamily: "'DM Sans', sans-serif",
      boxShadow: "0 8px 24px rgba(79,70,229,0.12)",
    }}>
      <p style={{ color: C.slate400, fontSize: 11, marginBottom: 6, letterSpacing: 1, fontWeight: 600 }}>
        {label?.toUpperCase()}
      </p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 700, margin: "2px 0" }}>
          {p.name === "sales" ? "Actual" : p.name === "forecast_sales" ? "Forecast" : p.name}:{" "}
          {fmtShort(p.value as number)}
        </p>
      ))}
    </div>
  )
}

/* ─── RANK BADGE ─── */
const Rank = ({ rank }: { rank: number }) => {
  const medals = ["#f59e0b", "#94a3b8", "#b45309"]
  const isMedal = rank <= 3
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      width: 24, height: 24, borderRadius: "50%",
      background: isMedal ? medals[rank - 1] + "22" : C.indigoBg,
      border: isMedal ? `1.5px solid ${medals[rank - 1]}66` : `1px solid ${C.border}`,
      color: isMedal ? medals[rank - 1] : C.indigo,
      fontSize: 11, fontWeight: 700,
    }}>
      {rank}
    </span>
  )
}

/* ══════════════════ COMPONENT ══════════════════ */
export default function SalesForecastReport() {
  const [summary,       setSummary]       = useState<Summary | null>(null)
  const [monthlyTrends, setMonthlyTrends] = useState<MonthlyTrend[]>([])
  const [topProducts,   setTopProducts]   = useState<ProductTrend[]>([])
  const [beatTrends,    setBeatTrends]    = useState<BeatTrend[]>([])
  const [loading,       setLoading]       = useState(false)

  const fetchReport = async () => {
    try {
      setLoading(true)
      const res = await api.get("/reports/sales-forecast")
      setSummary(res.data.summary)
      setMonthlyTrends(res.data.monthly_trends || [])
      setTopProducts(res.data.top_products    || [])
      setBeatTrends(res.data.beat_trends      || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchReport() }, [])

  const exportCSV = () => {
    const headers = ["Month", "Sales", "Forecast", "Growth %"]
    const rows = monthlyTrends.map(r => [r.month, r.sales, r.forecast_sales, r.growth_percent])
    const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n")
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = "sales_forecast_report.csv"
    link.click()
  }

  const growth = summary?.growth_percent ?? 0
  const GrowthIcon  = growth > 0 ? TrendingUp : growth < 0 ? TrendingDown : Minus
  const growthColor = growth > 0 ? C.emerald  : growth < 0 ? C.rose       : C.slate400

  const totalProducts = topProducts.reduce((a, p) => a + p.sales, 0)
  const totalBeats    = beatTrends.reduce((a, b) => a + b.sales, 0)

  /* ─── SHARED STYLES ─── */
  const S = {
    page: {
      minHeight: "100vh",
      background: C.white,
      padding: "28px 24px",
      fontFamily: "'DM Sans', 'Inter', sans-serif",
      position: "relative" as const,
    },
    /* subtle dot grid */
    dotGrid: {
      position: "absolute" as const,
      inset: 0,
      backgroundImage: `radial-gradient(${C.indigoBg2} 1px, transparent 1px)`,
      backgroundSize: "24px 24px",
      opacity: 0.6,
      pointerEvents: "none" as const,
    },
    card: {
      background: C.white,
      border: `1px solid ${C.border}`,
      borderRadius: 16,
      boxShadow: "0 2px 12px rgba(79,70,229,0.07)",
    },
    th: {
      padding: "10px 14px",
      textAlign: "left" as const,
      fontSize: 11,
      fontWeight: 700,
      color: C.white,
      letterSpacing: "0.07em",
      textTransform: "uppercase" as const,
      background: C.indigo,
    },
    td: {
      padding: "11px 14px",
      fontSize: 13,
      color: C.slate600,
      borderBottom: `1px solid ${C.border}`,
    },
    sectionTitle: {
      fontSize: 14, fontWeight: 700,
      color: C.slate900, marginBottom: 0,
      letterSpacing: "-0.2px",
    },
    label: {
      fontSize: 11, color: C.slate400,
      letterSpacing: "0.08em",
      textTransform: "uppercase" as const,
      fontWeight: 600,
    },
  }

  /* ─── KPI CONFIG ─── */
  const kpis = [
    {
      label: "Total Sales",
      value: summary ? fmtShort(summary.total_sales) : "—",
      sub: summary ? fmt(summary.total_sales) : "",
      icon: IndianRupee,
      accent: C.emerald,
      bg: "#ecfdf5",
      border: "#a7f3d0",
    },
    {
      label: "Avg Monthly Sales",
      value: summary ? fmtShort(summary.avg_monthly_sales) : "—",
      sub: summary ? fmt(summary.avg_monthly_sales) : "",
      icon: BarChart3,
      accent: C.indigo,
      bg: C.indigoBg,
      border: C.indigoBg3,
    },
    {
      label: "Forecast Next Month",
      value: summary ? fmtShort(summary.predicted_next_month_sales) : "—",
      sub: summary ? fmt(summary.predicted_next_month_sales) : "",
      icon: TrendingUp,
      accent: C.amber,
      bg: "#fffbeb",
      border: "#fde68a",
    },
    {
      label: "Growth",
      value: summary ? `${summary.growth_percent.toFixed(2)}%` : "—",
      sub: growth > 0 ? "Upward trend" : growth < 0 ? "Declining" : "Flat",
      icon: GrowthIcon,
      accent: growthColor,
      bg: growth > 0 ? "#ecfdf5" : growth < 0 ? "#fff1f2" : "#f8fafc",
      border: growth > 0 ? "#a7f3d0" : growth < 0 ? "#fecdd3" : C.border,
    },
  ]

  return (
    <div style={S.page}>
      <div style={S.dotGrid} />

      {/* ── HEADER ── */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24, position: "relative" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: `linear-gradient(135deg, ${C.indigo}, ${C.indigoXL})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 4px 14px rgba(79,70,229,0.35)`,
            }}>
              <TrendingUp size={17} color="#fff" />
            </div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: C.slate900, margin: 0, letterSpacing: "-0.4px" }}>
              Sales Trend Forecast
            </h1>
          </div>
          <p style={{ fontSize: 13, color: C.slate400, margin: 0, marginLeft: 46 }}>
            Predictive sales analytics dashboard
          </p>
        </div>

        <button
          onClick={exportCSV}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            background: `linear-gradient(135deg, ${C.indigo}, ${C.indigoL})`,
            color: C.white, border: "none", borderRadius: 10,
            padding: "10px 18px", fontSize: 13, fontWeight: 700,
            cursor: "pointer",
            boxShadow: `0 4px 16px rgba(79,70,229,0.3)`,
            letterSpacing: "0.01em",
          }}
        >
          <Download size={15} />
          Export CSV
        </button>
      </div>

      {/* ── KPI CARDS ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20, position: "relative" }}>
        {kpis.map(k => (
          <div key={k.label} style={{
            ...S.card,
            padding: "18px 20px",
            borderColor: k.border,
            background: k.bg,
            position: "relative",
            overflow: "hidden",
          }}>
            {/* top accent bar */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0,
              height: 3, background: k.accent, borderRadius: "16px 16px 0 0",
            }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginTop: 4 }}>
              <div>
                <p style={S.label}>{k.label}</p>
                <p style={{ fontSize: 26, fontWeight: 800, color: k.accent, margin: "6px 0 2px", letterSpacing: "-0.5px", lineHeight: 1.1 }}>
                  {k.value}
                </p>
                {k.sub && <p style={{ fontSize: 11, color: C.slate400, margin: 0 }}>{k.sub}</p>}
              </div>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: C.white,
                display: "flex", alignItems: "center", justifyContent: "center",
                border: `1.5px solid ${k.border}`,
                boxShadow: `0 2px 8px ${k.accent}22`,
                flexShrink: 0,
              }}>
                <k.icon size={18} color={k.accent} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── AREA CHART ── */}
      <div style={{ ...S.card, padding: "20px 20px 16px", marginBottom: 20, position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <p style={S.sectionTitle}>Monthly Sales &amp; Forecast Trend</p>
          <div style={{ display: "flex", gap: 18 }}>
            {[[C.indigo, "Actual Sales"], ["#059669", "Forecast"]].map(([color, label]) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <div style={{ width: 24, height: 3, borderRadius: 2, background: color }} />
                <span style={{ fontSize: 12, color: C.slate600, fontWeight: 500 }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyTrends}>
              <defs>
                <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={C.indigo}  stopOpacity={0.18} />
                  <stop offset="95%" stopColor={C.indigo}  stopOpacity={0}    />
                </linearGradient>
                <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={C.emerald} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={C.emerald} stopOpacity={0}    />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.indigoBg2} />
              <XAxis dataKey="month" tick={{ fill: C.slate400, fontSize: 11, fontWeight: 500 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.slate400, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => fmtShort(v)} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="sales"          stroke={C.indigo}  strokeWidth={2.5} fill="url(#salesGrad)"    dot={false} />
              <Area type="monotone" dataKey="forecast_sales" stroke={C.emerald} strokeWidth={2.5} fill="url(#forecastGrad)" dot={false} strokeDasharray="6 3" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── BAR CHARTS ROW ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>

        <div style={{ ...S.card, padding: "20px 20px 16px" }}>
          <p style={{ ...S.sectionTitle, marginBottom: 16 }}>Top Trending Products</p>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProducts} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.indigoBg2} />
                <XAxis dataKey="product" tick={{ fill: C.slate400, fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: C.slate400, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => fmtShort(v)} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="sales" fill={C.indigo} radius={[5, 5, 0, 0]}
                  background={{ fill: C.indigoBg, radius: 5 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ ...S.card, padding: "20px 20px 16px" }}>
          <p style={{ ...S.sectionTitle, marginBottom: 16 }}>Beat Wise Sales Trend</p>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={beatTrends} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.indigoBg2} />
                <XAxis dataKey="beat" tick={{ fill: C.slate400, fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: C.slate400, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => fmtShort(v)} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="sales" fill={C.emerald} radius={[5, 5, 0, 0]}
                  background={{ fill: "#ecfdf5", radius: 5 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── 3-COLUMN TABLES ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 20 }}>

        {/* Monthly Breakdown */}
        <div style={{ ...S.card, overflow: "hidden" }}>
          <div style={{ padding: "14px 16px 12px", borderBottom: `1px solid ${C.border}`, background: C.indigoBg }}>
            <p style={S.sectionTitle}>Monthly Breakdown</p>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={S.th}>Month</th>
                  <th style={{ ...S.th, textAlign: "right" }}>Sales</th>
                  <th style={{ ...S.th, textAlign: "right" }}>Growth</th>
                </tr>
              </thead>
              <tbody>
                {monthlyTrends.length === 0 ? (
                  <tr><td colSpan={3} style={{ ...S.td, textAlign: "center", padding: 28, color: C.slate400 }}>No data</td></tr>
                ) : monthlyTrends.map((r, i) => {
                  const isPos = r.growth_percent > 0
                  const isNeg = r.growth_percent < 0
                  return (
                    <tr key={i} style={{ background: i % 2 === 0 ? C.white : C.indigoBg }}>
                      <td style={{ ...S.td, fontWeight: 500, color: C.slate900 }}>{r.month}</td>
                      <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", fontWeight: 600, color: C.indigo }}>
                        {fmtShort(r.sales)}
                      </td>
                      <td style={{ ...S.td, textAlign: "right" }}>
                        <span style={{
                          display: "inline-flex", alignItems: "center", gap: 3,
                          color: isPos ? C.emerald : isNeg ? C.rose : C.slate400,
                          fontWeight: 700, fontSize: 12,
                        }}>
                          {isPos ? <ArrowUpRight size={11} /> : isNeg ? <TrendingDown size={11} /> : <Minus size={11} />}
                          {r.growth_percent.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div style={{ ...S.card, overflow: "hidden" }}>
          <div style={{ padding: "14px 16px 12px", borderBottom: `1px solid ${C.border}`, background: C.indigoBg }}>
            <p style={S.sectionTitle}>Top Products</p>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...S.th, width: 36 }}>#</th>
                <th style={S.th}>Product</th>
                <th style={{ ...S.th, textAlign: "right" }}>Sales</th>
                <th style={{ ...S.th, textAlign: "right" }}>Share</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.length === 0 ? (
                <tr><td colSpan={4} style={{ ...S.td, textAlign: "center", padding: 28, color: C.slate400 }}>No data</td></tr>
              ) : topProducts.map((p, i) => {
                const share = totalProducts > 0 ? ((p.sales / totalProducts) * 100).toFixed(1) : "0.0"
                return (
                  <tr key={i} style={{ background: i % 2 === 0 ? C.white : C.indigoBg }}>
                    <td style={{ ...S.td, textAlign: "center" }}><Rank rank={i + 1} /></td>
                    <td style={{ ...S.td, fontWeight: 600, color: C.slate900 }}>{p.product}</td>
                    <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", color: C.indigo, fontWeight: 700 }}>
                      {fmtShort(p.sales)}
                    </td>
                    <td style={{ ...S.td, textAlign: "right" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                        <span style={{ fontSize: 11, color: C.slate400, fontWeight: 600 }}>{share}%</span>
                        <div style={{ width: 44, height: 4, borderRadius: 2, background: C.indigoBg2 }}>
                          <div style={{ width: `${share}%`, height: "100%", borderRadius: 2, background: C.indigo }} />
                        </div>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Beat Performance */}
        <div style={{ ...S.card, overflow: "hidden" }}>
          <div style={{ padding: "14px 16px 12px", borderBottom: `1px solid ${C.border}`, background: C.indigoBg }}>
            <p style={S.sectionTitle}>Beat Performance</p>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...S.th, width: 36 }}>#</th>
                <th style={S.th}>Beat</th>
                <th style={{ ...S.th, textAlign: "right" }}>Sales</th>
                <th style={{ ...S.th, textAlign: "right" }}>Share</th>
              </tr>
            </thead>
            <tbody>
              {beatTrends.length === 0 ? (
                <tr><td colSpan={4} style={{ ...S.td, textAlign: "center", padding: 28, color: C.slate400 }}>No data</td></tr>
              ) : beatTrends.map((b, i) => {
                const share = totalBeats > 0 ? ((b.sales / totalBeats) * 100).toFixed(1) : "0.0"
                return (
                  <tr key={i} style={{ background: i % 2 === 0 ? C.white : C.indigoBg }}>
                    <td style={{ ...S.td, textAlign: "center" }}><Rank rank={i + 1} /></td>
                    <td style={{ ...S.td, fontWeight: 600, color: C.slate900 }}>{b.beat}</td>
                    <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", color: C.emerald, fontWeight: 700 }}>
                      {fmtShort(b.sales)}
                    </td>
                    <td style={{ ...S.td, textAlign: "right" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                        <span style={{ fontSize: 11, color: C.slate400, fontWeight: 600 }}>{share}%</span>
                        <div style={{ width: 44, height: 4, borderRadius: 2, background: "#d1fae5" }}>
                          <div style={{ width: `${share}%`, height: "100%", borderRadius: 2, background: C.emerald }} />
                        </div>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── FULL MONTHLY TABLE ── */}
      <div style={{ ...S.card, overflow: "hidden" }}>
        <div style={{
          padding: "14px 20px 12px",
          borderBottom: `1px solid ${C.border}`,
          background: C.indigoBg,
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <p style={S.sectionTitle}>Full Monthly Forecast Table</p>
          <span style={{
            fontSize: 11, fontWeight: 700, color: C.white,
            background: C.indigo, borderRadius: 20, padding: "2px 10px",
          }}>
            {monthlyTrends.length} months
          </span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Month", "Actual Sales", "Forecast Sales", "Variance", "Variance %", "Growth %"].map((h, i) => (
                  <th key={h} style={{ ...S.th, textAlign: i === 0 ? "left" : "right" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {monthlyTrends.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ ...S.td, textAlign: "center", padding: 40, color: C.slate400 }}>
                    No data available
                  </td>
                </tr>
              ) : monthlyTrends.map((r, i) => {
                const variance    = r.sales - r.forecast_sales
                const variancePct = r.forecast_sales !== 0
                  ? ((variance / r.forecast_sales) * 100).toFixed(1) : "—"
                const isPos = r.growth_percent > 0
                const isNeg = r.growth_percent < 0
                const vPos  = variance >= 0
                return (
                  <tr
                    key={i}
                    style={{ background: i % 2 === 0 ? C.white : C.indigoBg, transition: "background 0.12s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = C.indigoBg2)}
                    onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? C.white : C.indigoBg)}
                  >
                    <td style={{ ...S.td, fontWeight: 600, color: C.slate900 }}>{r.month}</td>
                    <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", color: C.indigo, fontWeight: 700 }}>
                      {fmt(r.sales)}
                    </td>
                    <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", color: C.emerald, fontWeight: 600 }}>
                      {fmt(r.forecast_sales)}
                    </td>
                    <td style={{ ...S.td, textAlign: "right", fontVariantNumeric: "tabular-nums", color: vPos ? C.emerald : C.rose, fontWeight: 700 }}>
                      {vPos ? "+" : ""}{fmtShort(variance)}
                    </td>
                    <td style={{ ...S.td, textAlign: "right", color: vPos ? C.emerald : C.rose, fontWeight: 600 }}>
                      {variancePct !== "—" ? `${vPos ? "+" : ""}${variancePct}%` : "—"}
                    </td>
                    <td style={{ ...S.td, textAlign: "right" }}>
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: 4,
                        color: isPos ? C.emerald : isNeg ? C.rose : C.slate400,
                        fontWeight: 700, fontSize: 12,
                        background: isPos ? "#ecfdf5" : isNeg ? "#fff1f2" : "#f8fafc",
                        border: `1px solid ${isPos ? "#a7f3d0" : isNeg ? "#fecdd3" : C.border}`,
                        borderRadius: 6, padding: "2px 8px",
                      }}>
                        {isPos ? <ArrowUpRight size={11} /> : isNeg ? <TrendingDown size={11} /> : <Minus size={11} />}
                        {r.growth_percent.toFixed(2)}%
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── LOADING OVERLAY ── */}
      {loading && (
        <div style={{
          position: "fixed", inset: 0,
          background: "rgba(255,255,255,0.8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 100, backdropFilter: "blur(4px)",
        }}>
          <div style={{ textAlign: "center" }}>
            <div style={{
              width: 40, height: 40, borderRadius: "50%",
              border: `2px solid ${C.indigoBg3}`,
              borderTopColor: C.indigo,
              animation: "spin 0.8s linear infinite",
              margin: "0 auto 12px",
            }} />
            <p style={{ color: C.slate400, fontSize: 13, fontWeight: 500 }}>Loading report…</p>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}