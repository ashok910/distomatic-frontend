// import { useEffect, useState } from "react";
// import { api } from "../../lib/api";
// import { useNavigate, useParams } from "react-router-dom";

// // ─── Types ────────────────────────────────────────────────────────────────────

// type Mode = "create" | "edit" | "view";

// interface FormData {
//   scheme_name: string;
//   scheme_code: string;
//   scheme_type: string;
//   priority: number;
//   start_date: string;
//   end_date: string;
//   status: string;
//   remarks: string;
// }

// const INITIAL_FORM: FormData = {
//   scheme_name: "",
//   scheme_code: "",
//   scheme_type: "BUY_X_GET_Y",
//   priority: 1,
//   start_date: "",
//   end_date: "",
//   status: "ACTIVE",
//   remarks: "",
// };

// const SCHEME_TYPES = [
//   { value: "BUY_X_GET_Y", label: "Buy X Get Y" },
//   { value: "PERCENTAGE_DISCOUNT", label: "Percentage Discount" },
//   { value: "FLAT_DISCOUNT", label: "Flat Discount" },
//   { value: "SLAB_DISCOUNT", label: "Slab Discount" },
//   { value: "CASHBACK", label: "Cashback" },
//   { value: "GIFT", label: "Gift" },
// ];

// const STATUS_OPTIONS = [
//   { value: "ACTIVE", label: "Active" },
//   { value: "INACTIVE", label: "Inactive" },
// ];

// const STATUS_BADGE: Record<string, string> = {
//   ACTIVE: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200",
//   INACTIVE: "bg-gray-100 text-gray-500 ring-1 ring-gray-200",
// };

// // ─── Reusable Field Components ────────────────────────────────────────────────

// function FieldWrapper({
//   label,
//   children,
// }: {
//   label: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <div>
//       <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
//         {label}
//       </label>
//       {children}
//     </div>
//   );
// }

// function ViewValue({ value }: { value: string | number }) {
//   return (
//     <p className="text-sm font-medium text-gray-800 py-2 px-3 bg-gray-50 border border-gray-200 rounded-lg min-h-[38px]">
//       {value || <span className="text-gray-400 font-normal">—</span>}
//     </p>
//   );
// }

// const inputClass =
//   "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-800 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition";

// // ─── Main Component ───────────────────────────────────────────────────────────

// export default function SchemeFormPage({ mode }: { mode?: Mode }) {
//   const navigate = useNavigate();
//   const { id } = useParams<{ id: string }>();

//   // Infer mode from route if not passed as prop
//   const resolvedMode: Mode = mode ?? (id ? "edit" : "create");

//   const [formData, setFormData] = useState<FormData>(INITIAL_FORM);

//   const [schemeId, setSchemeId] = useState<number | null>(null);

//   const [ruleData, setRuleData] = useState({
//     apply_level: "BRAND",
//     brand: "",
//     min_qty: "",
//     max_qty: "",
//     min_value: "",
//     max_value: "",
//     benefit_type: "BUY_X_GET_Y",
//     buy_qty: "",
//     free_qty: "",
//     discount_percent: "",
//     flat_amount: "",
//     cashback_amount: "",
//     gift_name: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [fetching, setFetching] = useState(false);
//   const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

//   // ── Fetch existing scheme for edit / view ──
//   useEffect(() => {
//     if ((resolvedMode === "edit" || resolvedMode === "view") && id) {
//       const fetchScheme = async () => {
//         try {
//           setFetching(true);
//           const response = await api.get(`/schemes/${id}/`);
//           setFormData(response.data);
//         } catch (error) {
//           console.error("Failed to fetch scheme", error);
//         } finally {
//           setFetching(false);
//         }
//       };
//       fetchScheme();
//     }
//   }, [id, resolvedMode]);

//   // ── Field change handler ──
//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
//     >
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     if (errors[name as keyof FormData]) {
//       setErrors((prev) => ({ ...prev, [name]: undefined }));
//     }
//   };

//   // ── Validation ──
//   const validate = (): boolean => {
//     const newErrors: Partial<Record<keyof FormData, string>> = {};
//     if (!formData.scheme_name.trim())
//       newErrors.scheme_name = "Scheme name is required.";
//     if (!formData.scheme_code.trim())
//       newErrors.scheme_code = "Scheme code is required.";
//     if (!formData.start_date)
//       newErrors.start_date = "Start date is required.";
//     if (!formData.end_date)
//       newErrors.end_date = "End date is required.";
//     if (
//       formData.start_date &&
//       formData.end_date &&
//       formData.end_date < formData.start_date
//     )
//       newErrors.end_date = "End date must be after start date.";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // ── Save (create or edit) ──
//   const handleSave = async () => {
//     if (!validate()) return;
//     try {
//       setLoading(true);
//       if (resolvedMode === "create") {
//         const response = await api.post("/schemes/", formData);
//         setSchemeId(response.data.id);
//       } else {
//         await api.put(`/schemes/${id}/`, formData);
//       }
//       alert("Scheme Header Saved");
//     } catch (error: any) {
//       console.error("SCHEME SAVE ERROR", error);
//       const msg =
//         error?.response?.data?.detail ||
//         "Failed to save scheme. Please try again.";
//       setErrors({ scheme_name: msg });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ── Derived labels ──
//   const pageTitle =
//     resolvedMode === "create"
//       ? "Create Scheme"
//       : resolvedMode === "edit"
//       ? "Edit Scheme"
//       : "Scheme Details";

//   const schemeTypeLabel =
//     SCHEME_TYPES.find((t) => t.value === formData.scheme_type)?.label ??
//     formData.scheme_type;

//   const isView = resolvedMode === "view";

//   // ── Loading skeleton ──
//   if (fetching) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3 text-gray-400">
//           <svg
//             className="w-6 h-6 animate-spin text-indigo-500"
//             fill="none"
//             viewBox="0 0 24 24"
//           >
//             <circle
//               className="opacity-25"
//               cx="12"
//               cy="12"
//               r="10"
//               stroke="currentColor"
//               strokeWidth="4"
//             />
//             <path
//               className="opacity-75"
//               fill="currentColor"
//               d="M4 12a8 8 0 018-8v8z"
//             />
//           </svg>
//           <span className="text-sm">Loading scheme…</span>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* ── Page Header ── */}
//       <div className="mb-6 flex items-start justify-between">
//         <div>
//           <div className="flex items-center gap-2 mb-1">
//             <button
//               onClick={() => navigate("/schemes")}
//               className="text-gray-400 hover:text-indigo-600 transition-colors"
//               aria-label="Back to schemes"
//             >
//               <svg
//                 className="w-4 h-4"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth={2}
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M15 19l-7-7 7-7"
//                 />
//               </svg>
//             </button>
//             <span className="text-sm text-gray-400">Scheme Master</span>
//             <span className="text-gray-300">/</span>
//             <span className="text-sm text-indigo-600 font-medium">
//               {pageTitle}
//             </span>
//           </div>
//           <h1 className="text-xl font-semibold text-gray-900 tracking-tight">
//             {pageTitle}
//           </h1>
//           {resolvedMode === "view" && formData.scheme_code && (
//             <p className="text-sm text-gray-500 mt-0.5 font-mono">
//               {formData.scheme_code}
//             </p>
//           )}
//         </div>

//         <div className="flex items-center gap-2">
//           {/* View mode: Edit button */}
//           {isView && (
//             <button
//               onClick={() => navigate(`/schemes/edit/${id}`)}
//               className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
//             >
//               <svg
//                 className="w-4 h-4"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth={2}
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H7v-3a2 2 0 01.586-1.414z"
//                 />
//               </svg>
//               Edit Scheme
//             </button>
//           )}

//           <button
//             onClick={() => navigate("/schemes")}
//             className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 border border-gray-200 bg-white hover:bg-gray-50 px-4 py-2 rounded-lg transition-colors"
//           >
//             <svg
//               className="w-4 h-4"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth={2}
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             </svg>
//             {isView ? "Close" : "Cancel"}
//           </button>
//         </div>
//       </div>

//       {/* ── Global Error Banner ── */}
//       {errors.scheme_name &&
//         resolvedMode !== "create" &&
//         errors.scheme_name.includes("Failed") && (
//           <div className="mb-4 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
//             <svg
//               className="w-4 h-4 shrink-0"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth={2}
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
//               />
//             </svg>
//             {errors.scheme_name}
//           </div>
//         )}

//       <div className="space-y-5">
//         {/* ── Section 1: Basic Info ── */}
//         <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
//           <div className="px-5 py-3.5 border-b border-gray-100 bg-indigo-600 flex items-center gap-2">
//             <svg
//               className="w-4 h-4 text-indigo-200"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth={2}
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0121 9.414V19a2 2 0 01-2 2z"
//               />
//             </svg>
//             <h2 className="text-sm font-medium text-white">
//               Basic Information
//             </h2>
//           </div>

//           <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
//             {/* Scheme Name */}
//             <FieldWrapper label="Scheme Name">
//               {isView ? (
//                 <ViewValue value={formData.scheme_name} />
//               ) : (
//                 <>
//                   <input
//                     type="text"
//                     name="scheme_name"
//                     value={formData.scheme_name}
//                     onChange={handleChange}
//                     placeholder="e.g. Summer Cashback Offer"
//                     className={`${inputClass} ${
//                       errors.scheme_name ? "border-red-400 focus:ring-red-400" : ""
//                     }`}
//                   />
//                   {errors.scheme_name && (
//                     <p className="mt-1 text-xs text-red-500">
//                       {errors.scheme_name}
//                     </p>
//                   )}
//                 </>
//               )}
//             </FieldWrapper>

//             {/* Scheme Code */}
//             <FieldWrapper label="Scheme Code">
//               {isView ? (
//                 <p className="text-sm font-mono font-medium text-indigo-600 py-2 px-3 bg-indigo-50 border border-indigo-100 rounded-lg min-h-[38px]">
//                   {formData.scheme_code}
//                 </p>
//               ) : (
//                 <>
//                   <input
//                     type="text"
//                     name="scheme_code"
//                     value={formData.scheme_code}
//                     onChange={handleChange}
//                     placeholder="e.g. SCH-001"
//                     className={`${inputClass} font-mono ${
//                       errors.scheme_code ? "border-red-400 focus:ring-red-400" : ""
//                     }`}
//                   />
//                   {errors.scheme_code && (
//                     <p className="mt-1 text-xs text-red-500">
//                       {errors.scheme_code}
//                     </p>
//                   )}
//                 </>
//               )}
//             </FieldWrapper>

//             {/* Scheme Type */}
//             <FieldWrapper label="Scheme Type">
//               {isView ? (
//                 <p className="text-sm font-medium text-indigo-600 py-2 px-3 bg-indigo-50 border border-indigo-100 rounded-lg min-h-[38px]">
//                   {schemeTypeLabel}
//                 </p>
//               ) : (
//                 <select
//                   name="scheme_type"
//                   value={formData.scheme_type}
//                   onChange={handleChange}
//                   className={inputClass}
//                 >
//                   {SCHEME_TYPES.map((t) => (
//                     <option key={t.value} value={t.value}>
//                       {t.label}
//                     </option>
//                   ))}
//                 </select>
//               )}
//             </FieldWrapper>

//             {/* Priority */}
//             <FieldWrapper label="Priority">
//               {isView ? (
//                 <ViewValue value={formData.priority} />
//               ) : (
//                 <input
//                   type="number"
//                   name="priority"
//                   value={formData.priority}
//                   onChange={handleChange}
//                   min={1}
//                   className={inputClass}
//                 />
//               )}
//             </FieldWrapper>
//           </div>
//         </div>

//         {/* ── Section 2: Schedule & Status ── */}
//         <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
//           <div className="px-5 py-3.5 border-b border-gray-100 bg-indigo-600 flex items-center gap-2">
//             <svg
//               className="w-4 h-4 text-indigo-200"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth={2}
//               viewBox="0 0 24 24"
//             >
//               <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
//               <line x1="16" y1="2" x2="16" y2="6" />
//               <line x1="8" y1="2" x2="8" y2="6" />
//               <line x1="3" y1="10" x2="21" y2="10" />
//             </svg>
//             <h2 className="text-sm font-medium text-white">
//               Schedule &amp; Status
//             </h2>
//           </div>

//           <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-5">
//             {/* Start Date */}
//             <FieldWrapper label="Start Date">
//               {isView ? (
//                 <ViewValue value={formData.start_date} />
//               ) : (
//                 <>
//                   <input
//                     type="date"
//                     name="start_date"
//                     value={formData.start_date}
//                     onChange={handleChange}
//                     className={`${inputClass} ${
//                       errors.start_date ? "border-red-400 focus:ring-red-400" : ""
//                     }`}
//                   />
//                   {errors.start_date && (
//                     <p className="mt-1 text-xs text-red-500">
//                       {errors.start_date}
//                     </p>
//                   )}
//                 </>
//               )}
//             </FieldWrapper>

//             {/* End Date */}
//             <FieldWrapper label="End Date">
//               {isView ? (
//                 <ViewValue value={formData.end_date} />
//               ) : (
//                 <>
//                   <input
//                     type="date"
//                     name="end_date"
//                     value={formData.end_date}
//                     onChange={handleChange}
//                     className={`${inputClass} ${
//                       errors.end_date ? "border-red-400 focus:ring-red-400" : ""
//                     }`}
//                   />
//                   {errors.end_date && (
//                     <p className="mt-1 text-xs text-red-500">
//                       {errors.end_date}
//                     </p>
//                   )}
//                 </>
//               )}
//             </FieldWrapper>

//             {/* Status */}
//             <FieldWrapper label="Status">
//               {isView ? (
//                 <div className="py-2 px-3 min-h-[38px] flex items-center">
//                   <span
//                     className={`text-xs font-medium px-2.5 py-1 rounded-full ${
//                       STATUS_BADGE[formData.status] ?? STATUS_BADGE.INACTIVE
//                     }`}
//                   >
//                     {formData.status}
//                   </span>
//                 </div>
//               ) : (
//                 <select
//                   name="status"
//                   value={formData.status}
//                   onChange={handleChange}
//                   className={inputClass}
//                 >
//                   {STATUS_OPTIONS.map((s) => (
//                     <option key={s.value} value={s.value}>
//                       {s.label}
//                     </option>
//                   ))}
//                 </select>
//               )}
//             </FieldWrapper>
//           </div>
//         </div>

//         {/* ── Section 3: Remarks ── */}
//         <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
//           <div className="px-5 py-3.5 border-b border-gray-100 bg-indigo-600 flex items-center gap-2">
//             <svg
//               className="w-4 h-4 text-indigo-200"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth={2}
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
//               />
//             </svg>
//             <h2 className="text-sm font-medium text-white">Remarks</h2>
//           </div>

//           <div className="p-5">
//             {isView ? (
//               <p className="text-sm text-gray-700 py-2 px-3 bg-gray-50 border border-gray-200 rounded-lg min-h-[80px] whitespace-pre-wrap">
//                 {formData.remarks || (
//                   <span className="text-gray-400">No remarks added.</span>
//                 )}
//               </p>
//             ) : (
//               <textarea
//                 rows={4}
//                 name="remarks"
//                 value={formData.remarks}
//                 onChange={handleChange}
//                 placeholder="Add any notes or remarks about this scheme…"
//                 className={`${inputClass} resize-none`}
//               />
//             )}
//           </div>
//         </div>

//         {/* ── Footer Actions (create / edit only) ── */}
//         {!isView && (
//           <div className="flex items-center justify-between bg-white border border-gray-200 rounded-xl px-5 py-4 shadow-sm">
//             <p className="text-xs text-gray-400">
//               {resolvedMode === "create"
//                 ? "All fields marked are required before saving."
//                 : "Changes will be saved immediately on submit."}
//             </p>
//             <div className="flex items-center gap-3">
//               <button
//                 onClick={() => navigate("/schemes")}
//                 className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 disabled={loading}
//                 className="inline-flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors"
//               >
//                 {loading ? (
//                   <>
//                     <svg
//                       className="w-4 h-4 animate-spin"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                     >
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                       />
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8v8z"
//                       />
//                     </svg>
//                     Saving…
//                   </>
//                 ) : (
//                   <>
//                     <svg
//                       className="w-4 h-4"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth={2}
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="M5 13l4 4L19 7"
//                       />
//                     </svg>
//                     {resolvedMode === "create" ? "Save Scheme" : "Update Scheme"}
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         )}
//         {/* ── Rule Configuration (appears after scheme is saved) ── */}
//         {schemeId && (
//           <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
//             <div className="px-5 py-3.5 bg-indigo-600 flex items-center gap-2">
//               <svg
//                 className="w-4 h-4 text-indigo-200"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth={2}
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
//                 />
//               </svg>
//               <h2 className="text-sm font-medium text-white">
//                 Rule Configuration
//               </h2>
//             </div>
//             <div className="p-5">
//               <p className="text-sm text-gray-500">
//                 Scheme ID :{" "}
//                 <span className="font-mono font-medium text-indigo-600">
//                   {schemeId}
//                 </span>
//               </p>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }





import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { useNavigate, useParams } from "react-router-dom";

// ─── Types ────────────────────────────────────────────────────────────────────

type Mode = "create" | "edit" | "view";

interface FormData {
  scheme_name: string;
  scheme_code: string;
  scheme_type: string;
  priority: number;
  start_date: string;
  end_date: string;
  status: string;
  remarks: string;
}

interface RuleData {
  apply_level: string;
  product_id: string;
  brand: string;
  category_name: string;
  category_type: string;
  min_qty: string;
  max_qty: string;
  min_value: string;
  max_value: string;
  benefit_type: string;
  buy_qty: string;
  free_qty: string;
  discount_percent: string;
  flat_amount: string;
  cashback_amount: string;
  gift_name: string;
}

interface SavedRule extends RuleData {
  id: number;
}

const INITIAL_FORM: FormData = {
  scheme_name: "",
  scheme_code: "",
  scheme_type: "BUY_X_GET_Y",
  priority: 1,
  start_date: "",
  end_date: "",
  status: "ACTIVE",
  remarks: "",
};

const EMPTY_RULE: RuleData = {
  apply_level: "BRAND",
  product_id: "",
  brand: "",
  category_name: "",
  category_type: "",
  min_qty: "",
  max_qty: "",
  min_value: "",
  max_value: "",
  benefit_type: "BUY_X_GET_Y",
  buy_qty: "",
  free_qty: "",
  discount_percent: "",
  flat_amount: "",
  cashback_amount: "",
  gift_name: "",
};

const SCHEME_TYPES = [
  { value: "BUY_X_GET_Y", label: "Buy X Get Y" },
  { value: "PERCENTAGE_DISCOUNT", label: "Percentage Discount" },
  { value: "FLAT_DISCOUNT", label: "Flat Discount" },
  { value: "SLAB_DISCOUNT", label: "Slab Discount" },
  { value: "CASHBACK", label: "Cashback" },
  { value: "GIFT", label: "Gift" },
];

const STATUS_OPTIONS = [
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
];

const STATUS_BADGE: Record<string, string> = {
  ACTIVE: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200",
  INACTIVE: "bg-gray-100 text-gray-500 ring-1 ring-gray-200",
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function benefitSummary(rule: RuleData): string {
  switch (rule.benefit_type) {
    case "BUY_X_GET_Y":
      return `Buy ${rule.buy_qty || "?"} Get ${rule.free_qty || "?"}`;
    case "PERCENTAGE_DISCOUNT":
      return `${rule.discount_percent || "?"}% Discount`;
    case "FLAT_DISCOUNT":
      return `₹${rule.flat_amount || "?"} Flat Discount`;
    case "CASHBACK":
      return `₹${rule.cashback_amount || "?"} Cashback`;
    case "GIFT":
      return `Gift: ${rule.gift_name || "?"}`;
    default:
      return rule.benefit_type;
  }
}

function applyTarget(rule: RuleData): string {
  switch (rule.apply_level) {
    case "BRAND":
      return rule.brand || "—";
    case "PRODUCT":
      return rule.product_id || "—";
    case "CATEGORY":
      return rule.category_name || "—";
    case "CATEGORY_TYPE":
      return rule.category_type || "—";
    default:
      return "All";
  }
}

// ─── Reusable Field Components ────────────────────────────────────────────────

function FieldWrapper({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

function ViewValue({ value }: { value: string | number }) {
  return (
    <p className="text-sm font-medium text-gray-800 py-2 px-3 bg-gray-50 border border-gray-200 rounded-lg min-h-[38px]">
      {value || <span className="text-gray-400 font-normal">—</span>}
    </p>
  );
}

const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-800 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition";

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SchemeFormPage({ mode }: { mode?: Mode }) {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const resolvedMode: Mode = mode ?? (id ? "edit" : "create");

  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [schemeId, setSchemeId] = useState<number | null>(null);
  const [ruleData, setRuleData] = useState<RuleData>({ ...EMPTY_RULE });
  const [savedRules, setSavedRules] = useState<SavedRule[]>([]);
  const [editingRuleId, setEditingRuleId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [ruleLoading, setRuleLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  // ── Fetch existing scheme for edit / view ──
  useEffect(() => {
    if ((resolvedMode === "edit" || resolvedMode === "view") && id) {
      const fetchScheme = async () => {
        try {
          setFetching(true);
          const response = await api.get(`/schemes/${id}`);
          setFormData(response.data);
          setSchemeId(response.data.id);
          const rulesResponse = await api.get(`/schemes/${id}/rules`);
          setSavedRules(rulesResponse.data || []);
        } catch (error) {
          console.error("Failed to fetch scheme", error);
        } finally {
          setFetching(false);
        }
      };
      fetchScheme();
    }
  }, [id, resolvedMode]);

  // ── Field change handler ──
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // ── Validation ──
  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.scheme_name.trim())
      newErrors.scheme_name = "Scheme name is required.";
    if (!formData.scheme_code.trim())
      newErrors.scheme_code = "Scheme code is required.";
    if (!formData.start_date)
      newErrors.start_date = "Start date is required.";
    if (!formData.end_date)
      newErrors.end_date = "End date is required.";
    if (
      formData.start_date &&
      formData.end_date &&
      formData.end_date < formData.start_date
    )
      newErrors.end_date = "End date must be after start date.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Save Scheme Header ──
  const handleSave = async () => {
    if (!validate()) return;
    try {
      setLoading(true);
      if (resolvedMode === "create") {
        const response = await api.post(
            "/schemes/",
            formData
          );
          
          console.log(
            "SCHEME RESPONSE:",
            response.data
          );
          
          if (response.data?.id) {
            setSchemeId(response.data.id);
          }
          
          alert("Scheme Header Saved");
      } else {
        await api.put(`/schemes/${id}/`, formData);
      }
      alert("Scheme Header Saved");
    } catch (error: any) {
      console.error("SCHEME SAVE ERROR", error);
      const msg =
        error?.response?.data?.detail ||
        "Failed to save scheme. Please try again.";
      setErrors({ scheme_name: msg });
    } finally {
      setLoading(false);
    }
  };

  // ── Save / Update Rule ──
  const saveRule = async () => {
    try {
      setRuleLoading(true);

      const payload = {
        scheme_id: schemeId,
      
        ...ruleData,
      
        product_id:
          ruleData.product_id === ""
            ? null
            : Number(ruleData.product_id),
      
        discount_percent:
          ruleData.discount_percent === ""
            ? null
            : Number(ruleData.discount_percent),
      
        flat_amount:
          ruleData.flat_amount === ""
            ? null
            : Number(ruleData.flat_amount),
      
        cashback_amount:
          ruleData.cashback_amount === ""
            ? null
            : Number(ruleData.cashback_amount),
      };

      if (editingRuleId) {
        // ── Update existing rule ──
        await api.put(`/schemes/rules/${editingRuleId}`, payload);
        const rulesResponse = await api.get(`/schemes/${schemeId}/rules`);
        setSavedRules(rulesResponse.data || []);
      } else {
        // ── Create new rule ──
        const response = await api.post("/schemes/rules", payload);
        setSavedRules((prev) => [
          ...prev,
          { id: response.data.id, ...ruleData },
        ]);
      }

      setRuleData({ ...EMPTY_RULE });
      setEditingRuleId(null);
      alert(editingRuleId ? "Rule Updated" : "Rule Saved");
    } catch (error) {
      console.error(error);
      alert("Failed to save rule");
    } finally {
      setRuleLoading(false);
    }
  };

  // ── Delete Rule ──
  const deleteRule = async (ruleId: number) => {
    try {
      await api.delete(`/schemes/rules/${ruleId}`);
      const rulesResponse = await api.get(`/schemes/${schemeId}/rules`);
      setSavedRules(rulesResponse.data || []);
    } catch (error) {
      console.error(error);
      alert("Failed to delete rule");
    }
  };

  // ── Cancel Edit ──
  const cancelEdit = () => {
    setRuleData({ ...EMPTY_RULE });
    setEditingRuleId(null);
  };

  // ── Derived labels ──
  const pageTitle =
    resolvedMode === "create"
      ? "Create Scheme"
      : resolvedMode === "edit"
      ? "Edit Scheme"
      : "Scheme Details";

  const schemeTypeLabel =
    SCHEME_TYPES.find((t) => t.value === formData.scheme_type)?.label ??
    formData.scheme_type;

  const isView = resolvedMode === "view";

  // ── Loading skeleton ──
  if (fetching) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-gray-400">
          <svg className="w-6 h-6 animate-spin text-indigo-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          <span className="text-sm">Loading scheme…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* ── Page Header ── */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={() => navigate("/schemes")}
              className="text-gray-400 hover:text-indigo-600 transition-colors"
              aria-label="Back to schemes"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="text-sm text-gray-400">Scheme Master</span>
            <span className="text-gray-300">/</span>
            <span className="text-sm text-indigo-600 font-medium">{pageTitle}</span>
          </div>
          <h1 className="text-xl font-semibold text-gray-900 tracking-tight">{pageTitle}</h1>
          {resolvedMode === "view" && formData.scheme_code && (
            <p className="text-sm text-gray-500 mt-0.5 font-mono">{formData.scheme_code}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isView && (
            <button
              onClick={() => navigate(`/schemes/edit/${id}`)}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H7v-3a2 2 0 01.586-1.414z" />
              </svg>
              Edit Scheme
            </button>
          )}
          <button
            onClick={() => navigate("/schemes")}
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 border border-gray-200 bg-white hover:bg-gray-50 px-4 py-2 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            {isView ? "Close" : "Cancel"}
          </button>
        </div>
      </div>

      {/* ── Global Error Banner ── */}
      {errors.scheme_name && errors.scheme_name.includes("Failed") && (
        <div className="mb-4 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
          {errors.scheme_name}
        </div>
      )}

      <div className="space-y-5">

        {/* ── Section 1: Basic Info ── */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 bg-indigo-600 flex items-center gap-2">
            <svg className="w-4 h-4 text-indigo-200" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0121 9.414V19a2 2 0 01-2 2z" />
            </svg>
            <h2 className="text-sm font-medium text-white">Basic Information</h2>
          </div>

          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">

            <FieldWrapper label="Scheme Name">
              {isView ? (
                <ViewValue value={formData.scheme_name} />
              ) : (
                <>
                  <input
                    type="text"
                    name="scheme_name"
                    value={formData.scheme_name}
                    onChange={handleChange}
                    placeholder="e.g. Summer Cashback Offer"
                    className={`${inputClass} ${errors.scheme_name ? "border-red-400 focus:ring-red-400" : ""}`}
                  />
                  {errors.scheme_name && (
                    <p className="mt-1 text-xs text-red-500">{errors.scheme_name}</p>
                  )}
                </>
              )}
            </FieldWrapper>

            <FieldWrapper label="Scheme Code">
              {isView ? (
                <p className="text-sm font-mono font-medium text-indigo-600 py-2 px-3 bg-indigo-50 border border-indigo-100 rounded-lg min-h-[38px]">
                  {formData.scheme_code}
                </p>
              ) : (
                <>
                  <input
                    type="text"
                    name="scheme_code"
                    value={formData.scheme_code}
                    onChange={handleChange}
                    placeholder="e.g. SCH-001"
                    className={`${inputClass} font-mono ${errors.scheme_code ? "border-red-400 focus:ring-red-400" : ""}`}
                  />
                  {errors.scheme_code && (
                    <p className="mt-1 text-xs text-red-500">{errors.scheme_code}</p>
                  )}
                </>
              )}
            </FieldWrapper>

            <FieldWrapper label="Scheme Type">
              {isView ? (
                <p className="text-sm font-medium text-indigo-600 py-2 px-3 bg-indigo-50 border border-indigo-100 rounded-lg min-h-[38px]">
                  {schemeTypeLabel}
                </p>
              ) : (
                <select name="scheme_type" value={formData.scheme_type} onChange={handleChange} className={inputClass}>
                  {SCHEME_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              )}
            </FieldWrapper>

            <FieldWrapper label="Priority">
              {isView ? (
                <ViewValue value={formData.priority} />
              ) : (
                <input
                  type="number"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  min={1}
                  className={inputClass}
                />
              )}
            </FieldWrapper>

          </div>
        </div>

        {/* ── Section 2: Schedule & Status ── */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 bg-indigo-600 flex items-center gap-2">
            <svg className="w-4 h-4 text-indigo-200" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <h2 className="text-sm font-medium text-white">Schedule &amp; Status</h2>
          </div>

          <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-5">

            <FieldWrapper label="Start Date">
              {isView ? (
                <ViewValue value={formData.start_date} />
              ) : (
                <>
                  <input
                    type="date"
                    name="start_date"
                    value={formData.start_date}
                    onChange={handleChange}
                    className={`${inputClass} ${errors.start_date ? "border-red-400 focus:ring-red-400" : ""}`}
                  />
                  {errors.start_date && (
                    <p className="mt-1 text-xs text-red-500">{errors.start_date}</p>
                  )}
                </>
              )}
            </FieldWrapper>

            <FieldWrapper label="End Date">
              {isView ? (
                <ViewValue value={formData.end_date} />
              ) : (
                <>
                  <input
                    type="date"
                    name="end_date"
                    value={formData.end_date}
                    onChange={handleChange}
                    className={`${inputClass} ${errors.end_date ? "border-red-400 focus:ring-red-400" : ""}`}
                  />
                  {errors.end_date && (
                    <p className="mt-1 text-xs text-red-500">{errors.end_date}</p>
                  )}
                </>
              )}
            </FieldWrapper>

            <FieldWrapper label="Status">
              {isView ? (
                <div className="py-2 px-3 min-h-[38px] flex items-center">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_BADGE[formData.status] ?? STATUS_BADGE.INACTIVE}`}>
                    {formData.status}
                  </span>
                </div>
              ) : (
                <select name="status" value={formData.status} onChange={handleChange} className={inputClass}>
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              )}
            </FieldWrapper>

          </div>
        </div>

        {/* ── Section 3: Remarks ── */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 bg-indigo-600 flex items-center gap-2">
            <svg className="w-4 h-4 text-indigo-200" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
            <h2 className="text-sm font-medium text-white">Remarks</h2>
          </div>
          <div className="p-5">
            {isView ? (
              <p className="text-sm text-gray-700 py-2 px-3 bg-gray-50 border border-gray-200 rounded-lg min-h-[80px] whitespace-pre-wrap">
                {formData.remarks || <span className="text-gray-400">No remarks added.</span>}
              </p>
            ) : (
              <textarea
                rows={4}
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                placeholder="Add any notes or remarks about this scheme…"
                className={`${inputClass} resize-none`}
              />
            )}
          </div>
        </div>

        {/* ── Footer Actions (create / edit only) ── */}
        {!isView && (
          <div className="flex items-center justify-between bg-white border border-gray-200 rounded-xl px-5 py-4 shadow-sm">
            <p className="text-xs text-gray-400">
              {resolvedMode === "create"
                ? "All fields marked are required before saving."
                : "Changes will be saved immediately on submit."}
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("/schemes")}
                className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors"
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Saving…
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {resolvedMode === "create" ? "Save Scheme" : "Update Scheme"}
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* DEBUG */}

    <div className="bg-yellow-100 border p-2 rounded mb-3">
    Current Scheme ID:
    <b> {String(schemeId)}</b>
    </div>

    {/* ── Rule Configuration (appears after scheme header is saved) ── */}

    {schemeId && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 bg-indigo-600 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-indigo-200" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                <h2 className="text-sm font-medium text-white">
                  {editingRuleId ? "Edit Rule" : "Rule Configuration"}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {editingRuleId && (
                  <span className="text-xs text-amber-200 bg-amber-600/40 border border-amber-400/30 px-2.5 py-1 rounded font-medium">
                    Editing Rule #{editingRuleId}
                  </span>
                )}
                <span className="font-mono text-xs text-indigo-200 bg-indigo-700 px-2.5 py-1 rounded">
                  Scheme #{schemeId}
                </span>
              </div>
            </div>

            <div className="p-5 space-y-5">

              {/* Row 1: Apply Level + Benefit Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FieldWrapper label="Apply Level">
                  <select
                    value={ruleData.apply_level}
                    onChange={(e) =>
                      setRuleData({
                        ...ruleData,
                        apply_level: e.target.value,
                        product_id: "",
                        brand: "",
                        category_name: "",
                        category_type: "",
                      })
                    }
                    className={inputClass}
                  >
                    <option value="ALL">All</option>
                    <option value="PRODUCT">Product</option>
                    <option value="BRAND">Brand</option>
                    <option value="CATEGORY">Category</option>
                    <option value="CATEGORY_TYPE">Category Type</option>
                  </select>
                </FieldWrapper>

                <FieldWrapper label="Benefit Type">
                  <select
                    value={ruleData.benefit_type}
                    onChange={(e) =>
                      setRuleData({
                        ...ruleData,
                        benefit_type: e.target.value,
                        buy_qty: "",
                        free_qty: "",
                        discount_percent: "",
                        flat_amount: "",
                        cashback_amount: "",
                        gift_name: "",
                      })
                    }
                    className={inputClass}
                  >
                    <option value="BUY_X_GET_Y">Buy X Get Y</option>
                    <option value="PERCENTAGE_DISCOUNT">Percentage Discount</option>
                    <option value="FLAT_DISCOUNT">Flat Discount</option>
                    <option value="CASHBACK">Cashback</option>
                    <option value="GIFT">Gift</option>
                  </select>
                </FieldWrapper>
              </div>

              {/* Row 2: Dynamic Apply Level target field */}
              {ruleData.apply_level !== "ALL" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {ruleData.apply_level === "BRAND" && (
                    <FieldWrapper label="Brand">
                      <input
                        type="text"
                        value={ruleData.brand}
                        onChange={(e) => setRuleData({ ...ruleData, brand: e.target.value })}
                        placeholder="e.g. Nike"
                        className={inputClass}
                      />
                    </FieldWrapper>
                  )}
                  {ruleData.apply_level === "PRODUCT" && (
                    <FieldWrapper label="Product ID">
                      <input
                        type="text"
                        value={ruleData.product_id}
                        onChange={(e) => setRuleData({ ...ruleData, product_id: e.target.value })}
                        placeholder="e.g. PROD-001"
                        className={inputClass}
                      />
                    </FieldWrapper>
                  )}
                  {ruleData.apply_level === "CATEGORY" && (
                    <FieldWrapper label="Category">
                      <input
                        type="text"
                        value={ruleData.category_name}
                        onChange={(e) => setRuleData({ ...ruleData, category_name: e.target.value })}
                        placeholder="e.g. Footwear"
                        className={inputClass}
                      />
                    </FieldWrapper>
                  )}
                  {ruleData.apply_level === "CATEGORY_TYPE" && (
                    <FieldWrapper label="Category Type">
                      <input
                        type="text"
                        value={ruleData.category_type}
                        onChange={(e) => setRuleData({ ...ruleData, category_type: e.target.value })}
                        placeholder="e.g. Sports"
                        className={inputClass}
                      />
                    </FieldWrapper>
                  )}
                </div>
              )}

              {/* Row 3: Min Qty + Max Qty */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FieldWrapper label="Min Qty">
                  <input
                    type="number"
                    value={ruleData.min_qty}
                    onChange={(e) => setRuleData({ ...ruleData, min_qty: e.target.value })}
                    placeholder="0"
                    className={inputClass}
                  />
                </FieldWrapper>
                <FieldWrapper label="Max Qty">
                  <input
                    type="number"
                    value={ruleData.max_qty}
                    onChange={(e) => setRuleData({ ...ruleData, max_qty: e.target.value })}
                    placeholder="0"
                    className={inputClass}
                  />
                </FieldWrapper>
              </div>

              {/* Row 4: Min Value + Max Value */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FieldWrapper label="Min Value (₹)">
                  <input
                    type="number"
                    value={ruleData.min_value}
                    onChange={(e) => setRuleData({ ...ruleData, min_value: e.target.value })}
                    placeholder="0"
                    className={inputClass}
                  />
                </FieldWrapper>
                <FieldWrapper label="Max Value (₹)">
                  <input
                    type="number"
                    value={ruleData.max_value}
                    onChange={(e) => setRuleData({ ...ruleData, max_value: e.target.value })}
                    placeholder="0"
                    className={inputClass}
                  />
                </FieldWrapper>
              </div>

              {/* Row 5: Dynamic Benefit Fields */}
              {ruleData.benefit_type === "BUY_X_GET_Y" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FieldWrapper label="Buy Qty">
                    <input
                      type="number"
                      value={ruleData.buy_qty}
                      onChange={(e) => setRuleData({ ...ruleData, buy_qty: e.target.value })}
                      placeholder="e.g. 2"
                      className={inputClass}
                    />
                  </FieldWrapper>
                  <FieldWrapper label="Free Qty">
                    <input
                      type="number"
                      value={ruleData.free_qty}
                      onChange={(e) => setRuleData({ ...ruleData, free_qty: e.target.value })}
                      placeholder="e.g. 1"
                      className={inputClass}
                    />
                  </FieldWrapper>
                </div>
              )}

              {ruleData.benefit_type === "PERCENTAGE_DISCOUNT" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FieldWrapper label="Discount Percent (%)">
                    <input
                      type="number"
                      value={ruleData.discount_percent}
                      onChange={(e) => setRuleData({ ...ruleData, discount_percent: e.target.value })}
                      placeholder="e.g. 10"
                      className={inputClass}
                    />
                  </FieldWrapper>
                </div>
              )}

              {ruleData.benefit_type === "FLAT_DISCOUNT" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FieldWrapper label="Flat Amount (₹)">
                    <input
                      type="number"
                      value={ruleData.flat_amount}
                      onChange={(e) => setRuleData({ ...ruleData, flat_amount: e.target.value })}
                      placeholder="e.g. 50"
                      className={inputClass}
                    />
                  </FieldWrapper>
                </div>
              )}

              {ruleData.benefit_type === "CASHBACK" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FieldWrapper label="Cashback Amount (₹)">
                    <input
                      type="number"
                      value={ruleData.cashback_amount}
                      onChange={(e) => setRuleData({ ...ruleData, cashback_amount: e.target.value })}
                      placeholder="e.g. 100"
                      className={inputClass}
                    />
                  </FieldWrapper>
                </div>
              )}

              {ruleData.benefit_type === "GIFT" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FieldWrapper label="Gift Name">
                    <input
                      type="text"
                      value={ruleData.gift_name}
                      onChange={(e) => setRuleData({ ...ruleData, gift_name: e.target.value })}
                      placeholder="e.g. Tote Bag"
                      className={inputClass}
                    />
                  </FieldWrapper>
                </div>
              )}

              {/* Save / Update Rule Button */}
              <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100">
                {editingRuleId && (
                  <button
                    onClick={cancelEdit}
                    className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel Edit
                  </button>
                )}
                <button
                  onClick={saveRule}
                  disabled={ruleLoading}
                  className={`inline-flex items-center gap-2 text-white text-sm font-medium px-6 py-2 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${
                    editingRuleId
                      ? "bg-amber-500 hover:bg-amber-600 active:bg-amber-700"
                      : "bg-green-600 hover:bg-green-700 active:bg-green-800"
                  }`}
                >
                  {ruleLoading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Saving…
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {editingRuleId ? "Update Rule" : "Save Rule"}
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        )}

        {/* ── Rule List ── */}
        {savedRules.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 bg-indigo-600 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-indigo-200" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <h2 className="text-sm font-medium text-white">Saved Rules</h2>
              </div>
              <span className="text-xs text-indigo-200 bg-indigo-700 px-2.5 py-1 rounded font-mono">
                {savedRules.length} rule{savedRules.length !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">#</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Apply Level</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Target</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Qty Range</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Value Range</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Benefit</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {savedRules.map((rule, idx) => (
                    <tr
                      key={rule.id}
                      className={`transition-colors ${
                        editingRuleId === rule.id
                          ? "bg-amber-50 border-l-2 border-amber-400"
                          : "hover:bg-indigo-50/30"
                      }`}
                    >
                      <td className="px-4 py-3 text-gray-400 font-mono text-xs">#{idx + 1}</td>
                      <td className="px-4 py-3">
                        <span className="text-xs font-medium text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                          {rule.apply_level}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-700 text-xs">{applyTarget(rule)}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">
                        {rule.min_qty || rule.max_qty ? (
                          `${rule.min_qty || "0"} – ${rule.max_qty || "∞"}`
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">
                        {rule.min_value || rule.max_value ? (
                          `₹${rule.min_value || "0"} – ₹${rule.max_value || "∞"}`
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs font-medium text-green-700 bg-green-50 border border-green-100 px-2 py-0.5 rounded">
                          {benefitSummary(rule)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              const { id: ruleId, ...rest } = rule;
                              setEditingRuleId(ruleId);
                              setRuleData(rest);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className={`text-xs border px-2.5 py-1 rounded-md transition-colors ${
                              editingRuleId === rule.id
                                ? "text-amber-700 border-amber-300 bg-amber-100"
                                : "text-indigo-600 border-indigo-200 bg-indigo-50 hover:bg-indigo-100"
                            }`}
                          >
                            {editingRuleId === rule.id ? "Editing…" : "Edit"}
                          </button>
                          <button
                            onClick={() => deleteRule(rule.id)}
                            className="text-xs text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 px-2.5 py-1 rounded-md transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}