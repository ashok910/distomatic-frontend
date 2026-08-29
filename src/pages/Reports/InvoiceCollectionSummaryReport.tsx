// import React, { useEffect, useState } from "react";
// import axios from "axios";

// interface Summary {
//   total_invoice_amount: number;
//   total_collection_amount: number;
//   total_outstanding: number;
//   paid_invoices: number;
//   pending_invoices: number;
// }

// interface Row {
//   beat_name: string;
//   outlet_name: string;
//   outlet_code: string;

//   invoice_amount: number;
//   invoice_date: string;
//   invoice_no: string;

//   invoice_balance: number;

//   payment_amount: number;
//   payment_date: string;
//   payment_ref: string;
//   payment_method: string;

//   invoice_status: string;
// }

// const InvoiceCollectionSummaryReport = () => {
//   const [rows, setRows] = useState<Row[]>([]);
//   const [summary, setSummary] = useState<Summary | null>(null);
//   const [loading, setLoading] = useState(false);

//   const fetchReport = async () => {
//     try {
//       setLoading(true);

//       const res = await axios.get(
//         "http://127.0.0.1:8000/reports/invoice-collection-summary"
//       );

//       setRows(res.data.rows || []);
//       setSummary(res.data.summary);
//     } catch (error) {
//       console.error(error);
//       alert("Failed to load report");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchReport();
//   }, []);

//   return (
//     <div className="container-fluid p-3">

//       <h2 className="mb-4">
//         Invoice Against Collection Summary Report
//       </h2>

//       {summary && (
//         <div className="row mb-4">

//           <div className="col-md-2">
//             <div className="card p-3">
//               <h6>Total Invoice</h6>
//               <h4>
//                 ₹{summary.total_invoice_amount.toLocaleString()}
//               </h4>
//             </div>
//           </div>

//           <div className="col-md-2">
//             <div className="card p-3">
//               <h6>Total Collection</h6>
//               <h4>
//                 ₹{summary.total_collection_amount.toLocaleString()}
//               </h4>
//             </div>
//           </div>

//           <div className="col-md-2">
//             <div className="card p-3">
//               <h6>Outstanding</h6>
//               <h4>
//                 ₹{summary.total_outstanding.toLocaleString()}
//               </h4>
//             </div>
//           </div>

//           <div className="col-md-2">
//             <div className="card p-3">
//               <h6>Paid Invoices</h6>
//               <h4>{summary.paid_invoices}</h4>
//             </div>
//           </div>

//           <div className="col-md-2">
//             <div className="card p-3">
//               <h6>Pending Invoices</h6>
//               <h4>{summary.pending_invoices}</h4>
//             </div>
//           </div>

//         </div>
//       )}

//       <div className="card">
//         <div className="card-body">

//           {loading ? (
//             <h4>Loading...</h4>
//           ) : (
//             <div style={{ overflowX: "auto" }}>
//               <table className="table table-bordered table-striped">

//                 <thead>
//                   <tr>
//                     <th>S.No</th>

//                     <th>Beat Name</th>

//                     <th>Outlet Name</th>

//                     <th>Outlet Code</th>

//                     <th>Invoice Amount</th>

//                     <th>Invoice Date</th>

//                     <th>Invoice No</th>

//                     <th>Invoice Balance</th>

//                     <th>Payment Amount</th>

//                     <th>Payment Date</th>

//                     <th>Payment Ref</th>

//                     <th>Payment Method</th>

//                     <th>Invoice Status</th>
//                   </tr>
//                 </thead>

//                 <tbody>

//                   {rows.map((row, index) => (
//                     <tr key={index}>

//                       <td>{index + 1}</td>

//                       <td>{row.beat_name}</td>

//                       <td>{row.outlet_name}</td>

//                       <td>{row.outlet_code}</td>

//                       <td>
//                         ₹{row.invoice_amount?.toLocaleString()}
//                       </td>

//                       <td>{row.invoice_date}</td>

//                       <td>{row.invoice_no}</td>

//                       <td>
//                         ₹{row.invoice_balance?.toLocaleString()}
//                       </td>

//                       <td>
//                         ₹{row.payment_amount?.toLocaleString()}
//                       </td>

//                       <td>{row.payment_date}</td>

//                       <td>{row.payment_ref}</td>

//                       <td>{row.payment_method}</td>

//                       <td>{row.invoice_status}</td>

//                     </tr>
//                   ))}

//                 </tbody>

//               </table>
//             </div>
//           )}

//         </div>
//       </div>

//     </div>
//   );
// };

// export default InvoiceCollectionSummaryReport;





import React, { useEffect, useState, useMemo } from "react";
import { api } from "../../lib/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

/* ─── Design Tokens ─────────────────────────────────────── */
// White + Indigo-600 palette
const C = {
  indigo600: "#4F46E5",
  indigo500: "#6366F1",
  indigo400: "#818CF8",
  indigo100: "#E0E7FF",
  indigo50:  "#EEF2FF",
  white:     "#FFFFFF",
  gray50:    "#F9FAFB",
  gray100:   "#F3F4F6",
  gray200:   "#E5E7EB",
  gray400:   "#9CA3AF",
  gray600:   "#4B5563",
  gray800:   "#1F2937",
  green:     "#10B981",
  amber:     "#F59E0B",
  red:       "#EF4444",
};

const PIE_COLORS = [C.indigo600, C.indigo400, C.gray200];

/* ─── Types ──────────────────────────────────────────────── */
interface Summary {
  total_invoice_amount: number;
  total_collection_amount: number;
  total_outstanding: number;
  paid_invoices: number;
  pending_invoices: number;
}

interface Row {
  beat_name: string;
  outlet_name: string;
  outlet_code: string;
  invoice_amount: number;
  invoice_date: string;
  invoice_no: string;
  invoice_balance: number;
  payment_amount: number;
  payment_date: string;
  payment_ref: string;
  payment_method: string;
  invoice_status: string;
}

/* ─── Helpers ─────────────────────────────────────────────── */
const fmt = (n: number) =>
  n != null ? `₹${n.toLocaleString("en-IN")}` : "—";

const statusColor = (s: string) => {
  if (!s) return {};
  const sl = s.toLowerCase();
  if (sl === "paid")
    return { background: "#D1FAE5", color: "#065F46", borderRadius: 999, padding: "2px 10px", fontSize: 12, fontWeight: 600 };
  if (sl === "pending")
    return { background: "#FEF3C7", color: "#92400E", borderRadius: 999, padding: "2px 10px", fontSize: 12, fontWeight: 600 };
  return { background: C.indigo100, color: C.indigo600, borderRadius: 999, padding: "2px 10px", fontSize: 12, fontWeight: 600 };
};

/* ─── Component ───────────────────────────────────────────── */
const InvoiceCollectionSummaryReport = () => {
  const [allRows, setAllRows] = useState<Row[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);

  // Filters
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [beatFilter, setBeatFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await api.get("/reports/invoice-collection-summary/");
      setAllRows(res.data.rows || []);
      setSummary(res.data.summary);
    } catch (error) {
      console.error(error);
      alert("Failed to load report");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  /* ── Derived filter options ── */
  const beats = useMemo(
    () => ["All", ...Array.from(new Set(allRows.map((r) => r.beat_name))).filter(Boolean)],
    [allRows]
  );
  const statuses = useMemo(
    () => ["All", ...Array.from(new Set(allRows.map((r) => r.invoice_status))).filter(Boolean)],
    [allRows]
  );

  /* ── Filtered rows ── */
  const rows = useMemo(() => {
    return allRows.filter((r) => {
      const d = r.invoice_date ? new Date(r.invoice_date) : null;
      if (fromDate && d && d < new Date(fromDate)) return false;
      if (toDate && d && d > new Date(toDate)) return false;
      if (beatFilter !== "All" && r.beat_name !== beatFilter) return false;
      if (statusFilter !== "All" && r.invoice_status !== statusFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        if (
          !r.outlet_name?.toLowerCase().includes(q) &&
          !r.outlet_code?.toLowerCase().includes(q) &&
          !r.invoice_no?.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [allRows, fromDate, toDate, beatFilter, statusFilter, search]);

  /* ── Computed summary for filtered rows ── */
  const filteredSummary = useMemo(() => {
    const totalInvoice = rows.reduce((a, r) => a + (r.invoice_amount || 0), 0);
    const totalCollection = rows.reduce((a, r) => a + (r.payment_amount || 0), 0);
    const outstanding = rows.reduce((a, r) => a + (r.invoice_balance || 0), 0);
    const paid = rows.filter((r) => r.invoice_status?.toLowerCase() === "paid").length;
    const pending = rows.filter((r) => r.invoice_status?.toLowerCase() !== "paid").length;
    return { totalInvoice, totalCollection, outstanding, paid, pending };
  }, [rows]);

  /* ── Chart 1: Invoice vs Collection by Beat ── */
  const beatChartData = useMemo(() => {
    const map: Record<string, { invoice: number; collection: number }> = {};
    rows.forEach((r) => {
      const key = r.beat_name || "Unknown";
      if (!map[key]) map[key] = { invoice: 0, collection: 0 };
      map[key].invoice += r.invoice_amount || 0;
      map[key].collection += r.payment_amount || 0;
    });
    return Object.entries(map).map(([beat, v]) => ({
      beat: beat.length > 12 ? beat.slice(0, 11) + "…" : beat,
      Invoice: v.invoice,
      Collection: v.collection,
    }));
  }, [rows]);

  /* ── Chart 2: Status Breakdown (Pie) ── */
  const statusChartData = useMemo(() => {
    const map: Record<string, number> = {};
    rows.forEach((r) => {
      const key = r.invoice_status || "Unknown";
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [rows]);

  const resetFilters = () => {
    setFromDate("");
    setToDate("");
    setBeatFilter("All");
    setStatusFilter("All");
    setSearch("");
  };

  /* ─────────────────────── Render ─────────────────────────── */
  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: C.gray50, minHeight: "100vh", padding: "28px 24px" }}>

      {/* ── Header ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: C.indigo600, display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.white} strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
          </svg>
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: C.gray800, letterSpacing: "-0.3px" }}>
            Invoice Against Collection
          </h1>
          <p style={{ margin: 0, fontSize: 13, color: C.gray400 }}>Summary Report</p>
        </div>
        <button
          onClick={fetchReport}
          style={{
            marginLeft: "auto", background: C.indigo600, color: C.white,
            border: "none", borderRadius: 8, padding: "8px 18px",
            fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
          </svg>
          Refresh
        </button>
      </div>

      {/* ── KPI Cards ── */}
      {(summary || rows.length > 0) && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "Total Invoice", value: fmt(filteredSummary.totalInvoice), accent: C.indigo600, icon: "📋" },
            { label: "Total Collection", value: fmt(filteredSummary.totalCollection), accent: C.green, icon: "💰" },
            { label: "Outstanding", value: fmt(filteredSummary.outstanding), accent: C.red, icon: "⏳" },
            { label: "Paid Invoices", value: String(filteredSummary.paid), accent: C.green, icon: "✅" },
            { label: "Pending Invoices", value: String(filteredSummary.pending), accent: C.amber, icon: "🔔" },
          ].map((card) => (
            <div key={card.label} style={{
              background: C.white, borderRadius: 14, padding: "18px 20px",
              boxShadow: "0 1px 4px rgba(0,0,0,.07)",
              borderTop: `3px solid ${card.accent}`
            }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{card.icon}</div>
              <p style={{ margin: 0, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.6px", color: C.gray400 }}>{card.label}</p>
              <p style={{ margin: "4px 0 0", fontSize: 20, fontWeight: 700, color: C.gray800 }}>{card.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* ── Filters ── */}
      <div style={{
        background: C.white, borderRadius: 14, padding: "18px 20px",
        boxShadow: "0 1px 4px rgba(0,0,0,.07)", marginBottom: 24
      }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-end" }}>
          {/* From Date */}
          <div>
            <label style={labelStyle}>From Date</label>
            <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} style={inputStyle} />
          </div>
          {/* To Date */}
          <div>
            <label style={labelStyle}>To Date</label>
            <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} style={inputStyle} />
          </div>
          {/* Beat */}
          <div>
            <label style={labelStyle}>Beat</label>
            <select value={beatFilter} onChange={e => setBeatFilter(e.target.value)} style={inputStyle}>
              {beats.map(b => <option key={b}>{b}</option>)}
            </select>
          </div>
          {/* Status */}
          <div>
            <label style={labelStyle}>Status</label>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={inputStyle}>
              {statuses.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          {/* Search */}
          <div style={{ flex: 1, minWidth: 180 }}>
            <label style={labelStyle}>Search</label>
            <input
              type="text" placeholder="Outlet / Invoice No…"
              value={search} onChange={e => setSearch(e.target.value)}
              style={{ ...inputStyle, width: "100%" }}
            />
          </div>
          {/* Reset */}
          <button onClick={resetFilters} style={resetBtnStyle}>
            Clear Filters
          </button>
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 12, color: C.gray400 }}>
          Showing <strong style={{ color: C.indigo600 }}>{rows.length}</strong> of {allRows.length} records
        </p>
      </div>

      {/* ── Charts Row ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 18, marginBottom: 24 }}>

        {/* Bar Chart */}
        <div style={chartCard}>
          <h3 style={chartTitle}>Invoice vs Collection by Beat</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={beatChartData} barGap={4} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.gray100} vertical={false} />
              <XAxis dataKey="beat" tick={{ fontSize: 11, fill: C.gray600 }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: C.gray400 }} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(v: number) => [`₹${v.toLocaleString("en-IN")}`, undefined]}
                contentStyle={{ borderRadius: 10, border: `1px solid ${C.gray200}`, fontSize: 12 }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Invoice" fill={C.indigo600} radius={[6, 6, 0, 0]} />
              <Bar dataKey="Collection" fill={C.indigo400} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div style={chartCard}>
          <h3 style={chartTitle}>Invoice Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={statusChartData}
                cx="50%" cy="50%"
                innerRadius={55} outerRadius={85}
                paddingAngle={3}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {statusChartData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${C.gray200}`, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 8 }}>
            {statusChartData.map((s, i) => (
              <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: C.gray600 }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: PIE_COLORS[i % PIE_COLORS.length], display: "inline-block" }} />
                {s.name} ({s.value})
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── Table ── */}
      <div style={{
        background: C.white, borderRadius: 14,
        boxShadow: "0 1px 4px rgba(0,0,0,.07)", overflow: "hidden"
      }}>
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${C.gray100}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: C.gray800 }}>Detail Records</h3>
          <span style={{ fontSize: 12, color: C.gray400 }}>{rows.length} entries</span>
        </div>

        {loading ? (
          <div style={{ padding: 60, textAlign: "center" }}>
            <div style={{ width: 36, height: 36, border: `3px solid ${C.indigo100}`, borderTop: `3px solid ${C.indigo600}`, borderRadius: "50%", margin: "0 auto 12px", animation: "spin 0.8s linear infinite" }} />
            <p style={{ color: C.gray400, fontSize: 14 }}>Loading data…</p>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: C.indigo600 }}>
                  {["#", "Beat", "Outlet", "Code", "Inv. Amt", "Inv. Date", "Inv. No", "Balance", "Paid Amt", "Pay Date", "Ref", "Method", "Status"].map(h => (
                    <th key={h} style={{
                      padding: "11px 14px", textAlign: "left",
                      color: C.white, fontWeight: 600, fontSize: 12,
                      letterSpacing: "0.4px", whiteSpace: "nowrap"
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={13} style={{ padding: 40, textAlign: "center", color: C.gray400 }}>
                      No records match the selected filters.
                    </td>
                  </tr>
                ) : rows.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? C.white : C.gray50, transition: "background .15s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = C.indigo50)}
                    onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? C.white : C.gray50)}
                  >
                    <td style={td}>{i + 1}</td>
                    <td style={{ ...td, fontWeight: 500 }}>{row.beat_name}</td>
                    <td style={{ ...td, fontWeight: 500 }}>{row.outlet_name}</td>
                    <td style={{ ...td, color: C.gray400, fontFamily: "monospace", fontSize: 12 }}>{row.outlet_code}</td>
                    <td style={{ ...td, fontWeight: 600, color: C.gray800 }}>{fmt(row.invoice_amount)}</td>
                    <td style={{ ...td, color: C.gray600 }}>{row.invoice_date}</td>
                    <td style={{ ...td, color: C.indigo600, fontWeight: 500, fontFamily: "monospace", fontSize: 12 }}>{row.invoice_no}</td>
                    <td style={{ ...td, color: C.red, fontWeight: 600 }}>{fmt(row.invoice_balance)}</td>
                    <td style={{ ...td, color: C.green, fontWeight: 600 }}>{fmt(row.payment_amount)}</td>
                    <td style={{ ...td, color: C.gray600 }}>{row.payment_date}</td>
                    <td style={{ ...td, fontFamily: "monospace", fontSize: 12 }}>{row.payment_ref}</td>
                    <td style={td}>{row.payment_method}</td>
                    <td style={td}>
                      <span style={statusColor(row.invoice_status)}>{row.invoice_status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};

/* ─── Shared mini-styles ─────────────────────────────────── */
const labelStyle: React.CSSProperties = {
  display: "block", fontSize: 11, fontWeight: 600,
  textTransform: "uppercase", letterSpacing: "0.5px",
  color: C.gray400, marginBottom: 4
};
const inputStyle: React.CSSProperties = {
  border: `1.5px solid ${C.gray200}`, borderRadius: 8,
  padding: "7px 12px", fontSize: 13, color: C.gray800,
  background: C.white, outline: "none", cursor: "pointer",
  transition: "border .15s"
};
const resetBtnStyle: React.CSSProperties = {
  background: C.white, color: C.indigo600,
  border: `1.5px solid ${C.indigo600}`,
  borderRadius: 8, padding: "8px 16px",
  fontSize: 13, fontWeight: 600, cursor: "pointer"
};
const chartCard: React.CSSProperties = {
  background: C.white, borderRadius: 14, padding: "18px 20px",
  boxShadow: "0 1px 4px rgba(0,0,0,.07)"
};
const chartTitle: React.CSSProperties = {
  margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: C.gray800
};
const td: React.CSSProperties = {
  padding: "10px 14px", color: C.gray600, whiteSpace: "nowrap"
};

export default InvoiceCollectionSummaryReport;