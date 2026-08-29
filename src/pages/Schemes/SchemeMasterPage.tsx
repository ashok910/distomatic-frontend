// // import React, { useState } from "react";

// // // ─────────────────────────────────────────────
// // // Types
// // // ─────────────────────────────────────────────

// // interface SchemeState {
// //   scheme_name: string;
// //   scheme_code: string;
// //   scheme_type: string;
// //   priority: number;
// //   start_date: string;
// //   end_date: string;
// //   status: string;
// //   remarks: string;
// // }

// // interface RuleState {
// //   apply_level: string;
// //   benefit_type: string;
// //   use_slabs: boolean;
// //   // qty / value limits
// //   min_qty: string;
// //   max_qty: string;
// //   min_value: string;
// //   max_value: string;
// //   // apply-level targets
// //   product_id: string;
// //   brand: string;
// //   category_name: string;
// //   // benefit details
// //   buy_qty: string;
// //   free_qty: string;
// //   discount_percent: string;
// //   flat_amount: string;
// //   cashback_amount: string;
// //   gift_name: string;
// // }

// // interface SlabRow {
// //   id: number;
// //   from_qty: string;
// //   to_qty: string;
// //   benefit_value: string;
// //   description: string;
// // }

// // interface SavedScheme {
// //   id: number;
// //   scheme_name: string;
// //   scheme_code: string;
// //   scheme_type: string;
// //   priority: number;
// //   start_date: string;
// //   end_date: string;
// //   status: string;
// //   remarks: string;
// //   rule: RuleState;
// //   slabs: Omit<SlabRow, "id">[];
// // }

// // // ─────────────────────────────────────────────
// // // Constants
// // // ─────────────────────────────────────────────

// // const BENEFIT_LABELS: Record<string, string> = {
// //   BUY_GET: "Buy Get",
// //   DISCOUNT: "Discount",
// //   FLAT_AMOUNT: "Flat Amt",
// //   CASHBACK: "Cashback",
// //   GIFT: "Gift",
// // };

// // const LEVEL_LABELS: Record<string, string> = {
// //   PRODUCT: "Product",
// //   BRAND: "Brand",
// //   CATEGORY: "Category",
// // };

// // const BLANK_SCHEME: SchemeState = {
// //   scheme_name: "",
// //   scheme_code: "",
// //   scheme_type: "",
// //   priority: 1,
// //   start_date: "",
// //   end_date: "",
// //   status: "ACTIVE",
// //   remarks: "",
// // };

// // const BLANK_RULE: RuleState = {
// //   apply_level: "",
// //   benefit_type: "",
// //   use_slabs: false,
// //   min_qty: "",
// //   max_qty: "",
// //   min_value: "",
// //   max_value: "",
// //   product_id: "",
// //   brand: "",
// //   category_name: "",
// //   buy_qty: "",
// //   free_qty: "",
// //   discount_percent: "",
// //   flat_amount: "",
// //   cashback_amount: "",
// //   gift_name: "",
// // };

// // // ─────────────────────────────────────────────
// // // Shared style tokens (indigo-600 / white)
// // // ─────────────────────────────────────────────

// // const S = {
// //   page: { padding: "1.25rem", maxWidth: 980, fontFamily: "sans-serif" } as React.CSSProperties,
// //   // page header
// //   ph: { display: "flex", alignItems: "center", gap: 12, marginBottom: "1.5rem" } as React.CSSProperties,
// //   phIcon: { width: 42, height: 42, background: "#4f46e5", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 22, flexShrink: 0 } as React.CSSProperties,
// //   phTitle: { fontSize: 20, fontWeight: 500 } as React.CSSProperties,
// //   phSub: { fontSize: 12, color: "#6b7280", marginTop: 2 } as React.CSSProperties,
// //   // badges
// //   badgeActive: { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#e0e7ff", color: "#3730a3" } as React.CSSProperties,
// //   badgeInactive: { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#fee2e2", color: "#991b1b" } as React.CSSProperties,
// //   // cards
// //   card: { background: "#fff", border: "0.5px solid #e5e7eb", borderRadius: 12, marginBottom: "1rem", overflow: "hidden" } as React.CSSProperties,
// //   ch: { display: "flex", alignItems: "center", gap: 10, padding: ".65rem 1.1rem", borderBottom: "0.5px solid #e5e7eb", background: "#eef2ff" } as React.CSSProperties,
// //   chIcon: { width: 26, height: 26, background: "#4f46e5", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, flexShrink: 0 } as React.CSSProperties,
// //   chTitle: { fontSize: 13, fontWeight: 500, color: "#3730a3", flex: 1 } as React.CSSProperties,
// //   cb: { padding: "1rem" } as React.CSSProperties,
// //   // grids
// //   g2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: ".75rem" } as React.CSSProperties,
// //   g3: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: ".75rem" } as React.CSSProperties,
// //   g4: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: ".75rem" } as React.CSSProperties,
// //   // form
// //   label: { display: "block", fontSize: 11, fontWeight: 500, color: "#4338ca", marginBottom: 3, letterSpacing: ".04em", textTransform: "uppercase" as const },
// //   input: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #c7d2fe", borderRadius: 7, outline: "none", background: "#fff" } as React.CSSProperties,
// //   select: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #c7d2fe", borderRadius: 7, outline: "none", background: "#fff" } as React.CSSProperties,
// //   textarea: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #c7d2fe", borderRadius: 7, outline: "none", resize: "vertical" as const, minHeight: 64, background: "#fff" },
// //   sep: { height: 0.5, background: "#e5e7eb", margin: ".85rem 0" } as React.CSSProperties,
// //   secLabel: { fontSize: 11, fontWeight: 500, color: "#6366f1", textTransform: "uppercase" as const, letterSpacing: ".06em", marginBottom: ".6rem" },
// //   // cond block
// //   cond: { background: "#eef2ff", border: "1px solid #c7d2fe", borderRadius: 9, padding: ".8rem", marginTop: ".7rem" } as React.CSSProperties,
// //   condTitle: { fontSize: 11, fontWeight: 500, color: "#4338ca", textTransform: "uppercase" as const, letterSpacing: ".04em", marginBottom: ".6rem" },
// //   // slab table
// //   slabTh: { background: "#eef2ff", color: "#3730a3", fontWeight: 500, fontSize: 11, padding: "6px 9px", textAlign: "left" as const, borderBottom: "1px solid #c7d2fe", textTransform: "uppercase" as const, letterSpacing: ".04em", whiteSpace: "nowrap" as const },
// //   slabTd: { padding: "4px 5px", borderBottom: "0.5px solid #e5e7eb", verticalAlign: "middle" as const },
// //   slabInput: { width: "100%", padding: "4px 7px", fontSize: 12, border: "1px solid #c7d2fe", borderRadius: 6, outline: "none", background: "#fff" } as React.CSSProperties,
// //   addBtn: { display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 12px", background: "#eef2ff", color: "#4338ca", border: "1px solid #c7d2fe", borderRadius: 7, fontSize: 12, fontWeight: 500, cursor: "pointer", marginTop: ".65rem" } as React.CSSProperties,
// //   delBtn: { background: "none", border: "none", color: "#dc2626", cursor: "pointer", padding: "3px 5px", borderRadius: 5, fontSize: 15, lineHeight: 1 } as React.CSSProperties,
// //   emptyCell: { textAlign: "center" as const, padding: "1.2rem", color: "#9ca3af", fontSize: 12 },
// //   // stat cards
// //   statRow: { display: "flex", gap: ".6rem", marginBottom: ".75rem", flexWrap: "wrap" as const },
// //   statCard: { background: "#eef2ff", borderRadius: 7, padding: ".5rem .8rem", flex: 1, minWidth: 90 } as React.CSSProperties,
// //   statLabel: { fontSize: 10, color: "#4338ca", textTransform: "uppercase" as const, letterSpacing: ".04em", marginBottom: 1 },
// //   statVal: { fontSize: 16, fontWeight: 500, color: "#3730a3" } as React.CSSProperties,
// //   // footer
// //   footer: { display: "flex", gap: ".65rem", paddingTop: ".15rem", flexWrap: "wrap" as const },
// //   btnPrimary: { display: "inline-flex", alignItems: "center", gap: 5, padding: "7px 16px", background: "#4f46e5", color: "#fff", border: "none", borderRadius: 7, fontSize: 13, fontWeight: 500, cursor: "pointer" } as React.CSSProperties,
// //   btnSecondary: { display: "inline-flex", alignItems: "center", gap: 5, padding: "7px 16px", background: "transparent", color: "#4f46e5", border: "1px solid #c7d2fe", borderRadius: 7, fontSize: 13, fontWeight: 500, cursor: "pointer" } as React.CSSProperties,
// //   btnWarning: { display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", background: "transparent", color: "#b45309", border: "1px solid #fcd34d", borderRadius: 7, fontSize: 11, fontWeight: 500, cursor: "pointer", marginLeft: "auto" } as React.CSSProperties,
// //   // grid table
// //   gridTh: { background: "#eef2ff", color: "#3730a3", fontWeight: 500, fontSize: 11, padding: "7px 10px", textAlign: "left" as const, borderBottom: "1px solid #c7d2fe", textTransform: "uppercase" as const, letterSpacing: ".04em", whiteSpace: "nowrap" as const },
// //   gridTd: { padding: "8px 10px", borderBottom: "0.5px solid #e5e7eb", fontSize: 12, verticalAlign: "middle" as const },
// //   pillActive: { display: "inline-flex", alignItems: "center", gap: 3, padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#e0e7ff", color: "#3730a3" } as React.CSSProperties,
// //   pillInactive: { display: "inline-flex", alignItems: "center", gap: 3, padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#fee2e2", color: "#991b1b" } as React.CSSProperties,
// //   iconBtnEdit: { background: "none", border: "none", color: "#4f46e5", cursor: "pointer", padding: "4px 6px", borderRadius: 5, fontSize: 15, lineHeight: 1 } as React.CSSProperties,
// //   iconBtnDel: { background: "none", border: "none", color: "#dc2626", cursor: "pointer", padding: "4px 6px", borderRadius: 5, fontSize: 15, lineHeight: 1 } as React.CSSProperties,
// //   editBanner: { display: "flex", alignItems: "center", gap: 8, background: "#fffbeb", border: "1px solid #fcd34d", borderRadius: 8, padding: ".6rem 1rem", marginBottom: ".75rem", fontSize: 12, color: "#92400e" } as React.CSSProperties,
// // };

// // // ─────────────────────────────────────────────
// // // Component
// // // ─────────────────────────────────────────────

// // const SchemeMasterPage: React.FC = () => {
// //   const [scheme, setScheme] = useState<SchemeState>(BLANK_SCHEME);
// //   const [rule, setRule] = useState<RuleState>(BLANK_RULE);
// //   const [slabs, setSlabs] = useState<SlabRow[]>([]);
// //   const [slabCounter, setSlabCounter] = useState(1);
// //   const [savedSchemes, setSavedSchemes] = useState<SavedScheme[]>([]);
// //   const [editingId, setEditingId] = useState<number | null>(null);
// //   const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);

// //   // ── helpers ──────────────────────────────────
// //   const setS = (f: keyof SchemeState, v: string | number) =>
// //     setScheme((p) => ({ ...p, [f]: v }));
// //   const setR = (f: keyof RuleState, v: string | boolean) =>
// //     setRule((p) => ({ ...p, [f]: v }));

// //   const getBenefitLabel = () =>
// //     ({ BUY_GET: "Free Qty", DISCOUNT: "Discount %", FLAT_AMOUNT: "Flat Amt (₹)", CASHBACK: "Cashback (₹)", GIFT: "Gift Name" }[rule.benefit_type] ?? "Benefit Value");

// //   const showToast = (msg: string, type = "success") => {
// //     setToast({ msg, type });
// //     setTimeout(() => setToast(null), 2800);
// //   };

// //   // ── slabs ─────────────────────────────────────
// //   const addSlab = () => {
// //     setSlabs((p) => [...p, { id: slabCounter, from_qty: "", to_qty: "", benefit_value: "", description: "" }]);
// //     setSlabCounter((n) => n + 1);
// //   };
// //   const delSlab = (id: number) => setSlabs((p) => p.filter((s) => s.id !== id));
// //   const updSlab = (id: number, field: keyof SlabRow, val: string) =>
// //     setSlabs((p) => p.map((s) => (s.id === id ? { ...s, [field]: val } : s)));

// //   // ── save ──────────────────────────────────────
// //   const handleSave = () => {
// //     if (!scheme.scheme_name.trim()) { alert("Scheme Name is required."); return; }
// //     const slabPayload = slabs.map(({ id: _id, ...rest }) => rest);
// //     if (editingId !== null) {
// //       setSavedSchemes((p) =>
// //         p.map((s) => s.id === editingId ? { ...scheme, id: editingId, rule, slabs: slabPayload } : s)
// //       );
// //       showToast(`Scheme "${scheme.scheme_name}" updated!`);
// //       setEditingId(null);
// //     } else {
// //       const newId = Date.now();
// //       setSavedSchemes((p) => [...p, { ...scheme, id: newId, rule, slabs: slabPayload }]);
// //       showToast(`Scheme "${scheme.scheme_name}" saved!`);
// //     }
// //     handleReset();
// //   };

// //   // ── edit ──────────────────────────────────────
// //   const handleEdit = (s: SavedScheme) => {
// //     setScheme({ scheme_name: s.scheme_name, scheme_code: s.scheme_code, scheme_type: s.scheme_type, priority: s.priority, start_date: s.start_date, end_date: s.end_date, status: s.status, remarks: s.remarks });
// //     setRule(s.rule);
// //     const restored = s.slabs.map((sl, i) => ({ ...sl, id: i + 1 }));
// //     setSlabs(restored);
// //     setSlabCounter(restored.length + 1);
// //     setEditingId(s.id);
// //     window.scrollTo({ top: 0, behavior: "smooth" });
// //   };

// //   // ── delete ────────────────────────────────────
// //   const handleDelete = (id: number) => {
// //     const s = savedSchemes.find((x) => x.id === id);
// //     if (!s || !window.confirm(`Delete scheme "${s.scheme_name}"?`)) return;
// //     setSavedSchemes((p) => p.filter((x) => x.id !== id));
// //     if (editingId === id) handleCancelEdit();
// //     showToast("Scheme deleted.", "info");
// //   };

// //   const handleCancelEdit = () => { setEditingId(null); handleReset(); };

// //   // ── reset ─────────────────────────────────────
// //   const handleReset = () => {
// //     setScheme(BLANK_SCHEME);
// //     setRule(BLANK_RULE);
// //     setSlabs([]);
// //     setSlabCounter(1);
// //   };

// //   const showSlabs = rule.use_slabs && !!rule.benefit_type;

// //   // ─────────────────────────────────────────────
// //   // Render
// //   // ─────────────────────────────────────────────
// //   return (
// //     <div style={S.page}>

// //       {/* Toast */}
// //       {toast && (
// //         <div style={{ position: "fixed", top: 16, right: 16, zIndex: 9999, padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 500, background: toast.type === "success" ? "#e0e7ff" : "#e0f2fe", color: toast.type === "success" ? "#3730a3" : "#075985", border: `1px solid ${toast.type === "success" ? "#c7d2fe" : "#bae6fd"}` }}>
// //           {toast.msg}
// //         </div>
// //       )}

// //       {/* Page Header */}
// //       <div style={S.ph}>
// //         <div style={S.phIcon}>🏷</div>
// //         <div style={{ flex: 1 }}>
// //           <div style={S.phTitle}>Scheme Master</div>
// //           <div style={S.phSub}>Create and configure promotional schemes</div>
// //         </div>
// //         <span style={scheme.status === "ACTIVE" ? S.badgeActive : S.badgeInactive}>
// //           ● {scheme.status === "ACTIVE" ? "Active" : "Inactive"}
// //         </span>
// //       </div>

// //       {/* Edit Banner */}
// //       {editingId !== null && (
// //         <div style={S.editBanner}>
// //           ✏️ <span>Editing: {scheme.scheme_name} ({scheme.scheme_code})</span>
// //           <button style={S.btnWarning} onClick={handleCancelEdit}>✕ Cancel edit</button>
// //         </div>
// //       )}

// //       {/* ── SCHEME DETAILS ── */}
// //       <div style={S.card}>
// //         <div style={S.ch}>
// //           <div style={S.chIcon}>📋</div>
// //           <span style={S.chTitle}>Scheme Details</span>
// //         </div>
// //         <div style={S.cb}>
// //           <div style={S.g3}>
// //             <div>
// //               <label style={S.label}>Scheme Name</label>
// //               <input style={S.input} type="text" value={scheme.scheme_name} placeholder="e.g. Summer Sale 2025"
// //                 onChange={(e) => setS("scheme_name", e.target.value)} />
// //             </div>
// //             <div>
// //               <label style={S.label}>Scheme Code</label>
// //               <input style={S.input} type="text" value={scheme.scheme_code} placeholder="e.g. SCH-001"
// //                 onChange={(e) => setS("scheme_code", e.target.value)} />
// //             </div>
// //             <div>
// //               <label style={S.label}>Scheme Type</label>
// //               <select style={S.select} value={scheme.scheme_type} onChange={(e) => setS("scheme_type", e.target.value)}>
// //                 <option value="">Select type</option>
// //                 <option value="QTY">Quantity</option>
// //                 <option value="VALUE">Value</option>
// //               </select>
// //             </div>
// //           </div>

// //           <div style={{ ...S.g4, marginTop: ".75rem" }}>
// //             <div>
// //               <label style={S.label}>Priority</label>
// //               <input style={S.input} type="number" value={scheme.priority} min={1}
// //                 onChange={(e) => setS("priority", Number(e.target.value))} />
// //             </div>
// //             <div>
// //               <label style={S.label}>Start Date</label>
// //               <input style={S.input} type="date" value={scheme.start_date}
// //                 onChange={(e) => setS("start_date", e.target.value)} />
// //             </div>
// //             <div>
// //               <label style={S.label}>End Date</label>
// //               <input style={S.input} type="date" value={scheme.end_date}
// //                 onChange={(e) => setS("end_date", e.target.value)} />
// //             </div>
// //             <div>
// //               <label style={S.label}>Status</label>
// //               <select style={S.select} value={scheme.status} onChange={(e) => setS("status", e.target.value)}>
// //                 <option value="ACTIVE">Active</option>
// //                 <option value="INACTIVE">Inactive</option>
// //               </select>
// //             </div>
// //           </div>

// //           <div style={{ marginTop: ".75rem" }}>
// //             <label style={S.label}>Remarks</label>
// //             <textarea style={S.textarea} value={scheme.remarks} placeholder="Optional notes..."
// //               onChange={(e) => setS("remarks", e.target.value)} />
// //           </div>
// //         </div>
// //       </div>

// //       {/* ── RULE CONFIGURATION ── */}
// //       <div style={S.card}>
// //         <div style={S.ch}>
// //           <div style={S.chIcon}>⚙</div>
// //           <span style={S.chTitle}>Rule Configuration</span>
// //         </div>
// //         <div style={S.cb}>
// //           <div style={S.g3}>
// //             <div>
// //               <label style={S.label}>Apply Level</label>
// //               <select style={S.select} value={rule.apply_level} onChange={(e) => setR("apply_level", e.target.value)}>
// //                 <option value="">Select level</option>
// //                 <option value="PRODUCT">Product</option>
// //                 <option value="BRAND">Brand</option>
// //                 <option value="CATEGORY">Category</option>
// //               </select>
// //             </div>
// //             <div>
// //               <label style={S.label}>Benefit Type</label>
// //               <select style={S.select} value={rule.benefit_type} onChange={(e) => setR("benefit_type", e.target.value)}>
// //                 <option value="">Select benefit</option>
// //                 <option value="BUY_GET">Buy Get</option>
// //                 <option value="DISCOUNT">Discount %</option>
// //                 <option value="FLAT_AMOUNT">Flat Amount</option>
// //                 <option value="CASHBACK">Cashback</option>
// //                 <option value="GIFT">Gift</option>
// //               </select>
// //             </div>
// //             <div>
// //               <label style={S.label}>Use Slabs</label>
// //               <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0" }}>
// //                 <button
// //                   style={{ width: 36, height: 20, background: rule.use_slabs ? "#4f46e5" : "#c7d2fe", borderRadius: 20, cursor: "pointer", position: "relative", border: "none", flexShrink: 0 }}
// //                   onClick={() => setR("use_slabs", !rule.use_slabs)}
// //                   aria-pressed={rule.use_slabs}
// //                   aria-label="Toggle use slabs"
// //                 >
// //                   <span style={{ position: "absolute", top: 3, left: rule.use_slabs ? 19 : 3, width: 14, height: 14, background: "#fff", borderRadius: "50%", transition: "left .2s" }} />
// //                 </button>
// //                 <span style={{ fontSize: 13, color: "#6b7280" }}>{rule.use_slabs ? "Yes" : "No"}</span>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Qty / Value limits */}
// //           <div style={S.sep} />
// //           <div style={S.secLabel}>Quantity &amp; Value Limits</div>
// //           <div style={S.g4}>
// //             <div>
// //               <label style={S.label}>Min Qty</label>
// //               <input style={S.input} type="number" value={rule.min_qty} placeholder="e.g. 1" min={0}
// //                 onChange={(e) => setR("min_qty", e.target.value)} />
// //             </div>
// //             <div>
// //               <label style={S.label}>Max Qty</label>
// //               <input style={S.input} type="number" value={rule.max_qty} placeholder="e.g. 100" min={0}
// //                 onChange={(e) => setR("max_qty", e.target.value)} />
// //             </div>
// //             <div>
// //               <label style={S.label}>Min Value (₹)</label>
// //               <input style={S.input} type="number" value={rule.min_value} placeholder="e.g. 500" min={0}
// //                 onChange={(e) => setR("min_value", e.target.value)} />
// //             </div>
// //             <div>
// //               <label style={S.label}>Max Value (₹)</label>
// //               <input style={S.input} type="number" value={rule.max_value} placeholder="e.g. 5000" min={0}
// //                 onChange={(e) => setR("max_value", e.target.value)} />
// //             </div>
// //           </div>

// //           {/* Apply Level conditional */}
// //           {rule.apply_level && (
// //             <div style={S.cond}>
// //               <div style={S.condTitle}>{LEVEL_LABELS[rule.apply_level]} target</div>
// //               <div style={S.g2}>
// //                 {rule.apply_level === "PRODUCT" && (
// //                   <div>
// //                     <label style={S.label}>Product ID</label>
// //                     <input style={S.input} type="text" value={rule.product_id} placeholder="Enter product ID"
// //                       onChange={(e) => setR("product_id", e.target.value)} />
// //                   </div>
// //                 )}
// //                 {rule.apply_level === "BRAND" && (
// //                   <div>
// //                     <label style={S.label}>Brand Name</label>
// //                     <input style={S.input} type="text" value={rule.brand} placeholder="Enter brand name"
// //                       onChange={(e) => setR("brand", e.target.value)} />
// //                   </div>
// //                 )}
// //                 {rule.apply_level === "CATEGORY" && (
// //                   <div>
// //                     <label style={S.label}>Category Name</label>
// //                     <input style={S.input} type="text" value={rule.category_name} placeholder="Enter category name"
// //                       onChange={(e) => setR("category_name", e.target.value)} />
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           )}

// //           {/* Benefit Type conditional */}
// //           {rule.benefit_type && (
// //             <div style={{ ...S.cond, marginTop: ".7rem" }}>
// //               <div style={S.condTitle}>{BENEFIT_LABELS[rule.benefit_type]} details</div>
// //               <div style={S.g2}>
// //                 {rule.benefit_type === "BUY_GET" && (<>
// //                   <div><label style={S.label}>Buy Qty</label><input style={S.input} type="number" value={rule.buy_qty} placeholder="e.g. 3" onChange={(e) => setR("buy_qty", e.target.value)} /></div>
// //                   <div><label style={S.label}>Free Qty</label><input style={S.input} type="number" value={rule.free_qty} placeholder="e.g. 1" onChange={(e) => setR("free_qty", e.target.value)} /></div>
// //                 </>)}
// //                 {rule.benefit_type === "DISCOUNT" && (
// //                   <div><label style={S.label}>Discount %</label><input style={S.input} type="number" value={rule.discount_percent} placeholder="e.g. 10" onChange={(e) => setR("discount_percent", e.target.value)} /></div>
// //                 )}
// //                 {rule.benefit_type === "FLAT_AMOUNT" && (
// //                   <div><label style={S.label}>Flat Amount (₹)</label><input style={S.input} type="number" value={rule.flat_amount} placeholder="e.g. 50" onChange={(e) => setR("flat_amount", e.target.value)} /></div>
// //                 )}
// //                 {rule.benefit_type === "CASHBACK" && (
// //                   <div><label style={S.label}>Cashback (₹)</label><input style={S.input} type="number" value={rule.cashback_amount} placeholder="e.g. 25" onChange={(e) => setR("cashback_amount", e.target.value)} /></div>
// //                 )}
// //                 {rule.benefit_type === "GIFT" && (
// //                   <div><label style={S.label}>Gift Name</label><input style={S.input} type="text" value={rule.gift_name} placeholder="e.g. Water Bottle" onChange={(e) => setR("gift_name", e.target.value)} /></div>
// //                 )}
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </div>

// //       {/* ── SLAB CONFIGURATION ── */}
// //       <div style={S.card}>
// //         <div style={S.ch}>
// //           <div style={S.chIcon}>📊</div>
// //           <span style={S.chTitle}>Slab Configuration</span>
// //         </div>
// //         <div style={S.cb}>
// //           {showSlabs && slabs.length > 0 && (
// //             <div style={S.statRow}>
// //               <div style={S.statCard}><div style={S.statLabel}>Slabs</div><div style={S.statVal}>{slabs.length}</div></div>
// //               <div style={S.statCard}><div style={S.statLabel}>Benefit</div><div style={S.statVal}>{BENEFIT_LABELS[rule.benefit_type] ?? "—"}</div></div>
// //               <div style={S.statCard}><div style={S.statLabel}>Level</div><div style={S.statVal}>{LEVEL_LABELS[rule.apply_level] ?? "—"}</div></div>
// //             </div>
// //           )}

// //           <div style={{ overflowX: "auto" }}>
// //             <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, minWidth: 480 }}>
// //               <thead>
// //                 <tr>
// //                   <th style={{ ...S.slabTh, width: 32 }}>#</th>
// //                   <th style={S.slabTh}>From Qty</th>
// //                   <th style={S.slabTh}>To Qty</th>
// //                   <th style={S.slabTh}>{getBenefitLabel()}</th>
// //                   <th style={S.slabTh}>Description</th>
// //                   <th style={{ ...S.slabTh, width: 36 }}></th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {!showSlabs ? (
// //                   <tr><td colSpan={6} style={S.emptyCell}>
// //                     {!rule.use_slabs ? 'Enable "Use Slabs" in Rule Configuration' : "Select a Benefit Type to configure slabs"}
// //                   </td></tr>
// //                 ) : slabs.length === 0 ? (
// //                   <tr><td colSpan={6} style={S.emptyCell}>Click "Add slab row" below to define your first slab</td></tr>
// //                 ) : (
// //                   slabs.map((slab, idx) => (
// //                     <tr key={slab.id}>
// //                       <td style={{ ...S.slabTd, textAlign: "center", color: "#9ca3af", fontWeight: 500 }}>{idx + 1}</td>
// //                       <td style={S.slabTd}><input style={S.slabInput} type="number" value={slab.from_qty} placeholder="e.g. 1" onChange={(e) => updSlab(slab.id, "from_qty", e.target.value)} /></td>
// //                       <td style={S.slabTd}><input style={S.slabInput} type="number" value={slab.to_qty} placeholder="e.g. 50" onChange={(e) => updSlab(slab.id, "to_qty", e.target.value)} /></td>
// //                       <td style={S.slabTd}><input style={S.slabInput} type={rule.benefit_type === "GIFT" ? "text" : "number"} value={slab.benefit_value} placeholder={getBenefitLabel()} onChange={(e) => updSlab(slab.id, "benefit_value", e.target.value)} /></td>
// //                       <td style={S.slabTd}><input style={S.slabInput} type="text" value={slab.description} placeholder="Optional note" onChange={(e) => updSlab(slab.id, "description", e.target.value)} /></td>
// //                       <td style={S.slabTd}><button style={S.delBtn} onClick={() => delSlab(slab.id)} aria-label="Delete slab">🗑</button></td>
// //                     </tr>
// //                   ))
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>

// //           {showSlabs && (
// //             <button style={S.addBtn} onClick={addSlab}>+ Add slab row</button>
// //           )}
// //         </div>
// //       </div>

// //       {/* ── FOOTER ACTIONS ── */}
// //       <div style={S.footer}>
// //         <button style={S.btnPrimary} onClick={handleSave}>
// //           💾 {editingId !== null ? "Update Scheme" : "Save Scheme"}
// //         </button>
// //         <button style={S.btnSecondary} onClick={editingId !== null ? handleCancelEdit : handleReset}>
// //           {editingId !== null ? "✕ Cancel" : "↺ Reset"}
// //         </button>
// //       </div>

// //       {/* ── EXISTING SCHEMES GRID ── */}
// //       <div style={{ ...S.card, marginTop: "1.5rem" }}>
// //         <div style={S.ch}>
// //           <div style={S.chIcon}>📋</div>
// //           <span style={S.chTitle}>Existing Schemes</span>
// //           <span style={{ marginLeft: "auto", fontSize: 11, color: "#6366f1", fontWeight: 500 }}>
// //             {savedSchemes.length} record{savedSchemes.length !== 1 ? "s" : ""}
// //           </span>
// //         </div>
// //         <div style={{ ...S.cb, padding: 0 }}>
// //           <div style={{ overflowX: "auto" }}>
// //             <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
// //               <thead>
// //                 <tr>
// //                   <th style={S.gridTh}>Code</th>
// //                   <th style={S.gridTh}>Name</th>
// //                   <th style={S.gridTh}>Type</th>
// //                   <th style={S.gridTh}>Start Date</th>
// //                   <th style={S.gridTh}>End Date</th>
// //                   <th style={S.gridTh}>Status</th>
// //                   <th style={S.gridTh}>Benefit</th>
// //                   <th style={{ ...S.gridTh, textAlign: "center", width: 72 }}>Actions</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {savedSchemes.length === 0 ? (
// //                   <tr>
// //                     <td colSpan={8} style={{ textAlign: "center", padding: "2rem", color: "#9ca3af", fontSize: 13 }}>
// //                       No schemes saved yet. Save one above to see it here.
// //                     </td>
// //                   </tr>
// //                 ) : (
// //                   savedSchemes.map((s) => (
// //                     <tr key={s.id} style={{ background: editingId === s.id ? "#f5f3ff" : undefined }}>
// //                       <td style={{ ...S.gridTd, fontWeight: 500, color: "#4338ca" }}>{s.scheme_code || "—"}</td>
// //                       <td style={S.gridTd}>{s.scheme_name}</td>
// //                       <td style={S.gridTd}>{s.scheme_type || "—"}</td>
// //                       <td style={S.gridTd}>{s.start_date || "—"}</td>
// //                       <td style={S.gridTd}>{s.end_date || "—"}</td>
// //                       <td style={S.gridTd}>
// //                         <span style={s.status === "ACTIVE" ? S.pillActive : S.pillInactive}>
// //                           {s.status === "ACTIVE" ? "Active" : "Inactive"}
// //                         </span>
// //                       </td>
// //                       <td style={S.gridTd}>{BENEFIT_LABELS[s.rule?.benefit_type] ?? "—"}</td>
// //                       <td style={{ ...S.gridTd, textAlign: "center" }}>
// //                         <button style={S.iconBtnEdit} onClick={() => handleEdit(s)} aria-label="Edit scheme">✏️</button>
// //                         <button style={S.iconBtnDel} onClick={() => handleDelete(s.id)} aria-label="Delete scheme">🗑</button>
// //                       </td>
// //                     </tr>
// //                   ))
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>

// //     </div>
// //   );
// // };

// // export default SchemeMasterPage;








// import React, { useState, useEffect, useMemo } from "react";
// import { api } from "../../lib/api";

// // ─────────────────────────────────────────────
// // Types
// // ─────────────────────────────────────────────

// interface Product {
//   id: number;
//   product: string;
//   code: string;
//   brand: string;
//   category_name: string;
// }

// interface SchemeState {
//   scheme_name: string;
//   scheme_code: string;
//   scheme_type: string;
//   priority: number;
//   start_date: string;
//   end_date: string;
//   status: string;
//   remarks: string;
// }

// interface RuleState {
//   apply_level: string;
//   benefit_type: string;
//   use_slabs: boolean;
//   min_qty: string;
//   max_qty: string;
//   min_value: string;
//   max_value: string;
//   product_id: string;
//   brand: string;
//   category_name: string;
//   buy_qty: string;
//   free_qty: string;
//   discount_percent: string;
//   flat_amount: string;
//   cashback_amount: string;
//   gift_name: string;
// }

// interface SlabRow {
//   id: number;
//   from_qty: string;
//   to_qty: string;
//   benefit_value: string;
//   description: string;
// }

// interface SavedScheme {
//   id: number;
//   scheme_name: string;
//   scheme_code: string;
//   scheme_type: string;
//   priority: number;
//   start_date: string;
//   end_date: string;
//   status: string;
//   remarks: string;
//   rule: RuleState;
//   slabs: Omit<SlabRow, "id">[];
// }

// // ─────────────────────────────────────────────
// // Constants
// // ─────────────────────────────────────────────

// const BENEFIT_LABELS: Record<string, string> = {
//   BUY_GET: "Buy Get",
//   DISCOUNT: "Discount",
//   FLAT_AMOUNT: "Flat Amt",
//   CASHBACK: "Cashback",
//   GIFT: "Gift",
// };

// const LEVEL_LABELS: Record<string, string> = {
//   PRODUCT: "Product",
//   BRAND: "Brand",
//   CATEGORY: "Category",
// };

// const BLANK_SCHEME: SchemeState = {
//   scheme_name: "",
//   scheme_code: "",
//   scheme_type: "",
//   priority: 1,
//   start_date: "",
//   end_date: "",
//   status: "ACTIVE",
//   remarks: "",
// };

// const BLANK_RULE: RuleState = {
//   apply_level: "",
//   benefit_type: "",
//   use_slabs: false,
//   min_qty: "",
//   max_qty: "",
//   min_value: "",
//   max_value: "",
//   product_id: "",
//   brand: "",
//   category_name: "",
//   buy_qty: "",
//   free_qty: "",
//   discount_percent: "",
//   flat_amount: "",
//   cashback_amount: "",
//   gift_name: "",
// };

// // ─────────────────────────────────────────────
// // Styles
// // ─────────────────────────────────────────────

// const S = {
//   page: { padding: "1.25rem", maxWidth: 980, fontFamily: "sans-serif" } as React.CSSProperties,
//   ph: { display: "flex", alignItems: "center", gap: 12, marginBottom: "1.5rem" } as React.CSSProperties,
//   phIcon: { width: 42, height: 42, background: "#4f46e5", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 22, flexShrink: 0 } as React.CSSProperties,
//   phTitle: { fontSize: 20, fontWeight: 500 } as React.CSSProperties,
//   phSub: { fontSize: 12, color: "#6b7280", marginTop: 2 } as React.CSSProperties,
//   badgeActive: { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#e0e7ff", color: "#3730a3" } as React.CSSProperties,
//   badgeInactive: { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#fee2e2", color: "#991b1b" } as React.CSSProperties,
//   card: { background: "#fff", border: "0.5px solid #e5e7eb", borderRadius: 12, marginBottom: "1rem", overflow: "hidden" } as React.CSSProperties,
//   ch: { display: "flex", alignItems: "center", gap: 10, padding: ".65rem 1.1rem", borderBottom: "0.5px solid #e5e7eb", background: "#eef2ff" } as React.CSSProperties,
//   chIcon: { width: 26, height: 26, background: "#4f46e5", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, flexShrink: 0 } as React.CSSProperties,
//   chTitle: { fontSize: 13, fontWeight: 500, color: "#3730a3", flex: 1 } as React.CSSProperties,
//   cb: { padding: "1rem" } as React.CSSProperties,
//   g2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: ".75rem" } as React.CSSProperties,
//   g3: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: ".75rem" } as React.CSSProperties,
//   g4: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: ".75rem" } as React.CSSProperties,
//   label: { display: "block", fontSize: 11, fontWeight: 500, color: "#4338ca", marginBottom: 3, letterSpacing: ".04em", textTransform: "uppercase" as const },
//   input: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #c7d2fe", borderRadius: 7, outline: "none", background: "#fff", boxSizing: "border-box" as const } as React.CSSProperties,
//   select: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #c7d2fe", borderRadius: 7, outline: "none", background: "#fff", boxSizing: "border-box" as const } as React.CSSProperties,
//   selectDisabled: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #e5e7eb", borderRadius: 7, outline: "none", background: "#f9fafb", color: "#9ca3af", boxSizing: "border-box" as const } as React.CSSProperties,
//   textarea: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #c7d2fe", borderRadius: 7, outline: "none", resize: "vertical" as const, minHeight: 64, background: "#fff", boxSizing: "border-box" as const },
//   sep: { height: 0.5, background: "#e5e7eb", margin: ".85rem 0" } as React.CSSProperties,
//   secLabel: { fontSize: 11, fontWeight: 500, color: "#6366f1", textTransform: "uppercase" as const, letterSpacing: ".06em", marginBottom: ".6rem" },
//   cond: { background: "#eef2ff", border: "1px solid #c7d2fe", borderRadius: 9, padding: ".8rem", marginTop: ".7rem" } as React.CSSProperties,
//   condTitle: { fontSize: 11, fontWeight: 500, color: "#4338ca", textTransform: "uppercase" as const, letterSpacing: ".04em", marginBottom: ".6rem" },
//   loadingNote: { fontSize: 11, color: "#6366f1", marginTop: 4, display: "flex", alignItems: "center", gap: 4 } as React.CSSProperties,
//   slabTh: { background: "#eef2ff", color: "#3730a3", fontWeight: 500, fontSize: 11, padding: "6px 9px", textAlign: "left" as const, borderBottom: "1px solid #c7d2fe", textTransform: "uppercase" as const, letterSpacing: ".04em", whiteSpace: "nowrap" as const },
//   slabTd: { padding: "4px 5px", borderBottom: "0.5px solid #e5e7eb", verticalAlign: "middle" as const },
//   slabInput: { width: "100%", padding: "4px 7px", fontSize: 12, border: "1px solid #c7d2fe", borderRadius: 6, outline: "none", background: "#fff", boxSizing: "border-box" as const } as React.CSSProperties,
//   addBtn: { display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 12px", background: "#eef2ff", color: "#4338ca", border: "1px solid #c7d2fe", borderRadius: 7, fontSize: 12, fontWeight: 500, cursor: "pointer", marginTop: ".65rem" } as React.CSSProperties,
//   delBtn: { background: "none", border: "none", color: "#dc2626", cursor: "pointer", padding: "3px 5px", borderRadius: 5, fontSize: 15, lineHeight: 1 } as React.CSSProperties,
//   emptyCell: { textAlign: "center" as const, padding: "1.2rem", color: "#9ca3af", fontSize: 12 },
//   statRow: { display: "flex", gap: ".6rem", marginBottom: ".75rem", flexWrap: "wrap" as const },
//   statCard: { background: "#eef2ff", borderRadius: 7, padding: ".5rem .8rem", flex: 1, minWidth: 90 } as React.CSSProperties,
//   statLabel: { fontSize: 10, color: "#4338ca", textTransform: "uppercase" as const, letterSpacing: ".04em", marginBottom: 1 },
//   statVal: { fontSize: 16, fontWeight: 500, color: "#3730a3" } as React.CSSProperties,
//   footer: { display: "flex", gap: ".65rem", paddingTop: ".15rem", flexWrap: "wrap" as const },
//   btnPrimary: { display: "inline-flex", alignItems: "center", gap: 5, padding: "7px 16px", background: "#4f46e5", color: "#fff", border: "none", borderRadius: 7, fontSize: 13, fontWeight: 500, cursor: "pointer" } as React.CSSProperties,
//   btnSecondary: { display: "inline-flex", alignItems: "center", gap: 5, padding: "7px 16px", background: "transparent", color: "#4f46e5", border: "1px solid #c7d2fe", borderRadius: 7, fontSize: 13, fontWeight: 500, cursor: "pointer" } as React.CSSProperties,
//   btnWarning: { display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", background: "transparent", color: "#b45309", border: "1px solid #fcd34d", borderRadius: 7, fontSize: 11, fontWeight: 500, cursor: "pointer", marginLeft: "auto" } as React.CSSProperties,
//   gridTh: { background: "#eef2ff", color: "#3730a3", fontWeight: 500, fontSize: 11, padding: "7px 10px", textAlign: "left" as const, borderBottom: "1px solid #c7d2fe", textTransform: "uppercase" as const, letterSpacing: ".04em", whiteSpace: "nowrap" as const },
//   gridTd: { padding: "8px 10px", borderBottom: "0.5px solid #e5e7eb", fontSize: 12, verticalAlign: "middle" as const },
//   pillActive: { display: "inline-flex", alignItems: "center", gap: 3, padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#e0e7ff", color: "#3730a3" } as React.CSSProperties,
//   pillInactive: { display: "inline-flex", alignItems: "center", gap: 3, padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#fee2e2", color: "#991b1b" } as React.CSSProperties,
//   iconBtnEdit: { background: "none", border: "none", color: "#4f46e5", cursor: "pointer", padding: "4px 6px", borderRadius: 5, fontSize: 15, lineHeight: 1 } as React.CSSProperties,
//   iconBtnDel: { background: "none", border: "none", color: "#dc2626", cursor: "pointer", padding: "4px 6px", borderRadius: 5, fontSize: 15, lineHeight: 1 } as React.CSSProperties,
//   editBanner: { display: "flex", alignItems: "center", gap: 8, background: "#fffbeb", border: "1px solid #fcd34d", borderRadius: 8, padding: ".6rem 1rem", marginBottom: ".75rem", fontSize: 12, color: "#92400e" } as React.CSSProperties,
// };

// // ─────────────────────────────────────────────
// // Component
// // ─────────────────────────────────────────────

// const SchemeMasterPage: React.FC = () => {
//   // ── Form visibility ───────────────────────────
//   // false = show only the grid; true = show the add/edit form
//   const [showForm, setShowForm] = useState(false);

//   const [scheme, setScheme] = useState<SchemeState>(BLANK_SCHEME);
//   const [rule, setRule] = useState<RuleState>(BLANK_RULE);
//   const [slabs, setSlabs] = useState<SlabRow[]>([]);
//   const [slabCounter, setSlabCounter] = useState(1);
//   const [savedSchemes, setSavedSchemes] = useState<SavedScheme[]>([]);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);

//   // ── Product fetch state ───────────────────────
//   const [products, setProducts] = useState<Product[]>([]);
//   const [productsLoading, setProductsLoading] = useState(false);
//   const [productsError, setProductsError] = useState<string | null>(null);

//   const fetchProducts = async () => {
//     setProductsLoading(true);
//     setProductsError(null);
//     try {
//       const res = await api.get("/products/");
//       setProducts(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error(err);
//       setProductsError("Could not load products from API.");
//     } finally {
//       setProductsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // ── Derived brand / category lists ───────────
//   const brands = useMemo(
//     () => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(),
//     [products]
//   );

//   const categories = useMemo(
//     () => [...new Set(products.map((p) => p.category_name).filter(Boolean))].sort(),
//     [products]
//   );

//   // ── helpers ──────────────────────────────────
//   const setS = (f: keyof SchemeState, v: string | number) =>
//     setScheme((p) => ({ ...p, [f]: v }));

//   const setR = (f: keyof RuleState, v: string | boolean) =>
//     setRule((p) => ({ ...p, [f]: v }));

//   const handleApplyLevelChange = (level: string) => {
//     setRule((p) => ({ ...p, apply_level: level, product_id: "", brand: "", category_name: "" }));
//   };

//   const getBenefitLabel = () =>
//     ({ BUY_GET: "Free Qty", DISCOUNT: "Discount %", FLAT_AMOUNT: "Flat Amt (₹)", CASHBACK: "Cashback (₹)", GIFT: "Gift Name" }[rule.benefit_type] ?? "Benefit Value");

//   const showToast = (msg: string, type = "success") => {
//     setToast({ msg, type });
//     setTimeout(() => setToast(null), 2800);
//   };

//   // ── slabs ─────────────────────────────────────
//   const addSlab = () => {
//     setSlabs((p) => [...p, { id: slabCounter, from_qty: "", to_qty: "", benefit_value: "", description: "" }]);
//     setSlabCounter((n) => n + 1);
//   };
//   const delSlab = (id: number) => setSlabs((p) => p.filter((s) => s.id !== id));
//   const updSlab = (id: number, field: keyof SlabRow, val: string) =>
//     setSlabs((p) => p.map((s) => (s.id === id ? { ...s, [field]: val } : s)));

//   // ── save ──────────────────────────────────────
//   const handleSave = () => {
//     if (!scheme.scheme_name.trim()) { alert("Scheme Name is required."); return; }
//     const slabPayload = slabs.map(({ id: _id, ...rest }) => rest);
//     if (editingId !== null) {
//       setSavedSchemes((p) =>
//         p.map((s) => s.id === editingId ? { ...scheme, id: editingId, rule, slabs: slabPayload } : s)
//       );
//       showToast(`Scheme "${scheme.scheme_name}" updated!`);
//     } else {
//       const newId = Date.now();
//       setSavedSchemes((p) => [...p, { ...scheme, id: newId, rule, slabs: slabPayload }]);
//       showToast(`Scheme "${scheme.scheme_name}" saved!`);
//     }
//     handleCloseForm();
//   };

//   // ── edit ──────────────────────────────────────
//   const handleEdit = (s: SavedScheme) => {
//     setScheme({ scheme_name: s.scheme_name, scheme_code: s.scheme_code, scheme_type: s.scheme_type, priority: s.priority, start_date: s.start_date, end_date: s.end_date, status: s.status, remarks: s.remarks });
//     setRule(s.rule);
//     const restored = s.slabs.map((sl, i) => ({ ...sl, id: i + 1 }));
//     setSlabs(restored);
//     setSlabCounter(restored.length + 1);
//     setEditingId(s.id);
//     setShowForm(true);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // ── delete ────────────────────────────────────
//   const handleDelete = (id: number) => {
//     const s = savedSchemes.find((x) => x.id === id);
//     if (!s || !window.confirm(`Delete scheme "${s.scheme_name}"?`)) return;
//     setSavedSchemes((p) => p.filter((x) => x.id !== id));
//     if (editingId === id) handleCloseForm();
//     showToast("Scheme deleted.", "info");
//   };

//   // ── open / close form ─────────────────────────
//   const handleOpenForm = () => {
//     handleReset();
//     setShowForm(true);
//     setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
//   };

//   const handleCloseForm = () => {
//     setShowForm(false);
//     setEditingId(null);
//     handleReset();
//   };

//   // ── reset ─────────────────────────────────────
//   const handleReset = () => {
//     setScheme(BLANK_SCHEME);
//     setRule(BLANK_RULE);
//     setSlabs([]);
//     setSlabCounter(1);
//   };

//   const showSlabs = rule.use_slabs && !!rule.benefit_type;

//   // ── apply level target section ────────────────
//   const renderApplyLevelTarget = () => {
//     if (!rule.apply_level) return null;

//     return (
//       <div style={S.cond}>
//         <div style={S.condTitle}>{LEVEL_LABELS[rule.apply_level]} Target</div>

//         {/* PRODUCT */}
//         {rule.apply_level === "PRODUCT" && (
//           <div>
//             <label style={S.label}>Product</label>
//             {productsLoading ? (
//               <select style={S.selectDisabled} disabled><option>Loading products…</option></select>
//             ) : productsError ? (
//               <>
//                 <input style={S.input} type="text" value={rule.product_id} placeholder="Enter product ID manually"
//                   onChange={(e) => setR("product_id", e.target.value)} />
//                 <div style={{ ...S.loadingNote, color: "#991b1b" }}>⚠ {productsError}</div>
//               </>
//             ) : (
//               <select style={S.select} value={rule.product_id} onChange={(e) => setR("product_id", e.target.value)}>
//                 <option value="">Select product</option>
//                 {products.map((p) => (
//                   <option key={p.id} value={String(p.id)}>
//                     {p.code} - {p.product}
//                   </option>
//                 ))}
//               </select>
//             )}
//           </div>
//         )}

//         {/* BRAND */}
//         {rule.apply_level === "BRAND" && (
//           <div>
//             <label style={S.label}>Brand</label>
//             {productsLoading ? (
//               <select style={S.selectDisabled} disabled><option>Loading brands…</option></select>
//             ) : (productsError || brands.length === 0) ? (
//               <input style={S.input} type="text" value={rule.brand} placeholder="Enter brand name"
//                 onChange={(e) => setR("brand", e.target.value)} />
//             ) : (
//               <select style={S.select} value={rule.brand} onChange={(e) => setR("brand", e.target.value)}>
//                 <option value="">Select brand</option>
//                 {brands.map((b) => <option key={b} value={b}>{b}</option>)}
//               </select>
//             )}
//           </div>
//         )}

//         {/* CATEGORY */}
//         {rule.apply_level === "CATEGORY" && (
//           <div>
//             <label style={S.label}>Category</label>
//             {productsLoading ? (
//               <select style={S.selectDisabled} disabled><option>Loading categories…</option></select>
//             ) : (productsError || categories.length === 0) ? (
//               <input style={S.input} type="text" value={rule.category_name} placeholder="Enter category name"
//                 onChange={(e) => setR("category_name", e.target.value)} />
//             ) : (
//               <select style={S.select} value={rule.category_name} onChange={(e) => setR("category_name", e.target.value)}>
//                 <option value="">Select category</option>
//                 {categories.map((c) => <option key={c} value={c}>{c}</option>)}
//               </select>
//             )}
//           </div>
//         )}
//       </div>
//     );
//   };

//   // ─────────────────────────────────────────────
//   // Render
//   // ─────────────────────────────────────────────
//   return (
//     <div style={S.page}>

//       {/* Toast */}
//       {toast && (
//         <div style={{ position: "fixed", top: 16, right: 16, zIndex: 9999, padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 500, background: toast.type === "success" ? "#e0e7ff" : "#e0f2fe", color: toast.type === "success" ? "#3730a3" : "#075985", border: `1px solid ${toast.type === "success" ? "#c7d2fe" : "#bae6fd"}` }}>
//           {toast.msg}
//         </div>
//       )}

//       {/* Page Header */}
//       <div style={S.ph}>
//         <div style={S.phIcon}>🏷</div>
//         <div style={{ flex: 1 }}>
//           <div style={S.phTitle}>Scheme Master</div>
//           <div style={S.phSub}>Create and configure promotional schemes</div>
//         </div>
//         {/* Add Scheme / Cancel toggle button */}
//         {!showForm ? (
//           <button style={S.btnPrimary} onClick={handleOpenForm}>
//             + Add Scheme
//           </button>
//         ) : (
//           <button style={S.btnSecondary} onClick={handleCloseForm}>
//             ✕ Cancel
//           </button>
//         )}
//       </div>

//       {/* ══════════ FORM — only when showForm is true ══════════ */}
//       {showForm && (
//         <>
//           {/* Edit Banner */}
//           {editingId !== null && (
//             <div style={S.editBanner}>
//               ✏️ <span>Editing: {scheme.scheme_name} {scheme.scheme_code ? `(${scheme.scheme_code})` : ""}</span>
//             </div>
//           )}

//           {/* ── SCHEME DETAILS ── */}
//           <div style={S.card}>
//             <div style={S.ch}>
//               <div style={S.chIcon}>📋</div>
//               <span style={S.chTitle}>Scheme Details</span>
//               <span style={scheme.status === "ACTIVE" ? S.badgeActive : S.badgeInactive}>
//                 ● {scheme.status === "ACTIVE" ? "Active" : "Inactive"}
//               </span>
//             </div>
//             <div style={S.cb}>
//               <div style={S.g3}>
//                 <div>
//                   <label style={S.label}>Scheme Name</label>
//                   <input style={S.input} type="text" value={scheme.scheme_name} placeholder="e.g. Summer Sale 2025"
//                     onChange={(e) => setS("scheme_name", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Scheme Code</label>
//                   <input style={S.input} type="text" value={scheme.scheme_code} placeholder="e.g. SCH-001"
//                     onChange={(e) => setS("scheme_code", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Scheme Type</label>
//                   <select style={S.select} value={scheme.scheme_type} onChange={(e) => setS("scheme_type", e.target.value)}>
//                     <option value="">Select type</option>
//                     <option value="QTY">Quantity</option>
//                     <option value="VALUE">Value</option>
//                   </select>
//                 </div>
//               </div>

//               <div style={{ ...S.g4, marginTop: ".75rem" }}>
//                 <div>
//                   <label style={S.label}>Priority</label>
//                   <input style={S.input} type="number" value={scheme.priority} min={1}
//                     onChange={(e) => setS("priority", Number(e.target.value))} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Start Date</label>
//                   <input style={S.input} type="date" value={scheme.start_date}
//                     onChange={(e) => setS("start_date", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>End Date</label>
//                   <input style={S.input} type="date" value={scheme.end_date}
//                     onChange={(e) => setS("end_date", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Status</label>
//                   <select style={S.select} value={scheme.status} onChange={(e) => setS("status", e.target.value)}>
//                     <option value="ACTIVE">Active</option>
//                     <option value="INACTIVE">Inactive</option>
//                   </select>
//                 </div>
//               </div>

//               <div style={{ marginTop: ".75rem" }}>
//                 <label style={S.label}>Remarks</label>
//                 <textarea style={S.textarea} value={scheme.remarks} placeholder="Optional notes..."
//                   onChange={(e) => setS("remarks", e.target.value)} />
//               </div>
//             </div>
//           </div>

//           {/* ── RULE CONFIGURATION ── */}
//           <div style={S.card}>
//             <div style={S.ch}>
//               <div style={S.chIcon}>⚙</div>
//               <span style={S.chTitle}>Rule Configuration</span>
//             </div>
//             <div style={S.cb}>
//               <div style={S.g3}>
//                 <div>
//                   <label style={S.label}>Apply Level</label>
//                   <select style={S.select} value={rule.apply_level} onChange={(e) => handleApplyLevelChange(e.target.value)}>
//                     <option value="">Select level</option>
//                     <option value="PRODUCT">Product</option>
//                     <option value="BRAND">Brand</option>
//                     <option value="CATEGORY">Category</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label style={S.label}>Benefit Type</label>
//                   <select style={S.select} value={rule.benefit_type} onChange={(e) => setR("benefit_type", e.target.value)}>
//                     <option value="">Select benefit</option>
//                     <option value="BUY_GET">Buy Get</option>
//                     <option value="DISCOUNT">Discount %</option>
//                     <option value="FLAT_AMOUNT">Flat Amount</option>
//                     <option value="CASHBACK">Cashback</option>
//                     <option value="GIFT">Gift</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label style={S.label}>Use Slabs</label>
//                   <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0" }}>
//                     <button
//                       style={{ width: 36, height: 20, background: rule.use_slabs ? "#4f46e5" : "#c7d2fe", borderRadius: 20, cursor: "pointer", position: "relative", border: "none", flexShrink: 0 }}
//                       onClick={() => setR("use_slabs", !rule.use_slabs)}
//                       aria-pressed={rule.use_slabs}
//                       aria-label="Toggle use slabs"
//                     >
//                       <span style={{ position: "absolute", top: 3, left: rule.use_slabs ? 19 : 3, width: 14, height: 14, background: "#fff", borderRadius: "50%", transition: "left .2s" }} />
//                     </button>
//                     <span style={{ fontSize: 13, color: "#6b7280" }}>{rule.use_slabs ? "Yes" : "No"}</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Qty / Value limits */}
//               <div style={S.sep} />
//               <div style={S.secLabel}>Quantity &amp; Value Limits</div>
//               <div style={S.g4}>
//                 <div>
//                   <label style={S.label}>Min Qty</label>
//                   <input style={S.input} type="number" value={rule.min_qty} placeholder="e.g. 1" min={0}
//                     onChange={(e) => setR("min_qty", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Max Qty</label>
//                   <input style={S.input} type="number" value={rule.max_qty} placeholder="e.g. 100" min={0}
//                     onChange={(e) => setR("max_qty", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Min Value (₹)</label>
//                   <input style={S.input} type="number" value={rule.min_value} placeholder="e.g. 500" min={0}
//                     onChange={(e) => setR("min_value", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Max Value (₹)</label>
//                   <input style={S.input} type="number" value={rule.max_value} placeholder="e.g. 5000" min={0}
//                     onChange={(e) => setR("max_value", e.target.value)} />
//                 </div>
//               </div>

//               {/* Apply Level conditional — product / brand / category dropdowns */}
//               {renderApplyLevelTarget()}

//               {/* Benefit Type conditional */}
//               {rule.benefit_type && (
//                 <div style={{ ...S.cond, marginTop: ".7rem" }}>
//                   <div style={S.condTitle}>{BENEFIT_LABELS[rule.benefit_type]} Details</div>
//                   <div style={S.g2}>
//                     {rule.benefit_type === "BUY_GET" && (<>
//                       <div><label style={S.label}>Buy Qty</label><input style={S.input} type="number" value={rule.buy_qty} placeholder="e.g. 3" onChange={(e) => setR("buy_qty", e.target.value)} /></div>
//                       <div><label style={S.label}>Free Qty</label><input style={S.input} type="number" value={rule.free_qty} placeholder="e.g. 1" onChange={(e) => setR("free_qty", e.target.value)} /></div>
//                     </>)}
//                     {rule.benefit_type === "DISCOUNT" && (
//                       <div><label style={S.label}>Discount %</label><input style={S.input} type="number" value={rule.discount_percent} placeholder="e.g. 10" onChange={(e) => setR("discount_percent", e.target.value)} /></div>
//                     )}
//                     {rule.benefit_type === "FLAT_AMOUNT" && (
//                       <div><label style={S.label}>Flat Amount (₹)</label><input style={S.input} type="number" value={rule.flat_amount} placeholder="e.g. 50" onChange={(e) => setR("flat_amount", e.target.value)} /></div>
//                     )}
//                     {rule.benefit_type === "CASHBACK" && (
//                       <div><label style={S.label}>Cashback (₹)</label><input style={S.input} type="number" value={rule.cashback_amount} placeholder="e.g. 25" onChange={(e) => setR("cashback_amount", e.target.value)} /></div>
//                     )}
//                     {rule.benefit_type === "GIFT" && (
//                       <div><label style={S.label}>Gift Name</label><input style={S.input} type="text" value={rule.gift_name} placeholder="e.g. Water Bottle" onChange={(e) => setR("gift_name", e.target.value)} /></div>
//                     )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* ── SLAB CONFIGURATION ── */}
//           <div style={S.card}>
//             <div style={S.ch}>
//               <div style={S.chIcon}>📊</div>
//               <span style={S.chTitle}>Slab Configuration</span>
//             </div>
//             <div style={S.cb}>
//               {showSlabs && slabs.length > 0 && (
//                 <div style={S.statRow}>
//                   <div style={S.statCard}><div style={S.statLabel}>Slabs</div><div style={S.statVal}>{slabs.length}</div></div>
//                   <div style={S.statCard}><div style={S.statLabel}>Benefit</div><div style={S.statVal}>{BENEFIT_LABELS[rule.benefit_type] ?? "—"}</div></div>
//                   <div style={S.statCard}><div style={S.statLabel}>Level</div><div style={S.statVal}>{LEVEL_LABELS[rule.apply_level] ?? "—"}</div></div>
//                 </div>
//               )}

//               <div style={{ overflowX: "auto" }}>
//                 <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, minWidth: 480 }}>
//                   <thead>
//                     <tr>
//                       <th style={{ ...S.slabTh, width: 32 }}>#</th>
//                       <th style={S.slabTh}>From Qty</th>
//                       <th style={S.slabTh}>To Qty</th>
//                       <th style={S.slabTh}>{getBenefitLabel()}</th>
//                       <th style={S.slabTh}>Description</th>
//                       <th style={{ ...S.slabTh, width: 36 }}></th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {!showSlabs ? (
//                       <tr><td colSpan={6} style={S.emptyCell}>
//                         {!rule.use_slabs ? 'Enable "Use Slabs" in Rule Configuration' : "Select a Benefit Type to configure slabs"}
//                       </td></tr>
//                     ) : slabs.length === 0 ? (
//                       <tr><td colSpan={6} style={S.emptyCell}>Click "Add slab row" below to define your first slab</td></tr>
//                     ) : (
//                       slabs.map((slab, idx) => (
//                         <tr key={slab.id}>
//                           <td style={{ ...S.slabTd, textAlign: "center", color: "#9ca3af", fontWeight: 500 }}>{idx + 1}</td>
//                           <td style={S.slabTd}><input style={S.slabInput} type="number" value={slab.from_qty} placeholder="e.g. 1" onChange={(e) => updSlab(slab.id, "from_qty", e.target.value)} /></td>
//                           <td style={S.slabTd}><input style={S.slabInput} type="number" value={slab.to_qty} placeholder="e.g. 50" onChange={(e) => updSlab(slab.id, "to_qty", e.target.value)} /></td>
//                           <td style={S.slabTd}><input style={S.slabInput} type={rule.benefit_type === "GIFT" ? "text" : "number"} value={slab.benefit_value} placeholder={getBenefitLabel()} onChange={(e) => updSlab(slab.id, "benefit_value", e.target.value)} /></td>
//                           <td style={S.slabTd}><input style={S.slabInput} type="text" value={slab.description} placeholder="Optional note" onChange={(e) => updSlab(slab.id, "description", e.target.value)} /></td>
//                           <td style={S.slabTd}><button style={S.delBtn} onClick={() => delSlab(slab.id)} aria-label="Delete slab">🗑</button></td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>

//               {showSlabs && (
//                 <button style={S.addBtn} onClick={addSlab}>+ Add slab row</button>
//               )}
//             </div>
//           </div>

//           {/* ── FOOTER ACTIONS ── */}
//           <div style={S.footer}>
//             <button style={S.btnPrimary} onClick={handleSave}>
//               💾 {editingId !== null ? "Update Scheme" : "Save Scheme"}
//             </button>
//             <button style={S.btnSecondary} onClick={handleCloseForm}>
//               ✕ Cancel
//             </button>
//           </div>
//         </>
//       )}

//       {/* ══════════ EXISTING SCHEMES GRID — always visible ══════════ */}
//       <div style={{ ...S.card, marginTop: showForm ? "1.5rem" : 0 }}>
//         <div style={S.ch}>
//           <div style={S.chIcon}>📋</div>
//           <span style={S.chTitle}>Existing Schemes</span>
//           <span style={{ marginLeft: "auto", fontSize: 11, color: "#6366f1", fontWeight: 500 }}>
//             {savedSchemes.length} record{savedSchemes.length !== 1 ? "s" : ""}
//           </span>
//         </div>
//         <div style={{ ...S.cb, padding: 0 }}>
//           <div style={{ overflowX: "auto" }}>
//             <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
//               <thead>
//                 <tr>
//                   <th style={S.gridTh}>Code</th>
//                   <th style={S.gridTh}>Name</th>
//                   <th style={S.gridTh}>Type</th>
//                   <th style={S.gridTh}>Start Date</th>
//                   <th style={S.gridTh}>End Date</th>
//                   <th style={S.gridTh}>Status</th>
//                   <th style={S.gridTh}>Benefit</th>
//                   <th style={{ ...S.gridTh, textAlign: "center", width: 72 }}>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {savedSchemes.length === 0 ? (
//                   <tr>
//                     <td colSpan={8} style={{ textAlign: "center", padding: "2rem", color: "#9ca3af", fontSize: 13 }}>
//                       No schemes yet. Click <strong>+ Add Scheme</strong> to create one.
//                     </td>
//                   </tr>
//                 ) : (
//                   savedSchemes.map((s) => (
//                     <tr key={s.id} style={{ background: editingId === s.id ? "#f5f3ff" : undefined }}>
//                       <td style={{ ...S.gridTd, fontWeight: 500, color: "#4338ca" }}>{s.scheme_code || "—"}</td>
//                       <td style={S.gridTd}>{s.scheme_name}</td>
//                       <td style={S.gridTd}>{s.scheme_type || "—"}</td>
//                       <td style={S.gridTd}>{s.start_date || "—"}</td>
//                       <td style={S.gridTd}>{s.end_date || "—"}</td>
//                       <td style={S.gridTd}>
//                         <span style={s.status === "ACTIVE" ? S.pillActive : S.pillInactive}>
//                           {s.status === "ACTIVE" ? "Active" : "Inactive"}
//                         </span>
//                       </td>
//                       <td style={S.gridTd}>{BENEFIT_LABELS[s.rule?.benefit_type] ?? "—"}</td>
//                       <td style={{ ...S.gridTd, textAlign: "center" }}>
//                         <button style={S.iconBtnEdit} onClick={() => handleEdit(s)} aria-label="Edit scheme">✏️</button>
//                         <button style={S.iconBtnDel} onClick={() => handleDelete(s.id)} aria-label="Delete scheme">🗑</button>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default SchemeMasterPage;














// import React, { useState, useEffect, useMemo } from "react";
// import { api } from "../../lib/api";

// // ─────────────────────────────────────────────
// // Types
// // ─────────────────────────────────────────────

// interface Product {
//   id: number;
//   product: string;
//   code: string;
//   brand: string;
//   category_name: string;
// }

// interface SchemeState {
//   scheme_name: string;
//   scheme_code: string;
//   scheme_type: string;
//   priority: number;
//   start_date: string;
//   end_date: string;
//   status: string;
//   remarks: string;
// }

// interface RuleState {
//   apply_level: string;
//   benefit_type: string;
//   use_slabs: boolean;
//   min_qty: string;
//   max_qty: string;
//   min_value: string;
//   max_value: string;
//   product_id: string;
//   brand: string;
//   category_name: string;
//   buy_qty: string;
//   free_qty: string;
//   discount_percent: string;
//   flat_amount: string;
//   cashback_amount: string;
//   gift_name: string;
// }

// interface SlabRow {
//   id: number;
//   from_qty: string;
//   to_qty: string;
//   benefit_value: string;
//   description: string;
// }

// // Shape returned by GET /schemes/list
// interface SchemeListItem {
//   id: number;
//   scheme_name: string;
//   scheme_code: string;
//   scheme_type: string;
//   priority: number;
//   start_date: string;
//   end_date: string;
//   status: string;
//   remarks: string;
//   benefit_type: string;   // flattened from rule
//   apply_level: string;    // flattened from rule
//   slab_count: number;
// }

// // Shape returned by GET /schemes/{id}  (full detail)
// interface SchemeDetail {
//   scheme: SchemeState & { id: number };
//   rule: RuleState & { id: number };
//   slabs: (Omit<SlabRow, "id"> & { id: number })[];
// }

// // ─────────────────────────────────────────────
// // Constants
// // ─────────────────────────────────────────────

// const BENEFIT_LABELS: Record<string, string> = {
//   BUY_GET: "Buy Get",
//   DISCOUNT: "Discount",
//   FLAT_AMOUNT: "Flat Amt",
//   CASHBACK: "Cashback",
//   GIFT: "Gift",
// };

// const LEVEL_LABELS: Record<string, string> = {
//   PRODUCT: "Product",
//   BRAND: "Brand",
//   CATEGORY: "Category",
// };

// const BLANK_SCHEME: SchemeState = {
//   scheme_name: "",
//   scheme_code: "",
//   scheme_type: "",
//   priority: 1,
//   start_date: "",
//   end_date: "",
//   status: "ACTIVE",
//   remarks: "",
// };

// const BLANK_RULE: RuleState = {
//   apply_level: "",
//   benefit_type: "",
//   use_slabs: false,
//   min_qty: "",
//   max_qty: "",
//   min_value: "",
//   max_value: "",
//   product_id: "",
//   brand: "",
//   category_name: "",
//   buy_qty: "",
//   free_qty: "",
//   discount_percent: "",
//   flat_amount: "",
//   cashback_amount: "",
//   gift_name: "",
// };

// // ─────────────────────────────────────────────
// // Styles
// // ─────────────────────────────────────────────

// const S = {
//   page: { padding: "1.25rem", maxWidth: 980, fontFamily: "sans-serif" } as React.CSSProperties,
//   ph: { display: "flex", alignItems: "center", gap: 12, marginBottom: "1.5rem" } as React.CSSProperties,
//   phIcon: { width: 42, height: 42, background: "#4f46e5", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 22, flexShrink: 0 } as React.CSSProperties,
//   phTitle: { fontSize: 20, fontWeight: 500 } as React.CSSProperties,
//   phSub: { fontSize: 12, color: "#6b7280", marginTop: 2 } as React.CSSProperties,
//   badgeActive: { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#e0e7ff", color: "#3730a3" } as React.CSSProperties,
//   badgeInactive: { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#fee2e2", color: "#991b1b" } as React.CSSProperties,
//   card: { background: "#fff", border: "0.5px solid #e5e7eb", borderRadius: 12, marginBottom: "1rem", overflow: "hidden" } as React.CSSProperties,
//   ch: { display: "flex", alignItems: "center", gap: 10, padding: ".65rem 1.1rem", borderBottom: "0.5px solid #e5e7eb", background: "#eef2ff" } as React.CSSProperties,
//   chIcon: { width: 26, height: 26, background: "#4f46e5", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, flexShrink: 0 } as React.CSSProperties,
//   chTitle: { fontSize: 13, fontWeight: 500, color: "#3730a3", flex: 1 } as React.CSSProperties,
//   cb: { padding: "1rem" } as React.CSSProperties,
//   g2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: ".75rem" } as React.CSSProperties,
//   g3: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: ".75rem" } as React.CSSProperties,
//   g4: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: ".75rem" } as React.CSSProperties,
//   label: { display: "block", fontSize: 11, fontWeight: 500, color: "#4338ca", marginBottom: 3, letterSpacing: ".04em", textTransform: "uppercase" as const },
//   input: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #c7d2fe", borderRadius: 7, outline: "none", background: "#fff", boxSizing: "border-box" as const } as React.CSSProperties,
//   inputErr: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #fca5a5", borderRadius: 7, outline: "none", background: "#fff", boxSizing: "border-box" as const } as React.CSSProperties,
//   select: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #c7d2fe", borderRadius: 7, outline: "none", background: "#fff", boxSizing: "border-box" as const } as React.CSSProperties,
//   selectErr: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #fca5a5", borderRadius: 7, outline: "none", background: "#fff", boxSizing: "border-box" as const } as React.CSSProperties,
//   selectDisabled: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #e5e7eb", borderRadius: 7, outline: "none", background: "#f9fafb", color: "#9ca3af", boxSizing: "border-box" as const } as React.CSSProperties,
//   textarea: { width: "100%", padding: "6px 9px", fontSize: 13, border: "1px solid #c7d2fe", borderRadius: 7, outline: "none", resize: "vertical" as const, minHeight: 64, background: "#fff", boxSizing: "border-box" as const },
//   errText: { fontSize: 10, color: "#dc2626", marginTop: 3 },
//   sep: { height: 0.5, background: "#e5e7eb", margin: ".85rem 0" } as React.CSSProperties,
//   secLabel: { fontSize: 11, fontWeight: 500, color: "#6366f1", textTransform: "uppercase" as const, letterSpacing: ".06em", marginBottom: ".6rem" },
//   cond: { background: "#eef2ff", border: "1px solid #c7d2fe", borderRadius: 9, padding: ".8rem", marginTop: ".7rem" } as React.CSSProperties,
//   condTitle: { fontSize: 11, fontWeight: 500, color: "#4338ca", textTransform: "uppercase" as const, letterSpacing: ".04em", marginBottom: ".6rem" },
//   loadingNote: { fontSize: 11, color: "#6366f1", marginTop: 4, display: "flex", alignItems: "center", gap: 4 } as React.CSSProperties,
//   slabTh: { background: "#eef2ff", color: "#3730a3", fontWeight: 500, fontSize: 11, padding: "6px 9px", textAlign: "left" as const, borderBottom: "1px solid #c7d2fe", textTransform: "uppercase" as const, letterSpacing: ".04em", whiteSpace: "nowrap" as const },
//   slabTd: { padding: "4px 5px", borderBottom: "0.5px solid #e5e7eb", verticalAlign: "middle" as const },
//   slabInput: { width: "100%", padding: "4px 7px", fontSize: 12, border: "1px solid #c7d2fe", borderRadius: 6, outline: "none", background: "#fff", boxSizing: "border-box" as const } as React.CSSProperties,
//   addBtn: { display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 12px", background: "#eef2ff", color: "#4338ca", border: "1px solid #c7d2fe", borderRadius: 7, fontSize: 12, fontWeight: 500, cursor: "pointer", marginTop: ".65rem" } as React.CSSProperties,
//   delBtn: { background: "none", border: "none", color: "#dc2626", cursor: "pointer", padding: "3px 5px", borderRadius: 5, fontSize: 15, lineHeight: 1 } as React.CSSProperties,
//   emptyCell: { textAlign: "center" as const, padding: "1.2rem", color: "#9ca3af", fontSize: 12 },
//   statRow: { display: "flex", gap: ".6rem", marginBottom: ".75rem", flexWrap: "wrap" as const },
//   statCard: { background: "#eef2ff", borderRadius: 7, padding: ".5rem .8rem", flex: 1, minWidth: 90 } as React.CSSProperties,
//   statLabel: { fontSize: 10, color: "#4338ca", textTransform: "uppercase" as const, letterSpacing: ".04em", marginBottom: 1 },
//   statVal: { fontSize: 16, fontWeight: 500, color: "#3730a3" } as React.CSSProperties,
//   footer: { display: "flex", gap: ".65rem", paddingTop: ".15rem", flexWrap: "wrap" as const },
//   btnPrimary: { display: "inline-flex", alignItems: "center", gap: 5, padding: "7px 16px", background: "#4f46e5", color: "#fff", border: "none", borderRadius: 7, fontSize: 13, fontWeight: 500, cursor: "pointer" } as React.CSSProperties,
//   btnPrimaryDisabled: { display: "inline-flex", alignItems: "center", gap: 5, padding: "7px 16px", background: "#a5b4fc", color: "#fff", border: "none", borderRadius: 7, fontSize: 13, fontWeight: 500, cursor: "not-allowed" } as React.CSSProperties,
//   btnSecondary: { display: "inline-flex", alignItems: "center", gap: 5, padding: "7px 16px", background: "transparent", color: "#4f46e5", border: "1px solid #c7d2fe", borderRadius: 7, fontSize: 13, fontWeight: 500, cursor: "pointer" } as React.CSSProperties,
//   gridTh: { background: "#eef2ff", color: "#3730a3", fontWeight: 500, fontSize: 11, padding: "7px 10px", textAlign: "left" as const, borderBottom: "1px solid #c7d2fe", textTransform: "uppercase" as const, letterSpacing: ".04em", whiteSpace: "nowrap" as const },
//   gridTd: { padding: "8px 10px", borderBottom: "0.5px solid #e5e7eb", fontSize: 12, verticalAlign: "middle" as const },
//   pillActive: { display: "inline-flex", alignItems: "center", gap: 3, padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#e0e7ff", color: "#3730a3" } as React.CSSProperties,
//   pillInactive: { display: "inline-flex", alignItems: "center", gap: 3, padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#fee2e2", color: "#991b1b" } as React.CSSProperties,
//   iconBtnEdit: { background: "none", border: "none", color: "#4f46e5", cursor: "pointer", padding: "4px 6px", borderRadius: 5, fontSize: 15, lineHeight: 1 } as React.CSSProperties,
//   iconBtnDel: { background: "none", border: "none", color: "#dc2626", cursor: "pointer", padding: "4px 6px", borderRadius: 5, fontSize: 15, lineHeight: 1 } as React.CSSProperties,
//   editBanner: { display: "flex", alignItems: "center", gap: 8, background: "#fffbeb", border: "1px solid #fcd34d", borderRadius: 8, padding: ".6rem 1rem", marginBottom: ".75rem", fontSize: 12, color: "#92400e" } as React.CSSProperties,
//   toast: (type: string): React.CSSProperties => ({
//     position: "fixed", top: 16, right: 16, zIndex: 9999,
//     padding: "9px 16px", borderRadius: 8, fontSize: 12, fontWeight: 500,
//     background: type === "success" ? "#e0e7ff" : type === "error" ? "#fee2e2" : "#e0f2fe",
//     color: type === "success" ? "#3730a3" : type === "error" ? "#991b1b" : "#075985",
//     border: `1px solid ${type === "success" ? "#c7d2fe" : type === "error" ? "#fca5a5" : "#bae6fd"}`,
//     boxShadow: "0 4px 12px rgba(0,0,0,.08)",
//   }),
// };

// // ─────────────────────────────────────────────
// // Validation
// // ─────────────────────────────────────────────

// interface FormErrors {
//   scheme_name?: string;
//   scheme_type?: string;
//   apply_level?: string;
//   benefit_type?: string;
//   date?: string;
// }

// function validate(scheme: SchemeState, rule: RuleState): FormErrors {
//   const e: FormErrors = {};
//   if (!scheme.scheme_name.trim()) e.scheme_name = "Scheme name is required";
//   if (!scheme.scheme_type) e.scheme_type = "Scheme type is required";
//   if (!rule.apply_level) e.apply_level = "Apply level is required";
//   if (!rule.benefit_type) e.benefit_type = "Benefit type is required";
//   if (scheme.start_date && scheme.end_date && scheme.start_date > scheme.end_date)
//     e.date = "End date must be on or after start date";
//   return e;
// }

// // ─────────────────────────────────────────────
// // Component
// // ─────────────────────────────────────────────

// const SchemeMasterPage: React.FC = () => {

//   // ── UI state ──────────────────────────────────
//   const [showForm, setShowForm] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);
//   const [errors, setErrors] = useState<FormErrors>({});

//   // ── Form state ────────────────────────────────
//   const [scheme, setScheme] = useState<SchemeState>(BLANK_SCHEME);
//   const [rule, setRule] = useState<RuleState>(BLANK_RULE);
//   const [slabs, setSlabs] = useState<SlabRow[]>([]);
//   const [slabCounter, setSlabCounter] = useState(1);

//   // ── Grid state ────────────────────────────────
//   const [schemeList, setSchemeList] = useState<SchemeListItem[]>([]);
//   const [listLoading, setListLoading] = useState(false);

//   // ── Products state ────────────────────────────
//   const [products, setProducts] = useState<Product[]>([]);
//   const [productsLoading, setProductsLoading] = useState(false);
//   const [productsError, setProductsError] = useState<string | null>(null);

//   // ─────────────────────────────────────────────
//   // API calls
//   // ─────────────────────────────────────────────

//   const fetchProducts = async () => {
//     setProductsLoading(true);
//     setProductsError(null);
//     try {
//       const res = await api.get("/products/");
//       setProducts(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error(err);
//       setProductsError("Could not load products.");
//     } finally {
//       setProductsLoading(false);
//     }
//   };

//   // GET /schemes/list  — flat list for grid
//   // Falls back to GET /schemes/ if /list endpoint not yet created
//   const fetchSchemes = async () => {
//     setListLoading(true);
//     try {
//       const res = await api.get("/schemes/list");
//       setSchemeList(Array.isArray(res.data) ? res.data : []);
//     } catch {
//       // fallback: plain list
//       try {
//         const res2 = await api.get("/schemes/");
//         setSchemeList(Array.isArray(res2.data) ? res2.data : []);
//       } catch (err) {
//         console.error("fetchSchemes failed", err);
//       }
//     } finally {
//       setListLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//     fetchSchemes();
//   }, []);

//   // ─────────────────────────────────────────────
//   // Derived
//   // ─────────────────────────────────────────────

//   const brands = useMemo(
//     () => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(),
//     [products]
//   );

//   const categories = useMemo(
//     () => [...new Set(products.map((p) => p.category_name).filter(Boolean))].sort(),
//     [products]
//   );

//   // ─────────────────────────────────────────────
//   // Helpers
//   // ─────────────────────────────────────────────

//   const setS = (f: keyof SchemeState, v: string | number) => {
//     setScheme((p) => ({ ...p, [f]: v }));
//     setErrors((e) => ({ ...e, [f]: undefined, date: undefined }));
//   };

//   const setR = (f: keyof RuleState, v: string | boolean) => {
//     setRule((p) => ({ ...p, [f]: v }));
//     setErrors((e) => ({ ...e, [f]: undefined }));
//   };

//   const handleApplyLevelChange = (level: string) => {
//     setRule((p) => ({ ...p, apply_level: level, product_id: "", brand: "", category_name: "" }));
//     setErrors((e) => ({ ...e, apply_level: undefined }));
//   };

//   const getBenefitLabel = () =>
//     ({ BUY_GET: "Free Qty", DISCOUNT: "Discount %", FLAT_AMOUNT: "Flat Amt (₹)", CASHBACK: "Cashback (₹)", GIFT: "Gift Name" }
//     [rule.benefit_type] ?? "Benefit Value");

//   const showToast = (msg: string, type = "success") => {
//     setToast({ msg, type });
//     setTimeout(() => setToast(null), 3000);
//   };

//   // ─────────────────────────────────────────────
//   // Slabs
//   // ─────────────────────────────────────────────

//   const addSlab = () => {
//     setSlabs((p) => [...p, { id: slabCounter, from_qty: "", to_qty: "", benefit_value: "", description: "" }]);
//     setSlabCounter((n) => n + 1);
//   };
//   const delSlab = (id: number) => setSlabs((p) => p.filter((s) => s.id !== id));
//   const updSlab = (id: number, field: keyof SlabRow, val: string) =>
//     setSlabs((p) => p.map((s) => (s.id === id ? { ...s, [field]: val } : s)));

//   // ─────────────────────────────────────────────
//   // Save  (POST /schemes/save  or  PUT /schemes/{id}/update)
//   // ─────────────────────────────────────────────

//   const handleSave = async () => {
//     const errs = validate(scheme, rule);
//     if (Object.keys(errs).length) {
//       setErrors(errs);
//       showToast("Please fix the errors before saving.", "error");
//       return;
//     }

//     setSaving(true);
//     try {
//       const payload = {
//         scheme: { ...scheme },
//         rule: { ...rule },
//         slabs: slabs.map(({ id: _id, ...rest }) => rest),
//       };

//       if (editingId !== null) {
//         // UPDATE
//         await api.put(`/schemes/${editingId}/update`, payload);
//         showToast(`Scheme "${scheme.scheme_name}" updated!`);
//       } else {
//         // CREATE
//         await api.post("/schemes/save", payload);
//         showToast(`Scheme "${scheme.scheme_name}" saved!`);
//       }

//       await fetchSchemes();
//       handleCloseForm();
//     } catch (err: unknown) {
//       console.error(err);
//       const msg =
//         (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
//         "Save failed. Please try again.";
//       showToast(msg, "error");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ─────────────────────────────────────────────
//   // Edit  (GET /schemes/{id})
//   // ─────────────────────────────────────────────

//   const handleEdit = async (id: number) => {
//     try {
//       const res = await api.get<SchemeDetail>(`/schemes/${id}`);
//       const { scheme: s, rule: r, slabs: sl } = res.data;

//       setScheme({
//         scheme_name: s.scheme_name,
//         scheme_code: s.scheme_code,
//         scheme_type: s.scheme_type,
//         priority: s.priority,
//         start_date: s.start_date ?? "",
//         end_date: s.end_date ?? "",
//         status: s.status,
//         remarks: s.remarks ?? "",
//       });

//       setRule({
//         apply_level: r.apply_level ?? "",
//         benefit_type: r.benefit_type ?? "",
//         use_slabs: r.use_slabs ?? false,
//         min_qty: r.min_qty ?? "",
//         max_qty: r.max_qty ?? "",
//         min_value: r.min_value ?? "",
//         max_value: r.max_value ?? "",
//         product_id: r.product_id ? String(r.product_id) : "",
//         brand: r.brand ?? "",
//         category_name: r.category_name ?? "",
//         buy_qty: r.buy_qty ?? "",
//         free_qty: r.free_qty ?? "",
//         discount_percent: r.discount_percent ?? "",
//         flat_amount: r.flat_amount ?? "",
//         cashback_amount: r.cashback_amount ?? "",
//         gift_name: r.gift_name ?? "",
//       });

//       const restored = (sl ?? []).map((row, i) => ({
//         id: i + 1,
//         from_qty: String(row.from_qty ?? ""),
//         to_qty: String(row.to_qty ?? ""),
//         benefit_value: String(row.benefit_value ?? ""),
//         description: row.description ?? "",
//       }));
//       setSlabs(restored);
//       setSlabCounter(restored.length + 1);
//       setEditingId(id);
//       setErrors({});
//       setShowForm(true);
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     } catch (err) {
//       console.error(err);
//       showToast("Could not load scheme details.", "error");
//     }
//   };

//   // ─────────────────────────────────────────────
//   // Delete  (DELETE /schemes/{id})
//   // ─────────────────────────────────────────────

//   const handleDelete = async (id: number) => {
//     const s = schemeList.find((x) => x.id === id);
//     if (!s || !window.confirm(`Delete scheme "${s.scheme_name}"?`)) return;
//     try {
//       await api.delete(`/schemes/${id}`);
//       showToast("Scheme deleted.");
//       if (editingId === id) handleCloseForm();
//       await fetchSchemes();
//     } catch (err) {
//       console.error(err);
//       showToast("Delete failed.", "error");
//     }
//   };

//   // ─────────────────────────────────────────────
//   // Form open / close / reset
//   // ─────────────────────────────────────────────

//   const handleOpenForm = () => {
//     handleReset();
//     setShowForm(true);
//     setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
//   };

//   const handleCloseForm = () => {
//     setShowForm(false);
//     setEditingId(null);
//     handleReset();
//   };

//   const handleReset = () => {
//     setScheme(BLANK_SCHEME);
//     setRule(BLANK_RULE);
//     setSlabs([]);
//     setSlabCounter(1);
//     setErrors({});
//   };

//   const showSlabs = rule.use_slabs && !!rule.benefit_type;

//   // ─────────────────────────────────────────────
//   // Apply-level target section
//   // ─────────────────────────────────────────────

//   const renderApplyLevelTarget = () => {
//     if (!rule.apply_level) return null;
//     return (
//       <div style={S.cond}>
//         <div style={S.condTitle}>{LEVEL_LABELS[rule.apply_level]} Target</div>

//         {rule.apply_level === "PRODUCT" && (
//           <div>
//             <label style={S.label}>Product</label>
//             {productsLoading
//               ? <select style={S.selectDisabled} disabled><option>Loading…</option></select>
//               : productsError
//                 ? <input style={S.input} type="text" value={rule.product_id}
//                     placeholder="Enter product ID manually"
//                     onChange={(e) => setR("product_id", e.target.value)} />
//                 : (
//                   <select style={S.select} value={rule.product_id}
//                     onChange={(e) => setR("product_id", e.target.value)}>
//                     <option value="">Select product</option>
//                     {products.map((p) => (
//                       <option key={p.id} value={String(p.id)}>
//                         {p.code} - {p.product}
//                       </option>
//                     ))}
//                   </select>
//                 )
//             }
//           </div>
//         )}

//         {rule.apply_level === "BRAND" && (
//           <div>
//             <label style={S.label}>Brand</label>
//             {productsLoading
//               ? <select style={S.selectDisabled} disabled><option>Loading…</option></select>
//               : (productsError || brands.length === 0)
//                 ? <input style={S.input} type="text" value={rule.brand}
//                     placeholder="Enter brand name"
//                     onChange={(e) => setR("brand", e.target.value)} />
//                 : (
//                   <select style={S.select} value={rule.brand}
//                     onChange={(e) => setR("brand", e.target.value)}>
//                     <option value="">Select brand</option>
//                     {brands.map((b) => <option key={b} value={b}>{b}</option>)}
//                   </select>
//                 )
//             }
//           </div>
//         )}

//         {rule.apply_level === "CATEGORY" && (
//           <div>
//             <label style={S.label}>Category</label>
//             {productsLoading
//               ? <select style={S.selectDisabled} disabled><option>Loading…</option></select>
//               : (productsError || categories.length === 0)
//                 ? <input style={S.input} type="text" value={rule.category_name}
//                     placeholder="Enter category name"
//                     onChange={(e) => setR("category_name", e.target.value)} />
//                 : (
//                   <select style={S.select} value={rule.category_name}
//                     onChange={(e) => setR("category_name", e.target.value)}>
//                     <option value="">Select category</option>
//                     {categories.map((c) => <option key={c} value={c}>{c}</option>)}
//                   </select>
//                 )
//             }
//           </div>
//         )}
//       </div>
//     );
//   };

//   // ─────────────────────────────────────────────
//   // Render
//   // ─────────────────────────────────────────────

//   return (
//     <div style={S.page}>

//       {/* Toast */}
//       {toast && <div style={S.toast(toast.type)}>{toast.msg}</div>}

//       {/* Page Header */}
//       <div style={S.ph}>
//         <div style={S.phIcon}>🏷</div>
//         <div style={{ flex: 1 }}>
//           <div style={S.phTitle}>Scheme Master</div>
//           <div style={S.phSub}>Create and configure promotional schemes</div>
//         </div>
//         {!showForm
//           ? <button style={S.btnPrimary} onClick={handleOpenForm}>+ Add Scheme</button>
//           : <button style={S.btnSecondary} onClick={handleCloseForm}>✕ Cancel</button>
//         }
//       </div>

//       {/* ══════════ FORM ══════════ */}
//       {showForm && (
//         <>
//           {editingId !== null && (
//             <div style={S.editBanner}>
//               ✏️ <span>Editing: <strong>{scheme.scheme_name}</strong>{scheme.scheme_code ? ` (${scheme.scheme_code})` : ""}</span>
//             </div>
//           )}

//           {/* Date range error */}
//           {errors.date && (
//             <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: 8, padding: ".5rem 1rem", marginBottom: ".75rem", fontSize: 12, color: "#991b1b" }}>
//               ⚠ {errors.date}
//             </div>
//           )}

//           {/* ── SCHEME DETAILS ── */}
//           <div style={S.card}>
//             <div style={S.ch}>
//               <div style={S.chIcon}>📋</div>
//               <span style={S.chTitle}>Scheme Details</span>
//               <span style={scheme.status === "ACTIVE" ? S.badgeActive : S.badgeInactive}>
//                 ● {scheme.status === "ACTIVE" ? "Active" : "Inactive"}
//               </span>
//             </div>
//             <div style={S.cb}>
//               <div style={S.g3}>
//                 <div>
//                   <label style={S.label}>Scheme Name *</label>
//                   <input
//                     style={errors.scheme_name ? S.inputErr : S.input}
//                     type="text" value={scheme.scheme_name}
//                     placeholder="e.g. Summer Sale 2025"
//                     onChange={(e) => setS("scheme_name", e.target.value)}
//                   />
//                   {errors.scheme_name && <div style={S.errText}>{errors.scheme_name}</div>}
//                 </div>
//                 <div>
//                   <label style={S.label}>Scheme Code</label>
//                   <input style={S.input} type="text" value={scheme.scheme_code}
//                     placeholder="e.g. SCH-001"
//                     onChange={(e) => setS("scheme_code", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Scheme Type *</label>
//                   <select
//                     style={errors.scheme_type ? S.selectErr : S.select}
//                     value={scheme.scheme_type}
//                     onChange={(e) => setS("scheme_type", e.target.value)}
//                   >
//                     <option value="">Select type</option>
//                     <option value="QTY">Quantity</option>
//                     <option value="VALUE">Value</option>
//                   </select>
//                   {errors.scheme_type && <div style={S.errText}>{errors.scheme_type}</div>}
//                 </div>
//               </div>

//               <div style={{ ...S.g4, marginTop: ".75rem" }}>
//                 <div>
//                   <label style={S.label}>Priority</label>
//                   <input style={S.input} type="number" value={scheme.priority} min={1}
//                     onChange={(e) => setS("priority", Number(e.target.value))} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Start Date</label>
//                   <input style={S.input} type="date" value={scheme.start_date}
//                     onChange={(e) => setS("start_date", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>End Date</label>
//                   <input style={S.input} type="date" value={scheme.end_date}
//                     onChange={(e) => setS("end_date", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Status</label>
//                   <select style={S.select} value={scheme.status}
//                     onChange={(e) => setS("status", e.target.value)}>
//                     <option value="ACTIVE">Active</option>
//                     <option value="INACTIVE">Inactive</option>
//                   </select>
//                 </div>
//               </div>

//               <div style={{ marginTop: ".75rem" }}>
//                 <label style={S.label}>Remarks</label>
//                 <textarea style={S.textarea} value={scheme.remarks}
//                   placeholder="Optional notes..."
//                   onChange={(e) => setS("remarks", e.target.value)} />
//               </div>
//             </div>
//           </div>

//           {/* ── RULE CONFIGURATION ── */}
//           <div style={S.card}>
//             <div style={S.ch}>
//               <div style={S.chIcon}>⚙</div>
//               <span style={S.chTitle}>Rule Configuration</span>
//             </div>
//             <div style={S.cb}>
//               <div style={S.g3}>
//                 <div>
//                   <label style={S.label}>Apply Level *</label>
//                   <select
//                     style={errors.apply_level ? S.selectErr : S.select}
//                     value={rule.apply_level}
//                     onChange={(e) => handleApplyLevelChange(e.target.value)}
//                   >
//                     <option value="">Select level</option>
//                     <option value="PRODUCT">Product</option>
//                     <option value="BRAND">Brand</option>
//                     <option value="CATEGORY">Category</option>
//                   </select>
//                   {errors.apply_level && <div style={S.errText}>{errors.apply_level}</div>}
//                 </div>
//                 <div>
//                   <label style={S.label}>Benefit Type *</label>
//                   <select
//                     style={errors.benefit_type ? S.selectErr : S.select}
//                     value={rule.benefit_type}
//                     onChange={(e) => setR("benefit_type", e.target.value)}
//                   >
//                     <option value="">Select benefit</option>
//                     <option value="BUY_GET">Buy Get</option>
//                     <option value="DISCOUNT">Discount %</option>
//                     <option value="FLAT_AMOUNT">Flat Amount</option>
//                     <option value="CASHBACK">Cashback</option>
//                     <option value="GIFT">Gift</option>
//                   </select>
//                   {errors.benefit_type && <div style={S.errText}>{errors.benefit_type}</div>}
//                 </div>
//                 <div>
//                   <label style={S.label}>Use Slabs</label>
//                   <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0" }}>
//                     <button
//                       style={{ width: 36, height: 20, background: rule.use_slabs ? "#4f46e5" : "#c7d2fe", borderRadius: 20, cursor: "pointer", position: "relative", border: "none", flexShrink: 0 }}
//                       onClick={() => setR("use_slabs", !rule.use_slabs)}
//                       aria-pressed={rule.use_slabs}
//                       aria-label="Toggle use slabs"
//                     >
//                       <span style={{ position: "absolute", top: 3, left: rule.use_slabs ? 19 : 3, width: 14, height: 14, background: "#fff", borderRadius: "50%", transition: "left .2s" }} />
//                     </button>
//                     <span style={{ fontSize: 13, color: "#6b7280" }}>{rule.use_slabs ? "Yes" : "No"}</span>
//                   </div>
//                 </div>
//               </div>

//               <div style={S.sep} />
//               <div style={S.secLabel}>Quantity &amp; Value Limits</div>
//               <div style={S.g4}>
//                 <div>
//                   <label style={S.label}>Min Qty</label>
//                   <input style={S.input} type="number" value={rule.min_qty} placeholder="e.g. 1" min={0}
//                     onChange={(e) => setR("min_qty", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Max Qty</label>
//                   <input style={S.input} type="number" value={rule.max_qty} placeholder="e.g. 100" min={0}
//                     onChange={(e) => setR("max_qty", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Min Value (₹)</label>
//                   <input style={S.input} type="number" value={rule.min_value} placeholder="e.g. 500" min={0}
//                     onChange={(e) => setR("min_value", e.target.value)} />
//                 </div>
//                 <div>
//                   <label style={S.label}>Max Value (₹)</label>
//                   <input style={S.input} type="number" value={rule.max_value} placeholder="e.g. 5000" min={0}
//                     onChange={(e) => setR("max_value", e.target.value)} />
//                 </div>
//               </div>

//               {renderApplyLevelTarget()}

//               {rule.benefit_type && (
//                 <div style={{ ...S.cond, marginTop: ".7rem" }}>
//                   <div style={S.condTitle}>{BENEFIT_LABELS[rule.benefit_type]} Details</div>
//                   <div style={S.g2}>
//                     {rule.benefit_type === "BUY_GET" && (<>
//                       <div><label style={S.label}>Buy Qty</label><input style={S.input} type="number" value={rule.buy_qty} placeholder="e.g. 3" onChange={(e) => setR("buy_qty", e.target.value)} /></div>
//                       <div><label style={S.label}>Free Qty</label><input style={S.input} type="number" value={rule.free_qty} placeholder="e.g. 1" onChange={(e) => setR("free_qty", e.target.value)} /></div>
//                     </>)}
//                     {rule.benefit_type === "DISCOUNT" && (
//                       <div><label style={S.label}>Discount %</label><input style={S.input} type="number" value={rule.discount_percent} placeholder="e.g. 10" onChange={(e) => setR("discount_percent", e.target.value)} /></div>
//                     )}
//                     {rule.benefit_type === "FLAT_AMOUNT" && (
//                       <div><label style={S.label}>Flat Amount (₹)</label><input style={S.input} type="number" value={rule.flat_amount} placeholder="e.g. 50" onChange={(e) => setR("flat_amount", e.target.value)} /></div>
//                     )}
//                     {rule.benefit_type === "CASHBACK" && (
//                       <div><label style={S.label}>Cashback (₹)</label><input style={S.input} type="number" value={rule.cashback_amount} placeholder="e.g. 25" onChange={(e) => setR("cashback_amount", e.target.value)} /></div>
//                     )}
//                     {rule.benefit_type === "GIFT" && (
//                       <div><label style={S.label}>Gift Name</label><input style={S.input} type="text" value={rule.gift_name} placeholder="e.g. Water Bottle" onChange={(e) => setR("gift_name", e.target.value)} /></div>
//                     )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* ── SLAB CONFIGURATION ── */}
//           <div style={S.card}>
//             <div style={S.ch}>
//               <div style={S.chIcon}>📊</div>
//               <span style={S.chTitle}>Slab Configuration</span>
//             </div>
//             <div style={S.cb}>
//               {showSlabs && slabs.length > 0 && (
//                 <div style={S.statRow}>
//                   <div style={S.statCard}><div style={S.statLabel}>Slabs</div><div style={S.statVal}>{slabs.length}</div></div>
//                   <div style={S.statCard}><div style={S.statLabel}>Benefit</div><div style={S.statVal}>{BENEFIT_LABELS[rule.benefit_type] ?? "—"}</div></div>
//                   <div style={S.statCard}><div style={S.statLabel}>Level</div><div style={S.statVal}>{LEVEL_LABELS[rule.apply_level] ?? "—"}</div></div>
//                 </div>
//               )}
//               <div style={{ overflowX: "auto" }}>
//                 <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, minWidth: 480 }}>
//                   <thead>
//                     <tr>
//                       <th style={{ ...S.slabTh, width: 32 }}>#</th>
//                       <th style={S.slabTh}>From Qty</th>
//                       <th style={S.slabTh}>To Qty</th>
//                       <th style={S.slabTh}>{getBenefitLabel()}</th>
//                       <th style={S.slabTh}>Description</th>
//                       <th style={{ ...S.slabTh, width: 36 }}></th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {!showSlabs ? (
//                       <tr><td colSpan={6} style={S.emptyCell}>
//                         {!rule.use_slabs ? 'Enable "Use Slabs" to configure slabs' : "Select a Benefit Type first"}
//                       </td></tr>
//                     ) : slabs.length === 0 ? (
//                       <tr><td colSpan={6} style={S.emptyCell}>Click "Add slab row" to define your first slab</td></tr>
//                     ) : (
//                       slabs.map((slab, idx) => (
//                         <tr key={slab.id}>
//                           <td style={{ ...S.slabTd, textAlign: "center", color: "#9ca3af", fontWeight: 500 }}>{idx + 1}</td>
//                           <td style={S.slabTd}><input style={S.slabInput} type="number" value={slab.from_qty} placeholder="1" onChange={(e) => updSlab(slab.id, "from_qty", e.target.value)} /></td>
//                           <td style={S.slabTd}><input style={S.slabInput} type="number" value={slab.to_qty} placeholder="50" onChange={(e) => updSlab(slab.id, "to_qty", e.target.value)} /></td>
//                           <td style={S.slabTd}><input style={S.slabInput} type={rule.benefit_type === "GIFT" ? "text" : "number"} value={slab.benefit_value} placeholder={getBenefitLabel()} onChange={(e) => updSlab(slab.id, "benefit_value", e.target.value)} /></td>
//                           <td style={S.slabTd}><input style={S.slabInput} type="text" value={slab.description} placeholder="Optional note" onChange={(e) => updSlab(slab.id, "description", e.target.value)} /></td>
//                           <td style={S.slabTd}><button style={S.delBtn} onClick={() => delSlab(slab.id)} aria-label="Delete slab">🗑</button></td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//               {showSlabs && <button style={S.addBtn} onClick={addSlab}>+ Add slab row</button>}
//             </div>
//           </div>

//           {/* ── FOOTER ACTIONS ── */}
//           <div style={S.footer}>
//             <button
//               style={saving ? S.btnPrimaryDisabled : S.btnPrimary}
//               onClick={handleSave}
//               disabled={saving}
//             >
//               {saving
//                 ? "⏳ Saving…"
//                 : editingId !== null ? "💾 Update Scheme" : "💾 Save Scheme"
//               }
//             </button>
//             <button style={S.btnSecondary} onClick={handleCloseForm} disabled={saving}>
//               ✕ Cancel
//             </button>
//           </div>
//         </>
//       )}

//       {/* ══════════ EXISTING SCHEMES GRID ══════════ */}
//       <div style={{ ...S.card, marginTop: showForm ? "1.5rem" : 0 }}>
//         <div style={S.ch}>
//           <div style={S.chIcon}>📋</div>
//           <span style={S.chTitle}>Existing Schemes</span>
//           <span style={{ marginLeft: "auto", fontSize: 11, color: "#6366f1", fontWeight: 500 }}>
//             {listLoading ? "Loading…" : `${schemeList.length} record${schemeList.length !== 1 ? "s" : ""}`}
//           </span>
//         </div>
//         <div style={{ ...S.cb, padding: 0 }}>
//           <div style={{ overflowX: "auto" }}>
//             <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
//               <thead>
//                 <tr>
//                   <th style={S.gridTh}>Code</th>
//                   <th style={S.gridTh}>Name</th>
//                   <th style={S.gridTh}>Type</th>
//                   <th style={S.gridTh}>Start Date</th>
//                   <th style={S.gridTh}>End Date</th>
//                   <th style={S.gridTh}>Status</th>
//                   <th style={S.gridTh}>Benefit</th>
//                   <th style={{ ...S.gridTh, textAlign: "center", width: 72 }}>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {listLoading ? (
//                   <tr>
//                     <td colSpan={8} style={{ textAlign: "center", padding: "2rem", color: "#9ca3af", fontSize: 13 }}>
//                       Loading schemes…
//                     </td>
//                   </tr>
//                 ) : schemeList.length === 0 ? (
//                   <tr>
//                     <td colSpan={8} style={{ textAlign: "center", padding: "2rem", color: "#9ca3af", fontSize: 13 }}>
//                       No schemes yet. Click <strong>+ Add Scheme</strong> to create one.
//                     </td>
//                   </tr>
//                 ) : (
//                   schemeList.map((s) => (
//                     <tr key={s.id} style={{ background: editingId === s.id ? "#f5f3ff" : undefined }}>
//                       <td style={{ ...S.gridTd, fontWeight: 500, color: "#4338ca" }}>{s.scheme_code || "—"}</td>
//                       <td style={S.gridTd}>{s.scheme_name}</td>
//                       <td style={S.gridTd}>{s.scheme_type || "—"}</td>
//                       <td style={S.gridTd}>{s.start_date || "—"}</td>
//                       <td style={S.gridTd}>{s.end_date || "—"}</td>
//                       <td style={S.gridTd}>
//                         <span style={s.status === "ACTIVE" ? S.pillActive : S.pillInactive}>
//                           {s.status === "ACTIVE" ? "Active" : "Inactive"}
//                         </span>
//                       </td>
//                       <td style={S.gridTd}>{BENEFIT_LABELS[s.benefit_type] ?? "—"}</td>
//                       <td style={{ ...S.gridTd, textAlign: "center" }}>
//                         <button style={S.iconBtnEdit} onClick={() => handleEdit(s.id)} aria-label="Edit">✏️</button>
//                         <button style={S.iconBtnDel} onClick={() => handleDelete(s.id)} aria-label="Delete">🗑</button>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default SchemeMasterPage;








// "use client"

// import React, { useEffect, useMemo, useState } from "react"
// import { api } from "../../lib/api"
// import {
//   Plus,
//   Pencil,
//   Trash2,
//   Search,
//   X,
//   Save,
//   Loader2,
//   CheckCircle2,
//   AlertCircle,
//   Info,
//   Tag,
//   Settings2,
//   Layers,
//   ClipboardList,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react"

// /* ───────────────────────────────────────────── */
// /* Types                                          */
// /* ───────────────────────────────────────────── */

// interface Product {
//   id: number
//   product: string
//   code: string
//   brand: string
//   category_name: string
// }

// interface SchemeState {
//   scheme_name: string
//   scheme_code: string
//   scheme_type: string
//   priority: number
//   start_date: string
//   end_date: string
//   status: string
//   remarks: string
// }

// interface RuleState {
//   apply_level: string
//   benefit_type: string
//   use_slabs: boolean
//   min_qty: string
//   max_qty: string
//   min_value: string
//   max_value: string
//   product_id: string
//   brand: string
//   category_name: string
//   buy_qty: string
//   free_qty: string
//   discount_percent: string
//   flat_amount: string
//   cashback_amount: string
//   gift_name: string
// }

// interface SlabRow {
//   id: number
//   from_qty: string
//   to_qty: string
//   benefit_value: string
//   description: string
// }

// // Shape returned by GET /schemes/list
// interface SchemeListItem {
//   id: number
//   scheme_name: string
//   scheme_code: string
//   scheme_type: string
//   priority: number
//   start_date: string
//   end_date: string
//   status: string
//   remarks: string
//   benefit_type: string // flattened from rule
//   apply_level: string // flattened from rule
//   slab_count: number
// }

// // Shape returned by GET /schemes/{id}  (full detail)
// interface SchemeDetail {
//   scheme: SchemeState & { id: number }
//   rule: RuleState & { id: number }
//   slabs: (Omit<SlabRow, "id"> & { id: number })[]
// }

// interface FormErrors {
//   scheme_name?: string
//   scheme_type?: string
//   apply_level?: string
//   benefit_type?: string
//   date?: string
// }

// /* ───────────────────────────────────────────── */
// /* Constants                                      */
// /* ───────────────────────────────────────────── */

// const BENEFIT_LABELS: Record<string, string> = {
//   BUY_GET: "Buy Get",
//   DISCOUNT: "Discount",
//   FLAT_AMOUNT: "Flat Amt",
//   CASHBACK: "Cashback",
//   GIFT: "Gift",
// }


// const LEVEL_LABELS = {
//   PRODUCT: "Product",
//   BRAND: "Brand",
//   CATEGORY: "Category",
//   INVOICE_VALUE: "Invoice Value",
// }

// const BLANK_SCHEME: SchemeState = {
//   scheme_name: "",
//   scheme_code: "",
//   scheme_type: "",
//   priority: 1,
//   start_date: "",
//   end_date: "",
//   status: "ACTIVE",
//   remarks: "",
// }

// const BLANK_RULE: RuleState = {
//   apply_level: "",
//   benefit_type: "",
//   use_slabs: false,
//   min_qty: "",
//   max_qty: "",
//   min_value: "",
//   max_value: "",
//   product_id: "",
//   brand: "",
//   category_name: "",
//   buy_qty: "",
//   free_qty: "",
//   discount_percent: "",
//   flat_amount: "",
//   cashback_amount: "",
//   gift_name: "",
// }

// const PAGE_SIZE = 10

// /* ───────────────────────────────────────────── */
// /* Validation                                     */
// /* ───────────────────────────────────────────── */

// function validate(scheme: SchemeState, rule: RuleState): FormErrors {
//   const e: FormErrors = {}
//   if (!scheme.scheme_name.trim()) e.scheme_name = "Scheme name is required"
//   if (!scheme.scheme_type) e.scheme_type = "Scheme type is required"
//   if (!rule.apply_level) e.apply_level = "Apply level is required"
//   if (!rule.benefit_type) e.benefit_type = "Benefit type is required"
//   if (scheme.start_date && scheme.end_date && scheme.start_date > scheme.end_date)
//     e.date = "End date must be on or after start date"
//   return e
// }

// /* ───────────────────────────────────────────── */
// /* Shared style tokens (Tailwind class strings)   */
// /* ───────────────────────────────────────────── */

// const inputBase =
//   "w-full px-3 py-2 text-sm border rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
// const inputOk = `${inputBase} border-gray-200`
// const inputErr = `${inputBase} border-red-300 focus:ring-red-500/20 focus:border-red-400`
// const label = "block text-[11px] font-medium text-gray-500 uppercase tracking-wide mb-1.5"
// const errText = "text-[11px] text-red-500 mt-1"
// const card = "bg-white border border-gray-100 rounded-xl overflow-hidden"
// const cardHeader = "flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-100"
// const cardIconBox = "w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0"
// const cardTitle = "text-sm font-semibold text-gray-900"
// const btnPrimary =
//   "inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
// const btnSecondary =
//   "inline-flex items-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"

// /* ───────────────────────────────────────────── */
// /* Component                                      */
// /* ───────────────────────────────────────────── */

// const SchemeMasterPage: React.FC = () => {
//   // ── UI state ──────────────────────────────────
//   const [showForm, setShowForm] = useState(false)
//   const [saving, setSaving] = useState(false)
//   const [detailLoading, setDetailLoading] = useState(false)
//   const [editingId, setEditingId] = useState<number | null>(null)
//   const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null)
//   const [errors, setErrors] = useState<FormErrors>({})

//   // ── Form state ────────────────────────────────
//   const [scheme, setScheme] = useState<SchemeState>(BLANK_SCHEME)
//   const [rule, setRule] = useState<RuleState>(BLANK_RULE)
//   const [slabs, setSlabs] = useState<SlabRow[]>([])
//   const [slabCounter, setSlabCounter] = useState(1)

//   // ── Grid state ────────────────────────────────
//   const [schemeList, setSchemeList] = useState<SchemeListItem[]>([])
//   const [listLoading, setListLoading] = useState(false)
//   const [search, setSearch] = useState("")
//   const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all")
//   const [page, setPage] = useState(1)

//   // ── Products state ────────────────────────────
//   const [products, setProducts] = useState<Product[]>([])
//   const [productsLoading, setProductsLoading] = useState(false)
//   const [productsError, setProductsError] = useState<string | null>(null)

//   /* ───────────────────────────────────────────── */
//   /* API calls                                      */
//   /* ───────────────────────────────────────────── */

//   const fetchProducts = async () => {
//     setProductsLoading(true)
//     setProductsError(null)
//     try {
//       const res = await api.get("/products/")
//       setProducts(Array.isArray(res.data) ? res.data : [])
//     } catch (err) {
//       console.error(err)
//       setProductsError("Could not load products.")
//     } finally {
//       setProductsLoading(false)
//     }
//   }

//   // GET /schemes/list — flat list for grid. Falls back to GET /schemes/.
//   const fetchSchemes = async () => {
//     setListLoading(true)
//     try {
//       const res = await api.get("/schemes/list")
//       setSchemeList(Array.isArray(res.data) ? res.data : [])
//     } catch {
//       try {
//         const res2 = await api.get("/schemes/")
//         setSchemeList(Array.isArray(res2.data) ? res2.data : [])
//       } catch (err) {
//         console.error("fetchSchemes failed", err)
//         showToast("Could not load schemes list.", "error")
//       }
//     } finally {
//       setListLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchProducts()
//     fetchSchemes()
//   }, [])

//   /* ───────────────────────────────────────────── */
//   /* Derived                                        */
//   /* ───────────────────────────────────────────── */

//   const brands = useMemo(() => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(), [products])
//   const categories = useMemo(
//     () => [...new Set(products.map((p) => p.category_name).filter(Boolean))].sort(),
//     [products]
//   )

//   const activeCount = schemeList.filter((s) => s.status === "ACTIVE").length
//   const inactiveCount = schemeList.length - activeCount
//   const withSlabsCount = schemeList.filter((s) => s.slab_count > 0).length

//   const filteredSchemes = useMemo(() => {
//     const q = search.trim().toLowerCase()
//     return schemeList.filter((s) => {
//       const matchSearch =
//         !q || s.scheme_name.toLowerCase().includes(q) || (s.scheme_code || "").toLowerCase().includes(q)
//       const matchStatus =
//         statusFilter === "all" ||
//         (statusFilter === "active" && s.status === "ACTIVE") ||
//         (statusFilter === "inactive" && s.status !== "ACTIVE")
//       return matchSearch && matchStatus
//     })
//   }, [schemeList, search, statusFilter])

//   useEffect(() => {
//     setPage(1)
//   }, [search, statusFilter])

//   const totalPages = Math.max(1, Math.ceil(filteredSchemes.length / PAGE_SIZE))
//   const paginatedSchemes = useMemo(
//     () => filteredSchemes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
//     [filteredSchemes, page]
//   )

//   /* ───────────────────────────────────────────── */
//   /* Helpers                                        */
//   /* ───────────────────────────────────────────── */

//   const setS = (f: keyof SchemeState, v: string | number) => {
//     setScheme((p) => ({ ...p, [f]: v }))
//     setErrors((e) => ({ ...e, [f]: undefined, date: undefined }))
//   }

//   const setR = (f: keyof RuleState, v: string | boolean) => {
//     setRule((p) => ({ ...p, [f]: v }))
//     setErrors((e) => ({ ...e, [f]: undefined }))
//   }

//   const handleApplyLevelChange = (level: string) => {
//     setRule((p) => ({ ...p, apply_level: level, product_id: "", brand: "", category_name: "" }))
//     setErrors((e) => ({ ...e, apply_level: undefined }))
//   }

//   const getBenefitLabel = () =>
//     ({
//       BUY_GET: "Free Qty",
//       DISCOUNT: "Discount %",
//       FLAT_AMOUNT: "Flat Amt (₹)",
//       CASHBACK: "Cashback (₹)",
//       GIFT: "Gift Name",
//     }[rule.benefit_type] ?? "Benefit Value")

//   const showToast = (msg: string, type: "success" | "error" | "info" = "success") => {
//     setToast({ msg, type })
//     setTimeout(() => setToast(null), 3000)
//   }

//   /* ───────────────────────────────────────────── */
//   /* Slabs                                          */
//   /* ───────────────────────────────────────────── */

//   const addSlab = () => {
//     setSlabs((p) => [...p, { id: slabCounter, from_qty: "", to_qty: "", benefit_value: "", description: "" }])
//     setSlabCounter((n) => n + 1)
//   }
//   const delSlab = (id: number) => setSlabs((p) => p.filter((s) => s.id !== id))
//   const updSlab = (id: number, field: keyof SlabRow, val: string) =>
//     setSlabs((p) => p.map((s) => (s.id === id ? { ...s, [field]: val } : s)))

//   /* ───────────────────────────────────────────── */
//   /* Save  (POST /schemes/save  or  PUT /schemes/{id}/update) */
//   /* ───────────────────────────────────────────── */

//   const handleSave = async () => {
//     const errs = validate(scheme, rule)
//     if (Object.keys(errs).length) {
//       setErrors(errs)
//       showToast("Please fix the errors before saving.", "error")
//       return
//     }

//     setSaving(true)
//     try {
//       const payload = {
//         scheme: { ...scheme },
//         rule: {
//           ...rule,
        
//           product_id:
//             rule.apply_level === "PRODUCT" && rule.product_id
//               ? Number(rule.product_id)
//               : null,
        
//           brand:
//             rule.apply_level === "BRAND"
//               ? rule.brand || null
//               : null,
        
//           category_name:
//             rule.apply_level === "CATEGORY"
//               ? rule.category_name || null
//               : null,
//         },
//         slabs: slabs.map(({ id: _id, ...rest }) => rest),
//       }

//       if (editingId !== null) {
//         await api.put(`/schemes/${editingId}/update`, payload)
//         showToast(`Scheme "${scheme.scheme_name}" updated!`)
//       } else {
//         await api.post("/schemes/save", payload)
//         showToast(`Scheme "${scheme.scheme_name}" saved!`)
//       }

//       await fetchSchemes()
//       handleCloseForm()
//     } catch (err: unknown) {
//       console.error(err)
//       const msg =
//         (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
//         "Save failed. Please try again."
//       showToast(msg, "error")
//     } finally {
//       setSaving(false)
//     }
//   }

//   /* ───────────────────────────────────────────── */
//   /* Edit  (GET /schemes/{id})                      */
//   /*                                                 */
//   /* FIX: previously the form only opened *after*    */
//   /* the detail fetch succeeded — if that call was   */
//   /* slow, failed, or the endpoint shape changed,     */
//   /* clicking Edit appeared to do nothing at all.     */
//   /* Now we open the form immediately using the row's */
//   /* already-known data, then fill in the rest once   */
//   /* the detail call resolves. The UI always responds */
//   /* on click, even if the backend call has trouble.  */
//   /* ───────────────────────────────────────────── */

//   const handleEdit = (id: number) => {
//     const listItem = schemeList.find((s) => s.id === id)

//     // Open immediately with whatever we already know from the grid row.
//     setScheme(
//       listItem
//         ? {
//             scheme_name: listItem.scheme_name,
//             scheme_code: listItem.scheme_code,
//             scheme_type: listItem.scheme_type,
//             priority: listItem.priority,
//             start_date: listItem.start_date ?? "",
//             end_date: listItem.end_date ?? "",
//             status: listItem.status,
//             remarks: listItem.remarks ?? "",
//           }
//         : BLANK_SCHEME
//     )
//     setRule({
//       ...BLANK_RULE,
//       apply_level: listItem?.apply_level ?? "",
//       benefit_type: listItem?.benefit_type ?? "",
//     })
//     setSlabs([])
//     setSlabCounter(1)
//     setErrors({})
//     setEditingId(id)
//     setShowForm(true)
//     window.scrollTo({ top: 0, behavior: "smooth" })

//     // Now fetch the full detail (rule fields + slabs) in the background.
//     void loadSchemeDetail(id, !!listItem)
//   }

//   const loadSchemeDetail = async (id: number, hadListFallback: boolean) => {
//     setDetailLoading(true)
//     try {
//       const res = await api.get<SchemeDetail>(`/schemes/${id}`)
//       const { scheme: s, rule: r, slabs: sl } = res.data

//       setScheme({
//         scheme_name: s.scheme_name,
//         scheme_code: s.scheme_code,
//         scheme_type: s.scheme_type,
//         priority: s.priority,
//         start_date: s.start_date ?? "",
//         end_date: s.end_date ?? "",
//         status: s.status,
//         remarks: s.remarks ?? "",
//       })

//       setRule({
//         apply_level: r.apply_level ?? "",
//         benefit_type: r.benefit_type ?? "",
//         use_slabs: r.use_slabs ?? false,
//         min_qty: r.min_qty ?? "",
//         max_qty: r.max_qty ?? "",
//         min_value: r.min_value ?? "",
//         max_value: r.max_value ?? "",
//         product_id: r.product_id ? String(r.product_id) : "",
//         brand: r.brand ?? "",
//         category_name: r.category_name ?? "",
//         buy_qty: r.buy_qty ?? "",
//         free_qty: r.free_qty ?? "",
//         discount_percent: r.discount_percent ?? "",
//         flat_amount: r.flat_amount ?? "",
//         cashback_amount: r.cashback_amount ?? "",
//         gift_name: r.gift_name ?? "",
//       })

//       const restored = (sl ?? []).map((row, i) => ({
//         id: i + 1,
//         from_qty: String(row.from_qty ?? ""),
//         to_qty: String(row.to_qty ?? ""),
//         benefit_value: String(row.benefit_value ?? ""),
//         description: row.description ?? "",
//       }))
//       setSlabs(restored)
//       setSlabCounter(restored.length + 1)
//     } catch (err) {
//       console.error(err)
//       showToast(
//         hadListFallback
//           ? "Loaded basic details only — full rule/slab data failed to load."
//           : "Could not load scheme details.",
//         "error"
//       )
//     } finally {
//       setDetailLoading(false)
//     }
//   }

//   /* ───────────────────────────────────────────── */
//   /* Delete  (DELETE /schemes/{id})                 */
//   /* ───────────────────────────────────────────── */

//   const handleDelete = async (id: number) => {
//     const s = schemeList.find((x) => x.id === id)
//     if (!s || !window.confirm(`Delete scheme "${s.scheme_name}"?`)) return
//     try {
//       await api.delete(`/schemes/${id}`)
//       showToast("Scheme deleted.")
//       if (editingId === id) handleCloseForm()
//       await fetchSchemes()
//     } catch (err) {
//       console.error(err)
//       showToast("Delete failed.", "error")
//     }
//   }

//   /* ───────────────────────────────────────────── */
//   /* Form open / close / reset                      */
//   /* ───────────────────────────────────────────── */

//   const handleOpenForm = () => {
//     handleReset()
//     setShowForm(true)
//     setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50)
//   }

//   const handleCloseForm = () => {
//     setShowForm(false)
//     setEditingId(null)
//     handleReset()
//   }

//   const handleReset = () => {
//     setScheme(BLANK_SCHEME)
//     setRule(BLANK_RULE)
//     setSlabs([])
//     setSlabCounter(1)
//     setErrors({})
//   }

//   const showSlabs = rule.use_slabs && !!rule.benefit_type

//   /* ───────────────────────────────────────────── */
//   /* Apply-level target section                     */
//   /* ───────────────────────────────────────────── */

//   const renderApplyLevelTarget = () => {
//     if (!rule.apply_level) return null
//     return (
//       <div className="bg-indigo-50/60 border border-indigo-100 rounded-lg p-4 mt-3">
//         <p className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wide mb-2.5">
//           {LEVEL_LABELS[rule.apply_level]} Target
//         </p>

//         {rule.apply_level === "PRODUCT" && (
//           <div>
//             <label className={label}>Product</label>
//             {productsLoading ? (
//               <select className={`${inputOk} text-gray-400`} disabled>
//                 <option>Loading…</option>
//               </select>
//             ) : productsError ? (
//               <input
//                 className={inputOk}
//                 type="text"
//                 value={rule.product_id}
//                 placeholder="Enter product ID manually"
//                 onChange={(e) => setR("product_id", e.target.value)}
//               />
//             ) : (
//               <select className={inputOk} value={rule.product_id} onChange={(e) => setR("product_id", e.target.value)}>
//                 <option value="">Select product</option>
//                 {products.map((p) => (
//                   <option key={p.id} value={String(p.id)}>
//                     {p.code} - {p.product}
//                   </option>
//                 ))}
//               </select>
//             )}
//           </div>
//         )}

//         {rule.apply_level === "BRAND" && (
//           <div>
//             <label className={label}>Brand</label>
//             {productsLoading ? (
//               <select className={`${inputOk} text-gray-400`} disabled>
//                 <option>Loading…</option>
//               </select>
//             ) : productsError || brands.length === 0 ? (
//               <input
//                 className={inputOk}
//                 type="text"
//                 value={rule.brand}
//                 placeholder="Enter brand name"
//                 onChange={(e) => setR("brand", e.target.value)}
//               />
//             ) : (
//               <select className={inputOk} value={rule.brand} onChange={(e) => setR("brand", e.target.value)}>
//                 <option value="">Select brand</option>
//                 {brands.map((b) => (
//                   <option key={b} value={b}>
//                     {b}
//                   </option>
//                 ))}
//               </select>
//             )}
//           </div>
//         )}

//         {rule.apply_level === "CATEGORY" && (
//           <div>
//             <label className={label}>Category</label>
//             {productsLoading ? (
//               <select className={`${inputOk} text-gray-400`} disabled>
//                 <option>Loading…</option>
//               </select>
//             ) : productsError || categories.length === 0 ? (
//               <input
//                 className={inputOk}
//                 type="text"
//                 value={rule.category_name}
//                 placeholder="Enter category name"
//                 onChange={(e) => setR("category_name", e.target.value)}
//               />
//             ) : (
//               <select
//                 className={inputOk}
//                 value={rule.category_name}
//                 onChange={(e) => setR("category_name", e.target.value)}
//               >
//                 <option value="">Select category</option>
//                 {categories.map((c) => (
//                   <option key={c} value={c}>
//                     {c}
//                   </option>
//                 ))}
//               </select>
//             )}
//           </div>
//         )}

        
//       </div>
//     )
//   }

//   /* ───────────────────────────────────────────── */
//   /* Render                                         */
//   /* ───────────────────────────────────────────── */

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 space-y-5" style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}>
//       {/* Toast */}
//       {toast && (
//         <div
//           className={`fixed top-4 right-4 z-[9999] flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium shadow-lg border ${
//             toast.type === "success"
//               ? "bg-emerald-50 text-emerald-700 border-emerald-200"
//               : toast.type === "error"
//               ? "bg-red-50 text-red-700 border-red-200"
//               : "bg-sky-50 text-sky-700 border-sky-200"
//           }`}
//         >
//           {toast.type === "success" ? (
//             <CheckCircle2 size={16} />
//           ) : toast.type === "error" ? (
//             <AlertCircle size={16} />
//           ) : (
//             <Info size={16} />
//           )}
//           {toast.msg}
//         </div>
//       )}

//       {/* ── HEADER ── */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">Scheme Master</h1>
//           <p className="text-sm text-gray-500 mt-0.5">Create and configure promotional schemes</p>
//         </div>
//         {!showForm ? (
//           <button onClick={handleOpenForm} className={btnPrimary}>
//             <Plus size={15} />
//             Add Scheme
//           </button>
//         ) : (
//           <button onClick={handleCloseForm} className={btnSecondary}>
//             <X size={15} />
//             Cancel
//           </button>
//         )}
//       </div>

//       {/* ── STAT CARDS ── */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//         {[
//           { label: "Total Schemes", value: schemeList.length, sub: "configured overall" },
//           { label: "Active", value: activeCount, sub: `${inactiveCount} inactive` },
//           { label: "With Slabs", value: withSlabsCount, sub: "slab-based benefits" },
//           { label: "Products Loaded", value: products.length, sub: productsError ? "load failed" : "for targeting" },
//         ].map((s) => (
//           <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
//             <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
//             <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
//             <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
//           </div>
//         ))}
//       </div>

//       {/* ══════════ FORM ══════════ */}
//       {showForm && (
//         <>
//           {editingId !== null && (
//             <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-sm text-amber-800">
//               <Pencil size={14} />
//               <span>
//                 Editing: <strong>{scheme.scheme_name || "…"}</strong>
//                 {scheme.scheme_code ? ` (${scheme.scheme_code})` : ""}
//               </span>
//               {detailLoading && (
//                 <span className="flex items-center gap-1 text-xs text-amber-600 ml-1">
//                   <Loader2 size={12} className="animate-spin" />
//                   loading full details…
//                 </span>
//               )}
//             </div>
//           )}

//           {errors.date && (
//             <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5 text-sm text-red-700">
//               <AlertCircle size={14} />
//               {errors.date}
//             </div>
//           )}

//           {/* ── SCHEME DETAILS ── */}
//           <div className={card}>
//             <div className={cardHeader}>
//               <div className={cardIconBox}>
//                 <Tag size={15} />
//               </div>
//               <span className={cardTitle}>Scheme Details</span>
//               <span
//                 className={`ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
//                   scheme.status === "ACTIVE"
//                     ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
//                     : "bg-gray-100 text-gray-400 border border-gray-200"
//                 }`}
//               >
//                 {scheme.status === "ACTIVE" ? "Active" : "Inactive"}
//               </span>
//             </div>
//             <div className="p-5 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
//                 <div>
//                   <label className={label}>Scheme Name *</label>
//                   <input
//                     className={errors.scheme_name ? inputErr : inputOk}
//                     type="text"
//                     value={scheme.scheme_name}
//                     placeholder="e.g. Summer Sale 2025"
//                     onChange={(e) => setS("scheme_name", e.target.value)}
//                   />
//                   {errors.scheme_name && <div className={errText}>{errors.scheme_name}</div>}
//                 </div>
//                 <div>
//                   <label className={label}>Scheme Code</label>
//                   <input
//                     className={inputOk}
//                     type="text"
//                     value={scheme.scheme_code}
//                     placeholder="e.g. SCH-001"
//                     onChange={(e) => setS("scheme_code", e.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label className={label}>Scheme Type *</label>
//                   <select
//                     className={errors.scheme_type ? inputErr : inputOk}
//                     value={scheme.scheme_type}
//                     onChange={(e) => setS("scheme_type", e.target.value)}
//                   >
//                     <option value="">Select type</option>
//                     <option value="QTY">Quantity</option>
//                     <option value="VALUE">Value</option>
//                   </select>
//                   {errors.scheme_type && <div className={errText}>{errors.scheme_type}</div>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
//                 <div>
//                   <label className={label}>Priority</label>
//                   <input
//                     className={inputOk}
//                     type="number"
//                     value={scheme.priority}
//                     min={1}
//                     onChange={(e) => setS("priority", Number(e.target.value))}
//                   />
//                 </div>
//                 <div>
//                   <label className={label}>Start Date</label>
//                   <input
//                     className={inputOk}
//                     type="date"
//                     value={scheme.start_date}
//                     onChange={(e) => setS("start_date", e.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label className={label}>End Date</label>
//                   <input
//                     className={inputOk}
//                     type="date"
//                     value={scheme.end_date}
//                     onChange={(e) => setS("end_date", e.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label className={label}>Status</label>
//                   <select className={inputOk} value={scheme.status} onChange={(e) => setS("status", e.target.value)}>
//                     <option value="ACTIVE">Active</option>
//                     <option value="INACTIVE">Inactive</option>
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className={label}>Remarks</label>
//                 <textarea
//                   className={`${inputOk} min-h-[64px] resize-y`}
//                   value={scheme.remarks}
//                   placeholder="Optional notes..."
//                   onChange={(e) => setS("remarks", e.target.value)}
//                 />
//               </div>
//             </div>
//           </div>

//           {/* ── RULE CONFIGURATION ── */}
//           <div className={card}>
//             <div className={cardHeader}>
//               <div className={cardIconBox}>
//                 <Settings2 size={15} />
//               </div>
//               <span className={cardTitle}>Rule Configuration</span>
//             </div>
//             <div className="p-5 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
//                 <div>
//                   <label className={label}>Apply Level *</label>
//                   <select
//                     className={errors.apply_level ? inputErr : inputOk}
//                     value={rule.apply_level}
//                     onChange={(e) => handleApplyLevelChange(e.target.value)}
//                   >
//                     <option value="">Select level</option>
//                     <option value="PRODUCT">Product</option>
//                     <option value="BRAND">Brand</option>
//                     <option value="CATEGORY">Category</option>
//                     <option value="INVOICE_VALUE">Invoice Value</option>
//                   </select>
//                   {errors.apply_level && <div className={errText}>{errors.apply_level}</div>}
//                 </div>
//                 <div>
//                   <label className={label}>Benefit Type *</label>
//                   <select
//                     className={errors.benefit_type ? inputErr : inputOk}
//                     value={rule.benefit_type}
//                     onChange={(e) => setR("benefit_type", e.target.value)}
//                   >
//                     <option value="">Select benefit</option>
//                     <option value="BUY_GET">Buy Get</option>
//                     <option value="DISCOUNT">Discount %</option>
//                     <option value="FLAT_AMOUNT">Flat Amount</option>
//                     <option value="CASHBACK">Cashback</option>
//                     <option value="GIFT">Gift</option>
//                   </select>
//                   {errors.benefit_type && <div className={errText}>{errors.benefit_type}</div>}
//                 </div>
//                 <div>
//                   <label className={label}>Use Slabs</label>
//                   <div className="flex items-center gap-2.5 py-1.5">
//                     <button
//                       type="button"
//                       onClick={() => setR("use_slabs", !rule.use_slabs)}
//                       aria-pressed={rule.use_slabs}
//                       aria-label="Toggle use slabs"
//                       className={`relative w-9 h-5 rounded-full transition-colors flex-shrink-0 ${
//                         rule.use_slabs ? "bg-indigo-600" : "bg-gray-200"
//                       }`}
//                     >
//                       <span
//                         className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${
//                           rule.use_slabs ? "left-[18px]" : "left-0.5"
//                         }`}
//                       />
//                     </button>
//                     <span className="text-sm text-gray-500">{rule.use_slabs ? "Yes" : "No"}</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="border-t border-gray-100 pt-4">
//                 <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-2.5">
//                   Quantity &amp; Value Limits
//                 </p>
//                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
//                   <div>
//                     <label className={label}>Min Qty</label>
//                     <input
//                       className={inputOk}
//                       type="number"
//                       value={rule.min_qty}
//                       placeholder="e.g. 1"
//                       min={0}
//                       onChange={(e) => setR("min_qty", e.target.value)}
//                     />
//                   </div>
//                   <div>
//                     <label className={label}>Max Qty</label>
//                     <input
//                       className={inputOk}
//                       type="number"
//                       value={rule.max_qty}
//                       placeholder="e.g. 100"
//                       min={0}
//                       onChange={(e) => setR("max_qty", e.target.value)}
//                     />
//                   </div>
//                   <div>
//                     <label className={label}>Min Value (₹)</label>
//                     <input
//                       className={inputOk}
//                       type="number"
//                       value={rule.min_value}
//                       placeholder="e.g. 500"
//                       min={0}
//                       onChange={(e) => setR("min_value", e.target.value)}
//                     />
//                   </div>
//                   <div>
//                     <label className={label}>Max Value (₹)</label>
//                     <input
//                       className={inputOk}
//                       type="number"
//                       value={rule.max_value}
//                       placeholder="e.g. 5000"
//                       min={0}
//                       onChange={(e) => setR("max_value", e.target.value)}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {renderApplyLevelTarget()}

//               {rule.benefit_type && (
//                 <div className="bg-indigo-50/60 border border-indigo-100 rounded-lg p-4">
//                   <p className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wide mb-2.5">
//                     {BENEFIT_LABELS[rule.benefit_type]} Details
//                   </p>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
//                     {rule.benefit_type === "BUY_GET" && (
//                       <>
//                         <div>
//                           <label className={label}>Buy Qty</label>
//                           <input
//                             className={inputOk}
//                             type="number"
//                             value={rule.buy_qty}
//                             placeholder="e.g. 3"
//                             onChange={(e) => setR("buy_qty", e.target.value)}
//                           />
//                         </div>
//                         <div>
//                           <label className={label}>Free Qty</label>
//                           <input
//                             className={inputOk}
//                             type="number"
//                             value={rule.free_qty}
//                             placeholder="e.g. 1"
//                             onChange={(e) => setR("free_qty", e.target.value)}
//                           />
//                         </div>
//                       </>
//                     )}
//                     {rule.benefit_type === "DISCOUNT" && (
//                       <div>
//                         <label className={label}>Discount %</label>
//                         <input
//                           className={inputOk}
//                           type="number"
//                           value={rule.discount_percent}
//                           placeholder="e.g. 10"
//                           onChange={(e) => setR("discount_percent", e.target.value)}
//                         />
//                       </div>
//                     )}
//                     {rule.benefit_type === "FLAT_AMOUNT" && (
//                       <div>
//                         <label className={label}>Flat Amount (₹)</label>
//                         <input
//                           className={inputOk}
//                           type="number"
//                           value={rule.flat_amount}
//                           placeholder="e.g. 50"
//                           onChange={(e) => setR("flat_amount", e.target.value)}
//                         />
//                       </div>
//                     )}
//                     {rule.benefit_type === "CASHBACK" && (
//                       <div>
//                         <label className={label}>Cashback (₹)</label>
//                         <input
//                           className={inputOk}
//                           type="number"
//                           value={rule.cashback_amount}
//                           placeholder="e.g. 25"
//                           onChange={(e) => setR("cashback_amount", e.target.value)}
//                         />
//                       </div>
//                     )}
//                     {rule.benefit_type === "GIFT" && (
//                       <div>
//                         <label className={label}>Gift Name</label>
//                         <input
//                           className={inputOk}
//                           type="text"
//                           value={rule.gift_name}
//                           placeholder="e.g. Water Bottle"
//                           onChange={(e) => setR("gift_name", e.target.value)}
//                         />
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* ── SLAB CONFIGURATION ── */}
//           <div className={card}>
//             <div className={cardHeader}>
//               <div className={cardIconBox}>
//                 <Layers size={15} />
//               </div>
//               <span className={cardTitle}>Slab Configuration</span>
//             </div>
//             <div className="p-5">
//               {showSlabs && slabs.length > 0 && (
//                 <div className="flex gap-2.5 flex-wrap mb-3.5">
//                   <div className="bg-indigo-50 rounded-lg px-3.5 py-2 flex-1 min-w-[90px]">
//                     <p className="text-[10px] text-indigo-700 uppercase tracking-wide">Slabs</p>
//                     <p className="text-base font-semibold text-indigo-900">{slabs.length}</p>
//                   </div>
//                   <div className="bg-indigo-50 rounded-lg px-3.5 py-2 flex-1 min-w-[90px]">
//                     <p className="text-[10px] text-indigo-700 uppercase tracking-wide">Benefit</p>
//                     <p className="text-base font-semibold text-indigo-900">{BENEFIT_LABELS[rule.benefit_type] ?? "—"}</p>
//                   </div>
//                   <div className="bg-indigo-50 rounded-lg px-3.5 py-2 flex-1 min-w-[90px]">
//                     <p className="text-[10px] text-indigo-700 uppercase tracking-wide">Level</p>
//                     <p className="text-base font-semibold text-indigo-900">{LEVEL_LABELS[rule.apply_level] ?? "—"}</p>
//                   </div>
//                 </div>
//               )}

//               <div className="overflow-x-auto border border-gray-100 rounded-lg">
//                 <table className="w-full text-sm border-collapse min-w-[480px]">
//                   <thead>
//                     <tr className="bg-gray-50">
//                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left w-8">
//                         #
//                       </th>
//                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
//                         From Qty
//                       </th>
//                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
//                         To Qty
//                       </th>
//                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
//                         {getBenefitLabel()}
//                       </th>
//                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
//                         Description
//                       </th>
//                       <th className="px-3 py-2.5 w-9" />
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {!showSlabs ? (
//                       <tr>
//                         <td colSpan={6} className="text-center py-7 text-gray-400 text-sm">
//                           {!rule.use_slabs ? 'Enable "Use Slabs" to configure slabs' : "Select a Benefit Type first"}
//                         </td>
//                       </tr>
//                     ) : slabs.length === 0 ? (
//                       <tr>
//                         <td colSpan={6} className="text-center py-7 text-gray-400 text-sm">
//                           Click "Add slab row" to define your first slab
//                         </td>
//                       </tr>
//                     ) : (
//                       slabs.map((slab, idx) => (
//                         <tr key={slab.id} className="border-t border-gray-100">
//                           <td className="px-3 py-1.5 text-center text-gray-400 font-medium">{idx + 1}</td>
//                           <td className="px-3 py-1.5">
//                             <input
//                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
//                               type="number"
//                               value={slab.from_qty}
//                               placeholder="1"
//                               onChange={(e) => updSlab(slab.id, "from_qty", e.target.value)}
//                             />
//                           </td>
//                           <td className="px-3 py-1.5">
//                             <input
//                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
//                               type="number"
//                               value={slab.to_qty}
//                               placeholder="50"
//                               onChange={(e) => updSlab(slab.id, "to_qty", e.target.value)}
//                             />
//                           </td>
//                           <td className="px-3 py-1.5">
//                             <input
//                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
//                               type={rule.benefit_type === "GIFT" ? "text" : "number"}
//                               value={slab.benefit_value}
//                               placeholder={getBenefitLabel()}
//                               onChange={(e) => updSlab(slab.id, "benefit_value", e.target.value)}
//                             />
//                           </td>
//                           <td className="px-3 py-1.5">
//                             <input
//                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
//                               type="text"
//                               value={slab.description}
//                               placeholder="Optional note"
//                               onChange={(e) => updSlab(slab.id, "description", e.target.value)}
//                             />
//                           </td>
//                           <td className="px-3 py-1.5 text-center">
//                             <button
//                               onClick={() => delSlab(slab.id)}
//                               aria-label="Delete slab"
//                               className="w-7 h-7 inline-flex items-center justify-center rounded-md text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
//                             >
//                               <Trash2 size={13} />
//                             </button>
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>

//               {showSlabs && (
//                 <button
//                   onClick={addSlab}
//                   className="inline-flex items-center gap-1.5 mt-3 px-3 py-2 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-lg text-xs font-medium hover:bg-indigo-100 transition-colors"
//                 >
//                   <Plus size={13} />
//                   Add slab row
//                 </button>
//               )}
//             </div>
//           </div>

//           {/* ── FOOTER ACTIONS ── */}
//           <div className="flex gap-2.5 flex-wrap">
//             <button onClick={handleSave} disabled={saving} className={btnPrimary}>
//               {saving ? (
//                 <>
//                   <Loader2 size={15} className="animate-spin" />
//                   Saving…
//                 </>
//               ) : (
//                 <>
//                   <Save size={15} />
//                   {editingId !== null ? "Update Scheme" : "Save Scheme"}
//                 </>
//               )}
//             </button>
//             <button onClick={handleCloseForm} disabled={saving} className={btnSecondary}>
//               <X size={15} />
//               Cancel
//             </button>
//           </div>
//         </>
//       )}

//       {/* ══════════ TOOLBAR ══════════ */}
//       <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
//         <div className="relative flex-1 min-w-[180px]">
//           <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search scheme name or code…"
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
//           />
//         </div>

//         <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
//           {(["all", "active", "inactive"] as const).map((s) => (
//             <button
//               key={s}
//               onClick={() => setStatusFilter(s)}
//               className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
//                 statusFilter === s
//                   ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               {s}
//             </button>
//           ))}
//         </div>

//         {(search || statusFilter !== "all") && (
//           <button
//             onClick={() => {
//               setSearch("")
//               setStatusFilter("all")
//             }}
//             className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors px-2 py-1"
//           >
//             Clear filters
//           </button>
//         )}
//       </div>

//       {/* ══════════ EXISTING SCHEMES GRID ══════════ */}
//       <div className={card}>
//         <div className={cardHeader}>
//           <div className={cardIconBox}>
//             <ClipboardList size={15} />
//           </div>
//           <span className={cardTitle}>Existing Schemes</span>
//           <span className="ml-auto text-xs text-indigo-500 font-medium">
//             {listLoading ? "Loading…" : `${filteredSchemes.length} record${filteredSchemes.length !== 1 ? "s" : ""}`}
//           </span>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse">
//             <thead>
//               <tr className="bg-indigo-600">
//                 {["Code", "Name", "Type", "Start Date", "End Date", "Status", "Benefit", "Actions"].map((h, i) => (
//                   <th
//                     key={h}
//                     className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide ${
//                       i === 7 ? "text-center" : "text-left"
//                     }`}
//                   >
//                     {h}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {listLoading ? (
//                 <tr>
//                   <td colSpan={8} className="text-center py-16 text-gray-400 text-sm">
//                     <span className="inline-flex items-center gap-2">
//                       <Loader2 size={15} className="animate-spin" />
//                       Loading schemes…
//                     </span>
//                   </td>
//                 </tr>
//               ) : paginatedSchemes.length === 0 ? (
//                 <tr>
//                   <td colSpan={8} className="text-center py-16 text-gray-400 text-sm">
//                     {schemeList.length === 0 ? (
//                       <>
//                         No schemes yet. Click <strong className="text-gray-500">+ Add Scheme</strong> to create one.
//                       </>
//                     ) : (
//                       "No schemes match your filters."
//                     )}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedSchemes.map((s, idx) => (
//                   <tr
//                     key={s.id}
//                     className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
//                       editingId === s.id ? "bg-indigo-50/60" : idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
//                     }`}
//                   >
//                     <td className="px-4 py-3 font-medium text-indigo-600">{s.scheme_code || "—"}</td>
//                     <td className="px-4 py-3 text-gray-700">{s.scheme_name}</td>
//                     <td className="px-4 py-3 text-gray-600">{s.scheme_type || "—"}</td>
//                     <td className="px-4 py-3 text-gray-600">{s.start_date || "—"}</td>
//                     <td className="px-4 py-3 text-gray-600">{s.end_date || "—"}</td>
//                     <td className="px-4 py-3">
//                       <span
//                         className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
//                           s.status === "ACTIVE"
//                             ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
//                             : "bg-gray-100 text-gray-400 border border-gray-200"
//                         }`}
//                       >
//                         {s.status === "ACTIVE" ? "Active" : "Inactive"}
//                       </span>
//                     </td>
//                     <td className="px-4 py-3 text-gray-600">{BENEFIT_LABELS[s.benefit_type] ?? "—"}</td>
//                     <td className="px-4 py-3">
//                       <div className="flex items-center justify-center gap-1.5">
//                         <button
//                           onClick={() => handleEdit(s.id)}
//                           className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
//                           aria-label={`Edit ${s.scheme_name}`}
//                         >
//                           <Pencil size={13} />
//                         </button>
//                         <button
//                           onClick={() => handleDelete(s.id)}
//                           className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
//                           aria-label={`Delete ${s.scheme_name}`}
//                         >
//                           <Trash2 size={13} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* ── FOOTER / PAGINATION ── */}
//         {!listLoading && filteredSchemes.length > 0 && (
//           <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
//             <p className="text-xs text-gray-400">
//               Showing{" "}
//               <span className="font-medium text-gray-600">
//                 {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredSchemes.length)}
//               </span>{" "}
//               of <span className="font-medium text-gray-600">{filteredSchemes.length}</span> scheme
//               {filteredSchemes.length !== 1 ? "s" : ""}
//               {filteredSchemes.length !== schemeList.length && (
//                 <span className="text-gray-400"> (filtered from {schemeList.length})</span>
//               )}
//             </p>

//             <div className="flex items-center gap-1">
//               <button
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 disabled={page === 1}
//                 className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                 aria-label="Previous page"
//               >
//                 <ChevronLeft size={14} />
//               </button>

//               {Array.from({ length: totalPages }, (_, i) => i + 1)
//                 .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
//                 .reduce<(number | "…")[]>((acc, p, i, arr) => {
//                   if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("…")
//                   acc.push(p)
//                   return acc
//                 }, [])
//                 .map((p, i) =>
//                   p === "…" ? (
//                     <span key={`ellipsis-${i}`} className="w-7 h-7 flex items-center justify-center text-xs text-gray-400">
//                       …
//                     </span>
//                   ) : (
//                     <button
//                       key={p}
//                       onClick={() => setPage(p as number)}
//                       className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
//                         page === p
//                           ? "bg-indigo-600 text-white border border-indigo-600"
//                           : "border border-gray-200 text-gray-500 hover:bg-gray-50"
//                       }`}
//                     >
//                       {p}
//                     </button>
//                   )
//                 )}

//               <button
//                 onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//                 disabled={page === totalPages}
//                 className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                 aria-label="Next page"
//               >
//                 <ChevronRight size={14} />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default SchemeMasterPage







// "use client"

// import React, { useEffect, useMemo, useState } from "react"
// import { api } from "../../lib/api"
// import {
//   Plus,
//   Pencil,
//   Trash2,
//   Search,
//   X,
//   Save,
//   Loader2,
//   CheckCircle2,
//   AlertCircle,
//   Info,
//   Tag,
//   Settings2,
//   Layers,
//   ClipboardList,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react"

// /* ───────────────────────────────────────────── */
// /* Types                                          */
// /* ───────────────────────────────────────────── */

// interface Product {
//   id: number
//   product: string
//   code: string
//   brand: string
//   category_name: string
// }

// interface SchemeState {
//   scheme_name: string
//   scheme_code: string
//   scheme_type: string
//   priority: number
//   start_date: string
//   end_date: string
//   status: string
//   remarks: string
// }

// interface RuleState {
//   apply_level: string
//   benefit_type: string
//   use_slabs: boolean
//   min_qty: string
//   max_qty: string
//   min_value: string
//   max_value: string
//   product_id: string
//   brand: string
//   category_name: string
//   buy_qty: string
//   free_qty: string
//   discount_percent: string
//   flat_amount: string
//   cashback_amount: string
//   gift_name: string
// }

// interface SlabRow {
//   id: number
//   from_qty: string
//   to_qty: string
//   benefit_value: string
//   description: string
// }

// // Shape returned by GET /schemes/list
// interface SchemeListItem {
//   id: number
//   scheme_name: string
//   scheme_code: string
//   scheme_type: string
//   priority: number
//   start_date: string
//   end_date: string
//   status: string
//   remarks: string
//   benefit_type: string // flattened from rule
//   apply_level: string // flattened from rule
//   slab_count: number
// }

// // Shape returned by GET /schemes/{id}  (full detail)
// interface SchemeDetail {
//   scheme: SchemeState & { id: number }
//   rule: RuleState & { id: number }
//   slabs: (Omit<SlabRow, "id"> & { id: number })[]
// }

// interface FormErrors {
//   scheme_name?: string
//   scheme_type?: string
//   apply_level?: string
//   benefit_type?: string
//   date?: string
// }

// /* ───────────────────────────────────────────── */
// /* Constants                                      */
// /* ───────────────────────────────────────────── */

// const BENEFIT_LABELS: Record<string, string> = {
//   BUY_GET: "Buy Get",
//   DISCOUNT: "Discount",
//   FLAT_AMOUNT: "Flat Amt",
//   CASHBACK: "Cashback",
//   GIFT: "Gift",
// }


// const LEVEL_LABELS = {
//   PRODUCT: "Product",
//   BRAND: "Brand",
//   CATEGORY: "Category",
//   INVOICE_VALUE: "Invoice Value",
// }

// const BLANK_SCHEME: SchemeState = {
//   scheme_name: "",
//   scheme_code: "",
//   scheme_type: "",
//   priority: 1,
//   start_date: "",
//   end_date: "",
//   status: "ACTIVE",
//   remarks: "",
// }

// const BLANK_RULE: RuleState = {
//   apply_level: "",
//   benefit_type: "",
//   use_slabs: false,
//   min_qty: "",
//   max_qty: "",
//   min_value: "",
//   max_value: "",
//   product_id: "",
//   brand: "",
//   category_name: "",
//   buy_qty: "",
//   free_qty: "",
//   discount_percent: "",
//   flat_amount: "",
//   cashback_amount: "",
//   gift_name: "",
// }

// const PAGE_SIZE = 10

// /* ───────────────────────────────────────────── */
// /* Validation                                     */
// /* ───────────────────────────────────────────── */

// function validate(scheme: SchemeState, rule: RuleState): FormErrors {
//   const e: FormErrors = {}
//   if (!scheme.scheme_name.trim()) e.scheme_name = "Scheme name is required"
//   if (!scheme.scheme_type) e.scheme_type = "Scheme type is required"
//   if (!rule.apply_level) e.apply_level = "Apply level is required"
//   if (!rule.benefit_type) e.benefit_type = "Benefit type is required"
//   if (scheme.start_date && scheme.end_date && scheme.start_date > scheme.end_date)
//     e.date = "End date must be on or after start date"
//   return e
// }

// /* ───────────────────────────────────────────── */
// /* Shared style tokens (Tailwind class strings)   */
// /* ───────────────────────────────────────────── */

// const inputBase =
//   "w-full px-3 py-2 text-sm border rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
// const inputOk = `${inputBase} border-gray-200`
// const inputErr = `${inputBase} border-red-300 focus:ring-red-500/20 focus:border-red-400`
// const label = "block text-[11px] font-medium text-gray-500 uppercase tracking-wide mb-1.5"
// const errText = "text-[11px] text-red-500 mt-1"
// const card = "bg-white border border-gray-100 rounded-xl overflow-hidden"
// const cardHeader = "flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-100"
// const cardIconBox = "w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0"
// const cardTitle = "text-sm font-semibold text-gray-900"
// const btnPrimary =
//   "inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
// const btnSecondary =
//   "inline-flex items-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"

// /* ───────────────────────────────────────────── */
// /* Component                                      */
// /* ───────────────────────────────────────────── */

// const SchemeMasterPage: React.FC = () => {
//   // ── UI state ──────────────────────────────────
//   const [showForm, setShowForm] = useState(false)
//   const [saving, setSaving] = useState(false)
//   const [detailLoading, setDetailLoading] = useState(false)
//   const [editingId, setEditingId] = useState<number | null>(null)
//   const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null)
//   const [errors, setErrors] = useState<FormErrors>({})

//   // ── Form state ────────────────────────────────
//   const [scheme, setScheme] = useState<SchemeState>(BLANK_SCHEME)
//   const [rule, setRule] = useState<RuleState>(BLANK_RULE)
//   const [slabs, setSlabs] = useState<SlabRow[]>([])
//   const [slabCounter, setSlabCounter] = useState(1)

//   // ── Grid state ────────────────────────────────
//   const [schemeList, setSchemeList] = useState<SchemeListItem[]>([])
//   const [listLoading, setListLoading] = useState(false)
//   const [search, setSearch] = useState("")
//   const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all")
//   const [page, setPage] = useState(1)

//   // ── Products state ────────────────────────────
//   const [products, setProducts] = useState<Product[]>([])
//   const [productsLoading, setProductsLoading] = useState(false)
//   const [productsError, setProductsError] = useState<string | null>(null)

//   /* ───────────────────────────────────────────── */
//   /* API calls                                      */
//   /* ───────────────────────────────────────────── */

//   const fetchProducts = async () => {
//     setProductsLoading(true)
//     setProductsError(null)
//     try {
//       const res = await api.get("/products/")
//       setProducts(Array.isArray(res.data) ? res.data : [])
//     } catch (err) {
//       console.error(err)
//       setProductsError("Could not load products.")
//     } finally {
//       setProductsLoading(false)
//     }
//   }

//   // GET /schemes/list — flat list for grid. Falls back to GET /schemes/.
//   const fetchSchemes = async () => {
//     setListLoading(true)
//     try {
//       const res = await api.get("/schemes/list")
//       setSchemeList(Array.isArray(res.data) ? res.data : [])
//     } catch {
//       try {
//         const res2 = await api.get("/schemes/")
//         setSchemeList(Array.isArray(res2.data) ? res2.data : [])
//       } catch (err) {
//         console.error("fetchSchemes failed", err)
//         showToast("Could not load schemes list.", "error")
//       }
//     } finally {
//       setListLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchProducts()
//     fetchSchemes()
//   }, [])

//   /* ───────────────────────────────────────────── */
//   /* Derived                                        */
//   /* ───────────────────────────────────────────── */

//   const brands = useMemo(() => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(), [products])
//   const categories = useMemo(
//     () => [...new Set(products.map((p) => p.category_name).filter(Boolean))].sort(),
//     [products]
//   )

//   const activeCount = schemeList.filter((s) => s.status === "ACTIVE").length
//   const inactiveCount = schemeList.length - activeCount
//   const withSlabsCount = schemeList.filter((s) => s.slab_count > 0).length

//   const filteredSchemes = useMemo(() => {
//     const q = search.trim().toLowerCase()
//     return schemeList.filter((s) => {
//       const matchSearch =
//         !q || s.scheme_name.toLowerCase().includes(q) || (s.scheme_code || "").toLowerCase().includes(q)
//       const matchStatus =
//         statusFilter === "all" ||
//         (statusFilter === "active" && s.status === "ACTIVE") ||
//         (statusFilter === "inactive" && s.status !== "ACTIVE")
//       return matchSearch && matchStatus
//     })
//   }, [schemeList, search, statusFilter])

//   useEffect(() => {
//     setPage(1)
//   }, [search, statusFilter])

//   const totalPages = Math.max(1, Math.ceil(filteredSchemes.length / PAGE_SIZE))
//   const paginatedSchemes = useMemo(
//     () => filteredSchemes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
//     [filteredSchemes, page]
//   )

//   /* ───────────────────────────────────────────── */
//   /* Helpers                                        */
//   /* ───────────────────────────────────────────── */

//   const setS = (f: keyof SchemeState, v: string | number) => {
//     setScheme((p) => ({ ...p, [f]: v }))
//     setErrors((e) => ({ ...e, [f]: undefined, date: undefined }))
//   }

//   const setR = (f: keyof RuleState, v: string | boolean) => {
//     setRule((p) => ({ ...p, [f]: v }))
//     setErrors((e) => ({ ...e, [f]: undefined }))
//   }

//   const handleApplyLevelChange = (level: string) => {
//     // Switching to INVOICE_VALUE clears qty fields too — they're hidden for
//     // this level and shouldn't be silently sent with stale values.
//     setRule((p) => ({
//       ...p,
//       apply_level: level,
//       product_id: "",
//       brand: "",
//       category_name: "",
//       min_qty: level === "INVOICE_VALUE" ? "" : p.min_qty,
//       max_qty: level === "INVOICE_VALUE" ? "" : p.max_qty,
//     }))
//     setErrors((e) => ({ ...e, apply_level: undefined }))
//   }

//   const getBenefitLabel = () =>
//     ({
//       BUY_GET: "Free Qty",
//       DISCOUNT: "Discount %",
//       FLAT_AMOUNT: "Flat Amt (₹)",
//       CASHBACK: "Cashback (₹)",
//       GIFT: "Gift Name",
//     }[rule.benefit_type] ?? "Benefit Value")

//   const showToast = (msg: string, type: "success" | "error" | "info" = "success") => {
//     setToast({ msg, type })
//     setTimeout(() => setToast(null), 3000)
//   }

//   /* ───────────────────────────────────────────── */
//   /* Slabs                                          */
//   /* ───────────────────────────────────────────── */

//   const addSlab = () => {
//     setSlabs((p) => [...p, { id: slabCounter, from_qty: "", to_qty: "", benefit_value: "", description: "" }])
//     setSlabCounter((n) => n + 1)
//   }
//   const delSlab = (id: number) => setSlabs((p) => p.filter((s) => s.id !== id))
//   const updSlab = (id: number, field: keyof SlabRow, val: string) =>
//     setSlabs((p) => p.map((s) => (s.id === id ? { ...s, [field]: val } : s)))

//   /* ───────────────────────────────────────────── */
//   /* Save  (POST /schemes/save  or  PUT /schemes/{id}/update) */
//   /* ───────────────────────────────────────────── */

//   const handleSave = async () => {
//     const errs = validate(scheme, rule)
//     if (Object.keys(errs).length) {
//       setErrors(errs)
//       showToast("Please fix the errors before saving.", "error")
//       return
//     }

//     setSaving(true)
//     try {
//       const payload = {
//         scheme: { ...scheme },
//         rule: {
//           ...rule,

//           // Invoice-value schemes have no qty concept — force these null
//           // rather than trusting leftover form state.
//           min_qty: rule.apply_level === "INVOICE_VALUE" ? null : rule.min_qty || null,
//           max_qty: rule.apply_level === "INVOICE_VALUE" ? null : rule.max_qty || null,

//           product_id:
//             rule.apply_level === "PRODUCT" && rule.product_id
//               ? Number(rule.product_id)
//               : null,

//           brand:
//             rule.apply_level === "BRAND"
//               ? rule.brand || null
//               : null,

//           category_name:
//             rule.apply_level === "CATEGORY"
//               ? rule.category_name || null
//               : null,
//         },
//         slabs: slabs.map(({ id: _id, ...rest }) => rest),
//       }

//       if (editingId !== null) {
//         // await api.put(`/schemes/${editingId}/update`, payload)
//         await api.put(`/schemes/${editingId}`, payload)
//         showToast(`Scheme "${scheme.scheme_name}" updated!`)
//       } else {
//         await api.post("/schemes/save", payload)
//         showToast(`Scheme "${scheme.scheme_name}" saved!`)
//       }

//       await fetchSchemes()
//       handleCloseForm()
//     } catch (err: unknown) {
//       console.error(err)
//       const msg =
//         (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
//         "Save failed. Please try again."
//       showToast(msg, "error")
//     } finally {
//       setSaving(false)
//     }
//   }

//   /* ───────────────────────────────────────────── */
//   /* Edit  (GET /schemes/{id})                      */
//   /*                                                 */
//   /* FIX: previously the form only opened *after*    */
//   /* the detail fetch succeeded — if that call was   */
//   /* slow, failed, or the endpoint shape changed,     */
//   /* clicking Edit appeared to do nothing at all.     */
//   /* Now we open the form immediately using the row's */
//   /* already-known data, then fill in the rest once   */
//   /* the detail call resolves. The UI always responds */
//   /* on click, even if the backend call has trouble.  */
//   /* ───────────────────────────────────────────── */

//   const handleEdit = (id: number) => {
//     const listItem = schemeList.find((s) => s.id === id)

//     // Open immediately with whatever we already know from the grid row.
//     setScheme(
//       listItem
//         ? {
//             scheme_name: listItem.scheme_name,
//             scheme_code: listItem.scheme_code,
//             scheme_type: listItem.scheme_type,
//             priority: listItem.priority,
//             start_date: listItem.start_date ?? "",
//             end_date: listItem.end_date ?? "",
//             status: listItem.status,
//             remarks: listItem.remarks ?? "",
//           }
//         : BLANK_SCHEME
//     )
//     setRule({
//       ...BLANK_RULE,
//       apply_level: listItem?.apply_level ?? "",
//       benefit_type: listItem?.benefit_type ?? "",
//     })
//     setSlabs([])
//     setSlabCounter(1)
//     setErrors({})
//     setEditingId(id)
//     setShowForm(true)
//     window.scrollTo({ top: 0, behavior: "smooth" })

//     // Now fetch the full detail (rule fields + slabs) in the background.
//     void loadSchemeDetail(id, !!listItem)
//   }

//   const loadSchemeDetail = async (id: number, hadListFallback: boolean) => {
//     setDetailLoading(true)
//     try {
//       const res = await api.get<SchemeDetail>(`/schemes/${id}`)
//       const { scheme: s, rule: r, slabs: sl } = res.data

//       setScheme({
//         scheme_name: s.scheme_name,
//         scheme_code: s.scheme_code,
//         scheme_type: s.scheme_type,
//         priority: s.priority,
//         start_date: s.start_date ?? "",
//         end_date: s.end_date ?? "",
//         status: s.status,
//         remarks: s.remarks ?? "",
//       })

//       setRule({
//         apply_level: r.apply_level ?? "",
//         benefit_type: r.benefit_type ?? "",
//         use_slabs: r.use_slabs ?? false,
//         min_qty: r.min_qty ?? "",
//         max_qty: r.max_qty ?? "",
//         min_value: r.min_value ?? "",
//         max_value: r.max_value ?? "",
//         product_id: r.product_id ? String(r.product_id) : "",
//         brand: r.brand ?? "",
//         category_name: r.category_name ?? "",
//         buy_qty: r.buy_qty ?? "",
//         free_qty: r.free_qty ?? "",
//         discount_percent: r.discount_percent ?? "",
//         flat_amount: r.flat_amount ?? "",
//         cashback_amount: r.cashback_amount ?? "",
//         gift_name: r.gift_name ?? "",
//       })

//       const restored = (sl ?? []).map((row, i) => ({
//         id: i + 1,
//         from_qty: String(row.from_qty ?? ""),
//         to_qty: String(row.to_qty ?? ""),
//         benefit_value: String(row.benefit_value ?? ""),
//         description: row.description ?? "",
//       }))
//       setSlabs(restored)
//       setSlabCounter(restored.length + 1)
//     } catch (err) {
//       console.error(err)
//       showToast(
//         hadListFallback
//           ? "Loaded basic details only — full rule/slab data failed to load."
//           : "Could not load scheme details.",
//         "error"
//       )
//     } finally {
//       setDetailLoading(false)
//     }
//   }

//   /* ───────────────────────────────────────────── */
//   /* Delete  (DELETE /schemes/{id})                 */
//   /* ───────────────────────────────────────────── */

//   const handleDelete = async (id: number) => {
//     const s = schemeList.find((x) => x.id === id)
//     if (!s || !window.confirm(`Delete scheme "${s.scheme_name}"?`)) return
//     try {
//       await api.delete(`/schemes/${id}`)
//       showToast("Scheme deleted.")
//       if (editingId === id) handleCloseForm()
//       await fetchSchemes()
//     } catch (err) {
//       console.error(err)
//       showToast("Delete failed.", "error")
//     }
//   }

//   /* ───────────────────────────────────────────── */
//   /* Form open / close / reset                      */
//   /* ───────────────────────────────────────────── */

//   const handleOpenForm = () => {
//     handleReset()
//     setShowForm(true)
//     setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50)
//   }

//   const handleCloseForm = () => {
//     setShowForm(false)
//     setEditingId(null)
//     handleReset()
//   }

//   const handleReset = () => {
//     setScheme(BLANK_SCHEME)
//     setRule(BLANK_RULE)
//     setSlabs([])
//     setSlabCounter(1)
//     setErrors({})
//   }

//   const showSlabs = rule.use_slabs && !!rule.benefit_type
//   const isInvoiceLevel = rule.apply_level === "INVOICE_VALUE"

//   /* ───────────────────────────────────────────── */
//   /* Apply-level target section                     */
//   /* ───────────────────────────────────────────── */

//   const renderApplyLevelTarget = () => {
//     if (!rule.apply_level) return null
//     return (
//       <div className="bg-indigo-50/60 border border-indigo-100 rounded-lg p-4 mt-3">
//         <p className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wide mb-2.5">
//           {LEVEL_LABELS[rule.apply_level]} Target
//         </p>

//         {rule.apply_level === "PRODUCT" && (
//           <div>
//             <label className={label}>Product</label>
//             {productsLoading ? (
//               <select className={`${inputOk} text-gray-400`} disabled>
//                 <option>Loading…</option>
//               </select>
//             ) : productsError ? (
//               <input
//                 className={inputOk}
//                 type="text"
//                 value={rule.product_id}
//                 placeholder="Enter product ID manually"
//                 onChange={(e) => setR("product_id", e.target.value)}
//               />
//             ) : (
//               <select className={inputOk} value={rule.product_id} onChange={(e) => setR("product_id", e.target.value)}>
//                 <option value="">Select product</option>
//                 {products.map((p) => (
//                   <option key={p.id} value={String(p.id)}>
//                     {p.code} - {p.product}
//                   </option>
//                 ))}
//               </select>
//             )}
//           </div>
//         )}

//         {rule.apply_level === "BRAND" && (
//           <div>
//             <label className={label}>Brand</label>
//             {productsLoading ? (
//               <select className={`${inputOk} text-gray-400`} disabled>
//                 <option>Loading…</option>
//               </select>
//             ) : productsError || brands.length === 0 ? (
//               <input
//                 className={inputOk}
//                 type="text"
//                 value={rule.brand}
//                 placeholder="Enter brand name"
//                 onChange={(e) => setR("brand", e.target.value)}
//               />
//             ) : (
//               <select className={inputOk} value={rule.brand} onChange={(e) => setR("brand", e.target.value)}>
//                 <option value="">Select brand</option>
//                 {brands.map((b) => (
//                   <option key={b} value={b}>
//                     {b}
//                   </option>
//                 ))}
//               </select>
//             )}
//           </div>
//         )}

//         {rule.apply_level === "CATEGORY" && (
//           <div>
//             <label className={label}>Category</label>
//             {productsLoading ? (
//               <select className={`${inputOk} text-gray-400`} disabled>
//                 <option>Loading…</option>
//               </select>
//             ) : productsError || categories.length === 0 ? (
//               <input
//                 className={inputOk}
//                 type="text"
//                 value={rule.category_name}
//                 placeholder="Enter category name"
//                 onChange={(e) => setR("category_name", e.target.value)}
//               />
//             ) : (
//               <select
//                 className={inputOk}
//                 value={rule.category_name}
//                 onChange={(e) => setR("category_name", e.target.value)}
//               >
//                 <option value="">Select category</option>
//                 {categories.map((c) => (
//                   <option key={c} value={c}>
//                     {c}
//                   </option>
//                 ))}
//               </select>
//             )}
//           </div>
//         )}

//         {rule.apply_level === "INVOICE_VALUE" && (
//           <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-4">
//             <p className="text-sm text-indigo-700 font-medium">
//               This scheme will be applied based on the total invoice value.
//             </p>
//           </div>
//         )}
//       </div>
//     )
//   }

//   /* ───────────────────────────────────────────── */
//   /* Render                                         */
//   /* ───────────────────────────────────────────── */

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 space-y-5" style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}>
//       {/* Toast */}
//       {toast && (
//         <div
//           className={`fixed top-4 right-4 z-[9999] flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium shadow-lg border ${
//             toast.type === "success"
//               ? "bg-emerald-50 text-emerald-700 border-emerald-200"
//               : toast.type === "error"
//               ? "bg-red-50 text-red-700 border-red-200"
//               : "bg-sky-50 text-sky-700 border-sky-200"
//           }`}
//         >
//           {toast.type === "success" ? (
//             <CheckCircle2 size={16} />
//           ) : toast.type === "error" ? (
//             <AlertCircle size={16} />
//           ) : (
//             <Info size={16} />
//           )}
//           {toast.msg}
//         </div>
//       )}

//       {/* ── HEADER ── */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">Scheme Master</h1>
//           <p className="text-sm text-gray-500 mt-0.5">Create and configure promotional schemes</p>
//         </div>
//         {!showForm ? (
//           <button onClick={handleOpenForm} className={btnPrimary}>
//             <Plus size={15} />
//             Add Scheme
//           </button>
//         ) : (
//           <button onClick={handleCloseForm} className={btnSecondary}>
//             <X size={15} />
//             Cancel
//           </button>
//         )}
//       </div>

//       {/* ── STAT CARDS ── */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//         {[
//           { label: "Total Schemes", value: schemeList.length, sub: "configured overall" },
//           { label: "Active", value: activeCount, sub: `${inactiveCount} inactive` },
//           { label: "With Slabs", value: withSlabsCount, sub: "slab-based benefits" },
//           { label: "Products Loaded", value: products.length, sub: productsError ? "load failed" : "for targeting" },
//         ].map((s) => (
//           <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
//             <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
//             <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
//             <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
//           </div>
//         ))}
//       </div>

//       {/* ══════════ FORM ══════════ */}
//       {showForm && (
//         <>
//           {editingId !== null && (
//             <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-sm text-amber-800">
//               <Pencil size={14} />
//               <span>
//                 Editing: <strong>{scheme.scheme_name || "…"}</strong>
//                 {scheme.scheme_code ? ` (${scheme.scheme_code})` : ""}
//               </span>
//               {detailLoading && (
//                 <span className="flex items-center gap-1 text-xs text-amber-600 ml-1">
//                   <Loader2 size={12} className="animate-spin" />
//                   loading full details…
//                 </span>
//               )}
//             </div>
//           )}

//           {errors.date && (
//             <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5 text-sm text-red-700">
//               <AlertCircle size={14} />
//               {errors.date}
//             </div>
//           )}

//           {/* ── SCHEME DETAILS ── */}
//           <div className={card}>
//             <div className={cardHeader}>
//               <div className={cardIconBox}>
//                 <Tag size={15} />
//               </div>
//               <span className={cardTitle}>Scheme Details</span>
//               <span
//                 className={`ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
//                   scheme.status === "ACTIVE"
//                     ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
//                     : "bg-gray-100 text-gray-400 border border-gray-200"
//                 }`}
//               >
//                 {scheme.status === "ACTIVE" ? "Active" : "Inactive"}
//               </span>
//             </div>
//             <div className="p-5 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
//                 <div>
//                   <label className={label}>Scheme Name *</label>
//                   <input
//                     className={errors.scheme_name ? inputErr : inputOk}
//                     type="text"
//                     value={scheme.scheme_name}
//                     placeholder="e.g. Summer Sale 2025"
//                     onChange={(e) => setS("scheme_name", e.target.value)}
//                   />
//                   {errors.scheme_name && <div className={errText}>{errors.scheme_name}</div>}
//                 </div>
//                 <div>
//                   <label className={label}>Scheme Code</label>
//                   <input
//                     className={inputOk}
//                     type="text"
//                     value={scheme.scheme_code}
//                     placeholder="e.g. SCH-001"
//                     onChange={(e) => setS("scheme_code", e.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label className={label}>Scheme Type *</label>
//                   <select
//                     className={errors.scheme_type ? inputErr : inputOk}
//                     value={scheme.scheme_type}
//                     onChange={(e) => setS("scheme_type", e.target.value)}
//                   >
//                     <option value="">Select type</option>
//                     <option value="QTY">Quantity</option>
//                     <option value="VALUE">Value</option>
//                   </select>
//                   {errors.scheme_type && <div className={errText}>{errors.scheme_type}</div>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
//                 <div>
//                   <label className={label}>Priority</label>
//                   <input
//                     className={inputOk}
//                     type="number"
//                     value={scheme.priority}
//                     min={1}
//                     onChange={(e) => setS("priority", Number(e.target.value))}
//                   />
//                 </div>
//                 <div>
//                   <label className={label}>Start Date</label>
//                   <input
//                     className={inputOk}
//                     type="date"
//                     value={scheme.start_date}
//                     onChange={(e) => setS("start_date", e.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label className={label}>End Date</label>
//                   <input
//                     className={inputOk}
//                     type="date"
//                     value={scheme.end_date}
//                     onChange={(e) => setS("end_date", e.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label className={label}>Status</label>
//                   <select className={inputOk} value={scheme.status} onChange={(e) => setS("status", e.target.value)}>
//                     <option value="ACTIVE">Active</option>
//                     <option value="INACTIVE">Inactive</option>
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className={label}>Remarks</label>
//                 <textarea
//                   className={`${inputOk} min-h-[64px] resize-y`}
//                   value={scheme.remarks}
//                   placeholder="Optional notes..."
//                   onChange={(e) => setS("remarks", e.target.value)}
//                 />
//               </div>
//             </div>
//           </div>

//           {/* ── RULE CONFIGURATION ── */}
//           <div className={card}>
//             <div className={cardHeader}>
//               <div className={cardIconBox}>
//                 <Settings2 size={15} />
//               </div>
//               <span className={cardTitle}>Rule Configuration</span>
//             </div>
//             <div className="p-5 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
//                 <div>
//                   <label className={label}>Apply Level *</label>
//                   <select
//                     className={errors.apply_level ? inputErr : inputOk}
//                     value={rule.apply_level}
//                     onChange={(e) => handleApplyLevelChange(e.target.value)}
//                   >
//                     <option value="">Select level</option>
//                     <option value="PRODUCT">Product</option>
//                     <option value="BRAND">Brand</option>
//                     <option value="CATEGORY">Category</option>
//                     <option value="INVOICE_VALUE">Invoice Value</option>
//                   </select>
//                   {errors.apply_level && <div className={errText}>{errors.apply_level}</div>}
//                 </div>
//                 <div>
//                   <label className={label}>Benefit Type *</label>
//                   <select
//                     className={errors.benefit_type ? inputErr : inputOk}
//                     value={rule.benefit_type}
//                     onChange={(e) => setR("benefit_type", e.target.value)}
//                   >
//                     <option value="">Select benefit</option>
//                     <option value="BUY_GET">Buy Get</option>
//                     <option value="DISCOUNT">Discount %</option>
//                     <option value="FLAT_AMOUNT">Flat Amount</option>
//                     <option value="CASHBACK">Cashback</option>
//                     <option value="GIFT">Gift</option>
//                   </select>
//                   {errors.benefit_type && <div className={errText}>{errors.benefit_type}</div>}
//                 </div>
//                 <div>
//                   <label className={label}>Use Slabs</label>
//                   <div className="flex items-center gap-2.5 py-1.5">
//                     <button
//                       type="button"
//                       onClick={() => setR("use_slabs", !rule.use_slabs)}
//                       aria-pressed={rule.use_slabs}
//                       aria-label="Toggle use slabs"
//                       className={`relative w-9 h-5 rounded-full transition-colors flex-shrink-0 ${
//                         rule.use_slabs ? "bg-indigo-600" : "bg-gray-200"
//                       }`}
//                     >
//                       <span
//                         className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${
//                           rule.use_slabs ? "left-[18px]" : "left-0.5"
//                         }`}
//                       />
//                     </button>
//                     <span className="text-sm text-gray-500">{rule.use_slabs ? "Yes" : "No"}</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="border-t border-gray-100 pt-4">
//                 <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-2.5">
//                   {isInvoiceLevel ? "Value Limits" : "Quantity & Value Limits"}
//                 </p>
//                 <div className={`grid grid-cols-2 gap-3.5 ${isInvoiceLevel ? "sm:grid-cols-2" : "sm:grid-cols-4"}`}>
//                   {!isInvoiceLevel && (
//                     <>
//                       <div>
//                         <label className={label}>Min Qty</label>
//                         <input
//                           className={inputOk}
//                           type="number"
//                           value={rule.min_qty}
//                           placeholder="e.g. 1"
//                           min={0}
//                           onChange={(e) => setR("min_qty", e.target.value)}
//                         />
//                       </div>
//                       <div>
//                         <label className={label}>Max Qty</label>
//                         <input
//                           className={inputOk}
//                           type="number"
//                           value={rule.max_qty}
//                           placeholder="e.g. 100"
//                           min={0}
//                           onChange={(e) => setR("max_qty", e.target.value)}
//                         />
//                       </div>
//                     </>
//                   )}
//                   <div>
//                     <label className={label}>Min Value (₹)</label>
//                     <input
//                       className={inputOk}
//                       type="number"
//                       value={rule.min_value}
//                       placeholder="e.g. 500"
//                       min={0}
//                       onChange={(e) => setR("min_value", e.target.value)}
//                     />
//                   </div>
//                   <div>
//                     <label className={label}>Max Value (₹)</label>
//                     <input
//                       className={inputOk}
//                       type="number"
//                       value={rule.max_value}
//                       placeholder="e.g. 5000"
//                       min={0}
//                       onChange={(e) => setR("max_value", e.target.value)}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {renderApplyLevelTarget()}

//               {rule.benefit_type && (
//                 <div className="bg-indigo-50/60 border border-indigo-100 rounded-lg p-4">
//                   <p className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wide mb-2.5">
//                     {BENEFIT_LABELS[rule.benefit_type]} Details
//                   </p>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
//                     {rule.benefit_type === "BUY_GET" && (
//                       <>
//                         <div>
//                           <label className={label}>Buy Qty</label>
//                           <input
//                             className={inputOk}
//                             type="number"
//                             value={rule.buy_qty}
//                             placeholder="e.g. 3"
//                             onChange={(e) => setR("buy_qty", e.target.value)}
//                           />
//                         </div>
//                         <div>
//                           <label className={label}>Free Qty</label>
//                           <input
//                             className={inputOk}
//                             type="number"
//                             value={rule.free_qty}
//                             placeholder="e.g. 1"
//                             onChange={(e) => setR("free_qty", e.target.value)}
//                           />
//                         </div>
//                       </>
//                     )}
//                     {rule.benefit_type === "DISCOUNT" && (
//                       <div>
//                         <label className={label}>Discount %</label>
//                         <input
//                           className={inputOk}
//                           type="number"
//                           value={rule.discount_percent}
//                           placeholder="e.g. 10"
//                           onChange={(e) => setR("discount_percent", e.target.value)}
//                         />
//                       </div>
//                     )}
//                     {rule.benefit_type === "FLAT_AMOUNT" && (
//                       <div>
//                         <label className={label}>Flat Amount (₹)</label>
//                         <input
//                           className={inputOk}
//                           type="number"
//                           value={rule.flat_amount}
//                           placeholder="e.g. 50"
//                           onChange={(e) => setR("flat_amount", e.target.value)}
//                         />
//                       </div>
//                     )}
//                     {rule.benefit_type === "CASHBACK" && (
//                       <div>
//                         <label className={label}>Cashback (₹)</label>
//                         <input
//                           className={inputOk}
//                           type="number"
//                           value={rule.cashback_amount}
//                           placeholder="e.g. 25"
//                           onChange={(e) => setR("cashback_amount", e.target.value)}
//                         />
//                       </div>
//                     )}
//                     {rule.benefit_type === "GIFT" && (
//                       <div>
//                         <label className={label}>Gift Name</label>
//                         <input
//                           className={inputOk}
//                           type="text"
//                           value={rule.gift_name}
//                           placeholder="e.g. Water Bottle"
//                           onChange={(e) => setR("gift_name", e.target.value)}
//                         />
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* ── SLAB CONFIGURATION ── */}
//           <div className={card}>
//             <div className={cardHeader}>
//               <div className={cardIconBox}>
//                 <Layers size={15} />
//               </div>
//               <span className={cardTitle}>Slab Configuration</span>
//             </div>
//             <div className="p-5">
//               {showSlabs && slabs.length > 0 && (
//                 <div className="flex gap-2.5 flex-wrap mb-3.5">
//                   <div className="bg-indigo-50 rounded-lg px-3.5 py-2 flex-1 min-w-[90px]">
//                     <p className="text-[10px] text-indigo-700 uppercase tracking-wide">Slabs</p>
//                     <p className="text-base font-semibold text-indigo-900">{slabs.length}</p>
//                   </div>
//                   <div className="bg-indigo-50 rounded-lg px-3.5 py-2 flex-1 min-w-[90px]">
//                     <p className="text-[10px] text-indigo-700 uppercase tracking-wide">Benefit</p>
//                     <p className="text-base font-semibold text-indigo-900">{BENEFIT_LABELS[rule.benefit_type] ?? "—"}</p>
//                   </div>
//                   <div className="bg-indigo-50 rounded-lg px-3.5 py-2 flex-1 min-w-[90px]">
//                     <p className="text-[10px] text-indigo-700 uppercase tracking-wide">Level</p>
//                     <p className="text-base font-semibold text-indigo-900">{LEVEL_LABELS[rule.apply_level] ?? "—"}</p>
//                   </div>
//                 </div>
//               )}

//               <div className="overflow-x-auto border border-gray-100 rounded-lg">
//                 <table className="w-full text-sm border-collapse min-w-[480px]">
//                   <thead>
//                     <tr className="bg-gray-50">
//                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left w-8">
//                         #
//                       </th>
//                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
//                         From Qty
//                       </th>
//                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
//                         To Qty
//                       </th>
//                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
//                         {getBenefitLabel()}
//                       </th>
//                       <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
//                         Description
//                       </th>
//                       <th className="px-3 py-2.5 w-9" />
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {!showSlabs ? (
//                       <tr>
//                         <td colSpan={6} className="text-center py-7 text-gray-400 text-sm">
//                           {!rule.use_slabs ? 'Enable "Use Slabs" to configure slabs' : "Select a Benefit Type first"}
//                         </td>
//                       </tr>
//                     ) : slabs.length === 0 ? (
//                       <tr>
//                         <td colSpan={6} className="text-center py-7 text-gray-400 text-sm">
//                           Click "Add slab row" to define your first slab
//                         </td>
//                       </tr>
//                     ) : (
//                       slabs.map((slab, idx) => (
//                         <tr key={slab.id} className="border-t border-gray-100">
//                           <td className="px-3 py-1.5 text-center text-gray-400 font-medium">{idx + 1}</td>
//                           <td className="px-3 py-1.5">
//                             <input
//                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
//                               type="number"
//                               value={slab.from_qty}
//                               placeholder="1"
//                               onChange={(e) => updSlab(slab.id, "from_qty", e.target.value)}
//                             />
//                           </td>
//                           <td className="px-3 py-1.5">
//                             <input
//                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
//                               type="number"
//                               value={slab.to_qty}
//                               placeholder="50"
//                               onChange={(e) => updSlab(slab.id, "to_qty", e.target.value)}
//                             />
//                           </td>
//                           <td className="px-3 py-1.5">
//                             <input
//                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
//                               type={rule.benefit_type === "GIFT" ? "text" : "number"}
//                               value={slab.benefit_value}
//                               placeholder={getBenefitLabel()}
//                               onChange={(e) => updSlab(slab.id, "benefit_value", e.target.value)}
//                             />
//                           </td>
//                           <td className="px-3 py-1.5">
//                             <input
//                               className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
//                               type="text"
//                               value={slab.description}
//                               placeholder="Optional note"
//                               onChange={(e) => updSlab(slab.id, "description", e.target.value)}
//                             />
//                           </td>
//                           <td className="px-3 py-1.5 text-center">
//                             <button
//                               onClick={() => delSlab(slab.id)}
//                               aria-label="Delete slab"
//                               className="w-7 h-7 inline-flex items-center justify-center rounded-md text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
//                             >
//                               <Trash2 size={13} />
//                             </button>
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>

//               {showSlabs && (
//                 <button
//                   onClick={addSlab}
//                   className="inline-flex items-center gap-1.5 mt-3 px-3 py-2 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-lg text-xs font-medium hover:bg-indigo-100 transition-colors"
//                 >
//                   <Plus size={13} />
//                   Add slab row
//                 </button>
//               )}
//             </div>
//           </div>

//           {/* ── FOOTER ACTIONS ── */}
//           <div className="flex gap-2.5 flex-wrap">
//             <button onClick={handleSave} disabled={saving} className={btnPrimary}>
//               {saving ? (
//                 <>
//                   <Loader2 size={15} className="animate-spin" />
//                   Saving…
//                 </>
//               ) : (
//                 <>
//                   <Save size={15} />
//                   {editingId !== null ? "Update Scheme" : "Save Scheme"}
//                 </>
//               )}
//             </button>
//             <button onClick={handleCloseForm} disabled={saving} className={btnSecondary}>
//               <X size={15} />
//               Cancel
//             </button>
//           </div>
//         </>
//       )}

//       {/* ══════════ TOOLBAR ══════════ */}
//       <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
//         <div className="relative flex-1 min-w-[180px]">
//           <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search scheme name or code…"
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
//           />
//         </div>

//         <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
//           {(["all", "active", "inactive"] as const).map((s) => (
//             <button
//               key={s}
//               onClick={() => setStatusFilter(s)}
//               className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
//                 statusFilter === s
//                   ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               {s}
//             </button>
//           ))}
//         </div>

//         {(search || statusFilter !== "all") && (
//           <button
//             onClick={() => {
//               setSearch("")
//               setStatusFilter("all")
//             }}
//             className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors px-2 py-1"
//           >
//             Clear filters
//           </button>
//         )}
//       </div>

//       {/* ══════════ EXISTING SCHEMES GRID ══════════ */}
//       <div className={card}>
//         <div className={cardHeader}>
//           <div className={cardIconBox}>
//             <ClipboardList size={15} />
//           </div>
//           <span className={cardTitle}>Existing Schemes</span>
//           <span className="ml-auto text-xs text-indigo-500 font-medium">
//             {listLoading ? "Loading…" : `${filteredSchemes.length} record${filteredSchemes.length !== 1 ? "s" : ""}`}
//           </span>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse">
//             <thead>
//               <tr className="bg-indigo-600">
//                 {["Code", "Name", "Type", "Start Date", "End Date", "Status", "Benefit", "Actions"].map((h, i) => (
//                   <th
//                     key={h}
//                     className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide ${
//                       i === 7 ? "text-center" : "text-left"
//                     }`}
//                   >
//                     {h}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {listLoading ? (
//                 <tr>
//                   <td colSpan={8} className="text-center py-16 text-gray-400 text-sm">
//                     <span className="inline-flex items-center gap-2">
//                       <Loader2 size={15} className="animate-spin" />
//                       Loading schemes…
//                     </span>
//                   </td>
//                 </tr>
//               ) : paginatedSchemes.length === 0 ? (
//                 <tr>
//                   <td colSpan={8} className="text-center py-16 text-gray-400 text-sm">
//                     {schemeList.length === 0 ? (
//                       <>
//                         No schemes yet. Click <strong className="text-gray-500">+ Add Scheme</strong> to create one.
//                       </>
//                     ) : (
//                       "No schemes match your filters."
//                     )}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedSchemes.map((s, idx) => (
//                   <tr
//                     key={s.id}
//                     className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
//                       editingId === s.id ? "bg-indigo-50/60" : idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
//                     }`}
//                   >
//                     <td className="px-4 py-3 font-medium text-indigo-600">{s.scheme_code || "—"}</td>
//                     <td className="px-4 py-3 text-gray-700">{s.scheme_name}</td>
//                     <td className="px-4 py-3 text-gray-600">{s.scheme_type || "—"}</td>
//                     <td className="px-4 py-3 text-gray-600">{s.start_date || "—"}</td>
//                     <td className="px-4 py-3 text-gray-600">{s.end_date || "—"}</td>
//                     <td className="px-4 py-3">
//                       <span
//                         className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
//                           s.status === "ACTIVE"
//                             ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
//                             : "bg-gray-100 text-gray-400 border border-gray-200"
//                         }`}
//                       >
//                         {s.status === "ACTIVE" ? "Active" : "Inactive"}
//                       </span>
//                     </td>
//                     <td className="px-4 py-3 text-gray-600">{BENEFIT_LABELS[s.benefit_type] ?? "—"}</td>
//                     <td className="px-4 py-3">
//                       <div className="flex items-center justify-center gap-1.5">
//                         <button
//                           onClick={() => handleEdit(s.id)}
//                           className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
//                           aria-label={`Edit ${s.scheme_name}`}
//                         >
//                           <Pencil size={13} />
//                         </button>
//                         <button
//                           onClick={() => handleDelete(s.id)}
//                           className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
//                           aria-label={`Delete ${s.scheme_name}`}
//                         >
//                           <Trash2 size={13} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* ── FOOTER / PAGINATION ── */}
//         {!listLoading && filteredSchemes.length > 0 && (
//           <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
//             <p className="text-xs text-gray-400">
//               Showing{" "}
//               <span className="font-medium text-gray-600">
//                 {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredSchemes.length)}
//               </span>{" "}
//               of <span className="font-medium text-gray-600">{filteredSchemes.length}</span> scheme
//               {filteredSchemes.length !== 1 ? "s" : ""}
//               {filteredSchemes.length !== schemeList.length && (
//                 <span className="text-gray-400"> (filtered from {schemeList.length})</span>
//               )}
//             </p>

//             <div className="flex items-center gap-1">
//               <button
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 disabled={page === 1}
//                 className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                 aria-label="Previous page"
//               >
//                 <ChevronLeft size={14} />
//               </button>

//               {Array.from({ length: totalPages }, (_, i) => i + 1)
//                 .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
//                 .reduce<(number | "…")[]>((acc, p, i, arr) => {
//                   if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("…")
//                   acc.push(p)
//                   return acc
//                 }, [])
//                 .map((p, i) =>
//                   p === "…" ? (
//                     <span key={`ellipsis-${i}`} className="w-7 h-7 flex items-center justify-center text-xs text-gray-400">
//                       …
//                     </span>
//                   ) : (
//                     <button
//                       key={p}
//                       onClick={() => setPage(p as number)}
//                       className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
//                         page === p
//                           ? "bg-indigo-600 text-white border border-indigo-600"
//                           : "border border-gray-200 text-gray-500 hover:bg-gray-50"
//                       }`}
//                     >
//                       {p}
//                     </button>
//                   )
//                 )}

//               <button
//                 onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//                 disabled={page === totalPages}
//                 className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                 aria-label="Next page"
//               >
//                 <ChevronRight size={14} />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default SchemeMasterPage








"use client"

import React, { useEffect, useMemo, useState } from "react"
import { api } from "../../lib/api"
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Info,
  Tag,
  Settings2,
  Layers,
  ClipboardList,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

/* ───────────────────────────────────────────── */
/* Types                                          */
/* ───────────────────────────────────────────── */

interface Product {
  id: number
  product: string
  code: string
  brand: string
  category_name: string
}

interface SchemeState {
  scheme_name: string
  scheme_code: string
  scheme_type: string
  priority: number
  start_date: string
  end_date: string
  status: string
  remarks: string
}

interface RuleState {
  apply_level: string
  benefit_type: string
  use_slabs: boolean
  min_qty: string
  max_qty: string
  min_value: string
  max_value: string
  product_id: string
  brand: string
  category_name: string
  buy_qty: string
  free_qty: string
  discount_percent: string
  flat_amount: string
  cashback_amount: string
  gift_name: string
}

interface SlabRow {
  id: number
  from_qty: string
  to_qty: string
  benefit_value: string
  description: string
}

// Shape returned by GET /schemes/list
interface SchemeListItem {
  id: number
  scheme_name: string
  scheme_code: string
  scheme_type: string
  priority: number
  start_date: string
  end_date: string
  status: string
  remarks: string
  benefit_type: string // flattened from rule
  apply_level: string // flattened from rule
  slab_count: number
}

// Shape returned by GET /schemes/{id}/full  (full detail)
// Backend returns "rules" (a list), not a single "rule".
interface SchemeDetail {
  scheme: SchemeState & { id: number }
  rules: (RuleState & { id: number })[]
  slabs: (Omit<SlabRow, "id"> & { id: number })[]
}

interface FormErrors {
  scheme_name?: string
  scheme_type?: string
  apply_level?: string
  benefit_type?: string
  date?: string
}

/* ───────────────────────────────────────────── */
/* Constants                                      */
/* ───────────────────────────────────────────── */

const BENEFIT_LABELS: Record<string, string> = {
  BUY_GET: "Buy Get",
  DISCOUNT: "Discount",
  FLAT: "Flat Amt",
  CASHBACK: "Cashback",
  GIFT: "Gift",
}

const LEVEL_LABELS = {
  PRODUCT: "Product",
  BRAND: "Brand",
  CATEGORY: "Category",
  INVOICE_VALUE: "Invoice Value",
}

const BLANK_SCHEME: SchemeState = {
  scheme_name: "",
  scheme_code: "",
  scheme_type: "",
  priority: 1,
  start_date: "",
  end_date: "",
  status: "ACTIVE",
  remarks: "",
}

const BLANK_RULE: RuleState = {
  apply_level: "",
  benefit_type: "",
  use_slabs: false,
  min_qty: "",
  max_qty: "",
  min_value: "",
  max_value: "",
  product_id: "",
  brand: "",
  category_name: "",
  buy_qty: "",
  free_qty: "",
  discount_percent: "",
  flat_amount: "",
  cashback_amount: "",
  gift_name: "",
}

const PAGE_SIZE = 10

/* ───────────────────────────────────────────── */
/* Validation                                     */
/* ───────────────────────────────────────────── */

function validate(scheme: SchemeState, rule: RuleState): FormErrors {
  const e: FormErrors = {}
  if (!scheme.scheme_name.trim()) e.scheme_name = "Scheme name is required"
  if (!scheme.scheme_type) e.scheme_type = "Scheme type is required"
  if (!rule.apply_level) e.apply_level = "Apply level is required"
  if (!rule.benefit_type) e.benefit_type = "Benefit type is required"
  if (scheme.start_date && scheme.end_date && scheme.start_date > scheme.end_date)
    e.date = "End date must be on or after start date"
  return e
}

/* ───────────────────────────────────────────── */
/* Shared style tokens (Tailwind class strings)   */
/* ───────────────────────────────────────────── */

const inputBase =
  "w-full px-3 py-2 text-sm border rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
const inputOk = `${inputBase} border-gray-200`
const inputErr = `${inputBase} border-red-300 focus:ring-red-500/20 focus:border-red-400`
const label = "block text-[11px] font-medium text-gray-500 uppercase tracking-wide mb-1.5"
const errText = "text-[11px] text-red-500 mt-1"
const card = "bg-white border border-gray-100 rounded-xl overflow-hidden"
const cardHeader = "flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-100"
const cardIconBox = "w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0"
const cardTitle = "text-sm font-semibold text-gray-900"
const btnPrimary =
  "inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
const btnSecondary =
  "inline-flex items-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"

/* ───────────────────────────────────────────── */
/* Component                                      */
/* ───────────────────────────────────────────── */

const SchemeMasterPage: React.FC = () => {
  // ── UI state ──────────────────────────────────
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [detailLoading, setDetailLoading] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null)
  const [errors, setErrors] = useState<FormErrors>({})

  // ── Form state ────────────────────────────────
  const [scheme, setScheme] = useState<SchemeState>(BLANK_SCHEME)
  const [rule, setRule] = useState<RuleState>(BLANK_RULE)
  const [slabs, setSlabs] = useState<SlabRow[]>([])
  const [slabCounter, setSlabCounter] = useState(1)

  // ── Grid state ────────────────────────────────
  const [schemeList, setSchemeList] = useState<SchemeListItem[]>([])
  const [listLoading, setListLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all")
  const [page, setPage] = useState(1)

  // ── Products state ────────────────────────────
  const [products, setProducts] = useState<Product[]>([])
  const [productsLoading, setProductsLoading] = useState(false)
  const [productsError, setProductsError] = useState<string | null>(null)

  /* ───────────────────────────────────────────── */
  /* API calls                                      */
  /* ───────────────────────────────────────────── */

  const fetchProducts = async () => {
    setProductsLoading(true)
    setProductsError(null)
    try {
      const res = await api.get("/products/")
      setProducts(Array.isArray(res.data) ? res.data : [])
    } catch (err) {
      console.error(err)
      setProductsError("Could not load products.")
    } finally {
      setProductsLoading(false)
    }
  }

  // GET /schemes/list — flat list for grid. Falls back to GET /schemes/.
  const fetchSchemes = async () => {
    setListLoading(true)
    try {
      const res = await api.get("/schemes/list")
      setSchemeList(Array.isArray(res.data) ? res.data : [])
    } catch {
      try {
        const res2 = await api.get("/schemes/")
        setSchemeList(Array.isArray(res2.data) ? res2.data : [])
      } catch (err) {
        console.error("fetchSchemes failed", err)
        showToast("Could not load schemes list.", "error")
      }
    } finally {
      setListLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
    fetchSchemes()
  }, [])

  /* ───────────────────────────────────────────── */
  /* Derived                                        */
  /* ───────────────────────────────────────────── */

  const brands = useMemo(() => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(), [products])
  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category_name).filter(Boolean))].sort(),
    [products]
  )

  const activeCount = schemeList.filter((s) => s.status === "ACTIVE").length
  const inactiveCount = schemeList.length - activeCount
  const withSlabsCount = schemeList.filter((s) => s.slab_count > 0).length

  const filteredSchemes = useMemo(() => {
    const q = search.trim().toLowerCase()
    return schemeList.filter((s) => {
      const matchSearch =
        !q || s.scheme_name.toLowerCase().includes(q) || (s.scheme_code || "").toLowerCase().includes(q)
      const matchStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && s.status === "ACTIVE") ||
        (statusFilter === "inactive" && s.status !== "ACTIVE")
      return matchSearch && matchStatus
    })
  }, [schemeList, search, statusFilter])

  useEffect(() => {
    setPage(1)
  }, [search, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filteredSchemes.length / PAGE_SIZE))
  const paginatedSchemes = useMemo(
    () => filteredSchemes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredSchemes, page]
  )

  /* ───────────────────────────────────────────── */
  /* Helpers                                        */
  /* ───────────────────────────────────────────── */

  const setS = (f: keyof SchemeState, v: string | number) => {
    setScheme((p) => ({ ...p, [f]: v }))
    setErrors((e) => ({ ...e, [f]: undefined, date: undefined }))
  }

  const setR = (f: keyof RuleState, v: string | boolean) => {
    setRule((p) => ({ ...p, [f]: v }))
    setErrors((e) => ({ ...e, [f]: undefined }))
  }

  const handleApplyLevelChange = (level: string) => {
    // Switching to INVOICE_VALUE clears qty fields too — they're hidden for
    // this level and shouldn't be silently sent with stale values.
    setRule((p) => ({
      ...p,
      apply_level: level,
      product_id: "",
      brand: "",
      category_name: "",
      min_qty: level === "INVOICE_VALUE" ? "" : p.min_qty,
      max_qty: level === "INVOICE_VALUE" ? "" : p.max_qty,
    }))
    setErrors((e) => ({ ...e, apply_level: undefined }))
  }

  const getBenefitLabel = () =>
    ({
      BUY_GET: "Free Qty",
      DISCOUNT: "Discount %",
      FLAT: "Flat Amt (₹)",
      CASHBACK: "Cashback (₹)",
      GIFT: "Gift Name",
    }[rule.benefit_type] ?? "Benefit Value")

  const showToast = (msg: string, type: "success" | "error" | "info" = "success") => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  /* ───────────────────────────────────────────── */
  /* Slabs                                          */
  /* ───────────────────────────────────────────── */

  const addSlab = () => {
    setSlabs((p) => [...p, { id: slabCounter, from_qty: "", to_qty: "", benefit_value: "", description: "" }])
    setSlabCounter((n) => n + 1)
  }
  const delSlab = (id: number) => setSlabs((p) => p.filter((s) => s.id !== id))
  const updSlab = (id: number, field: keyof SlabRow, val: string) =>
    setSlabs((p) => p.map((s) => (s.id === id ? { ...s, [field]: val } : s)))

  /* ───────────────────────────────────────────── */
  /* Save  (POST /schemes/save  or  PUT /schemes/{id}/update) */
  /* ───────────────────────────────────────────── */

  const handleSave = async () => {
    const errs = validate(scheme, rule)
    if (Object.keys(errs).length) {
      setErrors(errs)
      showToast("Please fix the errors before saving.", "error")
      return
    }

    setSaving(true)
    try {
      const payload = {
        scheme: { ...scheme },
        rule: {
          ...rule,

          // Invoice-value schemes have no qty concept — force these null
          // rather than trusting leftover form state.
          min_qty: rule.apply_level === "INVOICE_VALUE" ? null : rule.min_qty || null,
          max_qty: rule.apply_level === "INVOICE_VALUE" ? null : rule.max_qty || null,

          product_id:
            rule.apply_level === "PRODUCT" && rule.product_id
              ? Number(rule.product_id)
              : null,

          brand:
            rule.apply_level === "BRAND"
              ? rule.brand || null
              : null,

          category_name:
            rule.apply_level === "CATEGORY"
              ? rule.category_name || null
              : null,
        },
        slabs: slabs.map(({ id: _id, ...rest }) => rest),
      }

      if (editingId !== null) {
        await api.put(`/schemes/${editingId}/update`, payload)
        showToast(`Scheme "${scheme.scheme_name}" updated!`)
      } else {
        await api.post("/schemes/save", payload)
        showToast(`Scheme "${scheme.scheme_name}" saved!`)
      }

      await fetchSchemes()
      handleCloseForm()
    } catch (err: unknown) {
      console.error(err)
      const msg =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        "Save failed. Please try again."
      showToast(msg, "error")
    } finally {
      setSaving(false)
    }
  }

  /* ───────────────────────────────────────────── */
  /* Edit  (GET /schemes/{id}/full)                 */
  /*                                                 */
  /* The form opens immediately using the row's      */
  /* already-known data, then fills in the rest once  */
  /* the detail call resolves. The UI always responds */
  /* on click, even if the backend call has trouble.  */
  /* ───────────────────────────────────────────── */

  const handleEdit = (id: number) => {
    const listItem = schemeList.find((s) => s.id === id)

    // Open immediately with whatever we already know from the grid row.
    setScheme(
      listItem
        ? {
            scheme_name: listItem.scheme_name,
            scheme_code: listItem.scheme_code,
            scheme_type: listItem.scheme_type,
            priority: listItem.priority,
            start_date: listItem.start_date ?? "",
            end_date: listItem.end_date ?? "",
            status: listItem.status,
            remarks: listItem.remarks ?? "",
          }
        : BLANK_SCHEME
    )
    setRule({
      ...BLANK_RULE,
      apply_level: listItem?.apply_level ?? "",
      benefit_type: listItem?.benefit_type ?? "",
    })
    setSlabs([])
    setSlabCounter(1)
    setErrors({})
    setEditingId(id)
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: "smooth" })

    // Now fetch the full detail (rule fields + slabs) in the background.
    void loadSchemeDetail(id, !!listItem)
  }

  const loadSchemeDetail = async (id: number, hadListFallback: boolean) => {
    setDetailLoading(true)
    try {
      const res = await api.get<SchemeDetail>(`/schemes/${id}/full`)
      const { scheme: s, rules, slabs: sl } = res.data
      const r = rules?.[0] ?? BLANK_RULE

      setScheme({
        scheme_name: s.scheme_name,
        scheme_code: s.scheme_code,
        scheme_type: s.scheme_type,
        priority: s.priority,
        start_date: s.start_date ?? "",
        end_date: s.end_date ?? "",
        status: s.status,
        remarks: s.remarks ?? "",
      })

      setRule({
        apply_level: r.apply_level ?? "",
        benefit_type: r.benefit_type ?? "",
        use_slabs: r.use_slabs ?? false,
        min_qty: r.min_qty ?? "",
        max_qty: r.max_qty ?? "",
        min_value: r.min_value ?? "",
        max_value: r.max_value ?? "",
        product_id: r.product_id ? String(r.product_id) : "",
        brand: r.brand ?? "",
        category_name: r.category_name ?? "",
        buy_qty: r.buy_qty ?? "",
        free_qty: r.free_qty ?? "",
        discount_percent: r.discount_percent ?? "",
        flat_amount: r.flat_amount ?? "",
        cashback_amount: r.cashback_amount ?? "",
        gift_name: r.gift_name ?? "",
      })

      const restored = (sl ?? []).map((row, i) => ({
        id: i + 1,
        from_qty: String(row.from_qty ?? ""),
        to_qty: String(row.to_qty ?? ""),
        benefit_value: String(row.benefit_value ?? ""),
        description: row.description ?? "",
      }))
      setSlabs(restored)
      setSlabCounter(restored.length + 1)
    } catch (err) {
      console.error(err)
      showToast(
        hadListFallback
          ? "Loaded basic details only — full rule/slab data failed to load."
          : "Could not load scheme details.",
        "error"
      )
    } finally {
      setDetailLoading(false)
    }
  }

  /* ───────────────────────────────────────────── */
  /* Delete  (DELETE /schemes/{id})                 */
  /* ───────────────────────────────────────────── */

  const handleDelete = async (id: number) => {
    const s = schemeList.find((x) => x.id === id)
    if (!s || !window.confirm(`Delete scheme "${s.scheme_name}"?`)) return
    try {
      await api.delete(`/schemes/${id}`)
      showToast("Scheme deleted.")
      if (editingId === id) handleCloseForm()
      await fetchSchemes()
    } catch (err) {
      console.error(err)
      showToast("Delete failed.", "error")
    }
  }

  /* ───────────────────────────────────────────── */
  /* Form open / close / reset                      */
  /* ───────────────────────────────────────────── */

  const handleOpenForm = () => {
    handleReset()
    setShowForm(true)
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingId(null)
    handleReset()
  }

  const handleReset = () => {
    setScheme(BLANK_SCHEME)
    setRule(BLANK_RULE)
    setSlabs([])
    setSlabCounter(1)
    setErrors({})
  }

  const showSlabs = rule.use_slabs && !!rule.benefit_type
  const isInvoiceLevel = rule.apply_level === "INVOICE_VALUE"

  /* ───────────────────────────────────────────── */
  /* Apply-level target section                     */
  /* ───────────────────────────────────────────── */

  const renderApplyLevelTarget = () => {
    if (!rule.apply_level) return null
    return (
      <div className="bg-indigo-50/60 border border-indigo-100 rounded-lg p-4 mt-3">
        <p className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wide mb-2.5">
          {LEVEL_LABELS[rule.apply_level]} Target
        </p>

        {rule.apply_level === "PRODUCT" && (
          <div>
            <label className={label}>Product</label>
            {productsLoading ? (
              <select className={`${inputOk} text-gray-400`} disabled>
                <option>Loading…</option>
              </select>
            ) : productsError ? (
              <input
                className={inputOk}
                type="text"
                value={rule.product_id}
                placeholder="Enter product ID manually"
                onChange={(e) => setR("product_id", e.target.value)}
              />
            ) : (
              <select className={inputOk} value={rule.product_id} onChange={(e) => setR("product_id", e.target.value)}>
                <option value="">Select product</option>
                {products.map((p) => (
                  <option key={p.id} value={String(p.id)}>
                    {p.code} - {p.product}
                  </option>
                ))}
              </select>
            )}
          </div>
        )}

        {rule.apply_level === "BRAND" && (
          <div>
            <label className={label}>Brand</label>
            {productsLoading ? (
              <select className={`${inputOk} text-gray-400`} disabled>
                <option>Loading…</option>
              </select>
            ) : productsError || brands.length === 0 ? (
              <input
                className={inputOk}
                type="text"
                value={rule.brand}
                placeholder="Enter brand name"
                onChange={(e) => setR("brand", e.target.value)}
              />
            ) : (
              <select className={inputOk} value={rule.brand} onChange={(e) => setR("brand", e.target.value)}>
                <option value="">Select brand</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            )}
          </div>
        )}

        {rule.apply_level === "CATEGORY" && (
          <div>
            <label className={label}>Category</label>
            {productsLoading ? (
              <select className={`${inputOk} text-gray-400`} disabled>
                <option>Loading…</option>
              </select>
            ) : productsError || categories.length === 0 ? (
              <input
                className={inputOk}
                type="text"
                value={rule.category_name}
                placeholder="Enter category name"
                onChange={(e) => setR("category_name", e.target.value)}
              />
            ) : (
              <select
                className={inputOk}
                value={rule.category_name}
                onChange={(e) => setR("category_name", e.target.value)}
              >
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            )}
          </div>
        )}

        {rule.apply_level === "INVOICE_VALUE" && (
          <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-4">
            <p className="text-sm text-indigo-700 font-medium">
              This scheme will be applied based on the total invoice value.
            </p>
          </div>
        )}
      </div>
    )
  }

  /* ───────────────────────────────────────────── */
  /* Render                                         */
  /* ───────────────────────────────────────────── */

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-5" style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}>
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-[9999] flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium shadow-lg border ${
            toast.type === "success"
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : toast.type === "error"
              ? "bg-red-50 text-red-700 border-red-200"
              : "bg-sky-50 text-sky-700 border-sky-200"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : toast.type === "error" ? (
            <AlertCircle size={16} />
          ) : (
            <Info size={16} />
          )}
          {toast.msg}
        </div>
      )}

      {/* ── HEADER ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">Scheme Master</h1>
          <p className="text-sm text-gray-500 mt-0.5">Create and configure promotional schemes</p>
        </div>
        {!showForm ? (
          <button onClick={handleOpenForm} className={btnPrimary}>
            <Plus size={15} />
            Add Scheme
          </button>
        ) : (
          <button onClick={handleCloseForm} className={btnSecondary}>
            <X size={15} />
            Cancel
          </button>
        )}
      </div>

      {/* ── STAT CARDS ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Schemes", value: schemeList.length, sub: "configured overall" },
          { label: "Active", value: activeCount, sub: `${inactiveCount} inactive` },
          { label: "With Slabs", value: withSlabsCount, sub: "slab-based benefits" },
          { label: "Products Loaded", value: products.length, sub: productsError ? "load failed" : "for targeting" },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5">
            <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">{s.label}</p>
            <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
            <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* ══════════ FORM ══════════ */}
      {showForm && (
        <>
          {editingId !== null && (
            <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-sm text-amber-800">
              <Pencil size={14} />
              <span>
                Editing: <strong>{scheme.scheme_name || "…"}</strong>
                {scheme.scheme_code ? ` (${scheme.scheme_code})` : ""}
              </span>
              {detailLoading && (
                <span className="flex items-center gap-1 text-xs text-amber-600 ml-1">
                  <Loader2 size={12} className="animate-spin" />
                  loading full details…
                </span>
              )}
            </div>
          )}

          {errors.date && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5 text-sm text-red-700">
              <AlertCircle size={14} />
              {errors.date}
            </div>
          )}

          {/* ── SCHEME DETAILS ── */}
          <div className={card}>
            <div className={cardHeader}>
              <div className={cardIconBox}>
                <Tag size={15} />
              </div>
              <span className={cardTitle}>Scheme Details</span>
              <span
                className={`ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                  scheme.status === "ACTIVE"
                    ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                    : "bg-gray-100 text-gray-400 border border-gray-200"
                }`}
              >
                {scheme.status === "ACTIVE" ? "Active" : "Inactive"}
              </span>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className={label}>Scheme Name *</label>
                  <input
                    className={errors.scheme_name ? inputErr : inputOk}
                    type="text"
                    value={scheme.scheme_name}
                    placeholder="e.g. Summer Sale 2025"
                    onChange={(e) => setS("scheme_name", e.target.value)}
                  />
                  {errors.scheme_name && <div className={errText}>{errors.scheme_name}</div>}
                </div>
                <div>
                  <label className={label}>Scheme Code</label>
                  <input
                    className={inputOk}
                    type="text"
                    value={scheme.scheme_code}
                    placeholder="e.g. SCH-001"
                    onChange={(e) => setS("scheme_code", e.target.value)}
                  />
                </div>
                <div>
                  <label className={label}>Scheme Type *</label>
                  <select
                    className={errors.scheme_type ? inputErr : inputOk}
                    value={scheme.scheme_type}
                    onChange={(e) => setS("scheme_type", e.target.value)}
                  >
                    <option value="">Select type</option>
                    <option value="QTY">Quantity</option>
                    <option value="VALUE">Value</option>
                  </select>
                  {errors.scheme_type && <div className={errText}>{errors.scheme_type}</div>}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <div>
                  <label className={label}>Priority</label>
                  <input
                    className={inputOk}
                    type="number"
                    value={scheme.priority}
                    min={1}
                    onChange={(e) => setS("priority", Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className={label}>Start Date</label>
                  <input
                    className={inputOk}
                    type="date"
                    value={scheme.start_date}
                    onChange={(e) => setS("start_date", e.target.value)}
                  />
                </div>
                <div>
                  <label className={label}>End Date</label>
                  <input
                    className={inputOk}
                    type="date"
                    value={scheme.end_date}
                    onChange={(e) => setS("end_date", e.target.value)}
                  />
                </div>
                <div>
                  <label className={label}>Status</label>
                  <select className={inputOk} value={scheme.status} onChange={(e) => setS("status", e.target.value)}>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={label}>Remarks</label>
                <textarea
                  className={`${inputOk} min-h-[64px] resize-y`}
                  value={scheme.remarks}
                  placeholder="Optional notes..."
                  onChange={(e) => setS("remarks", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* ── RULE CONFIGURATION ── */}
          <div className={card}>
            <div className={cardHeader}>
              <div className={cardIconBox}>
                <Settings2 size={15} />
              </div>
              <span className={cardTitle}>Rule Configuration</span>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className={label}>Apply Level *</label>
                  <select
                    className={errors.apply_level ? inputErr : inputOk}
                    value={rule.apply_level}
                    onChange={(e) => handleApplyLevelChange(e.target.value)}
                  >
                    <option value="">Select level</option>
                    <option value="PRODUCT">Product</option>
                    <option value="BRAND">Brand</option>
                    <option value="CATEGORY">Category</option>
                    <option value="INVOICE_VALUE">Invoice Value</option>
                  </select>
                  {errors.apply_level && <div className={errText}>{errors.apply_level}</div>}
                </div>
                <div>
                  <label className={label}>Benefit Type *</label>
                  <select
                    className={errors.benefit_type ? inputErr : inputOk}
                    value={rule.benefit_type}
                    onChange={(e) => setR("benefit_type", e.target.value)}
                  >
                    <option value="">Select benefit</option>
                    <option value="BUY_GET">Buy Get</option>
                    <option value="DISCOUNT">Discount %</option>
                    <option value="FLAT">Flat Amount</option>
                    <option value="CASHBACK">Cashback</option>
                    <option value="GIFT">Gift</option>
                  </select>
                  {errors.benefit_type && <div className={errText}>{errors.benefit_type}</div>}
                </div>
                <div>
                  <label className={label}>Use Slabs</label>
                  <div className="flex items-center gap-2.5 py-1.5">
                    <button
                      type="button"
                      onClick={() => setR("use_slabs", !rule.use_slabs)}
                      aria-pressed={rule.use_slabs}
                      aria-label="Toggle use slabs"
                      className={`relative w-9 h-5 rounded-full transition-colors flex-shrink-0 ${
                        rule.use_slabs ? "bg-indigo-600" : "bg-gray-200"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${
                          rule.use_slabs ? "left-[18px]" : "left-0.5"
                        }`}
                      />
                    </button>
                    <span className="text-sm text-gray-500">{rule.use_slabs ? "Yes" : "No"}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-2.5">
                  {isInvoiceLevel ? "Value Limits" : "Quantity & Value Limits"}
                </p>
                <div className={`grid grid-cols-2 gap-3.5 ${isInvoiceLevel ? "sm:grid-cols-2" : "sm:grid-cols-4"}`}>
                  {!isInvoiceLevel && (
                    <>
                      <div>
                        <label className={label}>Min Qty</label>
                        <input
                          className={inputOk}
                          type="number"
                          value={rule.min_qty}
                          placeholder="e.g. 1"
                          min={0}
                          onChange={(e) => setR("min_qty", e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={label}>Max Qty</label>
                        <input
                          className={inputOk}
                          type="number"
                          value={rule.max_qty}
                          placeholder="e.g. 100"
                          min={0}
                          onChange={(e) => setR("max_qty", e.target.value)}
                        />
                      </div>
                    </>
                  )}
                  <div>
                    <label className={label}>Min Value (₹)</label>
                    <input
                      className={inputOk}
                      type="number"
                      value={rule.min_value}
                      placeholder="e.g. 500"
                      min={0}
                      onChange={(e) => setR("min_value", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={label}>Max Value (₹)</label>
                    <input
                      className={inputOk}
                      type="number"
                      value={rule.max_value}
                      placeholder="e.g. 5000"
                      min={0}
                      onChange={(e) => setR("max_value", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {renderApplyLevelTarget()}

              {rule.benefit_type && (
                <div className="bg-indigo-50/60 border border-indigo-100 rounded-lg p-4">
                  <p className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wide mb-2.5">
                    {BENEFIT_LABELS[rule.benefit_type]} Details
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {rule.benefit_type === "BUY_GET" && (
                      <>
                        <div>
                          <label className={label}>Buy Qty</label>
                          <input
                            className={inputOk}
                            type="number"
                            value={rule.buy_qty}
                            placeholder="e.g. 3"
                            onChange={(e) => setR("buy_qty", e.target.value)}
                          />
                        </div>
                        <div>
                          <label className={label}>Free Qty</label>
                          <input
                            className={inputOk}
                            type="number"
                            value={rule.free_qty}
                            placeholder="e.g. 1"
                            onChange={(e) => setR("free_qty", e.target.value)}
                          />
                        </div>
                      </>
                    )}
                    {rule.benefit_type === "DISCOUNT" && (
                      <div>
                        <label className={label}>Discount %</label>
                        <input
                          className={inputOk}
                          type="number"
                          value={rule.discount_percent}
                          placeholder="e.g. 10"
                          onChange={(e) => setR("discount_percent", e.target.value)}
                        />
                      </div>
                    )}
                    {rule.benefit_type === "FLAT" && (
                      <div>
                        <label className={label}>Flat Amount (₹)</label>
                        <input
                          className={inputOk}
                          type="number"
                          value={rule.flat_amount}
                          placeholder="e.g. 50"
                          onChange={(e) => setR("flat_amount", e.target.value)}
                        />
                      </div>
                    )}
                    {rule.benefit_type === "CASHBACK" && (
                      <div>
                        <label className={label}>Cashback (₹)</label>
                        <input
                          className={inputOk}
                          type="number"
                          value={rule.cashback_amount}
                          placeholder="e.g. 25"
                          onChange={(e) => setR("cashback_amount", e.target.value)}
                        />
                      </div>
                    )}
                    {rule.benefit_type === "GIFT" && (
                      <div>
                        <label className={label}>Gift Name</label>
                        <input
                          className={inputOk}
                          type="text"
                          value={rule.gift_name}
                          placeholder="e.g. Water Bottle"
                          onChange={(e) => setR("gift_name", e.target.value)}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── SLAB CONFIGURATION ── */}
          <div className={card}>
            <div className={cardHeader}>
              <div className={cardIconBox}>
                <Layers size={15} />
              </div>
              <span className={cardTitle}>Slab Configuration</span>
            </div>
            <div className="p-5">
              {showSlabs && slabs.length > 0 && (
                <div className="flex gap-2.5 flex-wrap mb-3.5">
                  <div className="bg-indigo-50 rounded-lg px-3.5 py-2 flex-1 min-w-[90px]">
                    <p className="text-[10px] text-indigo-700 uppercase tracking-wide">Slabs</p>
                    <p className="text-base font-semibold text-indigo-900">{slabs.length}</p>
                  </div>
                  <div className="bg-indigo-50 rounded-lg px-3.5 py-2 flex-1 min-w-[90px]">
                    <p className="text-[10px] text-indigo-700 uppercase tracking-wide">Benefit</p>
                    <p className="text-base font-semibold text-indigo-900">{BENEFIT_LABELS[rule.benefit_type] ?? "—"}</p>
                  </div>
                  <div className="bg-indigo-50 rounded-lg px-3.5 py-2 flex-1 min-w-[90px]">
                    <p className="text-[10px] text-indigo-700 uppercase tracking-wide">Level</p>
                    <p className="text-base font-semibold text-indigo-900">{LEVEL_LABELS[rule.apply_level] ?? "—"}</p>
                  </div>
                </div>
              )}

              <div className="overflow-x-auto border border-gray-100 rounded-lg">
                <table className="w-full text-sm border-collapse min-w-[480px]">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left w-8">
                        #
                      </th>
                      <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
                        From Qty
                      </th>
                      <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
                        To Qty
                      </th>
                      <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
                        {getBenefitLabel()}
                      </th>
                      <th className="px-3 py-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wide text-left">
                        Description
                      </th>
                      <th className="px-3 py-2.5 w-9" />
                    </tr>
                  </thead>
                  <tbody>
                    {!showSlabs ? (
                      <tr>
                        <td colSpan={6} className="text-center py-7 text-gray-400 text-sm">
                          {!rule.use_slabs ? 'Enable "Use Slabs" to configure slabs' : "Select a Benefit Type first"}
                        </td>
                      </tr>
                    ) : slabs.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-7 text-gray-400 text-sm">
                          Click "Add slab row" to define your first slab
                        </td>
                      </tr>
                    ) : (
                      slabs.map((slab, idx) => (
                        <tr key={slab.id} className="border-t border-gray-100">
                          <td className="px-3 py-1.5 text-center text-gray-400 font-medium">{idx + 1}</td>
                          <td className="px-3 py-1.5">
                            <input
                              className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
                              type="number"
                              value={slab.from_qty}
                              placeholder="1"
                              onChange={(e) => updSlab(slab.id, "from_qty", e.target.value)}
                            />
                          </td>
                          <td className="px-3 py-1.5">
                            <input
                              className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
                              type="number"
                              value={slab.to_qty}
                              placeholder="50"
                              onChange={(e) => updSlab(slab.id, "to_qty", e.target.value)}
                            />
                          </td>
                          <td className="px-3 py-1.5">
                            <input
                              className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
                              type={rule.benefit_type === "GIFT" ? "text" : "number"}
                              value={slab.benefit_value}
                              placeholder={getBenefitLabel()}
                              onChange={(e) => updSlab(slab.id, "benefit_value", e.target.value)}
                            />
                          </td>
                          <td className="px-3 py-1.5">
                            <input
                              className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
                              type="text"
                              value={slab.description}
                              placeholder="Optional note"
                              onChange={(e) => updSlab(slab.id, "description", e.target.value)}
                            />
                          </td>
                          <td className="px-3 py-1.5 text-center">
                            <button
                              onClick={() => delSlab(slab.id)}
                              aria-label="Delete slab"
                              className="w-7 h-7 inline-flex items-center justify-center rounded-md text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {showSlabs && (
                <button
                  onClick={addSlab}
                  className="inline-flex items-center gap-1.5 mt-3 px-3 py-2 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-lg text-xs font-medium hover:bg-indigo-100 transition-colors"
                >
                  <Plus size={13} />
                  Add slab row
                </button>
              )}
            </div>
          </div>

          {/* ── FOOTER ACTIONS ── */}
          <div className="flex gap-2.5 flex-wrap">
            <button onClick={handleSave} disabled={saving} className={btnPrimary}>
              {saving ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save size={15} />
                  {editingId !== null ? "Update Scheme" : "Save Scheme"}
                </>
              )}
            </button>
            <button onClick={handleCloseForm} disabled={saving} className={btnSecondary}>
              <X size={15} />
              Cancel
            </button>
          </div>
        </>
      )}

      {/* ══════════ TOOLBAR ══════════ */}
      <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search scheme name or code…"
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          {(["all", "active", "inactive"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
                statusFilter === s
                  ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {(search || statusFilter !== "all") && (
          <button
            onClick={() => {
              setSearch("")
              setStatusFilter("all")
            }}
            className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors px-2 py-1"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* ══════════ EXISTING SCHEMES GRID ══════════ */}
      <div className={card}>
        <div className={cardHeader}>
          <div className={cardIconBox}>
            <ClipboardList size={15} />
          </div>
          <span className={cardTitle}>Existing Schemes</span>
          <span className="ml-auto text-xs text-indigo-500 font-medium">
            {listLoading ? "Loading…" : `${filteredSchemes.length} record${filteredSchemes.length !== 1 ? "s" : ""}`}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-600">
                {["Code", "Name", "Type", "Start Date", "End Date", "Status", "Benefit", "Actions"].map((h, i) => (
                  <th
                    key={h}
                    className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide ${
                      i === 7 ? "text-center" : "text-left"
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {listLoading ? (
                <tr>
                  <td colSpan={8} className="text-center py-16 text-gray-400 text-sm">
                    <span className="inline-flex items-center gap-2">
                      <Loader2 size={15} className="animate-spin" />
                      Loading schemes…
                    </span>
                  </td>
                </tr>
              ) : paginatedSchemes.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-16 text-gray-400 text-sm">
                    {schemeList.length === 0 ? (
                      <>
                        No schemes yet. Click <strong className="text-gray-500">+ Add Scheme</strong> to create one.
                      </>
                    ) : (
                      "No schemes match your filters."
                    )}
                  </td>
                </tr>
              ) : (
                paginatedSchemes.map((s, idx) => (
                  <tr
                    key={s.id}
                    className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
                      editingId === s.id ? "bg-indigo-50/60" : idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                    }`}
                  >
                    <td className="px-4 py-3 font-medium text-indigo-600">{s.scheme_code || "—"}</td>
                    <td className="px-4 py-3 text-gray-700">{s.scheme_name}</td>
                    <td className="px-4 py-3 text-gray-600">{s.scheme_type || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{s.start_date || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{s.end_date || "—"}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          s.status === "ACTIVE"
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                            : "bg-gray-100 text-gray-400 border border-gray-200"
                        }`}
                      >
                        {s.status === "ACTIVE" ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{BENEFIT_LABELS[s.benefit_type] ?? "—"}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => handleEdit(s.id)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                          aria-label={`Edit ${s.scheme_name}`}
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(s.id)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
                          aria-label={`Delete ${s.scheme_name}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ── FOOTER / PAGINATION ── */}
        {!listLoading && filteredSchemes.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
            <p className="text-xs text-gray-400">
              Showing{" "}
              <span className="font-medium text-gray-600">
                {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredSchemes.length)}
              </span>{" "}
              of <span className="font-medium text-gray-600">{filteredSchemes.length}</span> scheme
              {filteredSchemes.length !== 1 ? "s" : ""}
              {filteredSchemes.length !== schemeList.length && (
                <span className="text-gray-400"> (filtered from {schemeList.length})</span>
              )}
            </p>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous page"
              >
                <ChevronLeft size={14} />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                .reduce<(number | "…")[]>((acc, p, i, arr) => {
                  if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("…")
                  acc.push(p)
                  return acc
                }, [])
                .map((p, i) =>
                  p === "…" ? (
                    <span key={`ellipsis-${i}`} className="w-7 h-7 flex items-center justify-center text-xs text-gray-400">
                      …
                    </span>
                  ) : (
                    <button
                      key={p}
                      onClick={() => setPage(p as number)}
                      className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                        page === p
                          ? "bg-indigo-600 text-white border border-indigo-600"
                          : "border border-gray-200 text-gray-500 hover:bg-gray-50"
                      }`}
                    >
                      {p}
                    </button>
                  )
                )}

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Next page"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SchemeMasterPage