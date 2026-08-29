// import React, { useEffect, useState } from "react";
// import {
//   BarChart, Bar, PieChart, Pie, Cell,
//   XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
// } from "recharts";
// import {
//   Users, IndianRupee, Star, Download, Search,
//   ShoppingCart, Filter, X, ChevronDown, BarChart2,
//   AlertCircle, TrendingUp,
// } from "lucide-react";
// import { api } from "../../lib/api";

// interface VendorPerformanceRow {
//   vendor_name: string;
//   vendor_code: string;
//   gst_number: string;
//   products_supplied: number;
//   total_orders: number;
//   purchase_value: number;
//   outstanding_amount: number;
//   lead_time_days: number;
//   credit_days: number;
//   preferred_vendor: boolean;
//   rating: string;
// }

// interface Summary {
//   total_vendors: number;
//   active_vendors: number;
//   preferred_vendors: number;
//   total_purchase_value: number;
//   total_outstanding_amount: number;
// }

// const INDIGO = "#4f46e5";
// const GREEN  = "#16a34a";
// const RED    = "#dc2626";
// const BLUE   = "#2563eb";
// const AMBER  = "#d97706";
// const TEAL   = "#0d9488";
// const PURPLE = "#9333ea";

// const PIE_COLORS = [GREEN, BLUE, AMBER, RED];

// const RATING_COLORS: Record<string, string> = {
//   Excellent : GREEN,
//   Good      : BLUE,
//   Average   : AMBER,
//   Poor      : RED,
// };

// const CustomTooltip = ({ active, payload, label }: any) => {
//   if (active && payload && payload.length) {
//     return (
//       <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
//         {label && <p className="font-semibold text-gray-700 mb-1">{label}</p>}
//         {payload.map((entry: any, i: number) => (
//           <p key={i} style={{ color: entry.color }} className="font-medium">
//             {entry.name}:{" "}
//             {["Purchase", "Outstanding", "Value", "₹"].some((k) => entry.name?.includes(k))
//               ? `₹${Number(entry.value).toFixed(2)}`
//               : entry.value}
//           </p>
//         ))}
//       </div>
//     );
//   }
//   return null;
// };

// const ChartCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
//   <div className="bg-white rounded-xl shadow p-4">
//     <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">{title}</h3>
//     {children}
//   </div>
// );

// const RatingBadge = ({ rating }: { rating: string }) => {
//   const color =
//     rating === "Excellent" ? "bg-green-100 text-green-700"
//     : rating === "Good"    ? "bg-blue-100 text-blue-700"
//     : rating === "Average" ? "bg-yellow-100 text-yellow-700"
//     : "bg-red-100 text-red-700";
//   return (
//     <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${color}`}>
//       {rating || "—"}
//     </span>
//   );
// };

// const VendorPerformanceReport = () => {
//   const [rows, setRows]       = useState<VendorPerformanceRow[]>([]);
//   const [summary, setSummary] = useState<Summary | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [search, setSearch]   = useState("");
//   const [showFilters, setShowFilters] = useState(false);
//   const [showCharts, setShowCharts]   = useState(true);

//   // Filters
//   const [ratingFilter, setRatingFilter]     = useState("ALL");
//   const [preferredFilter, setPreferredFilter] = useState("ALL");

//   const fetchReport = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/reports/vendor-performance");
//       setRows(res.data.rows || []);
//       setSummary(res.data.summary);
//     } catch (err) {
//       console.error("Vendor Performance Report Error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { fetchReport(); }, []);

//   // ── Derived options ──────────────────────────────────────────
//   const uniqueRatings = ["ALL", ...Array.from(new Set(rows.map((r) => r.rating).filter(Boolean))).sort()];

//   // ── Filtered rows ────────────────────────────────────────────
//   const filteredRows = rows.filter((r) => {
//     const matchSearch    = r.vendor_name?.toLowerCase().includes(search.toLowerCase());
//     const matchRating    = ratingFilter === "ALL" ? true : r.rating === ratingFilter;
//     const matchPreferred =
//       preferredFilter === "ALL"    ? true
//       : preferredFilter === "YES"  ? r.preferred_vendor === true
//       : r.preferred_vendor === false;
//     return matchSearch && matchRating && matchPreferred;
//   });

//   // ── Filtered summary ─────────────────────────────────────────
//   const filteredSummary = {
//     total_vendors          : filteredRows.length,
//     active_vendors         : filteredRows.filter((r) => r.total_orders > 0).length,
//     preferred_vendors      : filteredRows.filter((r) => r.preferred_vendor).length,
//     total_purchase_value   : filteredRows.reduce((s, r) => s + (r.purchase_value || 0), 0),
//     total_outstanding      : filteredRows.reduce((s, r) => s + (r.outstanding_amount || 0), 0),
//   };

//   // ── Chart data ───────────────────────────────────────────────

//   // 1. Top 7 vendors by purchase value
//   const topByValue = [...filteredRows]
//     .sort((a, b) => b.purchase_value - a.purchase_value)
//     .slice(0, 7)
//     .map((r) => ({
//       name  : r.vendor_name?.length > 16 ? r.vendor_name.slice(0, 14) + "…" : r.vendor_name,
//       value : r.purchase_value,
//     }));

//   // 2. Top 7 vendors by total orders
//   const topByOrders = [...filteredRows]
//     .sort((a, b) => b.total_orders - a.total_orders)
//     .slice(0, 7)
//     .map((r) => ({
//       name  : r.vendor_name?.length > 16 ? r.vendor_name.slice(0, 14) + "…" : r.vendor_name,
//       orders: r.total_orders,
//     }));

//   // 3. Rating distribution — pie
//   const ratingDistMap: Record<string, number> = {};
//   filteredRows.forEach((r) => {
//     const key = r.rating || "Unknown";
//     ratingDistMap[key] = (ratingDistMap[key] || 0) + 1;
//   });
//   const ratingDist = Object.entries(ratingDistMap).map(([name, value]) => ({ name, value }));

//   // 4. Outstanding amount by vendor (top 7)
//   const topOutstanding = [...filteredRows]
//     .filter((r) => r.outstanding_amount > 0)
//     .sort((a, b) => b.outstanding_amount - a.outstanding_amount)
//     .slice(0, 7)
//     .map((r) => ({
//       name       : r.vendor_name?.length > 16 ? r.vendor_name.slice(0, 14) + "…" : r.vendor_name,
//       outstanding: r.outstanding_amount,
//     }));

//   // ────────────────────────────────────────────────────────────

//   const hasActiveFilters = ratingFilter !== "ALL" || preferredFilter !== "ALL";

//   const clearFilters = () => {
//     setRatingFilter("ALL");
//     setPreferredFilter("ALL");
//   };

//   const exportCSV = () => {
//     const headers = [
//       "Vendor Name", "Vendor Code", "GST Number", "Products Supplied",
//       "Total Orders", "Purchase Value", "Outstanding Amount",
//       "Lead Time (Days)", "Credit Days", "Preferred", "Rating",
//     ];
//     const csvRows = filteredRows.map((r) => [
//       r.vendor_name, r.vendor_code, r.gst_number, r.products_supplied,
//       r.total_orders, r.purchase_value, r.outstanding_amount,
//       r.lead_time_days, r.credit_days,
//       r.preferred_vendor ? "Yes" : "No", r.rating,
//     ]);
//     const csvContent = [headers.join(","), ...csvRows.map((e) => e.join(","))].join("\n");
//     const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//     const link = document.createElement("a");
//     link.href = URL.createObjectURL(blob);
//     link.download = "vendor_performance_report.csv";
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <div className="p-4 bg-gray-100 min-h-screen">

//       {/* ── HEADER ── */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800">Vendor Performance Report</h1>
//           <p className="text-sm text-gray-500">Vendor analytics dashboard</p>
//         </div>
//         <div className="flex gap-2">
//           <button
//             onClick={() => setShowCharts(!showCharts)}
//             className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition ${
//               showCharts
//                 ? "bg-indigo-600 text-white border-indigo-600"
//                 : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
//             }`}
//           >
//             <BarChart2 size={16} />
//             {showCharts ? "Hide Charts" : "Show Charts"}
//           </button>
//           <button
//             onClick={exportCSV}
//             className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
//           >
//             <Download size={18} />
//             Export CSV
//           </button>
//         </div>
//       </div>

//       {/* ── KPI CARDS ── */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-5">
//         <div className="bg-white rounded-xl shadow p-4">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-gray-500">Total Vendors</p>
//               <h2 className="text-2xl font-bold">{filteredSummary.total_vendors}</h2>
//             </div>
//             <Users className="text-indigo-600" size={22} />
//           </div>
//         </div>
//         <div className="bg-white rounded-xl shadow p-4">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-gray-500">Active Vendors</p>
//               <h2 className="text-2xl font-bold">{filteredSummary.active_vendors}</h2>
//             </div>
//             <TrendingUp className="text-green-600" size={22} />
//           </div>
//         </div>
//         <div className="bg-white rounded-xl shadow p-4">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-gray-500">Preferred Vendors</p>
//               <h2 className="text-2xl font-bold">{filteredSummary.preferred_vendors}</h2>
//             </div>
//             <Star className="text-amber-500" size={22} />
//           </div>
//         </div>
//         <div className="bg-white rounded-xl shadow p-4">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-gray-500">Purchase Value</p>
//               <h2 className="text-2xl font-bold">₹{filteredSummary.total_purchase_value.toFixed(0)}</h2>
//             </div>
//             <IndianRupee className="text-blue-600" size={22} />
//           </div>
//         </div>
//         <div className="bg-white rounded-xl shadow p-4">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-gray-500">Outstanding Amount</p>
//               <h2 className="text-2xl font-bold">₹{filteredSummary.total_outstanding.toFixed(0)}</h2>
//             </div>
//             <AlertCircle className="text-red-500" size={22} />
//           </div>
//         </div>
//       </div>

//       {/* ── CHARTS ── */}
//       {showCharts && (
//         <div className="mb-5 space-y-4">

//           {/* Row 1: Top by purchase value + top by orders */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {topByValue.length > 0 && (
//               <ChartCard title="Top Vendors by Purchase Value">
//                 <ResponsiveContainer width="100%" height={220}>
//                   <BarChart data={topByValue} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                     <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
//                     <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={90} />
//                     <Tooltip content={<CustomTooltip />} />
//                     <Bar dataKey="value" name="Purchase Value ₹" fill={INDIGO} radius={[0, 4, 4, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </ChartCard>
//             )}
//             {topByOrders.length > 0 && (
//               <ChartCard title="Top Vendors by Total Orders">
//                 <ResponsiveContainer width="100%" height={220}>
//                   <BarChart data={topByOrders} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                     <XAxis type="number" tick={{ fontSize: 10 }} />
//                     <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={90} />
//                     <Tooltip content={<CustomTooltip />} />
//                     <Bar dataKey="orders" name="Orders" fill={TEAL} radius={[0, 4, 4, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </ChartCard>
//             )}
//           </div>

//           {/* Row 2: Rating distribution + outstanding by vendor */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {ratingDist.length > 0 && (
//               <ChartCard title="Vendor Rating Distribution">
//                 <ResponsiveContainer width="100%" height={220}>
//                   <PieChart>
//                     <Pie
//                       data={ratingDist}
//                       dataKey="value"
//                       nameKey="name"
//                       cx="50%"
//                       cy="50%"
//                       outerRadius={80}
//                       label={({ name, value }) => `${name}: ${value}`}
//                     >
//                       {ratingDist.map((entry, i) => (
//                         <Cell key={i} fill={RATING_COLORS[entry.name] || PIE_COLORS[i % PIE_COLORS.length]} />
//                       ))}
//                     </Pie>
//                     <Tooltip />
//                     <Legend />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </ChartCard>
//             )}
//             {topOutstanding.length > 0 && (
//               <ChartCard title="Outstanding Amount by Vendor">
//                 <ResponsiveContainer width="100%" height={220}>
//                   <BarChart data={topOutstanding} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                     <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
//                     <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={90} />
//                     <Tooltip content={<CustomTooltip />} />
//                     <Bar dataKey="outstanding" name="Outstanding ₹" fill={RED} radius={[0, 4, 4, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </ChartCard>
//             )}
//           </div>

//         </div>
//       )}

//       {/* ── SEARCH + FILTERS ── */}
//       <div className="bg-white rounded-xl shadow p-4 mb-5">
//         <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
//           <div className="relative w-full md:w-80">
//             <Search size={18} className="absolute left-3 top-3 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search vendor..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>
//           <div className="flex items-center gap-2">
//             {hasActiveFilters && (
//               <button
//                 onClick={clearFilters}
//                 className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 px-3 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition"
//               >
//                 <X size={14} /> Clear Filters
//               </button>
//             )}
//             <button
//               onClick={() => setShowFilters(!showFilters)}
//               className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition ${
//                 showFilters || hasActiveFilters
//                   ? "bg-indigo-600 text-white border-indigo-600"
//                   : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
//               }`}
//             >
//               <Filter size={15} />
//               Filters
//               {hasActiveFilters && (
//                 <span className="bg-white text-indigo-600 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">✓</span>
//               )}
//               <ChevronDown size={14} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
//             </button>
//           </div>
//         </div>

//         {showFilters && (
//           <div className="mt-4 pt-4 border-t border-gray-100">
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               <div>
//                 <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Rating</label>
//                 <select
//                   value={ratingFilter}
//                   onChange={(e) => setRatingFilter(e.target.value)}
//                   className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
//                 >
//                   {uniqueRatings.map((r) => (
//                     <option key={r} value={r}>{r === "ALL" ? "All Ratings" : r}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Preferred Vendor</label>
//                 <select
//                   value={preferredFilter}
//                   onChange={(e) => setPreferredFilter(e.target.value)}
//                   className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
//                 >
//                   <option value="ALL">All Vendors</option>
//                   <option value="YES">Preferred Only</option>
//                   <option value="NO">Non-Preferred Only</option>
//                 </select>
//               </div>
//             </div>

//             {hasActiveFilters && (
//               <div className="flex flex-wrap gap-2 mt-3">
//                 {ratingFilter !== "ALL" && (
//                   <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
//                     Rating: {ratingFilter}
//                     <button onClick={() => setRatingFilter("ALL")}><X size={10} /></button>
//                   </span>
//                 )}
//                 {preferredFilter !== "ALL" && (
//                   <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
//                     Preferred: {preferredFilter}
//                     <button onClick={() => setPreferredFilter("ALL")}><X size={10} /></button>
//                   </span>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* ── RESULT COUNT ── */}
//       <div className="mb-2 text-sm text-gray-500 px-1">
//         Showing <span className="font-semibold text-gray-700">{filteredRows.length}</span> of{" "}
//         <span className="font-semibold text-gray-700">{rows.length}</span> vendors
//       </div>

//       {/* ── TABLE ── */}
//       <div className="bg-white rounded-xl shadow overflow-auto">
//         <table className="w-full text-sm">
//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="p-3 text-left">Vendor</th>
//               <th className="p-3 text-left">Code</th>
//               <th className="p-3 text-left">GST Number</th>
//               <th className="p-3 text-right">Products</th>
//               <th className="p-3 text-right">Orders</th>
//               <th className="p-3 text-right">Purchase Value</th>
//               <th className="p-3 text-right">Outstanding</th>
//               <th className="p-3 text-right">Lead Time</th>
//               <th className="p-3 text-right">Credit Days</th>
//               <th className="p-3 text-center">Preferred</th>
//               <th className="p-3 text-center">Rating</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               <tr>
//                 <td colSpan={11} className="text-center p-5 text-gray-400">
//                   <div className="flex items-center justify-center gap-2">
//                     <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//                     Loading...
//                   </div>
//                 </td>
//               </tr>
//             ) : filteredRows.length === 0 ? (
//               <tr>
//                 <td colSpan={11} className="text-center p-10 text-gray-400">
//                   <Users size={32} className="mx-auto mb-2 opacity-30" />
//                   No vendor records found
//                 </td>
//               </tr>
//             ) : (
//               filteredRows.map((row, index) => (
//                 <tr key={index} className="border-b hover:bg-gray-50">
//                   <td className="p-3 font-medium text-gray-800">{row.vendor_name}</td>
//                   <td className="p-3 text-xs font-mono text-gray-600">{row.vendor_code || "—"}</td>
//                   <td className="p-3 text-xs font-mono text-gray-600">{row.gst_number || "—"}</td>
//                   <td className="p-3 text-right">{row.products_supplied}</td>
//                   <td className="p-3 text-right">{row.total_orders}</td>
//                   <td className="p-3 text-right text-green-700 font-semibold">
//                     ₹{(row.purchase_value || 0).toFixed(2)}
//                   </td>
//                   <td className="p-3 text-right text-red-600 font-semibold">
//                     ₹{(row.outstanding_amount || 0).toFixed(2)}
//                   </td>
//                   <td className="p-3 text-right">{row.lead_time_days ?? "—"} d</td>
//                   <td className="p-3 text-right">{row.credit_days ?? "—"} d</td>
//                   <td className="p-3 text-center">
//                     {row.preferred_vendor ? (
//                       <span className="inline-flex items-center gap-1 text-amber-600 font-semibold text-xs">
//                         <Star size={12} fill="currentColor" /> Yes
//                       </span>
//                     ) : (
//                       <span className="text-gray-400 text-xs">No</span>
//                     )}
//                   </td>
//                   <td className="p-3 text-center">
//                     <RatingBadge rating={row.rating} />
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//           {filteredRows.length > 0 && (
//             <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200">
//               <tr>
//                 <td className="p-3" colSpan={5}>
//                   Totals ({filteredRows.length} vendors · {filteredSummary.active_vendors} active · {filteredSummary.preferred_vendors} preferred)
//                 </td>
//                 <td className="p-3 text-right text-green-700">
//                   ₹{filteredSummary.total_purchase_value.toFixed(2)}
//                 </td>
//                 <td className="p-3 text-right text-red-700">
//                   ₹{filteredSummary.total_outstanding.toFixed(2)}
//                 </td>
//                 <td colSpan={4} />
//               </tr>
//             </tfoot>
//           )}
//         </table>
//       </div>

//     </div>
//   );
// };

// export default VendorPerformanceReport;



// v2 

import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import {
  Users, IndianRupee, Star, Download, Search,
  Filter, X, ChevronDown, BarChart2,
  AlertCircle, TrendingUp, Clock,
} from "lucide-react";
import { api } from "../../lib/api";

interface VendorPerformanceRow {
  vendor_name: string;
  vendor_code: string;
  gst_number: string;
  products_supplied: number;
  total_orders: number;
  purchase_value: number;
  outstanding_amount: number;
  lead_time_days: number;
  credit_days: number;
  preferred_vendor: boolean;
  rating: string;
}

interface Summary {
  total_vendors: number;
  active_vendors: number;
  preferred_vendors: number;
  total_purchase_value: number;
  total_outstanding_amount: number;
}

const INDIGO = "#4f46e5";
const GREEN  = "#16a34a";
const RED    = "#dc2626";
const BLUE   = "#2563eb";
const AMBER  = "#d97706";
const TEAL   = "#0d9488";
const PURPLE = "#9333ea";

const PIE_COLORS = [GREEN, BLUE, AMBER, RED];

const RATING_COLORS: Record<string, string> = {
  Excellent : GREEN,
  Good      : BLUE,
  Average   : AMBER,
  Poor      : RED,
};

// default date range: first day of current month → today
function defaultFromDate() {
  const d = new Date();
  d.setDate(1);
  return d.toISOString().slice(0, 10);
}
function defaultToDate() {
  return new Date().toISOString().slice(0, 10);
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
        {label && <p className="font-semibold text-gray-700 mb-1">{label}</p>}
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color }} className="font-medium">
            {entry.name}:{" "}
            {["Purchase", "Outstanding", "Value", "₹"].some((k) => entry.name?.includes(k))
              ? `₹${Number(entry.value).toFixed(2)}`
              : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const ChartCard = ({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) => (
  <div className="bg-white rounded-xl shadow p-4">
    <h3 className="text-sm font-semibold text-gray-600 mb-1 uppercase tracking-wide">{title}</h3>
    {subtitle && <p className="text-xs text-gray-400 mb-3">{subtitle}</p>}
    {children}
  </div>
);

const RatingBadge = ({ rating }: { rating: string }) => {
  const color =
    rating === "Excellent" ? "bg-green-100 text-green-700"
    : rating === "Good"    ? "bg-blue-100 text-blue-700"
    : rating === "Average" ? "bg-yellow-100 text-yellow-700"
    : "bg-red-100 text-red-700";
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${color}`}>
      {rating || "—"}
    </span>
  );
};

// small (i) tooltip, click to open — used on the date filter fields
const InfoTooltip = ({ text }: { text: string }) => {
  const [open, setOpen] = useState(false);
  const ref = React.useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  return (
    <span className="relative inline-block" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Field help"
        className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full
                   bg-indigo-100 text-indigo-600 text-[10px] font-bold leading-none
                   hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 align-middle"
      >
        i
      </button>
      {open && (
        <div className="absolute z-20 top-6 left-0 w-56 bg-gray-900 text-white text-xs rounded-lg shadow-lg p-3 leading-relaxed">
          {text}
          <div className="absolute -top-1 left-2 w-2 h-2 bg-gray-900 rotate-45" />
        </div>
      )}
    </span>
  );
};

const VendorPerformanceReport = () => {
  const [rows, setRows]       = useState<VendorPerformanceRow[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [search, setSearch]   = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showCharts, setShowCharts]   = useState(true);

  // Date range filters (sent to the API)
  const [fromDate, setFromDate] = useState(defaultFromDate());
  const [toDate, setToDate]     = useState(defaultToDate());
  const [dateError, setDateError] = useState("");

  // Table-level filters
  const [ratingFilter, setRatingFilter]     = useState("ALL");
  const [preferredFilter, setPreferredFilter] = useState("ALL");

  const validateDates = (from: string, to: string) => {
    if (from && to && new Date(to) < new Date(from)) {
      return "'To Date' can't be before 'From Date'";
    }
    return "";
  };

  const fetchReport = async () => {
    const msg = validateDates(fromDate, toDate);
    setDateError(msg);
    if (msg) return;

    try {
      setLoading(true);
      setErrorMessage(null);
      const res = await api.get("/reports/vendor-performance", {
        params: { from_date: fromDate, to_date: toDate },
      });
      setRows(res.data.rows || []);
      setSummary(res.data.summary);
    } catch (err) {
      console.error("Vendor Performance Report Error:", err);
      setErrorMessage("Failed to load vendor performance report.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  // ── Derived options ──────────────────────────────────────────
  const uniqueRatings = ["ALL", ...Array.from(new Set(rows.map((r) => r.rating).filter(Boolean))).sort()];

  // ── Filtered rows ────────────────────────────────────────────
  const filteredRows = rows.filter((r) => {
    const matchSearch    = r.vendor_name?.toLowerCase().includes(search.toLowerCase());
    const matchRating    = ratingFilter === "ALL" ? true : r.rating === ratingFilter;
    const matchPreferred =
      preferredFilter === "ALL"    ? true
      : preferredFilter === "YES"  ? r.preferred_vendor === true
      : r.preferred_vendor === false;
    return matchSearch && matchRating && matchPreferred;
  });

  // ── Filtered summary ─────────────────────────────────────────
  const filteredSummary = {
    total_vendors          : filteredRows.length,
    active_vendors         : filteredRows.filter((r) => r.total_orders > 0).length,
    preferred_vendors      : filteredRows.filter((r) => r.preferred_vendor).length,
    total_purchase_value   : filteredRows.reduce((s, r) => s + (r.purchase_value || 0), 0),
    total_outstanding      : filteredRows.reduce((s, r) => s + (r.outstanding_amount || 0), 0),
  };

  // ── Chart data ───────────────────────────────────────────────

  // 1. Top 7 vendors by purchase value
  const topByValue = [...filteredRows]
    .sort((a, b) => b.purchase_value - a.purchase_value)
    .slice(0, 7)
    .map((r) => ({
      name  : r.vendor_name?.length > 16 ? r.vendor_name.slice(0, 14) + "…" : r.vendor_name,
      value : r.purchase_value,
    }));

  // 2. Top 7 vendors by total orders
  const topByOrders = [...filteredRows]
    .sort((a, b) => b.total_orders - a.total_orders)
    .slice(0, 7)
    .map((r) => ({
      name  : r.vendor_name?.length > 16 ? r.vendor_name.slice(0, 14) + "…" : r.vendor_name,
      orders: r.total_orders,
    }));

  // 3. Rating distribution — pie
  const ratingDistMap: Record<string, number> = {};
  filteredRows.forEach((r) => {
    const key = r.rating || "Unknown";
    ratingDistMap[key] = (ratingDistMap[key] || 0) + 1;
  });
  const ratingDist = Object.entries(ratingDistMap).map(([name, value]) => ({ name, value }));

  // 4. Outstanding amount by vendor (top 7)
  const topOutstanding = [...filteredRows]
    .filter((r) => r.outstanding_amount > 0)
    .sort((a, b) => b.outstanding_amount - a.outstanding_amount)
    .slice(0, 7)
    .map((r) => ({
      name       : r.vendor_name?.length > 16 ? r.vendor_name.slice(0, 14) + "…" : r.vendor_name,
      outstanding: r.outstanding_amount,
    }));

  // 5. Preferred vs Non-Preferred split — pie
  const preferredSplit = [
    { name: "Preferred", value: filteredRows.filter((r) => r.preferred_vendor).length },
    { name: "Non-Preferred", value: filteredRows.filter((r) => !r.preferred_vendor).length },
  ].filter((s) => s.value > 0);

  // 6. Average lead time by rating group
  const leadTimeByRatingMap: Record<string, { total: number; count: number }> = {};
  filteredRows.forEach((r) => {
    const key = r.rating || "Unknown";
    if (!leadTimeByRatingMap[key]) leadTimeByRatingMap[key] = { total: 0, count: 0 };
    leadTimeByRatingMap[key].total += Number(r.lead_time_days || 0);
    leadTimeByRatingMap[key].count += 1;
  });
  const leadTimeByRating = Object.entries(leadTimeByRatingMap).map(([rating, v]) => ({
    rating,
    avg_lead_time: v.count ? Math.round((v.total / v.count) * 10) / 10 : 0,
  }));

  // ────────────────────────────────────────────────────────────

  const hasActiveFilters = ratingFilter !== "ALL" || preferredFilter !== "ALL";

  const clearFilters = () => {
    setRatingFilter("ALL");
    setPreferredFilter("ALL");
  };

  const exportCSV = () => {
    const headers = [
      "Vendor Name", "Vendor Code", "GST Number", "Products Supplied",
      "Total Orders", "Purchase Value", "Outstanding Amount",
      "Lead Time (Days)", "Credit Days", "Preferred", "Rating",
    ];
    const csvRows = filteredRows.map((r) => [
      r.vendor_name, r.vendor_code, r.gst_number, r.products_supplied,
      r.total_orders, r.purchase_value, r.outstanding_amount,
      r.lead_time_days, r.credit_days,
      r.preferred_vendor ? "Yes" : "No", r.rating,
    ]);
    const csvContent = [headers.join(","), ...csvRows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "vendor_performance_report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen">

      {/* ── HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Vendor Performance Report</h1>
          <p className="text-sm text-gray-500">Vendor analytics dashboard</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowCharts(!showCharts)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition ${
              showCharts
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
            }`}
          >
            <BarChart2 size={16} />
            {showCharts ? "Hide Charts" : "Show Charts"}
          </button>
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
          >
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </div>

      {/* ── ERROR ── */}
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-2 items-center mb-4">
          <AlertCircle size={18} className="text-red-500" />
          <span className="text-sm text-red-700">{errorMessage}</span>
        </div>
      )}

      {/* ── DATE RANGE + GENERATE ── */}
      <div className="bg-white rounded-xl shadow p-4 flex flex-wrap gap-4 items-end mb-5">
        <div>
          <label className="flex items-center text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
            From Date
            <InfoTooltip text="Start of the period to evaluate vendor performance over. Orders/purchases before this date are excluded." />
          </label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => { setFromDate(e.target.value); setDateError(validateDates(e.target.value, toDate)); }}
            className={`border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
              dateError ? "border-red-400 bg-red-50 focus:ring-red-300" : "focus:ring-indigo-500"
            }`}
          />
        </div>
        <div>
          <label className="flex items-center text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
            To Date
            <InfoTooltip text="End of the period to evaluate vendor performance over. Must be on or after 'From Date'." />
          </label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => { setToDate(e.target.value); setDateError(validateDates(fromDate, e.target.value)); }}
            className={`border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
              dateError ? "border-red-400 bg-red-50 focus:ring-red-300" : "focus:ring-indigo-500"
            }`}
          />
        </div>
        <button
          onClick={fetchReport}
          disabled={loading || !!dateError}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium disabled:opacity-60 flex items-center gap-2"
        >
          {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
          {loading ? "Loading…" : "Generate"}
        </button>
        {dateError && (
          <p className="text-xs text-red-600 flex items-center gap-1 mb-2">
            <AlertCircle size={12} /> {dateError}
          </p>
        )}
      </div>

      {/* ── KPI CARDS ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-5">
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Total Vendors</p>
              <h2 className="text-2xl font-bold">{filteredSummary.total_vendors}</h2>
            </div>
            <Users className="text-indigo-600" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Active Vendors</p>
              <h2 className="text-2xl font-bold">{filteredSummary.active_vendors}</h2>
            </div>
            <TrendingUp className="text-green-600" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Preferred Vendors</p>
              <h2 className="text-2xl font-bold">{filteredSummary.preferred_vendors}</h2>
            </div>
            <Star className="text-amber-500" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Purchase Value</p>
              <h2 className="text-2xl font-bold">₹{filteredSummary.total_purchase_value.toFixed(0)}</h2>
            </div>
            <IndianRupee className="text-blue-600" size={22} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Outstanding Amount</p>
              <h2 className="text-2xl font-bold">₹{filteredSummary.total_outstanding.toFixed(0)}</h2>
            </div>
            <AlertCircle className="text-red-500" size={22} />
          </div>
        </div>
      </div>

      {/* ── CHARTS ── */}
      {showCharts && (
        <div className="mb-5 space-y-4">

          {/* Row 1: Top by purchase value + top by orders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topByValue.length > 0 && (
              <ChartCard title="Top Vendors by Purchase Value" subtitle="Highest spend vendors in the selected period">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={topByValue} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={90} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" name="Purchase Value ₹" fill={INDIGO} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}
            {topByOrders.length > 0 && (
              <ChartCard title="Top Vendors by Total Orders" subtitle="Most frequently ordered-from vendors">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={topByOrders} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={90} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="orders" name="Orders" fill={TEAL} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}
          </div>

          {/* Row 2: Rating distribution + outstanding by vendor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ratingDist.length > 0 && (
              <ChartCard title="Vendor Rating Distribution" subtitle="Count of vendors per rating tier">
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={ratingDist}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {ratingDist.map((entry, i) => (
                        <Cell key={i} fill={RATING_COLORS[entry.name] || PIE_COLORS[i % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            )}
            {topOutstanding.length > 0 && (
              <ChartCard title="Outstanding Amount by Vendor" subtitle="Vendors with the highest unpaid balances">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={topOutstanding} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={90} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="outstanding" name="Outstanding ₹" fill={RED} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}
          </div>

          {/* Row 3: Preferred split + avg lead time by rating */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {preferredSplit.length > 0 && (
              <ChartCard title="Preferred vs Non-Preferred Split" subtitle="Share of vendors marked as preferred">
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={preferredSplit}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={3}
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      <Cell fill={AMBER} />
                      <Cell fill="#cbd5e1" />
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            )}
            {leadTimeByRating.length > 0 && (
              <ChartCard title="Average Lead Time by Rating" subtitle="Days to fulfil an order, grouped by rating tier">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={leadTimeByRating} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="rating" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 10 }} label={{ value: "Days", angle: -90, position: "insideLeft", fontSize: 10 }} />
                    <Tooltip />
                    <Bar dataKey="avg_lead_time" name="Avg Lead Time (days)" radius={[4, 4, 0, 0]}>
                      {leadTimeByRating.map((entry, i) => (
                        <Cell key={i} fill={RATING_COLORS[entry.rating] || PURPLE} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}
          </div>

        </div>
      )}

      {/* ── SEARCH + FILTERS ── */}
      <div className="bg-white rounded-xl shadow p-4 mb-5">
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search vendor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 px-3 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition"
              >
                <X size={14} /> Clear Filters
              </button>
            )}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition ${
                showFilters || hasActiveFilters
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
              }`}
            >
              <Filter size={15} />
              Filters
              {hasActiveFilters && (
                <span className="bg-white text-indigo-600 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">✓</span>
              )}
              <ChevronDown size={14} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Rating</label>
                <select
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  {uniqueRatings.map((r) => (
                    <option key={r} value={r}>{r === "ALL" ? "All Ratings" : r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Preferred Vendor</label>
                <select
                  value={preferredFilter}
                  onChange={(e) => setPreferredFilter(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="ALL">All Vendors</option>
                  <option value="YES">Preferred Only</option>
                  <option value="NO">Non-Preferred Only</option>
                </select>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mt-3">
                {ratingFilter !== "ALL" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Rating: {ratingFilter}
                    <button onClick={() => setRatingFilter("ALL")}><X size={10} /></button>
                  </span>
                )}
                {preferredFilter !== "ALL" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Preferred: {preferredFilter}
                    <button onClick={() => setPreferredFilter("ALL")}><X size={10} /></button>
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── RESULT COUNT ── */}
      <div className="mb-2 text-sm text-gray-500 px-1">
        Showing <span className="font-semibold text-gray-700">{filteredRows.length}</span> of{" "}
        <span className="font-semibold text-gray-700">{rows.length}</span> vendors
        {fromDate && toDate && (
          <span className="text-gray-400"> · {fromDate} to {toDate}</span>
        )}
      </div>

      {/* ── TABLE ── */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">Vendor</th>
              <th className="p-3 text-left">Code</th>
              <th className="p-3 text-left">GST Number</th>
              <th className="p-3 text-right">Products</th>
              <th className="p-3 text-right">Orders</th>
              <th className="p-3 text-right">Purchase Value</th>
              <th className="p-3 text-right">Outstanding</th>
              <th className="p-3 text-right">Lead Time</th>
              <th className="p-3 text-right">Credit Days</th>
              <th className="p-3 text-center">Preferred</th>
              <th className="p-3 text-center">Rating</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={11} className="text-center p-5 text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    Loading...
                  </div>
                </td>
              </tr>
            ) : filteredRows.length === 0 ? (
              <tr>
                <td colSpan={11} className="text-center p-10 text-gray-400">
                  <Users size={32} className="mx-auto mb-2 opacity-30" />
                  No vendor records found
                </td>
              </tr>
            ) : (
              filteredRows.map((row, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium text-gray-800">{row.vendor_name}</td>
                  <td className="p-3 text-xs font-mono text-gray-600">{row.vendor_code || "—"}</td>
                  <td className="p-3 text-xs font-mono text-gray-600">{row.gst_number || "—"}</td>
                  <td className="p-3 text-right">{row.products_supplied}</td>
                  <td className="p-3 text-right">{row.total_orders}</td>
                  <td className="p-3 text-right text-green-700 font-semibold">
                    ₹{(row.purchase_value || 0).toFixed(2)}
                  </td>
                  <td className="p-3 text-right text-red-600 font-semibold">
                    ₹{(row.outstanding_amount || 0).toFixed(2)}
                  </td>
                  <td className="p-3 text-right">{row.lead_time_days ?? "—"} d</td>
                  <td className="p-3 text-right">{row.credit_days ?? "—"} d</td>
                  <td className="p-3 text-center">
                    {row.preferred_vendor ? (
                      <span className="inline-flex items-center gap-1 text-amber-600 font-semibold text-xs">
                        <Star size={12} fill="currentColor" /> Yes
                      </span>
                    ) : (
                      <span className="text-gray-400 text-xs">No</span>
                    )}
                  </td>
                  <td className="p-3 text-center">
                    <RatingBadge rating={row.rating} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {filteredRows.length > 0 && (
            <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200">
              <tr>
                <td className="p-3" colSpan={5}>
                  Totals ({filteredRows.length} vendors · {filteredSummary.active_vendors} active · {filteredSummary.preferred_vendors} preferred)
                </td>
                <td className="p-3 text-right text-green-700">
                  ₹{filteredSummary.total_purchase_value.toFixed(2)}
                </td>
                <td className="p-3 text-right text-red-700">
                  ₹{filteredSummary.total_outstanding.toFixed(2)}
                </td>
                <td colSpan={4} />
              </tr>
            </tfoot>
          )}
        </table>
      </div>

    </div>
  );
};

export default VendorPerformanceReport;