
// // import { useEffect, useState } from "react";
// // import { api } from "../../lib/api";
// // import { useNavigate } from "react-router-dom";

// // interface Scheme {
// //   id: number;
// //   scheme_name: string;
// //   scheme_code: string;
// //   scheme_type: string;
// //   priority: number;
// //   start_date: string;
// //   end_date: string;
// //   status: string;
// // }

// // export default function SchemeListPage() {
// //   const navigate = useNavigate();

// //   const [schemes, setSchemes] = useState<Scheme[]>([]);
// //   const [loading, setLoading] = useState(false);

// //   const fetchSchemes = async () => {
// //     try {
// //       setLoading(true);

// //       const response = await api.get(
// //         "/schemes/"
// //       );

// //       console.log("SCHEMES API RESPONSE", response.data);

// //       if (Array.isArray(response.data)) {
// //         setSchemes(response.data);
// //       } else {
// //         setSchemes([]);
// //       }
// //     } catch (error) {
// //       console.error("Failed to fetch schemes", error);
// //       setSchemes([]);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchSchemes();
// //   }, []);

// //   return (
// //     <div className="p-6">
// //       <div className="flex justify-between items-center mb-5">
// //         <h1 className="text-2xl font-bold">
// //           Scheme Master
// //         </h1>

// //         <button
// //           onClick={() => navigate("/schemes/new")}
// //           className="bg-blue-600 text-white px-4 py-2 rounded"
// //         >
// //           + Add Scheme
// //         </button>
// //       </div>

// //       <div className="overflow-x-auto border rounded">
// //         <table className="w-full border-collapse">
// //           <thead>
// //             <tr className="bg-gray-100">
// //               <th className="p-2 border">ID</th>
// //               <th className="p-2 border">Code</th>
// //               <th className="p-2 border">Name</th>
// //               <th className="p-2 border">Type</th>
// //               <th className="p-2 border">Priority</th>
// //               <th className="p-2 border">Start Date</th>
// //               <th className="p-2 border">End Date</th>
// //               <th className="p-2 border">Status</th>
// //               <th className="p-2 border">Actions</th>
// //             </tr>
// //           </thead>

// //           <tbody>
// //             {loading ? (
// //               <tr>
// //                 <td
// //                   colSpan={9}
// //                   className="text-center p-4"
// //                 >
// //                   Loading...
// //                 </td>
// //               </tr>
// //             ) : schemes.length === 0 ? (
// //               <tr>
// //                 <td
// //                   colSpan={9}
// //                   className="text-center p-4"
// //                 >
// //                   No Schemes Found
// //                 </td>
// //               </tr>
// //             ) : (
// //               schemes.map((scheme) => (
// //                 <tr key={scheme.id}>
// //                   <td className="border p-2">
// //                     {scheme.id}
// //                   </td>

// //                   <td className="border p-2">
// //                     {scheme.scheme_code}
// //                   </td>

// //                   <td className="border p-2">
// //                     {scheme.scheme_name}
// //                   </td>

// //                   <td className="border p-2">
// //                     {scheme.scheme_type}
// //                   </td>

// //                   <td className="border p-2">
// //                     {scheme.priority}
// //                   </td>

// //                   <td className="border p-2">
// //                     {scheme.start_date}
// //                   </td>

// //                   <td className="border p-2">
// //                     {scheme.end_date}
// //                   </td>

// //                   <td className="border p-2">
// //                     {scheme.status}
// //                   </td>

// //                   <td className="border p-2">
// //                     <button
// //                       onClick={() =>
// //                         navigate(
// //                           `/schemes/edit/${scheme.id}`
// //                         )
// //                       }
// //                       className="text-blue-600"
// //                     >
// //                       Edit
// //                     </button>

// //                     <button
// //                       className="ml-3 text-green-600"
// //                     >
// //                       View
// //                     </button>

// //                     <button
// //                       className="ml-3 text-red-600"
// //                     >
// //                       Delete
// //                     </button>
// //                   </td>
// //                 </tr>
// //               ))
// //             )}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // }









// import { useEffect, useState } from "react";
// import { api } from "../../lib/api";
// import { useNavigate } from "react-router-dom";

// interface Scheme {
//   id: number;
//   scheme_name: string;
//   scheme_code: string;
//   scheme_type: string;
//   priority: number;
//   start_date: string;
//   end_date: string;
//   status: string;
// }

// const STATUS_STYLES: Record<string, string> = {
//   Active: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200",
//   Inactive: "bg-gray-100 text-gray-500 ring-1 ring-gray-200",
//   Expired: "bg-red-50 text-red-600 ring-1 ring-red-200",
//   Pending: "bg-amber-50 text-amber-600 ring-1 ring-amber-200",
// };

// const TYPE_STYLES =
//   "bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100 text-xs px-2 py-0.5 rounded font-medium";

// export default function SchemeListPage() {
//   const navigate = useNavigate();

//   const [schemes, setSchemes] = useState<Scheme[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("");
//   const [typeFilter, setTypeFilter] = useState("");
//   const [deleteId, setDeleteId] = useState<number | null>(null);

//   const fetchSchemes = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get("/schemes/");
//       if (Array.isArray(response.data)) {
//         setSchemes(response.data);
//       } else {
//         setSchemes([]);
//       }
//     } catch (error) {
//       console.error("Failed to fetch schemes", error);
//       setSchemes([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id: number) => {
//     try {
//       await api.delete(`/schemes/${id}/`);
//       setSchemes((prev) => prev.filter((s) => s.id !== id));
//     } catch (error) {
//       console.error("Failed to delete scheme", error);
//     } finally {
//       setDeleteId(null);
//     }
//   };

//   useEffect(() => {
//     fetchSchemes();
//   }, []);

//   const filtered = schemes.filter((s) => {
//     const q = search.toLowerCase();
//     const matchSearch =
//       !q ||
//       s.scheme_name.toLowerCase().includes(q) ||
//       s.scheme_code.toLowerCase().includes(q);
//     const matchStatus = !statusFilter || s.status === statusFilter;
//     const matchType = !typeFilter || s.scheme_type === typeFilter;
//     return matchSearch && matchStatus && matchType;
//   });

//   const uniqueTypes = Array.from(new Set(schemes.map((s) => s.scheme_type)));

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* Page Header */}
//       <div className="mb-6 flex items-start justify-between">
//         <div>
//           <h1 className="text-xl font-semibold text-gray-900 tracking-tight">
//             Scheme Master
//           </h1>
//           <p className="text-sm text-gray-500 mt-0.5">
//             Manage and configure promotional schemes
//           </p>
//         </div>
//         <button
//           onClick={() => navigate("/schemes/new")}
//           className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-150"
//         >
//           <svg
//             className="w-4 h-4"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth={2}
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M12 4v16m8-8H4"
//             />
//           </svg>
//           Add Scheme
//         </button>
//       </div>

//       {/* Toolbar */}
//       <div className="mb-4 flex flex-wrap items-center gap-3">
//         {/* Search */}
//         <div className="relative flex-1 min-w-[200px] max-w-xs">
//           <svg
//             className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth={2}
//             viewBox="0 0 24 24"
//           >
//             <circle cx="11" cy="11" r="8" />
//             <path strokeLinecap="round" d="m21 21-4.35-4.35" />
//           </svg>
//           <input
//             type="text"
//             placeholder="Search name or code…"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
//           />
//         </div>

//         {/* Status Filter */}
//         <select
//           value={statusFilter}
//           onChange={(e) => setStatusFilter(e.target.value)}
//           className="text-sm border border-gray-200 rounded-lg bg-white text-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition cursor-pointer"
//         >
//           <option value="">All statuses</option>
//           <option value="Active">Active</option>
//           <option value="Inactive">Inactive</option>
//           <option value="Expired">Expired</option>
//           <option value="Pending">Pending</option>
//         </select>

//         {/* Type Filter */}
//         <select
//           value={typeFilter}
//           onChange={(e) => setTypeFilter(e.target.value)}
//           className="text-sm border border-gray-200 rounded-lg bg-white text-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition cursor-pointer"
//         >
//           <option value="">All types</option>
//           {uniqueTypes.map((t) => (
//             <option key={t} value={t}>
//               {t}
//             </option>
//           ))}
//         </select>

//         {/* Count Badge */}
//         <span className="ml-auto text-xs text-gray-500 bg-white border border-gray-200 rounded-full px-3 py-1">
//           {filtered.length} scheme{filtered.length !== 1 ? "s" : ""}
//         </span>
//       </div>

//       {/* Table */}
//       <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
//         <div className="overflow-x-auto">
//           <table className="w-full border-collapse text-sm">
//             <thead>
//               <tr className="bg-indigo-600">
//                 {[
//                   "ID",
//                   "Code",
//                   "Name",
//                   "Type",
//                   "Priority",
//                   "Start Date",
//                   "End Date",
//                   "Status",
//                   "Actions",
//                 ].map((h) => (
//                   <th
//                     key={h}
//                     className="px-4 py-3 text-left text-xs font-medium text-indigo-100 uppercase tracking-wider whitespace-nowrap"
//                   >
//                     {h}
//                   </th>
//                 ))}
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-gray-100">
//               {loading ? (
//                 <tr>
//                   <td colSpan={9} className="text-center py-12">
//                     <div className="flex flex-col items-center gap-2 text-gray-400">
//                       <svg
//                         className="w-6 h-6 animate-spin text-indigo-500"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                       >
//                         <circle
//                           className="opacity-25"
//                           cx="12"
//                           cy="12"
//                           r="10"
//                           stroke="currentColor"
//                           strokeWidth="4"
//                         />
//                         <path
//                           className="opacity-75"
//                           fill="currentColor"
//                           d="M4 12a8 8 0 018-8v8z"
//                         />
//                       </svg>
//                       <span className="text-sm">Loading schemes…</span>
//                     </div>
//                   </td>
//                 </tr>
//               ) : filtered.length === 0 ? (
//                 <tr>
//                   <td colSpan={9} className="text-center py-14">
//                     <div className="flex flex-col items-center gap-2 text-gray-400">
//                       <svg
//                         className="w-10 h-10 opacity-30"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth={1.5}
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4"
//                         />
//                       </svg>
//                       <p className="text-sm text-gray-500">
//                         No schemes found.{" "}
//                         {search || statusFilter || typeFilter
//                           ? "Try adjusting your filters."
//                           : "Add your first scheme to get started."}
//                       </p>
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 filtered.map((scheme) => (
//                   <tr
//                     key={scheme.id}
//                     className="hover:bg-indigo-50/40 transition-colors duration-100"
//                   >
//                     {/* ID */}
//                     <td className="px-4 py-3 text-gray-400 font-mono text-xs">
//                       #{scheme.id}
//                     </td>

//                     {/* Code */}
//                     <td className="px-4 py-3">
//                       <span className="font-mono text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
//                         {scheme.scheme_code}
//                       </span>
//                     </td>

//                     {/* Name */}
//                     <td className="px-4 py-3 font-medium text-gray-800 max-w-[180px] truncate">
//                       {scheme.scheme_name}
//                     </td>

//                     {/* Type */}
//                     <td className="px-4 py-3">
//                       <span className={TYPE_STYLES}>{scheme.scheme_type}</span>
//                     </td>

//                     {/* Priority */}
//                     <td className="px-4 py-3 text-center text-gray-500">
//                       {scheme.priority}
//                     </td>

//                     {/* Start Date */}
//                     <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
//                       {scheme.start_date}
//                     </td>

//                     {/* End Date */}
//                     <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
//                       {scheme.end_date}
//                     </td>

//                     {/* Status */}
//                     <td className="px-4 py-3">
//                       <span
//                         className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
//                           STATUS_STYLES[scheme.status] ?? STATUS_STYLES.Inactive
//                         }`}
//                       >
//                         {scheme.status}
//                       </span>
//                     </td>

//                     {/* Actions */}
//                     <td className="px-4 py-3">
//                       <div className="flex items-center gap-1.5">
//                         {/* Edit */}
//                         <button
//                           onClick={() => navigate(`/schemes/edit/${scheme.id}`)}
//                           title="Edit"
//                           className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-indigo-600 border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors duration-100"
//                         >
//                           <svg
//                             className="w-3.5 h-3.5"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth={2}
//                             viewBox="0 0 24 24"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H7v-3a2 2 0 01.586-1.414z"
//                             />
//                           </svg>
//                           Edit
//                         </button>

//                         {/* View
//                         <button
//                           onClick={() => navigate(`/schemes/${scheme.id}`)}
//                           title="View"
//                           className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 bg-white hover:bg-gray-50 rounded-md transition-colors duration-100"
//                         >
//                           <svg
//                             className="w-3.5 h-3.5"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth={2}
//                             viewBox="0 0 24 24"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                             />
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
//                             />
//                           </svg>
//                           View
//                         </button> */}

//                         {/* Delete */}
//                         <button
//                           onClick={() => setDeleteId(scheme.id)}
//                           title="Delete"
//                           className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 rounded-md transition-colors duration-100"
//                         >
//                           <svg
//                             className="w-3.5 h-3.5"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth={2}
//                             viewBox="0 0 24 24"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m-7 0a1 1 0 01-1-1V5a1 1 0 011-1h6a1 1 0 011 1v1a1 1 0 01-1 1H9z"
//                             />
//                           </svg>
//                           Delete
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Table Footer */}
//         {!loading && filtered.length > 0 && (
//           <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
//             <p className="text-xs text-gray-400">
//               Showing {filtered.length} of {schemes.length} scheme
//               {schemes.length !== 1 ? "s" : ""}
//             </p>
//             <div className="flex items-center gap-1">
//               {[1, 2, 3].map((p) => (
//                 <button
//                   key={p}
//                   className={`w-7 h-7 text-xs rounded-md border transition-colors duration-100 ${
//                     p === 1
//                       ? "bg-indigo-600 text-white border-indigo-600"
//                       : "bg-white text-gray-500 border-gray-200 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600"
//                   }`}
//                 >
//                   {p}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Delete Confirmation Modal */}
//       {deleteId !== null && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
//           <div className="bg-white rounded-xl shadow-xl w-full max-w-sm mx-4 p-6">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
//                 <svg
//                   className="w-5 h-5 text-red-500"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth={2}
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
//                   />
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-sm font-semibold text-gray-900">
//                   Delete Scheme
//                 </h3>
//                 <p className="text-xs text-gray-500 mt-0.5">
//                   This action cannot be undone.
//                 </p>
//               </div>
//             </div>
//             <p className="text-sm text-gray-600 mb-5">
//               Are you sure you want to delete scheme{" "}
//               <span className="font-medium text-gray-900">
//                 #
//                 {
//                   schemes.find((s) => s.id === deleteId)
//                     ?.scheme_code
//                 }
//               </span>
//               ?
//             </p>
//             <div className="flex justify-end gap-2">
//               <button
//                 onClick={() => setDeleteId(null)}
//                 className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={() => handleDelete(deleteId)}
//                 className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }












import React, { useState } from "react";

const SchemeMasterPage: React.FC = () => {
  const [scheme, setScheme] = useState({
    scheme_name: "",
    scheme_code: "",
    scheme_type: "",
    priority: 1,
    start_date: "",
    end_date: "",
    status: "ACTIVE",
    remarks: "",
  });

  const handleChange = (
    field: string,
    value: string | number
  ) => {
    setScheme((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="container-fluid p-4">

      {/* Header */}
      <div className="mb-4">
        <h2>Scheme Master</h2>
      </div>

      {/* ================================================= */}
      {/* Scheme Details */}
      {/* ================================================= */}

      <div className="card shadow-sm mb-4">
        <div className="card-header">
          <h5 className="mb-0">Scheme Details</h5>
        </div>

        <div className="card-body">
          <div className="row g-3">

            {/* Scheme Name */}
            <div className="col-md-4">
              <label className="form-label">
                Scheme Name
              </label>

              <input
                type="text"
                className="form-control"
                value={scheme.scheme_name}
                onChange={(e) =>
                  handleChange(
                    "scheme_name",
                    e.target.value
                  )
                }
              />
            </div>

            {/* Scheme Code */}
            <div className="col-md-4">
              <label className="form-label">
                Scheme Code
              </label>

              <input
                type="text"
                className="form-control"
                value={scheme.scheme_code}
                onChange={(e) =>
                  handleChange(
                    "scheme_code",
                    e.target.value
                  )
                }
              />
            </div>

            {/* Scheme Type */}
            <div className="col-md-4">
              <label className="form-label">
                Scheme Type
              </label>

              <select
                className="form-select"
                value={scheme.scheme_type}
                onChange={(e) =>
                  handleChange(
                    "scheme_type",
                    e.target.value
                  )
                }
              >
                <option value="">
                  Select Scheme Type
                </option>

                <option value="QTY">
                  Quantity
                </option>

                <option value="VALUE">
                  Value
                </option>
              </select>
            </div>

            {/* Priority */}
            <div className="col-md-3">
              <label className="form-label">
                Priority
              </label>

              <input
                type="number"
                className="form-control"
                value={scheme.priority}
                onChange={(e) =>
                  handleChange(
                    "priority",
                    Number(e.target.value)
                  )
                }
              />
            </div>

            {/* Start Date */}
            <div className="col-md-3">
              <label className="form-label">
                Start Date
              </label>

              <input
                type="date"
                className="form-control"
                value={scheme.start_date}
                onChange={(e) =>
                  handleChange(
                    "start_date",
                    e.target.value
                  )
                }
              />
            </div>

            {/* End Date */}
            <div className="col-md-3">
              <label className="form-label">
                End Date
              </label>

              <input
                type="date"
                className="form-control"
                value={scheme.end_date}
                onChange={(e) =>
                  handleChange(
                    "end_date",
                    e.target.value
                  )
                }
              />
            </div>

            {/* Status */}
            <div className="col-md-3">
              <label className="form-label">
                Status
              </label>

              <select
                className="form-select"
                value={scheme.status}
                onChange={(e) =>
                  handleChange(
                    "status",
                    e.target.value
                  )
                }
              >
                <option value="ACTIVE">
                  Active
                </option>

                <option value="INACTIVE">
                  Inactive
                </option>
              </select>
            </div>

            {/* Remarks */}
            <div className="col-md-12">
              <label className="form-label">
                Remarks
              </label>

              <textarea
                className="form-control"
                rows={3}
                value={scheme.remarks}
                onChange={(e) =>
                  handleChange(
                    "remarks",
                    e.target.value
                  )
                }
              />
            </div>

          </div>
        </div>
      </div>

      {/* Placeholder Cards */}

      <div className="card shadow-sm mb-4">
        <div className="card-header">
          <h5 className="mb-0">
            Rule Configuration
          </h5>
        </div>

        <div className="card-body">
          Coming Next...
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-header">
          <h5 className="mb-0">
            Slab Configuration
          </h5>
        </div>

        <div className="card-body">
          Coming Next...
        </div>
      </div>

      <div className="d-flex gap-2">
        <button className="btn btn-primary">
          Save Scheme
        </button>

        <button className="btn btn-secondary">
          Reset
        </button>
      </div>

    </div>
  );
};

export default SchemeMasterPage;