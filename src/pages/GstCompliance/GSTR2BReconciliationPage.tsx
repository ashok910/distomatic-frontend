import React, { useState } from "react";
import { GitCompare, CheckCircle2, AlertTriangle, HelpCircle, FileWarning } from "lucide-react";
import { api } from "../../lib/api";

interface ReconRecord {
  purchase_id?: number;
  purchase_no?: string;
  supplier_gstin?: string;
  supplier_invoice_number?: string;
  our_total?: number;
  gstr2b_total?: number;
  reason?: string;
}

interface ReconResponse {
  period: { year: number; month: number };
  matched: ReconRecord[];
  mismatched: ReconRecord[];
  missing_in_2b: ReconRecord[];
  no_matching_purchase: any[];
  unmatchable_purchases: ReconRecord[];
  counts: {
    matched: number; mismatched: number; missing_in_2b: number;
    no_matching_purchase: number; unmatchable_purchases: number;
  };
  provider_mode: string;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function GSTR2BReconciliationPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [gstin, setGstin] = useState("");
  const [data, setData] = useState<ReconResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"matched" | "mismatched" | "missing" | "unmatchable">("mismatched");

  const runReconciliation = async () => {
    if (!gstin) { setError("Enter your GSTIN first."); return; }
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/gst-compliance/gstr2b-reconciliation", { params: { gstin, year, month } });
      setData(res.data);
    } catch (err) {
      console.error("Reconciliation error:", err);
      setError("Could not run reconciliation for this period.");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const money = (v: number | undefined) => `₹${(v ?? 0).toFixed(2)}`;

  const activeRows: ReconRecord[] = data
    ? tab === "matched" ? data.matched
    : tab === "mismatched" ? data.mismatched
    : tab === "missing" ? data.missing_in_2b
    : data.unmatchable_purchases
    : [];

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">GSTR-2B Reconciliation</h1>
          <p className="text-sm text-gray-500">Match your recorded purchases against what your GSP shows suppliers have filed</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-4 mb-5 flex flex-col md:flex-row md:items-end gap-3">
        <div className="flex-1">
          <label className="text-xs text-gray-500 block mb-1">GSTIN</label>
          <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="e.g. 33AAAAA1111A1Z5" value={gstin} onChange={(e) => setGstin(e.target.value)} />
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Month</label>
          <select className="border rounded-lg px-3 py-2 text-sm" value={month} onChange={(e) => setMonth(Number(e.target.value))}>
            {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Year</label>
          <select className="border rounded-lg px-3 py-2 text-sm" value={year} onChange={(e) => setYear(Number(e.target.value))}>
            {[today.getFullYear(), today.getFullYear() - 1].map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <button onClick={runReconciliation} disabled={loading} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50">
          <GitCompare size={16} /> {loading ? "Running…" : "Run Reconciliation"}
        </button>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-5 text-sm">{error}</div>}

      {data && (
        <>
          {data.provider_mode === "mock" && (
            <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3 mb-5 text-xs">
              Running against a mock GSP connection — no real government data is being compared yet. Every purchase will show as "Missing in 2B" until a real GSP is connected.
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
            <button onClick={() => setTab("matched")} className={`bg-white rounded-xl shadow p-4 text-left ${tab === "matched" ? "ring-2 ring-indigo-500" : ""}`}>
              <div className="flex justify-between">
                <div><p className="text-sm text-gray-500">Matched</p><h2 className="text-2xl font-bold">{data.counts.matched}</h2></div>
                <CheckCircle2 className="text-green-600" />
              </div>
            </button>
            <button onClick={() => setTab("mismatched")} className={`bg-white rounded-xl shadow p-4 text-left ${tab === "mismatched" ? "ring-2 ring-indigo-500" : ""}`}>
              <div className="flex justify-between">
                <div><p className="text-sm text-gray-500">Mismatched</p><h2 className="text-2xl font-bold">{data.counts.mismatched}</h2></div>
                <AlertTriangle className="text-red-600" />
              </div>
            </button>
            <button onClick={() => setTab("missing")} className={`bg-white rounded-xl shadow p-4 text-left ${tab === "missing" ? "ring-2 ring-indigo-500" : ""}`}>
              <div className="flex justify-between">
                <div><p className="text-sm text-gray-500">Missing in 2B</p><h2 className="text-2xl font-bold">{data.counts.missing_in_2b}</h2></div>
                <HelpCircle className="text-amber-600" />
              </div>
            </button>
            <button onClick={() => setTab("unmatchable")} className={`bg-white rounded-xl shadow p-4 text-left ${tab === "unmatchable" ? "ring-2 ring-indigo-500" : ""}`}>
              <div className="flex justify-between">
                <div><p className="text-sm text-gray-500">Unmatchable</p><h2 className="text-2xl font-bold">{data.counts.unmatchable_purchases}</h2></div>
                <FileWarning className="text-gray-500" />
              </div>
            </button>
          </div>

          <div className="bg-white rounded-xl shadow p-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="py-2 pr-4">Purchase No.</th>
                    <th className="py-2 pr-4">Supplier GSTIN</th>
                    <th className="py-2 pr-4">Invoice No.</th>
                    {tab === "mismatched" && <><th className="py-2 pr-4">Our Total</th><th className="py-2 pr-4">GSTR-2B Total</th></>}
                    {tab === "missing" && <th className="py-2 pr-4">Our Total</th>}
                    {tab === "unmatchable" && <th className="py-2 pr-4">Reason</th>}
                  </tr>
                </thead>
                <tbody>
                  {activeRows.map((r, i) => (
                    <tr key={i} className="border-b last:border-0">
                      <td className="py-2 pr-4">{r.purchase_no || "—"}</td>
                      <td className="py-2 pr-4">{r.supplier_gstin || "—"}</td>
                      <td className="py-2 pr-4">{r.supplier_invoice_number || "—"}</td>
                      {tab === "mismatched" && <><td className="py-2 pr-4">{money(r.our_total)}</td><td className="py-2 pr-4">{money(r.gstr2b_total)}</td></>}
                      {tab === "missing" && <td className="py-2 pr-4">{money(r.our_total)}</td>}
                      {tab === "unmatchable" && <td className="py-2 pr-4 text-amber-700">{r.reason}</td>}
                    </tr>
                  ))}
                  {activeRows.length === 0 && (
                    <tr><td colSpan={5} className="py-4 text-center text-gray-400">Nothing in this category.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {!data && !loading && !error && (
        <div className="bg-white rounded-xl shadow p-8 text-center text-gray-400 text-sm">
          Enter your GSTIN and select a period to run reconciliation.
        </div>
      )}
    </div>
  );
}
