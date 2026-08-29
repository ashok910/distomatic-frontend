// import React, { useEffect, useState } from "react";

// import {
//   FileText,
//   IndianRupee,
//   AlertTriangle,
//   CheckCircle,
//   Download,
//   Search,
// } from "lucide-react";

// import { api } from "../../lib/api";

// interface InvoiceRow {

//   invoice_id: number;

//   invoice_date: string;

//   due_date: string;

//   customer_name: string;

//   city: string;

//   beat_name: string;

//   payment_terms: string;

//   total_amount: number;

//   total_discount: number;

//   total_taxable: number;

//   total_cgst: number;

//   total_sgst: number;

//   total_igst: number;

//   final_amount: number;

//   paid_amount: number;

//   pending_amount: number;

//   total_products: number;

//   total_qty: number;

//   status: string;
// }

// interface Summary {

//   total_invoices: number;

//   total_sales: number;

//   total_paid: number;

//   total_pending: number;

//   total_gst: number;

//   paid_invoices: number;

//   unpaid_invoices: number;
// }

// const InvoiceRegisterReport = () => {

//   const [rows, setRows] =
//     useState<InvoiceRow[]>([]);

//   const [summary, setSummary] =
//     useState<Summary | null>(null);

//   const [loading, setLoading] =
//     useState(false);

//   const [search, setSearch] =
//     useState("");

//   const fetchReport = async () => {

//     try {

//       setLoading(true);

//       const res = await api.get(
//         "/reports/invoice-register"
//       );

//       setRows(res.data.rows || []);

//       setSummary(res.data.summary);

//     } catch (err) {

//       console.error(
//         "Invoice register fetch error:",
//         err
//       );

//     } finally {

//       setLoading(false);
//     }
//   };

//   useEffect(() => {

//     fetchReport();

//   }, []);

//   const filteredRows = rows.filter((r) =>

//     r.customer_name
//       ?.toLowerCase()
//       .includes(search.toLowerCase())
//   );

//   const exportCSV = () => {

//     const headers = [

//       "Invoice ID",
//       "Customer",
//       "Beat",
//       "Sales",
//       "Paid",
//       "Pending",
//       "GST",
//       "Status",
//     ];

//     const csvRows = filteredRows.map((r) => [

//       r.invoice_id,

//       r.customer_name,

//       r.beat_name,

//       r.final_amount,

//       r.paid_amount,

//       r.pending_amount,

//       r.total_cgst +
//       r.total_sgst +
//       r.total_igst,

//       r.status,
//     ]);

//     const csvContent = [

//       headers.join(","),

//       ...csvRows.map((e) =>
//         e.join(",")
//       ),

//     ].join("\n");

//     const blob = new Blob(
//       [csvContent],
//       {
//         type:
//           "text/csv;charset=utf-8;",
//       }
//     );

//     const link =
//       document.createElement("a");

//     link.href =
//       URL.createObjectURL(blob);

//     link.download =
//       "invoice_register_report.csv";

//     document.body.appendChild(link);

//     link.click();

//     document.body.removeChild(link);
//   };

//   return (

//     <div className="p-4 bg-gray-100 min-h-screen">

//       {/* HEADER */}

//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">

//         <div>

//           <h1 className="text-2xl font-bold text-gray-800">
//             Invoice Register Report
//           </h1>

//           <p className="text-sm text-gray-500">
//             ERP invoice analytics dashboard
//           </p>

//         </div>

//         <button
//           onClick={exportCSV}
//           className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
//         >

//           <Download size={18} />

//           Export CSV

//         </button>

//       </div>

//       {/* KPI */}

//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">

//         <div className="bg-white rounded-xl shadow p-4">

//           <div className="flex justify-between">

//             <div>

//               <p className="text-sm text-gray-500">
//                 Total Invoices
//               </p>

//               <h2 className="text-2xl font-bold">
//                 {summary?.total_invoices || 0}
//               </h2>

//             </div>

//             <FileText className="text-indigo-600" />

//           </div>

//         </div>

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
//                 Paid Invoices
//               </p>

//               <h2 className="text-2xl font-bold">
//                 {summary?.paid_invoices || 0}
//               </h2>

//             </div>

//             <CheckCircle className="text-blue-600" />

//           </div>

//         </div>

//         <div className="bg-white rounded-xl shadow p-4">

//           <div className="flex justify-between">

//             <div>

//               <p className="text-sm text-gray-500">
//                 Pending Amount
//               </p>

//               <h2 className="text-2xl font-bold">
//                 ₹
//                 {summary?.total_pending?.toFixed(2) ||
//                   "0.00"}
//               </h2>

//             </div>

//             <AlertTriangle className="text-red-600" />

//           </div>

//         </div>

//       </div>

//       {/* SEARCH */}

//       <div className="bg-white rounded-xl shadow p-4 mb-5">

//         <div className="relative w-full md:w-80">

//           <Search
//             size={18}
//             className="absolute left-3 top-3 text-gray-400"
//           />

//           <input
//             type="text"
//             placeholder="Search customer..."
//             value={search}
//             onChange={(e) =>
//               setSearch(e.target.value)
//             }
//             className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           />

//         </div>

//       </div>

//       {/* TABLE */}

//       <div className="bg-white rounded-xl shadow overflow-auto">

//         <table className="w-full text-sm">

//           <thead className="bg-indigo-600 text-white">

//             <tr>

//               <th className="p-3 text-left">
//                 Invoice
//               </th>

//               <th className="p-3 text-left">
//                 Customer
//               </th>

//               <th className="p-3 text-left">
//                 Beat
//               </th>

//               <th className="p-3 text-right">
//                 Final Amount
//               </th>

//               <th className="p-3 text-right">
//                 Paid
//               </th>

//               <th className="p-3 text-right">
//                 Pending
//               </th>

//               <th className="p-3 text-right">
//                 GST
//               </th>

//               <th className="p-3 text-center">
//                 Status
//               </th>

//             </tr>

//           </thead>

//           <tbody>

//             {loading ? (

//               <tr>

//                 <td
//                   colSpan={8}
//                   className="text-center p-5"
//                 >
//                   Loading...
//                 </td>

//               </tr>

//             ) : filteredRows.length === 0 ? (

//               <tr>

//                 <td
//                   colSpan={8}
//                   className="text-center p-5"
//                 >
//                   No invoices found
//                 </td>

//               </tr>

//             ) : (

//               filteredRows.map((row, index) => (

//                 <tr
//                   key={index}
//                   className="border-b hover:bg-gray-50"
//                 >

//                   <td className="p-3">

//                     <div className="font-medium">
//                       INV-{row.invoice_id}
//                     </div>

//                     <div className="text-xs text-gray-500">
//                       {row.invoice_date}
//                     </div>

//                   </td>

//                   <td className="p-3">

//                     <div className="font-medium">
//                       {row.customer_name}
//                     </div>

//                     <div className="text-xs text-gray-500">
//                       {row.city}
//                     </div>

//                   </td>

//                   <td className="p-3">
//                     {row.beat_name}
//                   </td>

//                   <td className="p-3 text-right">
//                     ₹
//                     {row.final_amount.toFixed(2)}
//                   </td>

//                   <td className="p-3 text-right text-green-600 font-semibold">
//                     ₹
//                     {row.paid_amount.toFixed(2)}
//                   </td>

//                   <td className="p-3 text-right text-red-600 font-semibold">
//                     ₹
//                     {row.pending_amount.toFixed(2)}
//                   </td>

//                   <td className="p-3 text-right">
//                     ₹
//                     {(
//                       row.total_cgst +
//                       row.total_sgst +
//                       row.total_igst
//                     ).toFixed(2)}
//                   </td>

//                   <td className="p-3 text-center">

//                     <span
//                       className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                         row.status === "PAID"
//                           ? "bg-green-100 text-green-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                     >
//                       {row.status}
//                     </span>

//                   </td>

//                 </tr>
//               ))
//             )}

//           </tbody>

//         </table>

//       </div>

//     </div>
//   );
// };

// export default InvoiceRegisterReport;






import React, { useEffect, useState } from "react";

import {
  FileText,
  IndianRupee,
  AlertTriangle,
  CheckCircle,
  Download,
  Search,
  Filter,
  X,
  ChevronDown,
} from "lucide-react";

import { api } from "../../lib/api";

interface InvoiceRow {
  invoice_id: number;
  invoice_date: string;
  due_date: string;
  customer_name: string;
  city: string;
  beat_name: string;
  payment_terms: string;
  total_amount: number;
  total_discount: number;
  total_taxable: number;
  total_cgst: number;
  total_sgst: number;
  total_igst: number;
  final_amount: number;
  paid_amount: number;
  pending_amount: number;
  total_products: number;
  total_qty: number;
  status: string;
}

interface Summary {
  total_invoices: number;
  total_sales: number;
  total_paid: number;
  total_pending: number;
  total_gst: number;
  paid_invoices: number;
  unpaid_invoices: number;
}

const InvoiceRegisterReport = () => {
  const [rows, setRows] = useState<InvoiceRow[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Filter states
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [beatFilter, setBeatFilter] = useState("ALL");
  const [cityFilter, setCityFilter] = useState("ALL");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get("/reports/invoice-register");
      setRows(res.data.rows || []);
      setSummary(res.data.summary);
    } catch (err) {
      console.error("Invoice register fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  // Derive unique options from data
  const uniqueBeats = ["ALL", ...Array.from(new Set(rows.map((r) => r.beat_name).filter(Boolean)))];
  const uniqueCities = ["ALL", ...Array.from(new Set(rows.map((r) => r.city).filter(Boolean)))];

  const filteredRows = rows.filter((r) => {
    const matchSearch = r.customer_name?.toLowerCase().includes(search.toLowerCase());

    const invoiceDate = new Date(r.invoice_date);
    const matchFrom = fromDate ? invoiceDate >= new Date(fromDate) : true;
    const matchTo = toDate ? invoiceDate <= new Date(toDate) : true;

    const matchStatus = statusFilter === "ALL" ? true : r.status === statusFilter;
    const matchBeat = beatFilter === "ALL" ? true : r.beat_name === beatFilter;
    const matchCity = cityFilter === "ALL" ? true : r.city === cityFilter;

    const matchMin = minAmount ? r.final_amount >= parseFloat(minAmount) : true;
    const matchMax = maxAmount ? r.final_amount <= parseFloat(maxAmount) : true;

    return matchSearch && matchFrom && matchTo && matchStatus && matchBeat && matchCity && matchMin && matchMax;
  });

  // Recompute summary from filtered rows
  const filteredSummary = {
    total_invoices: filteredRows.length,
    total_sales: filteredRows.reduce((s, r) => s + r.final_amount, 0),
    total_paid: filteredRows.reduce((s, r) => s + r.paid_amount, 0),
    total_pending: filteredRows.reduce((s, r) => s + r.pending_amount, 0),
    total_gst: filteredRows.reduce((s, r) => s + r.total_cgst + r.total_sgst + r.total_igst, 0),
    paid_invoices: filteredRows.filter((r) => r.status === "PAID").length,
    unpaid_invoices: filteredRows.filter((r) => r.status !== "PAID").length,
  };

  const hasActiveFilters =
    fromDate || toDate || statusFilter !== "ALL" || beatFilter !== "ALL" || cityFilter !== "ALL" || minAmount || maxAmount;

  const clearFilters = () => {
    setFromDate("");
    setToDate("");
    setStatusFilter("ALL");
    setBeatFilter("ALL");
    setCityFilter("ALL");
    setMinAmount("");
    setMaxAmount("");
  };

  const exportCSV = () => {
    const headers = [
      "Invoice ID",
      "Invoice Date",
      "Due Date",
      "Customer",
      "City",
      "Beat",
      "Payment Terms",
      "Final Amount",
      "Paid",
      "Pending",
      "GST",
      "Status",
    ];

    const csvRows = filteredRows.map((r) => [
      r.invoice_id,
      r.invoice_date,
      r.due_date,
      r.customer_name,
      r.city,
      r.beat_name,
      r.payment_terms,
      r.final_amount,
      r.paid_amount,
      r.pending_amount,
      (r.total_cgst + r.total_sgst + r.total_igst).toFixed(2),
      r.status,
    ]);

    const csvContent = [headers.join(","), ...csvRows.map((e) => e.join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "invoice_register_report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Invoice Register Report</h1>
          <p className="text-sm text-gray-500">ERP invoice analytics dashboard</p>
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
        >
          <Download size={18} />
          Export CSV
        </button>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Invoices</p>
              <h2 className="text-2xl font-bold">{filteredSummary.total_invoices}</h2>
            </div>
            <FileText className="text-indigo-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Sales</p>
              <h2 className="text-2xl font-bold">₹{filteredSummary.total_sales.toFixed(2)}</h2>
            </div>
            <IndianRupee className="text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Paid Invoices</p>
              <h2 className="text-2xl font-bold">{filteredSummary.paid_invoices}</h2>
            </div>
            <CheckCircle className="text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Amount</p>
              <h2 className="text-2xl font-bold">₹{filteredSummary.total_pending.toFixed(2)}</h2>
            </div>
            <AlertTriangle className="text-red-600" />
          </div>
        </div>
      </div>

      {/* SEARCH + FILTER TOGGLE */}
      <div className="bg-white rounded-xl shadow p-4 mb-5">
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search customer..."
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
                <X size={14} />
                Clear Filters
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
                <span className="bg-white text-indigo-600 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  ✓
                </span>
              )}
              <ChevronDown size={14} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        {/* FILTER PANEL */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {/* From Date */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                  From Date
                </label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* To Date */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                  To Date
                </label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="PAID">Paid</option>
                  <option value="UNPAID">Unpaid</option>
                  <option value="PARTIAL">Partial</option>
                </select>
              </div>

              {/* Beat */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                  Beat
                </label>
                <select
                  value={beatFilter}
                  onChange={(e) => setBeatFilter(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  {uniqueBeats.map((b) => (
                    <option key={b} value={b}>
                      {b === "ALL" ? "All Beats" : b}
                    </option>
                  ))}
                </select>
              </div>

              {/* City */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                  City
                </label>
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  {uniqueCities.map((c) => (
                    <option key={c} value={c}>
                      {c === "ALL" ? "All Cities" : c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Min Amount */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                  Min Amount (₹)
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={minAmount}
                  onChange={(e) => setMinAmount(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Max Amount */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
                  Max Amount (₹)
                </label>
                <input
                  type="number"
                  placeholder="Any"
                  value={maxAmount}
                  onChange={(e) => setMaxAmount(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Active filter tags */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mt-3">
                {fromDate && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    From: {fromDate}
                    <button onClick={() => setFromDate("")}><X size={10} /></button>
                  </span>
                )}
                {toDate && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    To: {toDate}
                    <button onClick={() => setToDate("")}><X size={10} /></button>
                  </span>
                )}
                {statusFilter !== "ALL" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Status: {statusFilter}
                    <button onClick={() => setStatusFilter("ALL")}><X size={10} /></button>
                  </span>
                )}
                {beatFilter !== "ALL" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Beat: {beatFilter}
                    <button onClick={() => setBeatFilter("ALL")}><X size={10} /></button>
                  </span>
                )}
                {cityFilter !== "ALL" && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    City: {cityFilter}
                    <button onClick={() => setCityFilter("ALL")}><X size={10} /></button>
                  </span>
                )}
                {minAmount && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Min: ₹{minAmount}
                    <button onClick={() => setMinAmount("")}><X size={10} /></button>
                  </span>
                )}
                {maxAmount && (
                  <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    Max: ₹{maxAmount}
                    <button onClick={() => setMaxAmount("")}><X size={10} /></button>
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Result count */}
      <div className="mb-2 text-sm text-gray-500 px-1">
        Showing <span className="font-semibold text-gray-700">{filteredRows.length}</span> of{" "}
        <span className="font-semibold text-gray-700">{rows.length}</span> invoices
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">Invoice</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Beat</th>
              <th className="p-3 text-right">Final Amount</th>
              <th className="p-3 text-right">Paid</th>
              <th className="p-3 text-right">Pending</th>
              <th className="p-3 text-right">GST</th>
              <th className="p-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8} className="text-center p-5 text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    Loading...
                  </div>
                </td>
              </tr>
            ) : filteredRows.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center p-10 text-gray-400">
                  <FileText size={32} className="mx-auto mb-2 opacity-30" />
                  No invoices found
                </td>
              </tr>
            ) : (
              filteredRows.map((row, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    <div className="font-medium">INV-{row.invoice_id}</div>
                    <div className="text-xs text-gray-500">{row.invoice_date}</div>
                    {row.due_date && (
                      <div className="text-xs text-gray-400">Due: {row.due_date}</div>
                    )}
                  </td>
                  <td className="p-3">
                    <div className="font-medium">{row.customer_name}</div>
                    <div className="text-xs text-gray-500">{row.city}</div>
                  </td>
                  <td className="p-3">{row.beat_name}</td>
                  <td className="p-3 text-right font-medium">₹{row.final_amount.toFixed(2)}</td>
                  <td className="p-3 text-right text-green-600 font-semibold">
                    ₹{row.paid_amount.toFixed(2)}
                  </td>
                  <td className="p-3 text-right text-red-600 font-semibold">
                    ₹{row.pending_amount.toFixed(2)}
                  </td>
                  <td className="p-3 text-right">
                    ₹{(row.total_cgst + row.total_sgst + row.total_igst).toFixed(2)}
                  </td>
                  <td className="p-3 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        row.status === "PAID"
                          ? "bg-green-100 text-green-700"
                          : row.status === "PARTIAL"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>

          {/* FOOTER TOTALS */}
          {filteredRows.length > 0 && (
            <tfoot className="bg-indigo-50 font-semibold text-gray-700 border-t-2 border-indigo-200">
              <tr>
                <td className="p-3" colSpan={3}>
                  Totals ({filteredRows.length} invoices)
                </td>
                <td className="p-3 text-right">
                  ₹{filteredSummary.total_sales.toFixed(2)}
                </td>
                <td className="p-3 text-right text-green-700">
                  ₹{filteredSummary.total_paid.toFixed(2)}
                </td>
                <td className="p-3 text-right text-red-700">
                  ₹{filteredSummary.total_pending.toFixed(2)}
                </td>
                <td className="p-3 text-right">
                  ₹{filteredSummary.total_gst.toFixed(2)}
                </td>
                <td className="p-3 text-center text-xs text-gray-500">
                  {filteredSummary.paid_invoices} paid / {filteredSummary.unpaid_invoices} unpaid
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
};

export default InvoiceRegisterReport;