import React, { useEffect, useRef, useState } from "react";
import { FileEdit, CheckCircle2, XCircle, Clock, Plus, UploadCloud, RefreshCw, Info } from "lucide-react";
import { api } from "../../lib/api";

interface Product {
  id: number;
  product: string;
  gst: number;
}

interface RateChangeRequest {
  id: number;
  product_id: number;
  current_rate_snapshot: number;
  proposed_rate: number;
  source: string;
  confidence: string | null;
  hsn_code: string | null;
  effective_from: string | null;
  notification_reference: string | null;
  reason: string | null;
  status: string;
  rejection_reason: string | null;
  created_at: string;
}

interface StagingSkip {
  hsn_code: string;
  product_id: number | null;
  product: string | null;
  proposed_rate: number | null;
}

interface StagingResult {
  staged: RateChangeRequest[];
  staged_count: number;
  skipped_no_product: StagingSkip[];
  skipped_same_rate: StagingSkip[];
  skipped_duplicate: StagingSkip[];
  warning?: string | null;
}

const STATUS_STYLE: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-700",
  APPROVED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
};

const SOURCE_STYLE: Record<string, string> = {
  MANUAL: "bg-gray-100 text-gray-600",
  CBIC_NOTIFICATION: "bg-blue-100 text-blue-700",
  GSP_SYNC: "bg-purple-100 text-purple-700",
};

const SOURCE_LABEL: Record<string, string> = {
  MANUAL: "Manual",
  CBIC_NOTIFICATION: "CBIC PDF",
  GSP_SYNC: "GSP Sync",
};

const CONFIDENCE_STYLE: Record<string, string> = {
  HIGH: "bg-green-50 text-green-700 border border-green-200",
  MEDIUM: "bg-amber-50 text-amber-700 border border-amber-200",
  LOW: "bg-red-50 text-red-700 border border-red-200",
};

export default function GstRateChangesPage() {
  const [requests, setRequests] = useState<RateChangeRequest[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [productId, setProductId] = useState("");
  const [proposedRate, setProposedRate] = useState("");
  const [notificationRef, setNotificationRef] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // CBIC / GSP staging state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [syncingGsp, setSyncingGsp] = useState(false);
  const [stagingResult, setStagingResult] = useState<StagingResult | null>(null);
  const [stagingSource, setStagingSource] = useState<"CBIC_NOTIFICATION" | "GSP_SYNC" | null>(null);

  const load = async () => {
    try {
      const [reqRes, prodRes] = await Promise.all([
        api.get("/gst-compliance/rate-changes"),
        api.get("/products/"),
      ]);
      setRequests(reqRes.data || []);
      setProducts(prodRes.data || []);
    } catch (err) {
      console.error("Rate changes load error:", err);
    }
  };

  useEffect(() => { load(); }, []);

  const productName = (id: number) => products.find((p) => p.id === id)?.product || `#${id}`;

  const submitProposal = async () => {
    if (!productId || !proposedRate) return;
    try {
      setLoading(true);
      setError("");
      await api.post("/gst-compliance/rate-changes", {
        product_id: Number(productId),
        proposed_rate: Number(proposedRate),
        notification_reference: notificationRef || null,
        reason: reason || null,
      });
      setShowForm(false);
      setProductId(""); setProposedRate(""); setNotificationRef(""); setReason("");
      load();
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Could not propose this rate change.");
    } finally {
      setLoading(false);
    }
  };

  const approve = async (id: number) => {
    try {
      await api.post(`/gst-compliance/rate-changes/${id}/approve`);
      load();
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Could not approve.");
    }
  };

  const reject = async (id: number) => {
    const rejection_reason = prompt("Reason for rejecting this rate change (optional):") || undefined;
    try {
      await api.post(`/gst-compliance/rate-changes/${id}/reject`, { rejection_reason });
      load();
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Could not reject.");
    }
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setError("Only PDF files are supported for CBIC notifications.");
      return;
    }
    try {
      setUploading(true);
      setError("");
      setStagingResult(null);
      const formData = new FormData();
      formData.append("file", file);
      const res = await api.post("/gst-compliance/rate-changes/upload-cbic-notification", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStagingResult(res.data);
      setStagingSource("CBIC_NOTIFICATION");
      load();
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Could not parse this notification PDF.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const syncFromGsp = async () => {
    try {
      setSyncingGsp(true);
      setError("");
      setStagingResult(null);
      const res = await api.post("/gst-compliance/rate-changes/sync-from-gsp");
      setStagingResult(res.data);
      setStagingSource("GSP_SYNC");
      load();
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Could not sync rate changes from the GSP.");
    } finally {
      setSyncingGsp(false);
    }
  };

  const pending = requests.filter((r) => r.status === "PENDING");
  const decided = requests.filter((r) => r.status !== "PENDING");

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">GST Rate Changes</h1>
          <p className="text-sm text-gray-500">Proposed changes have zero effect until approved — from any source</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={handleFileSelected}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
          >
            <UploadCloud size={16} /> {uploading ? "Parsing…" : "Upload CBIC Notification"}
          </button>
          <button
            onClick={syncFromGsp}
            disabled={syncingGsp}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
          >
            <RefreshCw size={16} className={syncingGsp ? "animate-spin" : ""} /> {syncingGsp ? "Syncing…" : "Sync from GSP"}
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
          >
            <Plus size={16} /> Propose Manually
          </button>
        </div>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-5 text-sm">{error}</div>}

      {stagingResult && (
        <div className="bg-white rounded-xl shadow p-4 mb-5 border-l-4 border-indigo-500">
          <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <Info size={16} className="text-indigo-600" />
            {stagingSource === "CBIC_NOTIFICATION" ? "CBIC Notification Result" : "GSP Sync Result"}
          </h3>
          {stagingResult.warning && (
            <p className="text-sm text-amber-700 mb-2">{stagingResult.warning}</p>
          )}
          <p className="text-sm text-gray-700 mb-2">
            <span className="font-semibold text-green-700">{stagingResult.staged_count}</span> new rate change{stagingResult.staged_count === 1 ? "" : "s"} staged for approval below.
          </p>
          {stagingResult.skipped_same_rate.length > 0 && (
            <p className="text-xs text-gray-500">
              {stagingResult.skipped_same_rate.length} HSN match{stagingResult.skipped_same_rate.length === 1 ? "" : "es"} already at the proposed rate — nothing to change ({stagingResult.skipped_same_rate.map(s => s.product).filter(Boolean).join(", ")}).
            </p>
          )}
          {stagingResult.skipped_duplicate.length > 0 && (
            <p className="text-xs text-gray-500">
              {stagingResult.skipped_duplicate.length} already pending from an earlier upload/sync — not duplicated.
            </p>
          )}
          {stagingResult.skipped_no_product.length > 0 && (
            <p className="text-xs text-gray-500">
              {stagingResult.skipped_no_product.length} HSN code{stagingResult.skipped_no_product.length === 1 ? "" : "s"} in this document don't match any of your products: {stagingResult.skipped_no_product.map(s => s.hsn_code).join(", ")}.
            </p>
          )}
        </div>
      )}

      {showForm && (
        <div className="bg-white rounded-xl shadow p-4 mb-5 max-w-2xl">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <FileEdit size={16} className="text-indigo-600" /> Propose a Rate Change
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div>
              <label className="text-xs text-gray-500 block mb-1">Product</label>
              <select className="w-full border rounded-lg px-3 py-2 text-sm" value={productId} onChange={(e) => setProductId(e.target.value)}>
                <option value="">Select a product…</option>
                {products.map((p) => <option key={p.id} value={p.id}>{p.product} (current: {p.gst}%)</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Proposed Rate (%)</label>
              <input className="w-full border rounded-lg px-3 py-2 text-sm" type="number" step="0.01" value={proposedRate} onChange={(e) => setProposedRate(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Notification Reference</label>
              <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="e.g. 03/2026-Central Tax (Rate)" value={notificationRef} onChange={(e) => setNotificationRef(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Reason</label>
              <input className="w-full border rounded-lg px-3 py-2 text-sm" value={reason} onChange={(e) => setReason(e.target.value)} />
            </div>
          </div>
          <button onClick={submitProposal} disabled={loading || !productId || !proposedRate} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50">
            {loading ? "Submitting…" : "Submit Proposal"}
          </button>
        </div>
      )}

      <div className="bg-white rounded-xl shadow p-4 mb-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <Clock size={16} className="text-amber-600" /> Pending Approval ({pending.length})
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-2 pr-4">Product</th>
                <th className="py-2 pr-4">HSN</th>
                <th className="py-2 pr-4">Current</th>
                <th className="py-2 pr-4">Proposed</th>
                <th className="py-2 pr-4">Source</th>
                <th className="py-2 pr-4">Confidence</th>
                <th className="py-2 pr-4">Reference</th>
                <th className="py-2 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pending.map((r) => (
                <tr key={r.id} className="border-b last:border-0">
                  <td className="py-2 pr-4">{productName(r.product_id)}</td>
                  <td className="py-2 pr-4 text-xs text-gray-500">{r.hsn_code || "—"}</td>
                  <td className="py-2 pr-4">{r.current_rate_snapshot}%</td>
                  <td className="py-2 pr-4 font-semibold">{r.proposed_rate}%</td>

                  <td className="py-2 pr-4 text-xs font-medium text-gray-700">
                    {r.effective_from ? new Date(r.effective_from).toLocaleDateString() : "—"}
                  </td>
                  <td className="py-2 pr-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${SOURCE_STYLE[r.source] || SOURCE_STYLE.MANUAL}`}></span>
                      {SOURCE_LABEL[r.source] || r.source}
                  </td>
                  <td className="py-2 pr-4">
                    {r.confidence ? (
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${CONFIDENCE_STYLE[r.confidence] || ""}`}>
                        {r.confidence}
                      </span>
                    ) : "—"}
                  </td>
                  <td className="py-2 pr-4 text-xs text-gray-500 max-w-[220px] truncate" title={r.notification_reference || r.reason || ""}>
                    {r.notification_reference || r.reason || "—"}
                  </td>
                  <td className="py-2 pr-4">
                    <div className="flex gap-2">
                      <button onClick={() => approve(r.id)} className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-xs">
                        <CheckCircle2 size={14} /> Approve
                      </button>
                      <button onClick={() => reject(r.id)} className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg text-xs">
                        <XCircle size={14} /> Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {pending.length === 0 && <tr><td colSpan={9} className="py-4 text-center text-gray-400">Nothing pending.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-2 pr-4">Product</th>
                <th className="py-2 pr-4">HSN</th>
                <th className="py-2 pr-4">Current</th>
                <th className="py-2 pr-4">Proposed</th>
                <th className="py-2 pr-4">Effective</th>
                <th className="py-2 pr-4">Source</th>
                <th className="py-2 pr-4">Confidence</th>
                <th className="py-2 pr-4">Reference</th>
                <th className="py-2 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {decided.map((r) => (
                <tr key={r.id} className="border-b last:border-0">
                  <td className="py-2 pr-4">{productName(r.product_id)}</td>
                  <td className="py-2 pr-4">{r.current_rate_snapshot}% → {r.proposed_rate}%</td>
                  <td className="py-2 pr-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${SOURCE_STYLE[r.source] || SOURCE_STYLE.MANUAL}`}>
                      {SOURCE_LABEL[r.source] || r.source}
                    </span>
                  </td>
                  <td className="py-2 pr-4"><span className={`px-2 py-0.5 rounded-full text-xs font-bold ${STATUS_STYLE[r.status]}`}>{r.status}</span></td>
                </tr>
              ))}
              {decided.length === 0 && <tr><td colSpan={4} className="py-4 text-center text-gray-400">No history yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
