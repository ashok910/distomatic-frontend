// // // src/pages/products/ProductETLPage.tsx
// // //
// // // Product ETL / Import UI.
// // // Flow: Upload -> Mapping (source column -> target field -> rule) ->
// // //       Validation (cross-verify against backend) -> Import Result.
// // //
// // // Talks to the FastAPI product_etl_router via src/services/productEtlApi.ts.
// // // Does not modify or introduce any backend endpoints.

// // import { useEffect, useRef, useState } from "react";
// // import type { ChangeEvent, DragEvent } from "react";
// // import {
// //   fetchTargetFields,
// //   getApiErrorMessage,
// //   importFile,
// //   previewFile,
// //   validateMapping,
// // } from "../../services/productEtlApi";
// // import type {
// //   ColumnMapping,
// //   EtlStep,
// //   ImportResult,
// //   MappingPayload,
// //   PreviewData,
// //   TargetField,
// //   TransformRule,
// //   ValidationResult,
// // } from "../../types/productEtl";
// // import { TRANSFORM_RULES } from "../../types/productEtl";

// // // ---------------------------------------------------------------------------
// // // Rule auto-suggestion — based on the "RULE DEFAULTS" section of the spec.
// // // Purely a UI convenience; the user can always override it.
// // // ---------------------------------------------------------------------------

// // const DECIMAL_TARGETS = new Set(["gst", "purchase_price", "selling_price", "mrp"]);
// // const INTEGER_TARGETS = new Set(["pcs_per_box", "box_per_crate", "shelf_life"]);
// // const BOOLEAN_TARGETS = new Set(["return_allow", "purchase_order_enable"]);

// // function suggestRule(targetKey: string | null): TransformRule {
// //   if (!targetKey) return "direct";
// //   if (DECIMAL_TARGETS.has(targetKey)) return "decimal";
// //   if (INTEGER_TARGETS.has(targetKey)) return "integer";
// //   if (BOOLEAN_TARGETS.has(targetKey)) return "boolean";
// //   return "direct";
// // }

// // function buildMappingPayload(rows: ColumnMapping[]): MappingPayload {
// //   return {
// //     mappings: rows
// //       .filter((r) => !!r.target)
// //       .map((r) => ({ source: r.source, target: r.target as string, rule: r.rule })),
// //   };
// // }

// // const STAGES: { key: EtlStep; num: string; label: string; hint: string }[] = [
// //   { key: "upload", num: "1", label: "Upload", hint: "Choose a file" },
// //   { key: "mapping", num: "2", label: "Mapping", hint: "Match columns" },
// //   { key: "validation", num: "3", label: "Validation", hint: "Cross-verify" },
// //   { key: "result", num: "4", label: "Import Result", hint: "Review outcome" },
// // ];
// // const STEP_ORDER: EtlStep[] = ["upload", "mapping", "validation", "result"];

// // // ---------------------------------------------------------------------------
// // // Small inline icons (no icon-library dependency)
// // // ---------------------------------------------------------------------------

// // function IconUpload({ className = "" }: { className?: string }) {
// //   return (
// //     <svg viewBox="0 0 24 24" fill="none" className={className}>
// //       <path d="M12 16V4M12 4L7 9M12 4l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
// //       <path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
// //     </svg>
// //   );
// // }
// // function IconCheck({ className = "" }: { className?: string }) {
// //   return (
// //     <svg viewBox="0 0 24 24" fill="none" className={className}>
// //       <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
// //     </svg>
// //   );
// // }
// // function IconAlert({ className = "" }: { className?: string }) {
// //   return (
// //     <svg viewBox="0 0 24 24" fill="none" className={className}>
// //       <path d="M12 9v4m0 4h.01M10.6 3.9 2.7 18.3a1.6 1.6 0 0 0 1.4 2.4h15.8a1.6 1.6 0 0 0 1.4-2.4L13.4 3.9a1.6 1.6 0 0 0-2.8 0Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
// //     </svg>
// //   );
// // }
// // function IconFile({ className = "" }: { className?: string }) {
// //   return (
// //     <svg viewBox="0 0 24 24" fill="none" className={className}>
// //       <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
// //       <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
// //     </svg>
// //   );
// // }

// // // ---------------------------------------------------------------------------
// // // Stepper
// // // ---------------------------------------------------------------------------

// // function Stepper({ step }: { step: EtlStep }) {
// //   const currentIndex = STEP_ORDER.indexOf(step);
// //   return (
// //     <div className="mb-8 flex items-center gap-2">
// //       {STAGES.map((stage, i) => {
// //         const state: "done" | "active" | "pending" =
// //           i < currentIndex ? "done" : i === currentIndex ? "active" : "pending";
// //         return (
// //           <div key={stage.key} className="flex flex-1 items-center gap-2">
// //             <div className="flex items-center gap-2.5">
// //               <div
// //                 className={
// //                   "flex h-8 w-8 flex-none items-center justify-center rounded-full border font-mono text-[12px] " +
// //                   (state === "done"
// //                     ? "border-[#2F6F5E] bg-[#2F6F5E] text-white"
// //                     : state === "active"
// //                     ? "border-[#2F6F5E] bg-[#EAF2EF] text-[#2F6F5E] ring-2 ring-[#2F6F5E]/30"
// //                     : "border-[#E2E4E0] bg-white text-slate-400")
// //                 }
// //               >
// //                 {state === "done" ? <IconCheck className="h-4 w-4" /> : stage.num}
// //               </div>
// //               <div className="hidden sm:block">
// //                 <div className={"text-sm font-medium " + (state === "pending" ? "text-slate-400" : "text-[#12141C]")}>
// //                   {stage.label}
// //                 </div>
// //                 <div className="text-[11px] text-slate-400">{stage.hint}</div>
// //               </div>
// //             </div>
// //             {i < STAGES.length - 1 && (
// //               <span className={"h-px flex-1 " + (i < currentIndex ? "bg-[#2F6F5E]" : "bg-[#E2E4E0]")} />
// //             )}
// //           </div>
// //         );
// //       })}
// //     </div>
// //   );
// // }

// // function StatCard({ label, value, tone = "neutral" }: { label: string; value: number; tone?: "neutral" | "good" | "bad" }) {
// //   const toneClasses = { neutral: "text-[#12141C]", good: "text-[#2F6F5E]", bad: "text-[#B34438]" }[tone];
// //   return (
// //     <div className="flex-1 min-w-[130px] rounded-xl border border-[#E2E4E0] bg-white px-4 py-3.5">
// //       <div className={`font-mono text-2xl font-semibold ${toneClasses}`}>{value}</div>
// //       <div className="mt-1 text-[11px] uppercase tracking-wide text-slate-400">{label}</div>
// //     </div>
// //   );
// // }

// // // ---------------------------------------------------------------------------
// // // Main component
// // // ---------------------------------------------------------------------------

// // export default function ProductETLPage() {
// //   const [step, setStep] = useState<EtlStep>("upload");
// //   const [file, setFile] = useState<File | null>(null);
// //   const [dragActive, setDragActive] = useState(false);
// //   const [loading, setLoading] = useState(false);
// //   const [errorMsg, setErrorMsg] = useState("");
// //   const inputRef = useRef<HTMLInputElement>(null);

// //   // Definitive target field list from GET /target-fields.
// //   const [targetFields, setTargetFields] = useState<TargetField[]>([]);
// //   const [targetFieldsLoading, setTargetFieldsLoading] = useState(true);

// //   const [previewData, setPreviewData] = useState<PreviewData | null>(null);
// //   const [mappingRows, setMappingRows] = useState<ColumnMapping[]>([]);
// //   // Columns where the user has manually overridden the rule — auto-suggest
// //   // stops touching the rule for these once the target changes again.
// //   const [ruleTouched, setRuleTouched] = useState<Set<string>>(new Set());

// //   const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
// //   // The exact mapping payload used for the validation call. Re-used verbatim
// //   // for the import call, per the "same file, same mapping" requirement.
// //   const [confirmedMapping, setConfirmedMapping] = useState<MappingPayload | null>(null);

// //   const [result, setResult] = useState<ImportResult | null>(null);

// //   // Load the target field list once, up front, so the mapping screen never
// //   // has to block on it.
// //   useEffect(() => {
// //     let cancelled = false;
// //     (async () => {
// //       try {
// //         const fields = await fetchTargetFields();
// //         if (!cancelled) setTargetFields(fields);
// //       } catch (err) {
// //         if (!cancelled) {
// //           setErrorMsg(getApiErrorMessage(err, "Couldn't load target fields."));
// //         }
// //       } finally {
// //         if (!cancelled) setTargetFieldsLoading(false);
// //       }
// //     })();
// //     return () => {
// //       cancelled = true;
// //     };
// //   }, []);

// //   // ---- Stage 1: Upload -----------------------------------------------

// //   const pickFile = async (f: File | null | undefined) => {
// //     if (!f) return;
// //     if (!/\.(csv|xlsx|xls)$/i.test(f.name)) {
// //       setErrorMsg("Please choose a .csv or .xlsx file.");
// //       return;
// //     }
// //     setErrorMsg("");
// //     setFile(f);
// //     setLoading(true);
// //     try {
// //       const data = await previewFile(f);
// //       setPreviewData(data);

// //       // Prefer the definitive list from /target-fields; fall back to the
// //       // list embedded in the preview response if that call hasn't
// //       // resolved yet.
// //       const fields = targetFields.length ? targetFields : data.target_fields;

// //       const rows: ColumnMapping[] = data.source_columns.map((col) => {
// //         const target = data.suggested_mapping?.[col] ?? null;
// //         return { source: col, target, rule: suggestRule(target) };
// //       });
// //       setMappingRows(rows);
// //       setRuleTouched(new Set());
// //       if (!targetFields.length && fields.length) setTargetFields(fields);

// //       setStep("mapping");
// //     } catch (err) {
// //       setErrorMsg(getApiErrorMessage(err, "Couldn't read that file."));
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleDrop = (e: DragEvent<HTMLDivElement>) => {
// //     e.preventDefault();
// //     setDragActive(false);
// //     pickFile(e.dataTransfer.files?.[0]);
// //   };

// //   // ---- Stage 2: Mapping -------------------------------------------------

// //   const updateTarget = (source: string, target: string) => {
// //     setMappingRows((prev) =>
// //       prev.map((row) => {
// //         if (row.source !== source) return row;
// //         const nextTarget = target || null;
// //         const nextRule = ruleTouched.has(source) ? row.rule : suggestRule(nextTarget);
// //         return { ...row, target: nextTarget, rule: nextRule };
// //       })
// //     );
// //   };

// //   const updateRule = (source: string, rule: TransformRule) => {
// //     setRuleTouched((prev) => new Set(prev).add(source));
// //     setMappingRows((prev) => prev.map((row) => (row.source === source ? { ...row, rule } : row)));
// //   };

// //   const mappedTargets = new Set(mappingRows.map((r) => r.target).filter(Boolean));
// //   const missingRequired = targetFields.filter((f) => f.required && !mappedTargets.has(f.key));

// //   const handleValidate = async () => {
// //     if (!file || missingRequired.length > 0) return;
// //     setLoading(true);
// //     setErrorMsg("");
// //     try {
// //       const payload = buildMappingPayload(mappingRows);
// //       const data = await validateMapping(file, payload);
// //       setConfirmedMapping(payload);
// //       setValidationResult(data);
// //       setStep("validation");
// //     } catch (err) {
// //       setErrorMsg(getApiErrorMessage(err, "Validation failed."));
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // ---- Stage 3: Validation -----------------------------------------------

// //   const handleImport = async () => {
// //     if (!file || !confirmedMapping || !validationResult?.ready_to_import) return;
// //     setLoading(true);
// //     setErrorMsg("");
// //     try {
// //       // Same file, same mapping payload used for validation.
// //       const data = await importFile(file, confirmedMapping);
// //       setResult(data);
// //       setStep("result");
// //     } catch (err) {
// //       setErrorMsg(getApiErrorMessage(err, "Import failed."));
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const backToMapping = () => {
// //     setValidationResult(null);
// //     setConfirmedMapping(null);
// //     setStep("mapping");
// //   };

// //   // ---- Reset --------------------------------------------------------------

// //   const reset = () => {
// //     setFile(null);
// //     setPreviewData(null);
// //     setMappingRows([]);
// //     setRuleTouched(new Set());
// //     setValidationResult(null);
// //     setConfirmedMapping(null);
// //     setResult(null);
// //     setErrorMsg("");
// //     setStep("upload");
// //     if (inputRef.current) inputRef.current.value = "";
// //   };

// //   const targetLabel = (key: string | null) => {
// //     if (!key) return "Not Mapped";
// //     return targetFields.find((f) => f.key === key)?.label || key;
// //   };
// //   const ruleLabel = (rule: TransformRule) => TRANSFORM_RULES.find((r) => r.value === rule)?.label || rule;

// //   return (
// //     <div className="min-h-full bg-[#F4F5F3] px-4 py-10 sm:px-8">
// //       <div className="mx-auto max-w-5xl">
// //         <div className="mb-8">
// //           <div className="font-mono text-[11px] uppercase tracking-widest text-[#2F6F5E]">Product ETL</div>
// //           <h1 className="mt-1 text-2xl font-semibold text-[#12141C]">Import products</h1>
// //           <p className="mt-1.5 max-w-xl text-sm text-slate-500">
// //             Upload a CSV or Excel file, confirm the column mapping, cross-verify the data, then import.
// //           </p>
// //         </div>

// //         {errorMsg && (
// //           <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#B34438]/25 bg-[#FBEAE8] px-4 py-3 text-sm text-[#8A342A]">
// //             <IconAlert className="mt-0.5 h-4 w-4 flex-none" />
// //             <span>{errorMsg}</span>
// //           </div>
// //         )}

// //         <Stepper step={step} />

// //         {/* STAGE 1: Upload */}
// //         {step === "upload" && (
// //           <div
// //             onDragOver={(e) => {
// //               e.preventDefault();
// //               setDragActive(true);
// //             }}
// //             onDragLeave={() => setDragActive(false)}
// //             onDrop={handleDrop}
// //             onClick={() => inputRef.current?.click()}
// //             role="button"
// //             tabIndex={0}
// //             onKeyDown={(e) => {
// //               if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
// //             }}
// //             className={
// //               "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-8 py-16 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6F5E] " +
// //               (dragActive ? "border-[#2F6F5E] bg-[#EAF2EF]" : "border-[#D8DAD5] bg-white hover:border-[#2F6F5E]/50")
// //             }
// //           >
// //             <input
// //               ref={inputRef}
// //               type="file"
// //               accept=".csv,.xlsx,.xls"
// //               className="hidden"
// //               onChange={(e: ChangeEvent<HTMLInputElement>) => pickFile(e.target.files?.[0])}
// //             />
// //             <div
// //               className={
// //                 "mb-4 flex h-12 w-12 items-center justify-center rounded-full " +
// //                 (dragActive ? "bg-[#2F6F5E] text-white" : "bg-[#F4F5F3] text-[#2F6F5E]")
// //               }
// //             >
// //               <IconUpload className="h-5 w-5" />
// //             </div>
// //             <div className="font-medium text-[#12141C]">{loading ? "Loading preview…" : "Drop your file here"}</div>
// //             <div className="mt-1 text-sm text-slate-400">or click to browse · .csv or .xlsx · any column layout</div>
// //           </div>
// //         )}

// //         {/* STAGE 2: Mapping */}
// //         {step === "mapping" && previewData && (
// //           <div>
// //             <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-slate-500">
// //               <IconFile className="h-4 w-4 flex-none text-slate-400" />
// //               <span className="font-mono text-xs text-slate-600">{file?.name}</span>
// //               <span className="text-slate-300">·</span>
// //               <span>
// //                 <strong className="font-medium text-[#12141C]">{previewData.total_rows}</strong> rows,{" "}
// //                 <strong className="font-medium text-[#12141C]">{previewData.source_columns.length}</strong> columns
// //               </span>
// //             </div>
// //             <p className="mb-4 text-sm text-slate-500">
// //               We've guessed the mapping below — adjust the target field or transformation rule for any column, or
// //               set it to "Not Mapped" to skip it.
// //             </p>

// //             <div className="overflow-hidden rounded-xl border border-[#E2E4E0] bg-white">
// //               <div className="max-h-[30rem] overflow-y-auto">
// //                 <table className="w-full text-sm">
// //                   <thead className="sticky top-0 bg-[#F9FAF9] text-[11px] uppercase tracking-wide text-slate-400">
// //                     <tr>
// //                       <th className="px-4 py-2.5 text-left font-medium">Source</th>
// //                       <th className="px-4 py-2.5 text-left font-medium">Sample value</th>
// //                       <th className="px-4 py-2.5 text-left font-medium">Target field</th>
// //                       <th className="px-4 py-2.5 text-left font-medium">Rule</th>
// //                       <th className="px-4 py-2.5 text-left font-medium">Required</th>
// //                       <th className="px-4 py-2.5 text-left font-medium">Status</th>
// //                     </tr>
// //                   </thead>
// //                   <tbody className="divide-y divide-[#EFF0ED]">
// //                     {mappingRows.map((row) => {
// //                       const sample = previewData.sample_rows?.[0]?.[row.source] ?? "";
// //                       const targetField = targetFields.find((f) => f.key === row.target);
// //                       const unmapped = !row.target;
// //                       return (
// //                         <tr key={row.source} className={unmapped ? "" : "hover:bg-[#FAFBFA]"}>
// //                           <td className="px-4 py-2.5 font-medium text-[#12141C]">{row.source}</td>
// //                           <td className="max-w-[160px] truncate px-4 py-2.5 font-mono text-xs text-slate-400">
// //                             {String(sample)}
// //                           </td>
// //                           <td className="px-4 py-2.5">
// //                             <select
// //                               value={row.target || ""}
// //                               onChange={(e) => updateTarget(row.source, e.target.value)}
// //                               disabled={targetFieldsLoading}
// //                               className={
// //                                 "rounded-lg border px-2.5 py-1.5 text-sm " +
// //                                 (unmapped ? "border-[#E2E4E0] bg-white text-slate-400" : "border-[#D8E4E0] bg-white text-[#12141C]")
// //                               }
// //                             >
// //                               <option value="">Not Mapped</option>
// //                               {targetFields.map((tf) => (
// //                                 <option key={tf.key} value={tf.key}>
// //                                   {tf.label}
// //                                   {tf.required ? " *" : ""}
// //                                 </option>
// //                               ))}
// //                             </select>
// //                           </td>
// //                           <td className="px-4 py-2.5">
// //                             <select
// //                               value={row.rule}
// //                               onChange={(e) => updateRule(row.source, e.target.value as TransformRule)}
// //                               disabled={unmapped}
// //                               className="rounded-lg border border-[#E2E4E0] bg-white px-2.5 py-1.5 text-sm text-[#12141C] disabled:text-slate-300"
// //                             >
// //                               {TRANSFORM_RULES.map((r) => (
// //                                 <option key={r.value} value={r.value}>
// //                                   {r.label}
// //                                 </option>
// //                               ))}
// //                             </select>
// //                           </td>
// //                           <td className="px-4 py-2.5 text-xs text-slate-400">
// //                             {targetField?.required ? "Yes" : unmapped ? "—" : "No"}
// //                           </td>
// //                           <td className="px-4 py-2.5">
// //                             <span
// //                               className={
// //                                 "rounded-full px-2.5 py-1 text-[11px] font-medium " +
// //                                 (unmapped
// //                                   ? "bg-[#FBF3E4] text-[#8A6626]"
// //                                   : "bg-[#EAF2EF] text-[#2F6F5E]")
// //                               }
// //                             >
// //                               {unmapped ? "Needs Mapping" : "Mapped"}
// //                             </span>
// //                           </td>
// //                         </tr>
// //                       );
// //                     })}
// //                   </tbody>
// //                 </table>
// //               </div>
// //             </div>

// //             {missingRequired.length > 0 && (
// //               <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#B8863B]/30 bg-[#FBF3E4] px-4 py-3 text-sm text-[#8A6626]">
// //                 <IconAlert className="mt-0.5 h-4 w-4 flex-none" />
// //                 <span>Still need to map: {missingRequired.map((f) => f.label).join(", ")}</span>
// //               </div>
// //             )}

// //             <div className="mt-5 flex flex-wrap gap-3">
// //               <button
// //                 onClick={handleValidate}
// //                 disabled={loading || missingRequired.length > 0 || targetFieldsLoading}
// //                 className="rounded-lg bg-[#12141C] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#2A2D38] disabled:cursor-not-allowed disabled:opacity-40"
// //               >
// //                 {loading ? "Validating…" : "Validate & Cross Verify"}
// //               </button>
// //               <button
// //                 onClick={reset}
// //                 disabled={loading}
// //                 className="rounded-lg border border-[#D8DAD5] px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-white disabled:opacity-40"
// //               >
// //                 Choose a different file
// //               </button>
// //             </div>
// //           </div>
// //         )}

// //         {/* STAGE 3: Validation */}
// //         {step === "validation" && validationResult && (
// //           <div>
// //             <div className="flex flex-wrap gap-3">
// //               <StatCard label="Total rows" value={validationResult.summary.total_rows} />
// //               <StatCard label="Valid rows" value={validationResult.summary.valid_rows} tone="good" />
// //               <StatCard
// //                 label="Invalid rows"
// //                 value={validationResult.summary.invalid_rows}
// //                 tone={validationResult.summary.invalid_rows ? "bad" : "neutral"}
// //               />
// //               <StatCard label="New products" value={validationResult.summary.new_products} />
// //               <StatCard label="Existing products" value={validationResult.summary.existing_products} />
// //             </div>

// //             <div
// //               className={
// //                 "mt-5 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium " +
// //                 (validationResult.ready_to_import
// //                   ? "border-[#2F6F5E]/25 bg-[#EAF2EF] text-[#2F6F5E]"
// //                   : "border-[#B34438]/25 bg-[#FBEAE8] text-[#8A342A]")
// //               }
// //             >
// //               {validationResult.ready_to_import ? <IconCheck className="h-4 w-4 flex-none" /> : <IconAlert className="h-4 w-4 flex-none" />}
// //               {validationResult.ready_to_import ? "Ready to import" : "Not ready — resolve the errors below"}
// //             </div>

// //             {validationResult.warnings.length > 0 && (
// //               <div className="mt-5">
// //                 <h2 className="mb-2 text-sm font-semibold text-[#12141C]">Warnings ({validationResult.warnings.length})</h2>
// //                 <div className="overflow-hidden rounded-xl border border-[#E2E4E0] bg-white">
// //                   <table className="w-full text-sm">
// //                     <thead className="bg-[#F9FAF9] text-[11px] uppercase tracking-wide text-slate-400">
// //                       <tr>
// //                         <th className="px-4 py-2.5 text-left font-medium">Row</th>
// //                         <th className="px-4 py-2.5 text-left font-medium">Column</th>
// //                         <th className="px-4 py-2.5 text-left font-medium">Value</th>
// //                         <th className="px-4 py-2.5 text-left font-medium">Message</th>
// //                       </tr>
// //                     </thead>
// //                     <tbody className="divide-y divide-[#EFF0ED]">
// //                       {validationResult.warnings.map((w, i) => (
// //                         <tr key={i} className="hover:bg-[#FAFBFA]">
// //                           <td className="px-4 py-2.5 font-mono text-xs text-slate-400">{w.row_number}</td>
// //                           <td className="px-4 py-2.5 font-mono text-xs text-[#12141C]">{w.column}</td>
// //                           <td className="px-4 py-2.5 font-mono text-xs text-slate-500">{String(w.value)}</td>
// //                           <td className="px-4 py-2.5 text-[#8A6626]">{w.message}</td>
// //                         </tr>
// //                       ))}
// //                     </tbody>
// //                   </table>
// //                 </div>
// //               </div>
// //             )}

// //             {validationResult.errors.length > 0 && (
// //               <div className="mt-5">
// //                 <h2 className="mb-2 text-sm font-semibold text-[#12141C]">Errors ({validationResult.errors.length})</h2>
// //                 <div className="overflow-hidden rounded-xl border border-[#E2E4E0] bg-white">
// //                   <table className="w-full text-sm">
// //                     <thead className="bg-[#F9FAF9] text-[11px] uppercase tracking-wide text-slate-400">
// //                       <tr>
// //                         <th className="px-4 py-2.5 text-left font-medium">Row</th>
// //                         <th className="px-4 py-2.5 text-left font-medium">Column</th>
// //                         <th className="px-4 py-2.5 text-left font-medium">Message</th>
// //                       </tr>
// //                     </thead>
// //                     <tbody className="divide-y divide-[#EFF0ED]">
// //                       {validationResult.errors.map((e, i) => (
// //                         <tr key={i} className="hover:bg-[#FAFBFA]">
// //                           <td className="px-4 py-2.5 font-mono text-xs text-slate-400">{e.row_number}</td>
// //                           <td className="px-4 py-2.5 font-mono text-xs text-[#12141C]">{e.column || "—"}</td>
// //                           <td className="px-4 py-2.5 text-[#B34438]">{e.message}</td>
// //                         </tr>
// //                       ))}
// //                     </tbody>
// //                   </table>
// //                 </div>
// //               </div>
// //             )}

// //             {validationResult.warnings.length === 0 && validationResult.errors.length === 0 && (
// //               <p className="mt-5 text-sm text-slate-500">No warnings or errors — all rows validated cleanly.</p>
// //             )}

// //             <div className="mt-6 flex flex-wrap gap-3">
// //               <button
// //                 onClick={handleImport}
// //                 disabled={loading || !validationResult.ready_to_import}
// //                 className="rounded-lg bg-[#12141C] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#2A2D38] disabled:cursor-not-allowed disabled:opacity-40"
// //               >
// //                 {loading ? "Importing…" : "Import Products"}
// //               </button>
// //               <button
// //                 onClick={backToMapping}
// //                 disabled={loading}
// //                 className="rounded-lg border border-[#D8DAD5] px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-white disabled:opacity-40"
// //               >
// //                 Back to mapping
// //               </button>
// //             </div>
// //           </div>
// //         )}

// //         {/* STAGE 4: Import Result */}
// //         {step === "result" && result && (
// //           <div>
// //             <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-[#2F6F5E]/25 bg-[#EAF2EF] px-4 py-3 text-sm font-medium text-[#2F6F5E]">
// //               <IconCheck className="h-4 w-4 flex-none" />
// //               Import completed
// //             </div>

// //             <div className="flex flex-wrap gap-3">
// //               <StatCard label="Total rows" value={result.total_rows} />
// //               <StatCard label="Successful" value={result.success_count} tone="good" />
// //               <StatCard label="Failed" value={result.failed_count} tone={result.failed_count ? "bad" : "neutral"} />
// //               <StatCard label="Created" value={result.created_count} tone="good" />
// //               <StatCard label="Updated" value={result.updated_count} tone="good" />
// //             </div>

// //             {result.successes.length > 0 && (
// //               <div className="mt-6">
// //                 <h2 className="mb-2 text-sm font-semibold text-[#12141C]">Imported rows ({result.successes.length})</h2>
// //                 <div className="overflow-hidden rounded-xl border border-[#E2E4E0] bg-white">
// //                   <table className="w-full text-sm">
// //                     <thead className="bg-[#F9FAF9] text-[11px] uppercase tracking-wide text-slate-400">
// //                       <tr>
// //                         <th className="px-4 py-2.5 text-left font-medium">Row</th>
// //                         <th className="px-4 py-2.5 text-left font-medium">Product Code</th>
// //                         <th className="px-4 py-2.5 text-left font-medium">Action</th>
// //                         <th className="px-4 py-2.5 text-left font-medium">Product ID</th>
// //                       </tr>
// //                     </thead>
// //                     <tbody className="divide-y divide-[#EFF0ED]">
// //                       {result.successes.map((s) => (
// //                         <tr key={s.row_number} className="hover:bg-[#FAFBFA]">
// //                           <td className="px-4 py-2.5 font-mono text-xs text-slate-400">{s.row_number}</td>
// //                           <td className="px-4 py-2.5 font-mono text-xs text-[#12141C]">{s.code}</td>
// //                           <td className="px-4 py-2.5 capitalize text-[#2F6F5E]">{s.action}</td>
// //                           <td className="px-4 py-2.5 font-mono text-xs text-slate-500">{s.product_id}</td>
// //                         </tr>
// //                       ))}
// //                     </tbody>
// //                   </table>
// //                 </div>
// //               </div>
// //             )}

// //             {result.failures.length > 0 && (
// //               <div className="mt-6">
// //                 <h2 className="mb-2 text-sm font-semibold text-[#12141C]">Failed rows ({result.failures.length})</h2>
// //                 <div className="overflow-hidden rounded-xl border border-[#E2E4E0] bg-white">
// //                   <table className="w-full text-sm">
// //                     <thead className="bg-[#F9FAF9] text-[11px] uppercase tracking-wide text-slate-400">
// //                       <tr>
// //                         <th className="px-4 py-2.5 text-left font-medium">Row</th>
// //                         <th className="px-4 py-2.5 text-left font-medium">Code</th>
// //                         <th className="px-4 py-2.5 text-left font-medium">Errors</th>
// //                       </tr>
// //                     </thead>
// //                     <tbody className="divide-y divide-[#EFF0ED]">
// //                       {result.failures.map((f) => (
// //                         <tr key={f.row_number} className="hover:bg-[#FAFBFA]">
// //                           <td className="px-4 py-2.5 font-mono text-xs text-slate-400">{f.row_number}</td>
// //                           <td className="px-4 py-2.5 font-mono text-xs text-[#12141C]">{f.code || "—"}</td>
// //                           <td className="px-4 py-2.5 text-[#B34438]">{f.errors.join("; ")}</td>
// //                         </tr>
// //                       ))}
// //                     </tbody>
// //                   </table>
// //                 </div>
// //               </div>
// //             )}

// //             <button
// //               onClick={reset}
// //               className="mt-6 rounded-lg border border-[#D8DAD5] px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-white"
// //             >
// //               Import another file
// //             </button>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }











// // src/services/productEtlTypes.ts
// //
// // Shared types for the Product ETL module. Kept in their own file so the
// // page component and the API service can both import from one place.

// export interface TargetField {
//     key: string;
//     label: string;
//     required: boolean;
//   }
  
//   export interface PreviewResponse {
//     source_columns: string[];
//     suggested_mapping: Record<string, string | null>;
//     sample_rows: Record<string, unknown>[];
//     total_rows: number;
//     target_fields: TargetField[];
//   }
  
//   export type TransformRule =
//     | "direct"
//     | "trim"
//     | "uppercase"
//     | "lowercase"
//     | "integer"
//     | "decimal"
//     | "boolean";
  
//   export const TRANSFORM_RULES: { value: TransformRule; label: string }[] = [
//     { value: "direct", label: "Direct" },
//     { value: "trim", label: "Trim" },
//     { value: "uppercase", label: "Uppercase" },
//     { value: "lowercase", label: "Lowercase" },
//     { value: "integer", label: "Integer" },
//     { value: "decimal", label: "Decimal" },
//     { value: "boolean", label: "Boolean" },
//   ];
  
//   // One row of the mapping table. `target` is "" when the column is
//   // intentionally left unmapped ("Not Mapped").
//   export interface FieldMapping {
//     source: string;
//     target: string;
//     rule: TransformRule;
//   }
  
//   // What actually gets sent to /validate and /upload.
//   export interface MappingPayload {
//     mappings: { source: string; target: string; rule: TransformRule }[];
//   }
  
//   export interface ValidationIssue {
//     row_number: number;
//     column: string;
//     value: unknown;
//     message: string;
//   }
  
//   export interface ValidationSummary {
//     total_rows: number;
//     valid_rows: number;
//     invalid_rows: number;
//     new_products: number;
//     existing_products: number;
//   }
  
//   export interface ValidationResponse {
//     ready_to_import: boolean;
//     summary: ValidationSummary;
//     errors: ValidationIssue[];
//     warnings: ValidationIssue[];
//   }
  
//   export interface ImportSuccessRow {
//     row_number: number;
//     code: string;
//     action: string; // "created" | "updated"
//     product_id: number;
//   }
  
//   export interface ImportFailureRow {
//     row_number: number;
//     code?: string | null;
//     errors: string[];
//   }
  
//   export interface ImportResponse {
//     total_rows: number;
//     success_count: number;
//     failed_count: number;
//     created_count: number;
//     updated_count: number;
//     successes: ImportSuccessRow[];
//     failures: ImportFailureRow[];
//   }
  
//   export type WizardStep = "upload" | "mapping" | "validation" | "result";







// src/components/Uploads/ProductETLUpload.tsx
//
// Product ETL / Import — single self-contained component.
// Types, API calls, and UI all live here so the module is a single drop-in
// file. Flow: Upload -> Mapping (source column -> target field -> rule) ->
// Validation (cross-verify against backend) -> Import Result.
//
// Talks to the FastAPI product_etl_router. Does not modify or introduce
// any backend endpoints.
//
// AXIOS INSTANCE
// ---------------
// Uses the project's existing authenticated axios instance from
// `src/lib/api`. Adjust the import path below if this file moves.
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
// import api from "../../lib/api";
import { api } from "../../lib/api";

// ===========================================================================
// Types
// ===========================================================================

interface TargetField {
  key: string;
  label: string;
  required: boolean;
}

interface PreviewData {
  source_columns: string[];
  suggested_mapping: Record<string, string | null>;
  sample_rows: Record<string, unknown>[];
  target_fields: TargetField[];
  total_rows: number;
}

type TransformRule = "direct" | "trim" | "uppercase" | "lowercase" | "integer" | "decimal" | "boolean";

const TRANSFORM_RULES: { value: TransformRule; label: string }[] = [
  { value: "direct", label: "Direct" },
  { value: "trim", label: "Trim" },
  { value: "uppercase", label: "Uppercase" },
  { value: "lowercase", label: "Lowercase" },
  { value: "integer", label: "Integer" },
  { value: "decimal", label: "Decimal" },
  { value: "boolean", label: "Boolean" },
];

// One row of the mapping table, keyed by source column.
interface ColumnMapping {
  source: string;
  target: string | null; // null / "" => Not Mapped
  rule: TransformRule;
}

// Exact payload shape the backend expects for /validate and /upload.
interface MappingPayload {
  mappings: { source: string; target: string; rule: TransformRule }[];
}

interface ValidationWarning {
  row_number: number;
  column: string;
  value: unknown;
  message: string;
}

interface ValidationError {
  row_number: number;
  column?: string;
  value?: unknown;
  message: string;
}

interface ValidationSummary {
  total_rows: number;
  valid_rows: number;
  invalid_rows: number;
  new_products: number;
  existing_products: number;
}

interface ValidationResult {
  ready_to_import: boolean;
  summary: ValidationSummary;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

interface ImportSuccess {
  row_number: number;
  code: string;
  action: "created" | "updated" | string;
  product_id: number;
}

interface ImportFailure {
  row_number: number;
  code?: string;
  errors: string[];
}

interface ImportResult {
  total_rows: number;
  success_count: number;
  failed_count: number;
  created_count: number;
  updated_count: number;
  successes: ImportSuccess[];
  failures: ImportFailure[];
}

type EtlStep = "upload" | "mapping" | "validation" | "result";

// ===========================================================================
// API
// ===========================================================================

const BASE = "/api/etl/products";

/** GET /api/etl/products/target-fields */
async function fetchTargetFields(): Promise<TargetField[]> {
  const res = await api.get<TargetField[]>(`${BASE}/target-fields`);
  return res.data;
}

/** POST /api/etl/products/preview (multipart: file) */
async function previewFile(file: File): Promise<PreviewData> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await api.post<PreviewData>(`${BASE}/preview`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

/** POST /api/etl/products/validate (multipart: file, mapping) */
async function validateMapping(file: File, mapping: MappingPayload): Promise<ValidationResult> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("mapping", JSON.stringify(mapping));
  const res = await api.post<ValidationResult>(`${BASE}/validate`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

/** POST /api/etl/products/upload (multipart: file, mapping) */
async function importFile(file: File, mapping: MappingPayload): Promise<ImportResult> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("mapping", JSON.stringify(mapping));
  const res = await api.post<ImportResult>(`${BASE}/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

/**
 * Extracts a readable message from an axios error, falling back to a
 * generic message. Backend errors are assumed to come back as
 * `{ detail: string }` (FastAPI's default shape).
 */
function getApiErrorMessage(err: unknown, fallback: string): string {
  const anyErr = err as { response?: { data?: { detail?: string } }; message?: string };
  return anyErr?.response?.data?.detail || anyErr?.message || fallback;
}

// ===========================================================================
// Rule auto-suggestion — based on the "RULE DEFAULTS" section of the spec.
// Purely a UI convenience; the user can always override it.
// ===========================================================================

const DECIMAL_TARGETS = new Set(["gst", "purchase_price", "selling_price", "mrp"]);
const INTEGER_TARGETS = new Set(["pcs_per_box", "box_per_crate", "shelf_life"]);
const BOOLEAN_TARGETS = new Set(["return_allow", "purchase_order_enable"]);

function suggestRule(targetKey: string | null): TransformRule {
  if (!targetKey) return "direct";
  if (DECIMAL_TARGETS.has(targetKey)) return "decimal";
  if (INTEGER_TARGETS.has(targetKey)) return "integer";
  if (BOOLEAN_TARGETS.has(targetKey)) return "boolean";
  return "direct";
}

function buildMappingPayload(rows: ColumnMapping[]): MappingPayload {
  return {
    mappings: rows
      .filter((r) => !!r.target)
      .map((r) => ({ source: r.source, target: r.target as string, rule: r.rule })),
  };
}

const STAGES: { key: EtlStep; num: string; label: string; hint: string }[] = [
  { key: "upload", num: "1", label: "Upload", hint: "Choose a file" },
  { key: "mapping", num: "2", label: "Mapping", hint: "Match columns" },
  { key: "validation", num: "3", label: "Validation", hint: "Cross-verify" },
  { key: "result", num: "4", label: "Import Result", hint: "Review outcome" },
];
const STEP_ORDER: EtlStep[] = ["upload", "mapping", "validation", "result"];

// ===========================================================================
// Small inline icons (no icon-library dependency)
// ===========================================================================

function IconUpload({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 16V4M12 4L7 9M12 4l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconCheck({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconAlert({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 9v4m0 4h.01M10.6 3.9 2.7 18.3a1.6 1.6 0 0 0 1.4 2.4h15.8a1.6 1.6 0 0 0 1.4-2.4L13.4 3.9a1.6 1.6 0 0 0-2.8 0Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconFile({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

// ===========================================================================
// Stepper
// ===========================================================================

function Stepper({ step }: { step: EtlStep }) {
  const currentIndex = STEP_ORDER.indexOf(step);
  return (
    <div className="mb-8 flex items-center gap-2">
      {STAGES.map((stage, i) => {
        const state: "done" | "active" | "pending" = i < currentIndex ? "done" : i === currentIndex ? "active" : "pending";
        return (
          <div key={stage.key} className="flex flex-1 items-center gap-2">
            <div className="flex items-center gap-2.5">
              <div
                className={
                  "flex h-8 w-8 flex-none items-center justify-center rounded-full border font-mono text-[12px] " +
                  (state === "done"
                    ? "border-[#2F6F5E] bg-[#2F6F5E] text-white"
                    : state === "active"
                    ? "border-[#2F6F5E] bg-[#EAF2EF] text-[#2F6F5E] ring-2 ring-[#2F6F5E]/30"
                    : "border-[#E2E4E0] bg-white text-slate-400")
                }
              >
                {state === "done" ? <IconCheck className="h-4 w-4" /> : stage.num}
              </div>
              <div className="hidden sm:block">
                <div className={"text-sm font-medium " + (state === "pending" ? "text-slate-400" : "text-[#12141C]")}>{stage.label}</div>
                <div className="text-[11px] text-slate-400">{stage.hint}</div>
              </div>
            </div>
            {i < STAGES.length - 1 && <span className={"h-px flex-1 " + (i < currentIndex ? "bg-[#2F6F5E]" : "bg-[#E2E4E0]")} />}
          </div>
        );
      })}
    </div>
  );
}

function StatCard({ label, value, tone = "neutral" }: { label: string; value: number; tone?: "neutral" | "good" | "bad" }) {
  const toneClasses = { neutral: "text-[#12141C]", good: "text-[#2F6F5E]", bad: "text-[#B34438]" }[tone];
  return (
    <div className="flex-1 min-w-[130px] rounded-xl border border-[#E2E4E0] bg-white px-4 py-3.5">
      <div className={`font-mono text-2xl font-semibold ${toneClasses}`}>{value}</div>
      <div className="mt-1 text-[11px] uppercase tracking-wide text-slate-400">{label}</div>
    </div>
  );
}

// ===========================================================================
// Main component
// ===========================================================================

export default function ProductETLUpload() {
  const [step, setStep] = useState<EtlStep>("upload");
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Definitive target field list from GET /target-fields.
  const [targetFields, setTargetFields] = useState<TargetField[]>([]);
  const [targetFieldsLoading, setTargetFieldsLoading] = useState(true);

  const [previewData, setPreviewData] = useState<PreviewData | null>(null);
  const [mappingRows, setMappingRows] = useState<ColumnMapping[]>([]);
  // Columns where the user has manually overridden the rule — auto-suggest
  // stops touching the rule for these once the target changes again.
  const [ruleTouched, setRuleTouched] = useState<Set<string>>(new Set());

  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  // The exact mapping payload used for the validation call. Re-used verbatim
  // for the import call, per the "same file, same mapping" requirement.
  const [confirmedMapping, setConfirmedMapping] = useState<MappingPayload | null>(null);

  const [result, setResult] = useState<ImportResult | null>(null);

  // Load the target field list once, up front, so the mapping screen never
  // has to block on it.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const fields = await fetchTargetFields();
        if (!cancelled) setTargetFields(fields);
      } catch (err) {
        if (!cancelled) setErrorMsg(getApiErrorMessage(err, "Couldn't load target fields."));
      } finally {
        if (!cancelled) setTargetFieldsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // ---- Stage 1: Upload -----------------------------------------------

  const pickFile = async (f: File | null | undefined) => {
    if (!f) return;
    if (!/\.(csv|xlsx|xls)$/i.test(f.name)) {
      setErrorMsg("Please choose a .csv or .xlsx file.");
      return;
    }
    setErrorMsg("");
    setFile(f);
    setLoading(true);
    try {
      const data = await previewFile(f);
      setPreviewData(data);

      // Prefer the definitive list from /target-fields; fall back to the
      // list embedded in the preview response if that call hasn't
      // resolved yet.
      const fields = targetFields.length ? targetFields : data.target_fields;

      const rows: ColumnMapping[] = data.source_columns.map((col) => {
        const target = data.suggested_mapping?.[col] ?? null;
        return { source: col, target, rule: suggestRule(target) };
      });
      setMappingRows(rows);
      setRuleTouched(new Set());
      if (!targetFields.length && fields.length) setTargetFields(fields);

      setStep("mapping");
    } catch (err) {
      setErrorMsg(getApiErrorMessage(err, "Couldn't read that file."));
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    pickFile(e.dataTransfer.files?.[0]);
  };

  // ---- Stage 2: Mapping -------------------------------------------------

  const updateTarget = (source: string, target: string) => {
    setMappingRows((prev) =>
      prev.map((row) => {
        if (row.source !== source) return row;
        const nextTarget = target || null;
        const nextRule = ruleTouched.has(source) ? row.rule : suggestRule(nextTarget);
        return { ...row, target: nextTarget, rule: nextRule };
      })
    );
  };

  const updateRule = (source: string, rule: TransformRule) => {
    setRuleTouched((prev) => new Set(prev).add(source));
    setMappingRows((prev) => prev.map((row) => (row.source === source ? { ...row, rule } : row)));
  };

  const mappedTargets = new Set(mappingRows.map((r) => r.target).filter(Boolean));
  const missingRequired = targetFields.filter((f) => f.required && !mappedTargets.has(f.key));

  const handleValidate = async () => {
    if (!file || missingRequired.length > 0) return;
    setLoading(true);
    setErrorMsg("");
    try {
      const payload = buildMappingPayload(mappingRows);
      const data = await validateMapping(file, payload);
      setConfirmedMapping(payload);
      setValidationResult(data);
      setStep("validation");
    } catch (err) {
      setErrorMsg(getApiErrorMessage(err, "Validation failed."));
    } finally {
      setLoading(false);
    }
  };

  // ---- Stage 3: Validation -----------------------------------------------

  const handleImport = async () => {
    if (!file || !confirmedMapping || !validationResult?.ready_to_import) return;
    setLoading(true);
    setErrorMsg("");
    try {
      // Same file, same mapping payload used for validation.
      const data = await importFile(file, confirmedMapping);
      setResult(data);
      setStep("result");
    } catch (err) {
      setErrorMsg(getApiErrorMessage(err, "Import failed."));
    } finally {
      setLoading(false);
    }
  };

  const backToMapping = () => {
    setValidationResult(null);
    setConfirmedMapping(null);
    setStep("mapping");
  };

  // ---- Reset --------------------------------------------------------------

  const reset = () => {
    setFile(null);
    setPreviewData(null);
    setMappingRows([]);
    setRuleTouched(new Set());
    setValidationResult(null);
    setConfirmedMapping(null);
    setResult(null);
    setErrorMsg("");
    setStep("upload");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="min-h-full bg-[#F4F5F3] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <div className="font-mono text-[11px] uppercase tracking-widest text-[#2F6F5E]">Product ETL</div>
          <h1 className="mt-1 text-2xl font-semibold text-[#12141C]">Import products</h1>
          <p className="mt-1.5 max-w-xl text-sm text-slate-500">
            Upload a CSV or Excel file, confirm the column mapping, cross-verify the data, then import.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#B34438]/25 bg-[#FBEAE8] px-4 py-3 text-sm text-[#8A342A]">
            <IconAlert className="mt-0.5 h-4 w-4 flex-none" />
            <span>{errorMsg}</span>
          </div>
        )}

        <Stepper step={step} />

        {/* STAGE 1: Upload */}
        {step === "upload" && (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
            }}
            className={
              "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-8 py-16 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6F5E] " +
              (dragActive ? "border-[#2F6F5E] bg-[#EAF2EF]" : "border-[#D8DAD5] bg-white hover:border-[#2F6F5E]/50")
            }
          >
            <input
              ref={inputRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              className="hidden"
              onChange={(e: ChangeEvent<HTMLInputElement>) => pickFile(e.target.files?.[0])}
            />
            <div
              className={
                "mb-4 flex h-12 w-12 items-center justify-center rounded-full " +
                (dragActive ? "bg-[#2F6F5E] text-white" : "bg-[#F4F5F3] text-[#2F6F5E]")
              }
            >
              <IconUpload className="h-5 w-5" />
            </div>
            <div className="font-medium text-[#12141C]">{loading ? "Loading preview…" : "Drop your file here"}</div>
            <div className="mt-1 text-sm text-slate-400">or click to browse · .csv or .xlsx · any column layout</div>
          </div>
        )}

        {/* STAGE 2: Mapping */}
        {step === "mapping" && previewData && (
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <IconFile className="h-4 w-4 flex-none text-slate-400" />
              <span className="font-mono text-xs text-slate-600">{file?.name}</span>
              <span className="text-slate-300">·</span>
              <span>
                <strong className="font-medium text-[#12141C]">{previewData.total_rows}</strong> rows,{" "}
                <strong className="font-medium text-[#12141C]">{previewData.source_columns.length}</strong> columns
              </span>
            </div>
            <p className="mb-4 text-sm text-slate-500">
              We've guessed the mapping below — adjust the target field or transformation rule for any column, or
              set it to "Not Mapped" to skip it.
            </p>

            <div className="overflow-hidden rounded-xl border border-[#E2E4E0] bg-white">
              <div className="max-h-[30rem] overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-[#F9FAF9] text-[11px] uppercase tracking-wide text-slate-400">
                    <tr>
                      <th className="px-4 py-2.5 text-left font-medium">Source</th>
                      <th className="px-4 py-2.5 text-left font-medium">Sample value</th>
                      <th className="px-4 py-2.5 text-left font-medium">Target field</th>
                      <th className="px-4 py-2.5 text-left font-medium">Rule</th>
                      <th className="px-4 py-2.5 text-left font-medium">Required</th>
                      <th className="px-4 py-2.5 text-left font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFF0ED]">
                    {mappingRows.map((row) => {
                      const sample = previewData.sample_rows?.[0]?.[row.source] ?? "";
                      const targetField = targetFields.find((f) => f.key === row.target);
                      const unmapped = !row.target;
                      return (
                        <tr key={row.source} className={unmapped ? "" : "hover:bg-[#FAFBFA]"}>
                          <td className="px-4 py-2.5 font-medium text-[#12141C]">{row.source}</td>
                          <td className="max-w-[160px] truncate px-4 py-2.5 font-mono text-xs text-slate-400">{String(sample)}</td>
                          <td className="px-4 py-2.5">
                            <select
                              value={row.target || ""}
                              onChange={(e) => updateTarget(row.source, e.target.value)}
                              disabled={targetFieldsLoading}
                              className={
                                "rounded-lg border px-2.5 py-1.5 text-sm " +
                                (unmapped ? "border-[#E2E4E0] bg-white text-slate-400" : "border-[#D8E4E0] bg-white text-[#12141C]")
                              }
                            >
                              <option value="">Not Mapped</option>
                              {targetFields.map((tf) => (
                                <option key={tf.key} value={tf.key}>
                                  {tf.label}
                                  {tf.required ? " *" : ""}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-2.5">
                            <select
                              value={row.rule}
                              onChange={(e) => updateRule(row.source, e.target.value as TransformRule)}
                              disabled={unmapped}
                              className="rounded-lg border border-[#E2E4E0] bg-white px-2.5 py-1.5 text-sm text-[#12141C] disabled:text-slate-300"
                            >
                              {TRANSFORM_RULES.map((r) => (
                                <option key={r.value} value={r.value}>
                                  {r.label}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-2.5 text-xs text-slate-400">{targetField?.required ? "Yes" : unmapped ? "—" : "No"}</td>
                          <td className="px-4 py-2.5">
                            <span
                              className={
                                "rounded-full px-2.5 py-1 text-[11px] font-medium " +
                                (unmapped ? "bg-[#FBF3E4] text-[#8A6626]" : "bg-[#EAF2EF] text-[#2F6F5E]")
                              }
                            >
                              {unmapped ? "Needs Mapping" : "Mapped"}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {missingRequired.length > 0 && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#B8863B]/30 bg-[#FBF3E4] px-4 py-3 text-sm text-[#8A6626]">
                <IconAlert className="mt-0.5 h-4 w-4 flex-none" />
                <span>Still need to map: {missingRequired.map((f) => f.label).join(", ")}</span>
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={handleValidate}
                disabled={loading || missingRequired.length > 0 || targetFieldsLoading}
                className="rounded-lg bg-[#12141C] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#2A2D38] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? "Validating…" : "Validate & Cross Verify"}
              </button>
              <button
                onClick={reset}
                disabled={loading}
                className="rounded-lg border border-[#D8DAD5] px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-white disabled:opacity-40"
              >
                Choose a different file
              </button>
            </div>
          </div>
        )}

        {/* STAGE 3: Validation */}
        {step === "validation" && validationResult && (
          <div>
            <div className="flex flex-wrap gap-3">
              <StatCard label="Total rows" value={validationResult.summary.total_rows} />
              <StatCard label="Valid rows" value={validationResult.summary.valid_rows} tone="good" />
              <StatCard
                label="Invalid rows"
                value={validationResult.summary.invalid_rows}
                tone={validationResult.summary.invalid_rows ? "bad" : "neutral"}
              />
              <StatCard label="New products" value={validationResult.summary.new_products} />
              <StatCard label="Existing products" value={validationResult.summary.existing_products} />
            </div>

            <div
              className={
                "mt-5 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium " +
                (validationResult.ready_to_import
                  ? "border-[#2F6F5E]/25 bg-[#EAF2EF] text-[#2F6F5E]"
                  : "border-[#B34438]/25 bg-[#FBEAE8] text-[#8A342A]")
              }
            >
              {validationResult.ready_to_import ? <IconCheck className="h-4 w-4 flex-none" /> : <IconAlert className="h-4 w-4 flex-none" />}
              {validationResult.ready_to_import ? "Ready to import" : "Not ready — resolve the errors below"}
            </div>

            {validationResult.warnings.length > 0 && (
              <div className="mt-5">
                <h2 className="mb-2 text-sm font-semibold text-[#12141C]">Warnings ({validationResult.warnings.length})</h2>
                <div className="overflow-hidden rounded-xl border border-[#E2E4E0] bg-white">
                  <table className="w-full text-sm">
                    <thead className="bg-[#F9FAF9] text-[11px] uppercase tracking-wide text-slate-400">
                      <tr>
                        <th className="px-4 py-2.5 text-left font-medium">Row</th>
                        <th className="px-4 py-2.5 text-left font-medium">Column</th>
                        <th className="px-4 py-2.5 text-left font-medium">Value</th>
                        <th className="px-4 py-2.5 text-left font-medium">Message</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFF0ED]">
                      {validationResult.warnings.map((w, i) => (
                        <tr key={i} className="hover:bg-[#FAFBFA]">
                          <td className="px-4 py-2.5 font-mono text-xs text-slate-400">{w.row_number}</td>
                          <td className="px-4 py-2.5 font-mono text-xs text-[#12141C]">{w.column}</td>
                          <td className="px-4 py-2.5 font-mono text-xs text-slate-500">{String(w.value)}</td>
                          <td className="px-4 py-2.5 text-[#8A6626]">{w.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {validationResult.errors.length > 0 && (
              <div className="mt-5">
                <h2 className="mb-2 text-sm font-semibold text-[#12141C]">Errors ({validationResult.errors.length})</h2>
                <div className="overflow-hidden rounded-xl border border-[#E2E4E0] bg-white">
                  <table className="w-full text-sm">
                    <thead className="bg-[#F9FAF9] text-[11px] uppercase tracking-wide text-slate-400">
                      <tr>
                        <th className="px-4 py-2.5 text-left font-medium">Row</th>
                        <th className="px-4 py-2.5 text-left font-medium">Column</th>
                        <th className="px-4 py-2.5 text-left font-medium">Message</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFF0ED]">
                      {validationResult.errors.map((e, i) => (
                        <tr key={i} className="hover:bg-[#FAFBFA]">
                          <td className="px-4 py-2.5 font-mono text-xs text-slate-400">{e.row_number}</td>
                          <td className="px-4 py-2.5 font-mono text-xs text-[#12141C]">{e.column || "—"}</td>
                          <td className="px-4 py-2.5 text-[#B34438]">{e.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {validationResult.warnings.length === 0 && validationResult.errors.length === 0 && (
              <p className="mt-5 text-sm text-slate-500">No warnings or errors — all rows validated cleanly.</p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={handleImport}
                disabled={loading || !validationResult.ready_to_import}
                className="rounded-lg bg-[#12141C] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#2A2D38] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? "Importing…" : "Import Products"}
              </button>
              <button
                onClick={backToMapping}
                disabled={loading}
                className="rounded-lg border border-[#D8DAD5] px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-white disabled:opacity-40"
              >
                Back to mapping
              </button>
            </div>
          </div>
        )}

        {/* STAGE 4: Import Result */}
        {step === "result" && result && (
          <div>
            <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-[#2F6F5E]/25 bg-[#EAF2EF] px-4 py-3 text-sm font-medium text-[#2F6F5E]">
              <IconCheck className="h-4 w-4 flex-none" />
              Import completed
            </div>

            <div className="flex flex-wrap gap-3">
              <StatCard label="Total rows" value={result.total_rows} />
              <StatCard label="Successful" value={result.success_count} tone="good" />
              <StatCard label="Failed" value={result.failed_count} tone={result.failed_count ? "bad" : "neutral"} />
              <StatCard label="Created" value={result.created_count} tone="good" />
              <StatCard label="Updated" value={result.updated_count} tone="good" />
            </div>

            {result.successes.length > 0 && (
              <div className="mt-6">
                <h2 className="mb-2 text-sm font-semibold text-[#12141C]">Imported rows ({result.successes.length})</h2>
                <div className="overflow-hidden rounded-xl border border-[#E2E4E0] bg-white">
                  <table className="w-full text-sm">
                    <thead className="bg-[#F9FAF9] text-[11px] uppercase tracking-wide text-slate-400">
                      <tr>
                        <th className="px-4 py-2.5 text-left font-medium">Row</th>
                        <th className="px-4 py-2.5 text-left font-medium">Product Code</th>
                        <th className="px-4 py-2.5 text-left font-medium">Action</th>
                        <th className="px-4 py-2.5 text-left font-medium">Product ID</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFF0ED]">
                      {result.successes.map((s) => (
                        <tr key={s.row_number} className="hover:bg-[#FAFBFA]">
                          <td className="px-4 py-2.5 font-mono text-xs text-slate-400">{s.row_number}</td>
                          <td className="px-4 py-2.5 font-mono text-xs text-[#12141C]">{s.code}</td>
                          <td className="px-4 py-2.5 capitalize text-[#2F6F5E]">{s.action}</td>
                          <td className="px-4 py-2.5 font-mono text-xs text-slate-500">{s.product_id}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {result.failures.length > 0 && (
              <div className="mt-6">
                <h2 className="mb-2 text-sm font-semibold text-[#12141C]">Failed rows ({result.failures.length})</h2>
                <div className="overflow-hidden rounded-xl border border-[#E2E4E0] bg-white">
                  <table className="w-full text-sm">
                    <thead className="bg-[#F9FAF9] text-[11px] uppercase tracking-wide text-slate-400">
                      <tr>
                        <th className="px-4 py-2.5 text-left font-medium">Row</th>
                        <th className="px-4 py-2.5 text-left font-medium">Code</th>
                        <th className="px-4 py-2.5 text-left font-medium">Errors</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFF0ED]">
                      {result.failures.map((f) => (
                        <tr key={f.row_number} className="hover:bg-[#FAFBFA]">
                          <td className="px-4 py-2.5 font-mono text-xs text-slate-400">{f.row_number}</td>
                          <td className="px-4 py-2.5 font-mono text-xs text-[#12141C]">{f.code || "—"}</td>
                          <td className="px-4 py-2.5 text-[#B34438]">{f.errors.join("; ")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <button
              onClick={reset}
              className="mt-6 rounded-lg border border-[#D8DAD5] px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-white"
            >
              Import another file
            </button>
          </div>
        )}
      </div>
    </div>
  );
}