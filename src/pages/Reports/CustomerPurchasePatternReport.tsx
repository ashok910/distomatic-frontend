// import React, {
//     useEffect,
//     useState
//   } from "react";
  
//   import {
//     Users,
//     ShoppingCart,
//     TrendingUp,
//     AlertTriangle,
//     Search,
//     Download
//   } from "lucide-react";
  
//   import { api } from "../../lib/api";
  
//   interface Row {
  
//     customer_name: string;
  
//     beat_name: string;
  
//     last_order_date: string;
  
//     avg_order_gap: number;
  
//     avg_order_value: number;
  
//     total_orders: number;
  
//     days_since_last_order: number;
  
//     reorder_due: string;
//   }
  
//   interface Summary {
  
//     total_active_customers: number;
  
//     avg_order_gap: number;
  
//     reorder_due_customers: number;
  
//     high_value_customers: number;
//   }
  
//   const CustomerPurchasePatternReport = () => {
  
//     const [rows, setRows] =
//       useState<Row[]>([]);
  
//     const [summary, setSummary] =
//       useState<Summary | null>(null);
  
//     const [loading, setLoading] =
//       useState(false);
  
//     const [search, setSearch] =
//       useState("");
  
//     const fetchReport = async () => {
  
//       try {
  
//         setLoading(true);
  
//         const response = await api.get(
//           "/reports/customer-purchase-pattern-report"
//         );
  
//         setRows(
//           response.data.rows || []
//         );
  
//         setSummary(
//           response.data.summary
//         );
  
//       } catch (error) {
  
//         console.error(error);
  
//       } finally {
  
//         setLoading(false);
//       }
//     };
  
//     useEffect(() => {
  
//       fetchReport();
  
//     }, []);
  
//     const filteredRows = rows.filter(
//       (row) =>
  
//         row.customer_name
//           ?.toLowerCase()
//           .includes(
//             search.toLowerCase()
//           )
  
//         ||
  
//         row.beat_name
//           ?.toLowerCase()
//           .includes(
//             search.toLowerCase()
//           )
//     );
  
//     const exportCSV = () => {
  
//       const headers = [
  
//         "Customer",
  
//         "Beat",
  
//         "Last Order Date",
  
//         "Avg Order Gap",
  
//         "Avg Order Value",
  
//         "Total Orders",
  
//         "Days Since Last Order",
  
//         "Reorder Due"
  
//       ];
  
//       const csvRows =
//         filteredRows.map((row) => [
  
//           row.customer_name,
  
//           row.beat_name,
  
//           row.last_order_date,
  
//           row.avg_order_gap,
  
//           row.avg_order_value,
  
//           row.total_orders,
  
//           row.days_since_last_order,
  
//           row.reorder_due
  
//         ]);
  
//       const csvContent = [
  
//         headers.join(","),
  
//         ...csvRows.map(
//           (e) => e.join(",")
//         )
  
//       ].join("\n");
  
//       const blob = new Blob(
//         [csvContent],
//         {
//           type: "text/csv"
//         }
//       );
  
//       const url =
//         URL.createObjectURL(blob);
  
//       const link =
//         document.createElement("a");
  
//       link.href = url;
  
//       link.download =
//         "CustomerPurchasePattern.csv";
  
//       link.click();
//     };
  
//     return (
  
//       <div className="p-6">
  
//         <div className="flex justify-between items-center mb-6">
  
//           <div>
  
//             <h1 className="text-2xl font-bold">
  
//               Customer Purchase Pattern Report
  
//             </h1>
  
//             <p className="text-gray-500">
  
//               Predict customer reorder behaviour
  
//             </p>
  
//           </div>
  
//           <button
//             onClick={exportCSV}
//             className="
//               bg-indigo-600
//               text-white
//               px-4
//               py-2
//               rounded-lg
//               flex
//               items-center
//               gap-2
//             "
//           >
  
//             <Download size={18} />
  
//             Export CSV
  
//           </button>
  
//         </div>
  
//         {/* KPI CARDS */}
  
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
  
//           <div className="bg-white p-4 rounded-xl shadow">
  
//             <div className="flex justify-between">
  
//               <div>
  
//                 <p>Active Customers</p>
  
//                 <h2 className="text-2xl font-bold">
  
//                   {
//                     summary?.total_active_customers || 0
//                   }
  
//                 </h2>
  
//               </div>
  
//               <Users />
  
//             </div>
  
//           </div>
  
//           <div className="bg-white p-4 rounded-xl shadow">
  
//             <div className="flex justify-between">
  
//               <div>
  
//                 <p>Average Gap</p>
  
//                 <h2 className="text-2xl font-bold">
  
//                   {
//                     summary?.avg_order_gap || 0
//                   } Days
  
//                 </h2>
  
//               </div>
  
//               <ShoppingCart />
  
//             </div>
  
//           </div>
  
//           <div className="bg-white p-4 rounded-xl shadow">
  
//             <div className="flex justify-between">
  
//               <div>
  
//                 <p>Reorder Due</p>
  
//                 <h2 className="text-2xl font-bold text-red-600">
  
//                   {
//                     summary?.reorder_due_customers || 0
//                   }
  
//                 </h2>
  
//               </div>
  
//               <AlertTriangle />
  
//             </div>
  
//           </div>
  
//           <div className="bg-white p-4 rounded-xl shadow">
  
//             <div className="flex justify-between">
  
//               <div>
  
//                 <p>High Value Customers</p>
  
//                 <h2 className="text-2xl font-bold text-green-600">
  
//                   {
//                     summary?.high_value_customers || 0
//                   }
  
//                 </h2>
  
//               </div>
  
//               <TrendingUp />
  
//             </div>
  
//           </div>
  
//         </div>
  
//         {/* SEARCH */}
  
//         <div className="bg-white p-4 rounded-xl shadow mb-6">
  
//           <div className="relative max-w-md">
  
//             <Search
//               size={18}
//               className="
//                 absolute
//                 left-3
//                 top-3
//                 text-gray-400
//               "
//             />
  
//             <input
//               type="text"
//               placeholder="Search Customer / Beat"
//               value={search}
//               onChange={(e) =>
//                 setSearch(
//                   e.target.value
//                 )
//               }
//               className="
//                 border
//                 rounded-lg
//                 pl-10
//                 py-2
//                 px-3
//                 w-full
//               "
//             />
  
//           </div>
  
//         </div>
  
//         {/* TABLE */}
  
//         <div className="bg-white rounded-xl shadow overflow-auto">
  
//           <table className="w-full text-sm">
  
//             <thead className="bg-indigo-600 text-white">
  
//               <tr>
  
//                 <th>Customer</th>
  
//                 <th>Beat</th>
  
//                 <th>Last Order</th>
  
//                 <th>Avg Gap</th>
  
//                 <th>Avg Order Value</th>
  
//                 <th>Total Orders</th>
  
//                 <th>Days Since Last Order</th>
  
//                 <th>Reorder Due</th>
  
//               </tr>
  
//             </thead>
  
//             <tbody>
  
//               {
//                 loading ? (
  
//                   <tr>
  
//                     <td
//                       colSpan={8}
//                       className="
//                         p-6
//                         text-center
//                       "
//                     >
  
//                       Loading...
  
//                     </td>
  
//                   </tr>
  
//                 ) :
  
//                 filteredRows.map(
//                   (row, index) => (
  
//                     <tr
//                       key={index}
//                       className="
//                         border-b
//                         hover:bg-gray-50
//                       "
//                     >
  
//                       <td>{row.customer_name}</td>
  
//                       <td>{row.beat_name}</td>
  
//                       <td>{row.last_order_date}</td>
  
//                       <td>{row.avg_order_gap}</td>
  
//                       <td>
//                         ₹{row.avg_order_value}
//                       </td>
  
//                       <td>{row.total_orders}</td>
  
//                       <td>
//                         {row.days_since_last_order}
//                       </td>
  
//                       <td>
  
//                         <span
//                           className={
  
//                             row.reorder_due === "YES"
  
//                             ?
  
//                             "bg-red-100 text-red-700 px-2 py-1 rounded"
  
//                             :
  
//                             "bg-green-100 text-green-700 px-2 py-1 rounded"
  
//                           }
//                         >
  
//                           {row.reorder_due}
  
//                         </span>
  
//                       </td>
  
//                     </tr>
  
//                   )
//                 )
//               }
  
//             </tbody>
  
//           </table>
  
//         </div>
  
//       </div>
//     );
//   };
  
//   export default CustomerPurchasePatternReport;

import React, { useEffect, useState, useMemo } from "react";
import {
  Users, ShoppingCart, TrendingUp, AlertTriangle,
  Search, Download, Filter, X, ArrowUpRight,
  Minus, ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight,
  Clock, IndianRupee, Activity, ArrowUpDown,
} from "lucide-react";
import { api } from "../../lib/api";

/* ─── TYPES ─── */
interface Row {
  customer_name: string;
  beat_name: string;
  last_order_date: string;
  avg_order_gap: number;
  avg_order_value: number;
  total_orders: number;
  days_since_last_order: number;
  reorder_due: string;
  total_revenue?: number;
  customer_type?: string;
  city?: string;
  status?: string;
}

interface Summary {
  total_active_customers: number;
  avg_order_gap: number;
  reorder_due_customers: number;
  high_value_customers: number;
}

/* ─── HELPERS ─── */
const fmtCurrency = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const fmtShort = (n: number) => {
  if (n >= 1_00_00_000) return "₹" + (n / 1_00_00_000).toFixed(2) + " Cr";
  if (n >= 1_00_000)    return "₹" + (n / 1_00_000).toFixed(2)    + " L";
  if (n >= 1_000)       return "₹" + (n / 1_000).toFixed(1)       + "K";
  return "₹" + n.toFixed(2);
};

const PAGE_SIZE = 10;

type SortKey = "name_asc" | "name_desc" | "value_desc" | "value_asc" | "orders_desc" | "gap_asc" | "gap_desc" | "days_desc" | "";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "",            label: "Default Order"             },
  { value: "name_asc",    label: "Customer: A → Z"           },
  { value: "name_desc",   label: "Customer: Z → A"           },
  { value: "value_desc",  label: "Avg Order Value: High→Low" },
  { value: "value_asc",   label: "Avg Order Value: Low→High" },
  { value: "orders_desc", label: "Total Orders: High→Low"    },
  { value: "gap_asc",     label: "Avg Gap: Shortest First"   },
  { value: "gap_desc",    label: "Avg Gap: Longest First"    },
  { value: "days_desc",   label: "Days Since Order: Most"    },
];

const sortRows = (rows: Row[], key: SortKey): Row[] => {
  if (!key) return rows;
  const s = [...rows];
  switch (key) {
    case "name_asc":    return s.sort((a, b) => a.customer_name.localeCompare(b.customer_name));
    case "name_desc":   return s.sort((a, b) => b.customer_name.localeCompare(a.customer_name));
    case "value_desc":  return s.sort((a, b) => b.avg_order_value - a.avg_order_value);
    case "value_asc":   return s.sort((a, b) => a.avg_order_value - b.avg_order_value);
    case "orders_desc": return s.sort((a, b) => b.total_orders - a.total_orders);
    case "gap_asc":     return s.sort((a, b) => a.avg_order_gap - b.avg_order_gap);
    case "gap_desc":    return s.sort((a, b) => b.avg_order_gap - a.avg_order_gap);
    case "days_desc":   return s.sort((a, b) => b.days_since_last_order - a.days_since_last_order);
    default:            return s;
  }
};

/* ══════════════════ COMPONENT ══════════════════ */
const CustomerPurchasePatternReport = () => {
  const [rows,    setRows]    = useState<Row[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);

  /* filters */
  const [search,        setSearch]        = useState("");
  const [reorderFilter, setReorderFilter] = useState("");
  const [beatFilter,    setBeatFilter]    = useState("");
  const [minValue,      setMinValue]      = useState("");
  const [maxValue,      setMaxValue]      = useState("");
  const [minOrders,     setMinOrders]     = useState("");
  const [maxGap,        setMaxGap]        = useState("");
  const [maxDays,       setMaxDays]       = useState("");
  const [showFilters,   setShowFilters]   = useState(false);

  /* sort + page */
  const [sortKey, setSortKey] = useState<SortKey>("");
  const [page,    setPage]    = useState(1);

  /* ── Fetch ── */
  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get("/reports/customer-purchase-pattern-report");
      setRows(res.data.rows || []);
      setSummary(res.data.summary);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  /* ── Unique beats ── */
  const beats = useMemo(() =>
    [...new Set(rows.map(r => r.beat_name).filter(Boolean))].sort(),
    [rows]
  );

  /* ── Filter + Sort ── */
  const filtered = useMemo(() => {
    let list = [...rows];
    if (search.trim())
      list = list.filter(r =>
        r.customer_name?.toLowerCase().includes(search.toLowerCase()) ||
        r.beat_name?.toLowerCase().includes(search.toLowerCase()) ||
        r.city?.toLowerCase().includes(search.toLowerCase())
      );
    if (reorderFilter) list = list.filter(r => r.reorder_due === reorderFilter);
    if (beatFilter)    list = list.filter(r => r.beat_name === beatFilter);
    if (minValue)      list = list.filter(r => r.avg_order_value >= Number(minValue));
    if (maxValue)      list = list.filter(r => r.avg_order_value <= Number(maxValue));
    if (minOrders)     list = list.filter(r => r.total_orders >= Number(minOrders));
    if (maxGap)        list = list.filter(r => r.avg_order_gap <= Number(maxGap));
    if (maxDays)       list = list.filter(r => r.days_since_last_order <= Number(maxDays));
    return sortRows(list, sortKey);
  }, [rows, search, reorderFilter, beatFilter, minValue, maxValue, minOrders, maxGap, maxDays, sortKey]);

  /* ── Pagination ── */
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => setPage(1), [search, reorderFilter, beatFilter, minValue, maxValue, minOrders, maxGap, maxDays, sortKey]);

  const activeFilters = [reorderFilter, beatFilter, minValue, maxValue, minOrders, maxGap, maxDays].filter(Boolean).length;

  const clearAll = () => {
    setSearch(""); setReorderFilter(""); setBeatFilter("");
    setMinValue(""); setMaxValue(""); setMinOrders(""); setMaxGap(""); setMaxDays("");
  };

  /* ── Export ── */
  const exportCSV = () => {
    const headers = ["Customer","Beat","Last Order Date","Avg Gap (days)","Avg Order Value","Total Orders","Days Since Last Order","Reorder Due","Total Revenue","Customer Type","City"];
    const csvRows = filtered.map(r => [
      r.customer_name, r.beat_name, r.last_order_date,
      r.avg_order_gap, r.avg_order_value, r.total_orders,
      r.days_since_last_order, r.reorder_due,
      r.total_revenue ?? "", r.customer_type ?? "", r.city ?? "",
    ]);
    const csv = [headers.join(","), ...csvRows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "CustomerPurchasePattern.csv";
    link.click();
  };

  /* ── Derived stats ── */
  const maxOrderValue = rows.length ? Math.max(...rows.map(r => r.avg_order_value)) : 1;

  /* ── Urgency color ── */
  const urgencyColor = (days: number, gap: number) => {
    if (days > gap * 1.2) return { text: "text-red-600",    bg: "bg-red-100",    bar: "#dc2626" };
    if (days > gap * 0.9) return { text: "text-amber-600",  bg: "bg-amber-100",  bar: "#d97706" };
    return                       { text: "text-green-600",  bg: "bg-green-100",  bar: "#16a34a" };
  };

  /* ── KPI cards ── */
  const kpis = [
    {
      label: "Active Customers",
      value: summary?.total_active_customers ?? 0,
      sub: "in dataset",
      icon: Users,
      iconColor: "text-indigo-600",
      iconBg: "bg-indigo-50",
    },
    {
      label: "Avg Reorder Gap",
      value: `${summary?.avg_order_gap ?? 0}d`,
      sub: "avg days between orders",
      icon: Clock,
      iconColor: "text-amber-600",
      iconBg: "bg-amber-50",
    },
    {
      label: "Reorder Due",
      value: summary?.reorder_due_customers ?? 0,
      sub: "need immediate attention",
      icon: AlertTriangle,
      iconColor: "text-red-600",
      iconBg: "bg-red-50",
    },
    {
      label: "High Value Customers",
      value: summary?.high_value_customers ?? 0,
      sub: "top spenders",
      icon: TrendingUp,
      iconColor: "text-green-600",
      iconBg: "bg-green-50",
    },
  ];

  return (
    <div className="p-4 bg-gray-100 min-h-screen">

      {/* ── HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Customer Purchase Pattern</h1>
          <p className="text-sm text-gray-500">Predict customer reorder behaviour &amp; identify high-risk accounts</p>
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* ── KPI CARDS ── */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
        {kpis.map(k => (
          <div key={k.label} className="bg-white rounded-xl shadow p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500">{k.label}</p>
                <h2 className="text-2xl font-bold text-gray-800 mt-1">{k.value}</h2>
                <p className="text-xs text-gray-400 mt-0.5">{k.sub}</p>
              </div>
              <div className={`${k.iconBg} p-2 rounded-lg`}>
                <k.icon size={20} className={k.iconColor} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── TOOLBAR ── */}
      <div className="bg-white rounded-xl shadow p-4 mb-4">
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search customer, beat, city…"
              className="w-full border border-gray-300 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Sort */}
            <div className="relative">
              <ArrowUpDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <select
                value={sortKey}
                onChange={e => setSortKey(e.target.value as SortKey)}
                className="border border-gray-300 rounded-lg pl-8 pr-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none cursor-pointer"
              >
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            {/* Clear */}
            {(activeFilters > 0 || search) && (
              <button
                onClick={clearAll}
                className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 px-3 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition"
              >
                <X size={14} /> Clear
              </button>
            )}

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(p => !p)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition ${
                showFilters || activeFilters > 0
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
              }`}
            >
              <Filter size={14} />
              Filters
              {activeFilters > 0 && (
                <span className="bg-white text-indigo-600 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {activeFilters}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* ── FILTER PANEL ── */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {/* Reorder Due */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Reorder Due</label>
                <select
                  value={reorderFilter}
                  onChange={e => setReorderFilter(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">All</option>
                  <option value="YES">YES</option>
                  <option value="NO">NO</option>
                </select>
              </div>

              {/* Beat */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Beat</label>
                <select
                  value={beatFilter}
                  onChange={e => setBeatFilter(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">All Beats</option>
                  {beats.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>

              {/* Min Avg Value */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Min Avg Value (₹)</label>
                <input
                  type="number"
                  value={minValue}
                  onChange={e => setMinValue(e.target.value)}
                  placeholder="e.g. 500"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Max Avg Value */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Max Avg Value (₹)</label>
                <input
                  type="number"
                  value={maxValue}
                  onChange={e => setMaxValue(e.target.value)}
                  placeholder="e.g. 50000"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Min Total Orders */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Min Total Orders</label>
                <input
                  type="number"
                  value={minOrders}
                  onChange={e => setMinOrders(e.target.value)}
                  placeholder="e.g. 5"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Max Avg Gap */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Max Avg Gap (days)</label>
                <input
                  type="number"
                  value={maxGap}
                  onChange={e => setMaxGap(e.target.value)}
                  placeholder="e.g. 30"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Max Days Since Order */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Max Days Since Order</label>
                <input
                  type="number"
                  value={maxDays}
                  onChange={e => setMaxDays(e.target.value)}
                  placeholder="e.g. 60"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Active filter chips */}
            {activeFilters > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {reorderFilter && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Reorder: {reorderFilter}
                    <button onClick={() => setReorderFilter("")}><X size={10} /></button>
                  </span>
                )}
                {beatFilter && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Beat: {beatFilter}
                    <button onClick={() => setBeatFilter("")}><X size={10} /></button>
                  </span>
                )}
                {minValue && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Min ₹{minValue}
                    <button onClick={() => setMinValue("")}><X size={10} /></button>
                  </span>
                )}
                {maxValue && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Max ₹{maxValue}
                    <button onClick={() => setMaxValue("")}><X size={10} /></button>
                  </span>
                )}
                {minOrders && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Orders ≥ {minOrders}
                    <button onClick={() => setMinOrders("")}><X size={10} /></button>
                  </span>
                )}
                {maxGap && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Gap ≤ {maxGap}d
                    <button onClick={() => setMaxGap("")}><X size={10} /></button>
                  </span>
                )}
                {maxDays && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Days ≤ {maxDays}
                    <button onClick={() => setMaxDays("")}><X size={10} /></button>
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── RESULT COUNT ── */}
      <div className="mb-2 text-sm text-gray-500 px-1">
        Showing{" "}
        <span className="font-semibold text-gray-700">{filtered.length}</span> of{" "}
        <span className="font-semibold text-gray-700">{rows.length}</span> records
        {activeFilters > 0 && <span className="text-indigo-600 ml-1">(filtered)</span>}
      </div>

      {/* ── TABLE ── */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left font-semibold">#</th>
              <th className="p-3 text-left font-semibold">Customer</th>
              <th className="p-3 text-left font-semibold">Beat</th>
              <th className="p-3 text-left font-semibold">Last Order</th>
              <th className="p-3 text-right font-semibold">Avg Gap</th>
              <th className="p-3 text-right font-semibold">Days Since</th>
              <th className="p-3 text-center font-semibold">Urgency</th>
              <th className="p-3 text-right font-semibold">Avg Order Value</th>
              <th className="p-3 text-right font-semibold">Total Orders</th>
              <th className="p-3 text-right font-semibold">Est. Revenue</th>
              <th className="p-3 text-center font-semibold">Reorder Due</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={11} className="text-center p-10 text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    Loading…
                  </div>
                </td>
              </tr>
            ) : paginated.length === 0 ? (
              <tr>
                <td colSpan={11} className="text-center p-10 text-gray-400">
                  <Activity size={32} className="mx-auto mb-2 opacity-30" />
                  No records found
                </td>
              </tr>
            ) : (
              paginated.map((row, i) => {
                const rowNum   = (page - 1) * PAGE_SIZE + i + 1;
                const estRev   = row.total_revenue ?? row.avg_order_value * row.total_orders;
                const barPct   = Math.min(100, (row.avg_order_value / maxOrderValue) * 100);
                const urgency  = urgencyColor(row.days_since_last_order, row.avg_order_gap);
                const isOverdue = row.days_since_last_order > row.avg_order_gap;
                const isDueSoon = row.days_since_last_order > row.avg_order_gap * 0.8;

                return (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    {/* # */}
                    <td className="p-3 text-gray-400 text-xs font-mono">{rowNum}</td>

                    {/* Customer */}
                    <td className="p-3">
                      <div className="font-medium text-gray-800">{row.customer_name}</div>
                      {row.city && <div className="text-xs text-gray-400 mt-0.5">{row.city}</div>}
                    </td>

                    {/* Beat */}
                    <td className="p-3">
                      <span className="bg-indigo-50 text-indigo-700 text-xs font-medium px-2 py-1 rounded-full">
                        {row.beat_name}
                      </span>
                    </td>

                    {/* Last Order */}
                    <td className="p-3 text-gray-600 font-mono text-xs">{row.last_order_date}</td>

                    {/* Avg Gap */}
                    <td className="p-3 text-right text-gray-600">
                      {row.avg_order_gap}<span className="text-gray-400 text-xs ml-1">d</span>
                    </td>

                    {/* Days Since */}
                    <td className={`p-3 text-right font-semibold ${urgency.text}`}>
                      {row.days_since_last_order}<span className="text-xs font-normal ml-1">d</span>
                    </td>

                    {/* Urgency */}
                    <td className="p-3 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-16 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${Math.min(100, (row.days_since_last_order / (row.avg_order_gap * 1.5)) * 100)}%`,
                              background: urgency.bar,
                            }}
                          />
                        </div>
                        <span className={`text-xs font-semibold ${urgency.text}`}>
                          {isOverdue ? "OVERDUE" : isDueSoon ? "DUE SOON" : "ON TRACK"}
                        </span>
                      </div>
                    </td>

                    {/* Avg Order Value */}
                    <td className="p-3 text-right font-semibold text-gray-800 font-mono text-xs">
                      {fmtCurrency(row.avg_order_value)}
                    </td>

                    {/* Total Orders */}
                    <td className="p-3 text-right">
                      <span className="bg-indigo-50 text-indigo-700 text-xs font-semibold px-2 py-1 rounded-full">
                        {row.total_orders}
                      </span>
                    </td>

                    {/* Est Revenue */}
                    <td className="p-3 text-right font-semibold text-green-700 font-mono text-xs">
                      {fmtShort(estRev)}
                    </td>

                    {/* Reorder Due */}
                    <td className="p-3 text-center">
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full ${
                        row.reorder_due === "YES"
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}>
                        {row.reorder_due === "YES" && <AlertTriangle size={10} />}
                        {row.reorder_due}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>

        {/* ── PAGINATION ── */}
        <div className="flex justify-between items-center px-4 py-3 border-t border-gray-100 flex-wrap gap-3">
          <p className="text-xs text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-700">
              {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)}
            </span>{" "}
            of <span className="font-semibold text-gray-700">{filtered.length}</span> records
            {activeFilters > 0 && <span className="text-indigo-600 ml-1">(filtered from {rows.length})</span>}
          </p>

          <div className="flex items-center gap-1">
            {[
              { icon: ChevronsLeft,  fn: () => setPage(1),                                 disabled: page === 1          },
              { icon: ChevronLeft,   fn: () => setPage(p => Math.max(1, p - 1)),            disabled: page === 1          },
              { icon: ChevronRight,  fn: () => setPage(p => Math.min(totalPages, p + 1)),   disabled: page === totalPages },
              { icon: ChevronsRight, fn: () => setPage(totalPages),                         disabled: page === totalPages },
            ].map((btn, i) => (
              <button
                key={i}
                onClick={btn.fn}
                disabled={btn.disabled}
                className="w-7 h-7 flex items-center justify-center rounded border border-gray-200 text-gray-500 hover:border-indigo-400 hover:text-indigo-600 disabled:opacity-30 disabled:cursor-not-allowed transition"
              >
                <btn.icon size={13} />
              </button>
            ))}

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .reduce<(number | "...")[]>((acc, p, idx, arr) => {
                if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("...");
                acc.push(p);
                return acc;
              }, [])
              .map((p, i) =>
                p === "..." ? (
                  <span key={`e${i}`} className="text-gray-400 text-xs px-1">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p as number)}
                    className={`w-7 h-7 flex items-center justify-center rounded text-xs font-semibold border transition ${
                      page === p
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerPurchasePatternReport;