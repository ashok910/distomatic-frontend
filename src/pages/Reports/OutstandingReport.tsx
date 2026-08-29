// // // // // // VERSION 1 



// // // // // "use client"

// // // // // import { useEffect, useState } from "react"
// // // // // import { api } from "../../lib/api"

// // // // // export default function OutstandingReport() {
// // // // //   const [data, setData] = useState<any[]>([])
// // // // //   const [search, setSearch] = useState("")
// // // // //   const [startDate, setStartDate] = useState("")
// // // // //   const [endDate, setEndDate] = useState("")

// // // // //   useEffect(() => {
// // // // //     fetchData()
// // // // //   }, [])

// // // // //   const fetchData = async () => {
// // // // //     const res = await api.get("/reports/outstanding", {
// // // // //       params: {
// // // // //         ...(startDate && { start_date: startDate }),
// // // // //         ...(endDate && { end_date: endDate }),
// // // // //       },
// // // // //     })
// // // // //     setData(res.data || [])
// // // // //   }

// // // // //   // 🔍 SEARCH
// // // // //   const filtered = data.filter((d) =>
// // // // //     `${d.name} ${d.beat} ${d.code}`
// // // // //       ?.toLowerCase()
// // // // //       .includes(search.toLowerCase())
// // // // //   )

// // // // //   // 📊 TOTAL (NO CHEQUE)
// // // // //   const total = filtered.reduce(
// // // // //     (acc, item) => ({
// // // // //       balance: acc.balance + (item.balance || 0),
// // // // //       total: acc.total + (item.total || 0),
// // // // //     }),
// // // // //     { balance: 0, total: 0 }
// // // // //   )

// // // // //   // 📥 EXPORT
// // // // //   const handleExport = () => {
// // // // //     const rows = []

// // // // //     const headers = [
// // // // //       "Beat Name",
// // // // //       "Outlet Name",
// // // // //       "Outlet Code",
// // // // //       "Contact No",
// // // // //       "Address",
// // // // //       "Balance Outstanding",
// // // // //       "Total Outstanding",
// // // // //     ]

// // // // //     rows.push(headers.join(","))

// // // // //     filtered.forEach((row) => {
// // // // //       rows.push(
// // // // //         [
// // // // //           row.beat || "",
// // // // //           row.name,
// // // // //           row.code || "",
// // // // //           row.phone || "",
// // // // //           row.address || "",
// // // // //           row.balance || 0,
// // // // //           row.total || 0,
// // // // //         ].join(",")
// // // // //       )
// // // // //     })

// // // // //     rows.push(
// // // // //       ["Total", "", "", "", "", total.balance, total.total].join(",")
// // // // //     )

// // // // //     const blob = new Blob([rows.join("\n")], { type: "text/csv" })
// // // // //     const url = window.URL.createObjectURL(blob)

// // // // //     const a = document.createElement("a")
// // // // //     a.href = url
// // // // //     a.download = "outstanding_report.csv"
// // // // //     a.click()
// // // // //   }

// // // // //   return (
// // // // //     <div className="p-6 bg-gray-100 min-h-screen">

// // // // //       {/* 🔹 HEADER */}
// // // // //       <div className="flex flex-wrap gap-3 justify-between items-center mb-4">

// // // // //         <div className="flex gap-2 items-center">
// // // // //           <input
// // // // //             type="date"
// // // // //             value={startDate}
// // // // //             onChange={(e) => setStartDate(e.target.value)}
// // // // //             className="border px-2 py-1 rounded"
// // // // //           />

// // // // //           <input
// // // // //             type="date"
// // // // //             value={endDate}
// // // // //             onChange={(e) => setEndDate(e.target.value)}
// // // // //             className="border px-2 py-1 rounded"
// // // // //           />

// // // // //           <button
// // // // //             onClick={fetchData}
// // // // //             className="bg-green-500 text-white px-4 py-2 rounded"
// // // // //           >
// // // // //             Apply
// // // // //           </button>
// // // // //         </div>

// // // // //         <input
// // // // //           placeholder="Search outlet / beat / code..."
// // // // //           className="border px-3 py-2 rounded w-64"
// // // // //           value={search}
// // // // //           onChange={(e) => setSearch(e.target.value)}
// // // // //         />

// // // // //         <button
// // // // //           onClick={handleExport}
// // // // //           className="bg-green-600 text-white px-4 py-2 rounded"
// // // // //         >
// // // // //           Export
// // // // //         </button>
// // // // //       </div>

// // // // //       {/* 🔥 TABLE */}
// // // // //       <div className="bg-white rounded-xl shadow overflow-auto max-h-[500px]">
// // // // //         <table className="w-full text-sm">

// // // // //           {/* 🔥 INDIGO HEADER */}
// // // // //           <thead className="bg-indigo-600 text-white sticky top-0 z-10">
// // // // //             <tr>
// // // // //               <th className="p-3 text-left">Beat Name</th>
// // // // //               <th className="p-3 text-left">Outlet Name</th>
// // // // //               <th className="p-3 text-left">Outlet Code</th>
// // // // //               <th className="p-3 text-left">Contact No</th>
// // // // //               <th className="p-3 text-left">Address</th>
// // // // //               <th className="p-3 text-right">Balance Outstanding</th>
// // // // //               <th className="p-3 text-right">Total Outstanding</th>
// // // // //             </tr>
// // // // //           </thead>

// // // // //           {/* BODY */}
// // // // //           <tbody>
// // // // //             {filtered.map((row, i) => (
// // // // //               <tr
// // // // //                 key={i}
// // // // //                 className={`border-b hover:bg-indigo-50 transition ${
// // // // //                   i % 2 === 0 ? "bg-gray-50" : ""
// // // // //                 }`}
// // // // //               >
// // // // //                 <td className="p-2">{row.beat || "-"}</td>
// // // // //                 <td className="p-2">{row.name}</td>
// // // // //                 <td className="p-2">{row.code || "-"}</td>
// // // // //                 <td className="p-2">{row.phone || "-"}</td>
// // // // //                 <td className="p-2">{row.address || "-"}</td>

// // // // //                 <td className="p-2 text-right">
// // // // //                   ₹{Number(row.balance || 0).toLocaleString("en-IN")}
// // // // //                 </td>

// // // // //                 <td
// // // // //                   className={`p-2 text-right font-semibold ${
// // // // //                     row.total > 10000
// // // // //                       ? "text-red-600"
// // // // //                       : row.total > 5000
// // // // //                       ? "text-orange-500"
// // // // //                       : "text-green-600"
// // // // //                   }`}
// // // // //                 >
// // // // //                   ₹{Number(row.total || 0).toLocaleString("en-IN")}
// // // // //                 </td>
// // // // //               </tr>
// // // // //             ))}
// // // // //           </tbody>

// // // // //           {/* TOTAL */}
// // // // //           <tfoot className="bg-yellow-200 font-bold sticky bottom-0">
// // // // //             <tr>
// // // // //               <td className="p-2">Total</td>
// // // // //               <td></td>
// // // // //               <td></td>
// // // // //               <td></td>
// // // // //               <td></td>

// // // // //               <td className="p-2 text-right">
// // // // //                 ₹{total.balance.toLocaleString("en-IN")}
// // // // //               </td>

// // // // //               <td className="p-2 text-right">
// // // // //                 ₹{total.total.toLocaleString("en-IN")}
// // // // //               </td>
// // // // //             </tr>
// // // // //           </tfoot>

// // // // //         </table>
// // // // //       </div>
// // // // //     </div>
// // // // //   )
// // // // // }





// // // // "use client"

// // // // import { useEffect, useState } from "react"
// // // // import { api } from "../../lib/api"

// // // // import {
// // // //   BarChart,
// // // //   Bar,
// // // //   XAxis,
// // // //   YAxis,
// // // //   Tooltip,
// // // //   ResponsiveContainer,
// // // //   LineChart,
// // // //   Line,
// // // //   CartesianGrid,
// // // // } from "recharts"

// // // // export default function OutstandingReport() {
// // // //   const [data, setData] = useState<any[]>([])
// // // //   const [search, setSearch] = useState("")
// // // //   const [startDate, setStartDate] = useState("")
// // // //   const [endDate, setEndDate] = useState("")

// // // //   useEffect(() => {
// // // //     fetchData()
// // // //   }, [])

// // // //   const fetchData = async () => {
// // // //     const res = await api.get("/reports/outstanding", {
// // // //       params: {
// // // //         ...(startDate && { start_date: startDate }),
// // // //         ...(endDate && { end_date: endDate }),
// // // //       },
// // // //     })
// // // //     setData(res.data || [])
// // // //   }

// // // //   // 🔍 SEARCH
// // // //   const filtered = data.filter((d) =>
// // // //     `${d.name} ${d.beat} ${d.code}`
// // // //       ?.toLowerCase()
// // // //       .includes(search.toLowerCase())
// // // //   )

// // // //   // 📊 TOTAL
// // // //   const total = filtered.reduce(
// // // //     (acc, item) => ({
// // // //       total: acc.total + (item.total || 0),
// // // //     }),
// // // //     { total: 0 }
// // // //   )

// // // //   // 📊 BAR CHART DATA (Top 5)
// // // //   const barData = [...filtered]
// // // //     .sort((a, b) => b.total - a.total)
// // // //     .slice(0, 5)

// // // //   // 📈 LINE CHART (Dummy trend for now)
// // // //   const lineData = [
// // // //     { date: "04-09", value: 8000 },
// // // //     { date: "04-10", value: 2000 },
// // // //     { date: "04-11", value: 3000 },
// // // //     { date: "04-12", value: 1000 },
// // // //     { date: "04-13", value: 4000 },
// // // //     { date: "04-14", value: 2000 },
// // // //     { date: "04-15", value: 3000 },
// // // //   ]

// // // //   return (
// // // //     <div className="p-6 bg-gray-100 min-h-screen">

// // // //       {/* 🔥 TOP CARDS */}
// // // //       <div className="grid grid-cols-4 gap-4 mb-4">

// // // //         <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white p-4 rounded-xl shadow">
// // // //           <p className="text-sm">Revenue</p>
// // // //           <h2 className="text-xl font-bold">₹0</h2>
// // // //         </div>

// // // //         <div className="bg-gradient-to-r from-green-400 to-green-600 text-white p-4 rounded-xl shadow">
// // // //           <p className="text-sm">Collections</p>
// // // //           <h2 className="text-xl font-bold">₹0</h2>
// // // //         </div>

// // // //         <div className="bg-gradient-to-r from-red-400 to-pink-500 text-white p-4 rounded-xl shadow">
// // // //           <p className="text-sm">Outstanding</p>
// // // //           <h2 className="text-xl font-bold">
// // // //             ₹{total.total.toLocaleString("en-IN")}
// // // //           </h2>
// // // //         </div>

// // // //         <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-4 rounded-xl shadow">
// // // //           <p className="text-sm">Customers</p>
// // // //           <h2 className="text-xl font-bold">{filtered.length}</h2>
// // // //         </div>

// // // //       </div>

// // // //       {/* 🔹 FILTER BAR */}
// // // //       <div className="flex flex-wrap gap-3 justify-between items-center mb-4">

// // // //         <div className="flex gap-2 items-center">
// // // //           <input
// // // //             type="date"
// // // //             value={startDate}
// // // //             onChange={(e) => setStartDate(e.target.value)}
// // // //             className="border px-2 py-1 rounded"
// // // //           />

// // // //           <input
// // // //             type="date"
// // // //             value={endDate}
// // // //             onChange={(e) => setEndDate(e.target.value)}
// // // //             className="border px-2 py-1 rounded"
// // // //           />

// // // //           <button
// // // //             onClick={fetchData}
// // // //             className="bg-green-500 text-white px-4 py-2 rounded"
// // // //           >
// // // //             Apply
// // // //           </button>
// // // //         </div>

// // // //         <input
// // // //           placeholder="Search outlet / beat / code..."
// // // //           className="border px-3 py-2 rounded w-64"
// // // //           value={search}
// // // //           onChange={(e) => setSearch(e.target.value)}
// // // //         />

// // // //         <button className="bg-green-600 text-white px-4 py-2 rounded">
// // // //           Export
// // // //         </button>
// // // //       </div>

// // // //       {/* 🔥 CHARTS ROW */}
// // // //       <div className="grid grid-cols-2 gap-4 mb-4">

// // // //         {/* 📈 REVENUE TREND */}
// // // //         <div className="bg-white rounded-xl shadow p-4">
// // // //           <h2 className="text-lg font-semibold mb-3">Revenue Trend</h2>

// // // //           <ResponsiveContainer width="100%" height={250}>
// // // //             <LineChart data={lineData}>
// // // //               <CartesianGrid strokeDasharray="3 3" />
// // // //               <XAxis dataKey="date" />
// // // //               <YAxis />
// // // //               <Tooltip />

// // // //               <Line type="monotone" dataKey="value" stroke="#22c55e" />
// // // //             </LineChart>
// // // //           </ResponsiveContainer>
// // // //         </div>

// // // //         {/* 📊 TOP OUTSTANDING */}
// // // //         <div className="bg-white rounded-xl shadow p-4">
// // // //           <h2 className="text-lg font-semibold mb-3">
// // // //             Top Outstanding Customers
// // // //           </h2>

// // // //           <ResponsiveContainer width="100%" height={250}>
// // // //             <BarChart data={barData}>
// // // //               <XAxis dataKey="name" tickFormatter={(v) => v.slice(0, 6)} />
// // // //               <YAxis />
// // // //               <Tooltip />

// // // //               <Bar dataKey="total" fill="#6366f1" />
// // // //             </BarChart>
// // // //           </ResponsiveContainer>
// // // //         </div>

// // // //       </div>

// // // //       {/* 🔥 TABLE */}
// // // //       <div className="bg-white rounded-xl shadow overflow-auto max-h-[500px]">
// // // //         <table className="w-full text-sm">

// // // //           <thead className="bg-indigo-600 text-white sticky top-0 z-10">
// // // //             <tr>
// // // //               <th className="p-3 text-left">Beat Name</th>
// // // //               <th className="p-3 text-left">Outlet Name</th>
// // // //               <th className="p-3 text-left">Outlet Code</th>
// // // //               <th className="p-3 text-left">Contact No</th>
// // // //               <th className="p-3 text-left">Address</th>
// // // //               <th className="p-3 text-right">Balance Outstanding</th>
// // // //               <th className="p-3 text-right">Total Outstanding</th>
// // // //             </tr>
// // // //           </thead>

// // // //           <tbody>
// // // //             {filtered.map((row, i) => (
// // // //               <tr
// // // //                 key={i}
// // // //                 className={`border-b hover:bg-indigo-50 ${
// // // //                   i % 2 === 0 ? "bg-gray-50" : ""
// // // //                 }`}
// // // //               >
// // // //                 <td className="p-2">{row.beat}</td>
// // // //                 <td className="p-2">{row.name}</td>
// // // //                 <td className="p-2">{row.code}</td>
// // // //                 <td className="p-2">{row.phone}</td>
// // // //                 <td className="p-2">{row.address}</td>

// // // //                 <td className="p-2 text-right">
// // // //                   ₹{Number(row.balance).toLocaleString("en-IN")}
// // // //                 </td>

// // // //                 <td className="p-2 text-right font-semibold text-red-600">
// // // //                   ₹{Number(row.total).toLocaleString("en-IN")}
// // // //                 </td>
// // // //               </tr>
// // // //             ))}
// // // //           </tbody>

// // // //         </table>
// // // //       </div>
// // // //     </div>
// // // //   )
// // // // }










// // // "use client"

// // // import { useEffect, useState, useMemo } from "react"
// // // import { api } from "../../lib/api"

// // // import {
// // //   BarChart,
// // //   Bar,
// // //   XAxis,
// // //   YAxis,
// // //   Tooltip,
// // //   ResponsiveContainer,
// // //   LineChart,
// // //   Line,
// // //   CartesianGrid,
// // // } from "recharts"

// // // export default function OutstandingReport() {
// // //   const [data, setData] = useState<any[]>([])
// // //   const [loading, setLoading] = useState(false)
// // //   const [error, setError] = useState("")
// // //   const [search, setSearch] = useState("")
// // //   const [startDate, setStartDate] = useState("")
// // //   const [endDate, setEndDate] = useState("")

// // //   // 🚀 FETCH
// // //   const fetchData = async () => {
// // //     try {
// // //       setLoading(true)
// // //       setError("")

// // //       const res = await api.get("/reports/outstanding", {
// // //         params: {
// // //           ...(startDate && { start_date: startDate }),
// // //           ...(endDate && { end_date: endDate }),
// // //         },
// // //       })

// // //       setData(res.data || [])
// // //     } catch (err) {
// // //       setError("Failed to load data")
// // //     } finally {
// // //       setLoading(false)
// // //     }
// // //   }

// // //   useEffect(() => {
// // //     fetchData()
// // //   }, [])

// // //   // 🔍 SEARCH (MEMOIZED)
// // //   const filtered = useMemo(() => {
// // //     return data.filter((d) =>
// // //       `${d.name} ${d.beat} ${d.code}`
// // //         ?.toLowerCase()
// // //         .includes(search.toLowerCase())
// // //     )
// // //   }, [data, search])

// // //   // 📊 TOTAL (MEMOIZED)
// // //   const total = useMemo(() => {
// // //     return filtered.reduce(
// // //       (acc, item) => acc + (item.total || 0),
// // //       0
// // //     )
// // //   }, [filtered])

// // //   // 📊 BAR DATA (TOP 5)
// // //   const barData = useMemo(() => {
// // //     return [...filtered]
// // //       .sort((a, b) => b.total - a.total)
// // //       .slice(0, 5)
// // //   }, [filtered])

// // //   // 📈 TREND (REALISTIC GROUPING)
// // //   const lineData = useMemo(() => {
// // //     return filtered.map((item, i) => ({
// // //       date: `Day ${i + 1}`,
// // //       value: item.total || 0,
// // //     }))
// // //   }, [filtered])

// // //   return (
// // //     <div className="p-6 bg-gray-100 min-h-screen">

// // //       {/* 🔴 ERROR */}
// // //       {error && (
// // //         <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
// // //           {error}
// // //         </div>
// // //       )}

// // //       {/* 🔄 LOADING */}
// // //       {loading && (
// // //         <div className="text-center py-10 text-gray-500">
// // //           Loading dashboard...
// // //         </div>
// // //       )}

// // //         {/* 🔥 PAGE TITLE + TOTAL */}
// // //         <div className="flex justify-between items-center mb-4">

// // //         {/* TITLE */}
// // //         <h1 className="text-2xl font-bold text-gray-800">
// // //         OUTSTANDING REPORT
// // //         </h1>

// // //         {/* TOTAL OUTSTANDING CARD */}
// // //         <div className="bg-gradient-to-r from-red-400 to-pink-500 text-white px-6 py-3 rounded-xl shadow">
// // //         <p className="text-sm">Total Outstanding</p>
// // //         <h2 className="text-xl font-bold">
// // //             ₹{total.toLocaleString("en-IN")}
// // //         </h2>
// // //         </div>

// // //         </div>
            

// // //       {/* 🔹 FILTER */}
// // //       <div className="flex gap-3 justify-between items-center mb-4">
// // //         <div className="flex gap-2">
// // //           <input type="date" onChange={(e) => setStartDate(e.target.value)} className="border p-1 rounded" />
// // //           <input type="date" onChange={(e) => setEndDate(e.target.value)} className="border p-1 rounded" />
// // //           <button onClick={fetchData} className="bg-green-500 text-white px-4 py-2 rounded">
// // //             Apply
// // //           </button>
// // //         </div>

// // //         <input
// // //           placeholder="Search..."
// // //           className="border px-3 py-2 rounded w-64"
// // //           onChange={(e) => setSearch(e.target.value)}
// // //         />
// // //       </div>

// // //       {/* 🔥 CHARTS */}
// // //       <div className="grid grid-cols-2 gap-4 mb-4">

// // //         {/* 📈 TREND */}
// // //         <div className="bg-white p-4 rounded-xl shadow">
// // //           <h2 className="font-semibold mb-2">Outstanding Trend</h2>

// // //           <ResponsiveContainer width="100%" height={250}>
// // //             <LineChart data={lineData}>
// // //               <CartesianGrid strokeDasharray="3 3" />
// // //               <XAxis dataKey="date" />
// // //               <YAxis />
// // //               <Tooltip formatter={(v) => `₹${v}`} />

// // //               <Line type="monotone" dataKey="value" stroke="#22c55e" />
// // //             </LineChart>
// // //           </ResponsiveContainer>
// // //         </div>

// // //         {/* 📊 TOP CUSTOMERS */}
// // //         <div className="bg-white p-4 rounded-xl shadow">
// // //           <h2 className="font-semibold mb-2">Top Customers</h2>

// // //           <ResponsiveContainer width="100%" height={250}>
// // //             <BarChart data={barData}>
// // //               <XAxis dataKey="name" />
// // //               <YAxis />
// // //               <Tooltip formatter={(v) => `₹${v}`} />

// // //               <Bar dataKey="total" fill="#6366f1" />
// // //             </BarChart>
// // //           </ResponsiveContainer>
// // //         </div>

// // //       </div>

// // //       {/* 🔥 TABLE */}
// // //       <div className="bg-white rounded-xl shadow overflow-auto max-h-[500px]">
// // //   <table className="w-full text-sm">

// // //     {/* 🔥 HEADER */}
// // //     <thead className="bg-indigo-600 text-white sticky top-0">
// // //       <tr>
// // //         <th className="p-3 text-left">S.No</th>
// // //         <th className="p-3 text-left">Beat Name</th>
// // //         <th className="p-3 text-left">Outlet Name</th>
// // //         <th className="p-3 text-left">Outlet Code</th>
// // //         <th className="p-3 text-left">Contact No</th>
// // //         <th className="p-3 text-left">Address</th>
// // //         <th className="p-3 text-right">Balance Outstanding Amount</th>
// // //         <th className="p-3 text-right">Total Current Outstanding</th>
// // //       </tr>
// // //     </thead>

// // //     {/* 🔥 BODY */}
// // //         <tbody>
// // //         {filtered.map((row, i) => (
// // //             <tr
// // //             key={i}
// // //             className={`border-b hover:bg-indigo-50 ${
// // //                 i % 2 === 0 ? "bg-gray-50" : ""
// // //             }`}
// // //             >
// // //             {/* S.NO */}
// // //             <td className="p-2">{i + 1}</td>

// // //             {/* DATA */}
// // //             <td className="p-2">{row.beat || "-"}</td>
// // //             <td className="p-2">{row.name}</td>
// // //             <td className="p-2">{row.code || "-"}</td>
// // //             <td className="p-2">{row.phone || "-"}</td>
// // //             <td className="p-2">{row.address || "-"}</td>

// // //             {/* BALANCE */}
// // //             <td className="p-2 text-right">
// // //                 ₹{Number(row.balance || 0).toLocaleString("en-IN")}
// // //             </td>

// // //             {/* TOTAL */}
// // //             <td className="p-2 text-right font-semibold text-red-600">
// // //                 ₹{Number(row.total || 0).toLocaleString("en-IN")}
// // //             </td>
// // //             </tr>
// // //         ))}
// // //         </tbody>

// // //     </table>
// // //     </div>
// // //     </div>
// // //   )
// // // }





// // "use client"

// // import { useEffect, useState, useMemo } from "react"
// // import { api } from "../../lib/api"

// // import {
// //   BarChart,
// //   Bar,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   ResponsiveContainer,
// //   LineChart,
// //   Line,
// //   CartesianGrid,
// // } from "recharts"

// // export default function OutstandingReport() {
// //   const [data, setData] = useState<any[]>([])
// //   const [loading, setLoading] = useState(false)
// //   const [error, setError] = useState("")
// //   const [search, setSearch] = useState("")
// //   const [startDate, setStartDate] = useState("")
// //   const [endDate, setEndDate] = useState("")

// //   // 🚀 FETCH
// //   const fetchData = async () => {
// //     try {
// //       setLoading(true)
// //       setError("")

// //       const res = await api.get("/reports/outstanding", {
// //         params: {
// //           ...(startDate && { start_date: startDate }),
// //           ...(endDate && { end_date: endDate }),
// //         },
// //       })

// //       setData(res.data || [])
// //     } catch (err) {
// //       setError("Failed to load data")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   useEffect(() => {
// //     fetchData()
// //   }, [])

// //   // 🔍 SEARCH
// //   const filtered = useMemo(() => {
// //     return data.filter((d) =>
// //       `${d.name} ${d.beat} ${d.code}`
// //         ?.toLowerCase()
// //         .includes(search.toLowerCase())
// //     )
// //   }, [data, search])

// //   // 📊 TOTAL
// //   const total = useMemo(() => {
// //     return filtered.reduce((acc, item) => acc + (item.total || 0), 0)
// //   }, [filtered])

// //   // 📊 BAR DATA
// //   const barData = useMemo(() => {
// //     return [...filtered]
// //       .sort((a, b) => b.total - a.total)
// //       .slice(0, 5)
// //   }, [filtered])

// //   // 📈 TREND
// //   const lineData = useMemo(() => {
// //     return filtered.map((item, i) => ({
// //       date: `Day ${i + 1}`,
// //       value: item.total || 0,
// //     }))
// //   }, [filtered])

// //   // 📥 EXPORT FUNCTION (UPGRADED)
// //   const handleExport = () => {
// //     const rows = []

// //     const headers = [
// //       "S.No",
// //       "Beat Name",
// //       "Outlet Name",
// //       "Outlet Code",
// //       "Contact No",
// //       "Address",
// //       "Balance Outstanding Amount",
// //       "Total Current Outstanding",
// //     ]

// //     rows.push(headers.join(","))

// //     filtered.forEach((row, i) => {
// //       rows.push(
// //         [
// //           i + 1,
// //           row.beat || "",
// //           row.name || "",
// //           row.code || "",
// //           row.phone || "",
// //           row.address || "",
// //           row.balance || 0,
// //           row.total || 0,
// //         ].join(",")
// //       )
// //     })

// //     const blob = new Blob([rows.join("\n")], {
// //       type: "text/csv;charset=utf-8;",
// //     })

// //     const url = window.URL.createObjectURL(blob)

// //     const a = document.createElement("a")
// //     a.href = url
// //     a.download = "Outstanding_Report.csv"
// //     a.click()
// //   }

// //   return (
// //     <div className="p-6 bg-gray-100 min-h-screen">

// //       {/* ERROR */}
// //       {error && (
// //         <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
// //           {error}
// //         </div>
// //       )}

// //       {/* LOADING */}
// //       {loading && (
// //         <div className="text-center py-10 text-gray-500">
// //           Loading dashboard...
// //         </div>
// //       )}

// //       {/* TITLE */}
// //       <div className="flex justify-between items-center mb-4">
// //         <h1 className="text-2xl font-bold">OUTSTANDING REPORT</h1>

// //         <div className="bg-gradient-to-r from-red-400 to-pink-500 text-white px-6 py-3 rounded-xl shadow">
// //           ₹{total.toLocaleString("en-IN")}
// //         </div>
// //       </div>

// //       {/* FILTER */}
// //       <div className="flex justify-between mb-4">

// //         <div className="flex gap-2">
// //           <input type="date" onChange={(e) => setStartDate(e.target.value)} className="border p-1 rounded"/>
// //           <input type="date" onChange={(e) => setEndDate(e.target.value)} className="border p-1 rounded"/>
// //           <button onClick={fetchData} className="bg-green-500 text-white px-4 py-2 rounded">
// //             Apply
// //           </button>
          
// //         </div>

// //         <div className="flex gap-2">
// //           <input
// //             placeholder="Search..."
// //             className="border px-3 py-2 rounded"
// //             onChange={(e) => setSearch(e.target.value)}
// //           />

// //           <button
// //             onClick={handleExport}
// //             className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
// //           >
// //             Export ⬇
// //           </button>
// //         </div>

// //       </div>

// //       {/* CHARTS */}
// //       <div className="grid grid-cols-2 gap-4 mb-4">

// //         <div className="bg-white p-4 rounded-xl shadow">
// //           <h2>Outstanding Trend</h2>
// //           <ResponsiveContainer width="100%" height={250}>
// //             <LineChart data={lineData}>
// //               <CartesianGrid strokeDasharray="3 3" />
// //               <XAxis dataKey="date" />
// //               <YAxis />
// //               <Tooltip formatter={(v) => `₹${v}`} />
// //               <Line type="monotone" dataKey="value" stroke="#22c55e" />
// //             </LineChart>
// //           </ResponsiveContainer>
// //         </div>

// //         <div className="bg-white p-4 rounded-xl shadow">
// //           <h2>Top Customers</h2>
// //           <ResponsiveContainer width="100%" height={250}>
// //             <BarChart data={barData}>
// //               <XAxis dataKey="name" />
// //               <YAxis />
// //               <Tooltip formatter={(v) => `₹${v}`} />
// //               <Bar dataKey="total" fill="#6366f1" />
// //             </BarChart>
// //           </ResponsiveContainer>
// //         </div>

// //       </div>

// //       {/* TABLE */}
// //       <div className="bg-white rounded-xl shadow overflow-auto max-h-[500px]">
// //         <table className="w-full text-sm">

// //           <thead className="bg-indigo-600 text-white sticky top-0">
// //             <tr>
// //               <th className="p-3">S.No</th>
// //               <th className="p-3">Beat Name</th>
// //               <th className="p-3">Outlet Name</th>
// //               <th className="p-3">Outlet Code</th>
// //               <th className="p-3">Contact No</th>
// //               <th className="p-3">Address</th>
// //               <th className="p-3 text-right">Balance Outstanding</th>
// //               <th className="p-3 text-right">Total Outstanding</th>
// //             </tr>
// //           </thead>

// //           <tbody>
// //             {filtered.map((row, i) => (
// //               <tr key={i} className="border-b hover:bg-indigo-50">
// //                 <td className="p-2">{i + 1}</td>
// //                 <td className="p-2">{row.beat}</td>
// //                 <td className="p-2">{row.name}</td>
// //                 <td className="p-2">{row.code}</td>
// //                 <td className="p-2">{row.phone}</td>
// //                 <td className="p-2">{row.address}</td>
// //                 <td className="p-2 text-right">
// //                   ₹{Number(row.balance).toLocaleString("en-IN")}
// //                 </td>
// //                 <td className="p-2 text-right text-red-600 font-semibold">
// //                   ₹{Number(row.total).toLocaleString("en-IN")}
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>

// //         </table>
// //       </div>

// //     </div>
// //   )
// // }










// "use client"

// import { useEffect, useState, useMemo, useRef } from "react"
// import { api } from "../../lib/api"
// import {
//   BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   Cell, PieChart, Pie, Legend,
// } from "recharts"

// /* ─────────────────────────── TYPES ─────────────────────────── */
// interface OutstandingRow {
//   id: number
//   name: string
//   beat: string
//   code: string
//   phone: string
//   address: string
//   balance: number
//   total: number
//   overdue_days: number          // backend sends this
//   last_invoice_date?: string
// }

// interface AgingBucket {
//   label: string
//   count: number
//   amount: number
//   color: string
// }

// /* ─────────────────────────── HELPERS ─────────────────────────── */
// const fmt = (v: number) =>
//   `₹${Number(v || 0).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`

// const agingBucket = (days: number): string => {
//   if (days <= 0)  return "Current"
//   if (days <= 30) return "0–30 days"
//   if (days <= 60) return "31–60 days"
//   if (days <= 90) return "61–90 days"
//   return "90+ days"
// }

// const BUCKET_COLORS: Record<string, string> = {
//   "Current":    "#22c55e",
//   "0–30 days":  "#facc15",
//   "31–60 days": "#fb923c",
//   "61–90 days": "#f87171",
//   "90+ days":   "#dc2626",
// }

// /* ─────────────────────────── PDF EXPORT ─────────────────────────── */
// const exportPDF = (rows: OutstandingRow[], total: number) => {
//   const win = window.open("", "_blank")!
//   const tableRows = rows
//     .map(
//       (r, i) => `
//       <tr class="${i % 2 === 0 ? "even" : ""}">
//         <td>${i + 1}</td>
//         <td>${r.beat}</td>
//         <td>${r.name}</td>
//         <td>${r.code}</td>
//         <td>${r.phone}</td>
//         <td>${agingBucket(r.overdue_days)}</td>
//         <td class="num">₹${Number(r.balance).toLocaleString("en-IN")}</td>
//         <td class="num red">₹${Number(r.total).toLocaleString("en-IN")}</td>
//       </tr>`
//     )
//     .join("")

//   win.document.write(`<!DOCTYPE html><html><head>
//     <meta charset="utf-8"/>
//     <title>Outstanding Report</title>
//     <style>
//       * { margin:0; padding:0; box-sizing:border-box; }
//       body { font-family: 'Segoe UI', sans-serif; font-size: 11px; color: #1e293b; padding: 24px; }
//       h1 { font-size: 20px; font-weight: 700; color: #1e3a5f; margin-bottom: 4px; }
//       .meta { color: #64748b; font-size: 10px; margin-bottom: 16px; }
//       .total-box { background: #1e3a5f; color: white; display: inline-block;
//         padding: 8px 20px; border-radius: 8px; font-size: 14px; font-weight: 700; margin-bottom: 16px; }
//       table { width: 100%; border-collapse: collapse; }
//       thead tr { background: #1e3a5f; color: white; }
//       th { padding: 8px 10px; text-align: left; font-weight: 600; }
//       td { padding: 6px 10px; border-bottom: 1px solid #e2e8f0; }
//       tr.even td { background: #f8fafc; }
//       .num { text-align: right; }
//       .red { color: #dc2626; font-weight: 600; }
//       tfoot td { font-weight: 700; border-top: 2px solid #1e3a5f; padding-top: 8px; }
//     </style>
//   </head><body>
//     <h1>Outstanding Report</h1>
//     <div class="meta">Generated on ${new Date().toLocaleString("en-IN")}</div>
//     <div class="total-box">Total Outstanding: ₹${total.toLocaleString("en-IN")}</div>
//     <table>
//       <thead><tr>
//         <th>#</th><th>Beat</th><th>Outlet</th><th>Code</th>
//         <th>Phone</th><th>Aging</th><th>Balance O/S</th><th>Total O/S</th>
//       </tr></thead>
//       <tbody>${tableRows}</tbody>
//       <tfoot><tr>
//         <td colspan="7" style="text-align:right">Grand Total</td>
//         <td class="num red">₹${total.toLocaleString("en-IN")}</td>
//       </tr></tfoot>
//     </table>
//   </body></html>`)
//   win.document.close()
//   win.print()
// }

// /* ─────────────────────────── CSV EXPORT ─────────────────────────── */
// const exportCSV = (rows: OutstandingRow[]) => {
//   const headers = ["S.No","Beat","Outlet","Code","Phone","Address","Aging Bucket","Balance O/S","Total O/S"]
//   const lines = [
//     headers.join(","),
//     ...rows.map((r, i) =>
//       [i+1, r.beat, `"${r.name}"`, r.code, r.phone, `"${r.address}"`,
//        agingBucket(r.overdue_days), r.balance, r.total].join(",")
//     ),
//   ]
//   const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" })
//   const a = document.createElement("a")
//   a.href = URL.createObjectURL(blob)
//   a.download = `Outstanding_Report_${new Date().toISOString().slice(0,10)}.csv`
//   a.click()
// }

// /* ─────────────────────────── STAT CARD ─────────────────────────── */
// function StatCard({ label, value, sub, accent }: {
//   label: string; value: string; sub?: string; accent: string
// }) {
//   return (
//     <div style={{ borderTop: `4px solid ${accent}` }}
//       className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-1">
//       <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{label}</p>
//       <p className="text-2xl font-black text-slate-800 leading-none">{value}</p>
//       {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
//     </div>
//   )
// }

// /* ─────────────────────────── AGING PILL ─────────────────────────── */
// function AgingPill({ days }: { days: number }) {
//   const label = agingBucket(days)
//   const color = BUCKET_COLORS[label]
//   return (
//     <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
//       style={{ background: color + "22", color }}>
//       {label}
//     </span>
//   )
// }

// /* ═══════════════════════════ MAIN PAGE ═══════════════════════════ */
// export default function OutstandingReport() {
//   const [data, setData]           = useState<OutstandingRow[]>([])
//   const [loading, setLoading]     = useState(false)
//   const [error, setError]         = useState("")
//   const [search, setSearch]       = useState("")
//   const [startDate, setStartDate] = useState("")
//   const [endDate, setEndDate]     = useState("")
//   const [beatFilter, setBeatFilter]   = useState("")
//   const [minAmt, setMinAmt]           = useState("")
//   const [maxAmt, setMaxAmt]           = useState("")
//   const [bucketFilter, setBucketFilter] = useState("")
//   const [sortCol, setSortCol]     = useState<"total"|"overdue_days"|"name">("total")
//   const [sortDir, setSortDir]     = useState<"asc"|"desc">("desc")

//   /* FETCH */
//   const fetchData = async () => {
//     try {
//       setLoading(true); setError("")
//       const res = await api.get("/reports/outstanding", {
//         params: {
//           ...(startDate && { start_date: startDate }),
//           ...(endDate   && { end_date: endDate }),
//           ...(beatFilter && { beat: beatFilter }),
//           ...(minAmt    && { min_amount: Number(minAmt) }),
//           ...(maxAmt    && { max_amount: Number(maxAmt) }),
//         },
//       })
//       setData(res.data || [])
//     } catch {
//       setError("Failed to load outstanding data")
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => { fetchData() }, [])

//   /* BEATS list */
//   const beats = useMemo(() =>
//     [...new Set(data.map(d => d.beat).filter(Boolean))].sort(),
//   [data])

//   /* FILTER + SORT */
//   const filtered = useMemo(() => {
//     let rows = data.filter(d => {
//       const q = search.toLowerCase()
//       const matchSearch = `${d.name} ${d.beat} ${d.code} ${d.phone}`
//         .toLowerCase().includes(q)
//       const matchBucket = !bucketFilter || agingBucket(d.overdue_days) === bucketFilter
//       return matchSearch && matchBucket
//     })
//     rows = [...rows].sort((a, b) => {
//       const mul = sortDir === "asc" ? 1 : -1
//       if (sortCol === "name") return mul * a.name.localeCompare(b.name)
//       return mul * ((a[sortCol] as number) - (b[sortCol] as number))
//     })
//     return rows
//   }, [data, search, bucketFilter, sortCol, sortDir])

//   /* TOTALS */
//   const grandTotal = useMemo(() => filtered.reduce((s, r) => s + r.total, 0), [filtered])
//   const overdueCount = useMemo(() => filtered.filter(r => r.overdue_days > 30).length, [filtered])

//   /* AGING BUCKETS */
//   const agingData: AgingBucket[] = useMemo(() => {
//     const map: Record<string, { count: number; amount: number }> = {}
//     filtered.forEach(r => {
//       const b = agingBucket(r.overdue_days)
//       if (!map[b]) map[b] = { count: 0, amount: 0 }
//       map[b].count  += 1
//       map[b].amount += r.total
//     })
//     return Object.entries(map).map(([label, v]) => ({
//       label, ...v, color: BUCKET_COLORS[label] || "#94a3b8",
//     }))
//   }, [filtered])

//   /* TOP 6 BAR */
//   const topBar = useMemo(() =>
//     [...filtered].sort((a,b) => b.total - a.total).slice(0, 6),
//   [filtered])

//   const toggleSort = (col: typeof sortCol) => {
//     if (sortCol === col) setSortDir(d => d === "asc" ? "desc" : "asc")
//     else { setSortCol(col); setSortDir("desc") }
//   }

//   const SortIcon = ({ col }: { col: typeof sortCol }) =>
//     sortCol === col
//       ? <span className="ml-1 text-amber-300">{sortDir === "desc" ? "↓" : "↑"}</span>
//       : <span className="ml-1 opacity-30">↕</span>

//   return (
//     <div className="min-h-screen bg-slate-50 font-['DM_Sans',sans-serif]">

//       {/* ── TOP HEADER BAR ── */}
//       <div className="bg-[#0f2444] text-white px-8 py-5">
//         <div className="max-w-screen-xl mx-auto flex items-center justify-between flex-wrap gap-4">
//           <div>
//             <p className="text-xs tracking-[0.2em] uppercase text-slate-400 font-semibold">
//               Finance · Receivables
//             </p>
//             <h1 className="text-3xl font-black tracking-tight mt-0.5">
//               Outstanding Report
//             </h1>
//           </div>
//           <div className="flex gap-3">
//             <button
//               onClick={() => exportCSV(filtered)}
//               className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-xl text-sm font-semibold transition"
//             >
//               ⬇ CSV
//             </button>
//             <button
//               onClick={() => exportPDF(filtered, grandTotal)}
//               className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-900 px-4 py-2 rounded-xl text-sm font-bold transition shadow"
//             >
//               🖨 Print / PDF
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-screen-xl mx-auto px-8 py-6 space-y-6">

//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
//             ⚠ {error}
//           </div>
//         )}

//         {/* ── STAT CARDS ── */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           <StatCard label="Total Outstanding"
//             value={`₹${(grandTotal/100000).toFixed(1)}L`}
//             sub={fmt(grandTotal)}
//             accent="#dc2626" />
//           <StatCard label="Total Outlets"
//             value={String(filtered.length)}
//             sub="with pending dues"
//             accent="#6366f1" />
//           <StatCard label="Overdue (>30 days)"
//             value={String(overdueCount)}
//             sub={`${Math.round((overdueCount/Math.max(filtered.length,1))*100)}% of outlets`}
//             accent="#f97316" />
//           <StatCard label="Avg Outstanding"
//             value={fmt(grandTotal / Math.max(filtered.length, 1))}
//             sub="per outlet"
//             accent="#0ea5e9" />
//         </div>

//         {/* ── FILTERS ── */}
//         <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-100">
//           <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Filters</p>
//           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">

//             <input type="date" value={startDate}
//               onChange={e => setStartDate(e.target.value)}
//               className="col-span-1 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />

//             <input type="date" value={endDate}
//               onChange={e => setEndDate(e.target.value)}
//               className="col-span-1 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />

//             <select value={beatFilter} onChange={e => setBeatFilter(e.target.value)}
//               className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
//               <option value="">All Beats</option>
//               {beats.map(b => <option key={b} value={b}>{b}</option>)}
//             </select>

//             <select value={bucketFilter} onChange={e => setBucketFilter(e.target.value)}
//               className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
//               <option value="">All Aging</option>
//               {Object.keys(BUCKET_COLORS).map(b =>
//                 <option key={b} value={b}>{b}</option>
//               )}
//             </select>

//             <input type="number" placeholder="Min ₹" value={minAmt}
//               onChange={e => setMinAmt(e.target.value)}
//               className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />

//             <input type="number" placeholder="Max ₹" value={maxAmt}
//               onChange={e => setMaxAmt(e.target.value)}
//               className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />

//             <button onClick={fetchData}
//               className="bg-[#0f2444] text-white rounded-xl px-4 py-2 text-sm font-bold hover:bg-[#1a3a6e] transition">
//               Apply
//             </button>
//           </div>

//           {/* Search */}
//           <div className="mt-3">
//             <input placeholder="🔍  Search outlet, beat, code, phone…"
//               value={search}
//               onChange={e => setSearch(e.target.value)}
//               className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
//           </div>
//         </div>

//         {/* ── CHARTS ROW ── */}
//         <div className="grid md:grid-cols-2 gap-4">

//           {/* AGING PIE */}
//           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
//             <p className="text-sm font-bold text-slate-700 mb-4">Aging Distribution</p>
//             <div className="flex gap-4 items-center">
//               <ResponsiveContainer width="50%" height={200}>
//                 <PieChart>
//                   <Pie data={agingData} dataKey="amount" nameKey="label"
//                     cx="50%" cy="50%" outerRadius={80} innerRadius={48}>
//                     {agingData.map((entry, i) => (
//                       <Cell key={i} fill={entry.color} />
//                     ))}
//                   </Pie>
//                   <Tooltip formatter={(v: number) => fmt(v)} />
//                 </PieChart>
//               </ResponsiveContainer>
//               <div className="flex-1 space-y-2">
//                 {agingData.map(b => (
//                   <div key={b.label}
//                     onClick={() => setBucketFilter(b.label === bucketFilter ? "" : b.label)}
//                     className="flex items-center justify-between cursor-pointer group"
//                   >
//                     <div className="flex items-center gap-2">
//                       <span className="w-3 h-3 rounded-full flex-shrink-0"
//                         style={{ background: b.color }} />
//                       <span className="text-xs text-slate-600 group-hover:text-slate-900">
//                         {b.label}
//                       </span>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-xs font-bold text-slate-800">
//                         {fmt(b.amount)}
//                       </p>
//                       <p className="text-[10px] text-slate-400">{b.count} outlets</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* TOP CUSTOMERS BAR */}
//           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
//             <p className="text-sm font-bold text-slate-700 mb-4">Top 6 by Outstanding</p>
//             <ResponsiveContainer width="100%" height={220}>
//               <BarChart data={topBar} layout="vertical" margin={{ left: 0 }}>
//                 <XAxis type="number" tickFormatter={v => `₹${(v/1000).toFixed(0)}k`}
//                   tick={{ fontSize: 10 }} />
//                 <YAxis type="category" dataKey="name" width={90}
//                   tick={{ fontSize: 10 }} />
//                 <Tooltip formatter={(v: number) => fmt(v)} />
//                 <Bar dataKey="total" radius={[0, 6, 6, 0]}>
//                   {topBar.map((r, i) => (
//                     <Cell key={i} fill={BUCKET_COLORS[agingBucket(r.overdue_days)]} />
//                   ))}
//                 </Bar>
//               </BarChart>
//             </ResponsiveContainer>
//           </div>

//         </div>

//         {/* ── AGING BUCKET SUMMARY PILLS ── */}
//         <div className="flex flex-wrap gap-3">
//           {agingData.map(b => (
//             <button key={b.label}
//               onClick={() => setBucketFilter(b.label === bucketFilter ? "" : b.label)}
//               style={{
//                 background: b.label === bucketFilter ? b.color : b.color + "18",
//                 color:      b.label === bucketFilter ? "#fff"   : b.color,
//                 border:     `1.5px solid ${b.color}`,
//               }}
//               className="px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2"
//             >
//               <span>{b.label}</span>
//               <span className="opacity-70">{b.count} · {fmt(b.amount)}</span>
//             </button>
//           ))}
//           {bucketFilter && (
//             <button onClick={() => setBucketFilter("")}
//               className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
//               ✕ Clear Filter
//             </button>
//           )}
//         </div>

//         {/* ── TABLE ── */}
//         <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
//           <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
//             <p className="text-sm font-bold text-slate-700">
//               {filtered.length} Outlets
//               {bucketFilter && <span className="ml-2 text-xs text-indigo-500">· {bucketFilter}</span>}
//             </p>
//             <p className="text-sm font-black text-red-600">{fmt(grandTotal)}</p>
//           </div>

//           {loading ? (
//             <div className="py-16 text-center text-slate-400 text-sm">
//               <div className="animate-pulse">Loading outstanding data…</div>
//             </div>
//           ) : (
//             <div className="overflow-auto max-h-[540px]">
//               <table className="w-full text-sm">
//                 <thead className="bg-[#0f2444] text-white sticky top-0 z-10">
//                   <tr>
//                     <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide">#</th>
//                     <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide cursor-pointer"
//                       onClick={() => toggleSort("name")}>
//                       Outlet <SortIcon col="name" />
//                     </th>
//                     <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide">Beat</th>
//                     <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide">Code</th>
//                     <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide">Phone</th>
//                     <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide cursor-pointer"
//                       onClick={() => toggleSort("overdue_days")}>
//                       Aging <SortIcon col="overdue_days" />
//                     </th>
//                     <th className="px-4 py-3 text-right font-semibold text-xs tracking-wide">Balance O/S</th>
//                     <th className="px-4 py-3 text-right font-semibold text-xs tracking-wide cursor-pointer"
//                       onClick={() => toggleSort("total")}>
//                       Total O/S <SortIcon col="total" />
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {filtered.length === 0 ? (
//                     <tr>
//                       <td colSpan={8} className="text-center py-16 text-slate-400 text-sm">
//                         No outstanding records found
//                       </td>
//                     </tr>
//                   ) : (
//                     filtered.map((row, i) => (
//                       <tr key={row.id ?? i}
//                         className="border-b border-slate-50 hover:bg-slate-50 transition group">
//                         <td className="px-4 py-3 text-slate-400 text-xs">{i + 1}</td>
//                         <td className="px-4 py-3 font-semibold text-slate-800">{row.name}</td>
//                         <td className="px-4 py-3 text-slate-500 text-xs">{row.beat}</td>
//                         <td className="px-4 py-3 text-slate-500 text-xs font-mono">{row.code}</td>
//                         <td className="px-4 py-3 text-slate-500 text-xs">{row.phone}</td>
//                         <td className="px-4 py-3"><AgingPill days={row.overdue_days} /></td>
//                         <td className="px-4 py-3 text-right text-slate-600 text-xs">
//                           {fmt(row.balance)}
//                         </td>
//                         <td className="px-4 py-3 text-right font-black text-red-600">
//                           {fmt(row.total)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>

//                 {filtered.length > 0 && (
//                   <tfoot className="bg-slate-50 sticky bottom-0">
//                     <tr>
//                       <td colSpan={6} className="px-4 py-3 text-xs font-bold text-slate-600 text-right">
//                         Grand Total ({filtered.length} outlets)
//                       </td>
//                       <td className="px-4 py-3 text-right font-bold text-slate-600 text-sm">
//                         {fmt(filtered.reduce((s,r) => s + r.balance, 0))}
//                       </td>
//                       <td className="px-4 py-3 text-right font-black text-red-600 text-sm">
//                         {fmt(grandTotal)}
//                       </td>
//                     </tr>
//                   </tfoot>
//                 )}
//               </table>
//             </div>
//           )}
//         </div>

//       </div>
//     </div>
//   )
// }













"use client"

import { useEffect, useState, useMemo, useRef } from "react"
import { api } from "../../lib/api"
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  Cell, PieChart, Pie, Legend,
} from "recharts"

/* ─────────────────────────── TYPES ─────────────────────────── */
interface OutstandingRow {
  id: number
  name: string
  beat: string
  code: string
  phone: string
  address: string
  balance: number
  total: number
  overdue_days: number
  last_invoice_date?: string
}

interface AgingBucket {
  label: string
  count: number
  amount: number
  color: string
}

/* ─────────────────────────── HELPERS ─────────────────────────── */
const fmt = (v: number) =>
  `₹${Number(v || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`

const agingBucket = (days: number): string => {
  if (days <= 0)  return "Current"
  if (days <= 30) return "0–30 days"
  if (days <= 60) return "31–60 days"
  if (days <= 90) return "61–90 days"
  return "90+ days"
}

const BUCKET_COLORS: Record<string, string> = {
  "Current":    "#22c55e",
  "0–30 days":  "#facc15",
  "31–60 days": "#fb923c",
  "61–90 days": "#f87171",
  "90+ days":   "#dc2626",
}

/* ─────────────────────────── PDF EXPORT ─────────────────────────── */
const exportPDF = (rows: OutstandingRow[], total: number) => {
  const win = window.open("", "_blank")!
  const tableRows = rows
    .map(
      (r, i) => `
      <tr class="${i % 2 === 0 ? "even" : ""}">
        <td>${i + 1}</td>
        <td>${r.beat}</td>
        <td>${r.name}</td>
        <td>${r.code}</td>
        <td>${r.phone}</td>
        <td>${agingBucket(r.overdue_days)}</td>
        <td class="num">₹${Number(r.balance).toLocaleString("en-IN")}</td>
        <td class="num red">₹${Number(r.total).toLocaleString("en-IN")}</td>
      </tr>`
    )
    .join("")

  win.document.write(`<!DOCTYPE html><html><head>
    <meta charset="utf-8"/>
    <title>Outstanding Report</title>
    <style>
      * { margin:0; padding:0; box-sizing:border-box; }
      body { font-family: 'Segoe UI', sans-serif; font-size: 11px; color: #1e293b; padding: 24px; }
      h1 { font-size: 20px; font-weight: 700; color: #4f46e5; margin-bottom: 4px; }
      .meta { color: #64748b; font-size: 10px; margin-bottom: 16px; }
      .total-box { background: #4f46e5; color: white; display: inline-block;
        padding: 8px 20px; border-radius: 8px; font-size: 14px; font-weight: 700; margin-bottom: 16px; }
      table { width: 100%; border-collapse: collapse; }
      thead tr { background: #4f46e5; color: white; }
      th { padding: 8px 10px; text-align: left; font-weight: 600; }
      td { padding: 6px 10px; border-bottom: 1px solid #e2e8f0; }
      tr.even td { background: #f8fafc; }
      .num { text-align: right; }
      .red { color: #dc2626; font-weight: 600; }
      tfoot td { font-weight: 700; border-top: 2px solid #4f46e5; padding-top: 8px; }
    </style>
  </head><body>
    <h1>Outstanding Report</h1>
    <div class="meta">Generated on ${new Date().toLocaleString("en-IN")}</div>
    <div class="total-box">Total Outstanding: ₹${total.toLocaleString("en-IN")}</div>
    <table>
      <thead><tr>
        <th>#</th><th>Beat</th><th>Outlet</th><th>Code</th>
        <th>Phone</th><th>Aging</th><th>Balance O/S</th><th>Total O/S</th>
      </tr></thead>
      <tbody>${tableRows}</tbody>
      <tfoot><tr>
        <td colspan="7" style="text-align:right">Grand Total</td>
        <td class="num red">₹${total.toLocaleString("en-IN")}</td>
      </tr></tfoot>
    </table>
  </body></html>`)
  win.document.close()
  win.print()
}

/* ─────────────────────────── CSV EXPORT ─────────────────────────── */
const exportCSV = (rows: OutstandingRow[]) => {
  const headers = ["S.No","Beat","Outlet","Code","Phone","Address","Aging Bucket","Balance O/S","Total O/S"]
  const lines = [
    headers.join(","),
    ...rows.map((r, i) =>
      [i+1, r.beat, `"${r.name}"`, r.code, r.phone, `"${r.address}"`,
       agingBucket(r.overdue_days), r.balance, r.total].join(",")
    ),
  ]
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" })
  const a = document.createElement("a")
  a.href = URL.createObjectURL(blob)
  a.download = `Outstanding_Report_${new Date().toISOString().slice(0,10)}.csv`
  a.click()
}

/* ─────────────────────────── STAT CARD ─────────────────────────── */
function StatCard({ label, value, sub, accent }: {
  label: string; value: string; sub?: string; accent: string
}) {
  return (
    <div
      style={{ borderTop: `4px solid ${accent}` }}
      className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-1 border border-indigo-50"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">{label}</p>
      <p className="text-2xl font-black text-slate-800 leading-none">{value}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </div>
  )
}

/* ─────────────────────────── AGING PILL ─────────────────────────── */
function AgingPill({ days }: { days: number }) {
  const label = agingBucket(days)
  const color = BUCKET_COLORS[label]
  return (
    <span
      className="text-xs font-semibold px-2 py-0.5 rounded-full"
      style={{ background: color + "22", color }}
    >
      {label}
    </span>
  )
}

/* ═══════════════════════════ MAIN PAGE ═══════════════════════════ */
export default function OutstandingReport() {
  const [data, setData]               = useState<OutstandingRow[]>([])
  const [loading, setLoading]         = useState(false)
  const [error, setError]             = useState("")
  const [search, setSearch]           = useState("")
  const [startDate, setStartDate]     = useState("")
  const [endDate, setEndDate]         = useState("")
  const [beatFilter, setBeatFilter]   = useState("")
  const [minAmt, setMinAmt]           = useState("")
  const [maxAmt, setMaxAmt]           = useState("")
  const [bucketFilter, setBucketFilter] = useState("")
  const [sortCol, setSortCol]         = useState<"total"|"overdue_days"|"name">("total")
  const [sortDir, setSortDir]         = useState<"asc"|"desc">("desc")

  /* FETCH */
  const fetchData = async () => {
    try {
      setLoading(true); setError("")
      const res = await api.get("/reports/outstanding", {
        params: {
          ...(startDate && { start_date: startDate }),
          ...(endDate   && { end_date: endDate }),
          ...(beatFilter && { beat: beatFilter }),
          ...(minAmt    && { min_amount: Number(minAmt) }),
          ...(maxAmt    && { max_amount: Number(maxAmt) }),
        },
      })
      setData(res.data || [])
    } catch {
      setError("Failed to load outstanding data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  /* BEATS list */
  const beats = useMemo(() =>
    [...new Set(data.map(d => d.beat).filter(Boolean))].sort(),
  [data])

  /* FILTER + SORT */
  const filtered = useMemo(() => {
    let rows = data.filter(d => {
      const q = search.toLowerCase()
      const matchSearch = `${d.name} ${d.beat} ${d.code} ${d.phone}`
        .toLowerCase().includes(q)
      const matchBucket = !bucketFilter || agingBucket(d.overdue_days) === bucketFilter
      return matchSearch && matchBucket
    })
    rows = [...rows].sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1
      if (sortCol === "name") return mul * a.name.localeCompare(b.name)
      return mul * ((a[sortCol] as number) - (b[sortCol] as number))
    })
    return rows
  }, [data, search, bucketFilter, sortCol, sortDir])

  /* TOTALS */
  const grandTotal   = useMemo(() => filtered.reduce((s, r) => s + r.total, 0), [filtered])
  const overdueCount = useMemo(() => filtered.filter(r => r.overdue_days > 30).length, [filtered])

  /* AGING BUCKETS */
  const agingData: AgingBucket[] = useMemo(() => {
    const map: Record<string, { count: number; amount: number }> = {}
    filtered.forEach(r => {
      const b = agingBucket(r.overdue_days)
      if (!map[b]) map[b] = { count: 0, amount: 0 }
      map[b].count  += 1
      map[b].amount += r.total
    })
    return Object.entries(map).map(([label, v]) => ({
      label, ...v, color: BUCKET_COLORS[label] || "#94a3b8",
    }))
  }, [filtered])

  /* TOP 6 BAR */
  const topBar = useMemo(() =>
    [...filtered].sort((a, b) => b.total - a.total).slice(0, 6),
  [filtered])

  const toggleSort = (col: typeof sortCol) => {
    if (sortCol === col) setSortDir(d => d === "asc" ? "desc" : "asc")
    else { setSortCol(col); setSortDir("desc") }
  }

  const SortIcon = ({ col }: { col: typeof sortCol }) =>
    sortCol === col
      ? <span className="ml-1 text-indigo-200">{sortDir === "desc" ? "↓" : "↑"}</span>
      : <span className="ml-1 opacity-30">↕</span>

  return (
    <div className="min-h-screen bg-indigo-50/40 font-['DM_Sans',sans-serif]">

      {/* ── TOP HEADER BAR ── */}
      <div className="bg-indigo-600 text-white px-8 py-5 shadow-lg shadow-indigo-900/20">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-indigo-200 font-semibold">
              Finance · Receivables
            </p>
            <h1 className="text-3xl font-black tracking-tight mt-0.5">
              Outstanding Report
            </h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => exportCSV(filtered)}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-xl text-sm font-semibold transition"
            >
              ⬇ CSV
            </button>
            <button
              onClick={() => exportPDF(filtered, grandTotal)}
              className="flex items-center gap-2 bg-white hover:bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl text-sm font-bold transition shadow"
            >
              🖨 Print / PDF
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-8 py-6 space-y-6">

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
            ⚠ {error}
          </div>
        )}

        {/* ── STAT CARDS ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Total Outstanding"
            value={`₹${(grandTotal / 100000).toFixed(1)}L`}
            sub={fmt(grandTotal)}
            accent="#dc2626" />
          <StatCard label="Total Outlets"
            value={String(filtered.length)}
            sub="with pending dues"
            accent="#6366f1" />
          <StatCard label="Overdue (>30 days)"
            value={String(overdueCount)}
            sub={`${Math.round((overdueCount / Math.max(filtered.length, 1)) * 100)}% of outlets`}
            accent="#f97316" />
          <StatCard label="Avg Outstanding"
            value={fmt(grandTotal / Math.max(filtered.length, 1))}
            sub="per outlet"
            accent="#0ea5e9" />
        </div>

        {/* ── FILTERS ── */}
        <div className="bg-white rounded-2xl shadow-sm p-5 border border-indigo-100">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">Filters</p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">

            <input type="date" value={startDate}
              onChange={e => setStartDate(e.target.value)}
              className="col-span-1 border border-indigo-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 text-slate-700" />

            <input type="date" value={endDate}
              onChange={e => setEndDate(e.target.value)}
              className="col-span-1 border border-indigo-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 text-slate-700" />

            <select value={beatFilter} onChange={e => setBeatFilter(e.target.value)}
              className="border border-indigo-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 text-slate-700">
              <option value="">All Beats</option>
              {beats.map(b => <option key={b} value={b}>{b}</option>)}
            </select>

            <select value={bucketFilter} onChange={e => setBucketFilter(e.target.value)}
              className="border border-indigo-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 text-slate-700">
              <option value="">All Aging</option>
              {Object.keys(BUCKET_COLORS).map(b =>
                <option key={b} value={b}>{b}</option>
              )}
            </select>

            <input type="number" placeholder="Min ₹" value={minAmt}
              onChange={e => setMinAmt(e.target.value)}
              className="border border-indigo-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 text-slate-700" />

            <input type="number" placeholder="Max ₹" value={maxAmt}
              onChange={e => setMaxAmt(e.target.value)}
              className="border border-indigo-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 text-slate-700" />

            <button
              onClick={fetchData}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-4 py-2 text-sm font-bold transition shadow-sm shadow-indigo-300"
            >
              Apply
            </button>
          </div>

          {/* Search */}
          <div className="mt-3">
            <input
              placeholder="🔍  Search outlet, beat, code, phone…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full border border-indigo-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 text-slate-700"
            />
          </div>
        </div>

        {/* ── CHARTS ROW ── */}
        <div className="grid md:grid-cols-2 gap-4">

          {/* AGING PIE */}
          <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-5">
            <p className="text-sm font-bold text-indigo-700 mb-4">Aging Distribution</p>
            <div className="flex gap-4 items-center">
              <ResponsiveContainer width="50%" height={200}>
                <PieChart>
                  <Pie data={agingData} dataKey="amount" nameKey="label"
                    cx="50%" cy="50%" outerRadius={80} innerRadius={48}>
                    {agingData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => fmt(v)} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {agingData.map(b => (
                  <div key={b.label}
                    onClick={() => setBucketFilter(b.label === bucketFilter ? "" : b.label)}
                    className="flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ background: b.color }} />
                      <span className="text-xs text-slate-600 group-hover:text-indigo-700">
                        {b.label}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-800">{fmt(b.amount)}</p>
                      <p className="text-[10px] text-slate-400">{b.count} outlets</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TOP CUSTOMERS BAR */}
          <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-5">
            <p className="text-sm font-bold text-indigo-700 mb-4">Top 6 by Outstanding</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={topBar} layout="vertical" margin={{ left: 0 }}>
                <XAxis type="number" tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`}
                  tick={{ fontSize: 10 }} />
                <YAxis type="category" dataKey="name" width={90}
                  tick={{ fontSize: 10 }} />
                <Tooltip formatter={(v: number) => fmt(v)} />
                <Bar dataKey="total" radius={[0, 6, 6, 0]}>
                  {topBar.map((r, i) => (
                    <Cell key={i} fill={BUCKET_COLORS[agingBucket(r.overdue_days)]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* ── AGING BUCKET SUMMARY PILLS ── */}
        <div className="flex flex-wrap gap-3">
          {agingData.map(b => (
            <button key={b.label}
              onClick={() => setBucketFilter(b.label === bucketFilter ? "" : b.label)}
              style={{
                background: b.label === bucketFilter ? b.color : b.color + "18",
                color:      b.label === bucketFilter ? "#fff"   : b.color,
                border:     `1.5px solid ${b.color}`,
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2"
            >
              <span>{b.label}</span>
              <span className="opacity-70">{b.count} · {fmt(b.amount)}</span>
            </button>
          ))}
          {bucketFilter && (
            <button onClick={() => setBucketFilter("")}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-50 text-indigo-500 border border-indigo-200">
              ✕ Clear Filter
            </button>
          )}
        </div>

        {/* ── TABLE ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-indigo-50 flex items-center justify-between">
            <p className="text-sm font-bold text-indigo-700">
              {filtered.length} Outlets
              {bucketFilter && <span className="ml-2 text-xs text-indigo-400">· {bucketFilter}</span>}
            </p>
            <p className="text-sm font-black text-red-600">{fmt(grandTotal)}</p>
          </div>

          {loading ? (
            <div className="py-16 text-center text-indigo-300 text-sm">
              <div className="animate-pulse">Loading outstanding data…</div>
            </div>
          ) : (
            <div className="overflow-auto max-h-[540px]">
              <table className="w-full text-sm">
                <thead className="bg-indigo-600 text-white sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide">#</th>
                    <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide cursor-pointer"
                      onClick={() => toggleSort("name")}>
                      Outlet <SortIcon col="name" />
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide">Beat</th>
                    <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide">Code</th>
                    <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide">Phone</th>
                    <th className="px-4 py-3 text-left font-semibold text-xs tracking-wide cursor-pointer"
                      onClick={() => toggleSort("overdue_days")}>
                      Aging <SortIcon col="overdue_days" />
                    </th>
                    <th className="px-4 py-3 text-right font-semibold text-xs tracking-wide">Balance O/S</th>
                    <th className="px-4 py-3 text-right font-semibold text-xs tracking-wide cursor-pointer"
                      onClick={() => toggleSort("total")}>
                      Total O/S <SortIcon col="total" />
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-16 text-indigo-300 text-sm">
                        No outstanding records found
                      </td>
                    </tr>
                  ) : (
                    filtered.map((row, i) => (
                      <tr key={row.id ?? i}
                        className="border-b border-indigo-50 hover:bg-indigo-50/60 transition group">
                        <td className="px-4 py-3 text-slate-400 text-xs">{i + 1}</td>
                        <td className="px-4 py-3 font-semibold text-slate-800">{row.name}</td>
                        <td className="px-4 py-3 text-slate-500 text-xs">{row.beat}</td>
                        <td className="px-4 py-3 text-slate-500 text-xs font-mono">{row.code}</td>
                        <td className="px-4 py-3 text-slate-500 text-xs">{row.phone}</td>
                        <td className="px-4 py-3"><AgingPill days={row.overdue_days} /></td>
                        <td className="px-4 py-3 text-right text-slate-600 text-xs">
                          {fmt(row.balance)}
                        </td>
                        <td className="px-4 py-3 text-right font-black text-red-600">
                          {fmt(row.total)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

                {filtered.length > 0 && (
                  <tfoot className="bg-indigo-50 sticky bottom-0">
                    <tr>
                      <td colSpan={6} className="px-4 py-3 text-xs font-bold text-indigo-600 text-right">
                        Grand Total ({filtered.length} outlets)
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-slate-600 text-sm">
                        {fmt(filtered.reduce((s, r) => s + r.balance, 0))}
                      </td>
                      <td className="px-4 py-3 text-right font-black text-red-600 text-sm">
                        {fmt(grandTotal)}
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}