import React, { useEffect, useState } from "react";
import { ClipboardCheck, Send, KeyRound, CheckCircle2, AlertCircle, History } from "lucide-react";
import { api } from "../../lib/api";

interface Filing {
  id: number;
  year: number;
  month: number;
  status: string;
  reference_id: string | null;
  arn: string | null;
  failure_reason: string | null;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const STATUS_STYLE: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-700",
  INITIATED: "bg-blue-100 text-blue-700",
  OTP_REQUESTED: "bg-amber-100 text-amber-700",
  FILED: "bg-green-100 text-green-700",
};

export default function GSTFilingPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [gstin, setGstin] = useState("");
  const [otp, setOtp] = useState("");
  const [filing, setFiling] = useState<Filing | null>(null);
  const [history, setHistory] = useState<Filing[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadHistory = async () => {
    try {
      const res = await api.get("/gst-compliance/filings");
      setHistory(res.data || []);
    } catch (err) {
      console.error("Filing history error:", err);
    }
  };

  useEffect(() => { loadHistory(); }, []);

  const startFiling = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.post("/gst-compliance/filings", { year, month });
      setFiling(res.data);
      loadHistory();
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Could not start this filing.");
    } finally {
      setLoading(false);
    }
  };

  const initiate = async () => {
    if (!filing || !gstin) return;
    try {
      setLoading(true);
      setError("");
      const res = await api.post(`/gst-compliance/filings/${filing.id}/initiate`, { gstin });
      setFiling(res.data);
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Could not initiate filing.");
    } finally {
      setLoading(false);
    }
  };

  const requestOtp = async () => {
    if (!filing) return;
    try {
      setLoading(true);
      setError("");
      const res = await api.post(`/gst-compliance/filings/${filing.id}/request-otp`, { gstin });
      setFiling(res.data);
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Could not request OTP.");
    } finally {
      setLoading(false);
    }
  };

  const confirmFiling = async () => {
    if (!filing || !otp) return;
    try {
      setLoading(true);
      setError("");
      const res = await api.post(`/gst-compliance/filings/${filing.id}/confirm`, { gstin, otp });
      setFiling(res.data);
      loadHistory();
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Invalid OTP.");
    } finally {
      setLoading(false);
    }
  };

  const step = filing?.status || "NONE";

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">GST Filing</h1>
          <p className="text-sm text-gray-500">Draft → Initiate → OTP → Filed</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-5 text-sm flex items-center gap-2">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      <div className="bg-white rounded-xl shadow p-4 mb-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <ClipboardCheck size={16} className="text-indigo-600" /> Step 1 — Start a filing for a period
        </h3>
        <div className="flex flex-col md:flex-row md:items-end gap-3">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Month</label>
            <select className="border rounded-lg px-3 py-2 text-sm" value={month} onChange={(e) => setMonth(Number(e.target.value))} disabled={!!filing}>
              {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Year</label>
            <select className="border rounded-lg px-3 py-2 text-sm" value={year} onChange={(e) => setYear(Number(e.target.value))} disabled={!!filing}>
              {[today.getFullYear(), today.getFullYear() - 1].map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <button
            onClick={startFiling}
            disabled={loading || !!filing}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
          >
            {filing ? "Filing started" : "Start Filing"}
          </button>
        </div>
      </div>

      {filing && (
        <>
          <div className="bg-white rounded-xl shadow p-4 mb-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-700">
                Period: {MONTHS[filing.month - 1]} {filing.year}
              </h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_STYLE[filing.status] || "bg-gray-100 text-gray-700"}`}>
                {filing.status}
              </span>
            </div>

            {(step === "DRAFT" || step === "FAILED") && (
              <div className="flex flex-col md:flex-row md:items-end gap-3">
                <div className="flex-1">
                  <label className="text-xs text-gray-500 block mb-1">GSTIN</label>
                  <input
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                    placeholder="e.g. 33AAAAA1111A1Z5"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                  />
                </div>
                <button onClick={initiate} disabled={loading || !gstin} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50">
                  <Send size={16} /> Initiate
                </button>
              </div>
            )}

            {step === "INITIATED" && (
              <div className="flex items-center gap-3">
                <p className="text-sm text-gray-500">Reference: <span className="font-mono">{filing.reference_id}</span></p>
                <button onClick={requestOtp} disabled={loading} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50">
                  <KeyRound size={16} /> Request OTP
                </button>
              </div>
            )}

            {step === "OTP_REQUESTED" && (
              <div className="flex flex-col md:flex-row md:items-end gap-3">
                <div>
                  <label className="text-xs text-gray-500 block mb-1">Enter OTP</label>
                  <input
                    className="border rounded-lg px-3 py-2 text-sm"
                    placeholder="000000"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                  />
                </div>
                <button onClick={confirmFiling} disabled={loading || !otp} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50">
                  <CheckCircle2 size={16} /> Confirm &amp; File
                </button>
              </div>
            )}

            {step === "FILED" && (
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle2 size={18} />
                <p className="text-sm">Filed successfully. ARN: <span className="font-mono font-semibold">{filing.arn}</span></p>
              </div>
            )}
          </div>
        </>
      )}

      <div className="bg-white rounded-xl shadow p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <History size={16} className="text-gray-500" /> Filing History
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-2 pr-4">Period</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 pr-4">ARN</th>
              </tr>
            </thead>
            <tbody>
              {history.map((f) => (
                <tr key={f.id} className="border-b last:border-0">
                  <td className="py-2 pr-4">{MONTHS[f.month - 1]} {f.year}</td>
                  <td className="py-2 pr-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${STATUS_STYLE[f.status] || "bg-gray-100 text-gray-700"}`}>{f.status}</span>
                  </td>
                  <td className="py-2 pr-4 font-mono text-xs">{f.arn || "—"}</td>
                </tr>
              ))}
              {history.length === 0 && (
                <tr><td colSpan={3} className="py-4 text-center text-gray-400">No filings yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
