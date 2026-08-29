// import React, { useState, useEffect } from "react";
// import {
//   Card,
//   Row,
//   Col,
//   Button,
//   Table,
//   Select,
//   DatePicker,
//   message,
// } from "antd";
// import { api } from "../../lib/api";

// const { Option } = Select;

// const AccountStatementReport = () => {
//   const [customerId, setCustomerId] = useState<number>();
//   const [customers, setCustomers] = useState<any[]>([]);
//   const [fromDate, setFromDate] = useState<any>();
//   const [toDate, setToDate] = useState<any>();

//   const [customer, setCustomer] = useState<any>(null);
//   const [summary, setSummary] = useState<any>(null);
//   const [tableData, setTableData] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchCustomers();
//   }, []);

//   const fetchCustomers = async () => {
//     try {
//       const res = await api.get("/customers");

//       console.log("Customers Response:", res.data);

//       setCustomers(res.data.data || res.data || []);
//     } catch (error) {
//       console.error(error);
//       message.error("Failed to load customers");
//     }
//   };

//   const fetchReport = async () => {
//     if (!customerId) {
//       message.error("Please select a customer");
//       return;
//     }

//     if (!fromDate || !toDate) {
//       message.error("Please select From Date and To Date");
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await api.get(
//         "/reports/account-statement",
//         {
//           params: {
//             customer_id: customerId,
//             from_date: fromDate.format("YYYY-MM-DD"),
//             to_date: toDate.format("YYYY-MM-DD"),
//           },
//         }
//       );

//       setCustomer(res.data.customer);
//       setSummary(res.data.summary);
//       setTableData(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//       message.error("Failed to load report");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const columns = [
//     {
//       title: "S.No",
//       dataIndex: "s_no",
//       width: 80,
//     },
//     {
//       title: "Date",
//       dataIndex: "date",
//       width: 200,
//     },
//     {
//       title: "Transaction Type",
//       dataIndex: "transaction_type",
//       width: 180,
//     },
//     {
//       title: "Payment Method",
//       dataIndex: "payment_method",
//       width: 180,
//     },
//     {
//       title: "Invoice Number",
//       dataIndex: "invoice_number",
//       width: 220,
//     },
//     {
//       title: "Invoice Amount",
//       dataIndex: "invoice_amount",
//       align: "right" as const,
//       render: (value: number) =>
//         Number(value || 0).toLocaleString("en-IN", {
//           minimumFractionDigits: 2,
//         }),
//     },
//     {
//       title: "Payment Amount",
//       dataIndex: "payment_amount",
//       align: "right" as const,
//       render: (value: number) =>
//         Number(value || 0).toLocaleString("en-IN", {
//           minimumFractionDigits: 2,
//         }),
//     },
//   ];

//   return (
//     <div style={{ padding: 20 }}>
//       <Card title="Account Statement Filters">
//         <Row gutter={16}>
//           <Col span={8}>
//             <Select
//               style={{ width: "100%" }}
//               placeholder="Select Customer"
//               value={customerId}
//               onChange={setCustomerId}
//               showSearch
//               optionFilterProp="children"
//             >
//               {customers.map((c: any) => (
//                 <Option key={c.id} value={c.id}>
//                   {c.name}
//                 </Option>
//               ))}
//             </Select>
//           </Col>

//           <Col span={6}>
//             <DatePicker
//               style={{ width: "100%" }}
//               onChange={setFromDate}
//             />
//           </Col>

//           <Col span={6}>
//             <DatePicker
//               style={{ width: "100%" }}
//               onChange={setToDate}
//             />
//           </Col>

//           <Col span={4}>
//             <Button
//               type="primary"
//               block
//               loading={loading}
//               onClick={fetchReport}
//             >
//               Generate
//             </Button>
//           </Col>
//         </Row>
//       </Card>

//       {customer && (
//         <>
//           <Card style={{ marginTop: 20 }}>
//             <Row gutter={16}>
//               <Col span={12}>
//                 <p>
//                   <b>Customer:</b> {customer.name}
//                 </p>

//                 <p>
//                   <b>GST:</b> {customer.gst || "-"}
//                 </p>

//                 <p>
//                   <b>Address:</b> {customer.address || "-"}
//                 </p>
//               </Col>

//               <Col span={12}>
//                 <p>
//                   <b>Outstanding Amount:</b> ₹{" "}
//                   {Number(
//                     customer.outstanding_amount || 0
//                   ).toLocaleString("en-IN")}
//                 </p>
//               </Col>
//             </Row>
//           </Card>

//           <Row gutter={16} style={{ marginTop: 20 }}>
//             <Col span={8}>
//               <Card>
//                 <h4>Total Invoice Amount</h4>
//                 <h2>
//                   ₹{" "}
//                   {Number(
//                     summary?.total_invoice_amount || 0
//                   ).toLocaleString("en-IN")}
//                 </h2>
//               </Card>
//             </Col>

//             <Col span={8}>
//               <Card>
//                 <h4>Total Payment Amount</h4>
//                 <h2>
//                   ₹{" "}
//                   {Number(
//                     summary?.total_payment_amount || 0
//                   ).toLocaleString("en-IN")}
//                 </h2>
//               </Card>
//             </Col>

//             <Col span={8}>
//               <Card>
//                 <h4>Outstanding Amount</h4>
//                 <h2>
//                   ₹{" "}
//                   {Number(
//                     summary?.outstanding_amount || 0
//                   ).toLocaleString("en-IN")}
//                 </h2>
//               </Card>
//             </Col>
//           </Row>

//           <Card
//             style={{ marginTop: 20 }}
//             title="Account Statement"
//           >
//             <Table
//               rowKey="s_no"
//               columns={columns}
//               dataSource={tableData}
//               loading={loading}
//               bordered
//               pagination={{
//                 pageSize: 20,
//               }}
//               scroll={{ x: 1200 }}
//             />
//           </Card>
//         </>
//       )}
//     </div>
//   );
// };

// export default AccountStatementReport;




"use client"

import { useEffect, useState } from "react"
import { api } from "../../lib/api"
import {
  User,
  IndianRupee,
  FileSpreadsheet,
  Search,
  Calendar,
  AlertCircle,
  FileText,
  CreditCard,
  Building,
} from "lucide-react"

/* =====================================================
   HELPERS
===================================================== */
const fmt = (n: number) => "₹ " + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })
const fmtInt = (n: number) => "₹ " + Number(n || 0).toLocaleString("en-IN")

/* =====================================================
   PAGE
===================================================== */
export default function AccountStatementReport() {
  // Filters & Raw Data
  const [customerId, setCustomerId] = useState<string>("")
  const [customers, setCustomers] = useState<any[]>([])
  const [fromDate, setFromDate] = useState<string>("")
  const [toDate, setToDate] = useState<string>("")

  // Report Response States
  const [customerInfo, setCustomerInfo] = useState<any>(null)
  const [summary, setSummary] = useState<any>(null)
  const [tableData, setTableData] = useState<any[]>([])
  
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = async () => {
    try {
      const res = await api.get("/customers")
      setCustomers(res.data.data || res.data || [])
    } catch (error) {
      console.error(error)
      setErrorMessage("Failed to load customers list.")
    }
  }

  const fetchReport = async () => {
    if (!customerId) {
      setErrorMessage("Please select a customer.")
      return
    }
    if (!fromDate || !toDate) {
      setErrorMessage("Please select both From Date and To Date.")
      return
    }

    setErrorMessage(null)
    setLoading(true)

    try {
      const res = await api.get("/reports/account-statement", {
        params: {
          customer_id: customerId,
          from_date: fromDate,
          to_date: toDate,
        },
      })

      setCustomerInfo(res.data.customer)
      setSummary(res.data.summary)
      setTableData(res.data.data || [])
    } catch (err) {
      console.error(err)
      setErrorMessage("Failed to load account statement report.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen bg-gray-50 p-6 space-y-5"
      style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
    >
      {/* ── HEADER ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
            Account Statement Report
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Customer ledger transactions & outstanding limits</p>
        </div>
      </div>

      {/* ── ERROR ALERT BANNER ── */}
      {errorMessage && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3 text-red-600 text-sm">
          <AlertCircle size={18} className="shrink-0" />
          <p className="font-medium">{errorMessage}</p>
        </div>
      )}

      {/* ── FILTERS ── */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-wrap gap-4 items-end shadow-sm">
        <div className="flex-1 min-w-[240px] space-y-1.5">
          <label className="text-[11px] text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1">
            <User size={12} /> Customer
          </label>
          <div className="relative">
            <select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="w-full pl-3 pr-8 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition appearance-none"
            >
              <option value="">Select Customer</option>
              {customers.map((c: any) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-500 w-0 h-0" />
          </div>
        </div>

        <div className="w-full sm:w-auto min-w-[160px] space-y-1.5">
          <label className="text-[11px] text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1">
            <Calendar size={12} /> From Date
          </label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="w-full py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <div className="w-full sm:w-auto min-w-[160px] space-y-1.5">
          <label className="text-[11px] text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1">
            <Calendar size={12} /> To Date
          </label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="w-full py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <button
          onClick={fetchReport}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors disabled:opacity-50 h-[40px] flex items-center justify-center gap-2"
        >
          {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
          Generate
        </button>
      </div>

      {/* ── REPORT CONTENT PANEL ── */}
      {customerInfo && (
        <>
          {/* ── CUSTOMER PROFILE HIGHLIGHT ── */}
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-indigo-600">
                <Building size={18} />
                <h3 className="text-base font-semibold text-gray-900">{customerInfo.name}</h3>
              </div>
              <p className="text-sm text-gray-600 pl-6">
                <span className="font-semibold text-gray-400 text-xs uppercase tracking-wider block mb-0.5">GSTIN</span>
                {customerInfo.gst || "Not Available"}
              </p>
              <p className="text-sm text-gray-600 pl-6">
                <span className="font-semibold text-gray-400 text-xs uppercase tracking-wider block mb-0.5">Billing Address</span>
                {customerInfo.address || "No Address Added"}
              </p>
            </div>
            
            <div className="flex flex-col justify-center items-start md:items-end bg-rose-50/40 border border-rose-100/50 rounded-xl p-4 md:text-right">
              <span className="text-[11px] uppercase tracking-widest text-rose-500 font-bold mb-1">
                Current Outstanding Balance
              </span>
              <p className="text-3xl font-bold text-rose-600 font-mono">
                {fmtInt(customerInfo.outstanding_amount)}
              </p>
              <p className="text-[11px] text-gray-400 mt-1">Real-time live platform summary</p>
            </div>
          </div>

          {/* ── SUMMARY KPI CARDS ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                label: "Total Invoice Amount",
                value: fmtInt(summary?.total_invoice_amount),
                sub: "aggregated billed tier",
                icon: FileText,
                color: "bg-indigo-50 text-indigo-600",
              },
              {
                label: "Total Payment Amount",
                value: fmtInt(summary?.total_payment_amount),
                sub: "processed real-time credits",
                icon: CreditCard,
                color: "bg-emerald-50 text-emerald-600",
              },
              {
                label: "Outstanding Amount",
                value: fmtInt(summary?.outstanding_amount),
                sub: "filtered duration balance",
                icon: IndianRupee,
                color: "bg-amber-50 text-amber-600",
              },
            ].map((s) => {
              const Icon = s.icon
              return (
                <div key={s.label} className="bg-white border border-gray-100 rounded-xl px-5 py-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-gray-400 font-bold mb-2">{s.label}</p>
                      <p className="text-2xl font-bold text-gray-900 font-mono tracking-tight">{s.value}</p>
                      <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
                    </div>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
                      <Icon size={18} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* ── TRANSACTION DETAIL TABLE ── */}
          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
            <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-800">Account Statements Entries</h3>
              <span className="text-xs bg-indigo-50 text-indigo-600 font-medium px-2.5 py-1 rounded-full">
                {tableData.length} Records
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-indigo-600">
                    {[
                      { label: "S.No", align: "left" },
                      { label: "Date", align: "left" },
                      { label: "Transaction Type", align: "left" },
                      { label: "Payment Method", align: "left" },
                      { label: "Invoice Number", align: "left" },
                      { label: "Invoice Amount", align: "right" },
                      { label: "Payment Amount", align: "right" },
                    ].map((col) => (
                      <th
                        key={col.label}
                        className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide text-${col.align}`}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {tableData.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-16 text-gray-400 text-sm">
                        No transactions registered inside this date bracket.
                      </td>
                    </tr>
                  ) : (
                    tableData.map((row, idx) => (
                      <tr
                        key={row.s_no || idx}
                        className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
                          idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                        }`}
                      >
                        <td className="px-4 py-3 font-mono text-xs text-gray-400">{row.s_no ?? idx + 1}</td>
                        <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{row.date}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                              row.transaction_type?.toLowerCase().includes("payment")
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-blue-50 text-blue-700"
                            }`}
                          >
                            {row.transaction_type || "-"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-500">{row.payment_method || "-"}</td>
                        <td className="px-4 py-3 font-medium text-gray-700">{row.invoice_number || "-"}</td>
                        <td className="px-4 py-3 text-right font-mono font-semibold text-gray-900">
                          {row.invoice_amount ? fmt(row.invoice_amount) : "₹ 0.00"}
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-semibold text-emerald-600">
                          {row.payment_amount ? fmt(row.payment_amount) : "₹ 0.00"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}