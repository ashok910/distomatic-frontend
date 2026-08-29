

// // // // // NEXT









// // // // // "use client"

// // // // // import { useEffect, useState } from "react"
// // // // // import { useNavigate } from "react-router-dom"
// // // // // import { api } from "../lib/api"
// // // // // import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
// // // // // import { BarChart, Bar, Line } from "recharts"
// // // // // import { motion } from "framer-motion"
// // // // // import { Legend } from "recharts"
// // // // // import { ReferenceLine } from "recharts"
// // // // // import {
// // // // //   AreaChart,
// // // // //   Area,
// // // // //   XAxis,
// // // // //   YAxis,
// // // // //   Tooltip,
// // // // //   ResponsiveContainer,
// // // // //   CartesianGrid,
// // // // //   PieChart,
// // // // //   Pie,
// // // // //   Cell,
// // // // // } from "recharts"

// // // // // // ---------------- TYPES ----------------
// // // // // interface DashboardData {
// // // // //   kpis: {
// // // // //     revenueToday: number
// // // // //     collectionsToday: number
// // // // //     totalOutstanding: number
// // // // //     pendingDispatch: number
// // // // //     lowStockCount: number
// // // // //   }
// // // // //   alerts: { level: "critical" | "warning" | "info"; message: string }[]
// // // // //   // trend: { date: string; revenue: number }[]
// // // // //   trend: { date: string; revenue: number; collections: number }[]
// // // // // }

// // // // // // ---------------- MAIN ----------------
// // // // // export default function DashboardPage() {
// // // // //   const [data, setData] = useState<DashboardData | null>(null)
// // // // //   const [loading, setLoading] = useState(true)
// // // // //   const [error, setError] = useState("")
// // // // //   const navigate = useNavigate()

// // // // //   const [openOutstanding, setOpenOutstanding] = useState(false)
// // // // //   const [outstandingList, setOutstandingList] = useState<any[]>([])
// // // // //   const [loadingOutstanding, setLoadingOutstanding] = useState(false)
// // // // //   const [search, setSearch] = useState("")
// // // // //   const [selectedBeat, setSelectedBeat] = useState("ALL")
// // // // //   const beats = ["ALL", ...new Set(outstandingList.map(c => c.beat || "Default"))]

// // // // //   const [startDate, setStartDate] = useState("")
// // // // //   const [endDate, setEndDate] = useState("")
// // // // //   const [paymentData, setPaymentData] = useState<any[]>([])
// // // // //   const [productData, setProductData] = useState<any[]>([])
// // // // //   const [activeIndex, setActiveIndex] = useState(0)



// // // // //   // revenue trend 
// // // // //   const [trendStart, setTrendStart] = useState("")
// // // // //   const [trendEnd, setTrendEnd] = useState("")
// // // // //   const [prevTrend, setPrevTrend] = useState<any[]>([])

// // // // //   // product contribution
// // // // //   const [paretoStart, setParetoStart] = useState("")
// // // // //   const [paretoEnd, setParetoEnd] = useState("")


// // // // //   const cash = paymentData.find(p => p.name === "Cash")?.value || 0
// // // // //   const bank = paymentData.find(p => p.name === "Bank")?.value || 0

// // // // //   const getPrevDate = (start: string, end: string) => {
// // // // //     const s = new Date(start)
// // // // //     const e = new Date(end)
  
// // // // //     const diff = e.getTime() - s.getTime()
  
// // // // //     const prevEnd = new Date(s.getTime() - 1)
// // // // //     const prevStart = new Date(prevEnd.getTime() - diff)
  
// // // // //     return {
// // // // //       start: prevStart.toISOString().split("T")[0],
// // // // //       end: prevEnd.toISOString().split("T")[0],
// // // // //     }
// // // // //   }

  
// // // // //   const fetchTrend = async () => {
// // // // //     if (!trendStart || !trendEnd) return
  
// // // // //     const res = await api.get(
// // // // //       `/dashboard/revenue-trend?start_date=${trendStart}&end_date=${trendEnd}`
// // // // //     )
  
// // // // //     // previous period
// // // // //     const prevDates = getPrevDate(trendStart, trendEnd)

// // // // //     const prevRes = await api.get(
// // // // //       `/dashboard/revenue-trend?start_date=${prevDates.start}&end_date=${prevDates.end}`
// // // // //     )

// // // // //     // set both
// // // // //     if (res.data) {
// // // // //     setData(prev => (prev ? { ...prev, trend: res.data } : prev))
// // // // //   }
// // // // //       setPrevTrend(prevRes.data)
// // // // //     }

// // // // //   const COLORS = ["#22c55e", "#3b82f6"]

// // // // //   useEffect(() => {
// // // // //     if (trendStart && trendEnd) {
// // // // //       fetchTrend()
// // // // //     }
// // // // //   }, [trendStart, trendEnd])

// // // // //   useEffect(() => {
// // // // //     fetchData()
    
// // // // //   }, [])


// // // // //   useEffect(() => {
   
// // // // //     const today = new Date()
// // // // //     const past = new Date()
// // // // //     past.setDate(today.getDate() - 6)

// // // // //     const todayStr = today.toISOString().split("T")[0]
// // // // //     const pastStr = past.toISOString().split("T")[0]

// // // // //     setParetoStart(pastStr)
// // // // //     setParetoEnd(todayStr)

// // // // //     // payment dates
// // // // //     setStartDate(todayStr)
// // // // //     setEndDate(todayStr)

// // // // //     // trend dates (last 7 days)
// // // // //     setTrendStart(pastStr)
// // // // //     setTrendEnd(todayStr)
// // // // //   }, [])

// // // // //   console.log("trend data:", data?.trend)

// // // // //   const fetchData = async () => {
// // // // //     try {
// // // // //       const res = await api.get("/dashboard/control-room")
// // // // //       setData(res.data)
// // // // //     } catch {
// // // // //       setError("Failed to load dashboard")
// // // // //     } finally {
// // // // //       setLoading(false)
// // // // //     }
// // // // //   }

// // // // //   const fetchOutstanding = async () => {
// // // // //     try {
// // // // //       setLoadingOutstanding(true)
// // // // //       const res = await api.get("/dashboard/outstanding")
// // // // //       setOutstandingList(res.data || [])
// // // // //       setOpenOutstanding(true)
// // // // //     } finally {
// // // // //       setLoadingOutstanding(false)
// // // // //     }
// // // // //   }

// // // // //   const fetchPaymentData = async () => {
// // // // //     if (!startDate || !endDate) return
// // // // //     const res = await api.get(
// // // // //       `/dashboard/payment-distribution?start_date=${startDate}&end_date=${endDate}`
// // // // //     )
// // // // //     setPaymentData(res.data)
// // // // //   }

// // // // //   const fetchProductContribution = async () => {
// // // // //     if (!paretoStart || !paretoEnd) return
  
// // // // //     try {
// // // // //       const res = await api.get("/dashboard/product-contribution", {
// // // // //         params: {
// // // // //           start_date: paretoStart,
// // // // //           end_date: paretoEnd,
// // // // //         },
// // // // //       })
  
// // // // //       setProductData(res.data || [])   // ✅ IMPORTANT
// // // // //     } catch (e) {
// // // // //       console.error(e)
// // // // //       setProductData([])               // ✅ fallback
// // // // //     }
// // // // //   }


// // // // //   if (loading) {
// // // // //     return <div className="h-screen flex items-center justify-center">Loading...</div>
// // // // //   }

// // // // //   if (error) {
// // // // //     return <div className="h-screen flex items-center justify-center text-red-500">{error}</div>
// // // // //   }

// // // // //   if (!data) return null

// // // // //   console.log("TREND DATA:", data?.trend)
// // // // //   const currentTotal = (data.trend || []).reduce((sum, d) => sum + d.revenue, 0)

// // // // //   const prevTotal = (prevTrend || []).reduce((sum, d) => sum + d.revenue, 0)

// // // // //   const growth = prevTotal
// // // // //     ? ((currentTotal - prevTotal) / prevTotal) * 100
// // // // //     : 0

// // // // //     const chartData = data?.trend || []

// // // // //   const goTo = (path: string) => navigate(path)

// // // // //   return (
// // // // //     <div className="h-screen bg-gray-100 p-6 overflow-hidden">
// // // // //       <div className="max-w-7xl mx-auto h-full flex flex-col">

// // // // //         {/* HEADER */}
// // // // //         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
// // // // //           <h1 className="text-3xl font-bold">Distribution Intelligence</h1>
// // // // //           <p className="text-gray-500">Enterprise Command Dashboard</p>
// // // // //         </motion.div>

// // // // //         {/* KPI */}
// // // // //         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
// // // // //           <KPI title="Revenue" value={data.kpis.revenueToday} color="orange" onClick={() => goTo("/orders")} />
// // // // //           <KPI title="Collections" value={data.kpis.collectionsToday} color="green" onClick={() => goTo("/payments")} />
// // // // //           <KPI title="Outstanding" value={data.kpis.totalOutstanding} color="red" onClick={fetchOutstanding} />
// // // // //           <KPI title="Pending" value={data.kpis.pendingDispatch} color="yellow" onClick={() => goTo("/orders")} />
// // // // //           <KPI title="Low Stock" value={data.kpis.lowStockCount} color="purple" onClick={() => goTo("/products")} />
// // // // //         </div>

// // // // //         {data.trend?.every(d => d.revenue === 0) && (
// // // // //                     <div className="text-center text-gray-400 py-4">
// // // // //                       No revenue in selected period
// // // // //                     </div>
// // // // //                   )}

// // // // //         {/* MAIN GRID */}
// // // // //         <div className="flex-1 overflow-y-auto mt-4 pr-2">
// // // // //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

// // // // //           {/* REVENUE TREND */}
// // // // //           <motion.div
// // // // //             className="lg:col-span-8"
// // // // //             initial={{ opacity: 0, y: 20 }}
// // // // //             animate={{ opacity: 1, y: 0 }}
// // // // //           >
            
            
// // // // //             <Card className="rounded-2xl shadow-lg bg-white h-full hover:shadow-2xl transition-all duration-300">

// // // // //             <CardHeader>
// // // // //               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">

// // // // //                 {/* LEFT SIDE */}
// // // // //                 <div className="flex items-center gap-3">
// // // // //                   <CardTitle>Revenue Trend</CardTitle>

// // // // //                   <div
// // // // //                     className={`text-xs font-bold px-2 py-1 rounded ${
// // // // //                       growth >= 0
// // // // //                         ? "text-green-600 bg-green-100"
// // // // //                         : "text-red-600 bg-red-100"
// // // // //                     }`}
// // // // //                   >
// // // // //                     {growth >= 0 ? "↑" : "↓"} {Math.abs(growth).toFixed(1)}%
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 {/* RIGHT SIDE FILTER */}
// // // // //                 <div className="flex items-center gap-2">

// // // // //                   <input
// // // // //                     type="date"
// // // // //                     value={trendStart}
// // // // //                     onChange={(e) => setTrendStart(e.target.value)}
// // // // //                     className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // // //                   />

// // // // //                   <input
// // // // //                     type="date"
// // // // //                     value={trendEnd}
// // // // //                     onChange={(e) => setTrendEnd(e.target.value)}
// // // // //                     className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // // //                   />

// // // // //                   <button
// // // // //                     onClick={fetchTrend}
// // // // //                     className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 h-8 rounded"
// // // // //                   >
// // // // //                     Apply
// // // // //                   </button>

// // // // //                 </div>

// // // // //               </div>
// // // // //             </CardHeader>
            
// // // // //               <CardContent style={{ width: "100%", height: 300 }}>
// // // // //                 <ResponsiveContainer width="100%" height={300}>
// // // // //                   <AreaChart data={chartData}>
// // // // //                     <CartesianGrid strokeDasharray="3 3" />
// // // // //                     <XAxis
// // // // //                       dataKey="date"
// // // // //                       tickFormatter={(d) => d.slice(5)}
// // // // //                     />
// // // // //                     <YAxis />
// // // // //                     <Tooltip />
// // // // //                     <Legend
// // // // //                       verticalAlign="bottom"
// // // // //                       height={36}
// // // // //                       wrapperStyle={{ fontSize: "12px" }}
// // // // //                     />

// // // // //                     <defs>
// // // // //                       <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
// // // // //                         <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
// // // // //                         <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
// // // // //                       </linearGradient>
// // // // //                     </defs>

// // // // //                     {/* <Area
// // // // //                       type="monotone"
// // // // //                       dataKey="revenue"
// // // // //                       stroke="#f97316"
// // // // //                       fill="url(#colorRevenue)"
// // // // //                       strokeWidth={3}
// // // // //                       dot={{ r: 3 }}
// // // // //                       activeDot={{ r: 6 }}
// // // // //                     /> */}
// // // // //                     {/* 🟠 REVENUE */}
// // // // //                     <Area
// // // // //                       type="monotone"
// // // // //                       dataKey="revenue"
// // // // //                       stroke="#f97316"
// // // // //                       fill="url(#colorRevenue)"
// // // // //                       strokeWidth={3}
// // // // //                       dot={{ r: 3 }}
// // // // //                       activeDot={{ r: 6 }}
// // // // //                       name="Revenue"
// // // // //                     />

// // // // //                     {/* 🟢 COLLECTION */}
// // // // //                     <Area
// // // // //                       type="monotone"
// // // // //                       dataKey="collections"
// // // // //                       stroke="#22c55e"
// // // // //                       fill="#22c55e"
// // // // //                       fillOpacity={0.15}
// // // // //                       strokeWidth={3}
// // // // //                       dot={{ r: 3 }}
// // // // //                       activeDot={{ r: 6 }}
// // // // //                       name="Collections"
// // // // //                     />
// // // // //                   </AreaChart>
// // // // //                 </ResponsiveContainer>
// // // // //               </CardContent>

// // // // //             </Card>
// // // // //           </motion.div>

// // // // //           {/* TOP 5 PRODUCTS - PREMIUM */}
// // // // //           <div className="lg:col-span-4">
// // // // //             <Card className="rounded-2xl shadow-lg p-5 h-full bg-white hover:shadow-2xl transition">

// // // // //               {/* HEADER */}
// // // // //               <div className="flex justify-between items-center mb-4">
// // // // //                 <h3 className="text-sm font-semibold">Top 5 Products</h3>
// // // // //                 <span className="text-xs text-gray-400">By Revenue</span>
// // // // //               </div>

// // // // //               {/* LIST */}
// // // // //               {productData.length === 0 ? (
// // // // //                 <div className="text-gray-400 text-sm text-center py-6">
// // // // //                   No product data
// // // // //                 </div>
// // // // //               ) : (
// // // // //                 <div className="space-y-3">

// // // // //                   {(productData || []).slice(0, 5).map((item: any, i: number) => {
// // // // //                     const max = productData[0]?.sales || 1
// // // // //                     const percent = (item.sales / max) * 100

// // // // //                     return (
// // // // //                       <div key={i} className="space-y-1">

// // // // //                         {/* TOP ROW */}
// // // // //                         <div className="flex justify-between items-center">

// // // // //                           <div className="flex items-center gap-2 w-[65%]">
// // // // //                             {/* RANK */}
// // // // //                             <span className="text-xs font-bold text-white bg-indigo-500 px-2 py-0.5 rounded">
// // // // //                               #{i + 1}
// // // // //                             </span>

// // // // //                             {/* NAME */}
// // // // //                             <span className="text-sm font-medium truncate">
// // // // //                               {item.product}
// // // // //                             </span>
// // // // //                           </div>

// // // // //                           {/* VALUE */}
// // // // //                           <span className="text-sm font-semibold text-indigo-600">
// // // // //                             ₹{Math.round(item.sales)}
// // // // //                           </span>
// // // // //                         </div>

// // // // //                         {/* PROGRESS BAR (THIS MAKES IT SAAS) */}
// // // // //                         <div className="w-full bg-gray-200 h-1.5 rounded">
// // // // //                           <div
// // // // //                             className="bg-indigo-500 h-1.5 rounded"
// // // // //                             style={{ width: `${percent}%` }}
// // // // //                           />
// // // // //                         </div>

// // // // //                         {/* CONTRIBUTION */}
// // // // //                         <div className="text-[10px] text-gray-400 text-right">
// // // // //                           {item.cumulative?.toFixed(1)}% contribution
// // // // //                         </div>

// // // // //                       </div>
// // // // //                     )
// // // // //                   })}
// // // // //                 </div>
// // // // //               )}

// // // // //             </Card>
// // // // //           </div>

          

// // // // //           {/* PRODUCT CONTRIBUTION  */}

// // // // //           <motion.div
// // // // //               className="lg:col-span-8"
// // // // //               initial={{ opacity: 0, y: 20 }}
// // // // //               animate={{ opacity: 1, y: 0 }}

// // // // //             >
              
// // // // //               <Card className="rounded-2xl shadow-lg bg-white hover:shadow-2xl transition-all duration-300">

// // // // //               <CardHeader>
// // // // //                 <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">

// // // // //                   {/* LEFT */}
// // // // //                   <div className="flex items-center gap-2">
// // // // //                     <CardTitle className="text-lg font-semibold">
// // // // //                       Product Contribution
// // // // //                       <span className="text-gray-400 ml-1">(Pareto)</span>
// // // // //                     </CardTitle>
// // // // //                   </div>

// // // // //                   {/* RIGHT */}
// // // // //                   <div className="flex items-center gap-2">

// // // // //                     <input
// // // // //                       type="date"
// // // // //                       value={paretoStart}
// // // // //                       onChange={(e) => setParetoStart(e.target.value)}
// // // // //                       className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // // //                     />

// // // // //                     <input
// // // // //                       type="date"
// // // // //                       value={paretoEnd}
// // // // //                       onChange={(e) => setParetoEnd(e.target.value)}
// // // // //                       className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // // //                     />

// // // // //                     <button
// // // // //                       onClick={fetchProductContribution}
// // // // //                       className="bg-indigo-600 text-white text-xs px-3 h-8 rounded"
// // // // //                     >
// // // // //                       Apply
// // // // //                     </button>

// // // // //                   </div>

// // // // //                 </div>
// // // // //               </CardHeader>

// // // // //               <CardContent className="p-4">
// // // // //                 <div style={{ width: "100%", height: 350 }}>
// // // // //                   <ResponsiveContainer width="100%" height="100%">
                
// // // // //                     <BarChart data={productData}>

// // // // //                       <CartesianGrid strokeDasharray="3 3" />

// // // // //                       <XAxis
// // // // //                         dataKey="product"
// // // // //                         tick={{
// // // // //                           fontSize: 12,
// // // // //                           fill: "#111",
// // // // //                           fontWeight: 500
// // // // //                         }}
// // // // //                         interval={0}
// // // // //                         angle={-30}
// // // // //                         textAnchor="end"
// // // // //                         height={80}
// // // // //                         tickFormatter={(value) =>
// // // // //                           value.length > 10 ? value.slice(0, 10) + "…" : value
// // // // //                         }
// // // // //                       />

// // // // //                       <YAxis yAxisId="left" />
// // // // //                       <YAxis yAxisId="right" orientation="right" />


// // // // //                       <Tooltip
// // // // //                         formatter={(value: any, name: any) => {
// // // // //                           if (name === "sales") return [`₹${Number(value).toLocaleString()}`, "Sales"]
// // // // //                           if (name === "cumulative") return [`${value}%`, "Cumulative %"]
// // // // //                           return [value, name]
// // // // //                         }}
// // // // //                       />
// // // // //                       {/* <Legend /> */}
// // // // //                       <Legend
// // // // //                         verticalAlign="top"
// // // // //                         align="right"
// // // // //                         wrapperStyle={{ fontSize: "12px", paddingBottom: "10px" }}
// // // // //                       />

// // // // //                       <ReferenceLine
// // // // //                         yAxisId="right"
// // // // //                         y={80}
// // // // //                         stroke="green"
// // // // //                         strokeDasharray="5 5"
// // // // //                         label="80% Pareto"
// // // // //                       />

// // // // //                       {/* 🔵 SALES */}
// // // // //                       <Bar
// // // // //                         yAxisId="left"
// // // // //                         dataKey="sales"
// // // // //                         fill="#3b82f6"
// // // // //                         name="Sales"
// // // // //                       />

// // // // //                       {/* 🔴 CUMULATIVE */}
// // // // //                       <Line
// // // // //                         yAxisId="right"
// // // // //                         type="monotone"
// // // // //                         dataKey="cumulative"
// // // // //                         stroke="#ef4444"
// // // // //                         strokeWidth={3}
// // // // //                         name="Cumulative %"
// // // // //                       />

// // // // //                     </BarChart>
// // // // //                   </ResponsiveContainer>
// // // // //                   </div>

// // // // //                   {productData.length === 0 && (
// // // // //                     <div className="text-center text-gray-400 mt-4">
// // // // //                       No product data
// // // // //                     </div>
// // // // //                   )}
// // // // //                 </CardContent>

// // // // //               </Card>
// // // // //             </motion.div>
            


// // // // //           {/* RIGHT PANEL */}
// // // // //           <div className="lg:col-span-4 flex flex-col gap-4">

// // // // //             <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 200 }}>
// // // // //               <Card className="rounded-2xl shadow-lg bg-white p-4 flex flex-col h-full min-h-[340px]">

// // // // //                 {/* HEADER */}
// // // // //                 <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-2">
// // // // //                   <CardTitle className="text-base">Payment Distribution</CardTitle>

// // // // //                   <div className="flex flex-wrap items-center gap-2 bg-gray-50 px-2 py-1 rounded-lg border">
// // // // //                     <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="text-xs bg-white border border-gray-200 rounded px-2 py-1 h-8 w-[110px] outline-none focus:ring-2 focus:ring-indigo-200" />
// // // // //                     <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="text-xs bg-white border border-gray-200 rounded px-2 py-1 h-8 w-[110px] outline-none focus:ring-2 focus:ring-indigo-200" />

// // // // //                     <motion.button
// // // // //                       whileHover={{ scale: 1.05 }}
// // // // //                       onClick={fetchPaymentData}
// // // // //                       className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 h-8 rounded-md shadow-sm"
// // // // //                     >
// // // // //                       Apply
// // // // //                     </motion.button>
// // // // //                   </div>
// // // // //                 </div>

                

             
// // // // //                 {/* CHART */}
// // // // //                 <div className="flex-1 flex items-center justify-center relative h-[260px] mt-2">
// // // // //                   <ResponsiveContainer width="100%" height="100%">
// // // // //                     <PieChart>
// // // // //                       <Pie
// // // // //                         data={paymentData}
// // // // //                         dataKey="value"
// // // // //                         innerRadius={60}
// // // // //                         outerRadius={90}
// // // // //                         onMouseEnter={(_, i) => setActiveIndex(i)}
                        
// // // // //                       >
// // // // //                         {paymentData.map((_, i) => (
// // // // //                           <Cell key={i} fill={COLORS[i % COLORS.length]} />
// // // // //                         ))}
// // // // //                       </Pie>
// // // // //                       <Legend
// // // // //                         verticalAlign="bottom"
// // // // //                         height={36}
// // // // //                         formatter={(value) => (
// // // // //                           <span style={{ fontSize: "12px" }}>{value}</span>
// // // // //                         )}
// // // // //                       />
// // // // //                       {/* <Tooltip /> */}
// // // // //                       <Tooltip
// // // // //                         formatter={(value: any, name: any, props: any) => {
// // // // //                           const total = paymentData.reduce((sum, item) => sum + item.value, 0)
// // // // //                           const percent = ((value / total) * 100).toFixed(1)

// // // // //                           return [`${percent}%`, name]
// // // // //                         }}
// // // // //                       />
// // // // //                     </PieChart>
// // // // //                   </ResponsiveContainer>

// // // // //                   <div className="absolute text-center">
// // // // //                     <div className="text-xl font-semibold text-gray-800">
// // // // //                       ₹{paymentData[activeIndex]?.value || 0}
// // // // //                     </div>
// // // // //                     <div className="text-xs text-gray-500">
// // // // //                       {paymentData[activeIndex]?.name || "Select"}
// // // // //                     </div>
// // // // //                   </div>
// // // // //                 </div>

// // // // //               </Card>


// // // // //             </motion.div>


            

            

// // // // //             {/* INSIGHTS */}
// // // // //             <motion.div whileHover={{ y: -4 }}>
// // // // //               <Card className="rounded-2xl shadow-lg bg-white p-5 space-y-4 hover:shadow-2xl transition-all duration-300">
// // // // //               <Insight label="Cash Payments" value={`₹${cash.toLocaleString()}`} color="bg-green-500"/>
// // // // //               <Insight label="Bank Payments" value={`₹${bank.toLocaleString()}`} color="bg-blue-500" />
// // // // //               <Insight label="Pending Orders" value={`${data.kpis.pendingDispatch} Orders`} color="bg-yellow-500"/>
// // // // //               <Insight label="Low Stock" value={`${data.kpis.lowStockCount} Products`} color="bg-red-500"/>
// // // // //               </Card>
// // // // //             </motion.div>

// // // // //           </div>
// // // // //           <Card className="rounded-2xl shadow-lg bg-white p-5"></Card>
// // // // //         </div>
        

      
          
// // // // //         {/* ALERTS */}
        
// // // // //             <CardHeader>
// // // // //               <CardTitle>Critical Alerts</CardTitle>
// // // // //             </CardHeader>

// // // // //             {/* <CardContent className="className=flex gap-4 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory max-w-full"> */}
// // // // //             {/* <CardContent className="overflow-hidden">
// // // // //               <div className="flex gap-4 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory">

// // // // //                 {(data.alerts || []).map((alert, i) => {

// // // // //                   const styles = {
// // // // //                     critical: {
// // // // //                       border: "border-red-200",
// // // // //                       icon: "🔴",
// // // // //                       title: "Critical Issue",
// // // // //                     },
// // // // //                     warning: {
// // // // //                       border: "border-yellow-200",
// // // // //                       icon: "🟡",
// // // // //                       title: "Warning",
// // // // //                     },
// // // // //                     info: {
// // // // //                       border: "border-blue-200",
// // // // //                       icon: "🔵",
// // // // //                       title: "Info",
// // // // //                     },
                    
// // // // //                   }

// // // // //                   const style = styles[alert.level]

// // // // //                   return (
// // // // //                     <motion.div
// // // // //                       key={i}
// // // // //                       whileHover={{ y: -4 }}
// // // // //                       className={`w-[260px] flex-shrink-0 snap-center bg-white border ${style.border} rounded-xl p-4 shadow-sm hover:shadow-md transition`}
// // // // //                     >
// // // // //                       <div className="flex items-center gap-2 mb-2">
// // // // //                         <span className="text-sm">{style.icon}</span>
// // // // //                         <span className="text-xs text-gray-500">{style.title}</span>
// // // // //                       </div>

// // // // //                       <div className="text-sm font-medium text-gray-800">
// // // // //                         {alert.message}
// // // // //                       </div>
// // // // //                     </motion.div>
// // // // //                   )
// // // // //                 })}

// // // // //               </div>
// // // // //             </CardContent> */}

            
// // // // //               <div className="flex gap-4 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory">

// // // // //                 {[
// // // // //                   ...(data.alerts || []),

// // // // //                   // 🔥 REAL BUSINESS ALERTS
// // // // //                   data.kpis?.totalOutstanding > 100000 && {
// // // // //                     level: "critical",
// // // // //                     message: `High outstanding ₹${data.kpis.totalOutstanding.toLocaleString()}`
// // // // //                   },

// // // // //                   data.kpis?.collectionsToday < data.kpis?.revenueToday && {
// // // // //                     level: "warning",
// // // // //                     message: "Collections are lower than revenue today"
// // // // //                   },

// // // // //                   data.kpis?.pendingDispatch > 10 && {
// // // // //                     level: "warning",
// // // // //                     message: `${data.kpis.pendingDispatch} orders pending dispatch`
// // // // //                   },

// // // // //                   data.kpis?.lowStockCount > 0 && {
// // // // //                     level: "warning",
// // // // //                     message: `${data.kpis.lowStockCount} products low in stock`
// // // // //                   },

// // // // //                   data.kpis?.revenueToday === 0 && {
// // // // //                     level: "info",
// // // // //                     message: "No revenue recorded today"
// // // // //                   },

// // // // //                   data.kpis?.collectionsToday > data.kpis?.revenueToday && {
// // // // //                     level: "info",
// // // // //                     message: "Collections higher than revenue"
// // // // //                   },

// // // // //                   // 🔥 fallback (ensures scroll always visible)
// // // // //                   { level: "info", message: "System running smoothly" },
// // // // //                   { level: "info", message: "No major risks detected" }

// // // // //                 ]
// // // // //                   .filter(Boolean)
// // // // //                   .sort((a, b) => {
// // // // //                     const priority = { critical: 3, warning: 2, info: 1 }
// // // // //                     return priority[b.level] - priority[a.level]
// // // // //                   })
// // // // //                   .map((alert, i) => {

// // // // //                     const styles = {
// // // // //                       critical: {
// // // // //                         border: "border-red-200",
// // // // //                         icon: "🔴",
// // // // //                         title: "Critical Issue",
// // // // //                       },
// // // // //                       warning: {
// // // // //                         border: "border-yellow-200",
// // // // //                         icon: "🟡",
// // // // //                         title: "Warning",
// // // // //                       },
// // // // //                       info: {
// // // // //                         border: "border-blue-200",
// // // // //                         icon: "🔵",
// // // // //                         title: "Info",
// // // // //                       },
// // // // //                     }

// // // // //                     const style = styles[alert.level]

// // // // //                     return (
// // // // //                       <motion.div
// // // // //                         key={i}
// // // // //                         whileHover={{ y: -4 }}
// // // // //                         className={`w-[260px] flex-shrink-0 snap-center bg-white border ${style.border} rounded-xl p-4 shadow-sm hover:shadow-md transition`}
// // // // //                       >
// // // // //                         <div className="flex items-center gap-2 mb-2">
// // // // //                           <span className="text-sm">{style.icon}</span>
// // // // //                           <span className="text-xs text-gray-500">{style.title}</span>
// // // // //                         </div>

// // // // //                         <div className="text-sm font-medium text-gray-800">
// // // // //                           {alert.message}
// // // // //                         </div>
// // // // //                       </motion.div>
// // // // //                     )
// // // // //                   })}

// // // // //               </div>
// // // // //               </div>
            
// // // // //           </Card>        

// // // // //         {/* ================= AI SUMMARY CARD ================= */}

// // // // // <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">

// // // // // <div className="lg:col-span-12">
// // // // //   <Card className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 hover:shadow-md transition">

// // // // //     {/* HEADER */}
// // // // //     <div className="flex justify-between items-center mb-3">
// // // // //       <h3 className="text-sm font-semibold text-gray-800">
// // // // //         🤖 AI Business Insights
// // // // //       </h3>
// // // // //       <span className="text-xs text-gray-400">Auto-generated</span>
// // // // //     </div>

// // // // //     {/* CONTENT */}
// // // // //     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">

// // // // //       {/* INSIGHT 1 */}
// // // // //       <div className="bg-gray-50 p-3 rounded-xl">
// // // // //         <div className="text-xs text-gray-500 mb-1">Revenue Trend</div>
// // // // //         <div className="font-medium text-gray-800">
// // // // //           Revenue increased by <span className="text-green-600">82%</span> compared to previous period.
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* INSIGHT 2 */}
// // // // //       <div className="bg-gray-50 p-3 rounded-xl">
// // // // //         <div className="text-xs text-gray-500 mb-1">Top Products</div>
// // // // //         <div className="font-medium text-gray-800">
// // // // //           Top 3 products contribute <span className="text-indigo-600">~70%</span> of total sales.
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* INSIGHT 3 */}
// // // // //       <div className="bg-gray-50 p-3 rounded-xl">
// // // // //         <div className="text-xs text-gray-500 mb-1">Collections</div>
// // // // //         <div className="font-medium text-gray-800">
// // // // //           Collections are <span className="text-orange-500">fluctuating</span>, monitor payment delays.
// // // // //         </div>
// // // // //       </div>

// // // // //     </div>

// // // // //   </Card>
// // // // // </div>

// // // // // </div>

// // // // //       </div>
// // // // //             {/* OUTSTANDING MODAL */}
// // // // //           {/* OUTSTANDING MODAL */}
// // // // //             {openOutstanding && (
// // // // //               <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

// // // // //                 <div className="bg-white w-[420px] max-h-[520px] rounded-2xl p-5 shadow-xl flex flex-col">

// // // // //                   {/* HEADER */}
// // // // //                   <div className="flex justify-between items-center mb-3">
// // // // //                     <h2 className="text-lg font-bold">Outstanding Customers</h2>

// // // // //                     <button
// // // // //                       onClick={() => setOpenOutstanding(false)}
// // // // //                       className="text-gray-400 hover:text-black"
// // // // //                     >
// // // // //                       ✕
// // // // //                     </button>
// // // // //                   </div>

// // // // //                   {/* SEARCH */}
// // // // //                   <input
// // // // //                     className="w-full border px-3 py-2 rounded mb-3"
// // // // //                     placeholder="Search customer..."
// // // // //                     value={search}
// // // // //                     onChange={(e) => setSearch(e.target.value)}
// // // // //                   />

// // // // //                   <select
// // // // //                     className="w-full border px-3 py-2 rounded mb-3"
// // // // //                     value={selectedBeat}
// // // // //                     onChange={(e) => setSelectedBeat(e.target.value)}
// // // // //                   >
// // // // //                     {beats.map((b, i) => (
// // // // //                       <option key={i} value={b}>
// // // // //                         {b}
// // // // //                       </option>
// // // // //                     ))}
// // // // //                   </select>

// // // // //                   {/* TOTAL */}
// // // // //                   <div className="text-sm text-gray-500 mb-2">
// // // // //                     Total: ₹
// // // // //                     {outstandingList
// // // // //                       .reduce((sum, c) => sum + (c.due || 0), 0)
// // // // //                       .toLocaleString()}
// // // // //                   </div>

// // // // //                   {/* LIST */}
// // // // //                   <div className="flex-1 overflow-y-auto">

// // // // //                     {loadingOutstanding ? (
// // // // //                       <p className="text-center py-6">Loading...</p>
// // // // //                     ) : outstandingList.length === 0 ? (
// // // // //                       <p className="text-gray-500 text-center py-6">No outstanding</p>
// // // // //                     ) : (
// // // // //                       outstandingList
// // // // //                         .filter(c =>
// // // // //                           c.name.toLowerCase().includes(search.toLowerCase())
// // // // //                         )
// // // // //                         .filter(c =>
// // // // //                           selectedBeat === "ALL" ? true : (c.beat || "Default") === selectedBeat
// // // // //                         )
// // // // //                         .sort((a, b) => b.due - a.due)
// // // // //                         .map((c) => {
// // // // //                           const risk = c.due > (c.credit_limit || 0)

// // // // //                           return (
// // // // //                             <div
// // // // //                               key={c.id}
// // // // //                               className="flex justify-between border-b py-3 px-1 hover:bg-gray-50 rounded cursor-pointer transition"
// // // // //                             >
// // // // //                               {/* <span className="truncate">{c.name}</span> */}
// // // // //                               <div>
// // // // //                                 <div>{c.name}</div>
// // // // //                                 <div className="text-xs text-gray-400">{c.beat || "Unassigned"}</div>
// // // // //                               </div>


// // // // //                               <span className={risk ? "text-red-700 font-bold" : "text-red-500"}>
// // // // //                                 ₹{c.due.toLocaleString()}
// // // // //                               </span>
// // // // //                             </div>
// // // // //                           )
// // // // //                         })
// // // // //                     )}

// // // // //                   </div>

// // // // //                   {/* FOOTER */}
// // // // //                   <button
// // // // //                     onClick={() => navigate("/reports/outstanding")}
// // // // //                     className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded transition"
// // // // //                   >
// // // // //                     View Full Report →
// // // // //                   </button>
                
// // // // //                 </div>
// // // // //               </div>
// // // // //             )}
// // // // //     </div>
// // // // //   )
// // // // // }




// // // // // function KPI({ title, value, color, onClick }: any) {
// // // // //   const colors: any = {
// // // // //     orange: "from-orange-400 to-red-500",
// // // // //     green: "from-green-400 to-emerald-600",
// // // // //     red: "from-red-400 to-rose-600",
// // // // //     yellow: "from-yellow-400 to-amber-500",
// // // // //     purple: "from-purple-400 to-indigo-600",
// // // // //   }

// // // // //   return (
// // // // //     <motion.div
// // // // //       whileHover={{ y: -6, scale: 1.03 }}
// // // // //       whileTap={{ scale: 0.97 }}
// // // // //       transition={{ type: "spring", stiffness: 200 }}
// // // // //       onClick={onClick}
// // // // //       className="cursor-pointer group"
// // // // //     >
// // // // //       <div className={`p-5 rounded-2xl text-white bg-gradient-to-r ${colors[color]} shadow-lg hover:shadow-2xl transition`}>

// // // // //         <div className="flex justify-between items-center">
// // // // //           <span className="text-sm">{title}</span>

// // // // //           {title === "Outstanding" && (
// // // // //             <span className="text-xs opacity-70 group-hover:opacity-100">
// // // // //               View →
// // // // //             </span>
// // // // //           )}
// // // // //         </div>

// // // // //         {/* <div className="text-2xl font-bold mt-2">
// // // // //           ₹{Number(value).toLocaleString()}
// // // // //         </div> */}
// // // // //         <div className="text-2xl font-bold mt-2">
// // // // //           {title === "Revenue" || title === "Collections" || title === "Outstanding"
// // // // //             ? `₹${Number(value).toLocaleString()}`
// // // // //             : title === "Pending"
// // // // //             ? `${value} Orders`
// // // // //             : title === "Low Stock"
// // // // //             ? `${value} `
// // // // //             : value}
// // // // //         </div>



// // // // //       </div>
// // // // //     </motion.div>
// // // // //   )
// // // // // }

// // // // // /* Insight */
// // // // // function Insight({ label, value, color }: any) {
// // // // //   return (
// // // // //     <motion.div whileHover={{ x: 4 }}>
// // // // //       <div className="flex justify-between items-center">
// // // // //         <div className="flex gap-2 items-center">
// // // // //           <div className={`w-2 h-2 rounded-full ${color}`} />
// // // // //           <span>{label}</span>
// // // // //         </div>
// // // // //         <span className="font-semibold">{value}</span>
// // // // //       </div>
// // // // //     </motion.div>
// // // // //   )
// // // // // }














// // // // "use client"

// // // // import { useEffect, useState } from "react"
// // // // import { useNavigate } from "react-router-dom"
// // // // import { api } from "../lib/api"
// // // // import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
// // // // import { BarChart, Bar, Line } from "recharts"
// // // // import { motion } from "framer-motion"
// // // // import { Legend } from "recharts"
// // // // import { ReferenceLine } from "recharts"
// // // // import {
// // // //   AreaChart,
// // // //   Area,
// // // //   XAxis,
// // // //   YAxis,
// // // //   Tooltip,
// // // //   ResponsiveContainer,
// // // //   CartesianGrid,
// // // //   PieChart,
// // // //   Pie,
// // // //   Cell,
// // // // } from "recharts"

// // // // // ---------------- TYPES ----------------
// // // // interface DashboardData {
// // // //   kpis: {
// // // //     revenueToday: number
// // // //     collectionsToday: number
// // // //     totalOutstanding: number
// // // //     pendingDispatch: number
// // // //     lowStockCount: number
// // // //   }
// // // //   alerts: { level: "critical" | "warning" | "info"; message: string }[]
// // // //   // trend: { date: string; revenue: number }[]
// // // //   trend: { date: string; revenue: number; collections: number }[]
// // // // }

// // // // // ---------------- MAIN ----------------
// // // // export default function DashboardPage() {
// // // //   const [data, setData] = useState<DashboardData | null>(null)
// // // //   const [loading, setLoading] = useState(true)
// // // //   const [error, setError] = useState("")
// // // //   const navigate = useNavigate()

// // // //   const [openOutstanding, setOpenOutstanding] = useState(false)
// // // //   const [outstandingList, setOutstandingList] = useState<any[]>([])
// // // //   const [loadingOutstanding, setLoadingOutstanding] = useState(false)
// // // //   const [search, setSearch] = useState("")
// // // //   const [selectedBeat, setSelectedBeat] = useState("ALL")
// // // //   const beats = ["ALL", ...new Set(outstandingList.map(c => c.beat || "Default"))]

// // // //   const [startDate, setStartDate] = useState("")
// // // //   const [endDate, setEndDate] = useState("")
// // // //   const [paymentData, setPaymentData] = useState<any[]>([])
// // // //   const [productData, setProductData] = useState<any[]>([])
// // // //   const [activeIndex, setActiveIndex] = useState(0)



// // // //   // revenue trend 
// // // //   const [trendStart, setTrendStart] = useState("")
// // // //   const [trendEnd, setTrendEnd] = useState("")
// // // //   const [prevTrend, setPrevTrend] = useState<any[]>([])

// // // //   // product contribution
// // // //   const [paretoStart, setParetoStart] = useState("")
// // // //   const [paretoEnd, setParetoEnd] = useState("")


// // // //   const cash = paymentData.find(p => p.name === "Cash")?.value || 0
// // // //   const bank = paymentData.find(p => p.name === "Bank")?.value || 0

// // // //   const getPrevDate = (start: string, end: string) => {
// // // //     const s = new Date(start)
// // // //     const e = new Date(end)
  
// // // //     const diff = e.getTime() - s.getTime()
  
// // // //     const prevEnd = new Date(s.getTime() - 1)
// // // //     const prevStart = new Date(prevEnd.getTime() - diff)
  
// // // //     return {
// // // //       start: prevStart.toISOString().split("T")[0],
// // // //       end: prevEnd.toISOString().split("T")[0],
// // // //     }
// // // //   }

  
// // // //   const fetchTrend = async () => {
// // // //     if (!trendStart || !trendEnd) return
  
// // // //     const res = await api.get(
// // // //       `/dashboard/revenue-trend?start_date=${trendStart}&end_date=${trendEnd}`
// // // //     )
  
// // // //     // previous period
// // // //     const prevDates = getPrevDate(trendStart, trendEnd)

// // // //     const prevRes = await api.get(
// // // //       `/dashboard/revenue-trend?start_date=${prevDates.start}&end_date=${prevDates.end}`
// // // //     )

// // // //     // set both
// // // //     if (res.data) {
// // // //     setData(prev => (prev ? { ...prev, trend: res.data } : prev))
// // // //   }
// // // //       setPrevTrend(prevRes.data)
// // // //     }

// // // //   const COLORS = ["#22c55e", "#3b82f6"]

// // // //   useEffect(() => {
// // // //     if (trendStart && trendEnd) {
// // // //       fetchTrend()
// // // //     }
// // // //   }, [trendStart, trendEnd])

// // // //   useEffect(() => {
// // // //     fetchData()
    
// // // //   }, [])


// // // //   useEffect(() => {
   
// // // //     const today = new Date()
// // // //     const past = new Date()
// // // //     past.setDate(today.getDate() - 6)

// // // //     const todayStr = today.toISOString().split("T")[0]
// // // //     const pastStr = past.toISOString().split("T")[0]

// // // //     setParetoStart(pastStr)
// // // //     setParetoEnd(todayStr)

// // // //     // payment dates
// // // //     setStartDate(todayStr)
// // // //     setEndDate(todayStr)

// // // //     // trend dates (last 7 days)
// // // //     setTrendStart(pastStr)
// // // //     setTrendEnd(todayStr)
// // // //   }, [])

// // // //   console.log("trend data:", data?.trend)

// // // //   const fetchData = async () => {
// // // //     try {
// // // //       const res = await api.get("/dashboard/control-room")
// // // //       setData(res.data)
// // // //     } catch {
// // // //       setError("Failed to load dashboard")
// // // //     } finally {
// // // //       setLoading(false)
// // // //     }
// // // //   }

// // // //   const fetchOutstanding = async () => {
// // // //     try {
// // // //       setLoadingOutstanding(true)
// // // //       const res = await api.get("/dashboard/outstanding")
// // // //       setOutstandingList(res.data || [])
// // // //       setOpenOutstanding(true)
// // // //     } finally {
// // // //       setLoadingOutstanding(false)
// // // //     }
// // // //   }

// // // //   const fetchPaymentData = async () => {
// // // //     if (!startDate || !endDate) return
// // // //     const res = await api.get(
// // // //       `/dashboard/payment-distribution?start_date=${startDate}&end_date=${endDate}`
// // // //     )
// // // //     setPaymentData(res.data)
// // // //   }

// // // //   const fetchProductContribution = async () => {
// // // //     if (!paretoStart || !paretoEnd) return
  
// // // //     try {
// // // //       const res = await api.get("/dashboard/product-contribution", {
// // // //         params: {
// // // //           start_date: paretoStart,
// // // //           end_date: paretoEnd,
// // // //         },
// // // //       })
  
// // // //       setProductData(res.data || [])   // ✅ IMPORTANT
// // // //     } catch (e) {
// // // //       console.error(e)
// // // //       setProductData([])               // ✅ fallback
// // // //     }
// // // //   }


// // // //   if (loading) {
// // // //     return <div className="h-screen flex items-center justify-center">Loading...</div>
// // // //   }

// // // //   if (error) {
// // // //     return <div className="h-screen flex items-center justify-center text-red-500">{error}</div>
// // // //   }

// // // //   if (!data) return null

// // // //   console.log("TREND DATA:", data?.trend)
// // // //   const currentTotal = (data.trend || []).reduce((sum, d) => sum + d.revenue, 0)

// // // //   const prevTotal = (prevTrend || []).reduce((sum, d) => sum + d.revenue, 0)

// // // //   const growth = prevTotal
// // // //     ? ((currentTotal - prevTotal) / prevTotal) * 100
// // // //     : 0

// // // //     const chartData = data?.trend || []

// // // //   const goTo = (path: string) => navigate(path)

// // // //   return (
// // // //     <div className="h-screen bg-gray-100 p-6 overflow-hidden">
// // // //       <div className="max-w-7xl mx-auto h-full flex flex-col">

// // // //         {/* HEADER */}
// // // //         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
// // // //           <h1 className="text-3xl font-bold">Distribution Intelligence</h1>
// // // //           <p className="text-gray-500">Enterprise Command Dashboard</p>
// // // //         </motion.div>

// // // //         {/* KPI */}
// // // //         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
// // // //           <KPI title="Revenue" value={data.kpis.revenueToday} color="orange" onClick={() => goTo("/orders")} />
// // // //           <KPI title="Collections" value={data.kpis.collectionsToday} color="green" onClick={() => goTo("/payments")} />
// // // //           <KPI title="Outstanding" value={data.kpis.totalOutstanding} color="red" onClick={fetchOutstanding} />
// // // //           <KPI title="Pending" value={data.kpis.pendingDispatch} color="yellow" onClick={() => goTo("/orders")} />
// // // //           <KPI title="Low Stock" value={data.kpis.lowStockCount} color="purple" onClick={() => goTo("/products")} />
// // // //         </div>

// // // //         {data.trend?.every(d => d.revenue === 0) && (
// // // //                     <div className="text-center text-gray-400 py-4">
// // // //                       No revenue in selected period
// // // //                     </div>
// // // //                   )}

// // // //         {/* MAIN GRID */}
// // // //         <div className="flex-1 overflow-y-auto mt-4 pr-2">
// // // //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

// // // //           {/* REVENUE TREND */}
// // // //           <motion.div
// // // //             className="lg:col-span-8"
// // // //             initial={{ opacity: 0, y: 20 }}
// // // //             animate={{ opacity: 1, y: 0 }}
// // // //           >
            
            
// // // //             <Card className="rounded-2xl shadow-lg bg-white h-full hover:shadow-2xl transition-all duration-300">

// // // //             <CardHeader>
// // // //               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">

// // // //                 {/* LEFT SIDE */}
// // // //                 <div className="flex items-center gap-3">
// // // //                   <CardTitle>Revenue Trend</CardTitle>

// // // //                   <div
// // // //                     className={`text-xs font-bold px-2 py-1 rounded ${
// // // //                       growth >= 0
// // // //                         ? "text-green-600 bg-green-100"
// // // //                         : "text-red-600 bg-red-100"
// // // //                     }`}
// // // //                   >
// // // //                     {growth >= 0 ? "↑" : "↓"} {Math.abs(growth).toFixed(1)}%
// // // //                   </div>
// // // //                 </div>

// // // //                 {/* RIGHT SIDE FILTER */}
// // // //                 <div className="flex items-center gap-2">

// // // //                   <input
// // // //                     type="date"
// // // //                     value={trendStart}
// // // //                     onChange={(e) => setTrendStart(e.target.value)}
// // // //                     className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //                   />

// // // //                   <input
// // // //                     type="date"
// // // //                     value={trendEnd}
// // // //                     onChange={(e) => setTrendEnd(e.target.value)}
// // // //                     className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //                   />

// // // //                   <button
// // // //                     onClick={fetchTrend}
// // // //                     className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 h-8 rounded"
// // // //                   >
// // // //                     Apply
// // // //                   </button>

// // // //                 </div>

// // // //               </div>
// // // //             </CardHeader>
            
// // // //               <CardContent style={{ width: "100%", height: 300 }}>
// // // //                 <ResponsiveContainer width="100%" height={300}>
// // // //                   <AreaChart data={chartData}>
// // // //                     <CartesianGrid strokeDasharray="3 3" />
// // // //                     <XAxis
// // // //                       dataKey="date"
// // // //                       tickFormatter={(d) => d.slice(5)}
// // // //                     />
// // // //                     <YAxis />
// // // //                     <Tooltip />
// // // //                     <Legend
// // // //                       verticalAlign="bottom"
// // // //                       height={36}
// // // //                       wrapperStyle={{ fontSize: "12px" }}
// // // //                     />

// // // //                     <defs>
// // // //                       <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
// // // //                         <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
// // // //                         <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
// // // //                       </linearGradient>
// // // //                     </defs>

// // // //                     {/* <Area
// // // //                       type="monotone"
// // // //                       dataKey="revenue"
// // // //                       stroke="#f97316"
// // // //                       fill="url(#colorRevenue)"
// // // //                       strokeWidth={3}
// // // //                       dot={{ r: 3 }}
// // // //                       activeDot={{ r: 6 }}
// // // //                     /> */}
// // // //                     {/* 🟠 REVENUE */}
// // // //                     <Area
// // // //                       type="monotone"
// // // //                       dataKey="revenue"
// // // //                       stroke="#f97316"
// // // //                       fill="url(#colorRevenue)"
// // // //                       strokeWidth={3}
// // // //                       dot={{ r: 3 }}
// // // //                       activeDot={{ r: 6 }}
// // // //                       name="Revenue"
// // // //                     />

// // // //                     {/* 🟢 COLLECTION */}
// // // //                     <Area
// // // //                       type="monotone"
// // // //                       dataKey="collections"
// // // //                       stroke="#22c55e"
// // // //                       fill="#22c55e"
// // // //                       fillOpacity={0.15}
// // // //                       strokeWidth={3}
// // // //                       dot={{ r: 3 }}
// // // //                       activeDot={{ r: 6 }}
// // // //                       name="Collections"
// // // //                     />
// // // //                   </AreaChart>
// // // //                 </ResponsiveContainer>
// // // //               </CardContent>

// // // //             </Card>
// // // //           </motion.div>

// // // //           {/* TOP 5 PRODUCTS - PREMIUM */}
// // // //           <div className="lg:col-span-4">
// // // //             <Card className="rounded-2xl shadow-lg p-5 h-full bg-white hover:shadow-2xl transition">

// // // //               {/* HEADER */}
// // // //               <div className="flex justify-between items-center mb-4">
// // // //                 <h3 className="text-sm font-semibold">Top 5 Products</h3>
// // // //                 <span className="text-xs text-gray-400">By Revenue</span>
// // // //               </div>

// // // //               {/* LIST */}
// // // //               {productData.length === 0 ? (
// // // //                 <div className="text-gray-400 text-sm text-center py-6">
// // // //                   No product data
// // // //                 </div>
// // // //               ) : (
// // // //                 <div className="space-y-3">

// // // //                   {(productData || []).slice(0, 5).map((item: any, i: number) => {
// // // //                     const max = productData[0]?.sales || 1
// // // //                     const percent = (item.sales / max) * 100

// // // //                     return (
// // // //                       <div key={i} className="space-y-1">

// // // //                         {/* TOP ROW */}
// // // //                         <div className="flex justify-between items-center">

// // // //                           <div className="flex items-center gap-2 w-[65%]">
// // // //                             {/* RANK */}
// // // //                             <span className="text-xs font-bold text-white bg-indigo-500 px-2 py-0.5 rounded">
// // // //                               #{i + 1}
// // // //                             </span>

// // // //                             {/* NAME */}
// // // //                             <span className="text-sm font-medium truncate">
// // // //                               {item.product}
// // // //                             </span>
// // // //                           </div>

// // // //                           {/* VALUE */}
// // // //                           <span className="text-sm font-semibold text-indigo-600">
// // // //                             ₹{Math.round(item.sales)}
// // // //                           </span>
// // // //                         </div>

// // // //                         {/* PROGRESS BAR (THIS MAKES IT SAAS) */}
// // // //                         <div className="w-full bg-gray-200 h-1.5 rounded">
// // // //                           <div
// // // //                             className="bg-indigo-500 h-1.5 rounded"
// // // //                             style={{ width: `${percent}%` }}
// // // //                           />
// // // //                         </div>

// // // //                         {/* CONTRIBUTION */}
// // // //                         <div className="text-[10px] text-gray-400 text-right">
// // // //                           {item.cumulative?.toFixed(1)}% contribution
// // // //                         </div>

// // // //                       </div>
// // // //                     )
// // // //                   })}
// // // //                 </div>
// // // //               )}

// // // //             </Card>
// // // //           </div>

          

// // // //           {/* PRODUCT CONTRIBUTION  */}

// // // //           <motion.div
// // // //               className="lg:col-span-8"
// // // //               initial={{ opacity: 0, y: 20 }}
// // // //               animate={{ opacity: 1, y: 0 }}

// // // //             >
              
// // // //               <Card className="rounded-2xl shadow-lg bg-white hover:shadow-2xl transition-all duration-300">

// // // //               <CardHeader>
// // // //                 <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">

// // // //                   {/* LEFT */}
// // // //                   <div className="flex items-center gap-2">
// // // //                     <CardTitle className="text-lg font-semibold">
// // // //                       Product Contribution
// // // //                       <span className="text-gray-400 ml-1">(Pareto)</span>
// // // //                     </CardTitle>
// // // //                   </div>

// // // //                   {/* RIGHT */}
// // // //                   <div className="flex items-center gap-2">

// // // //                     <input
// // // //                       type="date"
// // // //                       value={paretoStart}
// // // //                       onChange={(e) => setParetoStart(e.target.value)}
// // // //                       className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //                     />

// // // //                     <input
// // // //                       type="date"
// // // //                       value={paretoEnd}
// // // //                       onChange={(e) => setParetoEnd(e.target.value)}
// // // //                       className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //                     />

// // // //                     <button
// // // //                       onClick={fetchProductContribution}
// // // //                       className="bg-indigo-600 text-white text-xs px-3 h-8 rounded"
// // // //                     >
// // // //                       Apply
// // // //                     </button>

// // // //                   </div>

// // // //                 </div>
// // // //               </CardHeader>

// // // //               <CardContent className="p-4">
// // // //                 <div style={{ width: "100%", height: 350 }}>
// // // //                   <ResponsiveContainer width="100%" height="100%">
                
// // // //                     <BarChart data={productData}>

// // // //                       <CartesianGrid strokeDasharray="3 3" />

// // // //                       <XAxis
// // // //                         dataKey="product"
// // // //                         tick={{
// // // //                           fontSize: 12,
// // // //                           fill: "#111",
// // // //                           fontWeight: 500
// // // //                         }}
// // // //                         interval={0}
// // // //                         angle={-30}
// // // //                         textAnchor="end"
// // // //                         height={80}
// // // //                         tickFormatter={(value) =>
// // // //                           value.length > 10 ? value.slice(0, 10) + "…" : value
// // // //                         }
// // // //                       />

// // // //                       <YAxis yAxisId="left" />
// // // //                       <YAxis yAxisId="right" orientation="right" />


// // // //                       <Tooltip
// // // //                         formatter={(value: any, name: any) => {
// // // //                           if (name === "sales") return [`₹${Number(value).toLocaleString()}`, "Sales"]
// // // //                           if (name === "cumulative") return [`${value}%`, "Cumulative %"]
// // // //                           return [value, name]
// // // //                         }}
// // // //                       />
// // // //                       {/* <Legend /> */}
// // // //                       <Legend
// // // //                         verticalAlign="top"
// // // //                         align="right"
// // // //                         wrapperStyle={{ fontSize: "12px", paddingBottom: "10px" }}
// // // //                       />

// // // //                       <ReferenceLine
// // // //                         yAxisId="right"
// // // //                         y={80}
// // // //                         stroke="green"
// // // //                         strokeDasharray="5 5"
// // // //                         label="80% Pareto"
// // // //                       />

// // // //                       {/* 🔵 SALES */}
// // // //                       <Bar
// // // //                         yAxisId="left"
// // // //                         dataKey="sales"
// // // //                         fill="#3b82f6"
// // // //                         name="Sales"
// // // //                       />

// // // //                       {/* 🔴 CUMULATIVE */}
// // // //                       <Line
// // // //                         yAxisId="right"
// // // //                         type="monotone"
// // // //                         dataKey="cumulative"
// // // //                         stroke="#ef4444"
// // // //                         strokeWidth={3}
// // // //                         name="Cumulative %"
// // // //                       />

// // // //                     </BarChart>
// // // //                   </ResponsiveContainer>
// // // //                   </div>

// // // //                   {productData.length === 0 && (
// // // //                     <div className="text-center text-gray-400 mt-4">
// // // //                       No product data
// // // //                     </div>
// // // //                   )}
// // // //                 </CardContent>

// // // //               </Card>
// // // //             </motion.div>
            
// // // //                     {/* ALERTS */}
// // // //           {/* ALERTS */}
// // // //             <Card className="rounded-2xl shadow-lg bg-white p-5 mt-4">

// // // //             <CardHeader>
// // // //               <CardTitle>Critical Alerts</CardTitle>
// // // //             </CardHeader>

// // // //             <CardContent className="overflow-x-auto overflow-y-hidden">
// // // //               <div className="flex gap-4 pb-2">

// // // //                 {(data.alerts || []).map((alert, i) => (
// // // //                   <div
// // // //                     key={i}
// // // //                     className="w-[260px] flex-shrink-0 border rounded-xl p-4"
// // // //                   >
// // // //                     {alert.message}
// // // //                   </div>
// // // //                 ))}

// // // //               </div>
// // // //             </CardContent>

// // // //             </Card>


// // // //           {/* RIGHT PANEL */}
// // // //           <div className="lg:col-span-4 flex flex-col gap-4">

// // // //             <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 200 }}>
// // // //               <Card className="rounded-2xl shadow-lg bg-white p-4 flex flex-col h-full min-h-[340px]">

// // // //                 {/* HEADER */}
// // // //                 <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-2">
// // // //                   <CardTitle className="text-base">Payment Distribution</CardTitle>

// // // //                   <div className="flex flex-wrap items-center gap-2 bg-gray-50 px-2 py-1 rounded-lg border">
// // // //                     <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="text-xs bg-white border border-gray-200 rounded px-2 py-1 h-8 w-[110px] outline-none focus:ring-2 focus:ring-indigo-200" />
// // // //                     <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="text-xs bg-white border border-gray-200 rounded px-2 py-1 h-8 w-[110px] outline-none focus:ring-2 focus:ring-indigo-200" />

// // // //                     <motion.button
// // // //                       whileHover={{ scale: 1.05 }}
// // // //                       onClick={fetchPaymentData}
// // // //                       className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 h-8 rounded-md shadow-sm"
// // // //                     >
// // // //                       Apply
// // // //                     </motion.button>
// // // //                   </div>
// // // //                 </div>

                

             
// // // //                 {/* CHART */}
// // // //                 <div className="flex-1 flex items-center justify-center relative h-[260px] mt-2">
// // // //                   <ResponsiveContainer width="100%" height="100%">
// // // //                     <PieChart>
// // // //                       <Pie
// // // //                         data={paymentData}
// // // //                         dataKey="value"
// // // //                         innerRadius={60}
// // // //                         outerRadius={90}
// // // //                         onMouseEnter={(_, i) => setActiveIndex(i)}
                        
// // // //                       >
// // // //                         {paymentData.map((_, i) => (
// // // //                           <Cell key={i} fill={COLORS[i % COLORS.length]} />
// // // //                         ))}
// // // //                       </Pie>
// // // //                       <Legend
// // // //                         verticalAlign="bottom"
// // // //                         height={36}
// // // //                         formatter={(value) => (
// // // //                           <span style={{ fontSize: "12px" }}>{value}</span>
// // // //                         )}
// // // //                       />
// // // //                       {/* <Tooltip /> */}
// // // //                       <Tooltip
// // // //                         formatter={(value: any, name: any, props: any) => {
// // // //                           const total = paymentData.reduce((sum, item) => sum + item.value, 0)
// // // //                           const percent = ((value / total) * 100).toFixed(1)

// // // //                           return [`${percent}%`, name]
// // // //                         }}
// // // //                       />
// // // //                     </PieChart>
// // // //                   </ResponsiveContainer>

// // // //                   <div className="absolute text-center">
// // // //                     <div className="text-xl font-semibold text-gray-800">
// // // //                       ₹{paymentData[activeIndex]?.value || 0}
// // // //                     </div>
// // // //                     <div className="text-xs text-gray-500">
// // // //                       {paymentData[activeIndex]?.name || "Select"}
// // // //                     </div>
// // // //                   </div>
// // // //                 </div>

// // // //               </Card>


// // // //             </motion.div>


            

            

// // // //             {/* INSIGHTS */}
// // // //             <motion.div whileHover={{ y: -4 }}>
// // // //               <Card className="rounded-2xl shadow-lg bg-white p-5 space-y-4 hover:shadow-2xl transition-all duration-300">
// // // //               <Insight label="Cash Payments" value={`₹${cash.toLocaleString()}`} color="bg-green-500"/>
// // // //               <Insight label="Bank Payments" value={`₹${bank.toLocaleString()}`} color="bg-blue-500" />
// // // //               <Insight label="Pending Orders" value={`${data.kpis.pendingDispatch} Orders`} color="bg-yellow-500"/>
// // // //               <Insight label="Low Stock" value={`${data.kpis.lowStockCount} Products`} color="bg-red-500"/>
// // // //               </Card>
// // // //             </motion.div>

// // // //           </div>
// // // //           <Card className="rounded-2xl shadow-lg bg-white p-5"></Card>
// // // //         </div>
        
     

// // // //         {/* ================= AI SUMMARY CARD ================= */}

// // // // <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">

// // // // <div className="lg:col-span-12">
// // // //   <Card className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 hover:shadow-md transition">

// // // //     {/* HEADER */}
// // // //     <div className="flex justify-between items-center mb-3">
// // // //       <h3 className="text-sm font-semibold text-gray-800">
// // // //         🤖 AI Business Insights
// // // //       </h3>
// // // //       <span className="text-xs text-gray-400">Auto-generated</span>
// // // //     </div>

// // // //     {/* CONTENT */}
// // // //     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">

// // // //       {/* INSIGHT 1 */}
// // // //       <div className="bg-gray-50 p-3 rounded-xl">
// // // //         <div className="text-xs text-gray-500 mb-1">Revenue Trend</div>
// // // //         <div className="font-medium text-gray-800">
// // // //           Revenue increased by <span className="text-green-600">82%</span> compared to previous period.
// // // //         </div>
// // // //       </div>

// // // //       {/* INSIGHT 2 */}
// // // //       <div className="bg-gray-50 p-3 rounded-xl">
// // // //         <div className="text-xs text-gray-500 mb-1">Top Products</div>
// // // //         <div className="font-medium text-gray-800">
// // // //           Top 3 products contribute <span className="text-indigo-600">~70%</span> of total sales.
// // // //         </div>
// // // //       </div>

// // // //       {/* INSIGHT 3 */}
// // // //       <div className="bg-gray-50 p-3 rounded-xl">
// // // //         <div className="text-xs text-gray-500 mb-1">Collections</div>
// // // //         <div className="font-medium text-gray-800">
// // // //           Collections are <span className="text-orange-500">fluctuating</span>, monitor payment delays.
// // // //         </div>
// // // //       </div>

// // // //     </div>

// // // //   </Card>
// // // // </div>

// // // // </div>

// // // //       </div>
// // // //             {/* OUTSTANDING MODAL */}
// // // //           {/* OUTSTANDING MODAL */}
// // // //             {openOutstanding && (
// // // //               <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

// // // //                 <div className="bg-white w-[420px] max-h-[520px] rounded-2xl p-5 shadow-xl flex flex-col">

// // // //                   {/* HEADER */}
// // // //                   <div className="flex justify-between items-center mb-3">
// // // //                     <h2 className="text-lg font-bold">Outstanding Customers</h2>

// // // //                     <button
// // // //                       onClick={() => setOpenOutstanding(false)}
// // // //                       className="text-gray-400 hover:text-black"
// // // //                     >
// // // //                       ✕
// // // //                     </button>
// // // //                   </div>

// // // //                   {/* SEARCH */}
// // // //                   <input
// // // //                     className="w-full border px-3 py-2 rounded mb-3"
// // // //                     placeholder="Search customer..."
// // // //                     value={search}
// // // //                     onChange={(e) => setSearch(e.target.value)}
// // // //                   />

// // // //                   <select
// // // //                     className="w-full border px-3 py-2 rounded mb-3"
// // // //                     value={selectedBeat}
// // // //                     onChange={(e) => setSelectedBeat(e.target.value)}
// // // //                   >
// // // //                     {beats.map((b, i) => (
// // // //                       <option key={i} value={b}>
// // // //                         {b}
// // // //                       </option>
// // // //                     ))}
// // // //                   </select>

// // // //                   {/* TOTAL */}
// // // //                   <div className="text-sm text-gray-500 mb-2">
// // // //                     Total: ₹
// // // //                     {outstandingList
// // // //                       .reduce((sum, c) => sum + (c.due || 0), 0)
// // // //                       .toLocaleString()}
// // // //                   </div>

// // // //                   {/* LIST */}
// // // //                   <div className="flex-1 overflow-y-auto">

// // // //                     {loadingOutstanding ? (
// // // //                       <p className="text-center py-6">Loading...</p>
// // // //                     ) : outstandingList.length === 0 ? (
// // // //                       <p className="text-gray-500 text-center py-6">No outstanding</p>
// // // //                     ) : (
// // // //                       outstandingList
// // // //                         .filter(c =>
// // // //                           c.name.toLowerCase().includes(search.toLowerCase())
// // // //                         )
// // // //                         .filter(c =>
// // // //                           selectedBeat === "ALL" ? true : (c.beat || "Default") === selectedBeat
// // // //                         )
// // // //                         .sort((a, b) => b.due - a.due)
// // // //                         .map((c) => {
// // // //                           const risk = c.due > (c.credit_limit || 0)

// // // //                           return (
// // // //                             <div
// // // //                               key={c.id}
// // // //                               className="flex justify-between border-b py-3 px-1 hover:bg-gray-50 rounded cursor-pointer transition"
// // // //                             >
// // // //                               {/* <span className="truncate">{c.name}</span> */}
// // // //                               <div>
// // // //                                 <div>{c.name}</div>
// // // //                                 <div className="text-xs text-gray-400">{c.beat || "Unassigned"}</div>
// // // //                               </div>


// // // //                               <span className={risk ? "text-red-700 font-bold" : "text-red-500"}>
// // // //                                 ₹{c.due.toLocaleString()}
// // // //                               </span>
// // // //                             </div>
// // // //                           )
// // // //                         })
// // // //                     )}

// // // //                   </div>

// // // //                   {/* FOOTER */}
// // // //                   <button
// // // //                     onClick={() => navigate("/reports/outstanding")}
// // // //                     className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded transition"
// // // //                   >
// // // //                     View Full Report →
// // // //                   </button>
                
// // // //                 </div>
// // // //               </div>
// // // //             )}
// // // //     </div>
// // // //   )
// // // // }




// // // // function KPI({ title, value, color, onClick }: any) {
// // // //   const colors: any = {
// // // //     orange: "from-orange-400 to-red-500",
// // // //     green: "from-green-400 to-emerald-600",
// // // //     red: "from-red-400 to-rose-600",
// // // //     yellow: "from-yellow-400 to-amber-500",
// // // //     purple: "from-purple-400 to-indigo-600",
// // // //   }

// // // //   return (
// // // //     <motion.div
// // // //       whileHover={{ y: -6, scale: 1.03 }}
// // // //       whileTap={{ scale: 0.97 }}
// // // //       transition={{ type: "spring", stiffness: 200 }}
// // // //       onClick={onClick}
// // // //       className="cursor-pointer group"
// // // //     >
// // // //       <div className={`p-5 rounded-2xl text-white bg-gradient-to-r ${colors[color]} shadow-lg hover:shadow-2xl transition`}>

// // // //         <div className="flex justify-between items-center">
// // // //           <span className="text-sm">{title}</span>

// // // //           {title === "Outstanding" && (
// // // //             <span className="text-xs opacity-70 group-hover:opacity-100">
// // // //               View →
// // // //             </span>
// // // //           )}
// // // //         </div>

// // // //         {/* <div className="text-2xl font-bold mt-2">
// // // //           ₹{Number(value).toLocaleString()}
// // // //         </div> */}
// // // //         <div className="text-2xl font-bold mt-2">
// // // //           {title === "Revenue" || title === "Collections" || title === "Outstanding"
// // // //             ? `₹${Number(value).toLocaleString()}`
// // // //             : title === "Pending"
// // // //             ? `${value} Orders`
// // // //             : title === "Low Stock"
// // // //             ? `${value} `
// // // //             : value}
// // // //         </div>



// // // //       </div>
// // // //     </motion.div>
// // // //   )
// // // // }

// // // // /* Insight */
// // // // function Insight({ label, value, color }: any) {
// // // //   return (
// // // //     <motion.div whileHover={{ x: 4 }}>
// // // //       <div className="flex justify-between items-center">
// // // //         <div className="flex gap-2 items-center">
// // // //           <div className={`w-2 h-2 rounded-full ${color}`} />
// // // //           <span>{label}</span>
// // // //         </div>
// // // //         <span className="font-semibold">{value}</span>
// // // //       </div>
// // // //     </motion.div>
// // // //   )
// // // // }


// // // // "use client"

// // // // import { useEffect, useState, useMemo } from "react"
// // // // import { useNavigate } from "react-router-dom"
// // // // import { api } from "../lib/api"
// // // // import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
// // // // import { BarChart, Bar, Line } from "recharts"
// // // // import { motion } from "framer-motion"
// // // // import { Legend } from "recharts"
// // // // import { ReferenceLine } from "recharts"
// // // // import {
// // // //   AreaChart,
// // // //   Area,
// // // //   XAxis,
// // // //   YAxis,
// // // //   Tooltip,
// // // //   ResponsiveContainer,
// // // //   CartesianGrid,
// // // //   PieChart,
// // // //   Pie,
// // // //   Cell,
// // // // } from "recharts"

// // // // // ---------------- TYPES ----------------
// // // // interface DashboardData {
// // // //   kpis: {
// // // //     revenueToday: number
// // // //     collectionsToday: number
// // // //     totalOutstanding: number
// // // //     pendingDispatch: number
// // // //     lowStockCount: number
// // // //   }
// // // //   alerts: { level: "critical" | "warning" | "info"; message: string }[]
// // // //   trend: { date: string; revenue: number; collections: number }[]
// // // // }

// // // // // ---------------- HELPERS ----------------
// // // // const toDateStr = (d: Date) => d.toISOString().split("T")[0]

// // // // const getPrevDate = (start: string, end: string) => {
// // // //   const s = new Date(start)
// // // //   const e = new Date(end)
// // // //   const diff = e.getTime() - s.getTime()
// // // //   const prevEnd = new Date(s.getTime() - 1)
// // // //   const prevStart = new Date(prevEnd.getTime() - diff)
// // // //   return {
// // // //     start: toDateStr(prevStart),
// // // //     end: toDateStr(prevEnd),
// // // //   }
// // // // }

// // // // // ---------------- MAIN ----------------
// // // // export default function DashboardPage() {
// // // //   const [data, setData] = useState<DashboardData | null>(null)
// // // //   const [loading, setLoading] = useState(true)
// // // //   const [error, setError] = useState("")
// // // //   const navigate = useNavigate()

// // // //   const [openOutstanding, setOpenOutstanding] = useState(false)
// // // //   const [outstandingList, setOutstandingList] = useState<any[]>([])
// // // //   const [loadingOutstanding, setLoadingOutstanding] = useState(false)
// // // //   const [search, setSearch] = useState("")
// // // //   const [selectedBeat, setSelectedBeat] = useState("ALL")

// // // //   // FIX: memoize beats so it doesn't recompute every render
// // // //   const beats = useMemo(
// // // //     () => ["ALL", ...new Set(outstandingList.map((c) => c.beat || "Default"))],
// // // //     [outstandingList]
// // // //   )

// // // //   const [startDate, setStartDate] = useState("")
// // // //   const [endDate, setEndDate] = useState("")
// // // //   const [paymentData, setPaymentData] = useState<any[]>([])
// // // //   const [productData, setProductData] = useState<any[]>([])
// // // //   const [activeIndex, setActiveIndex] = useState(0)

// // // //   const [trendStart, setTrendStart] = useState("")
// // // //   const [trendEnd, setTrendEnd] = useState("")
// // // //   const [prevTrend, setPrevTrend] = useState<any[]>([])

// // // //   const [paretoStart, setParetoStart] = useState("")
// // // //   const [paretoEnd, setParetoEnd] = useState("")

// // // //   const COLORS = ["#22c55e", "#3b82f6"]

// // // //   const cash = paymentData.find((p) => p.name === "Cash")?.value || 0
// // // //   const bank = paymentData.find((p) => p.name === "Bank")?.value || 0

// // // //   // FIX: extract fetchers that accept dates as args (avoid stale state reads)
// // // //   const fetchTrendWith = async (start: string, end: string) => {
// // // //     if (!start || !end) return
// // // //     // FIX: clear stale prevTrend immediately so growth badge doesn't flash old data
// // // //     setPrevTrend([])
// // // //     const [res, prevRes] = await Promise.all([
// // // //       api.get(`/dashboard/revenue-trend?start_date=${start}&end_date=${end}`),
// // // //       (() => {
// // // //         const prev = getPrevDate(start, end)
// // // //         return api.get(
// // // //           `/dashboard/revenue-trend?start_date=${prev.start}&end_date=${prev.end}`
// // // //         )
// // // //       })(),
// // // //     ])
// // // //     if (res.data) {
// // // //       setData((prev) => (prev ? { ...prev, trend: res.data } : prev))
// // // //     }
// // // //     setPrevTrend(prevRes.data || [])
// // // //   }

// // // //   const fetchPaymentDataWith = async (start: string, end: string) => {
// // // //     if (!start || !end) return
// // // //     const res = await api.get(
// // // //       `/dashboard/payment-distribution?start_date=${start}&end_date=${end}`
// // // //     )
// // // //     setPaymentData(res.data || [])
// // // //   }

// // // //   const fetchProductContributionWith = async (start: string, end: string) => {
// // // //     if (!start || !end) return
// // // //     try {
// // // //       const res = await api.get("/dashboard/product-contribution", {
// // // //         params: { start_date: start, end_date: end },
// // // //       })
// // // //       setProductData(res.data || [])
// // // //     } catch (e) {
// // // //       console.error(e)
// // // //       setProductData([])
// // // //     }
// // // //   }

// // // //   // Wrappers that read from state (used by Apply buttons)
// // // //   const fetchTrend = () => fetchTrendWith(trendStart, trendEnd)
// // // //   const fetchPaymentData = () => fetchPaymentDataWith(startDate, endDate)
// // // //   const fetchProductContribution = () =>
// // // //     fetchProductContributionWith(paretoStart, paretoEnd)

// // // //   // FIX: single useEffect sets dates AND fetches with concrete values in one shot
// // // //   useEffect(() => {
// // // //     const today = new Date()
// // // //     const past = new Date()
// // // //     past.setDate(today.getDate() - 6)

// // // //     const todayStr = toDateStr(today)
// // // //     const pastStr = toDateStr(past)

// // // //     setParetoStart(pastStr)
// // // //     setParetoEnd(todayStr)
// // // //     setStartDate(todayStr)
// // // //     setEndDate(todayStr)
// // // //     setTrendStart(pastStr)
// // // //     setTrendEnd(todayStr)

// // // //     // FIX: fetch immediately with concrete values, not state (state hasn't flushed yet)
// // // //     fetchTrendWith(pastStr, todayStr)
// // // //     fetchPaymentDataWith(todayStr, todayStr)
// // // //     fetchProductContributionWith(pastStr, todayStr)

// // // //     fetchData()
// // // //   }, [])

// // // //   const fetchData = async () => {
// // // //     try {
// // // //       const res = await api.get("/dashboard/control-room")
// // // //       setData(res.data)
// // // //     } catch {
// // // //       setError("Failed to load dashboard")
// // // //     } finally {
// // // //       setLoading(false)
// // // //     }
// // // //   }

// // // //   const fetchOutstanding = async () => {
// // // //     try {
// // // //       setLoadingOutstanding(true)
// // // //       const res = await api.get("/dashboard/outstanding")
// // // //       setOutstandingList(res.data || [])
// // // //       setOpenOutstanding(true)
// // // //     } finally {
// // // //       setLoadingOutstanding(false)
// // // //     }
// // // //   }

// // // //   if (loading) {
// // // //     return <div className="h-screen flex items-center justify-center">Loading...</div>
// // // //   }

// // // //   if (error) {
// // // //     return (
// // // //       <div className="h-screen flex items-center justify-center text-red-500">
// // // //         {error}
// // // //       </div>
// // // //     )
// // // //   }

// // // //   if (!data) return null

// // // //   const chartData = data?.trend || []
// // // //   const currentTotal = chartData.reduce((sum, d) => sum + d.revenue, 0)
// // // //   const prevTotal = (prevTrend || []).reduce((sum, d) => sum + d.revenue, 0)
// // // //   const growth = prevTotal ? ((currentTotal - prevTotal) / prevTotal) * 100 : 0

// // // //   // FIX: derive real AI insight strings from actual data
// // // //   const top3Share =
// // // //     productData.length >= 3 ? productData[2]?.cumulative?.toFixed(0) : null

// // // //   const collectionsTrend = (() => {
// // // //     if (chartData.length < 2) return "stable"
// // // //     const first = chartData[0]?.collections || 0
// // // //     const last = chartData[chartData.length - 1]?.collections || 0
// // // //     if (last > first * 1.1) return "rising"
// // // //     if (last < first * 0.9) return "declining"
// // // //     return "stable"
// // // //   })()

// // // //   const goTo = (path: string) => navigate(path)

// // // //   return (
// // // //     <div className="h-screen bg-gray-100 p-6 overflow-hidden">
// // // //       <div className="max-w-7xl mx-auto h-full flex flex-col">

// // // //         {/* HEADER */}
// // // //         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
// // // //           <h1 className="text-3xl font-bold">Distribution Intelligence</h1>
// // // //           <p className="text-gray-500">Enterprise Command Dashboard</p>
// // // //         </motion.div>

// // // //         {/* KPI */}
// // // //         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
// // // //           <KPI title="Revenue" value={data.kpis.revenueToday} color="orange" onClick={() => goTo("/orders")} />
// // // //           <KPI title="Collections" value={data.kpis.collectionsToday} color="green" onClick={() => goTo("/payments")} />
// // // //           <KPI title="Outstanding" value={data.kpis.totalOutstanding} color="red" onClick={fetchOutstanding} />
// // // //           <KPI title="Pending" value={data.kpis.pendingDispatch} color="yellow" onClick={() => goTo("/orders")} />
// // // //           <KPI title="Low Stock" value={data.kpis.lowStockCount} color="purple" onClick={() => goTo("/products")} />
// // // //         </div>

// // // //         {data.trend?.every((d) => d.revenue === 0) && (
// // // //           <div className="text-center text-gray-400 py-4">
// // // //             No revenue in selected period
// // // //           </div>
// // // //         )}

// // // //         {/* MAIN GRID */}
// // // //         <div className="flex-1 overflow-y-auto mt-4 pr-2">
// // // //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

// // // //             {/* REVENUE TREND */}
// // // //             <motion.div
// // // //               className="lg:col-span-8"
// // // //               initial={{ opacity: 0, y: 20 }}
// // // //               animate={{ opacity: 1, y: 0 }}
// // // //             >
// // // //               <Card className="rounded-2xl shadow-lg bg-white h-full hover:shadow-2xl transition-all duration-300">
// // // //                 <CardHeader>
// // // //                   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
// // // //                     <div className="flex items-center gap-3">
// // // //                       <CardTitle>Revenue Trend</CardTitle>
// // // //                       <div
// // // //                         className={`text-xs font-bold px-2 py-1 rounded ${
// // // //                           growth >= 0
// // // //                             ? "text-green-600 bg-green-100"
// // // //                             : "text-red-600 bg-red-100"
// // // //                         }`}
// // // //                       >
// // // //                         {growth >= 0 ? "↑" : "↓"} {Math.abs(growth).toFixed(1)}%
// // // //                       </div>
// // // //                     </div>
// // // //                     <div className="flex items-center gap-2">
// // // //                       <input
// // // //                         type="date"
// // // //                         value={trendStart}
// // // //                         onChange={(e) => setTrendStart(e.target.value)}
// // // //                         className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //                       />
// // // //                       <input
// // // //                         type="date"
// // // //                         value={trendEnd}
// // // //                         onChange={(e) => setTrendEnd(e.target.value)}
// // // //                         className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //                       />
// // // //                       <button
// // // //                         onClick={fetchTrend}
// // // //                         className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 h-8 rounded"
// // // //                       >
// // // //                         Apply
// // // //                       </button>
// // // //                     </div>
// // // //                   </div>
// // // //                 </CardHeader>
// // // //                 <CardContent style={{ width: "100%", height: 300 }}>
// // // //                   <ResponsiveContainer width="100%" height={300}>
// // // //                     <AreaChart data={chartData}>
// // // //                       <CartesianGrid strokeDasharray="3 3" />
// // // //                       <XAxis dataKey="date" tickFormatter={(d) => d.slice(5)} />
// // // //                       <YAxis />
// // // //                       <Tooltip />
// // // //                       <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: "12px" }} />
// // // //                       <defs>
// // // //                         <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
// // // //                           <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
// // // //                           <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
// // // //                         </linearGradient>
// // // //                       </defs>
// // // //                       <Area
// // // //                         type="monotone"
// // // //                         dataKey="revenue"
// // // //                         stroke="#f97316"
// // // //                         fill="url(#colorRevenue)"
// // // //                         strokeWidth={3}
// // // //                         dot={{ r: 3 }}
// // // //                         activeDot={{ r: 6 }}
// // // //                         name="Revenue"
// // // //                       />
// // // //                       <Area
// // // //                         type="monotone"
// // // //                         dataKey="collections"
// // // //                         stroke="#22c55e"
// // // //                         fill="#22c55e"
// // // //                         fillOpacity={0.15}
// // // //                         strokeWidth={3}
// // // //                         dot={{ r: 3 }}
// // // //                         activeDot={{ r: 6 }}
// // // //                         name="Collections"
// // // //                       />
// // // //                     </AreaChart>
// // // //                   </ResponsiveContainer>
// // // //                 </CardContent>
// // // //               </Card>
// // // //             </motion.div>

// // // //             {/* TOP 5 PRODUCTS */}
// // // //             <div className="lg:col-span-4">
// // // //               <Card className="rounded-2xl shadow-lg p-5 h-full bg-white hover:shadow-2xl transition">
// // // //                 <div className="flex justify-between items-center mb-4">
// // // //                   <h3 className="text-sm font-semibold">Top 5 Products</h3>
// // // //                   <span className="text-xs text-gray-400">By Revenue</span>
// // // //                 </div>
// // // //                 {productData.length === 0 ? (
// // // //                   <div className="text-gray-400 text-sm text-center py-6">No product data</div>
// // // //                 ) : (
// // // //                   <div className="space-y-3">
// // // //                     {(productData || []).slice(0, 5).map((item: any, i: number) => {
// // // //                       const max = productData[0]?.sales || 1
// // // //                       const percent = (item.sales / max) * 100
// // // //                       return (
// // // //                         <div key={i} className="space-y-1">
// // // //                           <div className="flex justify-between items-center">
// // // //                             <div className="flex items-center gap-2 w-[65%]">
// // // //                               <span className="text-xs font-bold text-white bg-indigo-500 px-2 py-0.5 rounded">
// // // //                                 #{i + 1}
// // // //                               </span>
// // // //                               <span className="text-sm font-medium truncate">{item.product}</span>
// // // //                             </div>
// // // //                             <span className="text-sm font-semibold text-indigo-600">
// // // //                               ₹{Math.round(item.sales)}
// // // //                             </span>
// // // //                           </div>
// // // //                           <div className="w-full bg-gray-200 h-1.5 rounded">
// // // //                             <div className="bg-indigo-500 h-1.5 rounded" style={{ width: `${percent}%` }} />
// // // //                           </div>
// // // //                           <div className="text-[10px] text-gray-400 text-right">
// // // //                             {item.cumulative?.toFixed(1)}% contribution
// // // //                           </div>
// // // //                         </div>
// // // //                       )
// // // //                     })}
// // // //                   </div>
// // // //                 )}
// // // //               </Card>
// // // //             </div>

// // // //             {/* PRODUCT CONTRIBUTION (PARETO) */}
// // // //             <motion.div
// // // //               className="lg:col-span-8"
// // // //               initial={{ opacity: 0, y: 20 }}
// // // //               animate={{ opacity: 1, y: 0 }}
// // // //             >
// // // //               <Card className="rounded-2xl shadow-lg bg-white hover:shadow-2xl transition-all duration-300">
// // // //                 <CardHeader>
// // // //                   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
// // // //                     <div className="flex items-center gap-2">
// // // //                       <CardTitle className="text-lg font-semibold">
// // // //                         Product Contribution
// // // //                         <span className="text-gray-400 ml-1">(Pareto)</span>
// // // //                       </CardTitle>
// // // //                     </div>
// // // //                     <div className="flex items-center gap-2">
// // // //                       <input
// // // //                         type="date"
// // // //                         value={paretoStart}
// // // //                         onChange={(e) => setParetoStart(e.target.value)}
// // // //                         className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //                       />
// // // //                       <input
// // // //                         type="date"
// // // //                         value={paretoEnd}
// // // //                         onChange={(e) => setParetoEnd(e.target.value)}
// // // //                         className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //                       />
// // // //                       <button
// // // //                         onClick={fetchProductContribution}
// // // //                         className="bg-indigo-600 text-white text-xs px-3 h-8 rounded"
// // // //                       >
// // // //                         Apply
// // // //                       </button>
// // // //                     </div>
// // // //                   </div>
// // // //                 </CardHeader>
// // // //                 <CardContent className="p-4">
// // // //                   <div style={{ width: "100%", height: 350 }}>
// // // //                     <ResponsiveContainer width="100%" height="100%">
// // // //                       <BarChart data={productData}>
// // // //                         <CartesianGrid strokeDasharray="3 3" />
// // // //                         <XAxis
// // // //                           dataKey="product"
// // // //                           tick={{ fontSize: 12, fill: "#111", fontWeight: 500 }}
// // // //                           interval={0}
// // // //                           angle={-30}
// // // //                           textAnchor="end"
// // // //                           height={80}
// // // //                           tickFormatter={(value) =>
// // // //                             value.length > 10 ? value.slice(0, 10) + "…" : value
// // // //                           }
// // // //                         />
// // // //                         <YAxis yAxisId="left" />
// // // //                         <YAxis yAxisId="right" orientation="right" />
// // // //                         <Tooltip
// // // //                           formatter={(value: any, name: any) => {
// // // //                             if (name === "sales") return [`₹${Number(value).toLocaleString()}`, "Sales"]
// // // //                             if (name === "cumulative") return [`${value}%`, "Cumulative %"]
// // // //                             return [value, name]
// // // //                           }}
// // // //                         />
// // // //                         <Legend
// // // //                           verticalAlign="top"
// // // //                           align="right"
// // // //                           wrapperStyle={{ fontSize: "12px", paddingBottom: "10px" }}
// // // //                         />
// // // //                         <ReferenceLine
// // // //                           yAxisId="right"
// // // //                           y={80}
// // // //                           stroke="green"
// // // //                           strokeDasharray="5 5"
// // // //                           label="80% Pareto"
// // // //                         />
// // // //                         <Bar yAxisId="left" dataKey="sales" fill="#3b82f6" name="Sales" />
// // // //                         <Line
// // // //                           yAxisId="right"
// // // //                           type="monotone"
// // // //                           dataKey="cumulative"
// // // //                           stroke="#ef4444"
// // // //                           strokeWidth={3}
// // // //                           name="Cumulative %"
// // // //                         />
// // // //                       </BarChart>
// // // //                     </ResponsiveContainer>
// // // //                   </div>
// // // //                   {productData.length === 0 && (
// // // //                     <div className="text-center text-gray-400 mt-4">No product data</div>
// // // //                   )}
// // // //                 </CardContent>
// // // //               </Card>
// // // //             </motion.div>


// // // //             {/* RIGHT PANEL */}
// // // //             <div className="lg:col-span-4 flex flex-col gap-4">
// // // //               <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 200 }}>
// // // //                 <Card className="rounded-2xl shadow-lg bg-white p-4 flex flex-col h-full min-h-[340px]">
// // // //                   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-2">
// // // //                     <CardTitle className="text-base">Payment Distribution</CardTitle>
// // // //                     <div className="flex flex-wrap items-center gap-2 bg-gray-50 px-2 py-1 rounded-lg border">
// // // //                       <input
// // // //                         type="date"
// // // //                         value={startDate}
// // // //                         onChange={(e) => setStartDate(e.target.value)}
// // // //                         className="text-xs bg-white border border-gray-200 rounded px-2 py-1 h-8 w-[110px] outline-none focus:ring-2 focus:ring-indigo-200"
// // // //                       />
// // // //                       <input
// // // //                         type="date"
// // // //                         value={endDate}
// // // //                         onChange={(e) => setEndDate(e.target.value)}
// // // //                         className="text-xs bg-white border border-gray-200 rounded px-2 py-1 h-8 w-[110px] outline-none focus:ring-2 focus:ring-indigo-200"
// // // //                       />
// // // //                       <motion.button
// // // //                         whileHover={{ scale: 1.05 }}
// // // //                         onClick={fetchPaymentData}
// // // //                         className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 h-8 rounded-md shadow-sm"
// // // //                       >
// // // //                         Apply
// // // //                       </motion.button>
// // // //                     </div>
// // // //                   </div>

// // // //                   <div className="flex-1 flex items-center justify-center relative h-[260px] mt-2">
// // // //                     <ResponsiveContainer width="100%" height="100%">
// // // //                       <PieChart>
// // // //                         <Pie
// // // //                           data={paymentData}
// // // //                           dataKey="value"
// // // //                           innerRadius={60}
// // // //                           outerRadius={90}
// // // //                           onMouseEnter={(_, i) => setActiveIndex(i)}
// // // //                         >
// // // //                           {paymentData.map((_, i) => (
// // // //                             <Cell key={i} fill={COLORS[i % COLORS.length]} />
// // // //                           ))}
// // // //                         </Pie>
// // // //                         <Legend
// // // //                           verticalAlign="bottom"
// // // //                           height={36}
// // // //                           formatter={(value) => (
// // // //                             <span style={{ fontSize: "12px" }}>{value}</span>
// // // //                           )}
// // // //                         />
// // // //                         <Tooltip
// // // //                           formatter={(value: any, name: any) => {
// // // //                             const total = paymentData.reduce((sum, item) => sum + item.value, 0)
// // // //                             const percent = ((value / total) * 100).toFixed(1)
// // // //                             return [`${percent}%`, name]
// // // //                           }}
// // // //                         />
// // // //                       </PieChart>
// // // //                     </ResponsiveContainer>
// // // //                     <div className="absolute text-center">
// // // //                       <div className="text-xl font-semibold text-gray-800">
// // // //                         ₹{paymentData[activeIndex]?.value || 0}
// // // //                       </div>
// // // //                       <div className="text-xs text-gray-500">
// // // //                         {paymentData[activeIndex]?.name || "Select"}
// // // //                       </div>
// // // //                     </div>
// // // //                   </div>
// // // //                 </Card>
// // // //               </motion.div>

// // // //               <motion.div whileHover={{ y: -4 }}>
// // // //                 <Card className="rounded-2xl shadow-lg bg-white p-5 space-y-4 hover:shadow-2xl transition-all duration-300">
// // // //                   <Insight label="Cash Payments" value={`₹${cash.toLocaleString()}`} color="bg-green-500" />
// // // //                   <Insight label="Bank Payments" value={`₹${bank.toLocaleString()}`} color="bg-blue-500" />
// // // //                   <Insight label="Pending Orders" value={`${data.kpis.pendingDispatch} Orders`} color="bg-yellow-500" />
// // // //                   <Insight label="Low Stock" value={`${data.kpis.lowStockCount} Products`} color="bg-red-500" />
// // // //                 </Card>
// // // //               </motion.div>
// // // //             </div>

// // // //             {/* FIX: Alerts card — added lg:col-span-12 so it spans full width */}
// // // //             <div className="lg:col-span-12">
// // // //               <Card className="rounded-2xl shadow-lg bg-white p-5">
// // // //                 <CardHeader>
// // // //                   <CardTitle>Critical Alerts</CardTitle>
// // // //                 </CardHeader>
// // // //                 <CardContent className="overflow-hidden">
// // // //                   <div className="relative w-full overflow-hidden">

// // // //                     <motion.div
// // // //                       className="flex gap-4"
// // // //                       animate={{ x: ["0%", "-50%"] }}
// // // //                       transition={{
// // // //                         repeat: Infinity,
// // // //                         duration: 18,
// // // //                         ease: "linear",
// // // //                       }}
// // // //                       whileHover={{ animationPlayState: "paused" }}
// // // //                     >
// // // //                       {[...(data.alerts || []), ...(data.alerts || [])].map((alert, i) => {

// // // //                         const styles = {
// // // //                           critical: "border-red-400 bg-red-50 text-red-700",
// // // //                           warning: "border-yellow-400 bg-yellow-50 text-yellow-700",
// // // //                           info: "border-blue-400 bg-blue-50 text-blue-700",
// // // //                         }

// // // //                         return (
// // // //                           <div
// // // //                             key={i}
// // // //                             className={`w-[260px] flex-shrink-0 border rounded-xl p-4 ${styles[alert.level]}`}
// // // //                           >
// // // //                             <div className="text-xs font-bold uppercase mb-1">
// // // //                               {alert.level}
// // // //                             </div>
// // // //                             <div className="text-sm">{alert.message}</div>
// // // //                           </div>
// // // //                         )
// // // //                       })}
// // // //                     </motion.div>

// // // //                   </div>
// // // //                 </CardContent>
// // // //               </Card>
// // // //             </div>

            

// // // //             {/* FIX: removed the empty ghost <Card> that was here */}

// // // //           </div>

// // // //           {/* AI SUMMARY CARD — FIX: wired to real data */}
// // // //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">
// // // //             <div className="lg:col-span-12">
// // // //               <Card className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 hover:shadow-md transition">
// // // //                 <div className="flex justify-between items-center mb-3">
// // // //                   <h3 className="text-sm font-semibold text-gray-800">🤖 AI Business Insights</h3>
// // // //                   <span className="text-xs text-gray-400">Auto-generated</span>
// // // //                 </div>
// // // //                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
// // // //                   {/* INSIGHT 1 — real growth */}
// // // //                   <div className="bg-gray-50 p-3 rounded-xl">
// // // //                     <div className="text-xs text-gray-500 mb-1">Revenue Trend</div>
// // // //                     <div className="font-medium text-gray-800">
// // // //                       Revenue{" "}
// // // //                       {growth >= 0 ? "increased" : "decreased"} by{" "}
// // // //                       <span className={growth >= 0 ? "text-green-600" : "text-red-500"}>
// // // //                         {Math.abs(growth).toFixed(1)}%
// // // //                       </span>{" "}
// // // //                       compared to previous period.
// // // //                     </div>
// // // //                   </div>

// // // //                   {/* INSIGHT 2 — real top product share */}
// // // //                   <div className="bg-gray-50 p-3 rounded-xl">
// // // //                     <div className="text-xs text-gray-500 mb-1">Top Products</div>
// // // //                     <div className="font-medium text-gray-800">
// // // //                       {top3Share ? (
// // // //                         <>
// // // //                           Top 3 products contribute{" "}
// // // //                           <span className="text-indigo-600">~{top3Share}%</span> of total sales.
// // // //                         </>
// // // //                       ) : (
// // // //                         "No product data available for this period."
// // // //                       )}
// // // //                     </div>
// // // //                   </div>

// // // //                   {/* INSIGHT 3 — real collections trend */}
// // // //                   <div className="bg-gray-50 p-3 rounded-xl">
// // // //                     <div className="text-xs text-gray-500 mb-1">Collections</div>
// // // //                     <div className="font-medium text-gray-800">
// // // //                       Collections are{" "}
// // // //                       <span
// // // //                         className={
// // // //                           collectionsTrend === "rising"
// // // //                             ? "text-green-600"
// // // //                             : collectionsTrend === "declining"
// // // //                             ? "text-red-500"
// // // //                             : "text-orange-500"
// // // //                         }
// // // //                       >
// // // //                         {collectionsTrend}
// // // //                       </span>
// // // //                       {collectionsTrend === "declining"
// // // //                         ? " — monitor payment delays."
// // // //                         : collectionsTrend === "rising"
// // // //                         ? " — good momentum."
// // // //                         : " — no significant change."}
// // // //                     </div>
// // // //                   </div>
// // // //                 </div>
// // // //               </Card>
// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //         {/* OUTSTANDING MODAL */}
// // // //         {openOutstanding && (
// // // //           <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
// // // //             <div className="bg-white w-[420px] max-h-[520px] rounded-2xl p-5 shadow-xl flex flex-col">
// // // //               <div className="flex justify-between items-center mb-3">
// // // //                 <h2 className="text-lg font-bold">Outstanding Customers</h2>
// // // //                 <button onClick={() => setOpenOutstanding(false)} className="text-gray-400 hover:text-black">
// // // //                   ✕
// // // //                 </button>
// // // //               </div>

// // // //               <input
// // // //                 className="w-full border px-3 py-2 rounded mb-3"
// // // //                 placeholder="Search customer..."
// // // //                 value={search}
// // // //                 onChange={(e) => setSearch(e.target.value)}
// // // //               />

// // // //               <select
// // // //                 className="w-full border px-3 py-2 rounded mb-3"
// // // //                 value={selectedBeat}
// // // //                 onChange={(e) => setSelectedBeat(e.target.value)}
// // // //               >
// // // //                 {beats.map((b, i) => (
// // // //                   <option key={i} value={b}>{b}</option>
// // // //                 ))}
// // // //               </select>

// // // //               <div className="text-sm text-gray-500 mb-2">
// // // //                 Total: ₹
// // // //                 {outstandingList
// // // //                   .reduce((sum, c) => sum + (c.due || 0), 0)
// // // //                   .toLocaleString()}
// // // //               </div>

// // // //               <div className="flex-1 overflow-y-auto">
// // // //                 {loadingOutstanding ? (
// // // //                   <p className="text-center py-6">Loading...</p>
// // // //                 ) : outstandingList.length === 0 ? (
// // // //                   <p className="text-gray-500 text-center py-6">No outstanding</p>
// // // //                 ) : (
// // // //                   outstandingList
// // // //                     .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
// // // //                     .filter((c) => selectedBeat === "ALL" ? true : (c.beat || "Default") === selectedBeat)
// // // //                     .sort((a, b) => b.due - a.due)
// // // //                     .map((c) => {
// // // //                       const risk = c.due > (c.credit_limit || 0)
// // // //                       return (
// // // //                         <div
// // // //                           key={c.id}
// // // //                           className="flex justify-between border-b py-3 px-1 hover:bg-gray-50 rounded cursor-pointer transition"
// // // //                         >
// // // //                           <div>
// // // //                             <div>{c.name}</div>
// // // //                             <div className="text-xs text-gray-400">{c.beat || "Unassigned"}</div>
// // // //                           </div>
// // // //                           <span className={risk ? "text-red-700 font-bold" : "text-red-500"}>
// // // //                             ₹{c.due.toLocaleString()}
// // // //                           </span>
// // // //                         </div>
// // // //                       )
// // // //                     })
// // // //                 )}
// // // //               </div>

// // // //               <button
// // // //                 onClick={() => navigate("/reports/outstanding")}
// // // //                 className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded transition"
// // // //               >
// // // //                 View Full Report →
// // // //               </button>
// // // //             </div>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   )
// // // // }

// // // // // ---------------- SUB COMPONENTS ----------------

// // // // function KPI({ title, value, color, onClick }: any) {
// // // //   const colors: any = {
// // // //     orange: "from-orange-400 to-red-500",
// // // //     green: "from-green-400 to-emerald-600",
// // // //     red: "from-red-400 to-rose-600",
// // // //     yellow: "from-yellow-400 to-amber-500",
// // // //     purple: "from-purple-400 to-indigo-600",
// // // //   }

// // // //   return (
// // // //     <motion.div
// // // //       whileHover={{ y: -6, scale: 1.03 }}
// // // //       whileTap={{ scale: 0.97 }}
// // // //       transition={{ type: "spring", stiffness: 200 }}
// // // //       onClick={onClick}
// // // //       className="cursor-pointer group"
// // // //     >
// // // //       <div className={`p-5 rounded-2xl text-white bg-gradient-to-r ${colors[color]} shadow-lg hover:shadow-2xl transition`}>
// // // //         <div className="flex justify-between items-center">
// // // //           <span className="text-sm">{title}</span>
// // // //           {title === "Outstanding" && (
// // // //             <span className="text-xs opacity-70 group-hover:opacity-100">View →</span>
// // // //           )}
// // // //         </div>
// // // //         <div className="text-2xl font-bold mt-2">
// // // //           {title === "Revenue" || title === "Collections" || title === "Outstanding"
// // // //             ? `₹${Number(value).toLocaleString()}`
// // // //             : title === "Pending"
// // // //             ? `${value} Orders`
// // // //             : `${value}`}
// // // //         </div>
// // // //       </div>
// // // //     </motion.div>
// // // //   )
// // // // }

// // // // function Insight({ label, value, color }: any) {
// // // //   return (
// // // //     <motion.div whileHover={{ x: 4 }}>
// // // //       <div className="flex justify-between items-center">
// // // //         <div className="flex gap-2 items-center">
// // // //           <div className={`w-2 h-2 rounded-full ${color}`} />
// // // //           <span>{label}</span>
// // // //         </div>
// // // //         <span className="font-semibold">{value}</span>
// // // //       </div>
// // // //     </motion.div>
// // // //   )
// // // // }































// // // // "use client"

// // // // import { useEffect, useState, useMemo } from "react"
// // // // import { useNavigate } from "react-router-dom"
// // // // import { api } from "../lib/api"
// // // // import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
// // // // import { BarChart, Bar, Line } from "recharts"
// // // // import { motion } from "framer-motion"
// // // // import { Legend } from "recharts"
// // // // import { ReferenceLine } from "recharts"
// // // // import {
// // // //   AreaChart,
// // // //   Area,
// // // //   XAxis,
// // // //   YAxis,
// // // //   Tooltip,
// // // //   ResponsiveContainer,
// // // //   CartesianGrid,
// // // //   PieChart,
// // // //   Pie,
// // // //   Cell,
// // // // } from "recharts"

// // // // // ---------------- TYPES ----------------
// // // // interface DashboardData {
// // // //   kpis: {
// // // //     revenueToday: number
// // // //     collectionsToday: number
// // // //     totalOutstanding: number
// // // //     pendingDispatch: number
// // // //     lowStockCount: number
// // // //   }
// // // //   alerts: { level: "critical" | "warning" | "info"; message: string }[]
// // // //   trend: { date: string; revenue: number; collections: number }[]
// // // // }

// // // // // ---------------- HELPERS ----------------
// // // // const toDateStr = (d: Date) => d.toISOString().split("T")[0]

// // // // const getPrevDate = (start: string, end: string) => {
// // // //   const s = new Date(start)
// // // //   const e = new Date(end)
// // // //   const diff = e.getTime() - s.getTime()
// // // //   const prevEnd = new Date(s.getTime() - 1)
// // // //   const prevStart = new Date(prevEnd.getTime() - diff)
// // // //   return {
// // // //     start: toDateStr(prevStart),
// // // //     end: toDateStr(prevEnd),
// // // //   }
// // // // }

// // // // // ---------------- MAIN ----------------
// // // // export default function DashboardPage() {
// // // //   const [data, setData] = useState<DashboardData | null>(null)
// // // //   const [loading, setLoading] = useState(true)
// // // //   const [error, setError] = useState("")
// // // //   const navigate = useNavigate()

// // // //   const [openOutstanding, setOpenOutstanding] = useState(false)
// // // //   const [outstandingList, setOutstandingList] = useState<any[]>([])
// // // //   const [loadingOutstanding, setLoadingOutstanding] = useState(false)
// // // //   const [search, setSearch] = useState("")
// // // //   const [selectedBeat, setSelectedBeat] = useState("ALL")

// // // //   // FIX: memoize beats so it doesn't recompute every render
// // // //   const beats = useMemo(
// // // //     () => ["ALL", ...new Set(outstandingList.map((c) => c.beat || "Default"))],
// // // //     [outstandingList]
// // // //   )

// // // //   const [startDate, setStartDate] = useState("")
// // // //   const [endDate, setEndDate] = useState("")
// // // //   const [paymentData, setPaymentData] = useState<any[]>([])
// // // //   const [productData, setProductData] = useState<any[]>([])
// // // //   const [activeIndex, setActiveIndex] = useState(0)
// // // //   const [pause, setPause] = useState(false)
// // // //   const [xPos, setXPos] = useState(0)

// // // //   const [trendStart, setTrendStart] = useState("")
// // // //   const [trendEnd, setTrendEnd] = useState("")
// // // //   const [prevTrend, setPrevTrend] = useState<any[]>([])

// // // //   const [paretoStart, setParetoStart] = useState("")
// // // //   const [paretoEnd, setParetoEnd] = useState("")

// // // //   const [globalStart, setGlobalStart] = useState("")
// // // //   const [globalEnd, setGlobalEnd] = useState("")

// // // //   const COLORS = ["#22c55e", "#3b82f6"]

// // // //   const cash = paymentData.find((p) => p.name === "Cash")?.value || 0
// // // //   const bank = paymentData.find((p) => p.name === "Bank")?.value || 0

// // // //   // FIX: extract fetchers that accept dates as args (avoid stale state reads)
// // // //   const fetchTrendWith = async (start: string, end: string) => {
// // // //     if (!start || !end) return
// // // //     // FIX: clear stale prevTrend immediately so growth badge doesn't flash old data
    
// // // //     const [res, prevRes] = await Promise.all([
// // // //       api.get(`/dashboard/revenue-trend?start_date=${start}&end_date=${end}`),
// // // //       (() => {
// // // //         const prev = getPrevDate(start, end)
// // // //         return api.get(
// // // //           `/dashboard/revenue-trend?start_date=${prev.start}&end_date=${prev.end}`
// // // //         )
// // // //       })(),
// // // //     ])
// // // //     if (res.data) {
// // // //       setData((prev) => (prev ? { ...prev, trend: res.data } : prev))
// // // //     }
// // // //     setPrevTrend(prevRes.data || [])
// // // //   }

// // // //   const fetchPaymentDataWith = async (start: string, end: string) => {
// // // //     if (!start || !end) return
// // // //     const res = await api.get(
// // // //       `/dashboard/payment-distribution?start_date=${start}&end_date=${end}`
// // // //     )
// // // //     setPaymentData(res.data || [])
// // // //   }

// // // //   const fetchProductContributionWith = async (start: string, end: string) => {
// // // //     if (!start || !end) return
// // // //     try {
// // // //       const res = await api.get("/dashboard/product-contribution", {
// // // //         params: { start_date: start, end_date: end },
// // // //       })
// // // //       setProductData(res.data || [])
// // // //     } catch (e) {
// // // //       console.error(e)
// // // //       setProductData([])
// // // //     }
// // // //   }

// // // //   // Wrappers that read from state (used by Apply buttons)
// // // //   const fetchTrend = () => fetchTrendWith(trendStart, trendEnd)
// // // //   const fetchPaymentData = () => fetchPaymentDataWith(startDate, endDate)
// // // //   const fetchProductContribution = () =>
// // // //     fetchProductContributionWith(paretoStart, paretoEnd)


// // // //   useEffect(() => {
// // // //     fetchAllData()
// // // //   }, [globalStart, globalEnd])

// // // //   useEffect(() => {
// // // //       const interval = setInterval(() => {
// // // //         fetchData()
// // // //       }, 30000) // every 30 sec
    
// // // //       return () => clearInterval(interval)
// // // //     }, [])
// // // //   // FIX: single useEffect sets dates AND fetches with concrete values in one shot


// // // //   const fetchAllData = async () => {
// // // //     if (!globalStart || !globalEnd) return
  
// // // //     await Promise.all([
// // // //       fetchTrendWith(globalStart, globalEnd),
// // // //       fetchPaymentDataWith(globalStart, globalEnd),
// // // //       fetchProductContributionWith(globalStart, globalEnd),
// // // //       fetchData(),
// // // //     ])
// // // //   }

// // // //   useEffect(() => {
// // // //     if (!globalStart || !globalEnd) return
// // // //     fetchAllData()
// // // //   }, [globalStart, globalEnd])
// // // //   useEffect(() => {
// // // //     const today = new Date()
// // // //     const past = new Date()
// // // //     past.setDate(today.getDate() - 6)

// // // //     const todayStr = toDateStr(today)
// // // //     const pastStr = toDateStr(past)

// // // //     setGlobalStart(pastStr)
// // // //     setGlobalEnd(todayStr)

// // // //     // FIX: fetch immediately with concrete values, not state (state hasn't flushed yet)
  
    
// // // //   }, [])

  
  

// // // //   const fetchData = async () => {
// // // //     try {
// // // //       const res = await api.get("/dashboard/control-room")
// // // //       setData(res.data)
// // // //     } catch {
// // // //       setError("Failed to load dashboard")
// // // //     } finally {
// // // //       setLoading(false)
// // // //     }
// // // //   }

// // // //   const fetchOutstanding = async () => {
// // // //     try {
// // // //       setLoadingOutstanding(true)
// // // //       const res = await api.get("/dashboard/outstanding")
// // // //       setOutstandingList(res.data || [])
// // // //       setOpenOutstanding(true)
// // // //     } finally {
// // // //       setLoadingOutstanding(false)
// // // //     }
// // // //   }

// // // //   if (loading) {
// // // //     return <div className="h-screen flex items-center justify-center">Loading...</div>
// // // //   }

// // // //   if (error) {
// // // //     return (
// // // //       <div className="h-screen flex items-center justify-center text-red-500">
// // // //         {error}
// // // //       </div>
// // // //     )
// // // //   }

// // // //   if (!data) return null

// // // //   const chartData = useMemo(() => data?.trend || [], [data?.trend])
// // // //   const currentTotal = chartData.reduce((sum, d) => sum + d.revenue, 0)
// // // //   const prevTotal = (prevTrend || []).reduce((sum, d) => sum + d.revenue, 0)
// // // //   const growth = prevTotal ? ((currentTotal - prevTotal) / prevTotal) * 100 : 0


// // // //   // FIX: derive real AI insight strings from actual data
// // // //   const top3Share =
// // // //     productData.length >= 3 ? productData[2]?.cumulative?.toFixed(0) : null

// // // //   const collectionsTrend = (() => {
// // // //     if (chartData.length < 2) return "stable"
// // // //     const first = chartData[0]?.collections || 0
// // // //     const last = chartData[chartData.length - 1]?.collections || 0
// // // //     if (last > first * 1.1) return "rising"
// // // //     if (last < first * 0.9) return "declining"
// // // //     return "stable"
// // // //   })()

// // // //   const goTo = (path: string) => navigate(path)

// // // //   return (
// // // //     <div className="h-screen bg-gray-100 p-6 overflow-hidden">
// // // //       <div className="max-w-7xl mx-auto h-full flex flex-col">

// // // //         {/* HEADER */}
// // // //         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
// // // //   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">

// // // //     {/* LEFT SIDE */}
// // // //     <div>
// // // //       <h1 className="text-3xl font-bold">Distribution Intelligence</h1>
// // // //       <p className="text-gray-500">Enterprise Command Dashboard</p>
// // // //     </div>

// // // //     {/* RIGHT SIDE → GLOBAL FILTER */}
// // // //     <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border">

// // // //       <input
// // // //         type="date"
// // // //         value={globalStart}
// // // //         onChange={(e) => setGlobalStart(e.target.value)}
// // // //         className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //       />

// // // //       <input
// // // //         type="date"
// // // //         value={globalEnd}
// // // //         onChange={(e) => setGlobalEnd(e.target.value)}
// // // //         className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //       />

// // // //       <button
// // // //         onClick={fetchAllData}
// // // //         className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 h-8 rounded"
// // // //       >
// // // //         Apply
// // // //       </button>

// // // //     </div>

// // // //   </div>
// // // // </motion.div>

// // // //         {/* KPI */}
// // // //         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
// // // //           <KPI title="Revenue" value={data.kpis.revenueToday} color="orange" onClick={() => goTo("/orders")} />
// // // //           <KPI title="Collections" value={data.kpis.collectionsToday} color="green" onClick={() => goTo("/payments")} />
// // // //           <KPI title="Outstanding" value={data.kpis.totalOutstanding} color="red" onClick={fetchOutstanding} />
// // // //           <KPI title="Pending" value={data.kpis.pendingDispatch} color="yellow" onClick={() => goTo("/orders")} />
// // // //           <KPI title="Low Stock" value={data.kpis.lowStockCount} color="purple" onClick={() => goTo("/products")} />
// // // //         </div>

// // // //         {data.trend?.every((d) => d.revenue === 0) && (
// // // //           <div className="text-center text-gray-400 py-4">
// // // //             No revenue in selected period
// // // //           </div>
// // // //         )}

// // // //         {/* MAIN GRID */}
// // // //         <div className="flex-1 overflow-y-auto mt-4 pr-2">
// // // //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

// // // //             {/* REVENUE TREND */}
// // // //             <motion.div
// // // //               className="lg:col-span-8"
// // // //               initial={{ opacity: 0, y: 20 }}
// // // //               animate={{ opacity: 1, y: 0 }}
// // // //             >
// // // //               <Card className="rounded-2xl shadow-lg bg-white h-full hover:shadow-2xl transition-all duration-300">
// // // //                 <CardHeader>
// // // //                   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
// // // //                     <div className="flex items-center gap-3">
// // // //                       <CardTitle>Revenue Trend</CardTitle>
// // // //                       <div
// // // //                         className={`text-xs font-bold px-2 py-1 rounded ${
// // // //                           growth >= 0
// // // //                             ? "text-green-600 bg-green-100"
// // // //                             : "text-red-600 bg-red-100"
// // // //                         }`}
// // // //                       >
// // // //                         {growth >= 0 ? "↑" : "↓"} {Math.abs(growth).toFixed(1)}%
// // // //                       </div>
// // // //                     </div>
// // // //                     <div className="text-xs text-gray-400">
// // // //                       Synced with global filter
// // // //                     </div>
// // // //                   </div>
// // // //                 </CardHeader>
// // // //                 <CardContent style={{ width: "100%", height: 300 }}>
// // // //                   <ResponsiveContainer width="100%" height={300}>
// // // //                   <AreaChart  data={chartData}>
// // // //   <CartesianGrid strokeDasharray="3 3" />

// // // //   <XAxis 
// // // //     dataKey="date" 
// // // //     tickFormatter={(d) => d.slice(5)} 
// // // //   />



// // // //   <YAxis />

// // // //   <Tooltip
// // // //     formatter={(value, name) => [
// // // //       `₹${value}`,
// // // //       name === "revenue" ? "Revenue" : "Collections"
// // // //     ]}
// // // //   />

// // // //   <Legend 
// // // //     verticalAlign="bottom" 
// // // //     height={36} 
// // // //     wrapperStyle={{ fontSize: "12px" }} 
// // // //   />

// // // //   <defs>
// // // //     <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
// // // //       <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
// // // //       <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
// // // //     </linearGradient>
// // // //   </defs>

// // // //   {/* REVENUE */}
// // // //   <Area
// // // //     type="monotone"
// // // //     dataKey="revenue"
// // // //     stroke="#f97316"
// // // //     fill="url(#colorRevenue)"
// // // //     strokeWidth={3}
// // // //     dot={{ r: 2 }}
// // // //     activeDot={{ r: 5 }}
// // // //     isAnimationActive={false}
// // // //     name="Revenue"
// // // //   />

// // // //   {/* COLLECTIONS (FIXED) */}
// // // //   <Area
// // // //     type="monotone"
// // // //     dataKey="collections"
// // // //     stroke="#22c55e"
// // // //     fill="none"
// // // //     strokeWidth={3}
// // // //     strokeDasharray="5 5"
// // // //     dot={{ r: 2 }}
// // // //     activeDot={{ r: 5 }}
// // // //     isAnimationActive={false}
// // // //     name="Collections"
// // // //   />
// // // // </AreaChart>
// // // //                   </ResponsiveContainer>
// // // //                 </CardContent>
// // // //               </Card>
// // // //             </motion.div>

// // // //             {/* TOP 5 PRODUCTS */}
// // // //             <div className="lg:col-span-4">
// // // //               <Card className="rounded-2xl shadow-lg p-5 h-full bg-white hover:shadow-2xl transition">
// // // //                 <div className="flex justify-between items-center mb-4">
// // // //                   <h3 className="text-sm font-semibold">Top 5 Products</h3>
// // // //                   <span className="text-xs text-gray-400">By Revenue</span>
// // // //                 </div>
// // // //                 {productData.length === 0 ? (
// // // //                   <div className="text-gray-400 text-sm text-center py-6">No product data</div>
// // // //                 ) : (
// // // //                   <div className="space-y-3">
// // // //                     {(productData || []).slice(0, 5).map((item: any, i: number) => {
// // // //                       const max = productData[0]?.sales || 1
// // // //                       const percent = (item.sales / max) * 100
// // // //                       return (
// // // //                         <div key={i} className="space-y-1">
// // // //                           <div className="flex justify-between items-center">
// // // //                             <div className="flex items-center gap-2 w-[65%]">
// // // //                               <span className="text-xs font-bold text-white bg-indigo-500 px-2 py-0.5 rounded">
// // // //                                 #{i + 1}
// // // //                               </span>
// // // //                               <span className="text-sm font-medium truncate">{item.product}</span>
// // // //                             </div>
// // // //                             <span className="text-sm font-semibold text-indigo-600">
// // // //                               ₹{Math.round(item.sales)}
// // // //                             </span>
// // // //                           </div>
// // // //                           <div className="w-full bg-gray-200 h-1.5 rounded">
// // // //                             <div className="bg-indigo-500 h-1.5 rounded" style={{ width: `${percent}%` }} />
// // // //                           </div>
// // // //                           <div className="text-[10px] text-gray-400 text-right">
// // // //                             {item.cumulative?.toFixed(1)}% contribution
// // // //                           </div>
// // // //                         </div>
// // // //                       )
// // // //                     })}
// // // //                   </div>
// // // //                 )}
// // // //               </Card>
// // // //             </div>

// // // //             {/* PRODUCT CONTRIBUTION (PARETO) */}
// // // //             <motion.div
// // // //               className="lg:col-span-8"
// // // //               initial={{ opacity: 0, y: 20 }}
// // // //               animate={{ opacity: 1, y: 0 }}
// // // //             >
// // // //               <Card className="rounded-2xl shadow-lg bg-white hover:shadow-2xl transition-all duration-300">
// // // //                 <CardHeader>
// // // //                   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
// // // //                     <div className="flex items-center gap-2">
// // // //                       <CardTitle className="text-lg font-semibold">
// // // //                         Product Contribution
// // // //                         <span className="text-gray-400 ml-1">(Pareto)</span>
// // // //                       </CardTitle>
// // // //                     </div>
// // // //                     {/* <div className="flex items-center gap-2">
// // // //                       <input
// // // //                         type="date"
// // // //                         value={paretoStart}
// // // //                         onChange={(e) => setParetoStart(e.target.value)}
// // // //                         className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //                       />
// // // //                       <input
// // // //                         type="date"
// // // //                         value={paretoEnd}
// // // //                         onChange={(e) => setParetoEnd(e.target.value)}
// // // //                         className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // // //                       />
// // // //                       <button
// // // //                         onClick={fetchProductContribution}
// // // //                         className="bg-indigo-600 text-white text-xs px-3 h-8 rounded"
// // // //                       >
// // // //                         Apply
// // // //                       </button>
// // // //                     </div> */}
// // // //                   </div>
// // // //                 </CardHeader>
// // // //                 <CardContent className="p-4">
// // // //                   <div style={{ width: "100%", height: 350 }}>
// // // //                     <ResponsiveContainer width="100%" height="100%">
// // // //                       <BarChart data={productData}>
// // // //                         <CartesianGrid strokeDasharray="3 3" />
// // // //                         <XAxis
// // // //                           dataKey="product"
// // // //                           tick={{ fontSize: 12, fill: "#111", fontWeight: 500 }}
// // // //                           interval={0}
// // // //                           angle={-30}
// // // //                           textAnchor="end"
// // // //                           height={80}
// // // //                           tickFormatter={(value) =>
// // // //                             value.length > 10 ? value.slice(0, 10) + "…" : value
// // // //                           }
// // // //                         />
// // // //                         <YAxis yAxisId="left" />
// // // //                         <YAxis yAxisId="right" orientation="right" />
// // // //                         <Tooltip
// // // //                           formatter={(value: any, name: any) => {
// // // //                             if (name === "sales") return [`₹${Number(value).toLocaleString()}`, "Sales"]
// // // //                             if (name === "cumulative") return [`${value}%`, "Cumulative %"]
// // // //                             return [value, name]
// // // //                           }}
// // // //                         />
// // // //                         <Legend
// // // //                           verticalAlign="top"
// // // //                           align="right"
// // // //                           wrapperStyle={{ fontSize: "12px", paddingBottom: "10px" }}
// // // //                         />
// // // //                         <ReferenceLine
// // // //                           yAxisId="right"
// // // //                           y={80}
// // // //                           stroke="green"
// // // //                           strokeDasharray="5 5"
// // // //                           label="80% Pareto"
// // // //                         />
// // // //                         <Bar yAxisId="left" dataKey="sales" fill="#3b82f6" name="Sales" />
// // // //                         <Line
// // // //                           yAxisId="right"
// // // //                           type="monotone"
// // // //                           dataKey="cumulative"
// // // //                           stroke="#ef4444"
// // // //                           strokeWidth={3}
// // // //                           name="Cumulative %"
// // // //                         />
// // // //                       </BarChart>
// // // //                     </ResponsiveContainer>
// // // //                   </div>
// // // //                   {productData.length === 0 && (
// // // //                     <div className="text-center text-gray-400 mt-4">No product data</div>
// // // //                   )}
// // // //                 </CardContent>
// // // //               </Card>
// // // //             </motion.div>


// // // //             {/* RIGHT PANEL */}
// // // //             <div className="lg:col-span-4 flex flex-col gap-4">
// // // //               <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 200 }}>
// // // //                 <Card className="rounded-2xl shadow-lg bg-white p-4 flex flex-col h-full min-h-[340px]">
// // // //                   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-2">
// // // //                     <CardTitle className="text-base">Payment Distribution</CardTitle>
// // // //                     {/* <div className="flex flex-wrap items-center gap-2 bg-gray-50 px-2 py-1 rounded-lg border">
// // // //                       <input
// // // //                         type="date"
// // // //                         value={startDate}
// // // //                         onChange={(e) => setStartDate(e.target.value)}
// // // //                         className="text-xs bg-white border border-gray-200 rounded px-2 py-1 h-8 w-[110px] outline-none focus:ring-2 focus:ring-indigo-200"
// // // //                       />
// // // //                       <input
// // // //                         type="date"
// // // //                         value={endDate}
// // // //                         onChange={(e) => setEndDate(e.target.value)}
// // // //                         className="text-xs bg-white border border-gray-200 rounded px-2 py-1 h-8 w-[110px] outline-none focus:ring-2 focus:ring-indigo-200"
// // // //                       />
// // // //                       <motion.button
// // // //                         whileHover={{ scale: 1.05 }}
// // // //                         onClick={fetchPaymentData}
// // // //                         className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 h-8 rounded-md shadow-sm"
// // // //                       >
// // // //                         Apply
// // // //                       </motion.button>
// // // //                     </div> */}
// // // //                   </div>

// // // //                   <div className="flex-1 flex items-center justify-center relative h-[260px] mt-2">
// // // //                     <ResponsiveContainer width="100%" height="100%">
// // // //                       <PieChart>
// // // //                         <Pie
// // // //                           data={paymentData}
// // // //                           dataKey="value"
// // // //                           innerRadius={60}
// // // //                           outerRadius={90}
// // // //                           onMouseEnter={(_, i) => setActiveIndex(i)}
// // // //                         >
// // // //                           {paymentData.map((_, i) => (
// // // //                             <Cell key={i} fill={COLORS[i % COLORS.length]} />
// // // //                           ))}
// // // //                         </Pie>
// // // //                         <Legend
// // // //                           verticalAlign="bottom"
// // // //                           height={36}
// // // //                           formatter={(value) => (
// // // //                             <span style={{ fontSize: "12px" }}>{value}</span>
// // // //                           )}
// // // //                         />
// // // //                         <Tooltip
// // // //                           formatter={(value: any, name: any) => {
// // // //                             const total = paymentData.reduce((sum, item) => sum + item.value, 0)
// // // //                             const percent = ((value / total) * 100).toFixed(1)
// // // //                             return [`${percent}%`, name]
// // // //                           }}
// // // //                         />
// // // //                       </PieChart>
// // // //                     </ResponsiveContainer>
// // // //                     <div className="absolute text-center">
// // // //                       <div className="text-xl font-semibold text-gray-800">
// // // //                         ₹{paymentData[activeIndex]?.value || 0}
// // // //                       </div>
// // // //                       <div className="text-xs text-gray-500">
// // // //                         {paymentData[activeIndex]?.name || "Select"}
// // // //                       </div>
// // // //                     </div>
// // // //                   </div>
// // // //                 </Card>
// // // //               </motion.div>

// // // //               <motion.div whileHover={{ y: -4 }}>
// // // //                 <Card className="rounded-2xl shadow-lg bg-white p-5 space-y-4 hover:shadow-2xl transition-all duration-300">
// // // //                   <Insight label="Cash Payments" value={`₹${cash.toLocaleString()}`} color="bg-green-500" />
// // // //                   <Insight label="Bank Payments" value={`₹${bank.toLocaleString()}`} color="bg-blue-500" />
// // // //                   <Insight label="Pending Orders" value={`${data.kpis.pendingDispatch} Orders`} color="bg-yellow-500" />
// // // //                   <Insight label="Low Stock" value={`${data.kpis.lowStockCount} Products`} color="bg-red-500" />
// // // //                 </Card>
// // // //               </motion.div>
// // // //             </div>

// // // //             {/* FIX: Alerts card — added lg:col-span-12 so it spans full width */}
// // // //             <div className="lg:col-span-12">
// // // //               <Card className="rounded-2xl shadow-lg bg-white p-5">
// // // //                 <CardHeader>
// // // //                 <div className="flex justify-between items-center">
// // // //                   <CardTitle className="text-lg font-semibold">
// // // //                     🚨 Live Alerts
// // // //                   </CardTitle>

// // // //                   <span className="text-xs text-gray-400">
// // // //                     {data.alerts?.length || 0} Active
// // // //                   </span>
// // // //                 </div>
// // // //                 </CardHeader>
// // // //                 <CardContent className="overflow-hidden">
// // // //                   <div className="relative w-full overflow-hidden">

// // // //                     <motion.div
// // // //                       className="flex gap-4"
// // // //                       animate={{ x: ["0%", "-50%"] }}
// // // //                       transition={{
// // // //                         repeat: Infinity,
// // // //                         duration: 18,
// // // //                         ease: "linear",
// // // //                       }}
// // // //                       whileHover={{ animationPlayState: "paused" }}
// // // //                     >
// // // //                       {[...(data.alerts || []), ...(data.alerts || [])].map((alert, i) => {

// // // //                         const styles = {
// // // //                           critical: "border-red-400 bg-red-50 text-red-700",
// // // //                           warning: "border-yellow-400 bg-yellow-50 text-yellow-700",
// // // //                           info: "border-blue-400 bg-blue-50 text-blue-700",
// // // //                         }

// // // //                         return (
// // // //                           <div
// // // //                             key={i}
// // // //                             className={`w-[260px] flex-shrink-0 rounded-xl p-4 cursor-pointer transition-all duration-300 
// // // //                             hover:scale-105 hover:shadow-xl border-l-4

// // // //                             ${alert.level === "critical" ? "bg-gradient-to-r from-red-50 to-white border-red-500" : ""}
// // // //                             ${alert.level === "warning" ? "bg-gradient-to-r from-yellow-50 to-white border-yellow-500" : ""}
// // // //                             ${alert.level === "info" ? "bg-gradient-to-r from-blue-50 to-white border-blue-500" : ""}
// // // //                             `}
// // // //                           >
// // // //                             <div className="flex items-start gap-3">

// // // //                               {/* ICON */}
// // // //                               <div className="text-lg">
// // // //                                 {alert.level === "critical" && "🚨"}
// // // //                                 {alert.level === "warning" && "⚠️"}
// // // //                                 {alert.level === "info" && "ℹ️"}
// // // //                               </div>

// // // //                               {/* TEXT */}
// // // //                               <div>
// // // //                                 <div className="text-xs font-bold uppercase tracking-wide">
// // // //                                   {alert.level}
// // // //                                 </div>

// // // //                                 <div className="text-sm text-gray-700 leading-snug">
// // // //                                   {alert.message}
// // // //                                 </div>

// // // //                                 {/* MINI ACTION */}
// // // //                                 <div className="text-[10px] text-indigo-500 mt-1">
// // // //                                   Click for details →
// // // //                                 </div>
// // // //                               </div>

// // // //                               </div>
// // // //                           </div>
// // // //                         )
// // // //                       })}
// // // //                     </motion.div>

// // // //                   </div>
// // // //                 </CardContent>
// // // //               </Card>
// // // //             </div>

            

// // // //             {/* FIX: removed the empty ghost <Card> that was here */}

// // // //           </div>

// // // //           {/* AI SUMMARY CARD — FIX: wired to real data */}
// // // //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">
// // // //             <div className="lg:col-span-12">
// // // //               <Card className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 hover:shadow-md transition">
// // // //                 <div className="flex justify-between items-center mb-3">
// // // //                   <h3 className="text-sm font-semibold text-gray-800">🤖 AI Business Insights</h3>
// // // //                   <span className="text-xs text-gray-400">Auto-generated</span>
// // // //                 </div>
// // // //                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
// // // //                   {/* INSIGHT 1 — real growth */}
// // // //                   <div className="bg-gray-50 p-3 rounded-xl">
// // // //                     <div className="text-xs text-gray-500 mb-1">Revenue Trend</div>
// // // //                     <div className="font-medium text-gray-800">
// // // //                       Revenue{" "}
// // // //                       {growth >= 0 ? "increased" : "decreased"} by{" "}
// // // //                       <span className={growth >= 0 ? "text-green-600" : "text-red-500"}>
// // // //                         {Math.abs(growth).toFixed(1)}%
// // // //                       </span>{" "}
// // // //                       compared to previous period.
// // // //                     </div>
// // // //                   </div>

// // // //                   {/* INSIGHT 2 — real top product share */}
// // // //                   <div className="bg-gray-50 p-3 rounded-xl">
// // // //                     <div className="text-xs text-gray-500 mb-1">Top Products</div>
// // // //                     <div className="font-medium text-gray-800">
// // // //                       {top3Share ? (
// // // //                         <>
// // // //                           Top 3 products contribute{" "}
// // // //                           <span className="text-indigo-600">~{top3Share}%</span> of total sales.
// // // //                         </>
// // // //                       ) : (
// // // //                         "No product data available for this period."
// // // //                       )}
// // // //                     </div>
// // // //                   </div>

// // // //                   {/* INSIGHT 3 — real collections trend */}
// // // //                   <div className="bg-gray-50 p-3 rounded-xl">
// // // //                     <div className="text-xs text-gray-500 mb-1">Collections</div>
// // // //                     <div className="font-medium text-gray-800">
// // // //                       Collections are{" "}
// // // //                       <span
// // // //                         className={
// // // //                           collectionsTrend === "rising"
// // // //                             ? "text-green-600"
// // // //                             : collectionsTrend === "declining"
// // // //                             ? "text-red-500"
// // // //                             : "text-orange-500"
// // // //                         }
// // // //                       >
// // // //                         {collectionsTrend}
// // // //                       </span>
// // // //                       {collectionsTrend === "declining"
// // // //                         ? " — monitor payment delays."
// // // //                         : collectionsTrend === "rising"
// // // //                         ? " — good momentum."
// // // //                         : " — no significant change."}
// // // //                     </div>
// // // //                   </div>
// // // //                 </div>
// // // //               </Card>
// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //         {/* OUTSTANDING MODAL */}
// // // //         {openOutstanding && (
// // // //           <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
// // // //             <div className="bg-white w-[420px] max-h-[520px] rounded-2xl p-5 shadow-xl flex flex-col">
// // // //               <div className="flex justify-between items-center mb-3">
// // // //                 <h2 className="text-lg font-bold">Outstanding Customers</h2>
// // // //                 <button onClick={() => setOpenOutstanding(false)} className="text-gray-400 hover:text-black">
// // // //                   ✕
// // // //                 </button>
// // // //               </div>

// // // //               <input
// // // //                 className="w-full border px-3 py-2 rounded mb-3"
// // // //                 placeholder="Search customer..."
// // // //                 value={search}
// // // //                 onChange={(e) => setSearch(e.target.value)}
// // // //               />

// // // //               <select
// // // //                 className="w-full border px-3 py-2 rounded mb-3"
// // // //                 value={selectedBeat}
// // // //                 onChange={(e) => setSelectedBeat(e.target.value)}
// // // //               >
// // // //                 {beats.map((b, i) => (
// // // //                   <option key={i} value={b}>{b}</option>
// // // //                 ))}
// // // //               </select>

// // // //               <div className="text-sm text-gray-500 mb-2">
// // // //                 Total: ₹
// // // //                 {outstandingList
// // // //                   .reduce((sum, c) => sum + (c.due || 0), 0)
// // // //                   .toLocaleString()}
// // // //               </div>

// // // //               <div className="flex-1 overflow-y-auto">
// // // //                 {loadingOutstanding ? (
// // // //                   <p className="text-center py-6">Loading...</p>
// // // //                 ) : outstandingList.length === 0 ? (
// // // //                   <p className="text-gray-500 text-center py-6">No outstanding</p>
// // // //                 ) : (
// // // //                   outstandingList
// // // //                     .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
// // // //                     .filter((c) => selectedBeat === "ALL" ? true : (c.beat || "Default") === selectedBeat)
// // // //                     .sort((a, b) => b.due - a.due)
// // // //                     .map((c) => {
// // // //                       const risk = c.due > (c.credit_limit || 0)
// // // //                       return (
// // // //                         <div
// // // //                           key={c.id}
// // // //                           className="flex justify-between border-b py-3 px-1 hover:bg-gray-50 rounded cursor-pointer transition"
// // // //                         >
// // // //                           <div>
// // // //                             <div>{c.name}</div>
// // // //                             <div className="text-xs text-gray-400">{c.beat || "Unassigned"}</div>
// // // //                           </div>
// // // //                           <span className={risk ? "text-red-700 font-bold" : "text-red-500"}>
// // // //                             ₹{c.due.toLocaleString()}
// // // //                           </span>
// // // //                         </div>
// // // //                       )
// // // //                     })
// // // //                 )}
// // // //               </div>

// // // //               <button
// // // //                 onClick={() => navigate("/reports/outstanding")}
// // // //                 className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded transition"
// // // //               >
// // // //                 View Full Report →
// // // //               </button>
// // // //             </div>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   )
// // // // }

// // // // // ---------------- SUB COMPONENTS ----------------

// // // // function KPI({ title, value, color, onClick }: any) {
// // // //   const colors: any = {
// // // //     orange: "from-orange-400 to-red-500",
// // // //     green: "from-green-400 to-emerald-600",
// // // //     red: "from-red-400 to-rose-600",
// // // //     yellow: "from-yellow-400 to-amber-500",
// // // //     purple: "from-purple-400 to-indigo-600",
// // // //   }

// // // //   return (
// // // //     <motion.div
// // // //       whileHover={{ y: -6, scale: 1.03 }}
// // // //       whileTap={{ scale: 0.97 }}
// // // //       transition={{ type: "spring", stiffness: 200 }}
// // // //       onClick={onClick}
// // // //       className="cursor-pointer group"
// // // //     >
// // // //       <div className={`p-5 rounded-2xl text-white bg-gradient-to-r ${colors[color]} shadow-lg hover:shadow-2xl transition`}>
// // // //         <div className="flex justify-between items-center">
// // // //           <span className="text-sm">{title}</span>
// // // //           {title === "Outstanding" && (
// // // //             <span className="text-xs opacity-70 group-hover:opacity-100">View →</span>
// // // //           )}
// // // //         </div>
// // // //         <div className="text-2xl font-bold mt-2">
// // // //           {title === "Revenue" || title === "Collections" || title === "Outstanding"
// // // //             ? `₹${Number(value).toLocaleString()}`
// // // //             : title === "Pending"
// // // //             ? `${value} Orders`
// // // //             : `${value}`}
// // // //         </div>
// // // //       </div>
// // // //     </motion.div>
// // // //   )
// // // // }

// // // // function Insight({ label, value, color }: any) {
// // // //   return (
// // // //     <motion.div whileHover={{ x: 4 }}>
// // // //       <div className="flex justify-between items-center">
// // // //         <div className="flex gap-2 items-center">
// // // //           <div className={`w-2 h-2 rounded-full ${color}`} />
// // // //           <span>{label}</span>
// // // //         </div>
// // // //         <span className="font-semibold">{value}</span>
// // // //       </div>
// // // //     </motion.div>
// // // //   )
// // // // }

























// // // "use client"

// // // import { useEffect, useState, useMemo, useCallback } from "react"
// // // import { useNavigate } from "react-router-dom"
// // // import { api } from "../lib/api"
// // // import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
// // // import { BarChart, Bar, Line } from "recharts"
// // // import { motion } from "framer-motion"
// // // import { Legend } from "recharts"
// // // import { ReferenceLine } from "recharts"
// // // import {
// // //   AreaChart,
// // //   Area,
// // //   XAxis,
// // //   YAxis,
// // //   Tooltip,
// // //   ResponsiveContainer,
// // //   CartesianGrid,
// // //   PieChart,
// // //   Pie,
// // //   Cell,
// // // } from "recharts"

// // // // ---------------- TYPES ----------------
// // // interface DashboardData {
// // //   kpis: {
// // //     revenueToday: number
// // //     collectionsToday: number
// // //     totalOutstanding: number
// // //     pendingDispatch: number
// // //     lowStockCount: number
// // //   }
// // //   alerts: { level: "critical" | "warning" | "info"; message: string }[]
// // //   trend: { date: string; revenue: number; collections: number }[]
// // // }

// // // // ---------------- HELPERS ----------------
// // // const toDateStr = (d: Date) => d.toISOString().split("T")[0]

// // // const getPrevDate = (start: string, end: string) => {
// // //   const s = new Date(start)
// // //   const e = new Date(end)
// // //   const diff = e.getTime() - s.getTime()
// // //   const prevEnd = new Date(s.getTime() - 1)
// // //   const prevStart = new Date(prevEnd.getTime() - diff)
// // //   return {
// // //     start: toDateStr(prevStart),
// // //     end: toDateStr(prevEnd),
// // //   }
// // // }

// // // // ---------------- MAIN ----------------
// // // export default function DashboardPage() {
// // //   const [data, setData] = useState<DashboardData | null>(null)
// // //   const [loading, setLoading] = useState(true)
// // //   const [error, setError] = useState("")
// // //   const navigate = useNavigate()

// // //   const [openOutstanding, setOpenOutstanding] = useState(false)
// // //   const [outstandingList, setOutstandingList] = useState<any[]>([])
// // //   const [loadingOutstanding, setLoadingOutstanding] = useState(false)
// // //   const [search, setSearch] = useState("")
// // //   const [selectedBeat, setSelectedBeat] = useState("ALL")

// // //   const beats = useMemo(
// // //     () => ["ALL", ...new Set(outstandingList.map((c) => c.beat || "Default"))],
// // //     [outstandingList]
// // //   )

// // //   const [startDate, setStartDate] = useState("")
// // //   const [endDate, setEndDate] = useState("")
// // //   const [paymentData, setPaymentData] = useState<any[]>([])
// // //   const [productData, setProductData] = useState<any[]>([])
// // //   const [activeIndex, setActiveIndex] = useState(0)

// // //   const [trendStart, setTrendStart] = useState("")
// // //   const [trendEnd, setTrendEnd] = useState("")
// // //   const [prevTrend, setPrevTrend] = useState<any[]>([])

// // //   const [paretoStart, setParetoStart] = useState("")
// // //   const [paretoEnd, setParetoEnd] = useState("")

// // //   const [globalStart, setGlobalStart] = useState("")
// // //   const [globalEnd, setGlobalEnd] = useState("")

// // //   const COLORS = ["#22c55e", "#3b82f6"]

// // //   const cash = paymentData.find((p) => p.name === "Cash")?.value || 0
// // //   const bank = paymentData.find((p) => p.name === "Bank")?.value || 0

// // //   // ---------------- FETCHERS ----------------

// // //   const fetchData = useCallback(async () => {
// // //     try {
// // //       const res = await api.get("/dashboard/control-room")
  
// // //       setData((prev) => {
// // //         if (!prev) return res.data
  
// // //         return {
// // //           ...prev,
// // //           kpis: res.data.kpis,
// // //           alerts: res.data.alerts,
// // //         }
// // //       })
// // //     } catch {
// // //       setError("Failed to load dashboard")
// // //     } finally {
// // //       setLoading(false)
// // //     }
// // //   }, [])

// // //   const fetchTrendWith = useCallback(async (start: string, end: string) => {
// // //     if (!start || !end) return
// // //     const prev = getPrevDate(start, end)
// // //     const [res, prevRes] = await Promise.all([
// // //       api.get(`/dashboard/revenue-trend?start_date=${start}&end_date=${end}`),
// // //       api.get(`/dashboard/revenue-trend?start_date=${prev.start}&end_date=${prev.end}`),
// // //     ])
// // //     if (res.data) {
// // //       setData((existing) => {
// // //         if (!existing) return existing
      
// // //         // prevent re-render if same data
// // //         if (JSON.stringify(existing.trend) === JSON.stringify(res.data)) {
// // //           return existing
// // //         }
      
// // //         return { ...existing, trend: res.data }
// // //       })
// // //     }
// // //     setPrevTrend(prevRes.data || [])
// // //   }, [])

// // //   const fetchPaymentDataWith = useCallback(async (start: string, end: string) => {
// // //     if (!start || !end) return
// // //     const res = await api.get(
// // //       `/dashboard/payment-distribution?start_date=${start}&end_date=${end}`
// // //     )
// // //     setPaymentData(res.data || [])
// // //   }, [])

// // //   const fetchProductContributionWith = useCallback(async (start: string, end: string) => {
// // //     if (!start || !end) return
// // //     try {
// // //       const res = await api.get("/dashboard/product-contribution", {
// // //         params: { start_date: start, end_date: end },
// // //       })
// // //       setProductData(res.data || [])
// // //     } catch (e) {
// // //       console.error(e)
// // //       setProductData([])
// // //     }
// // //   }, [])

// // //   // Wrappers that read from state (used by Apply buttons)
// // //   const fetchTrend = () => fetchTrendWith(trendStart, trendEnd)
// // //   const fetchPaymentData = () => fetchPaymentDataWith(startDate, endDate)
// // //   const fetchProductContribution = () => fetchProductContributionWith(paretoStart, paretoEnd)

// // //   const fetchAllData = useCallback(
// // //     async (start: string, end: string) => {
// // //       if (!start || !end) return
// // //       await Promise.all([
// // //         fetchTrendWith(start, end),
// // //         fetchPaymentDataWith(start, end),
// // //         fetchProductContributionWith(start, end),
// // //         fetchData(),
// // //       ])
// // //     },
// // //     [fetchTrendWith, fetchPaymentDataWith, fetchProductContributionWith, fetchData]
// // //   )

// // //   // ---------------- EFFECTS ----------------

// // //   // 1. On mount: set default date range and immediately fetch with concrete values
// // //   useEffect(() => {
// // //     const today = new Date()
// // //     const past = new Date()
// // //     past.setDate(today.getDate() - 6)

// // //     const todayStr = toDateStr(today)
// // //     const pastStr = toDateStr(past)

// // //     setGlobalStart(pastStr)
// // //     setGlobalEnd(todayStr)
// // //     setTrendStart(pastStr)
// // //     setTrendEnd(todayStr)
// // //     setStartDate(pastStr)
// // //     setEndDate(todayStr)
// // //     setParetoStart(pastStr)
// // //     setParetoEnd(todayStr)

// // //     // Fetch immediately with concrete values (state hasn't flushed yet)
// // //     fetchAllData(pastStr, todayStr)
// // //   }, []) // eslint-disable-line react-hooks/exhaustive-deps

// // //   // 2. Re-fetch when global date filter changes (but skip on first mount since above handles it)
// // //   const isFirstMount = useMemo(() => ({ current: true }), [])
// // //   useEffect(() => {
// // //     if (isFirstMount.current) {
// // //       isFirstMount.current = false
// // //       return
// // //     }
// // //     if (globalStart && globalEnd) {
// // //       fetchAllData(globalStart, globalEnd)
// // //     }
// // //   }, [globalStart, globalEnd]) // eslint-disable-line react-hooks/exhaustive-deps

// // //   // 3. Poll control-room KPIs every 30 seconds
// // //   useEffect(() => {
// // //     const interval = setInterval(() => {
// // //       fetchData()
// // //     }, 30000)
// // //     return () => clearInterval(interval)
// // //   }, [fetchData])

// // //   // ---------------- OUTSTANDING ----------------

// // //   const fetchOutstanding = async () => {
// // //     try {
// // //       setLoadingOutstanding(true)
// // //       const res = await api.get("/dashboard/outstanding")
// // //       setOutstandingList(res.data || [])
// // //       setOpenOutstanding(true)
// // //     } finally {
// // //       setLoadingOutstanding(false)
// // //     }
// // //   }

// // //   // ---------------- DERIVED DATA ----------------

// // //   const chartData = useMemo(() => {
// // //     if (!data?.trend) return []
  
// // //     return data.trend.map((d) => ({
// // //       date: d.date,
// // //       revenue: d.revenue,
// // //       collections: d.collections,
// // //     }))
// // //   }, [data?.trend])
// // //   const currentTotal = chartData.reduce((sum, d) => sum + d.revenue, 0)
// // //   const prevTotal = (prevTrend || []).reduce((sum, d) => sum + d.revenue, 0)
// // //   const growth = prevTotal ? ((currentTotal - prevTotal) / prevTotal) * 100 : 0

// // //   const top3Share =
// // //     productData.length >= 3 ? productData[2]?.cumulative?.toFixed(0) : null

// // //   const collectionsTrend = (() => {
// // //     if (chartData.length < 2) return "stable"
// // //     const first = chartData[0]?.collections || 0
// // //     const last = chartData[chartData.length - 1]?.collections || 0
// // //     if (last > first * 1.1) return "rising"
// // //     if (last < first * 0.9) return "declining"
// // //     return "stable"
// // //   })()

// // //   const goTo = (path: string) => navigate(path)

// // //   // ---------------- RENDER GUARDS ----------------

// // //   if (loading) {
// // //     return <div className="h-screen flex items-center justify-center">Loading...</div>
// // //   }

// // //   if (error) {
// // //     return (
// // //       <div className="h-screen flex items-center justify-center text-red-500">
// // //         {error}
// // //       </div>
// // //     )
// // //   }

// // //   if (!data) return null

// // //   // ---------------- RENDER ----------------

// // //   return (
// // //     <div className="h-screen bg-gray-100 p-6 overflow-hidden">
// // //       <div className="max-w-7xl mx-auto h-full flex flex-col">

// // //         {/* HEADER */}
// // //         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
// // //           <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">

// // //             {/* LEFT SIDE */}
// // //             <div>
// // //               <h1 className="text-3xl font-bold">Distribution Intelligence</h1>
// // //               <p className="text-gray-500">Enterprise Command Dashboard</p>
// // //             </div>

// // //             {/* RIGHT SIDE → GLOBAL FILTER */}
// // //             <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border">
// // //               <input
// // //                 type="date"
// // //                 value={globalStart}
// // //                 onChange={(e) => setGlobalStart(e.target.value)}
// // //                 className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // //               />
// // //               <input
// // //                 type="date"
// // //                 value={globalEnd}
// // //                 onChange={(e) => setGlobalEnd(e.target.value)}
// // //                 className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// // //               />
// // //               <button
// // //                 onClick={() => fetchAllData(globalStart, globalEnd)}
// // //                 className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 h-8 rounded"
// // //               >
// // //                 Apply
// // //               </button>
// // //             </div>

// // //           </div>
// // //         </motion.div>

// // //         {/* KPI */}
// // //         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
// // //           <KPI title="Revenue" value={data.kpis.revenueToday} color="orange" onClick={() => goTo("/orders")} />
// // //           <KPI title="Collections" value={data.kpis.collectionsToday} color="green" onClick={() => goTo("/payments")} />
// // //           <KPI title="Outstanding" value={data.kpis.totalOutstanding} color="red" onClick={fetchOutstanding} />
// // //           <KPI title="Pending" value={data.kpis.pendingDispatch} color="yellow" onClick={() => goTo("/orders")} />
// // //           <KPI title="Low Stock" value={data.kpis.lowStockCount} color="purple" onClick={() => goTo("/products")} />
// // //         </div>

// // //         {data.trend?.every((d) => d.revenue === 0) && (
// // //           <div className="text-center text-gray-400 py-4">
// // //             No revenue in selected period
// // //           </div>
// // //         )}

// // //         {/* MAIN GRID */}
// // //         <div className="flex-1 overflow-y-auto mt-4 pr-2">
// // //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

// // //             {/* REVENUE TREND */}
// // //             <motion.div
// // //               className="lg:col-span-8"
// // //               initial={{ opacity: 0, y: 20 }}
// // //               animate={{ opacity: 1, y: 0 }}
// // //             >
// // //               <Card className="rounded-2xl shadow-lg bg-white h-full hover:shadow-2xl transition-all duration-300">
// // //                 <CardHeader>
// // //                   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
// // //                     <div className="flex items-center gap-3">
// // //                       <CardTitle>Revenue Trend</CardTitle>
// // //                       <div
// // //                         className={`text-xs font-bold px-2 py-1 rounded ${
// // //                           growth >= 0
// // //                             ? "text-green-600 bg-green-100"
// // //                             : "text-red-600 bg-red-100"
// // //                         }`}
// // //                       >
// // //                         {growth >= 0 ? "↑" : "↓"} {Math.abs(growth).toFixed(1)}%
// // //                       </div>
// // //                     </div>
// // //                     <div className="text-xs text-gray-400">
// // //                       Synced with global filter
// // //                     </div>
// // //                   </div>
// // //                 </CardHeader>
// // //                 <CardContent style={{ width: "100%", height: 300 }}>
// // //                   {/* SVG defs outside Recharts so gradient id never remounts */}
// // //                   <svg width="0" height="0" style={{ position: "absolute" }}>
// // //                     <defs>
// // //                       <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
// // //                         <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
// // //                         <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
// // //                       </linearGradient>
// // //                     </defs>
// // //                   </svg>
// // //                   <ResponsiveContainer width="99%" height={300}>
// // //                     <AreaChart data={chartData} isAnimationActive={false}>
// // //                       <CartesianGrid strokeDasharray="3 3" />
// // //                       <XAxis
// // //                         dataKey="date"
// // //                         tickFormatter={(d) => d.slice(5)}
// // //                       />
// // //                       <YAxis />
// // //                       <Tooltip
// // //                         formatter={(value, name) => [
// // //                           `₹${value}`,
// // //                           name === "revenue" ? "Revenue" : "Collections",
// // //                         ]}
// // //                       />
// // //                       <Legend
// // //                         verticalAlign="bottom"
// // //                         height={36}
// // //                         wrapperStyle={{ fontSize: "12px" }}
// // //                       />
// // //                       <Area
// // //                         type="monotone"
// // //                         dataKey="revenue"
// // //                         stroke="#f97316"
// // //                         fill="url(#colorRevenue)"
// // //                         fillOpacity={1}
// // //                         strokeWidth={3}
// // //                         dot={{ r: 2 }}
// // //                         activeDot={{ r: 5 }}
// // //                         isAnimationActive={false}
// // //                         name="Revenue"
// // //                       />
// // //                       <Line
// // //                         type="monotone"
// // //                         dataKey="collections"
// // //                         stroke="#22c55e"
// // //                         strokeWidth={3}
// // //                         dot={false}
// // //                         isAnimationActive={false}
// // //                         name="Collections"
// // //                       />
// // //                     </AreaChart>
// // //                   </ResponsiveContainer>
// // //                 </CardContent>
// // //               </Card>
// // //             </motion.div>

// // //             {/* TOP 5 PRODUCTS */}
// // //             <div className="lg:col-span-4">
// // //               <Card className="rounded-2xl shadow-lg p-5 h-full bg-white hover:shadow-2xl transition">
// // //                 <div className="flex justify-between items-center mb-4">
// // //                   <h3 className="text-sm font-semibold">Top 5 Products</h3>
// // //                   <span className="text-xs text-gray-400">By Revenue</span>
// // //                 </div>
// // //                 {productData.length === 0 ? (
// // //                   <div className="text-gray-400 text-sm text-center py-6">No product data</div>
// // //                 ) : (
// // //                   <div className="space-y-3">
// // //                     {(productData || []).slice(0, 5).map((item: any, i: number) => {
// // //                       const max = productData[0]?.sales || 1
// // //                       const percent = (item.sales / max) * 100
// // //                       return (
// // //                         <div key={i} className="space-y-1">
// // //                           <div className="flex justify-between items-center">
// // //                             <div className="flex items-center gap-2 w-[65%]">
// // //                               <span className="text-xs font-bold text-white bg-indigo-500 px-2 py-0.5 rounded">
// // //                                 #{i + 1}
// // //                               </span>
// // //                               <span className="text-sm font-medium truncate">{item.product}</span>
// // //                             </div>
// // //                             <span className="text-sm font-semibold text-indigo-600">
// // //                               ₹{Math.round(item.sales)}
// // //                             </span>
// // //                           </div>
// // //                           <div className="w-full bg-gray-200 h-1.5 rounded">
// // //                             <div className="bg-indigo-500 h-1.5 rounded" style={{ width: `${percent}%` }} />
// // //                           </div>
// // //                           <div className="text-[10px] text-gray-400 text-right">
// // //                             {item.cumulative?.toFixed(1)}% contribution
// // //                           </div>
// // //                         </div>
// // //                       )
// // //                     })}
// // //                   </div>
// // //                 )}
// // //               </Card>
// // //             </div>

// // //             {/* PRODUCT CONTRIBUTION (PARETO) */}
// // //             <motion.div
// // //               className="lg:col-span-8"
// // //               initial={{ opacity: 0, y: 20 }}
// // //               animate={{ opacity: 1, y: 0 }}
// // //             >
// // //               <Card className="rounded-2xl shadow-lg bg-white hover:shadow-2xl transition-all duration-300">
// // //                 <CardHeader>
// // //                   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
// // //                     <div className="flex items-center gap-2">
// // //                       <CardTitle className="text-lg font-semibold">
// // //                         Product Contribution
// // //                         <span className="text-gray-400 ml-1">(Pareto)</span>
// // //                       </CardTitle>
// // //                     </div>
// // //                   </div>
// // //                 </CardHeader>
// // //                 <CardContent className="p-4">
// // //                   <div style={{ width: "100%", height: 350 }}>
// // //                     <ResponsiveContainer width="100%" height="100%">
// // //                       <BarChart data={productData}>
// // //                         <CartesianGrid strokeDasharray="3 3" />
// // //                         <XAxis
// // //                           dataKey="product"
// // //                           tick={{ fontSize: 12, fill: "#111", fontWeight: 500 }}
// // //                           interval={0}
// // //                           angle={-30}
// // //                           textAnchor="end"
// // //                           height={80}
// // //                           tickFormatter={(value) =>
// // //                             value.length > 10 ? value.slice(0, 10) + "…" : value
// // //                           }
// // //                         />
// // //                         <YAxis yAxisId="left" />
// // //                         <YAxis yAxisId="right" orientation="right" />
// // //                         <Tooltip
// // //                           formatter={(value: any, name: any) => {
// // //                             if (name === "sales") return [`₹${Number(value).toLocaleString()}`, "Sales"]
// // //                             if (name === "cumulative") return [`${value}%`, "Cumulative %"]
// // //                             return [value, name]
// // //                           }}
// // //                         />
// // //                         <Legend
// // //                           verticalAlign="top"
// // //                           align="right"
// // //                           wrapperStyle={{ fontSize: "12px", paddingBottom: "10px" }}
// // //                         />
// // //                         <ReferenceLine
// // //                           yAxisId="right"
// // //                           y={80}
// // //                           stroke="green"
// // //                           strokeDasharray="5 5"
// // //                           label="80% Pareto"
// // //                         />
// // //                         <Bar yAxisId="left" dataKey="sales" fill="#3b82f6" name="Sales" />
// // //                         <Line
// // //                           yAxisId="right"
// // //                           type="monotone"
// // //                           dataKey="cumulative"
// // //                           stroke="#ef4444"
// // //                           strokeWidth={3}
// // //                           name="Cumulative %"
// // //                         />
// // //                       </BarChart>
// // //                     </ResponsiveContainer>
// // //                   </div>
// // //                   {productData.length === 0 && (
// // //                     <div className="text-center text-gray-400 mt-4">No product data</div>
// // //                   )}
// // //                 </CardContent>
// // //               </Card>
// // //             </motion.div>

// // //             {/* RIGHT PANEL */}
// // //             <div className="lg:col-span-4 flex flex-col gap-4">
// // //               <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 200 }}>
// // //                 <Card className="rounded-2xl shadow-lg bg-white p-4 flex flex-col h-full min-h-[340px]">
// // //                   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-2">
// // //                     <CardTitle className="text-base">Payment Distribution</CardTitle>
// // //                   </div>

// // //                   <div className="flex-1 flex items-center justify-center relative h-[260px] mt-2">
// // //                     <ResponsiveContainer width="100%" height="100%">
// // //                       <PieChart>
// // //                         <Pie
// // //                           data={paymentData}
// // //                           dataKey="value"
// // //                           innerRadius={60}
// // //                           outerRadius={90}
// // //                           onMouseEnter={(_, i) => setActiveIndex(i)}
// // //                         >
// // //                           {paymentData.map((_, i) => (
// // //                             <Cell key={i} fill={COLORS[i % COLORS.length]} />
// // //                           ))}
// // //                         </Pie>
// // //                         <Legend
// // //                           verticalAlign="bottom"
// // //                           height={36}
// // //                           formatter={(value) => (
// // //                             <span style={{ fontSize: "12px" }}>{value}</span>
// // //                           )}
// // //                         />
// // //                         <Tooltip
// // //                           formatter={(value: any, name: any) => {
// // //                             const total = paymentData.reduce((sum, item) => sum + item.value, 0)
// // //                             const percent = ((value / total) * 100).toFixed(1)
// // //                             return [`${percent}%`, name]
// // //                           }}
// // //                         />
// // //                       </PieChart>
// // //                     </ResponsiveContainer>
// // //                     <div className="absolute text-center">
// // //                       <div className="text-xl font-semibold text-gray-800">
// // //                         ₹{paymentData[activeIndex]?.value || 0}
// // //                       </div>
// // //                       <div className="text-xs text-gray-500">
// // //                         {paymentData[activeIndex]?.name || "Select"}
// // //                       </div>
// // //                     </div>
// // //                   </div>
// // //                 </Card>
// // //               </motion.div>

// // //               <motion.div whileHover={{ y: -4 }}>
// // //                 <Card className="rounded-2xl shadow-lg bg-white p-5 space-y-4 hover:shadow-2xl transition-all duration-300">
// // //                   <Insight label="Cash Payments" value={`₹${cash.toLocaleString()}`} color="bg-green-500" />
// // //                   <Insight label="Bank Payments" value={`₹${bank.toLocaleString()}`} color="bg-blue-500" />
// // //                   <Insight label="Pending Orders" value={`${data.kpis.pendingDispatch} Orders`} color="bg-yellow-500" />
// // //                   <Insight label="Low Stock" value={`${data.kpis.lowStockCount} Products`} color="bg-red-500" />
// // //                 </Card>
// // //               </motion.div>
// // //             </div>

// // //             {/* ALERTS */}
// // //             <div className="lg:col-span-12">
// // //               <Card className="rounded-2xl shadow-lg bg-white p-5">
// // //                 <CardHeader>
// // //                   <div className="flex justify-between items-center">
// // //                     <CardTitle className="text-lg font-semibold">
// // //                       🚨 Live Alerts
// // //                     </CardTitle>
// // //                     <span className="text-xs text-gray-400">
// // //                       {data.alerts?.length || 0} Active
// // //                     </span>
// // //                   </div>
// // //                 </CardHeader>
// // //                 <CardContent className="overflow-hidden">
// // //                   <div className="relative w-full overflow-hidden">
// // //                     <motion.div
// // //                       className="flex gap-4"
// // //                       animate={{ x: ["0%", "-50%"] }}
// // //                       transition={{
// // //                         repeat: Infinity,
// // //                         duration: 18,
// // //                         ease: "linear",
// // //                       }}
// // //                       whileHover={{ animationPlayState: "paused" }}
// // //                     >
// // //                       {[...(data.alerts || []), ...(data.alerts || [])].map((alert, i) => (
// // //                         <div
// // //                           key={i}
// // //                           className={`w-[260px] flex-shrink-0 rounded-xl p-4 cursor-pointer transition-all duration-300 
// // //                             hover:scale-105 hover:shadow-xl border-l-4
// // //                             ${alert.level === "critical" ? "bg-gradient-to-r from-red-50 to-white border-red-500" : ""}
// // //                             ${alert.level === "warning" ? "bg-gradient-to-r from-yellow-50 to-white border-yellow-500" : ""}
// // //                             ${alert.level === "info" ? "bg-gradient-to-r from-blue-50 to-white border-blue-500" : ""}
// // //                           `}
// // //                         >
// // //                           <div className="flex items-start gap-3">
// // //                             <div className="text-lg">
// // //                               {alert.level === "critical" && "🚨"}
// // //                               {alert.level === "warning" && "⚠️"}
// // //                               {alert.level === "info" && "ℹ️"}
// // //                             </div>
// // //                             <div>
// // //                               <div className="text-xs font-bold uppercase tracking-wide">
// // //                                 {alert.level}
// // //                               </div>
// // //                               <div className="text-sm text-gray-700 leading-snug">
// // //                                 {alert.message}
// // //                               </div>
// // //                               <div className="text-[10px] text-indigo-500 mt-1">
// // //                                 Click for details →
// // //                               </div>
// // //                             </div>
// // //                           </div>
// // //                         </div>
// // //                       ))}
// // //                     </motion.div>
// // //                   </div>
// // //                 </CardContent>
// // //               </Card>
// // //             </div>

// // //           </div>

// // //           {/* AI SUMMARY CARD */}
// // //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">
// // //             <div className="lg:col-span-12">
// // //               <Card className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 hover:shadow-md transition">
// // //                 <div className="flex justify-between items-center mb-3">
// // //                   <h3 className="text-sm font-semibold text-gray-800">🤖 AI Business Insights</h3>
// // //                   <span className="text-xs text-gray-400">Auto-generated</span>
// // //                 </div>
// // //                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
// // //                   <div className="bg-gray-50 p-3 rounded-xl">
// // //                     <div className="text-xs text-gray-500 mb-1">Revenue Trend</div>
// // //                     <div className="font-medium text-gray-800">
// // //                       Revenue{" "}
// // //                       {growth >= 0 ? "increased" : "decreased"} by{" "}
// // //                       <span className={growth >= 0 ? "text-green-600" : "text-red-500"}>
// // //                         {Math.abs(growth).toFixed(1)}%
// // //                       </span>{" "}
// // //                       compared to previous period.
// // //                     </div>
// // //                   </div>

// // //                   <div className="bg-gray-50 p-3 rounded-xl">
// // //                     <div className="text-xs text-gray-500 mb-1">Top Products</div>
// // //                     <div className="font-medium text-gray-800">
// // //                       {top3Share ? (
// // //                         <>
// // //                           Top 3 products contribute{" "}
// // //                           <span className="text-indigo-600">~{top3Share}%</span> of total sales.
// // //                         </>
// // //                       ) : (
// // //                         "No product data available for this period."
// // //                       )}
// // //                     </div>
// // //                   </div>

// // //                   <div className="bg-gray-50 p-3 rounded-xl">
// // //                     <div className="text-xs text-gray-500 mb-1">Collections</div>
// // //                     <div className="font-medium text-gray-800">
// // //                       Collections are{" "}
// // //                       <span
// // //                         className={
// // //                           collectionsTrend === "rising"
// // //                             ? "text-green-600"
// // //                             : collectionsTrend === "declining"
// // //                             ? "text-red-500"
// // //                             : "text-orange-500"
// // //                         }
// // //                       >
// // //                         {collectionsTrend}
// // //                       </span>
// // //                       {collectionsTrend === "declining"
// // //                         ? " — monitor payment delays."
// // //                         : collectionsTrend === "rising"
// // //                         ? " — good momentum."
// // //                         : " — no significant change."}
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </Card>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* OUTSTANDING MODAL */}
// // //         {openOutstanding && (
// // //           <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
// // //             <div className="bg-white w-[420px] max-h-[520px] rounded-2xl p-5 shadow-xl flex flex-col">
// // //               <div className="flex justify-between items-center mb-3">
// // //                 <h2 className="text-lg font-bold">Outstanding Customers</h2>
// // //                 <button onClick={() => setOpenOutstanding(false)} className="text-gray-400 hover:text-black">
// // //                   ✕
// // //                 </button>
// // //               </div>

// // //               <input
// // //                 className="w-full border px-3 py-2 rounded mb-3"
// // //                 placeholder="Search customer..."
// // //                 value={search}
// // //                 onChange={(e) => setSearch(e.target.value)}
// // //               />

// // //               <select
// // //                 className="w-full border px-3 py-2 rounded mb-3"
// // //                 value={selectedBeat}
// // //                 onChange={(e) => setSelectedBeat(e.target.value)}
// // //               >
// // //                 {beats.map((b, i) => (
// // //                   <option key={i} value={b}>{b}</option>
// // //                 ))}
// // //               </select>

// // //               <div className="text-sm text-gray-500 mb-2">
// // //                 Total: ₹
// // //                 {outstandingList
// // //                   .reduce((sum, c) => sum + (c.due || 0), 0)
// // //                   .toLocaleString()}
// // //               </div>

// // //               <div className="flex-1 overflow-y-auto">
// // //                 {loadingOutstanding ? (
// // //                   <p className="text-center py-6">Loading...</p>
// // //                 ) : outstandingList.length === 0 ? (
// // //                   <p className="text-gray-500 text-center py-6">No outstanding</p>
// // //                 ) : (
// // //                   outstandingList
// // //                     .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
// // //                     .filter((c) => selectedBeat === "ALL" ? true : (c.beat || "Default") === selectedBeat)
// // //                     .sort((a, b) => b.due - a.due)
// // //                     .map((c) => {
// // //                       const risk = c.due > (c.credit_limit || 0)
// // //                       return (
// // //                         <div
// // //                           key={c.id}
// // //                           className="flex justify-between border-b py-3 px-1 hover:bg-gray-50 rounded cursor-pointer transition"
// // //                         >
// // //                           <div>
// // //                             <div>{c.name}</div>
// // //                             <div className="text-xs text-gray-400">{c.beat || "Unassigned"}</div>
// // //                           </div>
// // //                           <span className={risk ? "text-red-700 font-bold" : "text-red-500"}>
// // //                             ₹{c.due.toLocaleString()}
// // //                           </span>
// // //                         </div>
// // //                       )
// // //                     })
// // //                 )}
// // //               </div>

// // //               <button
// // //                 onClick={() => navigate("/reports/outstanding")}
// // //                 className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded transition"
// // //               >
// // //                 View Full Report →
// // //               </button>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   )
// // // }

// // // // ---------------- SUB COMPONENTS ----------------

// // // function KPI({ title, value, color, onClick }: any) {
// // //   const colors: any = {
// // //     orange: "from-orange-400 to-red-500",
// // //     green: "from-green-400 to-emerald-600",
// // //     red: "from-red-400 to-rose-600",
// // //     yellow: "from-yellow-400 to-amber-500",
// // //     purple: "from-purple-400 to-indigo-600",
// // //   }

// // //   return (
// // //     <motion.div
// // //       whileHover={{ y: -6, scale: 1.03 }}
// // //       whileTap={{ scale: 0.97 }}
// // //       transition={{ type: "spring", stiffness: 200 }}
// // //       onClick={onClick}
// // //       className="cursor-pointer group"
// // //     >
// // //       <div className={`p-5 rounded-2xl text-white bg-gradient-to-r ${colors[color]} shadow-lg hover:shadow-2xl transition`}>
// // //         <div className="flex justify-between items-center">
// // //           <span className="text-sm">{title}</span>
// // //           {title === "Outstanding" && (
// // //             <span className="text-xs opacity-70 group-hover:opacity-100">View →</span>
// // //           )}
// // //         </div>
// // //         <div className="text-2xl font-bold mt-2">
// // //           {title === "Revenue" || title === "Collections" || title === "Outstanding"
// // //             ? `₹${Number(value).toLocaleString()}`
// // //             : title === "Pending"
// // //             ? `${value} Orders`
// // //             : `${value}`}
// // //         </div>
// // //       </div>
// // //     </motion.div>
// // //   )
// // // }

// // // function Insight({ label, value, color }: any) {
// // //   return (
// // //     <motion.div whileHover={{ x: 4 }}>
// // //       <div className="flex justify-between items-center">
// // //         <div className="flex gap-2 items-center">
// // //           <div className={`w-2 h-2 rounded-full ${color}`} />
// // //           <span>{label}</span>
// // //         </div>
// // //         <span className="font-semibold">{value}</span>
// // //       </div>
// // //     </motion.div>
// // //   )
// // // }







// // "use client"

// // import {
// //   useEffect,
// //   useState,
// //   useMemo,
// //   useCallback,
// //   memo,
// //   type FC,
// // } from "react"
// // import { useNavigate } from "react-router-dom"
// // import { api } from "../lib/api"
// // import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
// // import {
// //   AreaChart,
// //   Area,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   ResponsiveContainer,
// //   CartesianGrid,
// //   PieChart,
// //   Pie,
// //   Cell,
// //   BarChart,
// //   Bar,
// //   Line,
// //   Legend,
// //   ReferenceLine,
// // } from "recharts"
// // import { motion } from "framer-motion"

// // // ───────────────────────────────
// // // TYPES
// // // ───────────────────────────────
// // interface Kpis {
// //   revenueToday: number
// //   collectionsToday: number
// //   totalOutstanding: number
// //   pendingDispatch: number
// //   lowStockCount: number
// // }

// // interface Alert {
// //   level: "critical" | "warning" | "info"
// //   message: string
// // }

// // interface TrendPoint {
// //   date: string
// //   revenue: number
// //   collections: number
// // }

// // interface DashboardData {
// //   kpis: Kpis
// //   alerts: Alert[]
// //   trend: TrendPoint[]
// // }

// // interface PaymentSlice {
// //   name: string
// //   value: number
// // }

// // interface ProductContribution {
// //   product: string
// //   sales: number
// //   cumulative: number
// // }

// // interface OutstandingCustomer {
// //   id: string | number
// //   name: string
// //   due: number
// //   beat?: string
// //   credit_limit?: number
// // }

// // type DateRange = { start: string; end: string }

// // // ───────────────────────────────
// // // CONSTANTS
// // // ───────────────────────────────
// // const COLORS = ["#22c55e", "#3b82f6"] as const
// // const POLL_INTERVAL_MS = 30_000
// // const DEFAULT_RANGE_DAYS = 6

// // const KPI_COLORS = {
// //   orange: "from-orange-400 to-red-500",
// //   green: "from-green-400 to-emerald-600",
// //   red: "from-red-400 to-rose-600",
// //   yellow: "from-yellow-400 to-amber-500",
// //   purple: "from-purple-400 to-indigo-600",
// // } as const

// // type KpiColor = keyof typeof KPI_COLORS

// // // ───────────────────────────────
// // // UTILITIES
// // // ───────────────────────────────
// // const toDateStr = (d: Date): string => d.toISOString().split("T")[0]

// // const getPreviousRange = (start: string, end: string): DateRange => {
// //   const s = new Date(start)
// //   const e = new Date(end)
// //   const diff = e.getTime() - s.getTime()
// //   const prevEnd = new Date(s.getTime() - 1)
// //   const prevStart = new Date(prevEnd.getTime() - diff)
// //   return { start: toDateStr(prevStart), end: toDateStr(prevEnd) }
// // }

// // const formatCurrency = (value: number): string =>
// //   `₹${Number(value).toLocaleString("en-IN")}`

// // const calculateGrowth = (current: number, previous: number): number =>
// //   previous === 0 ? 0 : ((current - previous) / previous) * 100

// // // ───────────────────────────────
// // // CUSTOM HOOKS
// // // ───────────────────────────────
// // function useDashboardData(initialRange: DateRange) {
// //   const [data, setData] = useState<DashboardData | null>(null)
// //   const [paymentData, setPaymentData] = useState<PaymentSlice[]>([])
// //   const [productData, setProductData] = useState<ProductContribution[]>([])
// //   const [prevTrend, setPrevTrend] = useState<TrendPoint[]>([])
// //   const [loading, setLoading] = useState(true)
// //   const [error, setError] = useState<string | null>(null)

// //   const fetchControlRoom = useCallback(async () => {
// //     try {
// //       const res = await api.get<DashboardData>("/dashboard/control-room")
// //       setData((prev) => {
// //         if (!prev) return res.data
// //         return {
// //           ...prev,
// //           kpis: res.data.kpis,
// //           alerts: res.data.alerts,
// //         }
// //       })
// //       setError(null)
// //     } catch {
// //       setError("Failed to load dashboard control-room data")
// //     }
// //   }, [])

// //   const fetchTrend = useCallback(async (start: string, end: string) => {
// //     if (!start || !end) return
// //     const prev = getPreviousRange(start, end)
// //     try {
// //       const [currRes, prevRes] = await Promise.all([
// //         api.get<TrendPoint[]>(`/dashboard/revenue-trend?start_date=${start}&end_date=${end}`),
// //         api.get<TrendPoint[]>(`/dashboard/revenue-trend?start_date=${prev.start}&end_date=${prev.end}`),
// //       ])

// //       setData((existing) => {
// //         if (!existing) return existing
// //         if (JSON.stringify(existing.trend) === JSON.stringify(currRes.data)) {
// //           return existing
// //         }
// //         return { ...existing, trend: currRes.data }
// //       })
// //       setPrevTrend(prevRes.data ?? [])
// //     } catch (e) {
// //       console.error("Trend fetch failed", e)
// //     }
// //   }, [])

// //   const fetchPaymentDistribution = useCallback(async (start: string, end: string) => {
// //     if (!start || !end) return
// //     try {
// //       const res = await api.get<PaymentSlice[]>(
// //         `/dashboard/payment-distribution?start_date=${start}&end_date=${end}`
// //       )
// //       setPaymentData(res.data ?? [])
// //     } catch (e) {
// //       console.error("Payment distribution fetch failed", e)
// //       setPaymentData([])
// //     }
// //   }, [])

// //   const fetchProductContribution = useCallback(async (start: string, end: string) => {
// //     if (!start || !end) return
// //     try {
// //       const res = await api.get<ProductContribution[]>("/dashboard/product-contribution", {
// //         params: { start_date: start, end_date: end },
// //       })
// //       setProductData(res.data ?? [])
// //     } catch (e) {
// //       console.error("Product contribution fetch failed", e)
// //       setProductData([])
// //     }
// //   }, [])

// //   const fetchAll = useCallback(
// //     async (start: string, end: string) => {
// //       if (!start || !end) return
// //       setLoading(true)
// //       try {
// //         await Promise.all([
// //           fetchControlRoom(),
// //           fetchTrend(start, end),
// //           fetchPaymentDistribution(start, end),
// //           fetchProductContribution(start, end),
// //         ])
// //       } finally {
// //         setLoading(false)
// //       }
// //     },
// //     [fetchControlRoom, fetchTrend, fetchPaymentDistribution, fetchProductContribution]
// //   )

// //   // Initial load
// //   useEffect(() => {
// //     fetchAll(initialRange.start, initialRange.end)
// //   }, []) // eslint-disable-line react-hooks/exhaustive-deps

// //   // Polling
// //   useEffect(() => {
// //     const id = setInterval(fetchControlRoom, POLL_INTERVAL_MS)
// //     return () => clearInterval(id)
// //   }, [fetchControlRoom])

// //   return {
// //     data,
// //     paymentData,
// //     productData,
// //     prevTrend,
// //     loading,
// //     error,
// //     fetchAll,
// //     refetchControlRoom: fetchControlRoom,
// //   }
// // }

// // function useOutstanding() {
// //   const [open, setOpen] = useState(false)
// //   const [list, setList] = useState<OutstandingCustomer[]>([])
// //   const [loading, setLoading] = useState(false)
// //   const [search, setSearch] = useState("")
// //   const [selectedBeat, setSelectedBeat] = useState("ALL")

// //   const beats = useMemo(
// //     () => ["ALL", ...new Set(list.map((c) => c.beat || "Default"))],
// //     [list]
// //   )

// //   const fetchOutstanding = useCallback(async () => {
// //     setLoading(true)
// //     try {
// //       const res = await api.get<OutstandingCustomer[]>("/dashboard/outstanding")
// //       setList(res.data ?? [])
// //       setOpen(true)
// //     } catch (e) {
// //       console.error(e)
// //     } finally {
// //       setLoading(false)
// //     }
// //   }, [])

// //   const filtered = useMemo(() => {
// //     return list
// //       .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
// //       .filter((c) => (selectedBeat === "ALL" ? true : (c.beat || "Default") === selectedBeat))
// //       .sort((a, b) => b.due - a.due)
// //   }, [list, search, selectedBeat])

// //   const totalDue = useMemo(
// //     () => list.reduce((sum, c) => sum + (c.due || 0), 0),
// //     [list]
// //   )

// //   return {
// //     open,
// //     setOpen,
// //     list: filtered,
// //     loading,
// //     search,
// //     setSearch,
// //     selectedBeat,
// //     setSelectedBeat,
// //     beats,
// //     totalDue,
// //     fetchOutstanding,
// //   }
// // }

// // // ───────────────────────────────
// // // SUB-COMPONENTS
// // // ───────────────────────────────
// // interface KpiProps {
// //   title: string
// //   value: number
// //   color: KpiColor
// //   onClick?: () => void
// //   suffix?: string
// // }

// // const KPI = memo(function KPI({ title, value, color, onClick, suffix }: KpiProps) {
// //   const isCurrency = ["Revenue", "Collections", "Outstanding"].includes(title)

// //   return (
// //     <motion.div
// //       whileHover={{ y: -6, scale: 1.03 }}
// //       whileTap={{ scale: 0.97 }}
// //       transition={{ type: "spring", stiffness: 200 }}
// //       onClick={onClick}
// //       onKeyDown={(e) => {
// //         if (onClick && (e.key === "Enter" || e.key === " ")) {
// //           e.preventDefault()
// //           onClick()
// //         }
// //       }}
// //       role={onClick ? "button" : undefined}
// //       tabIndex={onClick ? 0 : undefined}
// //       aria-label={`${title}: ${isCurrency ? formatCurrency(value) : value}`}
// //       className="cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-2xl"
// //     >
// //       <div
// //         className={`p-5 rounded-2xl text-white bg-gradient-to-r ${KPI_COLORS[color]} shadow-lg hover:shadow-2xl transition`}
// //       >
// //         <div className="flex justify-between items-center">
// //           <span className="text-sm">{title}</span>
// //           {title === "Outstanding" && (
// //             <span className="text-xs opacity-70 group-hover:opacity-100">View →</span>
// //           )}
// //         </div>
// //         <div className="text-2xl font-bold mt-2">
// //           {isCurrency
// //             ? formatCurrency(value)
// //             : title === "Pending"
// //             ? `${value} Orders`
// //             : `${value}${suffix ?? ""}`}
// //         </div>
// //       </div>
// //     </motion.div>
// //   )
// // })

// // interface InsightProps {
// //   label: string
// //   value: string
// //   color: string
// // }

// // const Insight = memo(function Insight({ label, value, color }: InsightProps) {
// //   return (
// //     <motion.div whileHover={{ x: 4 }}>
// //       <div className="flex justify-between items-center">
// //         <div className="flex gap-2 items-center">
// //           <div className={`w-2 h-2 rounded-full ${color}`} aria-hidden />
// //           <span>{label}</span>
// //         </div>
// //         <span className="font-semibold">{value}</span>
// //       </div>
// //     </motion.div>
// //   )
// // })

// // // ───────────────────────────────
// // // MAIN COMPONENT
// // // ───────────────────────────────
// // export default function DashboardPage() {
// //   const navigate = useNavigate()

// //   // Default date range (last 7 days)
// //   const defaultRange = useMemo((): DateRange => {
// //     const today = new Date()
// //     const past = new Date()
// //     past.setDate(today.getDate() - DEFAULT_RANGE_DAYS)
// //     return { start: toDateStr(past), end: toDateStr(today) }
// //   }, [])

// //   const [globalStart, setGlobalStart] = useState(defaultRange.start)
// //   const [globalEnd, setGlobalEnd] = useState(defaultRange.end)

// //   const {
// //     data,
// //     paymentData,
// //     productData,
// //     prevTrend,
// //     loading,
// //     error,
// //     fetchAll,
// //   } = useDashboardData(defaultRange)

// //   const outstanding = useOutstanding()

// //   const [activeIndex, setActiveIndex] = useState(0)

// //   // Sync global filter → refetch
// //   const isFirstMount = useMemo(() => ({ current: true }), [])
// //   useEffect(() => {
// //     if (isFirstMount.current) {
// //       isFirstMount.current = false
// //       return
// //     }
// //     if (globalStart && globalEnd) {
// //       fetchAll(globalStart, globalEnd)
// //     }
// //   }, [globalStart, globalEnd, fetchAll])

// //   // Derived data
// //   const chartData = useMemo(() => data?.trend ?? [], [data?.trend])

// //   const currentTotal = useMemo(
// //     () => chartData.reduce((sum, d) => sum + d.revenue, 0),
// //     [chartData]
// //   )
// //   const prevTotal = useMemo(
// //     () => (prevTrend ?? []).reduce((sum, d) => sum + d.revenue, 0),
// //     [prevTrend]
// //   )
// //   const growth = calculateGrowth(currentTotal, prevTotal)

// //   const top3Share =
// //     productData.length >= 3 ? productData[2]?.cumulative?.toFixed(0) : null

// //   const collectionsTrend = useMemo(() => {
// //     if (chartData.length < 2) return "stable" as const
// //     const first = chartData[0]?.collections ?? 0
// //     const last = chartData[chartData.length - 1]?.collections ?? 0
// //     if (last > first * 1.1) return "rising" as const
// //     if (last < first * 0.9) return "declining" as const
// //     return "stable" as const
// //   }, [chartData])

// //   const cash = paymentData.find((p) => p.name === "Cash")?.value ?? 0
// //   const bank = paymentData.find((p) => p.name === "Bank")?.value ?? 0

// //   const goTo = useCallback((path: string) => navigate(path), [navigate])

// //   // ─── Render guards ───
// //   if (loading && !data) {
// //     return (
// //       <div className="h-screen flex items-center justify-center bg-gray-100">
// //         <div className="flex flex-col items-center gap-3">
// //           <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
// //           <p className="text-gray-500 text-sm">Loading dashboard…</p>
// //         </div>
// //       </div>
// //     )
// //   }

// //   if (error && !data) {
// //     return (
// //       <div className="h-screen flex flex-col items-center justify-center gap-4 bg-gray-100">
// //         <p className="text-red-500 font-medium">{error}</p>
// //         <button
// //           onClick={() => fetchAll(globalStart, globalEnd)}
// //           className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
// //         >
// //           Retry
// //         </button>
// //       </div>
// //     )
// //   }

// //   if (!data) return null

// //   return (
// //     <div className="h-screen bg-gray-100 p-6 overflow-hidden">
// //       <div className="max-w-7xl mx-auto h-full flex flex-col">
// //         {/* HEADER */}
// //         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
// //           <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
// //             <div>
// //               <h1 className="text-3xl font-bold">Distribution Intelligence</h1>
// //               <p className="text-gray-500">Enterprise Command Dashboard</p>
// //             </div>

// //             <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border">
// //               <label className="sr-only" htmlFor="global-start">
// //                 Start date
// //               </label>
// //               <input
// //                 id="global-start"
// //                 type="date"
// //                 value={globalStart}
// //                 onChange={(e) => setGlobalStart(e.target.value)}
// //                 className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// //               />
// //               <label className="sr-only" htmlFor="global-end">
// //                 End date
// //               </label>
// //               <input
// //                 id="global-end"
// //                 type="date"
// //                 value={globalEnd}
// //                 onChange={(e) => setGlobalEnd(e.target.value)}
// //                 className="text-xs border border-gray-200 rounded px-2 py-1 h-8"
// //               />
// //               <button
// //                 onClick={() => fetchAll(globalStart, globalEnd)}
// //                 className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 h-8 rounded transition"
// //               >
// //                 Apply
// //               </button>
// //             </div>
// //           </div>
// //         </motion.div>

// //         {/* KPI ROW */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 mt-4">
// //           <KPI
// //             title="Revenue"
// //             value={data.kpis.revenueToday}
// //             color="orange"
// //             onClick={() => goTo("/orders")}
// //           />
// //           <KPI
// //             title="Collections"
// //             value={data.kpis.collectionsToday}
// //             color="green"
// //             onClick={() => goTo("/payments")}
// //           />
// //           <KPI
// //             title="Outstanding"
// //             value={data.kpis.totalOutstanding}
// //             color="red"
// //             onClick={outstanding.fetchOutstanding}
// //           />
// //           <KPI
// //             title="Pending"
// //             value={data.kpis.pendingDispatch}
// //             color="yellow"
// //             onClick={() => goTo("/orders")}
// //           />
// //           <KPI
// //             title="Low Stock"
// //             value={data.kpis.lowStockCount}
// //             color="purple"
// //             onClick={() => goTo("/products")}
// //           />
// //         </div>

// //         {data.trend?.every((d) => d.revenue === 0) && (
// //           <div className="text-center text-gray-400 py-4">
// //             No revenue in selected period
// //           </div>
// //         )}

// //         {/* MAIN CONTENT */}
// //         <div className="flex-1 overflow-y-auto mt-4 pr-2">
// //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
// //             {/* REVENUE TREND */}
// //             <motion.div
// //               className="lg:col-span-8"
// //               initial={{ opacity: 0, y: 20 }}
// //               animate={{ opacity: 1, y: 0 }}
// //             >
// //               <Card className="rounded-2xl shadow-lg bg-white h-full hover:shadow-2xl transition-all duration-300">
// //                 <CardHeader>
// //                   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
// //                     <div className="flex items-center gap-3">
// //                       <CardTitle>Revenue Trend</CardTitle>
// //                       <div
// //                         className={`text-xs font-bold px-2 py-1 rounded ${
// //                           growth >= 0
// //                             ? "text-green-600 bg-green-100"
// //                             : "text-red-600 bg-red-100"
// //                         }`}
// //                       >
// //                         {growth >= 0 ? "↑" : "↓"} {Math.abs(growth).toFixed(1)}%
// //                       </div>
// //                     </div>
// //                     <div className="text-xs text-gray-400">
// //                       Synced with global filter
// //                     </div>
// //                   </div>
// //                 </CardHeader>
// //                 <CardContent style={{ width: "100%", height: 300 }}>
// //                   <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
// //                     <defs>
// //                       <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
// //                         <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
// //                         <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
// //                       </linearGradient>
// //                     </defs>
// //                   </svg>
// //                   <ResponsiveContainer width="99%" height={300}>
// //                     <AreaChart data={chartData} isAnimationActive={false}>
// //                       <CartesianGrid strokeDasharray="3 3" />
// //                       <XAxis dataKey="date" tickFormatter={(d) => d.slice(5)} />
// //                       <YAxis />
// //                       <Tooltip
// //                         formatter={(value: number, name: string) => [
// //                           formatCurrency(value),
// //                           name === "revenue" ? "Revenue" : "Collections",
// //                         ]}
// //                       />
// //                       <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: "12px" }} />
// //                       <Area
// //                         type="monotone"
// //                         dataKey="revenue"
// //                         stroke="#f97316"
// //                         fill="url(#colorRevenue)"
// //                         fillOpacity={1}
// //                         strokeWidth={3}
// //                         dot={{ r: 2 }}
// //                         activeDot={{ r: 5 }}
// //                         isAnimationActive={false}
// //                         name="Revenue"
// //                       />
// //                       <Line
// //                         type="monotone"
// //                         dataKey="collections"
// //                         stroke="#22c55e"
// //                         strokeWidth={3}
// //                         dot={false}
// //                         isAnimationActive={false}
// //                         name="Collections"
// //                       />
// //                     </AreaChart>
// //                   </ResponsiveContainer>
// //                 </CardContent>
// //               </Card>
// //             </motion.div>

// //             {/* TOP 5 PRODUCTS */}
// //             <div className="lg:col-span-4">
// //               <Card className="rounded-2xl shadow-lg p-5 h-full bg-white hover:shadow-2xl transition">
// //                 <div className="flex justify-between items-center mb-4">
// //                   <h3 className="text-sm font-semibold">Top 5 Products</h3>
// //                   <span className="text-xs text-gray-400">By Revenue</span>
// //                 </div>
// //                 {productData.length === 0 ? (
// //                   <div className="text-gray-400 text-sm text-center py-6">
// //                     No product data
// //                   </div>
// //                 ) : (
// //                   <div className="space-y-3">
// //                     {productData.slice(0, 5).map((item, i) => {
// //                       const max = productData[0]?.sales || 1
// //                       const percent = (item.sales / max) * 100
// //                       return (
// //                         <div key={item.product + i} className="space-y-1">
// //                           <div className="flex justify-between items-center">
// //                             <div className="flex items-center gap-2 w-[65%]">
// //                               <span className="text-xs font-bold text-white bg-indigo-500 px-2 py-0.5 rounded">
// //                                 #{i + 1}
// //                               </span>
// //                               <span className="text-sm font-medium truncate">
// //                                 {item.product}
// //                               </span>
// //                             </div>
// //                             <span className="text-sm font-semibold text-indigo-600">
// //                               {formatCurrency(Math.round(item.sales))}
// //                             </span>
// //                           </div>
// //                           <div className="w-full bg-gray-200 h-1.5 rounded">
// //                             <div
// //                               className="bg-indigo-500 h-1.5 rounded transition-all"
// //                               style={{ width: `${percent}%` }}
// //                             />
// //                           </div>
// //                           <div className="text-[10px] text-gray-400 text-right">
// //                             {item.cumulative?.toFixed(1)}% contribution
// //                           </div>
// //                         </div>
// //                       )
// //                     })}
// //                   </div>
// //                 )}
// //               </Card>
// //             </div>

// //             {/* PRODUCT CONTRIBUTION (PARETO) */}
// //             <motion.div
// //               className="lg:col-span-8"
// //               initial={{ opacity: 0, y: 20 }}
// //               animate={{ opacity: 1, y: 0 }}
// //             >
// //               <Card className="rounded-2xl shadow-lg bg-white hover:shadow-2xl transition-all duration-300">
// //                 <CardHeader>
// //                   <CardTitle className="text-lg font-semibold">
// //                     Product Contribution
// //                     <span className="text-gray-400 ml-1">(Pareto)</span>
// //                   </CardTitle>
// //                 </CardHeader>
// //                 <CardContent className="p-4">
// //                   <div style={{ width: "100%", height: 350 }}>
// //                     <ResponsiveContainer width="100%" height="100%">
// //                       <BarChart data={productData}>
// //                         <CartesianGrid strokeDasharray="3 3" />
// //                         <XAxis
// //                           dataKey="product"
// //                           tick={{ fontSize: 12, fill: "#111", fontWeight: 500 }}
// //                           interval={0}
// //                           angle={-30}
// //                           textAnchor="end"
// //                           height={80}
// //                           tickFormatter={(value: string) =>
// //                             value.length > 10 ? value.slice(0, 10) + "…" : value
// //                           }
// //                         />
// //                         <YAxis yAxisId="left" />
// //                         <YAxis yAxisId="right" orientation="right" />
// //                         <Tooltip
// //                           formatter={(value: number, name: string) => {
// //                             if (name === "sales")
// //                               return [formatCurrency(value), "Sales"]
// //                             if (name === "cumulative")
// //                               return [`${value}%`, "Cumulative %"]
// //                             return [value, name]
// //                           }}
// //                         />
// //                         <Legend
// //                           verticalAlign="top"
// //                           align="right"
// //                           wrapperStyle={{ fontSize: "12px", paddingBottom: "10px" }}
// //                         />
// //                         <ReferenceLine
// //                           yAxisId="right"
// //                           y={80}
// //                           stroke="green"
// //                           strokeDasharray="5 5"
// //                           label="80% Pareto"
// //                         />
// //                         <Bar yAxisId="left" dataKey="sales" fill="#3b82f6" name="Sales" />
// //                         <Line
// //                           yAxisId="right"
// //                           type="monotone"
// //                           dataKey="cumulative"
// //                           stroke="#ef4444"
// //                           strokeWidth={3}
// //                           name="Cumulative %"
// //                         />
// //                       </BarChart>
// //                     </ResponsiveContainer>
// //                   </div>
// //                   {productData.length === 0 && (
// //                     <div className="text-center text-gray-400 mt-4">
// //                       No product data
// //                     </div>
// //                   )}
// //                 </CardContent>
// //               </Card>
// //             </motion.div>

// //             {/* RIGHT PANEL */}
// //             <div className="lg:col-span-4 flex flex-col gap-4">
// //               <motion.div
// //                 whileHover={{ y: -6 }}
// //                 transition={{ type: "spring", stiffness: 200 }}
// //               >
// //                 <Card className="rounded-2xl shadow-lg bg-white p-4 flex flex-col h-full min-h-[340px]">
// //                   <CardTitle className="text-base mb-2">
// //                     Payment Distribution
// //                   </CardTitle>
// //                   <div className="flex-1 flex items-center justify-center relative h-[260px] mt-2">
// //                     <ResponsiveContainer width="100%" height="100%">
// //                       <PieChart>
// //                         <Pie
// //                           data={paymentData}
// //                           dataKey="value"
// //                           innerRadius={60}
// //                           outerRadius={90}
// //                           onMouseEnter={(_, i) => setActiveIndex(i)}
// //                         >
// //                           {paymentData.map((_, i) => (
// //                             <Cell key={i} fill={COLORS[i % COLORS.length]} />
// //                           ))}
// //                         </Pie>
// //                         <Legend
// //                           verticalAlign="bottom"
// //                           height={36}
// //                           formatter={(value) => (
// //                             <span style={{ fontSize: "12px" }}>{value}</span>
// //                           )}
// //                         />
// //                         <Tooltip
// //                           formatter={(value: number, name: string) => {
// //                             const total = paymentData.reduce(
// //                               (sum, item) => sum + item.value,
// //                               0
// //                             )
// //                             const percent =
// //                               total > 0
// //                                 ? ((value / total) * 100).toFixed(1)
// //                                 : "0"
// //                             return [`${percent}%`, name]
// //                           }}
// //                         />
// //                       </PieChart>
// //                     </ResponsiveContainer>
// //                     <div className="absolute text-center pointer-events-none">
// //                       <div className="text-xl font-semibold text-gray-800">
// //                         {formatCurrency(paymentData[activeIndex]?.value || 0)}
// //                       </div>
// //                       <div className="text-xs text-gray-500">
// //                         {paymentData[activeIndex]?.name || "Select"}
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </Card>
// //               </motion.div>

// //               <motion.div whileHover={{ y: -4 }}>
// //                 <Card className="rounded-2xl shadow-lg bg-white p-5 space-y-4 hover:shadow-2xl transition-all duration-300">
// //                   <Insight
// //                     label="Cash Payments"
// //                     value={formatCurrency(cash)}
// //                     color="bg-green-500"
// //                   />
// //                   <Insight
// //                     label="Bank Payments"
// //                     value={formatCurrency(bank)}
// //                     color="bg-blue-500"
// //                   />
// //                   <Insight
// //                     label="Pending Orders"
// //                     value={`${data.kpis.pendingDispatch} Orders`}
// //                     color="bg-yellow-500"
// //                   />
// //                   <Insight
// //                     label="Low Stock"
// //                     value={`${data.kpis.lowStockCount} Products`}
// //                     color="bg-red-500"
// //                   />
// //                 </Card>
// //               </motion.div>
// //             </div>

// //             {/* ALERTS */}
// //             <div className="lg:col-span-12">
// //               <Card className="rounded-2xl shadow-lg bg-white p-5">
// //                 <CardHeader>
// //                   <div className="flex justify-between items-center">
// //                     <CardTitle className="text-lg font-semibold">
// //                       🚨 Live Alerts
// //                     </CardTitle>
// //                     <span className="text-xs text-gray-400">
// //                       {data.alerts?.length || 0} Active
// //                     </span>
// //                   </div>
// //                 </CardHeader>
// //                 <CardContent className="overflow-hidden">
// //                   <div className="relative w-full overflow-hidden">
// //                     <motion.div
// //                       className="flex gap-4"
// //                       animate={{ x: ["0%", "-50%"] }}
// //                       transition={{
// //                         repeat: Infinity,
// //                         duration: 18,
// //                         ease: "linear",
// //                       }}
// //                       whileHover={{ animationPlayState: "paused" }}
// //                     >
// //                       {[...(data.alerts || []), ...(data.alerts || [])].map(
// //                         (alert, i) => (
// //                           <div
// //                             key={`${alert.level}-${i}`}
// //                             className={`w-[260px] flex-shrink-0 rounded-xl p-4 cursor-pointer transition-all duration-300 
// //                               hover:scale-105 hover:shadow-xl border-l-4
// //                               ${
// //                                 alert.level === "critical"
// //                                   ? "bg-gradient-to-r from-red-50 to-white border-red-500"
// //                                   : ""
// //                               }
// //                               ${
// //                                 alert.level === "warning"
// //                                   ? "bg-gradient-to-r from-yellow-50 to-white border-yellow-500"
// //                                   : ""
// //                               }
// //                               ${
// //                                 alert.level === "info"
// //                                   ? "bg-gradient-to-r from-blue-50 to-white border-blue-500"
// //                                   : ""
// //                               }`}
// //                           >
// //                             <div className="flex items-start gap-3">
// //                               <div className="text-lg" aria-hidden>
// //                                 {alert.level === "critical" && "🚨"}
// //                                 {alert.level === "warning" && "⚠️"}
// //                                 {alert.level === "info" && "ℹ️"}
// //                               </div>
// //                               <div>
// //                                 <div className="text-xs font-bold uppercase tracking-wide">
// //                                   {alert.level}
// //                                 </div>
// //                                 <div className="text-sm text-gray-700 leading-snug">
// //                                   {alert.message}
// //                                 </div>
// //                                 <div className="text-[10px] text-indigo-500 mt-1">
// //                                   Click for details →
// //                                 </div>
// //                               </div>
// //                             </div>
// //                           </div>
// //                         )
// //                       )}
// //                     </motion.div>
// //                   </div>
// //                 </CardContent>
// //               </Card>
// //             </div>
// //           </div>

// //           {/* AI SUMMARY */}
// //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">
// //             <div className="lg:col-span-12">
// //               <Card className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 hover:shadow-md transition">
// //                 <div className="flex justify-between items-center mb-3">
// //                   <h3 className="text-sm font-semibold text-gray-800">
// //                     🤖 AI Business Insights
// //                   </h3>
// //                   <span className="text-xs text-gray-400">Auto-generated</span>
// //                 </div>
// //                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
// //                   <div className="bg-gray-50 p-3 rounded-xl">
// //                     <div className="text-xs text-gray-500 mb-1">Revenue Trend</div>
// //                     <div className="font-medium text-gray-800">
// //                       Revenue{" "}
// //                       {growth >= 0 ? "increased" : "decreased"} by{" "}
// //                       <span
// //                         className={
// //                           growth >= 0 ? "text-green-600" : "text-red-500"
// //                         }
// //                       >
// //                         {Math.abs(growth).toFixed(1)}%
// //                       </span>{" "}
// //                       compared to previous period.
// //                     </div>
// //                   </div>

// //                   <div className="bg-gray-50 p-3 rounded-xl">
// //                     <div className="text-xs text-gray-500 mb-1">Top Products</div>
// //                     <div className="font-medium text-gray-800">
// //                       {top3Share ? (
// //                         <>
// //                           Top 3 products contribute{" "}
// //                           <span className="text-indigo-600">~{top3Share}%</span>{" "}
// //                           of total sales.
// //                         </>
// //                       ) : (
// //                         "No product data available for this period."
// //                       )}
// //                     </div>
// //                   </div>

// //                   <div className="bg-gray-50 p-3 rounded-xl">
// //                     <div className="text-xs text-gray-500 mb-1">Collections</div>
// //                     <div className="font-medium text-gray-800">
// //                       Collections are{" "}
// //                       <span
// //                         className={
// //                           collectionsTrend === "rising"
// //                             ? "text-green-600"
// //                             : collectionsTrend === "declining"
// //                             ? "text-red-500"
// //                             : "text-orange-500"
// //                         }
// //                       >
// //                         {collectionsTrend}
// //                       </span>
// //                       {collectionsTrend === "declining"
// //                         ? " — monitor payment delays."
// //                         : collectionsTrend === "rising"
// //                         ? " — good momentum."
// //                         : " — no significant change."}
// //                     </div>
// //                   </div>
// //                 </div>
// //               </Card>
// //             </div>
// //           </div>
// //         </div>

// //         {/* OUTSTANDING MODAL */}
// //         {outstanding.open && (
// //           <div
// //             className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
// //             role="dialog"
// //             aria-modal="true"
// //             aria-labelledby="outstanding-title"
// //           >
// //             <div className="bg-white w-[420px] max-h-[520px] rounded-2xl p-5 shadow-xl flex flex-col">
// //               <div className="flex justify-between items-center mb-3">
// //                 <h2 id="outstanding-title" className="text-lg font-bold">
// //                   Outstanding Customers
// //                 </h2>
// //                 <button
// //                   onClick={() => outstanding.setOpen(false)}
// //                   className="text-gray-400 hover:text-black p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
// //                   aria-label="Close outstanding modal"
// //                 >
// //                   ✕
// //                 </button>
// //               </div>

// //               <input
// //                 className="w-full border px-3 py-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// //                 placeholder="Search customer..."
// //                 value={outstanding.search}
// //                 onChange={(e) => outstanding.setSearch(e.target.value)}
// //                 aria-label="Search customers"
// //               />

// //               <select
// //                 className="w-full border px-3 py-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// //                 value={outstanding.selectedBeat}
// //                 onChange={(e) => outstanding.setSelectedBeat(e.target.value)}
// //                 aria-label="Filter by beat"
// //               >
// //                 {outstanding.beats.map((b) => (
// //                   <option key={b} value={b}>
// //                     {b}
// //                   </option>
// //                 ))}
// //               </select>

// //               <div className="text-sm text-gray-500 mb-2">
// //                 Total: {formatCurrency(outstanding.totalDue)}
// //               </div>

// //               <div className="flex-1 overflow-y-auto">
// //                 {outstanding.loading ? (
// //                   <p className="text-center py-6">Loading...</p>
// //                 ) : outstanding.list.length === 0 ? (
// //                   <p className="text-gray-500 text-center py-6">
// //                     No outstanding
// //                   </p>
// //                 ) : (
// //                   outstanding.list.map((c) => {
// //                     const risk = c.due > (c.credit_limit || 0)
// //                     return (
// //                       <div
// //                         key={c.id}
// //                         className="flex justify-between border-b py-3 px-1 hover:bg-gray-50 rounded cursor-pointer transition"
// //                       >
// //                         <div>
// //                           <div>{c.name}</div>
// //                           <div className="text-xs text-gray-400">
// //                             {c.beat || "Unassigned"}
// //                           </div>
// //                         </div>
// //                         <span
// //                           className={
// //                             risk ? "text-red-700 font-bold" : "text-red-500"
// //                           }
// //                         >
// //                           {formatCurrency(c.due)}
// //                         </span>
// //                       </div>
// //                     )
// //                   })
// //                 )}
// //               </div>

// //               <button
// //                 onClick={() => navigate("/reports/outstanding")}
// //                 className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500"
// //               >
// //                 View Full Report →
// //               </button>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   )
// // }













// // "use client"

// // import {
// //   useState,
// //   useMemo,
// //   useCallback,
// //   memo,
// //   type FC,
// // } from "react"
// // import { useNavigate } from "react-router-dom"
// // import {
// //   AreaChart,
// //   Area,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   ResponsiveContainer,
// //   CartesianGrid,
// //   PieChart,
// //   Pie,
// //   Cell,
// //   BarChart,
// //   Bar,
// //   Line,
// //   Legend,
// //   ReferenceLine,
// //   RadialBarChart,
// //   RadialBar,
// // } from "recharts"
// // import { motion, AnimatePresence } from "framer-motion"
// // import {
// //   TrendingUp,
// //   TrendingDown,
// //   Users,
// //   Package,
// //   AlertTriangle,
// //   DollarSign,
// //   CreditCard,
// //   ShoppingCart,
// //   Activity,
// //   Target,
// //   Zap,
// //   ChevronRight,
// //   Search,
// //   X,
// //   Filter,
// //   Calendar,
// //   ArrowUpRight,
// //   ArrowDownRight,
// // } from "lucide-react"

// // // ─────────────────────────────────────────────
// // // TYPES
// // // ─────────────────────────────────────────────
// // interface TrendPoint {
// //   date: string
// //   revenue: number
// //   collections: number
// // }

// // interface PaymentSlice {
// //   name: string
// //   value: number
// // }

// // interface ProductItem {
// //   product: string
// //   sales: number
// //   cumulative: number
// // }

// // interface AlertItem {
// //   id: string
// //   level: "critical" | "warning" | "info"
// //   message: string
// //   time: string
// // }

// // interface ActivityItem {
// //   id: string
// //   user: string
// //   action: string
// //   time: string
// //   type: "order" | "payment" | "stock" | "alert"
// // }

// // interface GoalItem {
// //   name: string
// //   value: number
// //   target: number
// //   color: string
// // }

// // // ─────────────────────────────────────────────
// // // MOCK DATA (replace with real API later)
// // // ─────────────────────────────────────────────
// // const MOCK_TREND: TrendPoint[] = [
// //   { date: "2026-08-11", revenue: 124000, collections: 98000 },
// //   { date: "2026-08-12", revenue: 142000, collections: 112000 },
// //   { date: "2026-08-13", revenue: 118000, collections: 105000 },
// //   { date: "2026-08-14", revenue: 156000, collections: 134000 },
// //   { date: "2026-08-15", revenue: 168000, collections: 149000 },
// //   { date: "2026-08-16", revenue: 152000, collections: 141000 },
// //   { date: "2026-08-17", revenue: 179000, collections: 162000 },
// // ]

// // const MOCK_PAYMENT: PaymentSlice[] = [
// //   { name: "Cash", value: 420000 },
// //   { name: "Bank", value: 680000 },
// //   { name: "UPI", value: 310000 },
// //   { name: "Credit", value: 190000 },
// // ]

// // const MOCK_PRODUCTS: ProductItem[] = [
// //   { product: "Premium Rice 25kg", sales: 285000, cumulative: 28.5 },
// //   { product: "Sunflower Oil 15L", sales: 210000, cumulative: 49.5 },
// //   { product: "Wheat Flour 50kg", sales: 168000, cumulative: 66.3 },
// //   { product: "Sugar 1kg Pack", sales: 124000, cumulative: 78.7 },
// //   { product: "Toor Dal 30kg", sales: 98000, cumulative: 88.5 },
// //   { product: "Others", sales: 115000, cumulative: 100 },
// // ]

// // const MOCK_ALERTS: AlertItem[] = [
// //   { id: "1", level: "critical", message: "Low stock: Premium Rice 25kg (12 units left)", time: "2m ago" },
// //   { id: "2", level: "warning", message: "3 orders pending dispatch > 4 hours", time: "12m ago" },
// //   { id: "3", level: "info", message: "New bulk order received from Metro Wholesale", time: "28m ago" },
// //   { id: "4", level: "critical", message: "Outstanding > credit limit: Sharma Traders", time: "45m ago" },
// //   { id: "5", level: "warning", message: "Payment delay: 2 invoices overdue by 7 days", time: "1h ago" },
// // ]

// // const MOCK_ACTIVITY: ActivityItem[] = [
// //   { id: "1", user: "Rahul K.", action: "Collected ₹48,500 from City Mart", time: "4 min ago", type: "payment" },
// //   { id: "2", user: "System", action: "Auto-generated invoice #INV-8821", time: "12 min ago", type: "order" },
// //   { id: "3", user: "Priya S.", action: "Marked 3 products as low stock", time: "25 min ago", type: "stock" },
// //   { id: "4", user: "Amit R.", action: "Dispatched order #ORD-4412", time: "41 min ago", type: "order" },
// //   { id: "5", user: "System", action: "Critical alert triggered for Sharma Traders", time: "1h ago", type: "alert" },
// // ]

// // const MOCK_GOALS: GoalItem[] = [
// //   { name: "Monthly Revenue", value: 78, target: 100, color: "#4f46e5" },
// //   { name: "Collections", value: 64, target: 100, color: "#10b981" },
// //   { name: "New Customers", value: 42, target: 100, color: "#f59e0b" },
// // ]

// // const FUNNEL_DATA = [
// //   { name: "Leads", value: 1240, fill: "#6366f1" },
// //   { name: "Qualified", value: 860, fill: "#818cf8" },
// //   { name: "Orders", value: 420, fill: "#a5b4fc" },
// //   { name: "Delivered", value: 385, fill: "#c7d2fe" },
// // ]

// // const TEAM_DATA = [
// //   { name: "Rahul K.", sales: 186000, target: 200000 },
// //   { name: "Priya S.", sales: 172000, target: 180000 },
// //   { name: "Amit R.", sales: 154000, target: 160000 },
// //   { name: "Neha M.", sales: 138000, target: 150000 },
// // ]

// // // ─────────────────────────────────────────────
// // // UTILS
// // // ─────────────────────────────────────────────
// // const formatCurrency = (v: number) =>
// //   `₹${Number(v).toLocaleString("en-IN")}`

// // const formatCompact = (v: number) => {
// //   if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`
// //   if (v >= 1000) return `₹${(v / 1000).toFixed(1)}K`
// //   return `₹${v}`
// // }

// // // ─────────────────────────────────────────────
// // // SUB COMPONENTS
// // // ─────────────────────────────────────────────
// // const KPICard = memo(function KPICard({
// //   title,
// //   value,
// //   change,
// //   icon: Icon,
// //   trend,
// //   sparkData,
// //   onClick,
// // }: {
// //   title: string
// //   value: string
// //   change: number
// //   icon: any
// //   trend: "up" | "down"
// //   sparkData?: number[]
// //   onClick?: () => void
// // }) {
// //   return (
// //     <motion.div
// //       whileHover={{ y: -4, scale: 1.02 }}
// //       whileTap={{ scale: 0.98 }}
// //       onClick={onClick}
// //       className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
// //     >
// //       <div className="flex items-start justify-between">
// //         <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
// //           <Icon size={20} />
// //         </div>
// //         <div
// //           className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
// //             trend === "up"
// //               ? "bg-emerald-50 text-emerald-600"
// //               : "bg-rose-50 text-rose-600"
// //           }`}
// //         >
// //           {trend === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
// //           {Math.abs(change)}%
// //         </div>
// //       </div>

// //       <div className="mt-4">
// //         <p className="text-sm text-gray-500 font-medium">{title}</p>
// //         <p className="text-2xl font-bold text-gray-900 mt-1 tracking-tight">{value}</p>
// //       </div>

// //       {sparkData && (
// //         <div className="mt-3 h-10">
// //           <ResponsiveContainer width="100%" height="100%">
// //             <AreaChart data={sparkData.map((v, i) => ({ v, i }))}>
// //               <Area
// //                 type="monotone"
// //                 dataKey="v"
// //                 stroke="#4f46e5"
// //                 fill="#4f46e5"
// //                 fillOpacity={0.1}
// //                 strokeWidth={2}
// //                 isAnimationActive={false}
// //               />
// //             </AreaChart>
// //           </ResponsiveContainer>
// //         </div>
// //       )}
// //     </motion.div>
// //   )
// // })

// // const SectionCard = memo(function SectionCard({
// //   title,
// //   subtitle,
// //   action,
// //   children,
// //   className = "",
// // }: {
// //   title: string
// //   subtitle?: string
// //   action?: React.ReactNode
// //   children: React.ReactNode
// //   className?: string
// // }) {
// //   return (
// //     <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}>
// //       <div className="flex items-center justify-between px-5 pt-5 pb-3">
// //         <div>
// //           <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
// //           {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
// //         </div>
// //         {action}
// //       </div>
// //       <div className="px-5 pb-5">{children}</div>
// //     </div>
// //   )
// // })

// // // ─────────────────────────────────────────────
// // // MAIN DASHBOARD
// // // ─────────────────────────────────────────────
// // export default function AdvancedDashboard() {
// //   const navigate = useNavigate()
// //   const [globalStart, setGlobalStart] = useState("2026-08-11")
// //   const [globalEnd, setGlobalEnd] = useState("2026-08-17")
// //   const [activePieIndex, setActivePieIndex] = useState(0)
// //   const [openOutstanding, setOpenOutstanding] = useState(false)
// //   const [search, setSearch] = useState("")

// //   // Derived
// //   const totalRevenue = MOCK_TREND.reduce((s, d) => s + d.revenue, 0)
// //   const totalCollections = MOCK_TREND.reduce((s, d) => s + d.collections, 0)
// //   const growth = 12.4

// //   const cash = MOCK_PAYMENT.find((p) => p.name === "Cash")?.value || 0
// //   const bank = MOCK_PAYMENT.find((p) => p.name === "Bank")?.value || 0

// //   const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444"]

// //   return (
// //     <div className="min-h-screen bg-gray-50/80">
// //       {/* ─── TOP BAR ─── */}
// //       <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100">
// //         <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
// //           <div className="flex items-center gap-3">
// //             <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">
// //               D
// //             </div>
// //             <div>
// //               <h1 className="text-lg font-bold text-gray-900 tracking-tight">
// //                 Distribution Intelligence
// //               </h1>
// //               <p className="text-[11px] text-gray-400 -mt-0.5">Enterprise Command Center</p>
// //             </div>
// //           </div>

// //           <div className="flex items-center gap-3">
// //             <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5">
// //               <Calendar size={14} className="text-gray-400" />
// //               <input
// //                 type="date"
// //                 value={globalStart}
// //                 onChange={(e) => setGlobalStart(e.target.value)}
// //                 className="text-xs bg-transparent outline-none text-gray-700"
// //               />
// //               <span className="text-gray-300">→</span>
// //               <input
// //                 type="date"
// //                 value={globalEnd}
// //                 onChange={(e) => setGlobalEnd(e.target.value)}
// //                 className="text-xs bg-transparent outline-none text-gray-700"
// //               />
// //               <button className="ml-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1 rounded-lg transition">
// //                 Apply
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </header>

// //       <main className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
// //         {/* ─── KPI ROW ─── */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
// //           <KPICard
// //             title="Revenue Today"
// //             value={formatCompact(179000)}
// //             change={8.2}
// //             trend="up"
// //             icon={DollarSign}
// //             sparkData={[42, 58, 51, 67, 72, 68, 89]}
// //             onClick={() => navigate("/orders")}
// //           />
// //           <KPICard
// //             title="Collections"
// //             value={formatCompact(162000)}
// //             change={6.1}
// //             trend="up"
// //             icon={CreditCard}
// //             sparkData={[38, 45, 52, 48, 61, 70, 81]}
// //           />
// //           <KPICard
// //             title="Outstanding"
// //             value={formatCompact(4.2e6)}
// //             change={2.4}
// //             trend="down"
// //             icon={AlertTriangle}
// //             onClick={() => setOpenOutstanding(true)}
// //           />
// //           <KPICard
// //             title="Pending Orders"
// //             value="47"
// //             change={3.1}
// //             trend="down"
// //             icon={ShoppingCart}
// //           />
// //           <KPICard
// //             title="Low Stock SKUs"
// //             value="12"
// //             change={15}
// //             trend="up"
// //             icon={Package}
// //           />
// //           <KPICard
// //             title="Active Customers"
// //             value="1,284"
// //             change={4.7}
// //             trend="up"
// //             icon={Users}
// //           />
// //         </div>

// //         {/* ─── MAIN GRID ─── */}
// //         <div className="grid grid-cols-12 gap-5">
// //           {/* Revenue Trend - 8 cols */}
// //           <div className="col-span-12 xl:col-span-8">
// //             <SectionCard
// //               title="Revenue & Collections Trend"
// //               subtitle="Last 7 days • Compared to previous period"
// //               action={
// //                 <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
// //                   <TrendingUp size={12} />
// //                   +{growth}%
// //                 </div>
// //               }
// //             >
// //               <div className="h-[300px]">
// //                 <ResponsiveContainer width="100%" height="100%">
// //                   <AreaChart data={MOCK_TREND}>
// //                     <defs>
// //                       <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
// //                         <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.25} />
// //                         <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
// //                       </linearGradient>
// //                     </defs>
// //                     <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
// //                     <XAxis
// //                       dataKey="date"
// //                       tickFormatter={(d) => d.slice(5)}
// //                       tick={{ fontSize: 11, fill: "#94a3b8" }}
// //                       axisLine={false}
// //                       tickLine={false}
// //                     />
// //                     <YAxis
// //                       tickFormatter={(v) => `${v / 1000}k`}
// //                       tick={{ fontSize: 11, fill: "#94a3b8" }}
// //                       axisLine={false}
// //                       tickLine={false}
// //                     />
// //                     <Tooltip
// //                       contentStyle={{
// //                         borderRadius: 12,
// //                         border: "1px solid #e2e8f0",
// //                         boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.05)",
// //                       }}
// //                       formatter={(v: number, name: string) => [
// //                         formatCurrency(v),
// //                         name === "revenue" ? "Revenue" : "Collections",
// //                       ]}
// //                     />
// //                     <Legend verticalAlign="top" height={30} iconType="circle" />
// //                     <Area
// //                       type="monotone"
// //                       dataKey="revenue"
// //                       stroke="#4f46e5"
// //                       fill="url(#revGrad)"
// //                       strokeWidth={2.5}
// //                       name="Revenue"
// //                     />
// //                     <Line
// //                       type="monotone"
// //                       dataKey="collections"
// //                       stroke="#10b981"
// //                       strokeWidth={2.5}
// //                       dot={false}
// //                       name="Collections"
// //                     />
// //                   </AreaChart>
// //                 </ResponsiveContainer>
// //               </div>
// //             </SectionCard>
// //           </div>

// //           {/* Payment Distribution */}
// //           <div className="col-span-12 xl:col-span-4">
// //             <SectionCard title="Payment Distribution" subtitle="By method">
// //               <div className="relative h-[260px]">
// //                 <ResponsiveContainer width="100%" height="100%">
// //                   <PieChart>
// //                     <Pie
// //                       data={MOCK_PAYMENT}
// //                       dataKey="value"
// //                       innerRadius={70}
// //                       outerRadius={95}
// //                       paddingAngle={3}
// //                       onMouseEnter={(_, i) => setActivePieIndex(i)}
// //                     >
// //                       {MOCK_PAYMENT.map((_, i) => (
// //                         <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
// //                       ))}
// //                     </Pie>
// //                     <Tooltip
// //                       formatter={(v: number) => formatCurrency(v)}
// //                       contentStyle={{ borderRadius: 10 }}
// //                     />
// //                   </PieChart>
// //                 </ResponsiveContainer>
// //                 <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
// //                   <p className="text-2xl font-bold text-gray-900">
// //                     {formatCompact(MOCK_PAYMENT[activePieIndex]?.value || 0)}
// //                   </p>
// //                   <p className="text-xs text-gray-400 mt-0.5">
// //                     {MOCK_PAYMENT[activePieIndex]?.name || "Select"}
// //                   </p>
// //                 </div>
// //               </div>
// //               <div className="grid grid-cols-2 gap-2 mt-2">
// //                 {MOCK_PAYMENT.map((p, i) => (
// //                   <div key={p.name} className="flex items-center gap-2 text-xs">
// //                     <div
// //                       className="w-2.5 h-2.5 rounded-full"
// //                       style={{ backgroundColor: COLORS[i] }}
// //                     />
// //                     <span className="text-gray-600">{p.name}</span>
// //                     <span className="ml-auto font-medium text-gray-900">
// //                       {((p.value / MOCK_PAYMENT.reduce((s, x) => s + x.value, 0)) * 100).toFixed(0)}%
// //                     </span>
// //                   </div>
// //                 ))}
// //               </div>
// //             </SectionCard>
// //           </div>

// //           {/* Pareto */}
// //           <div className="col-span-12 xl:col-span-8">
// //             <SectionCard
// //               title="Product Contribution (Pareto)"
// //               subtitle="80/20 analysis • Sorted by revenue"
// //             >
// //               <div className="h-[320px]">
// //                 <ResponsiveContainer width="100%" height="100%">
// //                   <BarChart data={MOCK_PRODUCTS} margin={{ bottom: 40 }}>
// //                     <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
// //                     <XAxis
// //                       dataKey="product"
// //                       tick={{ fontSize: 10, fill: "#64748b" }}
// //                       angle={-25}
// //                       textAnchor="end"
// //                       height={60}
// //                       interval={0}
// //                       tickFormatter={(v) => (v.length > 12 ? v.slice(0, 12) + "…" : v)}
// //                     />
// //                     <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#94a3b8" }} />
// //                     <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#94a3b8" }} />
// //                     <Tooltip
// //                       formatter={(v: number, name: string) =>
// //                         name === "sales" ? [formatCurrency(v), "Sales"] : [`${v}%`, "Cumulative"]
// //                       }
// //                     />
// //                     <Legend />
// //                     <ReferenceLine yAxisId="right" y={80} stroke="#10b981" strokeDasharray="4 4" label={{ value: "80%", position: "insideTopRight", fill: "#10b981", fontSize: 11 }} />
// //                     <Bar yAxisId="left" dataKey="sales" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Sales" />
// //                     <Line
// //                       yAxisId="right"
// //                       type="monotone"
// //                       dataKey="cumulative"
// //                       stroke="#ef4444"
// //                       strokeWidth={2.5}
// //                       name="Cumulative %"
// //                       dot={{ r: 3 }}
// //                     />
// //                   </BarChart>
// //                 </ResponsiveContainer>
// //               </div>
// //             </SectionCard>
// //           </div>

// //           {/* Top Products + Goals */}
// //           <div className="col-span-12 xl:col-span-4 space-y-5">
// //             <SectionCard title="Top Products" subtitle="By revenue contribution">
// //               <div className="space-y-3.5">
// //                 {MOCK_PRODUCTS.slice(0, 5).map((item, i) => {
// //                   const max = MOCK_PRODUCTS[0].sales
// //                   const pct = (item.sales / max) * 100
// //                   return (
// //                     <div key={item.product}>
// //                       <div className="flex justify-between text-sm mb-1">
// //                         <div className="flex items-center gap-2 truncate">
// //                           <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded">
// //                             #{i + 1}
// //                           </span>
// //                           <span className="font-medium text-gray-800 truncate">{item.product}</span>
// //                         </div>
// //                         <span className="font-semibold text-indigo-600 whitespace-nowrap ml-2">
// //                           {formatCompact(item.sales)}
// //                         </span>
// //                       </div>
// //                       <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
// //                         <motion.div
// //                           initial={{ width: 0 }}
// //                           animate={{ width: `${pct}%` }}
// //                           transition={{ duration: 0.8, delay: i * 0.1 }}
// //                           className="h-full bg-indigo-600 rounded-full"
// //                         />
// //                       </div>
// //                       <p className="text-[10px] text-gray-400 text-right mt-0.5">
// //                         {item.cumulative.toFixed(1)}% cumulative
// //                       </p>
// //                     </div>
// //                   )
// //                 })}
// //               </div>
// //             </SectionCard>

// //             <SectionCard title="Goal Progress" subtitle="This month">
// //               <div className="space-y-4">
// //                 {MOCK_GOALS.map((g) => (
// //                   <div key={g.name}>
// //                     <div className="flex justify-between text-sm mb-1.5">
// //                       <span className="text-gray-600">{g.name}</span>
// //                       <span className="font-semibold text-gray-900">{g.value}%</span>
// //                     </div>
// //                     <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
// //                       <motion.div
// //                         initial={{ width: 0 }}
// //                         animate={{ width: `${g.value}%` }}
// //                         transition={{ duration: 1 }}
// //                         className="h-full rounded-full"
// //                         style={{ backgroundColor: g.color }}
// //                       />
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             </SectionCard>
// //           </div>

// //           {/* Live Alerts */}
// //           <div className="col-span-12">
// //             <SectionCard
// //               title="Live Alerts"
// //               subtitle={`${MOCK_ALERTS.length} active`}
// //               action={
// //                 <button className="text-xs text-indigo-600 font-medium hover:underline">
// //                   View all
// //                 </button>
// //               }
// //             >
// //               <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-thin">
// //                 {MOCK_ALERTS.map((alert) => (
// //                   <motion.div
// //                     key={alert.id}
// //                     whileHover={{ scale: 1.02 }}
// //                     className={`min-w-[280px] flex-shrink-0 rounded-xl p-4 border-l-4 ${
// //                       alert.level === "critical"
// //                         ? "bg-rose-50 border-rose-500"
// //                         : alert.level === "warning"
// //                         ? "bg-amber-50 border-amber-500"
// //                         : "bg-sky-50 border-sky-500"
// //                     }`}
// //                   >
// //                     <div className="flex items-start gap-3">
// //                       <div className="mt-0.5">
// //                         {alert.level === "critical" && <AlertTriangle size={16} className="text-rose-600" />}
// //                         {alert.level === "warning" && <Zap size={16} className="text-amber-600" />}
// //                         {alert.level === "info" && <Activity size={16} className="text-sky-600" />}
// //                       </div>
// //                       <div>
// //                         <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
// //                           {alert.level}
// //                         </p>
// //                         <p className="text-sm text-gray-800 mt-0.5 leading-snug">{alert.message}</p>
// //                         <p className="text-[10px] text-gray-400 mt-1.5">{alert.time}</p>
// //                       </div>
// //                     </div>
// //                   </motion.div>
// //                 ))}
// //               </div>
// //             </SectionCard>
// //           </div>

// //           {/* Activity + Funnel + Team */}
// //           <div className="col-span-12 lg:col-span-4">
// //             <SectionCard title="Recent Activity" subtitle="Real-time feed">
// //               <div className="space-y-4 max-h-[320px] overflow-y-auto pr-1">
// //                 {MOCK_ACTIVITY.map((item) => (
// //                   <div key={item.id} className="flex gap-3">
// //                     <div
// //                       className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${
// //                         item.type === "payment"
// //                           ? "bg-emerald-500"
// //                           : item.type === "order"
// //                           ? "bg-indigo-500"
// //                           : item.type === "stock"
// //                           ? "bg-amber-500"
// //                           : "bg-rose-500"
// //                       }`}
// //                     >
// //                       {item.user[0]}
// //                     </div>
// //                     <div className="flex-1 min-w-0">
// //                       <p className="text-sm text-gray-800">
// //                         <span className="font-medium">{item.user}</span> {item.action}
// //                       </p>
// //                       <p className="text-[11px] text-gray-400 mt-0.5">{item.time}</p>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             </SectionCard>
// //           </div>

// //           <div className="col-span-12 lg:col-span-4">
// //             <SectionCard title="Sales Funnel" subtitle="Conversion pipeline">
// //               <div className="space-y-3">
// //                 {FUNNEL_DATA.map((stage, i) => {
// //                   const width = (stage.value / FUNNEL_DATA[0].value) * 100
// //                   return (
// //                     <div key={stage.name}>
// //                       <div className="flex justify-between text-xs mb-1">
// //                         <span className="font-medium text-gray-700">{stage.name}</span>
// //                         <span className="text-gray-500">{stage.value.toLocaleString()}</span>
// //                       </div>
// //                       <div className="h-8 bg-gray-50 rounded-lg overflow-hidden">
// //                         <motion.div
// //                           initial={{ width: 0 }}
// //                           animate={{ width: `${width}%` }}
// //                           transition={{ duration: 0.7, delay: i * 0.1 }}
// //                           className="h-full rounded-lg flex items-center px-3"
// //                           style={{ backgroundColor: stage.fill }}
// //                         >
// //                           <span className="text-[11px] font-semibold text-white">
// //                             {((stage.value / FUNNEL_DATA[0].value) * 100).toFixed(0)}%
// //                           </span>
// //                         </motion.div>
// //                       </div>
// //                     </div>
// //                   )
// //                 })}
// //               </div>
// //             </SectionCard>
// //           </div>

// //           <div className="col-span-12 lg:col-span-4">
// //             <SectionCard title="Team Performance" subtitle="Sales vs Target">
// //               <div className="space-y-4">
// //                 {TEAM_DATA.map((m) => {
// //                   const pct = Math.min((m.sales / m.target) * 100, 100)
// //                   return (
// //                     <div key={m.name}>
// //                       <div className="flex justify-between text-sm mb-1">
// //                         <span className="font-medium text-gray-800">{m.name}</span>
// //                         <span className="text-gray-500 text-xs">
// //                           {formatCompact(m.sales)} / {formatCompact(m.target)}
// //                         </span>
// //                       </div>
// //                       <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
// //                         <div
// //                           className={`h-full rounded-full ${
// //                             pct >= 90 ? "bg-emerald-500" : pct >= 70 ? "bg-indigo-500" : "bg-amber-500"
// //                           }`}
// //                           style={{ width: `${pct}%` }}
// //                         />
// //                       </div>
// //                     </div>
// //                   )
// //                 })}
// //               </div>
// //             </SectionCard>
// //           </div>

// //           {/* AI Insights */}
// //           <div className="col-span-12">
// //             <SectionCard
// //               title="🤖 AI Business Insights"
// //               subtitle="Auto-generated from current data"
// //             >
// //               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //                 <div className="bg-indigo-50/60 rounded-xl p-4 border border-indigo-100">
// //                   <p className="text-xs font-medium text-indigo-600 mb-1">Revenue Momentum</p>
// //                   <p className="text-sm text-gray-800 leading-relaxed">
// //                     Revenue increased by <span className="font-semibold text-indigo-700">12.4%</span> vs previous period. Strong finish on the weekend.
// //                   </p>
// //                 </div>
// //                 <div className="bg-emerald-50/60 rounded-xl p-4 border border-emerald-100">
// //                   <p className="text-xs font-medium text-emerald-600 mb-1">Product Concentration</p>
// //                   <p className="text-sm text-gray-800 leading-relaxed">
// //                     Top 3 products contribute <span className="font-semibold text-emerald-700">~66%</span> of total sales. Healthy but watch dependency.
// //                   </p>
// //                 </div>
// //                 <div className="bg-amber-50/60 rounded-xl p-4 border border-amber-100">
// //                   <p className="text-xs font-medium text-amber-600 mb-1">Collections Health</p>
// //                   <p className="text-sm text-gray-800 leading-relaxed">
// //                     Collections are <span className="font-semibold text-amber-700">rising</span>. Cash + Bank cover 68% of payments — solid liquidity.
// //                   </p>
// //                 </div>
// //               </div>
// //             </SectionCard>
// //           </div>
// //         </div>
// //       </main>

// //       {/* ─── OUTSTANDING MODAL ─── */}
// //       <AnimatePresence>
// //         {openOutstanding && (
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// //             onClick={() => setOpenOutstanding(false)}
// //           >
// //             <motion.div
// //               initial={{ scale: 0.95, opacity: 0 }}
// //               animate={{ scale: 1, opacity: 1 }}
// //               exit={{ scale: 0.95, opacity: 0 }}
// //               onClick={(e) => e.stopPropagation()}
// //               className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] flex flex-col"
// //             >
// //               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
// //                 <h2 className="text-lg font-bold text-gray-900">Outstanding Customers</h2>
// //                 <button
// //                   onClick={() => setOpenOutstanding(false)}
// //                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400"
// //                 >
// //                   <X size={18} />
// //                 </button>
// //               </div>

// //               <div className="px-5 py-3">
// //                 <div className="relative">
// //                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// //                   <input
// //                     value={search}
// //                     onChange={(e) => setSearch(e.target.value)}
// //                     placeholder="Search customer..."
// //                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
// //                   />
// //                 </div>
// //               </div>

// //               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
// //                 {[
// //                   { name: "Sharma Traders", due: 284000, beat: "North", risk: true },
// //                   { name: "City Mart", due: 156000, beat: "Central", risk: false },
// //                   { name: "Metro Wholesale", due: 112000, beat: "South", risk: false },
// //                   { name: "Fresh Basket", due: 98000, beat: "East", risk: true },
// //                   { name: "Daily Needs", due: 67000, beat: "West", risk: false },
// //                 ]
// //                   .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
// //                   .map((c) => (
// //                     <div
// //                       key={c.name}
// //                       className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition"
// //                     >
// //                       <div>
// //                         <p className="text-sm font-medium text-gray-900">{c.name}</p>
// //                         <p className="text-xs text-gray-400">{c.beat} Beat</p>
// //                       </div>
// //                       <span
// //                         className={`text-sm font-semibold ${
// //                           c.risk ? "text-rose-600" : "text-gray-700"
// //                         }`}
// //                       >
// //                         {formatCurrency(c.due)}
// //                       </span>
// //                     </div>
// //                   ))}
// //               </div>

// //               <div className="px-5 py-4 border-t border-gray-100">
// //                 <button
// //                   onClick={() => navigate("/reports/outstanding")}
// //                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition flex items-center justify-center gap-2"
// //                 >
// //                   View Full Report
// //                   <ChevronRight size={16} />
// //                 </button>
// //               </div>
// //             </motion.div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //     </div>
// //   )
// // }








// "use client"

// import {
//   useState,
//   useEffect,
//   useMemo,
//   memo,
// } from "react"
// import { useNavigate } from "react-router-dom"
// import { api } from "@/lib/api"
// import {
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
//   PieChart,
//   Pie,
//   Cell,
//   BarChart,
//   Bar,
//   Line,
//   Legend,
//   ReferenceLine,
// } from "recharts"
// import { motion, AnimatePresence } from "framer-motion"
// import {
//   TrendingUp,
//   Users,
//   Package,
//   AlertTriangle,
//   DollarSign,
//   CreditCard,
//   ShoppingCart,
//   Activity,
//   Zap,
//   ChevronRight,
//   Search,
//   X,
//   Calendar,
//   ArrowUpRight,
//   ArrowDownRight,
// } from "lucide-react"

// // ─────────────────────────────────────────────
// // TYPES
// // ─────────────────────────────────────────────
// interface ProductContribution {
//   product: string
//   sales: number
//   cumulative: number
// }

// interface DashboardData {
//   kpis: {
//     revenueToday: number
//     collectionsToday: number
//     totalOutstanding: number
//     pendingDispatch: number
//     lowStockCount: number
//   }
//   alerts: {
//     type: string
//     level: "critical" | "warning" | "info"
//     message: string
//   }[]
//   recentOrders: any[]
//   stockSnapshot: {
//     id?: string | number
//     product?: string
//     name?: string
//     current_stock?: number
//     stock?: number
//     min_stock?: number
//     reorder_level?: number
//     unit?: string
//   }[]
//   trend: {
//     date: string
//     revenue: number
//   }[]
//   paymentHealth: {
//     name: string
//     value: number
//   }[]
//   orderStatusDistribution: {
//     name: string
//     value: number
//   }[]
// }

// interface AlertItem {
//   id: string
//   level: "critical" | "warning" | "info"
//   message: string
//   time: string
// }

// interface ActivityItem {
//   id: string
//   user: string
//   action: string
//   time: string
//   type: "order" | "payment" | "stock" | "alert"
// }

// interface GoalItem {
//   name: string
//   value: number
//   target: number
//   color: string
// }

// interface CustomerItem {
//   id: string | number
//   name: string
//   beat?: string
//   phone?: string
//   outstanding?: number
//   last_order?: string
// }

// // ─────────────────────────────────────────────
// // MOCK DATA (only remaining mock widgets)
// // ─────────────────────────────────────────────
// const MOCK_ALERTS: AlertItem[] = [
//   { id: "1", level: "critical", message: "Low stock: Premium Rice 25kg (12 units left)", time: "2m ago" },
//   { id: "2", level: "warning", message: "3 orders pending dispatch > 4 hours", time: "12m ago" },
//   { id: "3", level: "info", message: "New bulk order received from Metro Wholesale", time: "28m ago" },
//   { id: "4", level: "critical", message: "Outstanding > credit limit: Sharma Traders", time: "45m ago" },
//   { id: "5", level: "warning", message: "Payment delay: 2 invoices overdue by 7 days", time: "1h ago" },
// ]

// const MOCK_ACTIVITY: ActivityItem[] = [
//   { id: "1", user: "Rahul K.", action: "Collected ₹48,500 from City Mart", time: "4 min ago", type: "payment" },
//   { id: "2", user: "System", action: "Auto-generated invoice #INV-8821", time: "12 min ago", type: "order" },
//   { id: "3", user: "Priya S.", action: "Marked 3 products as low stock", time: "25 min ago", type: "stock" },
//   { id: "4", user: "Amit R.", action: "Dispatched order #ORD-4412", time: "41 min ago", type: "order" },
//   { id: "5", user: "System", action: "Critical alert triggered for Sharma Traders", time: "1h ago", type: "alert" },
// ]

// const MOCK_GOALS: GoalItem[] = [
//   { name: "Monthly Revenue", value: 78, target: 100, color: "#4f46e5" },
//   { name: "Collections", value: 64, target: 100, color: "#10b981" },
//   { name: "New Customers", value: 42, target: 100, color: "#f59e0b" },
// ]

// const FUNNEL_DATA = [
//   { name: "Leads", value: 1240, fill: "#6366f1" },
//   { name: "Qualified", value: 860, fill: "#818cf8" },
//   { name: "Orders", value: 420, fill: "#a5b4fc" },
//   { name: "Delivered", value: 385, fill: "#c7d2fe" },
// ]

// const TEAM_DATA = [
//   { name: "Rahul K.", sales: 186000, target: 200000 },
//   { name: "Priya S.", sales: 172000, target: 180000 },
//   { name: "Amit R.", sales: 154000, target: 160000 },
//   { name: "Neha M.", sales: 138000, target: 150000 },
// ]

// // ─────────────────────────────────────────────
// // UTILS
// // ─────────────────────────────────────────────
// const formatCurrency = (v: number) =>
//   `₹${Number(v).toLocaleString("en-IN")}`

// const formatCompact = (v: number) => {
//   if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`
//   if (v >= 1000) return `₹${(v / 1000).toFixed(1)}K`
//   return `₹${v}`
// }

// // ─────────────────────────────────────────────
// // SUB COMPONENTS
// // ─────────────────────────────────────────────
// const KPICard = memo(function KPICard({
//   title,
//   value,
//   change,
//   icon: Icon,
//   trend,
//   sparkData,
//   onClick,
// }: {
//   title: string
//   value: string
//   change: number
//   icon: any
//   trend: "up" | "down"
//   sparkData?: number[]
//   onClick?: () => void
// }) {
//   return (
//     <motion.div
//       whileHover={{ y: -4, scale: 1.02 }}
//       whileTap={{ scale: 0.98 }}
//       onClick={onClick}
//       className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
//     >
//       <div className="flex items-start justify-between">
//         <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
//           <Icon size={20} />
//         </div>
//         <div
//           className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
//             trend === "up"
//               ? "bg-emerald-50 text-emerald-600"
//               : "bg-rose-50 text-rose-600"
//           }`}
//         >
//           {trend === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
//           {Math.abs(change)}%
//         </div>
//       </div>

//       <div className="mt-4">
//         <p className="text-sm text-gray-500 font-medium">{title}</p>
//         <p className="text-2xl font-bold text-gray-900 mt-1 tracking-tight">{value}</p>
//       </div>

//       {sparkData && (
//         <div className="mt-3 h-10">
//           <ResponsiveContainer width="100%" height="100%">
//             <AreaChart data={sparkData.map((v, i) => ({ v, i }))}>
//               <Area
//                 type="monotone"
//                 dataKey="v"
//                 stroke="#4f46e5"
//                 fill="#4f46e5"
//                 fillOpacity={0.1}
//                 strokeWidth={2}
//                 isAnimationActive={false}
//               />
//             </AreaChart>
//           </ResponsiveContainer>
//         </div>
//       )}
//     </motion.div>
//   )
// })

// const SectionCard = memo(function SectionCard({
//   title,
//   subtitle,
//   action,
//   children,
//   className = "",
// }: {
//   title: string
//   subtitle?: string
//   action?: React.ReactNode
//   children: React.ReactNode
//   className?: string
// }) {
//   return (
//     <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}>
//       <div className="flex items-center justify-between px-5 pt-5 pb-3">
//         <div>
//           <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
//           {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
//         </div>
//         {action}
//       </div>
//       <div className="px-5 pb-5">{children}</div>
//     </div>
//   )
// })

// // ─────────────────────────────────────────────
// // MAIN DASHBOARD
// // ─────────────────────────────────────────────
// export default function AdvancedDashboard() {
//   const navigate = useNavigate()
//   const [globalStart, setGlobalStart] = useState("2026-08-11")
//   const [globalEnd, setGlobalEnd] = useState("2026-08-17")
//   const [activePieIndex, setActivePieIndex] = useState(0)

//   // Modals
//   const [openOutstanding, setOpenOutstanding] = useState(false)
//   const [openLowStock, setOpenLowStock] = useState(false)
//   const [openCustomers, setOpenCustomers] = useState(false)

//   // Search for modals
//   const [searchOutstanding, setSearchOutstanding] = useState("")
//   const [searchLowStock, setSearchLowStock] = useState("")
//   const [searchCustomers, setSearchCustomers] = useState("")

//   const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
//   const [productData, setProductData] = useState<ProductContribution[]>([])
//   const [customers, setCustomers] = useState<CustomerItem[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   // ─── Fetch everything ───
//   useEffect(() => {
//     const fetchDashboard = async () => {
//       try {
//         setLoading(true)
//         setError(null)

//         // 1. Control room
//         const response = await api.get("/dashboard/control-room")
//         setDashboardData(response.data)

//         // 2. Product contribution
//         try {
//           const prodRes = await api.get("/dashboard/product-contribution", {
//             params: { start_date: globalStart, end_date: globalEnd },
//           })
//           setProductData(prodRes.data || [])
//         } catch {
//           setProductData([])
//         }

//         // 3. Active Customers (try common endpoints)
//         try {
//           const custRes = await api.get("/dashboard/active-customers")
//           setCustomers(custRes.data || [])
//         } catch {
//           // fallback – try another common path
//           try {
//             const custRes2 = await api.get("/customers?status=active&limit=50")
//             setCustomers(custRes2.data || [])
//           } catch {
//             setCustomers([])
//           }
//         }
//       } catch (err) {
//         console.error("Dashboard API error:", err)
//         setError("Failed to load dashboard data")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchDashboard()
//   }, [globalStart, globalEnd])

//   // ─── Derived ───
//   const chartData = useMemo(() => {
//     return (dashboardData?.trend ?? []).map((d) => ({
//       date: d.date,
//       revenue: d.revenue,
//       collections: 0,
//     }))
//   }, [dashboardData?.trend])

//   const paymentData = useMemo(() => {
//     return dashboardData?.paymentHealth ?? []
//   }, [dashboardData?.paymentHealth])

//   // Low stock list from stockSnapshot
//   // Low stock list from stockSnapshot – flexible field mapping
// const lowStockList = useMemo(() => {
//   const list = dashboardData?.stockSnapshot ?? []

//   if (!Array.isArray(list) || list.length === 0) return []

//   return list
//     .map((item: any, index: number) => {
//       // Try every common field name your backend might use
//       const name =
//         item.product_name ||
//         item.product ||
//         item.name ||
//         item.sku_name ||
//         item.title ||
//         `Product ${index + 1}`

//       const current =
//         Number(
//           item.current_stock ??
//             item.stock ??
//             item.quantity ??
//             item.qty ??
//             item.available ??
//             item.available_qty ??
//             0
//         ) || 0

//       const min =
//         Number(
//           item.min_stock ??
//             item.reorder_level ??
//             item.reorder_point ??
//             item.min_qty ??
//             item.threshold ??
//             10
//         ) || 10

//       const unit = item.unit || item.uom || "units"

//       return {
//         id: item.id ?? item.product_id ?? item.sku ?? name + index,
//         name,
//         current,
//         min,
//         unit,
//         isLow: current <= min,
//       }
//     })
//     // Show items that are actually low, or show everything if the KPI says there are low items
//     .filter((item) => item.isLow || (dashboardData?.kpis?.lowStockCount ?? 0) > 0)
//     .sort((a, b) => a.current - b.current)
// }, [dashboardData?.stockSnapshot, dashboardData?.kpis?.lowStockCount])

//   const growth = 0
//   const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444"]

//   // ─── Loading ───
//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500">Loading dashboard…</p>
//         </div>
//       </div>
//     )
//   }

//   // ─── Error ───
//   if (error) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
//         <p className="text-red-500 font-medium">{error}</p>
//         <button
//           onClick={() => window.location.reload()}
//           className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm"
//         >
//           Retry
//         </button>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gray-50/80">
//       {/* ─── TOP BAR ─── */}
//       <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100">
//         <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">
//               D
//             </div>
//             <div>
//               <h1 className="text-lg font-bold text-gray-900 tracking-tight">
//                 Distribution Intelligence
//               </h1>
//               <p className="text-[11px] text-gray-400 -mt-0.5">Enterprise Command Center</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5">
//               <Calendar size={14} className="text-gray-400" />
//               <input
//                 type="date"
//                 value={globalStart}
//                 onChange={(e) => setGlobalStart(e.target.value)}
//                 className="text-xs bg-transparent outline-none text-gray-700"
//               />
//               <span className="text-gray-300">→</span>
//               <input
//                 type="date"
//                 value={globalEnd}
//                 onChange={(e) => setGlobalEnd(e.target.value)}
//                 className="text-xs bg-transparent outline-none text-gray-700"
//               />
//               <button className="ml-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1 rounded-lg transition">
//                 Apply
//               </button>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
//         {/* ─── KPI ROW ─── */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
//           <KPICard
//             title="Revenue Today"
//             value={formatCompact(dashboardData?.kpis.revenueToday ?? 0)}
//             change={0}
//             trend="up"
//             icon={DollarSign}
//             sparkData={[42, 58, 51, 67, 72, 68, 89]}
//             onClick={() => navigate("/orders")}
//           />
//           <KPICard
//             title="Collections"
//             value={formatCompact(dashboardData?.kpis.collectionsToday ?? 0)}
//             change={0}
//             trend="up"
//             icon={CreditCard}
//             sparkData={[38, 45, 52, 48, 61, 70, 81]}
//           />
//           <KPICard
//             title="Outstanding"
//             value={formatCompact(dashboardData?.kpis.totalOutstanding ?? 0)}
//             change={0}
//             trend="up"
//             icon={AlertTriangle}
//             onClick={() => setOpenOutstanding(true)}
//           />
//           <KPICard
//             title="Pending Orders"
//             value={String(dashboardData?.kpis.pendingDispatch ?? 0)}
//             change={0}
//             trend="up"
//             icon={ShoppingCart}
//           />
//           <KPICard
//             title="Low Stock SKUs"
//             value={String(dashboardData?.kpis.lowStockCount ?? lowStockList.length)}
//             change={0}
//             trend="up"
//             icon={Package}
//             onClick={() => setOpenLowStock(true)}
//           />
//           <KPICard
//             title="Active Customers"
//             value={String(customers.length || 1284)}
//             change={0}
//             trend="up"
//             icon={Users}
//             onClick={() => setOpenCustomers(true)}
//           />
//         </div>

//         {/* ─── MAIN GRID (same as before) ─── */}
//         <div className="grid grid-cols-12 gap-5">
//           {/* Revenue Trend */}
//           <div className="col-span-12 xl:col-span-8">
//             <SectionCard
//               title="Revenue & Collections Trend"
//               subtitle="From /dashboard/control-room"
//               action={
//                 <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
//                   <TrendingUp size={12} />
//                   {growth >= 0 ? "+" : ""}
//                   {growth.toFixed(1)}%
//                 </div>
//               }
//             >
//               {chartData.length === 0 ? (
//                 <div className="h-[300px] flex items-center justify-center text-sm text-gray-400">
//                   No trend data available
//                 </div>
//               ) : (
//                 <div className="h-[300px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <AreaChart data={chartData}>
//                       <defs>
//                         <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.25} />
//                           <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
//                         </linearGradient>
//                       </defs>
//                       <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
//                       <XAxis
//                         dataKey="date"
//                         tickFormatter={(d) => (d ? d.slice(5) : "")}
//                         tick={{ fontSize: 11, fill: "#94a3b8" }}
//                         axisLine={false}
//                         tickLine={false}
//                       />
//                       <YAxis
//                         tickFormatter={(v) => `${v / 1000}k`}
//                         tick={{ fontSize: 11, fill: "#94a3b8" }}
//                         axisLine={false}
//                         tickLine={false}
//                       />
//                       <Tooltip
//                         contentStyle={{
//                           borderRadius: 12,
//                           border: "1px solid #e2e8f0",
//                           boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.05)",
//                         }}
//                         formatter={(v: number, name: string) => [
//                           formatCurrency(v),
//                           name === "revenue" ? "Revenue" : "Collections",
//                         ]}
//                       />
//                       <Legend verticalAlign="top" height={30} iconType="circle" />
//                       <Area
//                         type="monotone"
//                         dataKey="revenue"
//                         stroke="#4f46e5"
//                         fill="url(#revGrad)"
//                         strokeWidth={2.5}
//                         name="Revenue"
//                       />
//                       <Line
//                         type="monotone"
//                         dataKey="collections"
//                         stroke="#10b981"
//                         strokeWidth={2.5}
//                         dot={false}
//                         name="Collections"
//                       />
//                     </AreaChart>
//                   </ResponsiveContainer>
//                 </div>
//               )}
//             </SectionCard>
//           </div>

//           {/* Payment Distribution */}
//           <div className="col-span-12 xl:col-span-4">
//             <SectionCard title="Payment Distribution" subtitle="From paymentHealth">
//               {paymentData.length === 0 ? (
//                 <div className="h-[260px] flex items-center justify-center text-sm text-gray-400">
//                   No payment data
//                 </div>
//               ) : (
//                 <>
//                   <div className="relative h-[260px]">
//                     <ResponsiveContainer width="100%" height="100%">
//                       <PieChart>
//                         <Pie
//                           data={paymentData}
//                           dataKey="value"
//                           innerRadius={70}
//                           outerRadius={95}
//                           paddingAngle={3}
//                           onMouseEnter={(_, i) => setActivePieIndex(i)}
//                         >
//                           {paymentData.map((_, i) => (
//                             <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
//                           ))}
//                         </Pie>
//                         <Tooltip
//                           formatter={(v: number) => formatCurrency(v)}
//                           contentStyle={{ borderRadius: 10 }}
//                         />
//                       </PieChart>
//                     </ResponsiveContainer>
//                     <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
//                       <p className="text-2xl font-bold text-gray-900">
//                         {formatCompact(paymentData[activePieIndex]?.value || 0)}
//                       </p>
//                       <p className="text-xs text-gray-400 mt-0.5">
//                         {paymentData[activePieIndex]?.name || "Select"}
//                       </p>
//                     </div>
//                   </div>
//                   <div className="grid grid-cols-2 gap-2 mt-2">
//                     {paymentData.map((p, i) => {
//                       const total = paymentData.reduce((s, x) => s + x.value, 0)
//                       const pct = total > 0 ? ((p.value / total) * 100).toFixed(0) : "0"
//                       return (
//                         <div key={p.name} className="flex items-center gap-2 text-xs">
//                           <div
//                             className="w-2.5 h-2.5 rounded-full"
//                             style={{ backgroundColor: COLORS[i % COLORS.length] }}
//                           />
//                           <span className="text-gray-600">{p.name}</span>
//                           <span className="ml-auto font-medium text-gray-900">{pct}%</span>
//                         </div>
//                       )
//                     })}
//                   </div>
//                 </>
//               )}
//             </SectionCard>
//           </div>

//           {/* Pareto */}
//           <div className="col-span-12 xl:col-span-8">
//             <SectionCard title="Product Contribution (Pareto)" subtitle="From product-contribution">
//               {productData.length === 0 ? (
//                 <div className="h-[320px] flex items-center justify-center text-sm text-gray-400">
//                   No product data available
//                 </div>
//               ) : (
//                 <div className="h-[320px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <BarChart data={productData} margin={{ bottom: 40 }}>
//                       <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
//                       <XAxis
//                         dataKey="product"
//                         tick={{ fontSize: 10, fill: "#64748b" }}
//                         angle={-25}
//                         textAnchor="end"
//                         height={60}
//                         interval={0}
//                         tickFormatter={(v) => (v.length > 12 ? v.slice(0, 12) + "…" : v)}
//                       />
//                       <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#94a3b8" }} />
//                       <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#94a3b8" }} />
//                       <Tooltip
//                         formatter={(v: number, name: string) =>
//                           name === "sales" ? [formatCurrency(v), "Sales"] : [`${v}%`, "Cumulative"]
//                         }
//                       />
//                       <Legend />
//                       <ReferenceLine
//                         yAxisId="right"
//                         y={80}
//                         stroke="#10b981"
//                         strokeDasharray="4 4"
//                         label={{ value: "80%", position: "insideTopRight", fill: "#10b981", fontSize: 11 }}
//                       />
//                       <Bar yAxisId="left" dataKey="sales" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Sales" />
//                       <Line
//                         yAxisId="right"
//                         type="monotone"
//                         dataKey="cumulative"
//                         stroke="#ef4444"
//                         strokeWidth={2.5}
//                         name="Cumulative %"
//                         dot={{ r: 3 }}
//                       />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               )}
//             </SectionCard>
//           </div>

//           {/* Top Products + Goals */}
//           <div className="col-span-12 xl:col-span-4 space-y-5">
//             <SectionCard title="Top Products" subtitle="By revenue contribution">
//               {productData.length === 0 ? (
//                 <div className="text-center text-sm text-gray-400 py-8">No product data</div>
//               ) : (
//                 <div className="space-y-3.5">
//                   {productData.slice(0, 5).map((item, i) => {
//                     const max = productData[0]?.sales || 1
//                     const pct = (item.sales / max) * 100
//                     return (
//                       <div key={item.product + i}>
//                         <div className="flex justify-between text-sm mb-1">
//                           <div className="flex items-center gap-2 truncate">
//                             <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded">
//                               #{i + 1}
//                             </span>
//                             <span className="font-medium text-gray-800 truncate">{item.product}</span>
//                           </div>
//                           <span className="font-semibold text-indigo-600 whitespace-nowrap ml-2">
//                             {formatCompact(item.sales)}
//                           </span>
//                         </div>
//                         <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
//                           <motion.div
//                             initial={{ width: 0 }}
//                             animate={{ width: `${pct}%` }}
//                             transition={{ duration: 0.8, delay: i * 0.1 }}
//                             className="h-full bg-indigo-600 rounded-full"
//                           />
//                         </div>
//                         <p className="text-[10px] text-gray-400 text-right mt-0.5">
//                           {item.cumulative?.toFixed(1) ?? 0}% cumulative
//                         </p>
//                       </div>
//                     )
//                   })}
//                 </div>
//               )}
//             </SectionCard>

//             <SectionCard title="Goal Progress" subtitle="This month">
//               <div className="space-y-4">
//                 {MOCK_GOALS.map((g) => (
//                   <div key={g.name}>
//                     <div className="flex justify-between text-sm mb-1.5">
//                       <span className="text-gray-600">{g.name}</span>
//                       <span className="font-semibold text-gray-900">{g.value}%</span>
//                     </div>
//                     <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
//                       <motion.div
//                         initial={{ width: 0 }}
//                         animate={{ width: `${g.value}%` }}
//                         transition={{ duration: 1 }}
//                         className="h-full rounded-full"
//                         style={{ backgroundColor: g.color }}
//                       />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </SectionCard>
//           </div>

//           {/* Live Alerts (mock) */}
//           <div className="col-span-12">
//             <SectionCard title="Live Alerts" subtitle={`${MOCK_ALERTS.length} active`}>
//               <div className="flex gap-3 overflow-x-auto pb-1">
//                 {MOCK_ALERTS.map((alert) => (
//                   <motion.div
//                     key={alert.id}
//                     whileHover={{ scale: 1.02 }}
//                     className={`min-w-[280px] flex-shrink-0 rounded-xl p-4 border-l-4 ${
//                       alert.level === "critical"
//                         ? "bg-rose-50 border-rose-500"
//                         : alert.level === "warning"
//                         ? "bg-amber-50 border-amber-500"
//                         : "bg-sky-50 border-sky-500"
//                     }`}
//                   >
//                     <div className="flex items-start gap-3">
//                       <div className="mt-0.5">
//                         {alert.level === "critical" && <AlertTriangle size={16} className="text-rose-600" />}
//                         {alert.level === "warning" && <Zap size={16} className="text-amber-600" />}
//                         {alert.level === "info" && <Activity size={16} className="text-sky-600" />}
//                       </div>
//                       <div>
//                         <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
//                           {alert.level}
//                         </p>
//                         <p className="text-sm text-gray-800 mt-0.5 leading-snug">{alert.message}</p>
//                         <p className="text-[10px] text-gray-400 mt-1.5">{alert.time}</p>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </SectionCard>
//           </div>

//           {/* Activity + Funnel + Team (mock) */}
//           <div className="col-span-12 lg:col-span-4">
//             <SectionCard title="Recent Activity" subtitle="Real-time feed">
//               <div className="space-y-4 max-h-[320px] overflow-y-auto pr-1">
//                 {MOCK_ACTIVITY.map((item) => (
//                   <div key={item.id} className="flex gap-3">
//                     <div
//                       className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${
//                         item.type === "payment"
//                           ? "bg-emerald-500"
//                           : item.type === "order"
//                           ? "bg-indigo-500"
//                           : item.type === "stock"
//                           ? "bg-amber-500"
//                           : "bg-rose-500"
//                       }`}
//                     >
//                       {item.user[0]}
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <p className="text-sm text-gray-800">
//                         <span className="font-medium">{item.user}</span> {item.action}
//                       </p>
//                       <p className="text-[11px] text-gray-400 mt-0.5">{item.time}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </SectionCard>
//           </div>

//           <div className="col-span-12 lg:col-span-4">
//             <SectionCard title="Sales Funnel" subtitle="Conversion pipeline">
//               <div className="space-y-3">
//                 {FUNNEL_DATA.map((stage, i) => {
//                   const width = (stage.value / FUNNEL_DATA[0].value) * 100
//                   return (
//                     <div key={stage.name}>
//                       <div className="flex justify-between text-xs mb-1">
//                         <span className="font-medium text-gray-700">{stage.name}</span>
//                         <span className="text-gray-500">{stage.value.toLocaleString()}</span>
//                       </div>
//                       <div className="h-8 bg-gray-50 rounded-lg overflow-hidden">
//                         <motion.div
//                           initial={{ width: 0 }}
//                           animate={{ width: `${width}%` }}
//                           transition={{ duration: 0.7, delay: i * 0.1 }}
//                           className="h-full rounded-lg flex items-center px-3"
//                           style={{ backgroundColor: stage.fill }}
//                         >
//                           <span className="text-[11px] font-semibold text-white">
//                             {((stage.value / FUNNEL_DATA[0].value) * 100).toFixed(0)}%
//                           </span>
//                         </motion.div>
//                       </div>
//                     </div>
//                   )
//                 })}
//               </div>
//             </SectionCard>
//           </div>

//           <div className="col-span-12 lg:col-span-4">
//             <SectionCard title="Team Performance" subtitle="Sales vs Target">
//               <div className="space-y-4">
//                 {TEAM_DATA.map((m) => {
//                   const pct = Math.min((m.sales / m.target) * 100, 100)
//                   return (
//                     <div key={m.name}>
//                       <div className="flex justify-between text-sm mb-1">
//                         <span className="font-medium text-gray-800">{m.name}</span>
//                         <span className="text-gray-500 text-xs">
//                           {formatCompact(m.sales)} / {formatCompact(m.target)}
//                         </span>
//                       </div>
//                       <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
//                         <div
//                           className={`h-full rounded-full ${
//                             pct >= 90 ? "bg-emerald-500" : pct >= 70 ? "bg-indigo-500" : "bg-amber-500"
//                           }`}
//                           style={{ width: `${pct}%` }}
//                         />
//                       </div>
//                     </div>
//                   )
//                 })}
//               </div>
//             </SectionCard>
//           </div>
//         </div>
//       </main>

//       {/* ═══════════════════════════════════════
//           MODALS
//       ═══════════════════════════════════════ */}

//       {/* ─── OUTSTANDING MODAL ─── */}
//       <AnimatePresence>
//         {openOutstanding && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//             onClick={() => setOpenOutstanding(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.95, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.95, opacity: 0 }}
//               onClick={(e) => e.stopPropagation()}
//               className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] flex flex-col"
//             >
//               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
//                 <h2 className="text-lg font-bold text-gray-900">Outstanding Customers</h2>
//                 <button onClick={() => setOpenOutstanding(false)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
//                   <X size={18} />
//                 </button>
//               </div>

//               <div className="px-5 py-3">
//                 <div className="relative">
//                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                   <input
//                     value={searchOutstanding}
//                     onChange={(e) => setSearchOutstanding(e.target.value)}
//                     placeholder="Search customer..."
//                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
//                 {/* Replace this mock list with real outstanding API when ready */}
//                 {[
//                   { name: "Sharma Traders", due: 284000, beat: "North", risk: true },
//                   { name: "City Mart", due: 156000, beat: "Central", risk: false },
//                   { name: "Metro Wholesale", due: 112000, beat: "South", risk: false },
//                   { name: "Fresh Basket", due: 98000, beat: "East", risk: true },
//                   { name: "Daily Needs", due: 67000, beat: "West", risk: false },
//                 ]
//                   .filter((c) => c.name.toLowerCase().includes(searchOutstanding.toLowerCase()))
//                   .map((c) => (
//                     <div key={c.name} className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition">
//                       <div>
//                         <p className="text-sm font-medium text-gray-900">{c.name}</p>
//                         <p className="text-xs text-gray-400">{c.beat} Beat</p>
//                       </div>
//                       <span className={`text-sm font-semibold ${c.risk ? "text-rose-600" : "text-gray-700"}`}>
//                         {formatCurrency(c.due)}
//                       </span>
//                     </div>
//                   ))}
//               </div>

//               <div className="px-5 py-4 border-t border-gray-100">
//                 <button
//                   onClick={() => navigate("/reports/outstanding")}
//                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition flex items-center justify-center gap-2"
//                 >
//                   View Full Report <ChevronRight size={16} />
//                 </button>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ─── LOW STOCK MODAL ─── */}
//       <AnimatePresence>
//         {openLowStock && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//             onClick={() => setOpenLowStock(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.95, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.95, opacity: 0 }}
//               onClick={(e) => e.stopPropagation()}
//               className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] flex flex-col"
//             >
//               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
//                 <div>
//                   <h2 className="text-lg font-bold text-gray-900">Low Stock Products</h2>
//                   <p className="text-xs text-gray-400">{lowStockList.length} items need attention</p>
//                 </div>
//                 <button onClick={() => setOpenLowStock(false)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
//                   <X size={18} />
//                 </button>
//               </div>

//               <div className="px-5 py-3">
//                 <div className="relative">
//                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                   <input
//                     value={searchLowStock}
//                     onChange={(e) => setSearchLowStock(e.target.value)}
//                     placeholder="Search product..."
//                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
//                 {lowStockList.length === 0 ? (
//                   <p className="text-center text-sm text-gray-400 py-8">No low stock items</p>
//                 ) : (
//                   lowStockList
//                     .filter((item) =>
//                       item.name.toLowerCase().includes(searchLowStock.toLowerCase())
//                     )
//                     .map((item) => (
//                       <div
//                         key={String(item.id)}
//                         className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition"
//                       >
//                         <div>
//                           <p className="text-sm font-medium text-gray-900">{item.name}</p>
//                           <p className="text-xs text-gray-400">
//                             Min: {item.min} {item.unit}
//                           </p>
//                         </div>
//                         <span
//                           className={`text-sm font-semibold ${
//                             item.current <= item.min ? "text-rose-600" : "text-amber-600"
//                           }`}
//                         >
//                           {item.current} {item.unit}
//                         </span>
//                       </div>
//                     ))
//                 )}
//               </div>

//               <div className="px-5 py-4 border-t border-gray-100">
//                 <button
//                   onClick={() => navigate("/products")}
//                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition flex items-center justify-center gap-2"
//                 >
//                   Go to Products <ChevronRight size={16} />
//                 </button>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ─── ACTIVE CUSTOMERS MODAL ─── */}
//       <AnimatePresence>
//         {openCustomers && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//             onClick={() => setOpenCustomers(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.95, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.95, opacity: 0 }}
//               onClick={(e) => e.stopPropagation()}
//               className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] flex flex-col"
//             >
//               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
//                 <div>
//                   <h2 className="text-lg font-bold text-gray-900">Active Customers</h2>
//                   <p className="text-xs text-gray-400">{customers.length} customers</p>
//                 </div>
//                 <button onClick={() => setOpenCustomers(false)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
//                   <X size={18} />
//                 </button>
//               </div>

//               <div className="px-5 py-3">
//                 <div className="relative">
//                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                   <input
//                     value={searchCustomers}
//                     onChange={(e) => setSearchCustomers(e.target.value)}
//                     placeholder="Search customer..."
//                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
//                 {customers.length === 0 ? (
//                   <p className="text-center text-sm text-gray-400 py-8">
//                     No customer data loaded.<br />
//                     <span className="text-xs">Check /dashboard/active-customers endpoint</span>
//                   </p>
//                 ) : (
//                   customers
//                     .filter((c) =>
//                       c.name?.toLowerCase().includes(searchCustomers.toLowerCase())
//                     )
//                     .map((c) => (
//                       <div
//                         key={String(c.id)}
//                         className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition"
//                       >
//                         <div>
//                           <p className="text-sm font-medium text-gray-900">{c.name}</p>
//                           <p className="text-xs text-gray-400">
//                             {c.beat || "No beat"} {c.phone ? `• ${c.phone}` : ""}
//                           </p>
//                         </div>
//                         {c.outstanding !== undefined && (
//                           <span className="text-sm font-semibold text-gray-700">
//                             {formatCurrency(c.outstanding)}
//                           </span>
//                         )}
//                       </div>
//                     ))
//                 )}
//               </div>

//               <div className="px-5 py-4 border-t border-gray-100">
//                 <button
//                   onClick={() => navigate("/customers")}
//                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition flex items-center justify-center gap-2"
//                 >
//                   View All Customers <ChevronRight size={16} />
//                 </button>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   )
// }




"use client"

import {
  useState,
  useEffect,
  useMemo,
  memo,
} from "react"
import { useNavigate } from "react-router-dom"
import { api } from "@/lib/api"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Line,
  Legend,
  ReferenceLine,
} from "recharts"
import { motion, AnimatePresence } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  Users,
  Package,
  AlertTriangle,
  DollarSign,
  CreditCard,
  ShoppingCart,
  Activity,
  Zap,
  ChevronRight,
  Search,
  X,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Inbox,
} from "lucide-react"

// ─────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────
interface ProductContribution {
  product: string
  sales: number
  cumulative: number
}

interface DashboardData {
  kpis: {
    revenueToday: number
    collectionsToday: number
    totalOutstanding: number
    pendingDispatch: number
    lowStockCount: number
  }
  alerts: {
    type: string
    level: "critical" | "warning" | "info"
    message: string
  }[]
  recentOrders: any[]
  stockSnapshot: {
    id?: string | number
    product?: string
    name?: string
    current_stock?: number
    stock?: number
    min_stock?: number
    reorder_level?: number
    unit?: string
  }[]
  trend: {
    date: string
    revenue: number
    collections?: number
  }[]
  paymentHealth: {
    name: string
    value: number
  }[]
  orderStatusDistribution: {
    name: string
    value: number
  }[]
}

interface AlertItem {
  id: string
  level: "critical" | "warning" | "info"
  message: string
  time: string
}

interface ActivityItem {
  id: string
  user: string
  action: string
  time: string
  type: "order" | "payment" | "stock" | "alert"
}

interface GoalItem {
  name: string
  value: number
  target: number
  color: string
}

interface CustomerItem {
  id: string | number
  name: string
  beat?: string
  phone?: string
  outstanding?: number
  last_order?: string
}

// ─────────────────────────────────────────────
// MOCK DATA (only remaining mock widgets)
// ─────────────────────────────────────────────
const MOCK_ALERTS: AlertItem[] = [
  { id: "1", level: "critical", message: "Low stock: Premium Rice 25kg (12 units left)", time: "2m ago" },
  { id: "2", level: "warning", message: "3 orders pending dispatch > 4 hours", time: "12m ago" },
  { id: "3", level: "info", message: "New bulk order received from Metro Wholesale", time: "28m ago" },
  { id: "4", level: "critical", message: "Outstanding > credit limit: Sharma Traders", time: "45m ago" },
  { id: "5", level: "warning", message: "Payment delay: 2 invoices overdue by 7 days", time: "1h ago" },
]

const MOCK_ACTIVITY: ActivityItem[] = [
  { id: "1", user: "Rahul K.", action: "Collected ₹48,500 from City Mart", time: "4 min ago", type: "payment" },
  { id: "2", user: "System", action: "Auto-generated invoice #INV-8821", time: "12 min ago", type: "order" },
  { id: "3", user: "Priya S.", action: "Marked 3 products as low stock", time: "25 min ago", type: "stock" },
  { id: "4", user: "Amit R.", action: "Dispatched order #ORD-4412", time: "41 min ago", type: "order" },
  { id: "5", user: "System", action: "Critical alert triggered for Sharma Traders", time: "1h ago", type: "alert" },
]

const MOCK_GOALS: GoalItem[] = [
  { name: "Monthly Revenue", value: 78, target: 100, color: "#4f46e5" },
  { name: "Collections", value: 64, target: 100, color: "#10b981" },
  { name: "New Customers", value: 42, target: 100, color: "#f59e0b" },
]

const FUNNEL_DATA = [
  { name: "Leads", value: 1240, fill: "#6366f1" },
  { name: "Qualified", value: 860, fill: "#818cf8" },
  { name: "Orders", value: 420, fill: "#a5b4fc" },
  { name: "Delivered", value: 385, fill: "#c7d2fe" },
]

const TEAM_DATA = [
  { name: "Rahul K.", sales: 186000, target: 200000 },
  { name: "Priya S.", sales: 172000, target: 180000 },
  { name: "Amit R.", sales: 154000, target: 160000 },
  { name: "Neha M.", sales: 138000, target: 150000 },
]

// ─────────────────────────────────────────────
// UTILS
// ─────────────────────────────────────────────
const formatCurrency = (v: number) =>
  `₹${Number(v).toLocaleString("en-IN")}`

const formatCompact = (v: number) => {
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`
  if (v >= 1000) return `₹${(v / 1000).toFixed(1)}K`
  return `₹${v}`
}

const timeAgo = () => {
  const d = new Date()
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
}

// ─────────────────────────────────────────────
// SUB COMPONENTS
// ─────────────────────────────────────────────
const KPICard = memo(function KPICard({
  title,
  value,
  change,
  icon: Icon,
  trend,
  sparkData,
  onClick,
  accent = "indigo",
}: {
  title: string
  value: string
  change: number
  icon: any
  trend: "up" | "down"
  sparkData?: number[]
  onClick?: () => void
  accent?: "indigo" | "emerald" | "amber" | "rose"
}) {
  const accentMap: Record<string, { bg: string; text: string; ring: string; solid: string }> = {
    indigo: { bg: "bg-indigo-50", text: "text-indigo-600", ring: "group-hover:bg-indigo-600", solid: "#4f46e5" },
    emerald: { bg: "bg-emerald-50", text: "text-emerald-600", ring: "group-hover:bg-emerald-600", solid: "#10b981" },
    amber: { bg: "bg-amber-50", text: "text-amber-600", ring: "group-hover:bg-amber-600", solid: "#f59e0b" },
    rose: { bg: "bg-rose-50", text: "text-rose-600", ring: "group-hover:bg-rose-600", solid: "#e11d48" },
  }
  const a = accentMap[accent]

  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="relative bg-white rounded-2xl border border-gray-100 p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(79,70,229,0.15)] transition-shadow duration-300 cursor-pointer group overflow-hidden"
    >
      {/* ambient corner glow */}
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none"
        style={{ backgroundColor: a.solid }}
      />

      <div className="flex items-start justify-between relative">
        <div
          className={`p-2.5 rounded-xl ${a.bg} ${a.text} ${a.ring} group-hover:text-white transition-colors duration-300`}
        >
          <Icon size={20} strokeWidth={2.2} />
        </div>
        <div
          className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full tabular-nums ${
            trend === "up"
              ? "bg-emerald-50 text-emerald-600"
              : "bg-rose-50 text-rose-600"
          }`}
        >
          {trend === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {Math.abs(change)}%
        </div>
      </div>

      <div className="mt-4 relative">
        <p className="text-[13px] text-gray-500 font-medium tracking-tight">{title}</p>
        <p className="text-[26px] font-bold text-gray-900 mt-1 tracking-tight tabular-nums leading-none">
          {value}
        </p>
      </div>

      {sparkData && (
        <div className="mt-3.5 h-10 relative">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparkData.map((v, i) => ({ v, i }))}>
              <defs>
                <linearGradient id={`spark-${title.replace(/\s/g, "")}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={a.solid} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={a.solid} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke={a.solid}
                fill={`url(#spark-${title.replace(/\s/g, "")})`}
                strokeWidth={2}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </motion.div>
  )
})

const SectionCard = memo(function SectionCard({
  title,
  subtitle,
  action,
  children,
  className = "",
}: {
  title: string
  subtitle?: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`bg-white rounded-2xl border border-gray-100 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_4px_16px_-4px_rgba(15,23,42,0.08)] transition-shadow duration-300 ${className}`}
    >
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <div>
          <h3 className="text-[13px] font-semibold text-gray-900 tracking-tight">{title}</h3>
          {subtitle && <p className="text-[11px] text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="px-5 pb-5">{children}</div>
    </div>
  )
})

const EmptyState = memo(function EmptyState({ label, hint }: { label: string; hint?: string }) {
  return (
    <div className="h-full min-h-[160px] flex flex-col items-center justify-center gap-2 text-gray-300">
      <Inbox size={26} strokeWidth={1.5} />
      <p className="text-sm text-gray-400 font-medium">{label}</p>
      {hint && <p className="text-[11px] text-gray-300">{hint}</p>}
    </div>
  )
})

// ─────────────────────────────────────────────
// MAIN DASHBOARD
// ─────────────────────────────────────────────
export default function AdvancedDashboard() {
  const navigate = useNavigate()
  const [globalStart, setGlobalStart] = useState("2026-08-11")
  const [globalEnd, setGlobalEnd] = useState("2026-08-17")
  const [activePieIndex, setActivePieIndex] = useState(0)

  // Modals
  const [openRevenue, setOpenRevenue] = useState(false)
  const [openCollections, setOpenCollections] = useState(false)
  const [openOutstanding, setOpenOutstanding] = useState(false)
  const [openLowStock, setOpenLowStock] = useState(false)
  const [openCustomers, setOpenCustomers] = useState(false)
  const [openPendingOrders, setOpenPendingOrders] = useState(false)

  // Search for modals
  const [searchOutstanding, setSearchOutstanding] = useState("")
  const [searchLowStock, setSearchLowStock] = useState("")
  const [searchCustomers, setSearchCustomers] = useState("")

  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [productData, setProductData] = useState<ProductContribution[]>([])
  const [customers, setCustomers] = useState<CustomerItem[]>([])
  const [outstandingCustomers, setOutstandingCustomers] = useState<any[]>([])

  const [revenueDetails, setRevenueDetails] = useState<any[]>([])
  const [revenueLoading, setRevenueLoading] = useState(false)

  const [collectionDetails, setCollectionDetails] = useState<any[]>([])
  const [collectionLoading, setCollectionLoading] = useState(false)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [pendingOrders, setPendingOrders] = useState<any[]>([])
  const [pendingOrdersLoading, setPendingOrdersLoading] = useState(false)

  // ─── Fetch everything ───
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true)
        setError(null)

        // 1. Control room
        const response = await api.get("/dashboard/control-room")
        setDashboardData(response.data)

        // 1B. Collection details.
        // Loaded with the dashboard so the Revenue & Collections chart has
        // real collection values before the modal is opened.
        try {
          const collectionRes = await api.get("/dashboard/collection-details", {
            params: {
              start_date: globalStart,
              end_date: globalEnd,
            },
          })
          setCollectionDetails(collectionRes.data || [])
        } catch (err) {
          console.error("Collection API error:", err)
          setCollectionDetails([])
        }

        // 1C. Outstanding customers
        try {
          const outstandingRes = await api.get("/dashboard/outstanding")
          setOutstandingCustomers(outstandingRes.data || [])
        } catch (err) {
          console.error("Outstanding API error:", err)
          setOutstandingCustomers([])
        }

        // 2. Product contribution
        try {
          const prodRes = await api.get("/dashboard/product-contribution", {
            params: { start_date: globalStart, end_date: globalEnd },
          })
          setProductData(prodRes.data || [])
        } catch {
          setProductData([])
        }

        // 3. Active Customers (try common endpoints)
        try {
          const custRes = await api.get("/dashboard/active-customers")
          setCustomers(custRes.data || [])
        } catch {
          // fallback – try another common path
          try {
            const custRes2 = await api.get("/customers?status=active&limit=50")
            setCustomers(custRes2.data || [])
          } catch {
            setCustomers([])
          }
        }
      } catch (err) {
        console.error("Dashboard API error:", err)
        setError("Failed to load dashboard data")
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [globalStart, globalEnd])

  // ─── Revenue details (fetched on demand when modal opens) ───
  const fetchRevenueDetails = async () => {
    try {
      setRevenueLoading(true)
      const response = await api.get("/dashboard/revenue-details", {
        params: {
          start_date: globalStart,
          end_date: globalEnd,
        },
      })
      setRevenueDetails(response.data || [])
    } catch (err) {
      console.error("Revenue API error:", err)
      setRevenueDetails([])
    } finally {
      setRevenueLoading(false)
    }
  }



  useEffect(() => {
    if (openRevenue) {
      fetchRevenueDetails()
    }
  }, [openRevenue, globalStart, globalEnd])


  const fetchPendingOrders = async () => {
    try {
      setPendingOrdersLoading(true)
  
      const response = await api.get(
        "/dashboard/pending-orders"
      )
  
      setPendingOrders(response.data || [])
  
    } catch (err) {
      console.error(
        "Pending Orders API error:",
        err
      )
  
      setPendingOrders([])
  
    } finally {
      setPendingOrdersLoading(false)
    }
  }


  useEffect(() => {
    if (openPendingOrders) {
      fetchPendingOrders()
    }
  }, [openPendingOrders])

  const fetchCollectionDetails = async () => {
    try {
      setCollectionLoading(true)
  
      const response = await api.get(
        "/dashboard/collection-details",
        {
          params: {
            start_date: globalStart,
            end_date: globalEnd,
          },
        }
      )
  
      setCollectionDetails(response.data || [])
    } catch (err) {
      console.error("Collection API error:", err)
      setCollectionDetails([])
    } finally {
      setCollectionLoading(false)
    }
  }


  useEffect(() => {
    if (openCollections) {
      fetchCollectionDetails()
    }
  }, [openCollections, globalStart, globalEnd])

  // ─── Derived ───
  // Revenue + Collections trend.
  // Revenue comes from /dashboard/control-room.
  // Collections are aggregated from /dashboard/collection-details so the
  // chart does not depend on a backend trend field being added immediately.
  // const chartData = useMemo(() => {
  //   const trend = Array.isArray(dashboardData?.trend)
  //     ? dashboardData.trend
  //     : []
  
  //   const trendMap = new Map(
  //     trend.map((item: any) => [
  //       String(item.date).slice(0, 10),
  //       {
  //         revenue: Number(item.revenue ?? 0),
  //         collections: Number(
  //           item.collections ??
  //           item.collection ??
  //           item.total_collections ??
  //           item.collected_amount ??
  //           0
  //         ),
  //       },
  //     ])
  //   )
  
  //   const result: {
  //     date: string
  //     revenue: number
  //     collections: number
  //   }[] = []
  
  //   const start = new Date(`${globalStart}T00:00:00`)
  //   const end = new Date(`${globalEnd}T00:00:00`)
  
  //   for (
  //     const current = new Date(start);
  //     current <= end;
  //     current.setDate(current.getDate() + 1)
  //   ) {
  //     const date = current.toISOString().slice(0, 10)
  //     const values = trendMap.get(date)
  
  //     result.push({
  //       date,
  //       revenue: values?.revenue ?? 0,
  //       collections: values?.collections ?? 0,
  //     })
  //   }
  
  //   return result
  // }, [dashboardData?.trend, globalStart, globalEnd])
  const chartData = useMemo(() => {
    const trend = Array.isArray(dashboardData?.trend)
      ? dashboardData.trend
      : []
  
    // -----------------------------
    // REVENUE
    // -----------------------------
    const revenueMap = new Map<string, number>()
  
    trend.forEach((item: any) => {
      const date = String(item.date ?? "").slice(0, 10)
  
      if (!date) return
  
      const revenue = Number(
        item.revenue ??
        item.total_revenue ??
        item.revenue_amount ??
        item.sales ??
        0
      ) || 0
  
      revenueMap.set(
        date,
        (revenueMap.get(date) || 0) + revenue
      )
    })
  
    // -----------------------------
    // COLLECTIONS
    // -----------------------------
    const collectionMap = new Map<string, number>()
  
    if (Array.isArray(collectionDetails)) {
      collectionDetails.forEach((item: any) => {
        const rawDate =
          item.collection_date ??
          item.payment_date ??
          item.receipt_date ??
          item.date ??
          item.created_at
  
        if (!rawDate) return
  
        const date = String(rawDate).slice(0, 10)
  
        const amount = Number(
          item.amount ??
          item.paid_amount ??
          item.collection_amount ??
          item.received_amount ??
          item.payment_amount ??
          0
        ) || 0
  
        collectionMap.set(
          date,
          (collectionMap.get(date) || 0) + amount
        )
      })
    }
  
    // -----------------------------
    // BUILD DAILY DATA
    // -----------------------------
    const result: {
      date: string
      revenue: number
      collections: number
    }[] = []
  
    const start = new Date(`${globalStart}T00:00:00`)
    const end = new Date(`${globalEnd}T00:00:00`)
  
    for (
      const current = new Date(start);
      current <= end;
      current.setDate(current.getDate() + 1)
    ) {
      const year = current.getFullYear()
      const month = String(current.getMonth() + 1).padStart(2, "0")
      const day = String(current.getDate()).padStart(2, "0")
  
      const date = `${year}-${month}-${day}`
  
      result.push({
        date,
        revenue: revenueMap.get(date) || 0,
        collections: collectionMap.get(date) || 0,
      })
    }
  
    console.log("📊 Revenue Trend:", revenueMap)
    console.log("💰 Collection Trend:", collectionMap)
    console.log("📈 Final Chart Data:", result)
  
    return result
  }, [
    dashboardData?.trend,
    collectionDetails,
    globalStart,
    globalEnd,
  ])


  const paymentData = useMemo(() => {
    return dashboardData?.paymentHealth ?? []
  }, [dashboardData?.paymentHealth])

  // Low stock list from stockSnapshot – flexible field mapping
  const lowStockList = useMemo(() => {
    const list = dashboardData?.stockSnapshot ?? []

    if (!Array.isArray(list) || list.length === 0) return []

    return list
      .map((item: any, index: number) => {
        const name =
          item.product_name ||
          item.product ||
          item.name ||
          item.sku_name ||
          item.title ||
          `Product ${index + 1}`

        const current =
          Number(
            item.current_stock ??
              item.stock ??
              item.quantity ??
              item.qty ??
              item.available ??
              item.available_qty ??
              0
          ) || 0

        const min =
          Number(
            item.min_stock ??
              item.reorder_level ??
              item.reorder_point ??
              item.min_qty ??
              item.threshold ??
              10
          ) || 10

        const unit = item.unit || item.uom || "units"

        return {
          id: item.id ?? item.product_id ?? item.sku ?? name + index,
          name,
          current,
          min,
          unit,
          isLow: current <= min,
        }
      })
      .filter((item) => item.isLow || (dashboardData?.kpis?.lowStockCount ?? 0) > 0)
      .sort((a, b) => a.current - b.current)
  }, [dashboardData?.stockSnapshot, dashboardData?.kpis?.lowStockCount])

  const growth = 0
  const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444"]

  // ─── Loading ───
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 border-4 border-indigo-100 rounded-full" />
            <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          </div>
          <p className="text-sm text-gray-400 font-medium tracking-tight">Loading dashboard…</p>
        </div>
      </div>
    )
  }

  // ─── Error ───
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50 px-6">
        <div className="p-3 rounded-2xl bg-rose-50 text-rose-500">
          <AlertTriangle size={24} />
        </div>
        <p className="text-gray-700 font-medium text-center">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors text-sm font-medium shadow-sm shadow-indigo-200"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50/80">
      {/* ─── TOP BAR ─── */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-200">
              D
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[15px] font-bold text-gray-900 tracking-tight">
                  Distribution Intelligence
                </h1>
                <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                  </span>
                  Live
                </span>
              </div>
              <p className="text-[11px] text-gray-400 -mt-0.5">Enterprise Command Center</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-500/10 transition">
              <Calendar size={14} className="text-gray-400" />
              <input
                type="date"
                value={globalStart}
                onChange={(e) => setGlobalStart(e.target.value)}
                className="text-xs bg-transparent outline-none text-gray-700"
              />
              <span className="text-gray-300">→</span>
              <input
                type="date"
                value={globalEnd}
                onChange={(e) => setGlobalEnd(e.target.value)}
                className="text-xs bg-transparent outline-none text-gray-700"
              />
              <button className="ml-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1 rounded-lg transition-colors font-medium">
                Apply
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
        {/* ─── KPI ROW ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <KPICard
            title="Revenue Today"
            value={formatCompact(dashboardData?.kpis.revenueToday ?? 0)}
            change={0}
            trend="up"
            icon={DollarSign}
            accent="indigo"
            sparkData={[42, 58, 51, 67, 72, 68, 89]}
            onClick={() => setOpenRevenue(true)}
          />
          <KPICard
            title="Collections"
            value={formatCompact(dashboardData?.kpis.collectionsToday ?? 0)}
            change={0}
            trend="up"
            icon={CreditCard}
            accent="emerald"
            sparkData={[38, 45, 52, 48, 61, 70, 81]}
            onClick={() => setOpenCollections(true)}
          />
          <KPICard
            title="Outstanding"
            value={formatCompact(dashboardData?.kpis.totalOutstanding ?? 0)}
            change={0}
            trend="up"
            icon={AlertTriangle}
            accent="rose"
            onClick={() => setOpenOutstanding(true)}
          />
          <KPICard
            title="Pending Orders"
            value={String(dashboardData?.kpis.pendingDispatch ?? 0)}
            change={0}
            trend="up"
            icon={ShoppingCart}
            accent="amber"
            onClick={() => setOpenPendingOrders(true)}
          />
          <KPICard
            title="Low Stock SKUs"
            value={String(dashboardData?.kpis.lowStockCount ?? lowStockList.length)}
            change={0}
            trend="up"
            icon={Package}
            accent="amber"
            onClick={() => setOpenLowStock(true)}
          />
          <KPICard
            title="Active Customers"
            value={String(customers.length)}
            change={0}
            trend="up"
            icon={Users}
            accent="indigo"
            onClick={() => setOpenCustomers(true)}
          />
        </div>

        {/* ─── MAIN GRID ─── */}
        <div className="grid grid-cols-12 gap-5">
          {/* Revenue Trend */}
          <div className="col-span-12 xl:col-span-8">
            <SectionCard
              title="Revenue & Collections Trend"
              subtitle="From /dashboard/control-room"
              action={
                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <TrendingUp size={12} />
                  {growth >= 0 ? "+" : ""}
                  {growth.toFixed(1)}%
                </div>
              }
            >
              {chartData.length === 0 ? (
                <div className="h-[300px]">
                  <EmptyState label="No trend data available" hint="Data will populate once orders come in" />
                </div>
              ) : (
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                      <XAxis
                        dataKey="date"
                        tickFormatter={(d) => (d ? d.slice(5) : "")}
                        tick={{ fontSize: 11, fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tickFormatter={(v) => `${v / 1000}k`}
                        tick={{ fontSize: 11, fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: 12,
                          border: "1px solid #e2e8f0",
                          boxShadow: "0 10px 30px -6px rgb(15 23 42 / 0.12)",
                          fontSize: 12,
                        }}
                        formatter={(v: number, name: string) => [
                          formatCurrency(v),
                          name === "revenue" ? "Revenue" : "Collections",
                        ]}
                      />
                      <Legend verticalAlign="top" height={30} iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#4f46e5"
                        fill="url(#revGrad)"
                        strokeWidth={2.5}
                        name="Revenue"
                        activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="collections"
                        stroke="#10b981"
                        strokeWidth={2.5}
                        dot={false}
                        name="Collections"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              )}
            </SectionCard>
          </div>

          {/* Payment Distribution */}
          <div className="col-span-12 xl:col-span-4">
            <SectionCard title="Payment Distribution" subtitle="From paymentHealth">
              {paymentData.length === 0 ? (
                <div className="h-[260px]">
                  <EmptyState label="No payment data" />
                </div>
              ) : (
                <>
                  <div className="relative h-[260px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={paymentData}
                          dataKey="value"
                          innerRadius={70}
                          outerRadius={95}
                          paddingAngle={3}
                          cornerRadius={4}
                          onMouseEnter={(_, i) => setActivePieIndex(i)}
                        >
                          {paymentData.map((_, i) => (
                            <Cell
                              key={i}
                              fill={COLORS[i % COLORS.length]}
                              stroke="#fff"
                              strokeWidth={2}
                              opacity={i === activePieIndex ? 1 : 0.85}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(v: number) => formatCurrency(v)}
                          contentStyle={{
                            borderRadius: 10,
                            border: "1px solid #e2e8f0",
                            boxShadow: "0 10px 30px -6px rgb(15 23 42 / 0.12)",
                            fontSize: 12,
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <p className="text-2xl font-bold text-gray-900 tracking-tight tabular-nums">
                        {formatCompact(paymentData[activePieIndex]?.value || 0)}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {paymentData[activePieIndex]?.name || "Select"}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {paymentData.map((p, i) => {
                      const total = paymentData.reduce((s, x) => s + x.value, 0)
                      const pct = total > 0 ? ((p.value / total) * 100).toFixed(0) : "0"
                      return (
                        <button
                          key={p.name}
                          onClick={() => setActivePieIndex(i)}
                          className={`flex items-center gap-2 text-xs px-2 py-1.5 rounded-lg transition-colors ${
                            activePieIndex === i ? "bg-gray-50" : "hover:bg-gray-50"
                          }`}
                        >
                          <div
                            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: COLORS[i % COLORS.length] }}
                          />
                          <span className="text-gray-600 truncate">{p.name}</span>
                          <span className="ml-auto font-semibold text-gray-900 tabular-nums">{pct}%</span>
                        </button>
                      )
                    })}
                  </div>
                </>
              )}
            </SectionCard>
          </div>

          {/* Pareto */}
          <div className="col-span-12 xl:col-span-8">
            <SectionCard title="Product Contribution (Pareto)" subtitle="From product-contribution">
              {productData.length === 0 ? (
                <div className="h-[320px]">
                  <EmptyState label="No product data available" />
                </div>
              ) : (
                <div className="h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={productData} margin={{ bottom: 40 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                      <XAxis
                        dataKey="product"
                        tick={{ fontSize: 10, fill: "#64748b" }}
                        angle={-25}
                        textAnchor="end"
                        height={60}
                        interval={0}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v) => (v.length > 12 ? v.slice(0, 12) + "…" : v)}
                      />
                      <YAxis
                        yAxisId="left"
                        tick={{ fontSize: 11, fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        yAxisId="right"
                        orientation="right"
                        tick={{ fontSize: 11, fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: 12,
                          border: "1px solid #e2e8f0",
                          boxShadow: "0 10px 30px -6px rgb(15 23 42 / 0.12)",
                          fontSize: 12,
                        }}
                        formatter={(v: number, name: string) =>
                          name === "sales" ? [formatCurrency(v), "Sales"] : [`${v}%`, "Cumulative"]
                        }
                      />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <ReferenceLine
                        yAxisId="right"
                        y={80}
                        stroke="#10b981"
                        strokeDasharray="4 4"
                        label={{ value: "80%", position: "insideTopRight", fill: "#10b981", fontSize: 11 }}
                      />
                      <Bar yAxisId="left" dataKey="sales" fill="#4f46e5" radius={[6, 6, 0, 0]} name="Sales" maxBarSize={44} />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="cumulative"
                        stroke="#ef4444"
                        strokeWidth={2.5}
                        name="Cumulative %"
                        dot={{ r: 3, strokeWidth: 2, stroke: "#fff" }}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </SectionCard>
          </div>

          {/* Top Products + Goals */}
          <div className="col-span-12 xl:col-span-4 space-y-5">
            <SectionCard title="Top Products" subtitle="By revenue contribution">
              {productData.length === 0 ? (
                <EmptyState label="No product data" />
              ) : (
                <div className="space-y-3.5">
                  {productData.slice(0, 5).map((item, i) => {
                    const max = productData[0]?.sales || 1
                    const pct = (item.sales / max) * 100
                    return (
                      <div key={item.product + i}>
                        <div className="flex justify-between text-sm mb-1">
                          <div className="flex items-center gap-2 truncate">
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                i === 0
                                  ? "bg-indigo-600 text-white"
                                  : "bg-indigo-100 text-indigo-700"
                              }`}
                            >
                              #{i + 1}
                            </span>
                            <span className="font-medium text-gray-800 truncate">{item.product}</span>
                          </div>
                          <span className="font-semibold text-indigo-600 whitespace-nowrap ml-2 tabular-nums">
                            {formatCompact(item.sales)}
                          </span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
                          />
                        </div>
                        <p className="text-[10px] text-gray-400 text-right mt-0.5 tabular-nums">
                          {item.cumulative?.toFixed(1) ?? 0}% cumulative
                        </p>
                      </div>
                    )
                  })}
                </div>
              )}
            </SectionCard>

            <SectionCard title="Goal Progress" subtitle="This month">
              <div className="space-y-4">
                {MOCK_GOALS.map((g) => (
                  <div key={g.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-gray-600">{g.name}</span>
                      <span className="font-semibold text-gray-900 tabular-nums">{g.value}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${g.value}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: g.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          {/* Live Alerts (mock) */}
          <div className="col-span-12">
            <SectionCard
              title="Live Alerts"
              subtitle={`${MOCK_ALERTS.length} active`}
              action={
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400">
                  <Sparkles size={11} />
                  Updated {timeAgo()}
                </div>
              }
            >
              <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
                {MOCK_ALERTS.map((alert) => (
                  <motion.div
                    key={alert.id}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className={`min-w-[280px] flex-shrink-0 rounded-xl p-4 border-l-4 shadow-sm ${
                      alert.level === "critical"
                        ? "bg-rose-50/70 border-rose-500"
                        : alert.level === "warning"
                        ? "bg-amber-50/70 border-amber-500"
                        : "bg-sky-50/70 border-sky-500"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 relative">
                        {alert.level === "critical" && (
                          <span className="absolute -inset-1 rounded-full bg-rose-400/30 animate-ping" />
                        )}
                        <span className="relative">
                          {alert.level === "critical" && <AlertTriangle size={16} className="text-rose-600" />}
                          {alert.level === "warning" && <Zap size={16} className="text-amber-600" />}
                          {alert.level === "info" && <Activity size={16} className="text-sky-600" />}
                        </span>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                          {alert.level}
                        </p>
                        <p className="text-sm text-gray-800 mt-0.5 leading-snug">{alert.message}</p>
                        <p className="text-[10px] text-gray-400 mt-1.5">{alert.time}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </SectionCard>
          </div>

          {/* Activity + Funnel + Team (mock) */}
          <div className="col-span-12 lg:col-span-4">
            <SectionCard title="Recent Activity" subtitle="Real-time feed">
              <div className="relative space-y-4 max-h-[320px] overflow-y-auto pr-1">
                <div className="absolute left-4 top-1 bottom-1 w-px bg-gray-100" />
                {MOCK_ACTIVITY.map((item) => (
                  <div key={item.id} className="relative flex gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ring-4 ring-white ${
                        item.type === "payment"
                          ? "bg-emerald-500"
                          : item.type === "order"
                          ? "bg-indigo-500"
                          : item.type === "stock"
                          ? "bg-amber-500"
                          : "bg-rose-500"
                      }`}
                    >
                      {item.user[0]}
                    </div>
                    <div className="flex-1 min-w-0 pt-0.5">
                      <p className="text-sm text-gray-800 leading-snug">
                        <span className="font-medium">{item.user}</span> {item.action}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <div className="col-span-12 lg:col-span-4">
            <SectionCard title="Sales Funnel" subtitle="Conversion pipeline">
              <div className="space-y-3">
                {FUNNEL_DATA.map((stage, i) => {
                  const width = (stage.value / FUNNEL_DATA[0].value) * 100
                  return (
                    <div key={stage.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-gray-700">{stage.name}</span>
                        <span className="text-gray-500 tabular-nums">{stage.value.toLocaleString()}</span>
                      </div>
                      <div className="h-8 bg-gray-50 rounded-lg overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${width}%` }}
                          transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                          className="h-full rounded-lg flex items-center px-3"
                          style={{ backgroundColor: stage.fill }}
                        >
                          <span className="text-[11px] font-semibold text-white tabular-nums">
                            {((stage.value / FUNNEL_DATA[0].value) * 100).toFixed(0)}%
                          </span>
                        </motion.div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </SectionCard>
          </div>

          <div className="col-span-12 lg:col-span-4">
            <SectionCard title="Team Performance" subtitle="Sales vs Target">
              <div className="space-y-4">
                {TEAM_DATA.map((m, i) => {
                  const pct = Math.min((m.sales / m.target) * 100, 100)
                  return (
                    <div key={m.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-md bg-gray-100 text-gray-500 text-[10px] font-bold flex items-center justify-center">
                            {i + 1}
                          </span>
                          <span className="font-medium text-gray-800">{m.name}</span>
                        </div>
                        <span className="text-gray-500 text-xs tabular-nums">
                          {formatCompact(m.sales)} / {formatCompact(m.target)}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
                          className={`h-full rounded-full ${
                            pct >= 90 ? "bg-emerald-500" : pct >= 70 ? "bg-indigo-500" : "bg-amber-500"
                          }`}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </SectionCard>
          </div>
        </div>
      </main>

      {/* ═══════════════════════════════════════
          MODALS
      ═══════════════════════════════════════ */}

      {/* ─── REVENUE MODAL ─── */}
      <AnimatePresence>
        {openRevenue && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setOpenRevenue(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-4xl max-h-[80vh] flex flex-col"
            >
              {/* HEADER */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <DollarSign size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-gray-900">Revenue Details</h2>
                    <p className="text-xs text-gray-400">
                      {globalStart} → {globalEnd}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setOpenRevenue(false)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* BODY */}
              <div className="flex-1 overflow-y-auto px-5 py-4">
                {revenueLoading ? (
                  <div className="py-16 flex flex-col items-center justify-center gap-3">
                    <div className="relative w-8 h-8">
                      <div className="absolute inset-0 border-4 border-indigo-100 rounded-full" />
                      <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    </div>
                    <p className="text-sm text-gray-400 font-medium">Loading revenue…</p>
                  </div>
                ) : revenueDetails.length === 0 ? (
                  <EmptyState
                    label="No revenue found"
                    hint="No invoices found for the selected period"
                  />
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                            Invoice
                          </th>
                          <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                            Customer
                          </th>
                          <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                            Date
                          </th>
                          <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
                            Amount
                          </th>
                          <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {revenueDetails.map((item) => (
                          <tr
                            key={String(item.id)}
                            className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                          >
                            <td className="px-3 py-3 font-medium text-gray-900">
                              {item.invoice_no || "-"}
                            </td>
                            <td className="px-3 py-3 text-gray-700">
                              {item.customer_name || "-"}
                            </td>
                            <td className="px-3 py-3 text-gray-500">
                              {item.invoice_date
                                ? new Date(item.invoice_date).toLocaleDateString("en-IN")
                                : "-"}
                            </td>
                            <td className="px-3 py-3 text-right font-semibold text-indigo-600 tabular-nums">
                              {formatCurrency(Number(item.amount || 0))}
                            </td>
                            <td className="px-3 py-3">
                              <span className="px-2 py-1 rounded-lg bg-gray-100 text-xs text-gray-600 font-medium">
                                {item.status || "-"}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* FOOTER */}
              <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400">Total Revenue</span>
                  <p className="text-lg font-bold text-gray-900 tabular-nums">
                    {formatCurrency(
                      revenueDetails.reduce((sum, item) => sum + Number(item.amount || 0), 0)
                    )}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setOpenRevenue(false)
                    navigate("/invoices")
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 shadow-sm shadow-indigo-200"
                >
                  View Invoices
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── COLLECTIONS MODAL ─── */}
      <AnimatePresence>
        {openCollections && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setOpenCollections(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-5xl max-h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                    <CreditCard size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-gray-900">
                      Collection Details
                    </h2>
                    <p className="text-xs text-gray-400">
                      {globalStart} → {globalEnd}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setOpenCollections(false)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4">
                {collectionLoading ? (
                  <div className="py-16 flex flex-col items-center justify-center gap-3">
                    <div className="relative w-8 h-8">
                      <div className="absolute inset-0 border-4 border-emerald-100 rounded-full" />
                      <div className="absolute inset-0 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                    </div>
                    <p className="text-sm text-gray-400 font-medium">
                      Loading collections…
                    </p>
                  </div>
                ) : collectionDetails.length === 0 ? (
                  <EmptyState
                    label="No collections found"
                    hint="No payments were recorded for the selected period"
                  />
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                            Receipt / Reference
                          </th>
                          <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                            Customer
                          </th>
                          <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                            Date
                          </th>
                          <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                            Mode
                          </th>
                          <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
                            Amount
                          </th>
                          <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                            Status
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {collectionDetails.map((item, index) => {
                          const amount = Number(
                            item.amount ??
                            item.paid_amount ??
                            item.collection_amount ??
                            item.received_amount ??
                            item.payment_amount ??
                            0
                          ) || 0

                          const date =
                            item.collection_date ??
                            item.payment_date ??
                            item.receipt_date ??
                            item.date ??
                            item.created_at

                          return (
                            <tr
                              key={String(item.id ?? item.payment_id ?? item.receipt_id ?? index)}
                              className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                            >
                              <td className="px-3 py-3 font-medium text-gray-900">
                                {item.receipt_no ??
                                  item.receipt_number ??
                                  item.payment_no ??
                                  item.reference_no ??
                                  item.id ??
                                  "-"}
                              </td>

                              <td className="px-3 py-3 text-gray-700">
                                {item.customer_name ??
                                  item.customer ??
                                  item.customer?.name ??
                                  "-"}
                              </td>

                              <td className="px-3 py-3 text-gray-500">
                                {date
                                  ? new Date(date).toLocaleDateString("en-IN")
                                  : "-"}
                              </td>

                              <td className="px-3 py-3 text-gray-500">
                                {item.payment_mode ??
                                  item.payment_method ??
                                  item.mode ??
                                  "-"}
                              </td>

                              <td className="px-3 py-3 text-right font-semibold text-emerald-600 tabular-nums">
                                {formatCurrency(amount)}
                              </td>

                              <td className="px-3 py-3">
                                <span className="px-2 py-1 rounded-lg bg-gray-100 text-xs text-gray-600 font-medium">
                                  {item.status ?? "Collected"}
                                </span>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400">
                    Total Collections
                  </span>
                  <p className="text-lg font-bold text-gray-900 tabular-nums">
                    {formatCurrency(
                      collectionDetails.reduce((sum, item) => {
                        const amount = Number(
                          item.amount ??
                          item.paid_amount ??
                          item.collection_amount ??
                          item.received_amount ??
                          item.payment_amount ??
                          0
                        ) || 0
                        return sum + amount
                      }, 0)
                    )}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setOpenCollections(false)
                    navigate("/sales-payments")
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 shadow-sm shadow-emerald-200"
                >
                  View All Collections
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── OUTSTANDING MODAL ─── */}
      <AnimatePresence>
        {openOutstanding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setOpenOutstanding(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-rose-50 text-rose-500">
                    <AlertTriangle size={16} />
                  </div>
                  <h2 className="text-base font-bold text-gray-900">Outstanding Customers</h2>
                </div>
                <button
                  onClick={() => setOpenOutstanding(false)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="px-5 py-3">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={searchOutstanding}
                    onChange={(e) => setSearchOutstanding(e.target.value)}
                    placeholder="Search customer..."
                    className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
                {outstandingCustomers.length === 0 ? (
                  <EmptyState label="No outstanding customers" />
                ) : (
                  outstandingCustomers
                    .filter((c) =>
                      c.name
                        ?.toLowerCase()
                        .includes(searchOutstanding.toLowerCase())
                    )
                    .map((c) => (
                      <div
                        key={String(c.id)}
                        className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {c.name}
                          </p>

                          <p className="text-xs text-gray-400">
                            {c.beat || "Unassigned"} Beat
                          </p>

                          {c.credit_exceeded && (
                            <p className="text-[10px] text-rose-500 mt-0.5 font-medium">
                              Credit limit exceeded
                            </p>
                          )}
                        </div>

                        <span
                          className={`text-sm font-semibold tabular-nums ${
                            c.credit_exceeded
                              ? "text-rose-600"
                              : "text-gray-700"
                          }`}
                        >
                          {formatCurrency(c.due)}
                        </span>
                      </div>
                    ))
                )}
              </div>

              <div className="px-5 py-4 border-t border-gray-100">
                <button
                  onClick={() => navigate("/reports/outstanding")}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
                >
                  View Full Report <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── LOW STOCK MODAL ─── */}
      <AnimatePresence>
        {openLowStock && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setOpenLowStock(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-amber-50 text-amber-500">
                    <Package size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-gray-900">Low Stock Products</h2>
                    <p className="text-xs text-gray-400">{lowStockList.length} items need attention</p>
                  </div>
                </div>
                <button
                  onClick={() => setOpenLowStock(false)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="px-5 py-3">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={searchLowStock}
                    onChange={(e) => setSearchLowStock(e.target.value)}
                    placeholder="Search product..."
                    className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
                {lowStockList.length === 0 ? (
                  <EmptyState label="No low stock items" />
                ) : (
                  lowStockList
                    .filter((item) =>
                      item.name.toLowerCase().includes(searchLowStock.toLowerCase())
                    )
                    .map((item) => (
                      <div
                        key={String(item.id)}
                        className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        <div>
                          <p className="text-sm font-medium text-gray-900">{item.name}</p>
                          <p className="text-xs text-gray-400">
                            Min: {item.min} {item.unit}
                          </p>
                        </div>
                        <span
                          className={`text-sm font-semibold tabular-nums ${
                            item.current <= item.min ? "text-rose-600" : "text-amber-600"
                          }`}
                        >
                          {item.current} {item.unit}
                        </span>
                      </div>
                    ))
                )}
              </div>

              <div className="px-5 py-4 border-t border-gray-100">
                <button
                  onClick={() => navigate("/products")}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
                >
                  Go to Products <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* ─── PENDING ORDERS MODAL ─── */}
<AnimatePresence>
  {openPendingOrders && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={() => setOpenPendingOrders(false)}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 8 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 8 }}
        transition={{
          duration: 0.2,
          ease: "easeOut"
        }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-4xl max-h-[80vh] flex flex-col"
      >

        {/* HEADER */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">

          <div className="flex items-center gap-2.5">

            <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
              <ShoppingCart size={16} />
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900">
                Pending Orders
              </h2>

              <p className="text-xs text-gray-400">
                {pendingOrders.length} orders awaiting processing
              </p>
            </div>

          </div>

          <button
            onClick={() => setOpenPendingOrders(false)}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
          >
            <X size={18} />
          </button>

        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto px-5 py-4">

          {pendingOrdersLoading ? (

            <div className="py-16 flex flex-col items-center justify-center gap-3">

              <div className="relative w-8 h-8">
                <div className="absolute inset-0 border-4 border-amber-100 rounded-full" />

                <div className="absolute inset-0 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
              </div>

              <p className="text-sm text-gray-400 font-medium">
                Loading pending orders…
              </p>

            </div>

          ) : pendingOrders.length === 0 ? (

            <EmptyState
              label="No pending orders"
              hint="All orders are currently processed"
            />

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-sm">

                <thead>
                  <tr className="border-b border-gray-100">

                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                      Order
                    </th>

                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                      Customer
                    </th>

                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                      Date
                    </th>

                    <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
                      Amount
                    </th>

                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
                      Status
                    </th>

                  </tr>
                </thead>

                <tbody>

                  {pendingOrders.map((order) => (

                    <tr
                      key={String(order.id)}
                      className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                    >

                      <td className="px-3 py-3 font-medium text-gray-900">
                        {order.order_no || `#${order.id}`}
                      </td>

                      <td className="px-3 py-3 text-gray-700">
                        {order.customer_name || "-"}
                      </td>

                      <td className="px-3 py-3 text-gray-500">
                        {order.order_date
                          ? new Date(
                              order.order_date
                            ).toLocaleDateString("en-IN")
                          : "-"
                        }
                      </td>

                      <td className="px-3 py-3 text-right font-semibold text-gray-900">
                        {formatCurrency(
                          Number(order.amount || 0)
                        )}
                      </td>

                      <td className="px-3 py-3">

                        <span className="px-2 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-medium">
                          {order.status}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

        {/* FOOTER */}
        <div className="px-5 py-4 border-t border-gray-100 flex justify-between items-center">

          <div>
            <span className="text-xs text-gray-400">
              Total Pending
            </span>

            <p className="text-lg font-bold text-gray-900">
              {pendingOrders.length}
            </p>
          </div>

          <button
            onClick={() => {
              setOpenPendingOrders(false)
              navigate("/orders")
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2"
          >
            View All Orders
            <ChevronRight size={16} />
          </button>

        </div>

      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
      {/* ─── ACTIVE CUSTOMERS MODAL ─── */}
      <AnimatePresence>
        {openCustomers && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setOpenCustomers(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <Users size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-gray-900">Active Customers</h2>
                    <p className="text-xs text-gray-400">{customers.length} customers</p>
                  </div>
                </div>
                <button
                  onClick={() => setOpenCustomers(false)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="px-5 py-3">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={searchCustomers}
                    onChange={(e) => setSearchCustomers(e.target.value)}
                    placeholder="Search customer..."
                    className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
                {customers.length === 0 ? (
                  <EmptyState
                    label="No customer data loaded"
                    hint="Check /dashboard/active-customers endpoint"
                  />
                ) : (
                  customers
                    .filter((c) =>
                      c.name?.toLowerCase().includes(searchCustomers.toLowerCase())
                    )
                    .map((c) => (
                      <div
                        key={String(c.id)}
                        className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        <div>
                          <p className="text-sm font-medium text-gray-900">{c.name}</p>
                          <p className="text-xs text-gray-400">
                            {c.beat || "No beat"} {c.phone ? `• ${c.phone}` : ""}
                          </p>
                        </div>
                        {c.outstanding !== undefined && (
                          <span className="text-sm font-semibold text-gray-700 tabular-nums">
                            {formatCurrency(c.outstanding)}
                          </span>
                        )}
                      </div>
                    ))
                )}
              </div>

              <div className="px-5 py-4 border-t border-gray-100">
                <button
                  onClick={() => navigate("/customers")}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
                >
                  View All Customers <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}