import React, { useState } from "react";
import {
  Receipt, IndianRupee, AlertTriangle, Download, ArrowRightLeft, PackageX,
} from "lucide-react";
import { api } from "../../lib/api";

interface Gstr3BResponse {
  period: { year: number; month: number };
  table_3_1_outward_taxable_supplies: { taxable_value: number; igst: number; cgst: number; sgst: number; cess: number };
  osup_zero_rated: { taxable_value: number };
  osup_nil_rated_exempt: { taxable_value: number };
  osup_non_gst: { taxable_value: number };
  isup_reverse_charge: { taxable_value: number; tax: number };
  table_4_eligible_itc_gross: { igst: number; cgst: number; sgst: number; cess: number };
  table_4_itc_reversed_rule_42_43: { igst: number; cgst: number; sgst: number };
  table_4_eligible_itc_net: { igst: number; cgst: number; sgst: number; cess: number };
  net_tax_payable: { igst: number; cgst: number; sgst: number; reverse_charge_payable: number; total: number };
  carried_forward_credit: number;
  source_record_counts: { outward_invoices: number; inward_invoices: number };
  not_yet_modeled: string[];
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function GSTR3BPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [data, setData] = useState<Gstr3BResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReport = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/reports/gstr3b-report", { params: { year, month } });
      setData(res.data);
    } catch (err) {
      console.error("GSTR-3B Report Error:", err);
      setError("Could not load GSTR-3B for this period.");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const money = (v: number | undefined) => `₹${(v ?? 0).toFixed(2)}`;

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">GSTR-3B</h1>
          <p className="text-sm text-gray-500">Net tax payable summary for the period</p>
        </div>
      </div>

      {/* PERIOD SELECTOR */}
      <div className="bg-white rounded-xl shadow p-4 mb-5 flex flex-col md:flex-row md:items-end gap-3">
        <div>
          <label className="text-xs text-gray-500 block mb-1">Month</label>
          <select
            className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
          >
            {MONTHS.map((m, i) => (
              <option key={m} value={i + 1}>{m}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Year</label>
          <select
            className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          >
            {[today.getFullYear(), today.getFullYear() - 1, today.getFullYear() - 2].map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
        <button
          onClick={fetchReport}
          disabled={loading}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
        >
          {loading ? "Loading…" : "Load GSTR-3B"}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-5 text-sm">
          {error}
        </div>
      )}

      {data && (
        <>
          {/* KPI */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
            <div className="bg-white rounded-xl shadow p-4">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Payable</p>
                  <h2 className="text-2xl font-bold">{money(data.net_tax_payable.total)}</h2>
                </div>
                <IndianRupee className="text-red-600" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow p-4">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-gray-500">Net IGST</p>
                  <h2 className="text-2xl font-bold">{money(data.net_tax_payable.igst)}</h2>
                </div>
                <Receipt className="text-indigo-600" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow p-4">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-gray-500">Net CGST + SGST</p>
                  <h2 className="text-2xl font-bold">{money(data.net_tax_payable.cgst + data.net_tax_payable.sgst)}</h2>
                </div>
                <Receipt className="text-blue-600" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow p-4">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-gray-500">Carried Forward Credit</p>
                  <h2 className="text-2xl font-bold">{money(data.carried_forward_credit)}</h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {data.source_record_counts.outward_invoices} sales / {data.source_record_counts.inward_invoices} purchase invoices
                  </p>
                </div>
                <ArrowRightLeft className="text-green-600" />
              </div>
            </div>
          </div>

          {/* TABLE 3.1 -- OUTWARD SUPPLIES */}
          <div className="bg-white rounded-xl shadow p-4 mb-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Table 3.1 — Outward Taxable Supplies</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div><p className="text-gray-500">Taxable Value</p><p className="font-semibold">{money(data.table_3_1_outward_taxable_supplies.taxable_value)}</p></div>
              <div><p className="text-gray-500">IGST</p><p className="font-semibold">{money(data.table_3_1_outward_taxable_supplies.igst)}</p></div>
              <div><p className="text-gray-500">CGST</p><p className="font-semibold">{money(data.table_3_1_outward_taxable_supplies.cgst)}</p></div>
              <div><p className="text-gray-500">SGST</p><p className="font-semibold">{money(data.table_3_1_outward_taxable_supplies.sgst)}</p></div>
            </div>
          </div>

          {/* ZERO-RATED / NIL / NON-GST / RCM */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <PackageX size={16} className="text-teal-600" /> Zero-rated / Nil-rated / Non-GST
              </h3>
              <div className="grid grid-cols-3 gap-3 text-sm">
                <div><p className="text-gray-500">Export/SEZ</p><p className="font-semibold">{money(data.osup_zero_rated.taxable_value)}</p></div>
                <div><p className="text-gray-500">Nil/Exempt</p><p className="font-semibold">{money(data.osup_nil_rated_exempt.taxable_value)}</p></div>
                <div><p className="text-gray-500">Non-GST</p><p className="font-semibold">{money(data.osup_non_gst.taxable_value)}</p></div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <ArrowRightLeft size={16} className="text-amber-600" /> Reverse Charge (Inward)
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><p className="text-gray-500">Taxable Value</p><p className="font-semibold">{money(data.isup_reverse_charge.taxable_value)}</p></div>
                <div><p className="text-gray-500">Tax Payable</p><p className="font-semibold">{money(data.isup_reverse_charge.tax)}</p></div>
              </div>
            </div>
          </div>

          {/* TABLE 4 -- ITC */}
          <div className="bg-white rounded-xl shadow p-4 mb-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Table 4 — Eligible Input Tax Credit</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="py-2 pr-4"></th>
                    <th className="py-2 pr-4">IGST</th>
                    <th className="py-2 pr-4">CGST</th>
                    <th className="py-2 pr-4">SGST</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 pr-4 text-gray-500">Gross ITC</td>
                    <td className="py-2 pr-4">{money(data.table_4_eligible_itc_gross.igst)}</td>
                    <td className="py-2 pr-4">{money(data.table_4_eligible_itc_gross.cgst)}</td>
                    <td className="py-2 pr-4">{money(data.table_4_eligible_itc_gross.sgst)}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 pr-4 text-gray-500">Reversed (Rule 42/43)</td>
                    <td className="py-2 pr-4 text-red-600">−{money(data.table_4_itc_reversed_rule_42_43.igst)}</td>
                    <td className="py-2 pr-4 text-red-600">−{money(data.table_4_itc_reversed_rule_42_43.cgst)}</td>
                    <td className="py-2 pr-4 text-red-600">−{money(data.table_4_itc_reversed_rule_42_43.sgst)}</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-semibold">Net ITC</td>
                    <td className="py-2 pr-4 font-semibold">{money(data.table_4_eligible_itc_net.igst)}</td>
                    <td className="py-2 pr-4 font-semibold">{money(data.table_4_eligible_itc_net.cgst)}</td>
                    <td className="py-2 pr-4 font-semibold">{money(data.table_4_eligible_itc_net.sgst)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* NOT YET MODELED -- shown plainly, matching what the backend states honestly */}
          {data.not_yet_modeled.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <AlertTriangle size={16} /> Not yet covered by this report
              </h3>
              <ul className="list-disc list-inside space-y-1">
                {data.not_yet_modeled.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          )}
        </>
      )}

      {!data && !loading && !error && (
        <div className="bg-white rounded-xl shadow p-8 text-center text-gray-400 text-sm">
          Select a period and click "Load GSTR-3B" to see the net tax payable summary.
        </div>
      )}
    </div>
  );
}
