import React, { useEffect, useState } from "react";
import { Settings as SettingsIcon, Save, ShieldCheck, AlertTriangle, Building2 } from "lucide-react";
import { api } from "../../lib/api";

interface Settings {
  gsp_provider_mode: string;
  default_gstin: string | null;
}

interface OrgProfile {
  organization_name: string;
  state: string | null;
  state_code: string | null;
}

export default function GstSettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [mode, setMode] = useState("mock");
  const [gstin, setGstin] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // Organization's own state -- see get_organization_profile's
  // docstring for exactly why this matters: without it, GSTR-3B (and
  // every invoice) can never correctly detect an inter-state sale,
  // regardless of the customer's own state.
  const [orgProfile, setOrgProfile] = useState<OrgProfile | null>(null);
  const [orgState, setOrgState] = useState("");
  const [orgStateCode, setOrgStateCode] = useState("");
  const [orgSaving, setOrgSaving] = useState(false);
  const [orgSaved, setOrgSaved] = useState(false);
  const [orgError, setOrgError] = useState("");

  const loadOrgProfile = async () => {
    try {
      const res = await api.get("/gst-compliance/organization-profile");
      setOrgProfile(res.data);
      setOrgState(res.data.state || "");
      setOrgStateCode(res.data.state_code || "");
    } catch (err) {
      console.error("Organization profile load error:", err);
    }
  };

  const saveOrgProfile = async () => {
    try {
      setOrgSaving(true);
      setOrgError("");
      setOrgSaved(false);
      const res = await api.put("/gst-compliance/organization-profile", { state: orgState || null, state_code: orgStateCode || null });
      setOrgProfile(res.data);
      setOrgSaved(true);
    } catch (err: any) {
      setOrgError(err?.response?.data?.detail || "Could not save the organization's state.");
    } finally {
      setOrgSaving(false);
    }
  };

  const load = async () => {
    try {
      const res = await api.get("/gst-compliance/settings");
      setSettings(res.data);
      setMode(res.data.gsp_provider_mode);
      setGstin(res.data.default_gstin || "");
    } catch (err) {
      console.error("Settings load error:", err);
    }
  };

  useEffect(() => { load(); loadOrgProfile(); }, []);

  const save = async () => {
    try {
      setLoading(true);
      setError("");
      setSaved(false);
      const res = await api.put("/gst-compliance/settings", { gsp_provider_mode: mode, default_gstin: gstin || null });
      setSettings(res.data);
      setSaved(true);
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Could not save settings.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">GST Compliance Settings</h1>
          <p className="text-sm text-gray-500">GSP connection mode and default GSTIN</p>
        </div>
      </div>

      {/* ORGANIZATION PROFILE -- shown FIRST and prominently: without
          this, IGST can never be detected on any transaction at all,
          regardless of the customer's own state. */}
      <div className="bg-white rounded-xl shadow p-4 mb-5 max-w-xl">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <Building2 size={16} className="text-indigo-600" /> Your Organization's State
        </h3>
        {orgProfile && !orgProfile.state_code && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-3 mb-4 text-xs">
            Not set yet. Every sale is currently being treated as intra-state (CGST+SGST) regardless of where
            your customer actually is, because the system doesn't know your own organization's state. Set it
            below to fix this.
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">State Name</label>
            <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="e.g. Tamil Nadu" value={orgState} onChange={(e) => setOrgState(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">GST State Code</label>
            <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="e.g. 33" maxLength={2} value={orgStateCode} onChange={(e) => setOrgStateCode(e.target.value)} />
          </div>
        </div>
        {orgError && <p className="text-sm text-red-600 mb-3">{orgError}</p>}
        {orgSaved && <p className="text-sm text-green-700 mb-3 flex items-center gap-1"><ShieldCheck size={14} /> Saved.</p>}
        <button onClick={saveOrgProfile} disabled={orgSaving} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50">
          <Save size={16} /> {orgSaving ? "Saving…" : "Save"}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow p-4 mb-5 max-w-xl">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <SettingsIcon size={16} className="text-indigo-600" /> GSP Connection
        </h3>

        <div className="mb-4">
          <label className="text-xs text-gray-500 block mb-1">Mode</label>
          <select className="border rounded-lg px-3 py-2 text-sm w-full" value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="mock">Mock (testing only — never contacts a real GSP)</option>
            <option value="real">Real (live GSP connection)</option>
          </select>
        </div>

        {mode === "real" && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-lg p-3 mb-4 text-xs flex items-start gap-2">
            <AlertTriangle size={14} className="mt-0.5 flex-shrink-0" />
            Real GSP mode is not yet connected — a real GST Suvidha Provider needs actual credentials and integration
            work that hasn't been done yet. Switching to this mode now will cause filing and reconciliation to fail
            with a clear error until that's set up.
          </div>
        )}

        <div className="mb-4">
          <label className="text-xs text-gray-500 block mb-1">Default GSTIN</label>
          <input
            className="w-full border rounded-lg px-3 py-2 text-sm"
            placeholder="e.g. 33AAAAA1111A1Z5"
            value={gstin}
            onChange={(e) => setGstin(e.target.value)}
          />
        </div>

        {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
        {saved && (
          <p className="text-sm text-green-700 mb-3 flex items-center gap-1">
            <ShieldCheck size={14} /> Saved.
          </p>
        )}

        <button
          onClick={save}
          disabled={loading}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
        >
          <Save size={16} /> {loading ? "Saving…" : "Save Settings"}
        </button>
      </div>

      {settings && (
        <div className="bg-white rounded-xl shadow p-4 max-w-xl text-sm text-gray-500">
          Current live mode: <span className="font-semibold text-gray-700">{settings.gsp_provider_mode}</span> — takes
          effect immediately for filing and reconciliation, no restart needed.
        </div>
      )}
    </div>
  );
}
