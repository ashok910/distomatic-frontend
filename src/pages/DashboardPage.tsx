

// // // "use client"

// // // import {
// // //   useState,
// // //   useEffect,
// // //   useMemo,
// // //   memo,
// // // } from "react"
// // // import { useNavigate } from "react-router-dom"
// // // import { api } from "@/lib/api"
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
// // //   BarChart,
// // //   Bar,
// // //   Line,
// // //   Legend,
// // //   ReferenceLine,
// // // } from "recharts"
// // // import { motion, AnimatePresence } from "framer-motion"
// // // import {
// // //   TrendingUp,
// // //   TrendingDown,
// // //   Users,
// // //   Package,
// // //   AlertTriangle,
// // //   DollarSign,
// // //   CreditCard,
// // //   ShoppingCart,
// // //   Activity,
// // //   Zap,
// // //   ChevronRight,
// // //   Search,
// // //   X,
// // //   Calendar,
// // //   ArrowUpRight,
// // //   ArrowDownRight,
// // //   Sparkles,
// // //   Inbox,
// // // } from "lucide-react"

// // // // ─────────────────────────────────────────────
// // // // TYPES
// // // // ─────────────────────────────────────────────
// // // interface ProductContribution {
// // //   product: string
// // //   sales: number
// // //   cumulative: number
// // // }

// // // interface DashboardData {
// // //   kpis: {
// // //     revenueToday: number
// // //     collectionsToday: number
// // //     totalOutstanding: number
// // //     pendingDispatch: number
// // //     lowStockCount: number
// // //   }
// // //   alerts: {
// // //     type: string
// // //     level: "critical" | "warning" | "info"
// // //     message: string
// // //   }[]
// // //   recentOrders: any[]
// // //   stockSnapshot: {
// // //     id?: string | number
// // //     product?: string
// // //     name?: string
// // //     current_stock?: number
// // //     stock?: number
// // //     min_stock?: number
// // //     reorder_level?: number
// // //     unit?: string
// // //   }[]
// // //   trend: {
// // //     date: string
// // //     revenue: number
// // //     collections?: number
// // //   }[]
// // //   paymentHealth: {
// // //     name: string
// // //     value: number
// // //   }[]
// // //   orderStatusDistribution: {
// // //     name: string
// // //     value: number
// // //   }[]
// // // }

// // // interface AlertItem {
// // //   id: string
// // //   level: "critical" | "warning" | "info"
// // //   message: string
// // //   time: string
// // // }

// // // interface ActivityItem {
// // //   id: string
// // //   user: string
// // //   action: string
// // //   time: string
// // //   type: "order" | "payment" | "stock" | "alert"
// // // }

// // // interface GoalItem {
// // //   name: string
// // //   value: number
// // //   target: number
// // //   color: string
// // // }

// // // interface CustomerItem {
// // //   id: string | number
// // //   name: string
// // //   beat?: string
// // //   phone?: string
// // //   outstanding?: number
// // //   last_order?: string
// // // }

// // // // ─────────────────────────────────────────────
// // // // MOCK DATA (only remaining mock widgets)
// // // // ─────────────────────────────────────────────
// // // const MOCK_ALERTS: AlertItem[] = [
// // //   { id: "1", level: "critical", message: "Low stock: Premium Rice 25kg (12 units left)", time: "2m ago" },
// // //   { id: "2", level: "warning", message: "3 orders pending dispatch > 4 hours", time: "12m ago" },
// // //   { id: "3", level: "info", message: "New bulk order received from Metro Wholesale", time: "28m ago" },
// // //   { id: "4", level: "critical", message: "Outstanding > credit limit: Sharma Traders", time: "45m ago" },
// // //   { id: "5", level: "warning", message: "Payment delay: 2 invoices overdue by 7 days", time: "1h ago" },
// // // ]

// // // const MOCK_ACTIVITY: ActivityItem[] = [
// // //   { id: "1", user: "Rahul K.", action: "Collected ₹48,500 from City Mart", time: "4 min ago", type: "payment" },
// // //   { id: "2", user: "System", action: "Auto-generated invoice #INV-8821", time: "12 min ago", type: "order" },
// // //   { id: "3", user: "Priya S.", action: "Marked 3 products as low stock", time: "25 min ago", type: "stock" },
// // //   { id: "4", user: "Amit R.", action: "Dispatched order #ORD-4412", time: "41 min ago", type: "order" },
// // //   { id: "5", user: "System", action: "Critical alert triggered for Sharma Traders", time: "1h ago", type: "alert" },
// // // ]

// // // const MOCK_GOALS: GoalItem[] = [
// // //   { name: "Monthly Revenue", value: 78, target: 100, color: "#4f46e5" },
// // //   { name: "Collections", value: 64, target: 100, color: "#10b981" },
// // //   { name: "New Customers", value: 42, target: 100, color: "#f59e0b" },
// // // ]

// // // const FUNNEL_DATA = [
// // //   { name: "Leads", value: 1240, fill: "#6366f1" },
// // //   { name: "Qualified", value: 860, fill: "#818cf8" },
// // //   { name: "Orders", value: 420, fill: "#a5b4fc" },
// // //   { name: "Delivered", value: 385, fill: "#c7d2fe" },
// // // ]

// // // const TEAM_DATA = [
// // //   { name: "Rahul K.", sales: 186000, target: 200000 },
// // //   { name: "Priya S.", sales: 172000, target: 180000 },
// // //   { name: "Amit R.", sales: 154000, target: 160000 },
// // //   { name: "Neha M.", sales: 138000, target: 150000 },
// // // ]

// // // // ─────────────────────────────────────────────
// // // // UTILS
// // // // ─────────────────────────────────────────────
// // // const formatCurrency = (v: number) =>
// // //   `₹${Number(v).toLocaleString("en-IN")}`

// // // const formatCompact = (v: number) => {
// // //   if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`
// // //   if (v >= 1000) return `₹${(v / 1000).toFixed(1)}K`
// // //   return `₹${v}`
// // // }

// // // const timeAgo = () => {
// // //   const d = new Date()
// // //   return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
// // // }

// // // // ─────────────────────────────────────────────
// // // // SUB COMPONENTS
// // // // ─────────────────────────────────────────────
// // // const KPICard = memo(function KPICard({
// // //   title,
// // //   value,
// // //   change,
// // //   icon: Icon,
// // //   trend,
// // //   sparkData,
// // //   onClick,
// // //   accent = "indigo",
// // // }: {
// // //   title: string
// // //   value: string
// // //   change: number
// // //   icon: any
// // //   trend: "up" | "down"
// // //   sparkData?: number[]
// // //   onClick?: () => void
// // //   accent?: "indigo" | "emerald" | "amber" | "rose"
// // // }) {
// // //   const accentMap: Record<string, { bg: string; text: string; ring: string; solid: string }> = {
// // //     indigo: { bg: "bg-indigo-50", text: "text-indigo-600", ring: "group-hover:bg-indigo-600", solid: "#4f46e5" },
// // //     emerald: { bg: "bg-emerald-50", text: "text-emerald-600", ring: "group-hover:bg-emerald-600", solid: "#10b981" },
// // //     amber: { bg: "bg-amber-50", text: "text-amber-600", ring: "group-hover:bg-amber-600", solid: "#f59e0b" },
// // //     rose: { bg: "bg-rose-50", text: "text-rose-600", ring: "group-hover:bg-rose-600", solid: "#e11d48" },
// // //   }
// // //   const a = accentMap[accent]

// // //   return (
// // //     <motion.div
// // //       whileHover={{ y: -4 }}
// // //       whileTap={{ scale: 0.98 }}
// // //       onClick={onClick}
// // //       className="relative bg-white rounded-2xl border border-gray-100 p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(79,70,229,0.15)] transition-shadow duration-300 cursor-pointer group overflow-hidden"
// // //     >
// // //       {/* ambient corner glow */}
// // //       <div
// // //         className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none"
// // //         style={{ backgroundColor: a.solid }}
// // //       />

// // //       <div className="flex items-start justify-between relative">
// // //         <div
// // //           className={`p-2.5 rounded-xl ${a.bg} ${a.text} ${a.ring} group-hover:text-white transition-colors duration-300`}
// // //         >
// // //           <Icon size={20} strokeWidth={2.2} />
// // //         </div>
// // //         <div
// // //           className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full tabular-nums ${
// // //             trend === "up"
// // //               ? "bg-emerald-50 text-emerald-600"
// // //               : "bg-rose-50 text-rose-600"
// // //           }`}
// // //         >
// // //           {trend === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
// // //           {Math.abs(change)}%
// // //         </div>
// // //       </div>

// // //       <div className="mt-4 relative">
// // //         <p className="text-[13px] text-gray-500 font-medium tracking-tight">{title}</p>
// // //         <p className="text-[26px] font-bold text-gray-900 mt-1 tracking-tight tabular-nums leading-none">
// // //           {value}
// // //         </p>
// // //       </div>

// // //       {sparkData && (
// // //         <div className="mt-3.5 h-10 relative">
// // //           <ResponsiveContainer width="100%" height="100%">
// // //             <AreaChart data={sparkData.map((v, i) => ({ v, i }))}>
// // //               <defs>
// // //                 <linearGradient id={`spark-${title.replace(/\s/g, "")}`} x1="0" y1="0" x2="0" y2="1">
// // //                   <stop offset="0%" stopColor={a.solid} stopOpacity={0.28} />
// // //                   <stop offset="100%" stopColor={a.solid} stopOpacity={0} />
// // //                 </linearGradient>
// // //               </defs>
// // //               <Area
// // //                 type="monotone"
// // //                 dataKey="v"
// // //                 stroke={a.solid}
// // //                 fill={`url(#spark-${title.replace(/\s/g, "")})`}
// // //                 strokeWidth={2}
// // //                 isAnimationActive={false}
// // //               />
// // //             </AreaChart>
// // //           </ResponsiveContainer>
// // //         </div>
// // //       )}
// // //     </motion.div>
// // //   )
// // // })

// // // const SectionCard = memo(function SectionCard({
// // //   title,
// // //   subtitle,
// // //   action,
// // //   children,
// // //   className = "",
// // // }: {
// // //   title: string
// // //   subtitle?: string
// // //   action?: React.ReactNode
// // //   children: React.ReactNode
// // //   className?: string
// // // }) {
// // //   return (
// // //     <div
// // //       className={`bg-white rounded-2xl border border-gray-100 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_4px_16px_-4px_rgba(15,23,42,0.08)] transition-shadow duration-300 ${className}`}
// // //     >
// // //       <div className="flex items-center justify-between px-5 pt-5 pb-3">
// // //         <div>
// // //           <h3 className="text-[13px] font-semibold text-gray-900 tracking-tight">{title}</h3>
// // //           {subtitle && <p className="text-[11px] text-gray-400 mt-0.5">{subtitle}</p>}
// // //         </div>
// // //         {action}
// // //       </div>
// // //       <div className="px-5 pb-5">{children}</div>
// // //     </div>
// // //   )
// // // })

// // // const EmptyState = memo(function EmptyState({ label, hint }: { label: string; hint?: string }) {
// // //   return (
// // //     <div className="h-full min-h-[160px] flex flex-col items-center justify-center gap-2 text-gray-300">
// // //       <Inbox size={26} strokeWidth={1.5} />
// // //       <p className="text-sm text-gray-400 font-medium">{label}</p>
// // //       {hint && <p className="text-[11px] text-gray-300">{hint}</p>}
// // //     </div>
// // //   )
// // // })

// // // // ─────────────────────────────────────────────
// // // // MAIN DASHBOARD
// // // // ─────────────────────────────────────────────
// // // export default function AdvancedDashboard() {
// // //   const navigate = useNavigate()
// // //   const [globalStart, setGlobalStart] = useState("2026-08-11")
// // //   const [globalEnd, setGlobalEnd] = useState("2026-08-17")
// // //   const [activePieIndex, setActivePieIndex] = useState(0)

// // //   // Modals
// // //   const [openRevenue, setOpenRevenue] = useState(false)
// // //   const [openCollections, setOpenCollections] = useState(false)
// // //   const [openOutstanding, setOpenOutstanding] = useState(false)
// // //   const [openLowStock, setOpenLowStock] = useState(false)
// // //   const [openCustomers, setOpenCustomers] = useState(false)
// // //   const [openPendingOrders, setOpenPendingOrders] = useState(false)

// // //   // Search for modals
// // //   const [searchOutstanding, setSearchOutstanding] = useState("")
// // //   const [searchLowStock, setSearchLowStock] = useState("")
// // //   const [searchCustomers, setSearchCustomers] = useState("")

// // //   const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
// // //   const [productData, setProductData] = useState<ProductContribution[]>([])
// // //   const [customers, setCustomers] = useState<CustomerItem[]>([])
// // //   const [outstandingCustomers, setOutstandingCustomers] = useState<any[]>([])

// // //   const [revenueDetails, setRevenueDetails] = useState<any[]>([])
// // //   const [revenueLoading, setRevenueLoading] = useState(false)

// // //   const [collectionDetails, setCollectionDetails] = useState<any[]>([])
// // //   const [collectionLoading, setCollectionLoading] = useState(false)

// // //   const [loading, setLoading] = useState(true)
// // //   const [error, setError] = useState<string | null>(null)

// // //   const [pendingOrders, setPendingOrders] = useState<any[]>([])
// // //   const [pendingOrdersLoading, setPendingOrdersLoading] = useState(false)

// // //   // ─── Fetch everything ───
// // //   useEffect(() => {
// // //     const fetchDashboard = async () => {
// // //       try {
// // //         setLoading(true)
// // //         setError(null)

// // //         // 1. Control room
// // //         const response = await api.get("/dashboard/control-room")
// // //         setDashboardData(response.data)

// // //         // 1B. Collection details.
// // //         // Loaded with the dashboard so the Revenue & Collections chart has
// // //         // real collection values before the modal is opened.
// // //         try {
// // //           const collectionRes = await api.get("/dashboard/collection-details", {
// // //             params: {
// // //               start_date: globalStart,
// // //               end_date: globalEnd,
// // //             },
// // //           })
// // //           setCollectionDetails(collectionRes.data || [])
// // //         } catch (err) {
// // //           console.error("Collection API error:", err)
// // //           setCollectionDetails([])
// // //         }

// // //         // 1C. Outstanding customers
// // //         try {
// // //           const outstandingRes = await api.get("/dashboard/outstanding")
// // //           setOutstandingCustomers(outstandingRes.data || [])
// // //         } catch (err) {
// // //           console.error("Outstanding API error:", err)
// // //           setOutstandingCustomers([])
// // //         }

// // //         // 2. Product contribution
// // //         try {
// // //           const prodRes = await api.get("/dashboard/product-contribution", {
// // //             params: { start_date: globalStart, end_date: globalEnd },
// // //           })
// // //           setProductData(prodRes.data || [])
// // //         } catch {
// // //           setProductData([])
// // //         }

// // //         // 3. Active Customers (try common endpoints)
// // //         try {
// // //           const custRes = await api.get("/dashboard/active-customers")
// // //           setCustomers(custRes.data || [])
// // //         } catch {
// // //           // fallback – try another common path
// // //           try {
// // //             const custRes2 = await api.get("/customers?status=active&limit=50")
// // //             setCustomers(custRes2.data || [])
// // //           } catch {
// // //             setCustomers([])
// // //           }
// // //         }
// // //       } catch (err) {
// // //         console.error("Dashboard API error:", err)
// // //         setError("Failed to load dashboard data")
// // //       } finally {
// // //         setLoading(false)
// // //       }
// // //     }

// // //     fetchDashboard()
// // //   }, [globalStart, globalEnd])

// // //   // ─── Revenue details (fetched on demand when modal opens) ───
// // //   const fetchRevenueDetails = async () => {
// // //     try {
// // //       setRevenueLoading(true)
// // //       const response = await api.get("/dashboard/revenue-details", {
// // //         params: {
// // //           start_date: globalStart,
// // //           end_date: globalEnd,
// // //         },
// // //       })
// // //       setRevenueDetails(response.data || [])
// // //     } catch (err) {
// // //       console.error("Revenue API error:", err)
// // //       setRevenueDetails([])
// // //     } finally {
// // //       setRevenueLoading(false)
// // //     }
// // //   }



// // //   useEffect(() => {
// // //     if (openRevenue) {
// // //       fetchRevenueDetails()
// // //     }
// // //   }, [openRevenue, globalStart, globalEnd])


// // //   const fetchPendingOrders = async () => {
// // //     try {
// // //       setPendingOrdersLoading(true)
  
// // //       const response = await api.get(
// // //         "/dashboard/pending-orders"
// // //       )
  
// // //       setPendingOrders(response.data || [])
  
// // //     } catch (err) {
// // //       console.error(
// // //         "Pending Orders API error:",
// // //         err
// // //       )
  
// // //       setPendingOrders([])
  
// // //     } finally {
// // //       setPendingOrdersLoading(false)
// // //     }
// // //   }


// // //   useEffect(() => {
// // //     if (openPendingOrders) {
// // //       fetchPendingOrders()
// // //     }
// // //   }, [openPendingOrders])

// // //   const fetchCollectionDetails = async () => {
// // //     try {
// // //       setCollectionLoading(true)
  
// // //       const response = await api.get(
// // //         "/dashboard/collection-details",
// // //         {
// // //           params: {
// // //             start_date: globalStart,
// // //             end_date: globalEnd,
// // //           },
// // //         }
// // //       )
  
// // //       setCollectionDetails(response.data || [])
// // //     } catch (err) {
// // //       console.error("Collection API error:", err)
// // //       setCollectionDetails([])
// // //     } finally {
// // //       setCollectionLoading(false)
// // //     }
// // //   }


// // //   useEffect(() => {
// // //     if (openCollections) {
// // //       fetchCollectionDetails()
// // //     }
// // //   }, [openCollections, globalStart, globalEnd])

// // //   // ─── Derived ───
// // //   // Revenue + Collections trend.
// // //   // Revenue comes from /dashboard/control-room.
// // //   // Collections are aggregated from /dashboard/collection-details so the
// // //   // chart does not depend on a backend trend field being added immediately.
// // //   // const chartData = useMemo(() => {
// // //   //   const trend = Array.isArray(dashboardData?.trend)
// // //   //     ? dashboardData.trend
// // //   //     : []
  
// // //   //   const trendMap = new Map(
// // //   //     trend.map((item: any) => [
// // //   //       String(item.date).slice(0, 10),
// // //   //       {
// // //   //         revenue: Number(item.revenue ?? 0),
// // //   //         collections: Number(
// // //   //           item.collections ??
// // //   //           item.collection ??
// // //   //           item.total_collections ??
// // //   //           item.collected_amount ??
// // //   //           0
// // //   //         ),
// // //   //       },
// // //   //     ])
// // //   //   )
  
// // //   //   const result: {
// // //   //     date: string
// // //   //     revenue: number
// // //   //     collections: number
// // //   //   }[] = []
  
// // //   //   const start = new Date(`${globalStart}T00:00:00`)
// // //   //   const end = new Date(`${globalEnd}T00:00:00`)
  
// // //   //   for (
// // //   //     const current = new Date(start);
// // //   //     current <= end;
// // //   //     current.setDate(current.getDate() + 1)
// // //   //   ) {
// // //   //     const date = current.toISOString().slice(0, 10)
// // //   //     const values = trendMap.get(date)
  
// // //   //     result.push({
// // //   //       date,
// // //   //       revenue: values?.revenue ?? 0,
// // //   //       collections: values?.collections ?? 0,
// // //   //     })
// // //   //   }
  
// // //   //   return result
// // //   // }, [dashboardData?.trend, globalStart, globalEnd])
// // //   const chartData = useMemo(() => {
// // //     const trend = Array.isArray(dashboardData?.trend)
// // //       ? dashboardData.trend
// // //       : []
  
// // //     // -----------------------------
// // //     // REVENUE
// // //     // -----------------------------
// // //     const revenueMap = new Map<string, number>()
  
// // //     trend.forEach((item: any) => {
// // //       const date = String(item.date ?? "").slice(0, 10)
  
// // //       if (!date) return
  
// // //       const revenue = Number(
// // //         item.revenue ??
// // //         item.total_revenue ??
// // //         item.revenue_amount ??
// // //         item.sales ??
// // //         0
// // //       ) || 0
  
// // //       revenueMap.set(
// // //         date,
// // //         (revenueMap.get(date) || 0) + revenue
// // //       )
// // //     })
  
// // //     // -----------------------------
// // //     // COLLECTIONS
// // //     // -----------------------------
// // //     const collectionMap = new Map<string, number>()
  
// // //     if (Array.isArray(collectionDetails)) {
// // //       collectionDetails.forEach((item: any) => {
// // //         const rawDate =
// // //           item.collection_date ??
// // //           item.payment_date ??
// // //           item.receipt_date ??
// // //           item.date ??
// // //           item.created_at
  
// // //         if (!rawDate) return
  
// // //         const date = String(rawDate).slice(0, 10)
  
// // //         const amount = Number(
// // //           item.amount ??
// // //           item.paid_amount ??
// // //           item.collection_amount ??
// // //           item.received_amount ??
// // //           item.payment_amount ??
// // //           0
// // //         ) || 0
  
// // //         collectionMap.set(
// // //           date,
// // //           (collectionMap.get(date) || 0) + amount
// // //         )
// // //       })
// // //     }
  
// // //     // -----------------------------
// // //     // BUILD DAILY DATA
// // //     // -----------------------------
// // //     const result: {
// // //       date: string
// // //       revenue: number
// // //       collections: number
// // //     }[] = []
  
// // //     const start = new Date(`${globalStart}T00:00:00`)
// // //     const end = new Date(`${globalEnd}T00:00:00`)
  
// // //     for (
// // //       const current = new Date(start);
// // //       current <= end;
// // //       current.setDate(current.getDate() + 1)
// // //     ) {
// // //       const year = current.getFullYear()
// // //       const month = String(current.getMonth() + 1).padStart(2, "0")
// // //       const day = String(current.getDate()).padStart(2, "0")
  
// // //       const date = `${year}-${month}-${day}`
  
// // //       result.push({
// // //         date,
// // //         revenue: revenueMap.get(date) || 0,
// // //         collections: collectionMap.get(date) || 0,
// // //       })
// // //     }
  
// // //     console.log("📊 Revenue Trend:", revenueMap)
// // //     console.log("💰 Collection Trend:", collectionMap)
// // //     console.log("📈 Final Chart Data:", result)
  
// // //     return result
// // //   }, [
// // //     dashboardData?.trend,
// // //     collectionDetails,
// // //     globalStart,
// // //     globalEnd,
// // //   ])


// // //   const paymentData = useMemo(() => {
// // //     return dashboardData?.paymentHealth ?? []
// // //   }, [dashboardData?.paymentHealth])

// // //   // Low stock list from stockSnapshot – flexible field mapping
// // //   const lowStockList = useMemo(() => {
// // //     const list = dashboardData?.stockSnapshot ?? []

// // //     if (!Array.isArray(list) || list.length === 0) return []

// // //     return list
// // //       .map((item: any, index: number) => {
// // //         const name =
// // //           item.product_name ||
// // //           item.product ||
// // //           item.name ||
// // //           item.sku_name ||
// // //           item.title ||
// // //           `Product ${index + 1}`

// // //         const current =
// // //           Number(
// // //             item.current_stock ??
// // //               item.stock ??
// // //               item.quantity ??
// // //               item.qty ??
// // //               item.available ??
// // //               item.available_qty ??
// // //               0
// // //           ) || 0

// // //         const min =
// // //           Number(
// // //             item.min_stock ??
// // //               item.reorder_level ??
// // //               item.reorder_point ??
// // //               item.min_qty ??
// // //               item.threshold ??
// // //               10
// // //           ) || 10

// // //         const unit = item.unit || item.uom || "units"

// // //         return {
// // //           id: item.id ?? item.product_id ?? item.sku ?? name + index,
// // //           name,
// // //           current,
// // //           min,
// // //           unit,
// // //           isLow: current <= min,
// // //         }
// // //       })
// // //       .filter((item) => item.isLow || (dashboardData?.kpis?.lowStockCount ?? 0) > 0)
// // //       .sort((a, b) => a.current - b.current)
// // //   }, [dashboardData?.stockSnapshot, dashboardData?.kpis?.lowStockCount])

// // //   const growth = 0
// // //   const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444"]

// // //   // ─── Loading ───
// // //   if (loading) {
// // //     return (
// // //       <div className="min-h-screen flex items-center justify-center bg-gray-50">
// // //         <div className="flex flex-col items-center gap-4">
// // //           <div className="relative w-12 h-12">
// // //             <div className="absolute inset-0 border-4 border-indigo-100 rounded-full" />
// // //             <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
// // //           </div>
// // //           <p className="text-sm text-gray-400 font-medium tracking-tight">Loading dashboard…</p>
// // //         </div>
// // //       </div>
// // //     )
// // //   }

// // //   // ─── Error ───
// // //   if (error) {
// // //     return (
// // //       <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50 px-6">
// // //         <div className="p-3 rounded-2xl bg-rose-50 text-rose-500">
// // //           <AlertTriangle size={24} />
// // //         </div>
// // //         <p className="text-gray-700 font-medium text-center">{error}</p>
// // //         <button
// // //           onClick={() => window.location.reload()}
// // //           className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors text-sm font-medium shadow-sm shadow-indigo-200"
// // //         >
// // //           Retry
// // //         </button>
// // //       </div>
// // //     )
// // //   }

// // //   return (
// // //     <div className="min-h-screen bg-gray-50/80">
// // //       {/* ─── TOP BAR ─── */}
// // //       <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100">
// // //         <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
// // //           <div className="flex items-center gap-3">
// // //             <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-200">
// // //               D
// // //             </div>
// // //             <div>
// // //               <div className="flex items-center gap-2">
// // //                 <h1 className="text-[15px] font-bold text-gray-900 tracking-tight">
// // //                   Distribution Intelligence
// // //                 </h1>
// // //                 <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
// // //                   <span className="relative flex h-1.5 w-1.5">
// // //                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
// // //                     <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
// // //                   </span>
// // //                   Live
// // //                 </span>
// // //               </div>
// // //               <p className="text-[11px] text-gray-400 -mt-0.5">Enterprise Command Center</p>
// // //             </div>
// // //           </div>

// // //           <div className="flex items-center gap-3">
// // //             <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-500/10 transition">
// // //               <Calendar size={14} className="text-gray-400" />
// // //               <input
// // //                 type="date"
// // //                 value={globalStart}
// // //                 onChange={(e) => setGlobalStart(e.target.value)}
// // //                 className="text-xs bg-transparent outline-none text-gray-700"
// // //               />
// // //               <span className="text-gray-300">→</span>
// // //               <input
// // //                 type="date"
// // //                 value={globalEnd}
// // //                 onChange={(e) => setGlobalEnd(e.target.value)}
// // //                 className="text-xs bg-transparent outline-none text-gray-700"
// // //               />
// // //               <button className="ml-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1 rounded-lg transition-colors font-medium">
// // //                 Apply
// // //               </button>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </header>

// // //       <main className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
// // //         {/* ─── KPI ROW ─── */}
// // //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
// // //           <KPICard
// // //             title="Revenue Today"
// // //             value={formatCompact(dashboardData?.kpis.revenueToday ?? 0)}
// // //             change={0}
// // //             trend="up"
// // //             icon={DollarSign}
// // //             accent="indigo"
// // //             sparkData={[42, 58, 51, 67, 72, 68, 89]}
// // //             onClick={() => setOpenRevenue(true)}
// // //           />
// // //           <KPICard
// // //             title="Collections"
// // //             value={formatCompact(dashboardData?.kpis.collectionsToday ?? 0)}
// // //             change={0}
// // //             trend="up"
// // //             icon={CreditCard}
// // //             accent="emerald"
// // //             sparkData={[38, 45, 52, 48, 61, 70, 81]}
// // //             onClick={() => setOpenCollections(true)}
// // //           />
// // //           <KPICard
// // //             title="Outstanding"
// // //             value={formatCompact(dashboardData?.kpis.totalOutstanding ?? 0)}
// // //             change={0}
// // //             trend="up"
// // //             icon={AlertTriangle}
// // //             accent="rose"
// // //             onClick={() => setOpenOutstanding(true)}
// // //           />
// // //           <KPICard
// // //             title="Pending Orders"
// // //             value={String(dashboardData?.kpis.pendingDispatch ?? 0)}
// // //             change={0}
// // //             trend="up"
// // //             icon={ShoppingCart}
// // //             accent="amber"
// // //             onClick={() => setOpenPendingOrders(true)}
// // //           />
// // //           <KPICard
// // //             title="Low Stock SKUs"
// // //             value={String(dashboardData?.kpis.lowStockCount ?? lowStockList.length)}
// // //             change={0}
// // //             trend="up"
// // //             icon={Package}
// // //             accent="amber"
// // //             onClick={() => setOpenLowStock(true)}
// // //           />
// // //           <KPICard
// // //             title="Active Customers"
// // //             value={String(customers.length)}
// // //             change={0}
// // //             trend="up"
// // //             icon={Users}
// // //             accent="indigo"
// // //             onClick={() => setOpenCustomers(true)}
// // //           />
// // //         </div>

// // //         {/* ─── MAIN GRID ─── */}
// // //         <div className="grid grid-cols-12 gap-5">
// // //           {/* Revenue Trend */}
// // //           <div className="col-span-12 xl:col-span-8">
// // //             <SectionCard
// // //               title="Revenue & Collections Trend"
// // //               subtitle="From /dashboard/control-room"
// // //               action={
// // //                 <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
// // //                   <TrendingUp size={12} />
// // //                   {growth >= 0 ? "+" : ""}
// // //                   {growth.toFixed(1)}%
// // //                 </div>
// // //               }
// // //             >
// // //               {chartData.length === 0 ? (
// // //                 <div className="h-[300px]">
// // //                   <EmptyState label="No trend data available" hint="Data will populate once orders come in" />
// // //                 </div>
// // //               ) : (
// // //                 <div className="h-[300px]">
// // //                   <ResponsiveContainer width="100%" height="100%">
// // //                     <AreaChart data={chartData}>
// // //                       <defs>
// // //                         <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
// // //                           <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.28} />
// // //                           <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
// // //                         </linearGradient>
// // //                       </defs>
// // //                       <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
// // //                       <XAxis
// // //                         dataKey="date"
// // //                         tickFormatter={(d) => (d ? d.slice(5) : "")}
// // //                         tick={{ fontSize: 11, fill: "#94a3b8" }}
// // //                         axisLine={false}
// // //                         tickLine={false}
// // //                       />
// // //                       <YAxis
// // //                         tickFormatter={(v) => `${v / 1000}k`}
// // //                         tick={{ fontSize: 11, fill: "#94a3b8" }}
// // //                         axisLine={false}
// // //                         tickLine={false}
// // //                       />
// // //                       <Tooltip
// // //                         contentStyle={{
// // //                           borderRadius: 12,
// // //                           border: "1px solid #e2e8f0",
// // //                           boxShadow: "0 10px 30px -6px rgb(15 23 42 / 0.12)",
// // //                           fontSize: 12,
// // //                         }}
// // //                         formatter={(v: number, name: string) => [
// // //                           formatCurrency(v),
// // //                           name === "revenue" ? "Revenue" : "Collections",
// // //                         ]}
// // //                       />
// // //                       <Legend verticalAlign="top" height={30} iconType="circle" wrapperStyle={{ fontSize: 12 }} />
// // //                       <Area
// // //                         type="monotone"
// // //                         dataKey="revenue"
// // //                         stroke="#4f46e5"
// // //                         fill="url(#revGrad)"
// // //                         strokeWidth={2.5}
// // //                         name="Revenue"
// // //                         activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
// // //                       />
// // //                       <Line
// // //                         type="monotone"
// // //                         dataKey="collections"
// // //                         stroke="#10b981"
// // //                         strokeWidth={2.5}
// // //                         dot={false}
// // //                         name="Collections"
// // //                       />
// // //                     </AreaChart>
// // //                   </ResponsiveContainer>
// // //                 </div>
// // //               )}
// // //             </SectionCard>
// // //           </div>

// // //           {/* Payment Distribution */}
// // //           <div className="col-span-12 xl:col-span-4">
// // //             <SectionCard title="Payment Distribution" subtitle="From paymentHealth">
// // //               {paymentData.length === 0 ? (
// // //                 <div className="h-[260px]">
// // //                   <EmptyState label="No payment data" />
// // //                 </div>
// // //               ) : (
// // //                 <>
// // //                   <div className="relative h-[260px]">
// // //                     <ResponsiveContainer width="100%" height="100%">
// // //                       <PieChart>
// // //                         <Pie
// // //                           data={paymentData}
// // //                           dataKey="value"
// // //                           innerRadius={70}
// // //                           outerRadius={95}
// // //                           paddingAngle={3}
// // //                           cornerRadius={4}
// // //                           onMouseEnter={(_, i) => setActivePieIndex(i)}
// // //                         >
// // //                           {paymentData.map((_, i) => (
// // //                             <Cell
// // //                               key={i}
// // //                               fill={COLORS[i % COLORS.length]}
// // //                               stroke="#fff"
// // //                               strokeWidth={2}
// // //                               opacity={i === activePieIndex ? 1 : 0.85}
// // //                             />
// // //                           ))}
// // //                         </Pie>
// // //                         <Tooltip
// // //                           formatter={(v: number) => formatCurrency(v)}
// // //                           contentStyle={{
// // //                             borderRadius: 10,
// // //                             border: "1px solid #e2e8f0",
// // //                             boxShadow: "0 10px 30px -6px rgb(15 23 42 / 0.12)",
// // //                             fontSize: 12,
// // //                           }}
// // //                         />
// // //                       </PieChart>
// // //                     </ResponsiveContainer>
// // //                     <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
// // //                       <p className="text-2xl font-bold text-gray-900 tracking-tight tabular-nums">
// // //                         {formatCompact(paymentData[activePieIndex]?.value || 0)}
// // //                       </p>
// // //                       <p className="text-xs text-gray-400 mt-0.5">
// // //                         {paymentData[activePieIndex]?.name || "Select"}
// // //                       </p>
// // //                     </div>
// // //                   </div>
// // //                   <div className="grid grid-cols-2 gap-2 mt-2">
// // //                     {paymentData.map((p, i) => {
// // //                       const total = paymentData.reduce((s, x) => s + x.value, 0)
// // //                       const pct = total > 0 ? ((p.value / total) * 100).toFixed(0) : "0"
// // //                       return (
// // //                         <button
// // //                           key={p.name}
// // //                           onClick={() => setActivePieIndex(i)}
// // //                           className={`flex items-center gap-2 text-xs px-2 py-1.5 rounded-lg transition-colors ${
// // //                             activePieIndex === i ? "bg-gray-50" : "hover:bg-gray-50"
// // //                           }`}
// // //                         >
// // //                           <div
// // //                             className="w-2.5 h-2.5 rounded-full flex-shrink-0"
// // //                             style={{ backgroundColor: COLORS[i % COLORS.length] }}
// // //                           />
// // //                           <span className="text-gray-600 truncate">{p.name}</span>
// // //                           <span className="ml-auto font-semibold text-gray-900 tabular-nums">{pct}%</span>
// // //                         </button>
// // //                       )
// // //                     })}
// // //                   </div>
// // //                 </>
// // //               )}
// // //             </SectionCard>
// // //           </div>

// // //           {/* Pareto */}
// // //           <div className="col-span-12 xl:col-span-8">
// // //             <SectionCard title="Product Contribution (Pareto)" subtitle="From product-contribution">
// // //               {productData.length === 0 ? (
// // //                 <div className="h-[320px]">
// // //                   <EmptyState label="No product data available" />
// // //                 </div>
// // //               ) : (
// // //                 <div className="h-[320px]">
// // //                   <ResponsiveContainer width="100%" height="100%">
// // //                     <BarChart data={productData} margin={{ bottom: 40 }}>
// // //                       <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
// // //                       <XAxis
// // //                         dataKey="product"
// // //                         tick={{ fontSize: 10, fill: "#64748b" }}
// // //                         angle={-25}
// // //                         textAnchor="end"
// // //                         height={60}
// // //                         interval={0}
// // //                         axisLine={false}
// // //                         tickLine={false}
// // //                         tickFormatter={(v) => (v.length > 12 ? v.slice(0, 12) + "…" : v)}
// // //                       />
// // //                       <YAxis
// // //                         yAxisId="left"
// // //                         tick={{ fontSize: 11, fill: "#94a3b8" }}
// // //                         axisLine={false}
// // //                         tickLine={false}
// // //                       />
// // //                       <YAxis
// // //                         yAxisId="right"
// // //                         orientation="right"
// // //                         tick={{ fontSize: 11, fill: "#94a3b8" }}
// // //                         axisLine={false}
// // //                         tickLine={false}
// // //                       />
// // //                       <Tooltip
// // //                         contentStyle={{
// // //                           borderRadius: 12,
// // //                           border: "1px solid #e2e8f0",
// // //                           boxShadow: "0 10px 30px -6px rgb(15 23 42 / 0.12)",
// // //                           fontSize: 12,
// // //                         }}
// // //                         formatter={(v: number, name: string) =>
// // //                           name === "sales" ? [formatCurrency(v), "Sales"] : [`${v}%`, "Cumulative"]
// // //                         }
// // //                       />
// // //                       <Legend wrapperStyle={{ fontSize: 12 }} />
// // //                       <ReferenceLine
// // //                         yAxisId="right"
// // //                         y={80}
// // //                         stroke="#10b981"
// // //                         strokeDasharray="4 4"
// // //                         label={{ value: "80%", position: "insideTopRight", fill: "#10b981", fontSize: 11 }}
// // //                       />
// // //                       <Bar yAxisId="left" dataKey="sales" fill="#4f46e5" radius={[6, 6, 0, 0]} name="Sales" maxBarSize={44} />
// // //                       <Line
// // //                         yAxisId="right"
// // //                         type="monotone"
// // //                         dataKey="cumulative"
// // //                         stroke="#ef4444"
// // //                         strokeWidth={2.5}
// // //                         name="Cumulative %"
// // //                         dot={{ r: 3, strokeWidth: 2, stroke: "#fff" }}
// // //                       />
// // //                     </BarChart>
// // //                   </ResponsiveContainer>
// // //                 </div>
// // //               )}
// // //             </SectionCard>
// // //           </div>

// // //           {/* Top Products + Goals */}
// // //           <div className="col-span-12 xl:col-span-4 space-y-5">
// // //             <SectionCard title="Top Products" subtitle="By revenue contribution">
// // //               {productData.length === 0 ? (
// // //                 <EmptyState label="No product data" />
// // //               ) : (
// // //                 <div className="space-y-3.5">
// // //                   {productData.slice(0, 5).map((item, i) => {
// // //                     const max = productData[0]?.sales || 1
// // //                     const pct = (item.sales / max) * 100
// // //                     return (
// // //                       <div key={item.product + i}>
// // //                         <div className="flex justify-between text-sm mb-1">
// // //                           <div className="flex items-center gap-2 truncate">
// // //                             <span
// // //                               className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
// // //                                 i === 0
// // //                                   ? "bg-indigo-600 text-white"
// // //                                   : "bg-indigo-100 text-indigo-700"
// // //                               }`}
// // //                             >
// // //                               #{i + 1}
// // //                             </span>
// // //                             <span className="font-medium text-gray-800 truncate">{item.product}</span>
// // //                           </div>
// // //                           <span className="font-semibold text-indigo-600 whitespace-nowrap ml-2 tabular-nums">
// // //                             {formatCompact(item.sales)}
// // //                           </span>
// // //                         </div>
// // //                         <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
// // //                           <motion.div
// // //                             initial={{ width: 0 }}
// // //                             animate={{ width: `${pct}%` }}
// // //                             transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
// // //                             className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
// // //                           />
// // //                         </div>
// // //                         <p className="text-[10px] text-gray-400 text-right mt-0.5 tabular-nums">
// // //                           {item.cumulative?.toFixed(1) ?? 0}% cumulative
// // //                         </p>
// // //                       </div>
// // //                     )
// // //                   })}
// // //                 </div>
// // //               )}
// // //             </SectionCard>

// // //             <SectionCard title="Goal Progress" subtitle="This month">
// // //               <div className="space-y-4">
// // //                 {MOCK_GOALS.map((g) => (
// // //                   <div key={g.name}>
// // //                     <div className="flex justify-between text-sm mb-1.5">
// // //                       <span className="text-gray-600">{g.name}</span>
// // //                       <span className="font-semibold text-gray-900 tabular-nums">{g.value}%</span>
// // //                     </div>
// // //                     <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
// // //                       <motion.div
// // //                         initial={{ width: 0 }}
// // //                         animate={{ width: `${g.value}%` }}
// // //                         transition={{ duration: 1, ease: "easeOut" }}
// // //                         className="h-full rounded-full"
// // //                         style={{ backgroundColor: g.color }}
// // //                       />
// // //                     </div>
// // //                   </div>
// // //                 ))}
// // //               </div>
// // //             </SectionCard>
// // //           </div>

// // //           {/* Live Alerts (mock) */}
// // //           <div className="col-span-12">
// // //             <SectionCard
// // //               title="Live Alerts"
// // //               subtitle={`${MOCK_ALERTS.length} active`}
// // //               action={
// // //                 <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400">
// // //                   <Sparkles size={11} />
// // //                   Updated {timeAgo()}
// // //                 </div>
// // //               }
// // //             >
// // //               <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
// // //                 {MOCK_ALERTS.map((alert) => (
// // //                   <motion.div
// // //                     key={alert.id}
// // //                     whileHover={{ scale: 1.02, y: -2 }}
// // //                     className={`min-w-[280px] flex-shrink-0 rounded-xl p-4 border-l-4 shadow-sm ${
// // //                       alert.level === "critical"
// // //                         ? "bg-rose-50/70 border-rose-500"
// // //                         : alert.level === "warning"
// // //                         ? "bg-amber-50/70 border-amber-500"
// // //                         : "bg-sky-50/70 border-sky-500"
// // //                     }`}
// // //                   >
// // //                     <div className="flex items-start gap-3">
// // //                       <div className="mt-0.5 relative">
// // //                         {alert.level === "critical" && (
// // //                           <span className="absolute -inset-1 rounded-full bg-rose-400/30 animate-ping" />
// // //                         )}
// // //                         <span className="relative">
// // //                           {alert.level === "critical" && <AlertTriangle size={16} className="text-rose-600" />}
// // //                           {alert.level === "warning" && <Zap size={16} className="text-amber-600" />}
// // //                           {alert.level === "info" && <Activity size={16} className="text-sky-600" />}
// // //                         </span>
// // //                       </div>
// // //                       <div>
// // //                         <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
// // //                           {alert.level}
// // //                         </p>
// // //                         <p className="text-sm text-gray-800 mt-0.5 leading-snug">{alert.message}</p>
// // //                         <p className="text-[10px] text-gray-400 mt-1.5">{alert.time}</p>
// // //                       </div>
// // //                     </div>
// // //                   </motion.div>
// // //                 ))}
// // //               </div>
// // //             </SectionCard>
// // //           </div>

// // //           {/* Activity + Funnel + Team (mock) */}
// // //           <div className="col-span-12 lg:col-span-4">
// // //             <SectionCard title="Recent Activity" subtitle="Real-time feed">
// // //               <div className="relative space-y-4 max-h-[320px] overflow-y-auto pr-1">
// // //                 <div className="absolute left-4 top-1 bottom-1 w-px bg-gray-100" />
// // //                 {MOCK_ACTIVITY.map((item) => (
// // //                   <div key={item.id} className="relative flex gap-3">
// // //                     <div
// // //                       className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ring-4 ring-white ${
// // //                         item.type === "payment"
// // //                           ? "bg-emerald-500"
// // //                           : item.type === "order"
// // //                           ? "bg-indigo-500"
// // //                           : item.type === "stock"
// // //                           ? "bg-amber-500"
// // //                           : "bg-rose-500"
// // //                       }`}
// // //                     >
// // //                       {item.user[0]}
// // //                     </div>
// // //                     <div className="flex-1 min-w-0 pt-0.5">
// // //                       <p className="text-sm text-gray-800 leading-snug">
// // //                         <span className="font-medium">{item.user}</span> {item.action}
// // //                       </p>
// // //                       <p className="text-[11px] text-gray-400 mt-0.5">{item.time}</p>
// // //                     </div>
// // //                   </div>
// // //                 ))}
// // //               </div>
// // //             </SectionCard>
// // //           </div>

// // //           <div className="col-span-12 lg:col-span-4">
// // //             <SectionCard title="Sales Funnel" subtitle="Conversion pipeline">
// // //               <div className="space-y-3">
// // //                 {FUNNEL_DATA.map((stage, i) => {
// // //                   const width = (stage.value / FUNNEL_DATA[0].value) * 100
// // //                   return (
// // //                     <div key={stage.name}>
// // //                       <div className="flex justify-between text-xs mb-1">
// // //                         <span className="font-medium text-gray-700">{stage.name}</span>
// // //                         <span className="text-gray-500 tabular-nums">{stage.value.toLocaleString()}</span>
// // //                       </div>
// // //                       <div className="h-8 bg-gray-50 rounded-lg overflow-hidden">
// // //                         <motion.div
// // //                           initial={{ width: 0 }}
// // //                           animate={{ width: `${width}%` }}
// // //                           transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
// // //                           className="h-full rounded-lg flex items-center px-3"
// // //                           style={{ backgroundColor: stage.fill }}
// // //                         >
// // //                           <span className="text-[11px] font-semibold text-white tabular-nums">
// // //                             {((stage.value / FUNNEL_DATA[0].value) * 100).toFixed(0)}%
// // //                           </span>
// // //                         </motion.div>
// // //                       </div>
// // //                     </div>
// // //                   )
// // //                 })}
// // //               </div>
// // //             </SectionCard>
// // //           </div>

// // //           <div className="col-span-12 lg:col-span-4">
// // //             <SectionCard title="Team Performance" subtitle="Sales vs Target">
// // //               <div className="space-y-4">
// // //                 {TEAM_DATA.map((m, i) => {
// // //                   const pct = Math.min((m.sales / m.target) * 100, 100)
// // //                   return (
// // //                     <div key={m.name}>
// // //                       <div className="flex justify-between text-sm mb-1">
// // //                         <div className="flex items-center gap-2">
// // //                           <span className="w-5 h-5 rounded-md bg-gray-100 text-gray-500 text-[10px] font-bold flex items-center justify-center">
// // //                             {i + 1}
// // //                           </span>
// // //                           <span className="font-medium text-gray-800">{m.name}</span>
// // //                         </div>
// // //                         <span className="text-gray-500 text-xs tabular-nums">
// // //                           {formatCompact(m.sales)} / {formatCompact(m.target)}
// // //                         </span>
// // //                       </div>
// // //                       <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
// // //                         <motion.div
// // //                           initial={{ width: 0 }}
// // //                           animate={{ width: `${pct}%` }}
// // //                           transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
// // //                           className={`h-full rounded-full ${
// // //                             pct >= 90 ? "bg-emerald-500" : pct >= 70 ? "bg-indigo-500" : "bg-amber-500"
// // //                           }`}
// // //                         />
// // //                       </div>
// // //                     </div>
// // //                   )
// // //                 })}
// // //               </div>
// // //             </SectionCard>
// // //           </div>
// // //         </div>
// // //       </main>

// // //       {/* ═══════════════════════════════════════
// // //           MODALS
// // //       ═══════════════════════════════════════ */}

// // //       {/* ─── REVENUE MODAL ─── */}
// // //       <AnimatePresence>
// // //         {openRevenue && (
// // //           <motion.div
// // //             initial={{ opacity: 0 }}
// // //             animate={{ opacity: 1 }}
// // //             exit={{ opacity: 0 }}
// // //             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// // //             onClick={() => setOpenRevenue(false)}
// // //           >
// // //             <motion.div
// // //               initial={{ scale: 0.96, opacity: 0, y: 8 }}
// // //               animate={{ scale: 1, opacity: 1, y: 0 }}
// // //               exit={{ scale: 0.96, opacity: 0, y: 8 }}
// // //               transition={{ duration: 0.2, ease: "easeOut" }}
// // //               onClick={(e) => e.stopPropagation()}
// // //               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-4xl max-h-[80vh] flex flex-col"
// // //             >
// // //               {/* HEADER */}
// // //               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
// // //                 <div className="flex items-center gap-2.5">
// // //                   <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
// // //                     <DollarSign size={16} />
// // //                   </div>
// // //                   <div>
// // //                     <h2 className="text-base font-bold text-gray-900">Revenue Details</h2>
// // //                     <p className="text-xs text-gray-400">
// // //                       {globalStart} → {globalEnd}
// // //                     </p>
// // //                   </div>
// // //                 </div>
// // //                 <button
// // //                   onClick={() => setOpenRevenue(false)}
// // //                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// // //                 >
// // //                   <X size={18} />
// // //                 </button>
// // //               </div>

// // //               {/* BODY */}
// // //               <div className="flex-1 overflow-y-auto px-5 py-4">
// // //                 {revenueLoading ? (
// // //                   <div className="py-16 flex flex-col items-center justify-center gap-3">
// // //                     <div className="relative w-8 h-8">
// // //                       <div className="absolute inset-0 border-4 border-indigo-100 rounded-full" />
// // //                       <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
// // //                     </div>
// // //                     <p className="text-sm text-gray-400 font-medium">Loading revenue…</p>
// // //                   </div>
// // //                 ) : revenueDetails.length === 0 ? (
// // //                   <EmptyState
// // //                     label="No revenue found"
// // //                     hint="No invoices found for the selected period"
// // //                   />
// // //                 ) : (
// // //                   <div className="overflow-x-auto">
// // //                     <table className="w-full text-sm">
// // //                       <thead>
// // //                         <tr className="border-b border-gray-100">
// // //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                             Invoice
// // //                           </th>
// // //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                             Customer
// // //                           </th>
// // //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                             Date
// // //                           </th>
// // //                           <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
// // //                             Amount
// // //                           </th>
// // //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                             Status
// // //                           </th>
// // //                         </tr>
// // //                       </thead>
// // //                       <tbody>
// // //                         {revenueDetails.map((item) => (
// // //                           <tr
// // //                             key={String(item.id)}
// // //                             className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
// // //                           >
// // //                             <td className="px-3 py-3 font-medium text-gray-900">
// // //                               {item.invoice_no || "-"}
// // //                             </td>
// // //                             <td className="px-3 py-3 text-gray-700">
// // //                               {item.customer_name || "-"}
// // //                             </td>
// // //                             <td className="px-3 py-3 text-gray-500">
// // //                               {item.invoice_date
// // //                                 ? new Date(item.invoice_date).toLocaleDateString("en-IN")
// // //                                 : "-"}
// // //                             </td>
// // //                             <td className="px-3 py-3 text-right font-semibold text-indigo-600 tabular-nums">
// // //                               {formatCurrency(Number(item.amount || 0))}
// // //                             </td>
// // //                             <td className="px-3 py-3">
// // //                               <span className="px-2 py-1 rounded-lg bg-gray-100 text-xs text-gray-600 font-medium">
// // //                                 {item.status || "-"}
// // //                               </span>
// // //                             </td>
// // //                           </tr>
// // //                         ))}
// // //                       </tbody>
// // //                     </table>
// // //                   </div>
// // //                 )}
// // //               </div>

// // //               {/* FOOTER */}
// // //               <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
// // //                 <div>
// // //                   <span className="text-xs text-gray-400">Total Revenue</span>
// // //                   <p className="text-lg font-bold text-gray-900 tabular-nums">
// // //                     {formatCurrency(
// // //                       revenueDetails.reduce((sum, item) => sum + Number(item.amount || 0), 0)
// // //                     )}
// // //                   </p>
// // //                 </div>
// // //                 <button
// // //                   onClick={() => {
// // //                     setOpenRevenue(false)
// // //                     navigate("/invoices")
// // //                   }}
// // //                   className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 shadow-sm shadow-indigo-200"
// // //                 >
// // //                   View Invoices
// // //                   <ChevronRight size={16} />
// // //                 </button>
// // //               </div>
// // //             </motion.div>
// // //           </motion.div>
// // //         )}
// // //       </AnimatePresence>

// // //       {/* ─── COLLECTIONS MODAL ─── */}
// // //       <AnimatePresence>
// // //         {openCollections && (
// // //           <motion.div
// // //             initial={{ opacity: 0 }}
// // //             animate={{ opacity: 1 }}
// // //             exit={{ opacity: 0 }}
// // //             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// // //             onClick={() => setOpenCollections(false)}
// // //           >
// // //             <motion.div
// // //               initial={{ scale: 0.96, opacity: 0, y: 8 }}
// // //               animate={{ scale: 1, opacity: 1, y: 0 }}
// // //               exit={{ scale: 0.96, opacity: 0, y: 8 }}
// // //               transition={{ duration: 0.2, ease: "easeOut" }}
// // //               onClick={(e) => e.stopPropagation()}
// // //               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-5xl max-h-[85vh] flex flex-col"
// // //             >
// // //               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
// // //                 <div className="flex items-center gap-2.5">
// // //                   <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
// // //                     <CreditCard size={16} />
// // //                   </div>
// // //                   <div>
// // //                     <h2 className="text-base font-bold text-gray-900">
// // //                       Collection Details
// // //                     </h2>
// // //                     <p className="text-xs text-gray-400">
// // //                       {globalStart} → {globalEnd}
// // //                     </p>
// // //                   </div>
// // //                 </div>

// // //                 <button
// // //                   onClick={() => setOpenCollections(false)}
// // //                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// // //                 >
// // //                   <X size={18} />
// // //                 </button>
// // //               </div>

// // //               <div className="flex-1 overflow-y-auto px-5 py-4">
// // //                 {collectionLoading ? (
// // //                   <div className="py-16 flex flex-col items-center justify-center gap-3">
// // //                     <div className="relative w-8 h-8">
// // //                       <div className="absolute inset-0 border-4 border-emerald-100 rounded-full" />
// // //                       <div className="absolute inset-0 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
// // //                     </div>
// // //                     <p className="text-sm text-gray-400 font-medium">
// // //                       Loading collections…
// // //                     </p>
// // //                   </div>
// // //                 ) : collectionDetails.length === 0 ? (
// // //                   <EmptyState
// // //                     label="No collections found"
// // //                     hint="No payments were recorded for the selected period"
// // //                   />
// // //                 ) : (
// // //                   <div className="overflow-x-auto">
// // //                     <table className="w-full text-sm">
// // //                       <thead>
// // //                         <tr className="border-b border-gray-100">
// // //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                             Receipt / Reference
// // //                           </th>
// // //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                             Customer
// // //                           </th>
// // //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                             Date
// // //                           </th>
// // //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                             Mode
// // //                           </th>
// // //                           <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
// // //                             Amount
// // //                           </th>
// // //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                             Status
// // //                           </th>
// // //                         </tr>
// // //                       </thead>

// // //                       <tbody>
// // //                         {collectionDetails.map((item, index) => {
// // //                           const amount = Number(
// // //                             item.amount ??
// // //                             item.paid_amount ??
// // //                             item.collection_amount ??
// // //                             item.received_amount ??
// // //                             item.payment_amount ??
// // //                             0
// // //                           ) || 0

// // //                           const date =
// // //                             item.collection_date ??
// // //                             item.payment_date ??
// // //                             item.receipt_date ??
// // //                             item.date ??
// // //                             item.created_at

// // //                           return (
// // //                             <tr
// // //                               key={String(item.id ?? item.payment_id ?? item.receipt_id ?? index)}
// // //                               className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
// // //                             >
// // //                               <td className="px-3 py-3 font-medium text-gray-900">
// // //                                 {item.receipt_no ??
// // //                                   item.receipt_number ??
// // //                                   item.payment_no ??
// // //                                   item.reference_no ??
// // //                                   item.id ??
// // //                                   "-"}
// // //                               </td>

// // //                               <td className="px-3 py-3 text-gray-700">
// // //                                 {item.customer_name ??
// // //                                   item.customer ??
// // //                                   item.customer?.name ??
// // //                                   "-"}
// // //                               </td>

// // //                               <td className="px-3 py-3 text-gray-500">
// // //                                 {date
// // //                                   ? new Date(date).toLocaleDateString("en-IN")
// // //                                   : "-"}
// // //                               </td>

// // //                               <td className="px-3 py-3 text-gray-500">
// // //                                 {item.payment_mode ??
// // //                                   item.payment_method ??
// // //                                   item.mode ??
// // //                                   "-"}
// // //                               </td>

// // //                               <td className="px-3 py-3 text-right font-semibold text-emerald-600 tabular-nums">
// // //                                 {formatCurrency(amount)}
// // //                               </td>

// // //                               <td className="px-3 py-3">
// // //                                 <span className="px-2 py-1 rounded-lg bg-gray-100 text-xs text-gray-600 font-medium">
// // //                                   {item.status ?? "Collected"}
// // //                                 </span>
// // //                               </td>
// // //                             </tr>
// // //                           )
// // //                         })}
// // //                       </tbody>
// // //                     </table>
// // //                   </div>
// // //                 )}
// // //               </div>

// // //               <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
// // //                 <div>
// // //                   <span className="text-xs text-gray-400">
// // //                     Total Collections
// // //                   </span>
// // //                   <p className="text-lg font-bold text-gray-900 tabular-nums">
// // //                     {formatCurrency(
// // //                       collectionDetails.reduce((sum, item) => {
// // //                         const amount = Number(
// // //                           item.amount ??
// // //                           item.paid_amount ??
// // //                           item.collection_amount ??
// // //                           item.received_amount ??
// // //                           item.payment_amount ??
// // //                           0
// // //                         ) || 0
// // //                         return sum + amount
// // //                       }, 0)
// // //                     )}
// // //                   </p>
// // //                 </div>

// // //                 <button
// // //                   onClick={() => {
// // //                     setOpenCollections(false)
// // //                     navigate("/sales-payments")
// // //                   }}
// // //                   className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 shadow-sm shadow-emerald-200"
// // //                 >
// // //                   View All Collections
// // //                   <ChevronRight size={16} />
// // //                 </button>
// // //               </div>
// // //             </motion.div>
// // //           </motion.div>
// // //         )}
// // //       </AnimatePresence>

// // //       {/* ─── OUTSTANDING MODAL ─── */}
// // //       <AnimatePresence>
// // //         {openOutstanding && (
// // //           <motion.div
// // //             initial={{ opacity: 0 }}
// // //             animate={{ opacity: 1 }}
// // //             exit={{ opacity: 0 }}
// // //             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// // //             onClick={() => setOpenOutstanding(false)}
// // //           >
// // //             <motion.div
// // //               initial={{ scale: 0.96, opacity: 0, y: 8 }}
// // //               animate={{ scale: 1, opacity: 1, y: 0 }}
// // //               exit={{ scale: 0.96, opacity: 0, y: 8 }}
// // //               transition={{ duration: 0.2, ease: "easeOut" }}
// // //               onClick={(e) => e.stopPropagation()}
// // //               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
// // //             >
// // //               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
// // //                 <div className="flex items-center gap-2.5">
// // //                   <div className="p-2 rounded-lg bg-rose-50 text-rose-500">
// // //                     <AlertTriangle size={16} />
// // //                   </div>
// // //                   <h2 className="text-base font-bold text-gray-900">Outstanding Customers</h2>
// // //                 </div>
// // //                 <button
// // //                   onClick={() => setOpenOutstanding(false)}
// // //                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// // //                 >
// // //                   <X size={18} />
// // //                 </button>
// // //               </div>

// // //               <div className="px-5 py-3">
// // //                 <div className="relative">
// // //                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// // //                   <input
// // //                     value={searchOutstanding}
// // //                     onChange={(e) => setSearchOutstanding(e.target.value)}
// // //                     placeholder="Search customer..."
// // //                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
// // //                   />
// // //                 </div>
// // //               </div>

// // //               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
// // //                 {outstandingCustomers.length === 0 ? (
// // //                   <EmptyState label="No outstanding customers" />
// // //                 ) : (
// // //                   outstandingCustomers
// // //                     .filter((c) =>
// // //                       c.name
// // //                         ?.toLowerCase()
// // //                         .includes(searchOutstanding.toLowerCase())
// // //                     )
// // //                     .map((c) => (
// // //                       <div
// // //                         key={String(c.id)}
// // //                         className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
// // //                       >
// // //                         <div>
// // //                           <p className="text-sm font-medium text-gray-900">
// // //                             {c.name}
// // //                           </p>

// // //                           <p className="text-xs text-gray-400">
// // //                             {c.beat || "Unassigned"} Beat
// // //                           </p>

// // //                           {c.credit_exceeded && (
// // //                             <p className="text-[10px] text-rose-500 mt-0.5 font-medium">
// // //                               Credit limit exceeded
// // //                             </p>
// // //                           )}
// // //                         </div>

// // //                         <span
// // //                           className={`text-sm font-semibold tabular-nums ${
// // //                             c.credit_exceeded
// // //                               ? "text-rose-600"
// // //                               : "text-gray-700"
// // //                           }`}
// // //                         >
// // //                           {formatCurrency(c.due)}
// // //                         </span>
// // //                       </div>
// // //                     ))
// // //                 )}
// // //               </div>

// // //               <div className="px-5 py-4 border-t border-gray-100">
// // //                 <button
// // //                   onClick={() => navigate("/reports/outstanding")}
// // //                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
// // //                 >
// // //                   View Full Report <ChevronRight size={16} />
// // //                 </button>
// // //               </div>
// // //             </motion.div>
// // //           </motion.div>
// // //         )}
// // //       </AnimatePresence>

// // //       {/* ─── LOW STOCK MODAL ─── */}
// // //       <AnimatePresence>
// // //         {openLowStock && (
// // //           <motion.div
// // //             initial={{ opacity: 0 }}
// // //             animate={{ opacity: 1 }}
// // //             exit={{ opacity: 0 }}
// // //             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// // //             onClick={() => setOpenLowStock(false)}
// // //           >
// // //             <motion.div
// // //               initial={{ scale: 0.96, opacity: 0, y: 8 }}
// // //               animate={{ scale: 1, opacity: 1, y: 0 }}
// // //               exit={{ scale: 0.96, opacity: 0, y: 8 }}
// // //               transition={{ duration: 0.2, ease: "easeOut" }}
// // //               onClick={(e) => e.stopPropagation()}
// // //               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
// // //             >
// // //               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
// // //                 <div className="flex items-center gap-2.5">
// // //                   <div className="p-2 rounded-lg bg-amber-50 text-amber-500">
// // //                     <Package size={16} />
// // //                   </div>
// // //                   <div>
// // //                     <h2 className="text-base font-bold text-gray-900">Low Stock Products</h2>
// // //                     <p className="text-xs text-gray-400">{lowStockList.length} items need attention</p>
// // //                   </div>
// // //                 </div>
// // //                 <button
// // //                   onClick={() => setOpenLowStock(false)}
// // //                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// // //                 >
// // //                   <X size={18} />
// // //                 </button>
// // //               </div>

// // //               <div className="px-5 py-3">
// // //                 <div className="relative">
// // //                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// // //                   <input
// // //                     value={searchLowStock}
// // //                     onChange={(e) => setSearchLowStock(e.target.value)}
// // //                     placeholder="Search product..."
// // //                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
// // //                   />
// // //                 </div>
// // //               </div>

// // //               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
// // //                 {lowStockList.length === 0 ? (
// // //                   <EmptyState label="No low stock items" />
// // //                 ) : (
// // //                   lowStockList
// // //                     .filter((item) =>
// // //                       item.name.toLowerCase().includes(searchLowStock.toLowerCase())
// // //                     )
// // //                     .map((item) => (
// // //                       <div
// // //                         key={String(item.id)}
// // //                         className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
// // //                       >
// // //                         <div>
// // //                           <p className="text-sm font-medium text-gray-900">{item.name}</p>
// // //                           <p className="text-xs text-gray-400">
// // //                             Min: {item.min} {item.unit}
// // //                           </p>
// // //                         </div>
// // //                         <span
// // //                           className={`text-sm font-semibold tabular-nums ${
// // //                             item.current <= item.min ? "text-rose-600" : "text-amber-600"
// // //                           }`}
// // //                         >
// // //                           {item.current} {item.unit}
// // //                         </span>
// // //                       </div>
// // //                     ))
// // //                 )}
// // //               </div>

// // //               <div className="px-5 py-4 border-t border-gray-100">
// // //                 <button
// // //                   onClick={() => navigate("/products")}
// // //                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
// // //                 >
// // //                   Go to Products <ChevronRight size={16} />
// // //                 </button>
// // //               </div>
// // //             </motion.div>
// // //           </motion.div>
// // //         )}
// // //       </AnimatePresence>
// // //       {/* ─── PENDING ORDERS MODAL ─── */}
// // // <AnimatePresence>
// // //   {openPendingOrders && (
// // //     <motion.div
// // //       initial={{ opacity: 0 }}
// // //       animate={{ opacity: 1 }}
// // //       exit={{ opacity: 0 }}
// // //       className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// // //       onClick={() => setOpenPendingOrders(false)}
// // //     >
// // //       <motion.div
// // //         initial={{ scale: 0.96, opacity: 0, y: 8 }}
// // //         animate={{ scale: 1, opacity: 1, y: 0 }}
// // //         exit={{ scale: 0.96, opacity: 0, y: 8 }}
// // //         transition={{
// // //           duration: 0.2,
// // //           ease: "easeOut"
// // //         }}
// // //         onClick={(e) => e.stopPropagation()}
// // //         className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-4xl max-h-[80vh] flex flex-col"
// // //       >

// // //         {/* HEADER */}
// // //         <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">

// // //           <div className="flex items-center gap-2.5">

// // //             <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
// // //               <ShoppingCart size={16} />
// // //             </div>

// // //             <div>
// // //               <h2 className="text-base font-bold text-gray-900">
// // //                 Pending Orders
// // //               </h2>

// // //               <p className="text-xs text-gray-400">
// // //                 {pendingOrders.length} orders awaiting processing
// // //               </p>
// // //             </div>

// // //           </div>

// // //           <button
// // //             onClick={() => setOpenPendingOrders(false)}
// // //             className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// // //           >
// // //             <X size={18} />
// // //           </button>

// // //         </div>

// // //         {/* BODY */}
// // //         <div className="flex-1 overflow-y-auto px-5 py-4">

// // //           {pendingOrdersLoading ? (

// // //             <div className="py-16 flex flex-col items-center justify-center gap-3">

// // //               <div className="relative w-8 h-8">
// // //                 <div className="absolute inset-0 border-4 border-amber-100 rounded-full" />

// // //                 <div className="absolute inset-0 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
// // //               </div>

// // //               <p className="text-sm text-gray-400 font-medium">
// // //                 Loading pending orders…
// // //               </p>

// // //             </div>

// // //           ) : pendingOrders.length === 0 ? (

// // //             <EmptyState
// // //               label="No pending orders"
// // //               hint="All orders are currently processed"
// // //             />

// // //           ) : (

// // //             <div className="overflow-x-auto">

// // //               <table className="w-full text-sm">

// // //                 <thead>
// // //                   <tr className="border-b border-gray-100">

// // //                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                       Order
// // //                     </th>

// // //                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                       Customer
// // //                     </th>

// // //                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                       Date
// // //                     </th>

// // //                     <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
// // //                       Amount
// // //                     </th>

// // //                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// // //                       Status
// // //                     </th>

// // //                   </tr>
// // //                 </thead>

// // //                 <tbody>

// // //                   {pendingOrders.map((order) => (

// // //                     <tr
// // //                       key={String(order.id)}
// // //                       className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
// // //                     >

// // //                       <td className="px-3 py-3 font-medium text-gray-900">
// // //                         {order.order_no || `#${order.id}`}
// // //                       </td>

// // //                       <td className="px-3 py-3 text-gray-700">
// // //                         {order.customer_name || "-"}
// // //                       </td>

// // //                       <td className="px-3 py-3 text-gray-500">
// // //                         {order.order_date
// // //                           ? new Date(
// // //                               order.order_date
// // //                             ).toLocaleDateString("en-IN")
// // //                           : "-"
// // //                         }
// // //                       </td>

// // //                       <td className="px-3 py-3 text-right font-semibold text-gray-900">
// // //                         {formatCurrency(
// // //                           Number(order.amount || 0)
// // //                         )}
// // //                       </td>

// // //                       <td className="px-3 py-3">

// // //                         <span className="px-2 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-medium">
// // //                           {order.status}
// // //                         </span>

// // //                       </td>

// // //                     </tr>

// // //                   ))}

// // //                 </tbody>

// // //               </table>

// // //             </div>

// // //           )}

// // //         </div>

// // //         {/* FOOTER */}
// // //         <div className="px-5 py-4 border-t border-gray-100 flex justify-between items-center">

// // //           <div>
// // //             <span className="text-xs text-gray-400">
// // //               Total Pending
// // //             </span>

// // //             <p className="text-lg font-bold text-gray-900">
// // //               {pendingOrders.length}
// // //             </p>
// // //           </div>

// // //           <button
// // //             onClick={() => {
// // //               setOpenPendingOrders(false)
// // //               navigate("/orders")
// // //             }}
// // //             className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2"
// // //           >
// // //             View All Orders
// // //             <ChevronRight size={16} />
// // //           </button>

// // //         </div>

// // //       </motion.div>
// // //     </motion.div>
// // //   )}
// // // </AnimatePresence>
// // //       {/* ─── ACTIVE CUSTOMERS MODAL ─── */}
// // //       <AnimatePresence>
// // //         {openCustomers && (
// // //           <motion.div
// // //             initial={{ opacity: 0 }}
// // //             animate={{ opacity: 1 }}
// // //             exit={{ opacity: 0 }}
// // //             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// // //             onClick={() => setOpenCustomers(false)}
// // //           >
// // //             <motion.div
// // //               initial={{ scale: 0.96, opacity: 0, y: 8 }}
// // //               animate={{ scale: 1, opacity: 1, y: 0 }}
// // //               exit={{ scale: 0.96, opacity: 0, y: 8 }}
// // //               transition={{ duration: 0.2, ease: "easeOut" }}
// // //               onClick={(e) => e.stopPropagation()}
// // //               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
// // //             >
// // //               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
// // //                 <div className="flex items-center gap-2.5">
// // //                   <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
// // //                     <Users size={16} />
// // //                   </div>
// // //                   <div>
// // //                     <h2 className="text-base font-bold text-gray-900">Active Customers</h2>
// // //                     <p className="text-xs text-gray-400">{customers.length} customers</p>
// // //                   </div>
// // //                 </div>
// // //                 <button
// // //                   onClick={() => setOpenCustomers(false)}
// // //                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// // //                 >
// // //                   <X size={18} />
// // //                 </button>
// // //               </div>

// // //               <div className="px-5 py-3">
// // //                 <div className="relative">
// // //                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// // //                   <input
// // //                     value={searchCustomers}
// // //                     onChange={(e) => setSearchCustomers(e.target.value)}
// // //                     placeholder="Search customer..."
// // //                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
// // //                   />
// // //                 </div>
// // //               </div>

// // //               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
// // //                 {customers.length === 0 ? (
// // //                   <EmptyState
// // //                     label="No customer data loaded"
// // //                     hint="Check /dashboard/active-customers endpoint"
// // //                   />
// // //                 ) : (
// // //                   customers
// // //                     .filter((c) =>
// // //                       c.name?.toLowerCase().includes(searchCustomers.toLowerCase())
// // //                     )
// // //                     .map((c) => (
// // //                       <div
// // //                         key={String(c.id)}
// // //                         className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
// // //                       >
// // //                         <div>
// // //                           <p className="text-sm font-medium text-gray-900">{c.name}</p>
// // //                           <p className="text-xs text-gray-400">
// // //                             {c.beat || "No beat"} {c.phone ? `• ${c.phone}` : ""}
// // //                           </p>
// // //                         </div>
// // //                         {c.outstanding !== undefined && (
// // //                           <span className="text-sm font-semibold text-gray-700 tabular-nums">
// // //                             {formatCurrency(c.outstanding)}
// // //                           </span>
// // //                         )}
// // //                       </div>
// // //                     ))
// // //                 )}
// // //               </div>

// // //               <div className="px-5 py-4 border-t border-gray-100">
// // //                 <button
// // //                   onClick={() => navigate("/customers")}
// // //                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
// // //                 >
// // //                   View All Customers <ChevronRight size={16} />
// // //                 </button>
// // //               </div>
// // //             </motion.div>
// // //           </motion.div>
// // //         )}
// // //       </AnimatePresence>
// // //     </div>
// // //   )
// // // }





// // // v2

// // "use client"

// // import {
// //   useState,
// //   useEffect,
// //   useMemo,
// //   memo,
// // } from "react"
// // import { useNavigate } from "react-router-dom"
// // import { api } from "@/lib/api"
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
// //   Zap,
// //   ChevronRight,
// //   Search,
// //   X,
// //   Calendar,
// //   ArrowUpRight,
// //   ArrowDownRight,
// //   Sparkles,
// //   Inbox,
// // } from "lucide-react"

// // // ─────────────────────────────────────────────
// // // TYPES
// // // ─────────────────────────────────────────────
// // interface ProductContribution {
// //   product: string
// //   sales: number
// //   cumulative: number
// // }

// // interface DashboardData {
// //   kpis: {
// //     revenueToday: number
// //     collectionsToday: number
// //     totalOutstanding: number
// //     pendingDispatch: number
// //     lowStockCount: number
// //   }
// //   alerts: {
// //     type: string
// //     level: "critical" | "warning" | "info"
// //     message: string
// //   }[]
// //   recentOrders: any[]
// //   stockSnapshot: {
// //     id?: string | number
// //     product?: string
// //     name?: string
// //     current_stock?: number
// //     stock?: number
// //     min_stock?: number
// //     reorder_level?: number
// //     unit?: string
// //   }[]
// //   trend: {
// //     date: string
// //     revenue: number
// //     collections?: number
// //   }[]
// //   paymentHealth: {
// //     name: string
// //     value: number
// //   }[]
// //   orderStatusDistribution: {
// //     name: string
// //     value: number
// //   }[]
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

// // interface CustomerItem {
// //   id: string | number
// //   name: string
// //   beat?: string
// //   phone?: string
// //   outstanding?: number
// //   last_order?: string
// // }

// // // ─────────────────────────────────────────────
// // // MOCK DATA (only remaining mock widgets)
// // // ─────────────────────────────────────────────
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

// // const timeAgo = () => {
// //   const d = new Date()
// //   return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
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
// //   accent = "indigo",
// // }: {
// //   title: string
// //   value: string
// //   change: number
// //   icon: any
// //   trend: "up" | "down"
// //   sparkData?: number[]
// //   onClick?: () => void
// //   accent?: "indigo" | "emerald" | "amber" | "rose"
// // }) {
// //   const accentMap: Record<string, { bg: string; text: string; ring: string; solid: string }> = {
// //     indigo: { bg: "bg-indigo-50", text: "text-indigo-600", ring: "group-hover:bg-indigo-600", solid: "#4f46e5" },
// //     emerald: { bg: "bg-emerald-50", text: "text-emerald-600", ring: "group-hover:bg-emerald-600", solid: "#10b981" },
// //     amber: { bg: "bg-amber-50", text: "text-amber-600", ring: "group-hover:bg-amber-600", solid: "#f59e0b" },
// //     rose: { bg: "bg-rose-50", text: "text-rose-600", ring: "group-hover:bg-rose-600", solid: "#e11d48" },
// //   }
// //   const a = accentMap[accent]

// //   return (
// //     <motion.div
// //       whileHover={{ y: -4 }}
// //       whileTap={{ scale: 0.98 }}
// //       onClick={onClick}
// //       className="relative bg-white rounded-2xl border border-gray-100 p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(79,70,229,0.15)] transition-shadow duration-300 cursor-pointer group overflow-hidden"
// //     >
// //       {/* ambient corner glow */}
// //       <div
// //         className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none"
// //         style={{ backgroundColor: a.solid }}
// //       />

// //       <div className="flex items-start justify-between relative">
// //         <div
// //           className={`p-2.5 rounded-xl ${a.bg} ${a.text} ${a.ring} group-hover:text-white transition-colors duration-300`}
// //         >
// //           <Icon size={20} strokeWidth={2.2} />
// //         </div>
// //         <div
// //           className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full tabular-nums ${
// //             trend === "up"
// //               ? "bg-emerald-50 text-emerald-600"
// //               : "bg-rose-50 text-rose-600"
// //           }`}
// //         >
// //           {trend === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
// //           {Math.abs(change)}%
// //         </div>
// //       </div>

// //       <div className="mt-4 relative">
// //         <p className="text-[13px] text-gray-500 font-medium tracking-tight">{title}</p>
// //         <p className="text-[26px] font-bold text-gray-900 mt-1 tracking-tight tabular-nums leading-none">
// //           {value}
// //         </p>
// //       </div>

// //       {sparkData && (
// //         <div className="mt-3.5 h-10 relative">
// //           <ResponsiveContainer width="100%" height="100%">
// //             <AreaChart data={sparkData.map((v, i) => ({ v, i }))}>
// //               <defs>
// //                 <linearGradient id={`spark-${title.replace(/\s/g, "")}`} x1="0" y1="0" x2="0" y2="1">
// //                   <stop offset="0%" stopColor={a.solid} stopOpacity={0.28} />
// //                   <stop offset="100%" stopColor={a.solid} stopOpacity={0} />
// //                 </linearGradient>
// //               </defs>
// //               <Area
// //                 type="monotone"
// //                 dataKey="v"
// //                 stroke={a.solid}
// //                 fill={`url(#spark-${title.replace(/\s/g, "")})`}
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
// //     <div
// //       className={`bg-white rounded-2xl border border-gray-100 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_4px_16px_-4px_rgba(15,23,42,0.08)] transition-shadow duration-300 ${className}`}
// //     >
// //       <div className="flex items-center justify-between px-5 pt-5 pb-3">
// //         <div>
// //           <h3 className="text-[13px] font-semibold text-gray-900 tracking-tight">{title}</h3>
// //           {subtitle && <p className="text-[11px] text-gray-400 mt-0.5">{subtitle}</p>}
// //         </div>
// //         {action}
// //       </div>
// //       <div className="px-5 pb-5">{children}</div>
// //     </div>
// //   )
// // })

// // const EmptyState = memo(function EmptyState({ label, hint }: { label: string; hint?: string }) {
// //   return (
// //     <div className="h-full min-h-[160px] flex flex-col items-center justify-center gap-2 text-gray-300">
// //       <Inbox size={26} strokeWidth={1.5} />
// //       <p className="text-sm text-gray-400 font-medium">{label}</p>
// //       {hint && <p className="text-[11px] text-gray-300">{hint}</p>}
// //     </div>
// //   )
// // })

// // // ─────────────────────────────────────────────
// // // MAIN DASHBOARD
// // // ─────────────────────────────────────────────
// // export default function AdvancedDashboard() {
// //   const navigate = useNavigate()
// //   // Applied date range used for API requests.
// //   const [globalStart, setGlobalStart] = useState("2026-08-11")
// //   const [globalEnd, setGlobalEnd] = useState("2026-08-17")

// //   // Draft date range used by the date picker until Apply is clicked.
// //   const [pendingStart, setPendingStart] = useState("2026-08-11")
// //   const [pendingEnd, setPendingEnd] = useState("2026-08-17")
// //   const [activePieIndex, setActivePieIndex] = useState(0)

// //   // Modals
// //   const [openRevenue, setOpenRevenue] = useState(false)
// //   const [openCollections, setOpenCollections] = useState(false)
// //   const [openOutstanding, setOpenOutstanding] = useState(false)
// //   const [openLowStock, setOpenLowStock] = useState(false)
// //   const [openCustomers, setOpenCustomers] = useState(false)
// //   const [openPendingOrders, setOpenPendingOrders] = useState(false)

// //   // Search for modals
// //   const [searchOutstanding, setSearchOutstanding] = useState("")
// //   const [searchLowStock, setSearchLowStock] = useState("")
// //   const [searchCustomers, setSearchCustomers] = useState("")

// //   const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
// //   const [productData, setProductData] = useState<ProductContribution[]>([])
// //   const [customers, setCustomers] = useState<CustomerItem[]>([])
// //   const [outstandingCustomers, setOutstandingCustomers] = useState<any[]>([])

// //   const [revenueDetails, setRevenueDetails] = useState<any[]>([])
// //   const [revenueLoading, setRevenueLoading] = useState(false)

// //   const [collectionDetails, setCollectionDetails] = useState<any[]>([])
// //   const [collectionLoading, setCollectionLoading] = useState(false)

// //   const [loading, setLoading] = useState(true)
// //   const [error, setError] = useState<string | null>(null)

// //   const [pendingOrders, setPendingOrders] = useState<any[]>([])
// //   const [pendingOrdersLoading, setPendingOrdersLoading] = useState(false)

// //   // ─── Fetch everything ───
// //   useEffect(() => {
// //     const fetchDashboard = async () => {
// //       try {
// //         setLoading(true)
// //         setError(null)

// //         // 1. Control room
// //         // Send the applied date range to the backend.
// //         const response = await api.get("/dashboard/control-room", {
// //           params: {
// //             start_date: globalStart,
// //             end_date: globalEnd,
// //           },
// //         })
// //         setDashboardData(response.data)

// //         // 1B. Collection details.
// //         // Loaded with the dashboard so the Revenue & Collections chart has
// //         // real collection values before the modal is opened.
// //         try {
// //           const collectionRes = await api.get("/dashboard/collection-details", {
// //             params: {
// //               start_date: globalStart,
// //               end_date: globalEnd,
// //             },
// //           })
// //           setCollectionDetails(collectionRes.data || [])
// //         } catch (err) {
// //           console.error("Collection API error:", err)
// //           setCollectionDetails([])
// //         }

// //         // 1C. Outstanding customers
// //         try {
// //           const outstandingRes = await api.get("/dashboard/outstanding")
// //           setOutstandingCustomers(outstandingRes.data || [])
// //         } catch (err) {
// //           console.error("Outstanding API error:", err)
// //           setOutstandingCustomers([])
// //         }

// //         // 2. Product contribution
// //         try {
// //           const prodRes = await api.get("/dashboard/product-contribution", {
// //             params: { start_date: globalStart, end_date: globalEnd },
// //           })
// //           setProductData(prodRes.data || [])
// //         } catch {
// //           setProductData([])
// //         }

// //         // 3. Active Customers (try common endpoints)
// //         try {
// //           const custRes = await api.get("/dashboard/active-customers")
// //           setCustomers(custRes.data || [])
// //         } catch {
// //           // fallback – try another common path
// //           try {
// //             const custRes2 = await api.get("/customers?status=active&limit=50")
// //             setCustomers(custRes2.data || [])
// //           } catch {
// //             setCustomers([])
// //           }
// //         }
// //       } catch (err) {
// //         console.error("Dashboard API error:", err)
// //         setError("Failed to load dashboard data")
// //       } finally {
// //         setLoading(false)
// //       }
// //     }

// //     fetchDashboard()
// //   }, [globalStart, globalEnd])

// //   // ─── Revenue details (fetched on demand when modal opens) ───
// //   const fetchRevenueDetails = async () => {
// //     try {
// //       setRevenueLoading(true)
// //       const response = await api.get("/dashboard/revenue-details", {
// //         params: {
// //           start_date: globalStart,
// //           end_date: globalEnd,
// //         },
// //       })
// //       setRevenueDetails(response.data || [])
// //     } catch (err) {
// //       console.error("Revenue API error:", err)
// //       setRevenueDetails([])
// //     } finally {
// //       setRevenueLoading(false)
// //     }
// //   }



// //   useEffect(() => {
// //     if (openRevenue) {
// //       fetchRevenueDetails()
// //     }
// //   }, [openRevenue, globalStart, globalEnd])


// //   const fetchPendingOrders = async () => {
// //     try {
// //       setPendingOrdersLoading(true)
  
// //       const response = await api.get(
// //         "/dashboard/pending-orders"
// //       )
  
// //       setPendingOrders(response.data || [])
  
// //     } catch (err) {
// //       console.error(
// //         "Pending Orders API error:",
// //         err
// //       )
  
// //       setPendingOrders([])
  
// //     } finally {
// //       setPendingOrdersLoading(false)
// //     }
// //   }


// //   useEffect(() => {
// //     if (openPendingOrders) {
// //       fetchPendingOrders()
// //     }
// //   }, [openPendingOrders])

// //   const fetchCollectionDetails = async () => {
// //     try {
// //       setCollectionLoading(true)
  
// //       const response = await api.get(
// //         "/dashboard/collection-details",
// //         {
// //           params: {
// //             start_date: globalStart,
// //             end_date: globalEnd,
// //           },
// //         }
// //       )
  
// //       setCollectionDetails(response.data || [])
// //     } catch (err) {
// //       console.error("Collection API error:", err)
// //       setCollectionDetails([])
// //     } finally {
// //       setCollectionLoading(false)
// //     }
// //   }


// //   useEffect(() => {
// //     if (openCollections) {
// //       fetchCollectionDetails()
// //     }
// //   }, [openCollections, globalStart, globalEnd])

// //   // ─── Derived ───
// //   // Revenue + Collections trend.
// //   // Revenue comes from /dashboard/control-room.
// //   // Collections are aggregated from /dashboard/collection-details so the
// //   // chart does not depend on a backend trend field being added immediately.
// //   // const chartData = useMemo(() => {
// //   //   const trend = Array.isArray(dashboardData?.trend)
// //   //     ? dashboardData.trend
// //   //     : []
  
// //   //   const trendMap = new Map(
// //   //     trend.map((item: any) => [
// //   //       String(item.date).slice(0, 10),
// //   //       {
// //   //         revenue: Number(item.revenue ?? 0),
// //   //         collections: Number(
// //   //           item.collections ??
// //   //           item.collection ??
// //   //           item.total_collections ??
// //   //           item.collected_amount ??
// //   //           0
// //   //         ),
// //   //       },
// //   //     ])
// //   //   )
  
// //   //   const result: {
// //   //     date: string
// //   //     revenue: number
// //   //     collections: number
// //   //   }[] = []
  
// //   //   const start = new Date(`${globalStart}T00:00:00`)
// //   //   const end = new Date(`${globalEnd}T00:00:00`)
  
// //   //   for (
// //   //     const current = new Date(start);
// //   //     current <= end;
// //   //     current.setDate(current.getDate() + 1)
// //   //   ) {
// //   //     const date = current.toISOString().slice(0, 10)
// //   //     const values = trendMap.get(date)
  
// //   //     result.push({
// //   //       date,
// //   //       revenue: values?.revenue ?? 0,
// //   //       collections: values?.collections ?? 0,
// //   //     })
// //   //   }
  
// //   //   return result
// //   // }, [dashboardData?.trend, globalStart, globalEnd])
// //   const chartData = useMemo(() => {
// //     const trend = Array.isArray(dashboardData?.trend)
// //       ? dashboardData.trend
// //       : []
  
// //     // -----------------------------
// //     // REVENUE
// //     // -----------------------------
// //     const revenueMap = new Map<string, number>()
  
// //     trend.forEach((item: any) => {
// //       const date = String(item.date ?? "").slice(0, 10)
  
// //       if (!date) return
  
// //       const revenue = Number(
// //         item.revenue ??
// //         item.total_revenue ??
// //         item.revenue_amount ??
// //         item.sales ??
// //         0
// //       ) || 0
  
// //       revenueMap.set(
// //         date,
// //         (revenueMap.get(date) || 0) + revenue
// //       )
// //     })
  
// //     // -----------------------------
// //     // COLLECTIONS
// //     // -----------------------------
// //     const collectionMap = new Map<string, number>()
  
// //     if (Array.isArray(collectionDetails)) {
// //       collectionDetails.forEach((item: any) => {
// //         const rawDate =
// //           item.collection_date ??
// //           item.payment_date ??
// //           item.receipt_date ??
// //           item.date ??
// //           item.created_at
  
// //         if (!rawDate) return
  
// //         const date = String(rawDate).slice(0, 10)
  
// //         const amount = Number(
// //           item.amount ??
// //           item.paid_amount ??
// //           item.collection_amount ??
// //           item.received_amount ??
// //           item.payment_amount ??
// //           0
// //         ) || 0
  
// //         collectionMap.set(
// //           date,
// //           (collectionMap.get(date) || 0) + amount
// //         )
// //       })
// //     }
  
// //     // -----------------------------
// //     // BUILD DAILY DATA
// //     // -----------------------------
// //     const result: {
// //       date: string
// //       revenue: number
// //       collections: number
// //     }[] = []
  
// //     const start = new Date(`${globalStart}T00:00:00`)
// //     const end = new Date(`${globalEnd}T00:00:00`)
  
// //     for (
// //       const current = new Date(start);
// //       current <= end;
// //       current.setDate(current.getDate() + 1)
// //     ) {
// //       const year = current.getFullYear()
// //       const month = String(current.getMonth() + 1).padStart(2, "0")
// //       const day = String(current.getDate()).padStart(2, "0")
  
// //       const date = `${year}-${month}-${day}`
  
// //       result.push({
// //         date,
// //         revenue: revenueMap.get(date) || 0,
// //         collections: collectionMap.get(date) || 0,
// //       })
// //     }
  
// //     console.log("📊 Revenue Trend:", revenueMap)
// //     console.log("💰 Collection Trend:", collectionMap)
// //     console.log("📈 Final Chart Data:", result)
  
// //     return result
// //   }, [
// //     dashboardData?.trend,
// //     collectionDetails,
// //     globalStart,
// //     globalEnd,
// //   ])


// //   const paymentData = useMemo(() => {
// //     return dashboardData?.paymentHealth ?? []
// //   }, [dashboardData?.paymentHealth])

// //   // Low stock list from stockSnapshot – flexible field mapping
// //   const lowStockList = useMemo(() => {
// //     const list = dashboardData?.stockSnapshot ?? []

// //     if (!Array.isArray(list) || list.length === 0) return []

// //     return list
// //       .map((item: any, index: number) => {
// //         const name =
// //           item.product_name ||
// //           item.product ||
// //           item.name ||
// //           item.sku_name ||
// //           item.title ||
// //           `Product ${index + 1}`

// //         const current =
// //           Number(
// //             item.current_stock ??
// //               item.stock ??
// //               item.quantity ??
// //               item.qty ??
// //               item.available ??
// //               item.available_qty ??
// //               0
// //           ) || 0

// //         const min =
// //           Number(
// //             item.min_stock ??
// //               item.reorder_level ??
// //               item.reorder_point ??
// //               item.min_qty ??
// //               item.threshold ??
// //               10
// //           ) || 10

// //         const unit = item.unit || item.uom || "units"

// //         return {
// //           id: item.id ?? item.product_id ?? item.sku ?? name + index,
// //           name,
// //           current,
// //           min,
// //           unit,
// //           isLow: current <= min,
// //         }
// //       })
// //       .filter((item) => item.isLow || (dashboardData?.kpis?.lowStockCount ?? 0) > 0)
// //       .sort((a, b) => a.current - b.current)
// //   }, [dashboardData?.stockSnapshot, dashboardData?.kpis?.lowStockCount])

// //   const growth = 0
// //   const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444"]

// //   // ─── Loading ───
// //   if (loading) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center bg-gray-50">
// //         <div className="flex flex-col items-center gap-4">
// //           <div className="relative w-12 h-12">
// //             <div className="absolute inset-0 border-4 border-indigo-100 rounded-full" />
// //             <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
// //           </div>
// //           <p className="text-sm text-gray-400 font-medium tracking-tight">Loading dashboard…</p>
// //         </div>
// //       </div>
// //     )
// //   }

// //   // ─── Error ───
// //   if (error) {
// //     return (
// //       <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50 px-6">
// //         <div className="p-3 rounded-2xl bg-rose-50 text-rose-500">
// //           <AlertTriangle size={24} />
// //         </div>
// //         <p className="text-gray-700 font-medium text-center">{error}</p>
// //         <button
// //           onClick={() => window.location.reload()}
// //           className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors text-sm font-medium shadow-sm shadow-indigo-200"
// //         >
// //           Retry
// //         </button>
// //       </div>
// //     )
// //   }

// //   return (
// //     <div className="min-h-screen bg-gray-50/80">
// //       {/* ─── TOP BAR ─── */}
// //       <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100">
// //         <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
// //           <div className="flex items-center gap-3">
// //             <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-200">
// //               D
// //             </div>
// //             <div>
// //               <div className="flex items-center gap-2">
// //                 <h1 className="text-[15px] font-bold text-gray-900 tracking-tight">
// //                   Distribution Intelligence
// //                 </h1>
// //                 <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
// //                   <span className="relative flex h-1.5 w-1.5">
// //                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
// //                     <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
// //                   </span>
// //                   Live
// //                 </span>
// //               </div>
// //               <p className="text-[11px] text-gray-400 -mt-0.5">Enterprise Command Center</p>
// //             </div>
// //           </div>

// //           <div className="flex items-center gap-3">
// //             <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-500/10 transition">
// //               <Calendar size={14} className="text-gray-400" />
// //               <input
// //                 type="date"
// //                 value={pendingStart}
// //                 max={pendingEnd}
// //                 onChange={(e) => setPendingStart(e.target.value)}
// //                 className="text-xs bg-transparent outline-none text-gray-700"
// //               />
// //               <span className="text-gray-300">→</span>
// //               <input
// //                 type="date"
// //                 value={pendingEnd}
// //                 min={pendingStart}
// //                 onChange={(e) => setPendingEnd(e.target.value)}
// //                 className="text-xs bg-transparent outline-none text-gray-700"
// //               />
// //               <button
// //                 type="button"
// //                 onClick={() => {
// //                   if (!pendingStart || !pendingEnd) return
// //                   if (pendingEnd < pendingStart) return

// //                   setGlobalStart(pendingStart)
// //                   setGlobalEnd(pendingEnd)
// //                 }}
// //                 className="ml-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1 rounded-lg transition-colors font-medium"
// //               >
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
// //             title="Revenue"
// //             value={formatCompact(dashboardData?.kpis.revenueToday ?? 0)}
// //             change={0}
// //             trend="up"
// //             icon={DollarSign}
// //             accent="indigo"
// //             sparkData={[42, 58, 51, 67, 72, 68, 89]}
// //             onClick={() => setOpenRevenue(true)}
// //           />
// //           <KPICard
// //             title="Collections"
// //             value={formatCompact(dashboardData?.kpis.collectionsToday ?? 0)}
// //             change={0}
// //             trend="up"
// //             icon={CreditCard}
// //             accent="emerald"
// //             sparkData={[38, 45, 52, 48, 61, 70, 81]}
// //             onClick={() => setOpenCollections(true)}
// //           />
// //           <KPICard
// //             title="Outstanding"
// //             value={formatCompact(dashboardData?.kpis.totalOutstanding ?? 0)}
// //             change={0}
// //             trend="up"
// //             icon={AlertTriangle}
// //             accent="rose"
// //             onClick={() => setOpenOutstanding(true)}
// //           />
// //           <KPICard
// //             title="Pending Orders"
// //             value={String(dashboardData?.kpis.pendingDispatch ?? 0)}
// //             change={0}
// //             trend="up"
// //             icon={ShoppingCart}
// //             accent="amber"
// //             onClick={() => setOpenPendingOrders(true)}
// //           />
// //           <KPICard
// //             title="Low Stock SKUs"
// //             value={String(dashboardData?.kpis.lowStockCount ?? lowStockList.length)}
// //             change={0}
// //             trend="up"
// //             icon={Package}
// //             accent="amber"
// //             onClick={() => setOpenLowStock(true)}
// //           />
// //           <KPICard
// //             title="Active Customers"
// //             value={String(customers.length)}
// //             change={0}
// //             trend="up"
// //             icon={Users}
// //             accent="indigo"
// //             onClick={() => setOpenCustomers(true)}
// //           />
// //         </div>

// //         {/* ─── MAIN GRID ─── */}
// //         <div className="grid grid-cols-12 gap-5">
// //           {/* Revenue Trend */}
// //           <div className="col-span-12 xl:col-span-8">
// //             <SectionCard
// //               title="Revenue & Collections Trend"
// //               subtitle="Selected date range"
// //               action={
// //                 <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
// //                   <TrendingUp size={12} />
// //                   {growth >= 0 ? "+" : ""}
// //                   {growth.toFixed(1)}%
// //                 </div>
// //               }
// //             >
// //               {chartData.length === 0 ? (
// //                 <div className="h-[300px]">
// //                   <EmptyState label="No trend data available" hint="Data will populate once orders come in" />
// //                 </div>
// //               ) : (
// //                 <div className="h-[300px]">
// //                   <ResponsiveContainer width="100%" height="100%">
// //                     <AreaChart data={chartData}>
// //                       <defs>
// //                         <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
// //                           <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.28} />
// //                           <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
// //                         </linearGradient>
// //                       </defs>
// //                       <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
// //                       <XAxis
// //                         dataKey="date"
// //                         tickFormatter={(d) => (d ? d.slice(5) : "")}
// //                         tick={{ fontSize: 11, fill: "#94a3b8" }}
// //                         axisLine={false}
// //                         tickLine={false}
// //                       />
// //                       <YAxis
// //                         tickFormatter={(v) => `${v / 1000}k`}
// //                         tick={{ fontSize: 11, fill: "#94a3b8" }}
// //                         axisLine={false}
// //                         tickLine={false}
// //                       />
// //                       <Tooltip
// //                         contentStyle={{
// //                           borderRadius: 12,
// //                           border: "1px solid #e2e8f0",
// //                           boxShadow: "0 10px 30px -6px rgb(15 23 42 / 0.12)",
// //                           fontSize: 12,
// //                         }}
// //                         formatter={(v: number, name: string) => [
// //                           formatCurrency(v),
// //                           name === "revenue" ? "Revenue" : "Collections",
// //                         ]}
// //                       />
// //                       <Legend verticalAlign="top" height={30} iconType="circle" wrapperStyle={{ fontSize: 12 }} />
// //                       <Area
// //                         type="monotone"
// //                         dataKey="revenue"
// //                         stroke="#4f46e5"
// //                         fill="url(#revGrad)"
// //                         strokeWidth={2.5}
// //                         name="Revenue"
// //                         activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
// //                       />
// //                       <Line
// //                         type="monotone"
// //                         dataKey="collections"
// //                         stroke="#10b981"
// //                         strokeWidth={2.5}
// //                         dot={false}
// //                         name="Collections"
// //                       />
// //                     </AreaChart>
// //                   </ResponsiveContainer>
// //                 </div>
// //               )}
// //             </SectionCard>
// //           </div>

// //           {/* Payment Distribution */}
// //           <div className="col-span-12 xl:col-span-4">
// //             <SectionCard title="Payment Distribution" subtitle="From paymentHealth">
// //               {paymentData.length === 0 ? (
// //                 <div className="h-[260px]">
// //                   <EmptyState label="No payment data" />
// //                 </div>
// //               ) : (
// //                 <>
// //                   <div className="relative h-[260px]">
// //                     <ResponsiveContainer width="100%" height="100%">
// //                       <PieChart>
// //                         <Pie
// //                           data={paymentData}
// //                           dataKey="value"
// //                           innerRadius={70}
// //                           outerRadius={95}
// //                           paddingAngle={3}
// //                           cornerRadius={4}
// //                           onMouseEnter={(_, i) => setActivePieIndex(i)}
// //                         >
// //                           {paymentData.map((_, i) => (
// //                             <Cell
// //                               key={i}
// //                               fill={COLORS[i % COLORS.length]}
// //                               stroke="#fff"
// //                               strokeWidth={2}
// //                               opacity={i === activePieIndex ? 1 : 0.85}
// //                             />
// //                           ))}
// //                         </Pie>
// //                         <Tooltip
// //                           formatter={(v: number) => formatCurrency(v)}
// //                           contentStyle={{
// //                             borderRadius: 10,
// //                             border: "1px solid #e2e8f0",
// //                             boxShadow: "0 10px 30px -6px rgb(15 23 42 / 0.12)",
// //                             fontSize: 12,
// //                           }}
// //                         />
// //                       </PieChart>
// //                     </ResponsiveContainer>
// //                     <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
// //                       <p className="text-2xl font-bold text-gray-900 tracking-tight tabular-nums">
// //                         {formatCompact(paymentData[activePieIndex]?.value || 0)}
// //                       </p>
// //                       <p className="text-xs text-gray-400 mt-0.5">
// //                         {paymentData[activePieIndex]?.name || "Select"}
// //                       </p>
// //                     </div>
// //                   </div>
// //                   <div className="grid grid-cols-2 gap-2 mt-2">
// //                     {paymentData.map((p, i) => {
// //                       const total = paymentData.reduce((s, x) => s + x.value, 0)
// //                       const pct = total > 0 ? ((p.value / total) * 100).toFixed(0) : "0"
// //                       return (
// //                         <button
// //                           key={p.name}
// //                           onClick={() => setActivePieIndex(i)}
// //                           className={`flex items-center gap-2 text-xs px-2 py-1.5 rounded-lg transition-colors ${
// //                             activePieIndex === i ? "bg-gray-50" : "hover:bg-gray-50"
// //                           }`}
// //                         >
// //                           <div
// //                             className="w-2.5 h-2.5 rounded-full flex-shrink-0"
// //                             style={{ backgroundColor: COLORS[i % COLORS.length] }}
// //                           />
// //                           <span className="text-gray-600 truncate">{p.name}</span>
// //                           <span className="ml-auto font-semibold text-gray-900 tabular-nums">{pct}%</span>
// //                         </button>
// //                       )
// //                     })}
// //                   </div>
// //                 </>
// //               )}
// //             </SectionCard>
// //           </div>

// //           {/* Pareto */}
// //           <div className="col-span-12 xl:col-span-8">
// //             <SectionCard title="Product Contribution (Pareto)" subtitle="From product-contribution">
// //               {productData.length === 0 ? (
// //                 <div className="h-[320px]">
// //                   <EmptyState label="No product data available" />
// //                 </div>
// //               ) : (
// //                 <div className="h-[320px]">
// //                   <ResponsiveContainer width="100%" height="100%">
// //                     <BarChart data={productData} margin={{ bottom: 40 }}>
// //                       <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
// //                       <XAxis
// //                         dataKey="product"
// //                         tick={{ fontSize: 10, fill: "#64748b" }}
// //                         angle={-25}
// //                         textAnchor="end"
// //                         height={60}
// //                         interval={0}
// //                         axisLine={false}
// //                         tickLine={false}
// //                         tickFormatter={(v) => (v.length > 12 ? v.slice(0, 12) + "…" : v)}
// //                       />
// //                       <YAxis
// //                         yAxisId="left"
// //                         tick={{ fontSize: 11, fill: "#94a3b8" }}
// //                         axisLine={false}
// //                         tickLine={false}
// //                       />
// //                       <YAxis
// //                         yAxisId="right"
// //                         orientation="right"
// //                         tick={{ fontSize: 11, fill: "#94a3b8" }}
// //                         axisLine={false}
// //                         tickLine={false}
// //                       />
// //                       <Tooltip
// //                         contentStyle={{
// //                           borderRadius: 12,
// //                           border: "1px solid #e2e8f0",
// //                           boxShadow: "0 10px 30px -6px rgb(15 23 42 / 0.12)",
// //                           fontSize: 12,
// //                         }}
// //                         formatter={(v: number, name: string) =>
// //                           name === "sales" ? [formatCurrency(v), "Sales"] : [`${v}%`, "Cumulative"]
// //                         }
// //                       />
// //                       <Legend wrapperStyle={{ fontSize: 12 }} />
// //                       <ReferenceLine
// //                         yAxisId="right"
// //                         y={80}
// //                         stroke="#10b981"
// //                         strokeDasharray="4 4"
// //                         label={{ value: "80%", position: "insideTopRight", fill: "#10b981", fontSize: 11 }}
// //                       />
// //                       <Bar yAxisId="left" dataKey="sales" fill="#4f46e5" radius={[6, 6, 0, 0]} name="Sales" maxBarSize={44} />
// //                       <Line
// //                         yAxisId="right"
// //                         type="monotone"
// //                         dataKey="cumulative"
// //                         stroke="#ef4444"
// //                         strokeWidth={2.5}
// //                         name="Cumulative %"
// //                         dot={{ r: 3, strokeWidth: 2, stroke: "#fff" }}
// //                       />
// //                     </BarChart>
// //                   </ResponsiveContainer>
// //                 </div>
// //               )}
// //             </SectionCard>
// //           </div>

// //           {/* Top Products + Goals */}
// //           <div className="col-span-12 xl:col-span-4 space-y-5">
// //             <SectionCard title="Top Products" subtitle="By revenue contribution">
// //               {productData.length === 0 ? (
// //                 <EmptyState label="No product data" />
// //               ) : (
// //                 <div className="space-y-3.5">
// //                   {productData.slice(0, 5).map((item, i) => {
// //                     const max = productData[0]?.sales || 1
// //                     const pct = (item.sales / max) * 100
// //                     return (
// //                       <div key={item.product + i}>
// //                         <div className="flex justify-between text-sm mb-1">
// //                           <div className="flex items-center gap-2 truncate">
// //                             <span
// //                               className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
// //                                 i === 0
// //                                   ? "bg-indigo-600 text-white"
// //                                   : "bg-indigo-100 text-indigo-700"
// //                               }`}
// //                             >
// //                               #{i + 1}
// //                             </span>
// //                             <span className="font-medium text-gray-800 truncate">{item.product}</span>
// //                           </div>
// //                           <span className="font-semibold text-indigo-600 whitespace-nowrap ml-2 tabular-nums">
// //                             {formatCompact(item.sales)}
// //                           </span>
// //                         </div>
// //                         <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
// //                           <motion.div
// //                             initial={{ width: 0 }}
// //                             animate={{ width: `${pct}%` }}
// //                             transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
// //                             className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
// //                           />
// //                         </div>
// //                         <p className="text-[10px] text-gray-400 text-right mt-0.5 tabular-nums">
// //                           {item.cumulative?.toFixed(1) ?? 0}% cumulative
// //                         </p>
// //                       </div>
// //                     )
// //                   })}
// //                 </div>
// //               )}
// //             </SectionCard>

// //             <SectionCard title="Goal Progress" subtitle="This month">
// //               <div className="space-y-4">
// //                 {MOCK_GOALS.map((g) => (
// //                   <div key={g.name}>
// //                     <div className="flex justify-between text-sm mb-1.5">
// //                       <span className="text-gray-600">{g.name}</span>
// //                       <span className="font-semibold text-gray-900 tabular-nums">{g.value}%</span>
// //                     </div>
// //                     <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
// //                       <motion.div
// //                         initial={{ width: 0 }}
// //                         animate={{ width: `${g.value}%` }}
// //                         transition={{ duration: 1, ease: "easeOut" }}
// //                         className="h-full rounded-full"
// //                         style={{ backgroundColor: g.color }}
// //                       />
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             </SectionCard>
// //           </div>

// //           {/* Live Alerts (mock) */}
// //           <div className="col-span-12">
// //             <SectionCard
// //               title="Live Alerts"
// //               subtitle={`${MOCK_ALERTS.length} active`}
// //               action={
// //                 <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400">
// //                   <Sparkles size={11} />
// //                   Updated {timeAgo()}
// //                 </div>
// //               }
// //             >
// //               <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
// //                 {MOCK_ALERTS.map((alert) => (
// //                   <motion.div
// //                     key={alert.id}
// //                     whileHover={{ scale: 1.02, y: -2 }}
// //                     className={`min-w-[280px] flex-shrink-0 rounded-xl p-4 border-l-4 shadow-sm ${
// //                       alert.level === "critical"
// //                         ? "bg-rose-50/70 border-rose-500"
// //                         : alert.level === "warning"
// //                         ? "bg-amber-50/70 border-amber-500"
// //                         : "bg-sky-50/70 border-sky-500"
// //                     }`}
// //                   >
// //                     <div className="flex items-start gap-3">
// //                       <div className="mt-0.5 relative">
// //                         {alert.level === "critical" && (
// //                           <span className="absolute -inset-1 rounded-full bg-rose-400/30 animate-ping" />
// //                         )}
// //                         <span className="relative">
// //                           {alert.level === "critical" && <AlertTriangle size={16} className="text-rose-600" />}
// //                           {alert.level === "warning" && <Zap size={16} className="text-amber-600" />}
// //                           {alert.level === "info" && <Activity size={16} className="text-sky-600" />}
// //                         </span>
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

// //           {/* Activity + Funnel + Team (mock) */}
// //           <div className="col-span-12 lg:col-span-4">
// //             <SectionCard title="Recent Activity" subtitle="Real-time feed">
// //               <div className="relative space-y-4 max-h-[320px] overflow-y-auto pr-1">
// //                 <div className="absolute left-4 top-1 bottom-1 w-px bg-gray-100" />
// //                 {MOCK_ACTIVITY.map((item) => (
// //                   <div key={item.id} className="relative flex gap-3">
// //                     <div
// //                       className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ring-4 ring-white ${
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
// //                     <div className="flex-1 min-w-0 pt-0.5">
// //                       <p className="text-sm text-gray-800 leading-snug">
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
// //                         <span className="text-gray-500 tabular-nums">{stage.value.toLocaleString()}</span>
// //                       </div>
// //                       <div className="h-8 bg-gray-50 rounded-lg overflow-hidden">
// //                         <motion.div
// //                           initial={{ width: 0 }}
// //                           animate={{ width: `${width}%` }}
// //                           transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
// //                           className="h-full rounded-lg flex items-center px-3"
// //                           style={{ backgroundColor: stage.fill }}
// //                         >
// //                           <span className="text-[11px] font-semibold text-white tabular-nums">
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
// //                 {TEAM_DATA.map((m, i) => {
// //                   const pct = Math.min((m.sales / m.target) * 100, 100)
// //                   return (
// //                     <div key={m.name}>
// //                       <div className="flex justify-between text-sm mb-1">
// //                         <div className="flex items-center gap-2">
// //                           <span className="w-5 h-5 rounded-md bg-gray-100 text-gray-500 text-[10px] font-bold flex items-center justify-center">
// //                             {i + 1}
// //                           </span>
// //                           <span className="font-medium text-gray-800">{m.name}</span>
// //                         </div>
// //                         <span className="text-gray-500 text-xs tabular-nums">
// //                           {formatCompact(m.sales)} / {formatCompact(m.target)}
// //                         </span>
// //                       </div>
// //                       <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
// //                         <motion.div
// //                           initial={{ width: 0 }}
// //                           animate={{ width: `${pct}%` }}
// //                           transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
// //                           className={`h-full rounded-full ${
// //                             pct >= 90 ? "bg-emerald-500" : pct >= 70 ? "bg-indigo-500" : "bg-amber-500"
// //                           }`}
// //                         />
// //                       </div>
// //                     </div>
// //                   )
// //                 })}
// //               </div>
// //             </SectionCard>
// //           </div>
// //         </div>
// //       </main>

// //       {/* ═══════════════════════════════════════
// //           MODALS
// //       ═══════════════════════════════════════ */}

// //       {/* ─── REVENUE MODAL ─── */}
// //       <AnimatePresence>
// //         {openRevenue && (
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// //             onClick={() => setOpenRevenue(false)}
// //           >
// //             <motion.div
// //               initial={{ scale: 0.96, opacity: 0, y: 8 }}
// //               animate={{ scale: 1, opacity: 1, y: 0 }}
// //               exit={{ scale: 0.96, opacity: 0, y: 8 }}
// //               transition={{ duration: 0.2, ease: "easeOut" }}
// //               onClick={(e) => e.stopPropagation()}
// //               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-4xl max-h-[80vh] flex flex-col"
// //             >
// //               {/* HEADER */}
// //               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
// //                 <div className="flex items-center gap-2.5">
// //                   <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
// //                     <DollarSign size={16} />
// //                   </div>
// //                   <div>
// //                     <h2 className="text-base font-bold text-gray-900">Revenue Details</h2>
// //                     <p className="text-xs text-gray-400">
// //                       {globalStart} → {globalEnd}
// //                     </p>
// //                   </div>
// //                 </div>
// //                 <button
// //                   onClick={() => setOpenRevenue(false)}
// //                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// //                 >
// //                   <X size={18} />
// //                 </button>
// //               </div>

// //               {/* BODY */}
// //               <div className="flex-1 overflow-y-auto px-5 py-4">
// //                 {revenueLoading ? (
// //                   <div className="py-16 flex flex-col items-center justify-center gap-3">
// //                     <div className="relative w-8 h-8">
// //                       <div className="absolute inset-0 border-4 border-indigo-100 rounded-full" />
// //                       <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
// //                     </div>
// //                     <p className="text-sm text-gray-400 font-medium">Loading revenue…</p>
// //                   </div>
// //                 ) : revenueDetails.length === 0 ? (
// //                   <EmptyState
// //                     label="No revenue found"
// //                     hint="No invoices found for the selected period"
// //                   />
// //                 ) : (
// //                   <div className="overflow-x-auto">
// //                     <table className="w-full text-sm">
// //                       <thead>
// //                         <tr className="border-b border-gray-100">
// //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                             Invoice
// //                           </th>
// //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                             Customer
// //                           </th>
// //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                             Date
// //                           </th>
// //                           <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
// //                             Amount
// //                           </th>
// //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                             Status
// //                           </th>
// //                         </tr>
// //                       </thead>
// //                       <tbody>
// //                         {revenueDetails.map((item) => (
// //                           <tr
// //                             key={String(item.id)}
// //                             className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
// //                           >
// //                             <td className="px-3 py-3 font-medium text-gray-900">
// //                               {item.invoice_no || "-"}
// //                             </td>
// //                             <td className="px-3 py-3 text-gray-700">
// //                               {item.customer_name || "-"}
// //                             </td>
// //                             <td className="px-3 py-3 text-gray-500">
// //                               {item.invoice_date
// //                                 ? new Date(item.invoice_date).toLocaleDateString("en-IN")
// //                                 : "-"}
// //                             </td>
// //                             <td className="px-3 py-3 text-right font-semibold text-indigo-600 tabular-nums">
// //                               {formatCurrency(Number(item.amount || 0))}
// //                             </td>
// //                             <td className="px-3 py-3">
// //                               <span className="px-2 py-1 rounded-lg bg-gray-100 text-xs text-gray-600 font-medium">
// //                                 {item.status || "-"}
// //                               </span>
// //                             </td>
// //                           </tr>
// //                         ))}
// //                       </tbody>
// //                     </table>
// //                   </div>
// //                 )}
// //               </div>

// //               {/* FOOTER */}
// //               <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
// //                 <div>
// //                   <span className="text-xs text-gray-400">Total Revenue</span>
// //                   <p className="text-lg font-bold text-gray-900 tabular-nums">
// //                     {formatCurrency(
// //                       revenueDetails.reduce((sum, item) => sum + Number(item.amount || 0), 0)
// //                     )}
// //                   </p>
// //                 </div>
// //                 <button
// //                   onClick={() => {
// //                     setOpenRevenue(false)
// //                     navigate("/invoices")
// //                   }}
// //                   className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 shadow-sm shadow-indigo-200"
// //                 >
// //                   View Invoices
// //                   <ChevronRight size={16} />
// //                 </button>
// //               </div>
// //             </motion.div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>

// //       {/* ─── COLLECTIONS MODAL ─── */}
// //       <AnimatePresence>
// //         {openCollections && (
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// //             onClick={() => setOpenCollections(false)}
// //           >
// //             <motion.div
// //               initial={{ scale: 0.96, opacity: 0, y: 8 }}
// //               animate={{ scale: 1, opacity: 1, y: 0 }}
// //               exit={{ scale: 0.96, opacity: 0, y: 8 }}
// //               transition={{ duration: 0.2, ease: "easeOut" }}
// //               onClick={(e) => e.stopPropagation()}
// //               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-5xl max-h-[85vh] flex flex-col"
// //             >
// //               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
// //                 <div className="flex items-center gap-2.5">
// //                   <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
// //                     <CreditCard size={16} />
// //                   </div>
// //                   <div>
// //                     <h2 className="text-base font-bold text-gray-900">
// //                       Collection Details
// //                     </h2>
// //                     <p className="text-xs text-gray-400">
// //                       {globalStart} → {globalEnd}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 <button
// //                   onClick={() => setOpenCollections(false)}
// //                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// //                 >
// //                   <X size={18} />
// //                 </button>
// //               </div>

// //               <div className="flex-1 overflow-y-auto px-5 py-4">
// //                 {collectionLoading ? (
// //                   <div className="py-16 flex flex-col items-center justify-center gap-3">
// //                     <div className="relative w-8 h-8">
// //                       <div className="absolute inset-0 border-4 border-emerald-100 rounded-full" />
// //                       <div className="absolute inset-0 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
// //                     </div>
// //                     <p className="text-sm text-gray-400 font-medium">
// //                       Loading collections…
// //                     </p>
// //                   </div>
// //                 ) : collectionDetails.length === 0 ? (
// //                   <EmptyState
// //                     label="No collections found"
// //                     hint="No payments were recorded for the selected period"
// //                   />
// //                 ) : (
// //                   <div className="overflow-x-auto">
// //                     <table className="w-full text-sm">
// //                       <thead>
// //                         <tr className="border-b border-gray-100">
// //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                             Receipt / Reference
// //                           </th>
// //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                             Customer
// //                           </th>
// //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                             Date
// //                           </th>
// //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                             Mode
// //                           </th>
// //                           <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
// //                             Amount
// //                           </th>
// //                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                             Status
// //                           </th>
// //                         </tr>
// //                       </thead>

// //                       <tbody>
// //                         {collectionDetails.map((item, index) => {
// //                           const amount = Number(
// //                             item.amount ??
// //                             item.paid_amount ??
// //                             item.collection_amount ??
// //                             item.received_amount ??
// //                             item.payment_amount ??
// //                             0
// //                           ) || 0

// //                           const date =
// //                             item.collection_date ??
// //                             item.payment_date ??
// //                             item.receipt_date ??
// //                             item.date ??
// //                             item.created_at

// //                           return (
// //                             <tr
// //                               key={String(item.id ?? item.payment_id ?? item.receipt_id ?? index)}
// //                               className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
// //                             >
// //                               <td className="px-3 py-3 font-medium text-gray-900">
// //                                 {item.receipt_no ??
// //                                   item.receipt_number ??
// //                                   item.payment_no ??
// //                                   item.reference_no ??
// //                                   item.id ??
// //                                   "-"}
// //                               </td>

// //                               <td className="px-3 py-3 text-gray-700">
// //                                 {item.customer_name ??
// //                                   item.customer ??
// //                                   item.customer?.name ??
// //                                   "-"}
// //                               </td>

// //                               <td className="px-3 py-3 text-gray-500">
// //                                 {date
// //                                   ? new Date(date).toLocaleDateString("en-IN")
// //                                   : "-"}
// //                               </td>

// //                               <td className="px-3 py-3 text-gray-500">
// //                                 {item.payment_mode ??
// //                                   item.payment_method ??
// //                                   item.mode ??
// //                                   "-"}
// //                               </td>

// //                               <td className="px-3 py-3 text-right font-semibold text-emerald-600 tabular-nums">
// //                                 {formatCurrency(amount)}
// //                               </td>

// //                               <td className="px-3 py-3">
// //                                 <span className="px-2 py-1 rounded-lg bg-gray-100 text-xs text-gray-600 font-medium">
// //                                   {item.status ?? "Collected"}
// //                                 </span>
// //                               </td>
// //                             </tr>
// //                           )
// //                         })}
// //                       </tbody>
// //                     </table>
// //                   </div>
// //                 )}
// //               </div>

// //               <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
// //                 <div>
// //                   <span className="text-xs text-gray-400">
// //                     Total Collections
// //                   </span>
// //                   <p className="text-lg font-bold text-gray-900 tabular-nums">
// //                     {formatCurrency(
// //                       collectionDetails.reduce((sum, item) => {
// //                         const amount = Number(
// //                           item.amount ??
// //                           item.paid_amount ??
// //                           item.collection_amount ??
// //                           item.received_amount ??
// //                           item.payment_amount ??
// //                           0
// //                         ) || 0
// //                         return sum + amount
// //                       }, 0)
// //                     )}
// //                   </p>
// //                 </div>

// //                 <button
// //                   onClick={() => {
// //                     setOpenCollections(false)
// //                     navigate("/sales-payments")
// //                   }}
// //                   className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 shadow-sm shadow-emerald-200"
// //                 >
// //                   View All Collections
// //                   <ChevronRight size={16} />
// //                 </button>
// //               </div>
// //             </motion.div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>

// //       {/* ─── OUTSTANDING MODAL ─── */}
// //       <AnimatePresence>
// //         {openOutstanding && (
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// //             onClick={() => setOpenOutstanding(false)}
// //           >
// //             <motion.div
// //               initial={{ scale: 0.96, opacity: 0, y: 8 }}
// //               animate={{ scale: 1, opacity: 1, y: 0 }}
// //               exit={{ scale: 0.96, opacity: 0, y: 8 }}
// //               transition={{ duration: 0.2, ease: "easeOut" }}
// //               onClick={(e) => e.stopPropagation()}
// //               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
// //             >
// //               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
// //                 <div className="flex items-center gap-2.5">
// //                   <div className="p-2 rounded-lg bg-rose-50 text-rose-500">
// //                     <AlertTriangle size={16} />
// //                   </div>
// //                   <h2 className="text-base font-bold text-gray-900">Outstanding Customers</h2>
// //                 </div>
// //                 <button
// //                   onClick={() => setOpenOutstanding(false)}
// //                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// //                 >
// //                   <X size={18} />
// //                 </button>
// //               </div>

// //               <div className="px-5 py-3">
// //                 <div className="relative">
// //                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// //                   <input
// //                     value={searchOutstanding}
// //                     onChange={(e) => setSearchOutstanding(e.target.value)}
// //                     placeholder="Search customer..."
// //                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
// //                   />
// //                 </div>
// //               </div>

// //               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
// //                 {outstandingCustomers.length === 0 ? (
// //                   <EmptyState label="No outstanding customers" />
// //                 ) : (
// //                   outstandingCustomers
// //                     .filter((c) =>
// //                       c.name
// //                         ?.toLowerCase()
// //                         .includes(searchOutstanding.toLowerCase())
// //                     )
// //                     .map((c) => (
// //                       <div
// //                         key={String(c.id)}
// //                         className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
// //                       >
// //                         <div>
// //                           <p className="text-sm font-medium text-gray-900">
// //                             {c.name}
// //                           </p>

// //                           <p className="text-xs text-gray-400">
// //                             {c.beat || "Unassigned"} Beat
// //                           </p>

// //                           {c.credit_exceeded && (
// //                             <p className="text-[10px] text-rose-500 mt-0.5 font-medium">
// //                               Credit limit exceeded
// //                             </p>
// //                           )}
// //                         </div>

// //                         <span
// //                           className={`text-sm font-semibold tabular-nums ${
// //                             c.credit_exceeded
// //                               ? "text-rose-600"
// //                               : "text-gray-700"
// //                           }`}
// //                         >
// //                           {formatCurrency(c.due)}
// //                         </span>
// //                       </div>
// //                     ))
// //                 )}
// //               </div>

// //               <div className="px-5 py-4 border-t border-gray-100">
// //                 <button
// //                   onClick={() => navigate("/reports/outstanding")}
// //                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
// //                 >
// //                   View Full Report <ChevronRight size={16} />
// //                 </button>
// //               </div>
// //             </motion.div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>

// //       {/* ─── LOW STOCK MODAL ─── */}
// //       <AnimatePresence>
// //         {openLowStock && (
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// //             onClick={() => setOpenLowStock(false)}
// //           >
// //             <motion.div
// //               initial={{ scale: 0.96, opacity: 0, y: 8 }}
// //               animate={{ scale: 1, opacity: 1, y: 0 }}
// //               exit={{ scale: 0.96, opacity: 0, y: 8 }}
// //               transition={{ duration: 0.2, ease: "easeOut" }}
// //               onClick={(e) => e.stopPropagation()}
// //               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
// //             >
// //               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
// //                 <div className="flex items-center gap-2.5">
// //                   <div className="p-2 rounded-lg bg-amber-50 text-amber-500">
// //                     <Package size={16} />
// //                   </div>
// //                   <div>
// //                     <h2 className="text-base font-bold text-gray-900">Low Stock Products</h2>
// //                     <p className="text-xs text-gray-400">{lowStockList.length} items need attention</p>
// //                   </div>
// //                 </div>
// //                 <button
// //                   onClick={() => setOpenLowStock(false)}
// //                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// //                 >
// //                   <X size={18} />
// //                 </button>
// //               </div>

// //               <div className="px-5 py-3">
// //                 <div className="relative">
// //                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// //                   <input
// //                     value={searchLowStock}
// //                     onChange={(e) => setSearchLowStock(e.target.value)}
// //                     placeholder="Search product..."
// //                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
// //                   />
// //                 </div>
// //               </div>

// //               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
// //                 {lowStockList.length === 0 ? (
// //                   <EmptyState label="No low stock items" />
// //                 ) : (
// //                   lowStockList
// //                     .filter((item) =>
// //                       item.name.toLowerCase().includes(searchLowStock.toLowerCase())
// //                     )
// //                     .map((item) => (
// //                       <div
// //                         key={String(item.id)}
// //                         className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
// //                       >
// //                         <div>
// //                           <p className="text-sm font-medium text-gray-900">{item.name}</p>
// //                           <p className="text-xs text-gray-400">
// //                             Min: {item.min} {item.unit}
// //                           </p>
// //                         </div>
// //                         <span
// //                           className={`text-sm font-semibold tabular-nums ${
// //                             item.current <= item.min ? "text-rose-600" : "text-amber-600"
// //                           }`}
// //                         >
// //                           {item.current} {item.unit}
// //                         </span>
// //                       </div>
// //                     ))
// //                 )}
// //               </div>

// //               <div className="px-5 py-4 border-t border-gray-100">
// //                 <button
// //                   onClick={() => navigate("/products")}
// //                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
// //                 >
// //                   Go to Products <ChevronRight size={16} />
// //                 </button>
// //               </div>
// //             </motion.div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //       {/* ─── PENDING ORDERS MODAL ─── */}
// // <AnimatePresence>
// //   {openPendingOrders && (
// //     <motion.div
// //       initial={{ opacity: 0 }}
// //       animate={{ opacity: 1 }}
// //       exit={{ opacity: 0 }}
// //       className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// //       onClick={() => setOpenPendingOrders(false)}
// //     >
// //       <motion.div
// //         initial={{ scale: 0.96, opacity: 0, y: 8 }}
// //         animate={{ scale: 1, opacity: 1, y: 0 }}
// //         exit={{ scale: 0.96, opacity: 0, y: 8 }}
// //         transition={{
// //           duration: 0.2,
// //           ease: "easeOut"
// //         }}
// //         onClick={(e) => e.stopPropagation()}
// //         className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-4xl max-h-[80vh] flex flex-col"
// //       >

// //         {/* HEADER */}
// //         <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">

// //           <div className="flex items-center gap-2.5">

// //             <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
// //               <ShoppingCart size={16} />
// //             </div>

// //             <div>
// //               <h2 className="text-base font-bold text-gray-900">
// //                 Pending Orders
// //               </h2>

// //               <p className="text-xs text-gray-400">
// //                 {pendingOrders.length} orders awaiting processing
// //               </p>
// //             </div>

// //           </div>

// //           <button
// //             onClick={() => setOpenPendingOrders(false)}
// //             className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// //           >
// //             <X size={18} />
// //           </button>

// //         </div>

// //         {/* BODY */}
// //         <div className="flex-1 overflow-y-auto px-5 py-4">

// //           {pendingOrdersLoading ? (

// //             <div className="py-16 flex flex-col items-center justify-center gap-3">

// //               <div className="relative w-8 h-8">
// //                 <div className="absolute inset-0 border-4 border-amber-100 rounded-full" />

// //                 <div className="absolute inset-0 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
// //               </div>

// //               <p className="text-sm text-gray-400 font-medium">
// //                 Loading pending orders…
// //               </p>

// //             </div>

// //           ) : pendingOrders.length === 0 ? (

// //             <EmptyState
// //               label="No pending orders"
// //               hint="All orders are currently processed"
// //             />

// //           ) : (

// //             <div className="overflow-x-auto">

// //               <table className="w-full text-sm">

// //                 <thead>
// //                   <tr className="border-b border-gray-100">

// //                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                       Order
// //                     </th>

// //                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                       Customer
// //                     </th>

// //                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                       Date
// //                     </th>

// //                     <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
// //                       Amount
// //                     </th>

// //                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
// //                       Status
// //                     </th>

// //                   </tr>
// //                 </thead>

// //                 <tbody>

// //                   {pendingOrders.map((order) => (

// //                     <tr
// //                       key={String(order.id)}
// //                       className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
// //                     >

// //                       <td className="px-3 py-3 font-medium text-gray-900">
// //                         {order.order_no || `#${order.id}`}
// //                       </td>

// //                       <td className="px-3 py-3 text-gray-700">
// //                         {order.customer_name || "-"}
// //                       </td>

// //                       <td className="px-3 py-3 text-gray-500">
// //                         {order.order_date
// //                           ? new Date(
// //                               order.order_date
// //                             ).toLocaleDateString("en-IN")
// //                           : "-"
// //                         }
// //                       </td>

// //                       <td className="px-3 py-3 text-right font-semibold text-gray-900">
// //                         {formatCurrency(
// //                           Number(order.amount || 0)
// //                         )}
// //                       </td>

// //                       <td className="px-3 py-3">

// //                         <span className="px-2 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-medium">
// //                           {order.status}
// //                         </span>

// //                       </td>

// //                     </tr>

// //                   ))}

// //                 </tbody>

// //               </table>

// //             </div>

// //           )}

// //         </div>

// //         {/* FOOTER */}
// //         <div className="px-5 py-4 border-t border-gray-100 flex justify-between items-center">

// //           <div>
// //             <span className="text-xs text-gray-400">
// //               Total Pending
// //             </span>

// //             <p className="text-lg font-bold text-gray-900">
// //               {pendingOrders.length}
// //             </p>
// //           </div>

// //           <button
// //             onClick={() => {
// //               setOpenPendingOrders(false)
// //               navigate("/orders")
// //             }}
// //             className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2"
// //           >
// //             View All Orders
// //             <ChevronRight size={16} />
// //           </button>

// //         </div>

// //       </motion.div>
// //     </motion.div>
// //   )}
// // </AnimatePresence>
// //       {/* ─── ACTIVE CUSTOMERS MODAL ─── */}
// //       <AnimatePresence>
// //         {openCustomers && (
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// //             onClick={() => setOpenCustomers(false)}
// //           >
// //             <motion.div
// //               initial={{ scale: 0.96, opacity: 0, y: 8 }}
// //               animate={{ scale: 1, opacity: 1, y: 0 }}
// //               exit={{ scale: 0.96, opacity: 0, y: 8 }}
// //               transition={{ duration: 0.2, ease: "easeOut" }}
// //               onClick={(e) => e.stopPropagation()}
// //               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
// //             >
// //               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
// //                 <div className="flex items-center gap-2.5">
// //                   <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
// //                     <Users size={16} />
// //                   </div>
// //                   <div>
// //                     <h2 className="text-base font-bold text-gray-900">Active Customers</h2>
// //                     <p className="text-xs text-gray-400">{customers.length} customers</p>
// //                   </div>
// //                 </div>
// //                 <button
// //                   onClick={() => setOpenCustomers(false)}
// //                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
// //                 >
// //                   <X size={18} />
// //                 </button>
// //               </div>

// //               <div className="px-5 py-3">
// //                 <div className="relative">
// //                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
// //                   <input
// //                     value={searchCustomers}
// //                     onChange={(e) => setSearchCustomers(e.target.value)}
// //                     placeholder="Search customer..."
// //                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
// //                   />
// //                 </div>
// //               </div>

// //               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
// //                 {customers.length === 0 ? (
// //                   <EmptyState
// //                     label="No customer data loaded"
// //                     hint="Check /dashboard/active-customers endpoint"
// //                   />
// //                 ) : (
// //                   customers
// //                     .filter((c) =>
// //                       c.name?.toLowerCase().includes(searchCustomers.toLowerCase())
// //                     )
// //                     .map((c) => (
// //                       <div
// //                         key={String(c.id)}
// //                         className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
// //                       >
// //                         <div>
// //                           <p className="text-sm font-medium text-gray-900">{c.name}</p>
// //                           <p className="text-xs text-gray-400">
// //                             {c.beat || "No beat"} {c.phone ? `• ${c.phone}` : ""}
// //                           </p>
// //                         </div>
// //                         {c.outstanding !== undefined && (
// //                           <span className="text-sm font-semibold text-gray-700 tabular-nums">
// //                             {formatCurrency(c.outstanding)}
// //                           </span>
// //                         )}
// //                       </div>
// //                     ))
// //                 )}
// //               </div>

// //               <div className="px-5 py-4 border-t border-gray-100">
// //                 <button
// //                   onClick={() => navigate("/customers")}
// //                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
// //                 >
// //                   View All Customers <ChevronRight size={16} />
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
//   Sector,
//   BarChart,
//   Bar,
//   Line,
//   Legend,
//   ReferenceLine,
//   ComposedChart,
// } from "recharts"
// import { motion, AnimatePresence } from "framer-motion"
// import {
//   TrendingUp,
//   TrendingDown,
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
//   Sparkles,
//   Inbox,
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
//     collections?: number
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

// const timeAgo = () => {
//   const d = new Date()
//   return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
// }

// // Derives a period-over-period % change + direction from a plain numeric
// // series (first half of the range vs second half). Returns null when there
// // isn't enough real data to support a claim — callers should hide the badge
// // rather than show a misleading 0%.
// const calcTrendStats = (
//   series: number[]
// ): { change: number; trend: "up" | "down" } | null => {
//   const clean = series.filter((v) => Number.isFinite(v))
//   if (clean.length < 2) return null

//   const mid = Math.floor(clean.length / 2)
//   const firstHalf = clean.slice(0, mid)
//   const secondHalf = clean.slice(mid)
//   const avg = (arr: number[]) => arr.reduce((s, v) => s + v, 0) / (arr.length || 1)

//   const prev = avg(firstHalf)
//   const curr = avg(secondHalf)

//   if (prev === 0 && curr === 0) return null

//   const pct = prev === 0 ? 100 : ((curr - prev) / prev) * 100
//   return { change: pct, trend: pct >= 0 ? "up" : "down" }
// }

// // ─────────────────────────────────────────────
// // CHART HELPERS (upgraded chart building blocks)
// // ─────────────────────────────────────────────

// // Glassmorphic, consistent tooltip used across every chart.
// const ChartTooltip = memo(function ChartTooltip({
//   active,
//   payload,
//   label,
//   valueFormatter = formatCurrency,
//   labelFormatter,
// }: any) {
//   if (!active || !payload || !payload.length) return null

//   return (
//     <div className="rounded-xl border border-gray-100 bg-white/95 backdrop-blur-md px-3.5 py-2.5 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)] min-w-[150px]">
//       {label !== undefined && (
//         <p className="text-[11px] font-semibold text-gray-400 mb-1.5 tracking-wide uppercase">
//           {labelFormatter ? labelFormatter(label) : label}
//         </p>
//       )}
//       <div className="space-y-1">
//         {payload.map((entry: any, i: number) => (
//           <div key={i} className="flex items-center justify-between gap-4 text-xs">
//             <div className="flex items-center gap-1.5 min-w-0">
//               <span
//                 className="w-2 h-2 rounded-full flex-shrink-0"
//                 style={{ backgroundColor: entry.color || entry.stroke || entry.fill }}
//               />
//               <span className="text-gray-500 truncate">{entry.name}</span>
//             </div>
//             <span className="font-semibold text-gray-900 tabular-nums whitespace-nowrap">
//               {typeof entry.value === "number" ? valueFormatter(entry.value) : entry.value}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// })

// // Expanding "active" slice for the payment distribution donut — the
// // selected wedge lifts slightly and shows its share on hover.
// const renderActivePieShape = (props: any) => {
//   const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props
//   return (
//     <g>
//       <Sector
//         cx={cx}
//         cy={cy}
//         innerRadius={innerRadius}
//         outerRadius={outerRadius + 6}
//         startAngle={startAngle}
//         endAngle={endAngle}
//         fill={fill}
//         cornerRadius={4}
//         stroke="#fff"
//         strokeWidth={2}
//       />
//       <Sector
//         cx={cx}
//         cy={cy}
//         innerRadius={outerRadius + 9}
//         outerRadius={outerRadius + 11}
//         startAngle={startAngle}
//         endAngle={endAngle}
//         fill={fill}
//         opacity={0.35}
//       />
//     </g>
//   )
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
//   accent = "indigo",
// }: {
//   title: string
//   value: string
//   change?: number | null
//   icon: any
//   trend?: "up" | "down"
//   sparkData?: number[]
//   onClick?: () => void
//   accent?: "indigo" | "emerald" | "amber" | "rose"
// }) {
//   const accentMap: Record<string, { bg: string; text: string; ring: string; solid: string }> = {
//     indigo: { bg: "bg-indigo-50", text: "text-indigo-600", ring: "group-hover:bg-indigo-600", solid: "#4f46e5" },
//     emerald: { bg: "bg-emerald-50", text: "text-emerald-600", ring: "group-hover:bg-emerald-600", solid: "#10b981" },
//     amber: { bg: "bg-amber-50", text: "text-amber-600", ring: "group-hover:bg-amber-600", solid: "#f59e0b" },
//     rose: { bg: "bg-rose-50", text: "text-rose-600", ring: "group-hover:bg-rose-600", solid: "#e11d48" },
//   }
//   const a = accentMap[accent]
//   const gradId = `spark-${title.replace(/\s/g, "")}`
//   const sparkPoints = sparkData?.map((v, i) => ({ v, i })) ?? []
//   const lastPoint = sparkPoints[sparkPoints.length - 1]

//   return (
//     <motion.div
//       whileHover={{ y: -4 }}
//       whileTap={{ scale: 0.98 }}
//       onClick={onClick}
//       role="button"
//       tabIndex={0}
//       onKeyDown={(e) => {
//         if (e.key === "Enter" || e.key === " ") {
//           e.preventDefault()
//           onClick?.()
//         }
//       }}
//       className="relative bg-white rounded-2xl border border-gray-100 p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(79,70,229,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 transition-shadow duration-300 cursor-pointer group overflow-hidden"
//     >
//       {/* ambient corner glow */}
//       <div
//         className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none"
//         style={{ backgroundColor: a.solid }}
//       />

//       <div className="flex items-start justify-between relative">
//         <div
//           className={`p-2.5 rounded-xl ${a.bg} ${a.text} ${a.ring} group-hover:text-white transition-colors duration-300`}
//         >
//           <Icon size={20} strokeWidth={2.2} />
//         </div>
//         {typeof change === "number" && Number.isFinite(change) ? (
//           <div
//             className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full tabular-nums ${
//               trend === "up"
//                 ? "bg-emerald-50 text-emerald-600"
//                 : "bg-rose-50 text-rose-600"
//             }`}
//           >
//             {trend === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
//             {Math.abs(change).toFixed(1)}%
//           </div>
//         ) : (
//           <div className="flex items-center gap-0.5 text-[11px] font-medium text-gray-300 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
//             Details
//             <ChevronRight size={12} />
//           </div>
//         )}
//       </div>

//       <div className="mt-4 relative">
//         <p className="text-[13px] text-gray-500 font-medium tracking-tight">{title}</p>
//         <p className="text-[26px] font-bold text-gray-900 mt-1 tracking-tight tabular-nums leading-none">
//           {value}
//         </p>
//       </div>

//       {sparkData && (
//         <div className="mt-3.5 h-10 relative">
//           <ResponsiveContainer width="100%" height="100%">
//             <AreaChart data={sparkPoints} margin={{ top: 4, right: 2, bottom: 0, left: 2 }}>
//               <defs>
//                 <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="0%" stopColor={a.solid} stopOpacity={0.32} />
//                   <stop offset="100%" stopColor={a.solid} stopOpacity={0} />
//                 </linearGradient>
//               </defs>
//               <Tooltip
//                 cursor={false}
//                 content={({ active, payload }) => {
//                   if (!active || !payload?.length) return null
//                   return (
//                     <div className="rounded-lg bg-gray-900 text-white text-[10px] font-semibold px-2 py-1 shadow-lg tabular-nums">
//                       {payload[0].value}
//                     </div>
//                   )
//                 }}
//               />
//               <Area
//                 type="monotone"
//                 dataKey="v"
//                 stroke={a.solid}
//                 fill={`url(#${gradId})`}
//                 strokeWidth={2}
//                 strokeLinecap="round"
//                 isAnimationActive={true}
//                 animationDuration={900}
//                 dot={false}
//                 activeDot={{ r: 3.5, stroke: "#fff", strokeWidth: 1.5, fill: a.solid }}
//               />
//             </AreaChart>
//           </ResponsiveContainer>
//           {lastPoint && (
//             <div
//               className="absolute top-0 h-2 w-2 rounded-full ring-2 ring-white"
//               style={{
//                 backgroundColor: a.solid,
//                 right: 0,
//                 transform: "translateY(-2px)",
//               }}
//             />
//           )}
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
//     <div
//       className={`bg-white rounded-2xl border border-gray-100 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_4px_16px_-4px_rgba(15,23,42,0.08)] transition-shadow duration-300 ${className}`}
//     >
//       <div className="flex items-center justify-between px-5 pt-5 pb-3">
//         <div>
//           <h3 className="text-[13px] font-semibold text-gray-900 tracking-tight">{title}</h3>
//           {subtitle && <p className="text-[11px] text-gray-400 mt-0.5">{subtitle}</p>}
//         </div>
//         {action}
//       </div>
//       <div className="px-5 pb-5">{children}</div>
//     </div>
//   )
// })

// const EmptyState = memo(function EmptyState({ label, hint }: { label: string; hint?: string }) {
//   return (
//     <div className="h-full min-h-[160px] flex flex-col items-center justify-center gap-2 text-gray-300">
//       <Inbox size={26} strokeWidth={1.5} />
//       <p className="text-sm text-gray-400 font-medium">{label}</p>
//       {hint && <p className="text-[11px] text-gray-300">{hint}</p>}
//     </div>
//   )
// })

// // ─────────────────────────────────────────────
// // MAIN DASHBOARD
// // ─────────────────────────────────────────────
// export default function AdvancedDashboard() {
//   const navigate = useNavigate()
//   // Applied date range used for API requests.
//   const [globalStart, setGlobalStart] = useState("2026-08-11")
//   const [globalEnd, setGlobalEnd] = useState("2026-08-17")

//   // Draft date range used by the date picker until Apply is clicked.
//   const [pendingStart, setPendingStart] = useState("2026-08-11")
//   const [pendingEnd, setPendingEnd] = useState("2026-08-17")
//   const [activePieIndex, setActivePieIndex] = useState(0)
//   const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null)

//   // Modals
//   const [openRevenue, setOpenRevenue] = useState(false)
//   const [openCollections, setOpenCollections] = useState(false)
//   const [openOutstanding, setOpenOutstanding] = useState(false)
//   const [openLowStock, setOpenLowStock] = useState(false)
//   const [openCustomers, setOpenCustomers] = useState(false)
//   const [openPendingOrders, setOpenPendingOrders] = useState(false)

//   // Search for modals
//   const [searchOutstanding, setSearchOutstanding] = useState("")
//   const [searchLowStock, setSearchLowStock] = useState("")
//   const [searchCustomers, setSearchCustomers] = useState("")

//   const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
//   const [productData, setProductData] = useState<ProductContribution[]>([])
//   const [customers, setCustomers] = useState<CustomerItem[]>([])
//   const [outstandingCustomers, setOutstandingCustomers] = useState<any[]>([])

//   const [revenueDetails, setRevenueDetails] = useState<any[]>([])
//   const [revenueLoading, setRevenueLoading] = useState(false)

//   const [collectionDetails, setCollectionDetails] = useState<any[]>([])
//   const [collectionLoading, setCollectionLoading] = useState(false)

//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   const [pendingOrders, setPendingOrders] = useState<any[]>([])
//   const [pendingOrdersLoading, setPendingOrdersLoading] = useState(false)

//   // ─── Fetch everything ───
//   useEffect(() => {
//     const fetchDashboard = async () => {
//       try {
//         setLoading(true)
//         setError(null)

//         // 1. Control room
//         // Send the applied date range to the backend.
//         const response = await api.get("/dashboard/control-room", {
//           params: {
//             start_date: globalStart,
//             end_date: globalEnd,
//           },
//         })
//         setDashboardData(response.data)

//         // 1B. Collection details.
//         // Loaded with the dashboard so the Revenue & Collections chart has
//         // real collection values before the modal is opened.
//         try {
//           const collectionRes = await api.get("/dashboard/collection-details", {
//             params: {
//               start_date: globalStart,
//               end_date: globalEnd,
//             },
//           })
//           setCollectionDetails(collectionRes.data || [])
//         } catch (err) {
//           console.error("Collection API error:", err)
//           setCollectionDetails([])
//         }

//         // 1C. Outstanding customers
//         try {
//           const outstandingRes = await api.get("/dashboard/outstanding")
//           setOutstandingCustomers(outstandingRes.data || [])
//         } catch (err) {
//           console.error("Outstanding API error:", err)
//           setOutstandingCustomers([])
//         }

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

//   // ─── Revenue details (fetched on demand when modal opens) ───
//   const fetchRevenueDetails = async () => {
//     try {
//       setRevenueLoading(true)
//       const response = await api.get("/dashboard/revenue-details", {
//         params: {
//           start_date: globalStart,
//           end_date: globalEnd,
//         },
//       })
//       setRevenueDetails(response.data || [])
//     } catch (err) {
//       console.error("Revenue API error:", err)
//       setRevenueDetails([])
//     } finally {
//       setRevenueLoading(false)
//     }
//   }



//   useEffect(() => {
//     if (openRevenue) {
//       fetchRevenueDetails()
//     }
//   }, [openRevenue, globalStart, globalEnd])


//   const fetchPendingOrders = async () => {
//     try {
//       setPendingOrdersLoading(true)
  
//       const response = await api.get(
//         "/dashboard/pending-orders"
//       )
  
//       setPendingOrders(response.data || [])
  
//     } catch (err) {
//       console.error(
//         "Pending Orders API error:",
//         err
//       )
  
//       setPendingOrders([])
  
//     } finally {
//       setPendingOrdersLoading(false)
//     }
//   }


//   useEffect(() => {
//     if (openPendingOrders) {
//       fetchPendingOrders()
//     }
//   }, [openPendingOrders])

//   const fetchCollectionDetails = async () => {
//     try {
//       setCollectionLoading(true)
  
//       const response = await api.get(
//         "/dashboard/collection-details",
//         {
//           params: {
//             start_date: globalStart,
//             end_date: globalEnd,
//           },
//         }
//       )
  
//       setCollectionDetails(response.data || [])
//     } catch (err) {
//       console.error("Collection API error:", err)
//       setCollectionDetails([])
//     } finally {
//       setCollectionLoading(false)
//     }
//   }


//   useEffect(() => {
//     if (openCollections) {
//       fetchCollectionDetails()
//     }
//   }, [openCollections, globalStart, globalEnd])

//   // ─── Derived ───
//   // Revenue + Collections trend.
//   // Revenue comes from /dashboard/control-room.
//   // Collections are aggregated from /dashboard/collection-details so the
//   // chart does not depend on a backend trend field being added immediately.
//   const chartData = useMemo(() => {
//     const trend = Array.isArray(dashboardData?.trend)
//       ? dashboardData.trend
//       : []
  
//     // -----------------------------
//     // REVENUE
//     // -----------------------------
//     const revenueMap = new Map<string, number>()
  
//     trend.forEach((item: any) => {
//       const date = String(item.date ?? "").slice(0, 10)
  
//       if (!date) return
  
//       const revenue = Number(
//         item.revenue ??
//         item.total_revenue ??
//         item.revenue_amount ??
//         item.sales ??
//         0
//       ) || 0
  
//       revenueMap.set(
//         date,
//         (revenueMap.get(date) || 0) + revenue
//       )
//     })
  
//     // -----------------------------
//     // COLLECTIONS
//     // -----------------------------
//     const collectionMap = new Map<string, number>()
  
//     if (Array.isArray(collectionDetails)) {
//       collectionDetails.forEach((item: any) => {
//         const rawDate =
//           item.collection_date ??
//           item.payment_date ??
//           item.receipt_date ??
//           item.date ??
//           item.created_at
  
//         if (!rawDate) return
  
//         const date = String(rawDate).slice(0, 10)
  
//         const amount = Number(
//           item.amount ??
//           item.paid_amount ??
//           item.collection_amount ??
//           item.received_amount ??
//           item.payment_amount ??
//           0
//         ) || 0
  
//         collectionMap.set(
//           date,
//           (collectionMap.get(date) || 0) + amount
//         )
//       })
//     }
  
//     // -----------------------------
//     // BUILD DAILY DATA
//     // -----------------------------
//     const result: {
//       date: string
//       revenue: number
//       collections: number
//     }[] = []
  
//     const start = new Date(`${globalStart}T00:00:00`)
//     const end = new Date(`${globalEnd}T00:00:00`)
  
//     for (
//       const current = new Date(start);
//       current <= end;
//       current.setDate(current.getDate() + 1)
//     ) {
//       const year = current.getFullYear()
//       const month = String(current.getMonth() + 1).padStart(2, "0")
//       const day = String(current.getDate()).padStart(2, "0")
  
//       const date = `${year}-${month}-${day}`
  
//       result.push({
//         date,
//         revenue: revenueMap.get(date) || 0,
//         collections: collectionMap.get(date) || 0,
//       })
//     }
  
//     console.log("📊 Revenue Trend:", revenueMap)
//     console.log("💰 Collection Trend:", collectionMap)
//     console.log("📈 Final Chart Data:", result)
  
//     return result
//   }, [
//     dashboardData?.trend,
//     collectionDetails,
//     globalStart,
//     globalEnd,
//   ])

//   // Real per-day series pulled straight from chartData, reused for both the
//   // KPI sparklines and the KPI % badges — no more hardcoded mock arrays.
//   const revenueSeries = useMemo(() => chartData.map((d) => d.revenue), [chartData])
//   const collectionsSeries = useMemo(() => chartData.map((d) => d.collections), [chartData])

//   // Period-over-period stats (first half of the selected range vs second
//   // half). null when there isn't enough real data — the KPI card hides the
//   // badge in that case instead of showing a fake 0%.
//   const revenueStats = useMemo(() => calcTrendStats(revenueSeries), [revenueSeries])
//   const collectionsStats = useMemo(() => calcTrendStats(collectionsSeries), [collectionsSeries])

//   const paymentData = useMemo(() => {
//     return dashboardData?.paymentHealth ?? []
//   }, [dashboardData?.paymentHealth])

//   // Low stock list from stockSnapshot – flexible field mapping
//   const lowStockList = useMemo(() => {
//     const list = dashboardData?.stockSnapshot ?? []

//     if (!Array.isArray(list) || list.length === 0) return []

//     return list
//       .map((item: any, index: number) => {
//         const name =
//           item.product_name ||
//           item.product ||
//           item.name ||
//           item.sku_name ||
//           item.title ||
//           `Product ${index + 1}`

//         const current =
//           Number(
//             item.current_stock ??
//               item.stock ??
//               item.quantity ??
//               item.qty ??
//               item.available ??
//               item.available_qty ??
//               0
//           ) || 0

//         const min =
//           Number(
//             item.min_stock ??
//               item.reorder_level ??
//               item.reorder_point ??
//               item.min_qty ??
//               item.threshold ??
//               10
//           ) || 10

//         const unit = item.unit || item.uom || "units"

//         return {
//           id: item.id ?? item.product_id ?? item.sku ?? name + index,
//           name,
//           current,
//           min,
//           unit,
//           isLow: current <= min,
//         }
//       })
//       .filter((item) => item.isLow || (dashboardData?.kpis?.lowStockCount ?? 0) > 0)
//       .sort((a, b) => a.current - b.current)
//   }, [dashboardData?.stockSnapshot, dashboardData?.kpis?.lowStockCount])

//   const growth = revenueStats?.change ?? 0
//   const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444"]

//   // ─── Loading ───
//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="flex flex-col items-center gap-4">
//           <div className="relative w-12 h-12">
//             <div className="absolute inset-0 border-4 border-indigo-100 rounded-full" />
//             <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//           </div>
//           <p className="text-sm text-gray-400 font-medium tracking-tight">Loading dashboard…</p>
//         </div>
//       </div>
//     )
//   }

//   // ─── Error ───
//   if (error) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50 px-6">
//         <div className="p-3 rounded-2xl bg-rose-50 text-rose-500">
//           <AlertTriangle size={24} />
//         </div>
//         <p className="text-gray-700 font-medium text-center">{error}</p>
//         <button
//           onClick={() => window.location.reload()}
//           className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors text-sm font-medium shadow-sm shadow-indigo-200"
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
//             <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-200">
//               D
//             </div>
//             <div>
//               <div className="flex items-center gap-2">
//                 <h1 className="text-[15px] font-bold text-gray-900 tracking-tight">
//                   Distribution Intelligence
//                 </h1>
//                 <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
//                   <span className="relative flex h-1.5 w-1.5">
//                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
//                     <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
//                   </span>
//                   Live
//                 </span>
//               </div>
//               <p className="text-[11px] text-gray-400 -mt-0.5">Enterprise Command Center</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-500/10 transition">
//               <Calendar size={14} className="text-gray-400" />
//               <input
//                 type="date"
//                 value={pendingStart}
//                 max={pendingEnd}
//                 onChange={(e) => setPendingStart(e.target.value)}
//                 className="text-xs bg-transparent outline-none text-gray-700"
//               />
//               <span className="text-gray-300">→</span>
//               <input
//                 type="date"
//                 value={pendingEnd}
//                 min={pendingStart}
//                 onChange={(e) => setPendingEnd(e.target.value)}
//                 className="text-xs bg-transparent outline-none text-gray-700"
//               />
//               <button
//                 type="button"
//                 onClick={() => {
//                   if (!pendingStart || !pendingEnd) return
//                   if (pendingEnd < pendingStart) return

//                   setGlobalStart(pendingStart)
//                   setGlobalEnd(pendingEnd)
//                 }}
//                 className="ml-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1 rounded-lg transition-colors font-medium"
//               >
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
//             title="Revenue"
//             value={formatCompact(dashboardData?.kpis.revenueToday ?? 0)}
//             change={revenueStats?.change}
//             trend={revenueStats?.trend}
//             icon={DollarSign}
//             accent="indigo"
//             sparkData={revenueSeries.length > 1 ? revenueSeries : undefined}
//             onClick={() => setOpenRevenue(true)}
//           />
//           <KPICard
//             title="Collections"
//             value={formatCompact(dashboardData?.kpis.collectionsToday ?? 0)}
//             change={collectionsStats?.change}
//             trend={collectionsStats?.trend}
//             icon={CreditCard}
//             accent="emerald"
//             sparkData={collectionsSeries.length > 1 ? collectionsSeries : undefined}
//             onClick={() => setOpenCollections(true)}
//           />
//           <KPICard
//             title="Outstanding"
//             value={formatCompact(dashboardData?.kpis.totalOutstanding ?? 0)}
//             icon={AlertTriangle}
//             accent="rose"
//             onClick={() => setOpenOutstanding(true)}
//           />
//           <KPICard
//             title="Pending Orders"
//             value={String(dashboardData?.kpis.pendingDispatch ?? 0)}
//             icon={ShoppingCart}
//             accent="amber"
//             onClick={() => setOpenPendingOrders(true)}
//           />
//           <KPICard
//             title="Low Stock SKUs"
//             value={String(dashboardData?.kpis.lowStockCount ?? lowStockList.length)}
//             icon={Package}
//             accent="amber"
//             onClick={() => setOpenLowStock(true)}
//           />
//           <KPICard
//             title="Active Customers"
//             value={String(customers.length)}
//             icon={Users}
//             accent="indigo"
//             onClick={() => setOpenCustomers(true)}
//           />
//         </div>

//         {/* ─── MAIN GRID ─── */}
//         <div className="grid grid-cols-12 gap-5">
//           {/* Revenue Trend — upgraded: composed area+line, richer gradients,
//               glass tooltip, average reference line, and a live growth badge. */}
//           <div className="col-span-12 xl:col-span-8">
//             <SectionCard
//               title="Revenue & Collections Trend"
//               subtitle="Selected date range"
//               action={
//                 <div
//                   className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
//                     growth >= 0 ? "text-emerald-600 bg-emerald-50" : "text-rose-600 bg-rose-50"
//                   }`}
//                 >
//                   {growth >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
//                   {growth >= 0 ? "+" : ""}
//                   {growth.toFixed(1)}%
//                 </div>
//               }
//             >
//               {chartData.length === 0 ? (
//                 <div className="h-[300px]">
//                   <EmptyState label="No trend data available" hint="Data will populate once orders come in" />
//                 </div>
//               ) : (
//                 <div className="h-[300px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <ComposedChart data={chartData} margin={{ top: 4, right: 4, left: -8, bottom: 0 }}>
//                       <defs>
//                         <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.32} />
//                           <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
//                         </linearGradient>
//                         <linearGradient id="collGrad" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="5%" stopColor="#10b981" stopOpacity={0.22} />
//                           <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
//                         </linearGradient>
//                         <filter id="lineShadow" x="-20%" y="-20%" width="140%" height="140%">
//                           <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#4f46e5" floodOpacity="0.18" />
//                         </filter>
//                       </defs>
//                       <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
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
//                         width={44}
//                       />
//                       <Tooltip
//                         content={
//                           <ChartTooltip
//                             valueFormatter={formatCurrency}
//                             labelFormatter={(d: string) =>
//                               new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", {
//                                 weekday: "short",
//                                 day: "numeric",
//                                 month: "short",
//                               })
//                             }
//                           />
//                         }
//                         cursor={{ stroke: "#c7d2fe", strokeWidth: 1, strokeDasharray: "4 4" }}
//                       />
//                       <Legend verticalAlign="top" height={30} iconType="circle" wrapperStyle={{ fontSize: 12 }} />
//                       {chartData.length > 1 && (
//                         <ReferenceLine
//                           y={chartData.reduce((s, d) => s + d.revenue, 0) / chartData.length}
//                           stroke="#c7d2fe"
//                           strokeDasharray="4 4"
//                           label={{
//                             value: "avg",
//                             position: "insideTopLeft",
//                             fill: "#a5b4fc",
//                             fontSize: 10,
//                           }}
//                         />
//                       )}
//                       <Area
//                         type="monotone"
//                         dataKey="revenue"
//                         stroke="#4f46e5"
//                         fill="url(#revGrad)"
//                         strokeWidth={2.5}
//                         name="Revenue"
//                         filter="url(#lineShadow)"
//                         activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
//                         animationDuration={800}
//                       />
//                       <Area
//                         type="monotone"
//                         dataKey="collections"
//                         stroke="#10b981"
//                         fill="url(#collGrad)"
//                         strokeWidth={2.5}
//                         name="Collections"
//                         activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
//                         animationDuration={800}
//                         animationBegin={120}
//                       />
//                     </ComposedChart>
//                   </ResponsiveContainer>
//                 </div>
//               )}
//             </SectionCard>
//           </div>

//           {/* Payment Distribution — upgraded: expanding active-slice donut,
//               spring-in animation, glass tooltip, live center readout. */}
//           <div className="col-span-12 xl:col-span-4">
//             <SectionCard title="Payment Distribution" subtitle="From paymentHealth">
//               {paymentData.length === 0 ? (
//                 <div className="h-[260px]">
//                   <EmptyState label="No payment data" />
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
//                           cornerRadius={4}
//                           activeIndex={activePieIndex}
//                           activeShape={renderActivePieShape}
//                           onMouseEnter={(_, i) => setActivePieIndex(i)}
//                           animationDuration={700}
//                           animationBegin={0}
//                         >
//                           {paymentData.map((_, i) => (
//                             <Cell
//                               key={i}
//                               fill={COLORS[i % COLORS.length]}
//                               stroke="#fff"
//                               strokeWidth={2}
//                               opacity={i === activePieIndex ? 1 : 0.75}
//                               style={{ transition: "opacity 0.25s ease" }}
//                             />
//                           ))}
//                         </Pie>
//                         <Tooltip
//                           content={<ChartTooltip valueFormatter={formatCurrency} />}
//                         />
//                       </PieChart>
//                     </ResponsiveContainer>
//                     <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
//                       <p className="text-2xl font-bold text-gray-900 tracking-tight tabular-nums">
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
//                         <button
//                           key={p.name}
//                           onClick={() => setActivePieIndex(i)}
//                           className={`flex items-center gap-2 text-xs px-2 py-1.5 rounded-lg transition-colors ${
//                             activePieIndex === i ? "bg-gray-50" : "hover:bg-gray-50"
//                           }`}
//                         >
//                           <div
//                             className="w-2.5 h-2.5 rounded-full flex-shrink-0"
//                             style={{ backgroundColor: COLORS[i % COLORS.length] }}
//                           />
//                           <span className="text-gray-600 truncate">{p.name}</span>
//                           <span className="ml-auto font-semibold text-gray-900 tabular-nums">{pct}%</span>
//                         </button>
//                       )
//                     })}
//                   </div>
//                 </>
//               )}
//             </SectionCard>
//           </div>

//           {/* Pareto — upgraded: gradient bars with hover highlight, glass
//               tooltip, and a marked 80% crossover point on the cumulative line. */}
//           <div className="col-span-12 xl:col-span-8">
//             <SectionCard title="Product Contribution (Pareto)" subtitle="From product-contribution">
//               {productData.length === 0 ? (
//                 <div className="h-[320px]">
//                   <EmptyState label="No product data available" />
//                 </div>
//               ) : (
//                 <div className="h-[320px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <BarChart
//                       data={productData}
//                       margin={{ bottom: 40 }}
//                       onMouseMove={(state: any) => {
//                         if (state?.isTooltipActive) {
//                           setActiveBarIndex(state.activeTooltipIndex)
//                         } else {
//                           setActiveBarIndex(null)
//                         }
//                       }}
//                       onMouseLeave={() => setActiveBarIndex(null)}
//                     >
//                       <defs>
//                         <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
//                           <stop offset="100%" stopColor="#4338ca" stopOpacity={0.85} />
//                         </linearGradient>
//                         <linearGradient id="barGradDim" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="0%" stopColor="#a5b4fc" stopOpacity={0.7} />
//                           <stop offset="100%" stopColor="#818cf8" stopOpacity={0.5} />
//                         </linearGradient>
//                       </defs>
//                       <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
//                       <XAxis
//                         dataKey="product"
//                         tick={{ fontSize: 10, fill: "#64748b" }}
//                         angle={-25}
//                         textAnchor="end"
//                         height={60}
//                         interval={0}
//                         axisLine={false}
//                         tickLine={false}
//                         tickFormatter={(v) => (v.length > 12 ? v.slice(0, 12) + "…" : v)}
//                       />
//                       <YAxis
//                         yAxisId="left"
//                         tick={{ fontSize: 11, fill: "#94a3b8" }}
//                         axisLine={false}
//                         tickLine={false}
//                       />
//                       <YAxis
//                         yAxisId="right"
//                         orientation="right"
//                         tick={{ fontSize: 11, fill: "#94a3b8" }}
//                         axisLine={false}
//                         tickLine={false}
//                       />
//                       <Tooltip
//                         content={
//                           <ChartTooltip
//                             valueFormatter={(v: number) => formatCurrency(v)}
//                           />
//                         }
//                         cursor={{ fill: "#4f46e5", fillOpacity: 0.04 }}
//                       />
//                       <Legend wrapperStyle={{ fontSize: 12 }} />
//                       <ReferenceLine
//                         yAxisId="right"
//                         y={80}
//                         stroke="#10b981"
//                         strokeDasharray="4 4"
//                         label={{ value: "80%", position: "insideTopRight", fill: "#10b981", fontSize: 11 }}
//                       />
//                       <Bar
//                         yAxisId="left"
//                         dataKey="sales"
//                         radius={[6, 6, 0, 0]}
//                         name="Sales"
//                         maxBarSize={44}
//                         animationDuration={700}
//                       >
//                         {productData.map((_, i) => (
//                           <Cell
//                             key={i}
//                             fill={
//                               activeBarIndex === null || activeBarIndex === i
//                                 ? "url(#barGrad)"
//                                 : "url(#barGradDim)"
//                             }
//                             style={{ transition: "fill 0.2s ease" }}
//                           />
//                         ))}
//                       </Bar>
//                       <Line
//                         yAxisId="right"
//                         type="monotone"
//                         dataKey="cumulative"
//                         stroke="#ef4444"
//                         strokeWidth={2.5}
//                         name="Cumulative %"
//                         dot={(props: any) => {
//                           const { cx, cy, payload, index } = props
//                           const isCrossover =
//                             payload.cumulative >= 80 &&
//                             (productData[index - 1]?.cumulative ?? 0) < 80
//                           return (
//                             <circle
//                               key={`dot-${index}`}
//                               cx={cx}
//                               cy={cy}
//                               r={isCrossover ? 5 : 3}
//                               fill={isCrossover ? "#10b981" : "#fff"}
//                               stroke="#ef4444"
//                               strokeWidth={2}
//                             />
//                           )
//                         }}
//                         activeDot={{ r: 6, strokeWidth: 2, stroke: "#fff" }}
//                         animationDuration={900}
//                         animationBegin={200}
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
//                 <EmptyState label="No product data" />
//               ) : (
//                 <div className="space-y-3.5">
//                   {productData.slice(0, 5).map((item, i) => {
//                     const max = productData[0]?.sales || 1
//                     const pct = (item.sales / max) * 100
//                     return (
//                       <div key={item.product + i}>
//                         <div className="flex justify-between text-sm mb-1">
//                           <div className="flex items-center gap-2 truncate">
//                             <span
//                               className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
//                                 i === 0
//                                   ? "bg-indigo-600 text-white"
//                                   : "bg-indigo-100 text-indigo-700"
//                               }`}
//                             >
//                               #{i + 1}
//                             </span>
//                             <span className="font-medium text-gray-800 truncate">{item.product}</span>
//                           </div>
//                           <span className="font-semibold text-indigo-600 whitespace-nowrap ml-2 tabular-nums">
//                             {formatCompact(item.sales)}
//                           </span>
//                         </div>
//                         <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
//                           <motion.div
//                             initial={{ width: 0 }}
//                             animate={{ width: `${pct}%` }}
//                             transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
//                             className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
//                           />
//                         </div>
//                         <p className="text-[10px] text-gray-400 text-right mt-0.5 tabular-nums">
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
//                       <span className="font-semibold text-gray-900 tabular-nums">{g.value}%</span>
//                     </div>
//                     <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
//                       <motion.div
//                         initial={{ width: 0 }}
//                         animate={{ width: `${g.value}%` }}
//                         transition={{ duration: 1, ease: "easeOut" }}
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
//             <SectionCard
//               title="Live Alerts"
//               subtitle={`${MOCK_ALERTS.length} active`}
//               action={
//                 <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400">
//                   <Sparkles size={11} />
//                   Updated {timeAgo()}
//                 </div>
//               }
//             >
//               <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
//                 {MOCK_ALERTS.map((alert) => (
//                   <motion.div
//                     key={alert.id}
//                     whileHover={{ scale: 1.02, y: -2 }}
//                     className={`min-w-[280px] flex-shrink-0 rounded-xl p-4 border-l-4 shadow-sm ${
//                       alert.level === "critical"
//                         ? "bg-rose-50/70 border-rose-500"
//                         : alert.level === "warning"
//                         ? "bg-amber-50/70 border-amber-500"
//                         : "bg-sky-50/70 border-sky-500"
//                     }`}
//                   >
//                     <div className="flex items-start gap-3">
//                       <div className="mt-0.5 relative">
//                         {alert.level === "critical" && (
//                           <span className="absolute -inset-1 rounded-full bg-rose-400/30 animate-ping" />
//                         )}
//                         <span className="relative">
//                           {alert.level === "critical" && <AlertTriangle size={16} className="text-rose-600" />}
//                           {alert.level === "warning" && <Zap size={16} className="text-amber-600" />}
//                           {alert.level === "info" && <Activity size={16} className="text-sky-600" />}
//                         </span>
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
//               <div className="relative space-y-4 max-h-[320px] overflow-y-auto pr-1">
//                 <div className="absolute left-4 top-1 bottom-1 w-px bg-gray-100" />
//                 {MOCK_ACTIVITY.map((item) => (
//                   <div key={item.id} className="relative flex gap-3">
//                     <div
//                       className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ring-4 ring-white ${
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
//                     <div className="flex-1 min-w-0 pt-0.5">
//                       <p className="text-sm text-gray-800 leading-snug">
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
//                         <span className="text-gray-500 tabular-nums">{stage.value.toLocaleString()}</span>
//                       </div>
//                       <div className="h-8 bg-gray-50 rounded-lg overflow-hidden">
//                         <motion.div
//                           initial={{ width: 0 }}
//                           animate={{ width: `${width}%` }}
//                           transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
//                           className="h-full rounded-lg flex items-center px-3"
//                           style={{ backgroundColor: stage.fill }}
//                         >
//                           <span className="text-[11px] font-semibold text-white tabular-nums">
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
//                 {TEAM_DATA.map((m, i) => {
//                   const pct = Math.min((m.sales / m.target) * 100, 100)
//                   return (
//                     <div key={m.name}>
//                       <div className="flex justify-between text-sm mb-1">
//                         <div className="flex items-center gap-2">
//                           <span className="w-5 h-5 rounded-md bg-gray-100 text-gray-500 text-[10px] font-bold flex items-center justify-center">
//                             {i + 1}
//                           </span>
//                           <span className="font-medium text-gray-800">{m.name}</span>
//                         </div>
//                         <span className="text-gray-500 text-xs tabular-nums">
//                           {formatCompact(m.sales)} / {formatCompact(m.target)}
//                         </span>
//                       </div>
//                       <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
//                         <motion.div
//                           initial={{ width: 0 }}
//                           animate={{ width: `${pct}%` }}
//                           transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
//                           className={`h-full rounded-full ${
//                             pct >= 90 ? "bg-emerald-500" : pct >= 70 ? "bg-indigo-500" : "bg-amber-500"
//                           }`}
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

//       {/* ─── REVENUE MODAL ─── */}
//       <AnimatePresence>
//         {openRevenue && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//             onClick={() => setOpenRevenue(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.96, opacity: 0, y: 8 }}
//               animate={{ scale: 1, opacity: 1, y: 0 }}
//               exit={{ scale: 0.96, opacity: 0, y: 8 }}
//               transition={{ duration: 0.2, ease: "easeOut" }}
//               onClick={(e) => e.stopPropagation()}
//               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-4xl max-h-[80vh] flex flex-col"
//             >
//               {/* HEADER */}
//               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
//                 <div className="flex items-center gap-2.5">
//                   <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
//                     <DollarSign size={16} />
//                   </div>
//                   <div>
//                     <h2 className="text-base font-bold text-gray-900">Revenue Details</h2>
//                     <p className="text-xs text-gray-400">
//                       {globalStart} → {globalEnd}
//                     </p>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => setOpenRevenue(false)}
//                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
//                 >
//                   <X size={18} />
//                 </button>
//               </div>

//               {/* BODY */}
//               <div className="flex-1 overflow-y-auto px-5 py-4">
//                 {revenueLoading ? (
//                   <div className="py-16 flex flex-col items-center justify-center gap-3">
//                     <div className="relative w-8 h-8">
//                       <div className="absolute inset-0 border-4 border-indigo-100 rounded-full" />
//                       <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//                     </div>
//                     <p className="text-sm text-gray-400 font-medium">Loading revenue…</p>
//                   </div>
//                 ) : revenueDetails.length === 0 ? (
//                   <EmptyState
//                     label="No revenue found"
//                     hint="No invoices found for the selected period"
//                   />
//                 ) : (
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-sm">
//                       <thead>
//                         <tr className="border-b border-gray-100">
//                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                             Invoice
//                           </th>
//                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                             Customer
//                           </th>
//                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                             Date
//                           </th>
//                           <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
//                             Amount
//                           </th>
//                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                             Status
//                           </th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {revenueDetails.map((item) => (
//                           <tr
//                             key={String(item.id)}
//                             className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
//                           >
//                             <td className="px-3 py-3 font-medium text-gray-900">
//                               {item.invoice_no || "-"}
//                             </td>
//                             <td className="px-3 py-3 text-gray-700">
//                               {item.customer_name || "-"}
//                             </td>
//                             <td className="px-3 py-3 text-gray-500">
//                               {item.invoice_date
//                                 ? new Date(item.invoice_date).toLocaleDateString("en-IN")
//                                 : "-"}
//                             </td>
//                             <td className="px-3 py-3 text-right font-semibold text-indigo-600 tabular-nums">
//                               {formatCurrency(Number(item.amount || 0))}
//                             </td>
//                             <td className="px-3 py-3">
//                               <span className="px-2 py-1 rounded-lg bg-gray-100 text-xs text-gray-600 font-medium">
//                                 {item.status || "-"}
//                               </span>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>

//               {/* FOOTER */}
//               <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
//                 <div>
//                   <span className="text-xs text-gray-400">Total Revenue</span>
//                   <p className="text-lg font-bold text-gray-900 tabular-nums">
//                     {formatCurrency(
//                       revenueDetails.reduce((sum, item) => sum + Number(item.amount || 0), 0)
//                     )}
//                   </p>
//                 </div>
//                 <button
//                   onClick={() => {
//                     setOpenRevenue(false)
//                     navigate("/invoices")
//                   }}
//                   className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 shadow-sm shadow-indigo-200"
//                 >
//                   View Invoices
//                   <ChevronRight size={16} />
//                 </button>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ─── COLLECTIONS MODAL ─── */}
//       <AnimatePresence>
//         {openCollections && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//             onClick={() => setOpenCollections(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.96, opacity: 0, y: 8 }}
//               animate={{ scale: 1, opacity: 1, y: 0 }}
//               exit={{ scale: 0.96, opacity: 0, y: 8 }}
//               transition={{ duration: 0.2, ease: "easeOut" }}
//               onClick={(e) => e.stopPropagation()}
//               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-5xl max-h-[85vh] flex flex-col"
//             >
//               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
//                 <div className="flex items-center gap-2.5">
//                   <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
//                     <CreditCard size={16} />
//                   </div>
//                   <div>
//                     <h2 className="text-base font-bold text-gray-900">
//                       Collection Details
//                     </h2>
//                     <p className="text-xs text-gray-400">
//                       {globalStart} → {globalEnd}
//                     </p>
//                   </div>
//                 </div>

//                 <button
//                   onClick={() => setOpenCollections(false)}
//                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
//                 >
//                   <X size={18} />
//                 </button>
//               </div>

//               <div className="flex-1 overflow-y-auto px-5 py-4">
//                 {collectionLoading ? (
//                   <div className="py-16 flex flex-col items-center justify-center gap-3">
//                     <div className="relative w-8 h-8">
//                       <div className="absolute inset-0 border-4 border-emerald-100 rounded-full" />
//                       <div className="absolute inset-0 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
//                     </div>
//                     <p className="text-sm text-gray-400 font-medium">
//                       Loading collections…
//                     </p>
//                   </div>
//                 ) : collectionDetails.length === 0 ? (
//                   <EmptyState
//                     label="No collections found"
//                     hint="No payments were recorded for the selected period"
//                   />
//                 ) : (
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-sm">
//                       <thead>
//                         <tr className="border-b border-gray-100">
//                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                             Receipt / Reference
//                           </th>
//                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                             Customer
//                           </th>
//                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                             Date
//                           </th>
//                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                             Mode
//                           </th>
//                           <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
//                             Amount
//                           </th>
//                           <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                             Status
//                           </th>
//                         </tr>
//                       </thead>

//                       <tbody>
//                         {collectionDetails.map((item, index) => {
//                           const amount = Number(
//                             item.amount ??
//                             item.paid_amount ??
//                             item.collection_amount ??
//                             item.received_amount ??
//                             item.payment_amount ??
//                             0
//                           ) || 0

//                           const date =
//                             item.collection_date ??
//                             item.payment_date ??
//                             item.receipt_date ??
//                             item.date ??
//                             item.created_at

//                           return (
//                             <tr
//                               key={String(item.id ?? item.payment_id ?? item.receipt_id ?? index)}
//                               className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
//                             >
//                               <td className="px-3 py-3 font-medium text-gray-900">
//                                 {item.receipt_no ??
//                                   item.receipt_number ??
//                                   item.payment_no ??
//                                   item.reference_no ??
//                                   item.id ??
//                                   "-"}
//                               </td>

//                               <td className="px-3 py-3 text-gray-700">
//                                 {item.customer_name ??
//                                   item.customer ??
//                                   item.customer?.name ??
//                                   "-"}
//                               </td>

//                               <td className="px-3 py-3 text-gray-500">
//                                 {date
//                                   ? new Date(date).toLocaleDateString("en-IN")
//                                   : "-"}
//                               </td>

//                               <td className="px-3 py-3 text-gray-500">
//                                 {item.payment_mode ??
//                                   item.payment_method ??
//                                   item.mode ??
//                                   "-"}
//                               </td>

//                               <td className="px-3 py-3 text-right font-semibold text-emerald-600 tabular-nums">
//                                 {formatCurrency(amount)}
//                               </td>

//                               <td className="px-3 py-3">
//                                 <span className="px-2 py-1 rounded-lg bg-gray-100 text-xs text-gray-600 font-medium">
//                                   {item.status ?? "Collected"}
//                                 </span>
//                               </td>
//                             </tr>
//                           )
//                         })}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>

//               <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
//                 <div>
//                   <span className="text-xs text-gray-400">
//                     Total Collections
//                   </span>
//                   <p className="text-lg font-bold text-gray-900 tabular-nums">
//                     {formatCurrency(
//                       collectionDetails.reduce((sum, item) => {
//                         const amount = Number(
//                           item.amount ??
//                           item.paid_amount ??
//                           item.collection_amount ??
//                           item.received_amount ??
//                           item.payment_amount ??
//                           0
//                         ) || 0
//                         return sum + amount
//                       }, 0)
//                     )}
//                   </p>
//                 </div>

//                 <button
//                   onClick={() => {
//                     setOpenCollections(false)
//                     navigate("/sales-payments")
//                   }}
//                   className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 shadow-sm shadow-emerald-200"
//                 >
//                   View All Collections
//                   <ChevronRight size={16} />
//                 </button>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ─── OUTSTANDING MODAL ─── */}
//       <AnimatePresence>
//         {openOutstanding && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//             onClick={() => setOpenOutstanding(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.96, opacity: 0, y: 8 }}
//               animate={{ scale: 1, opacity: 1, y: 0 }}
//               exit={{ scale: 0.96, opacity: 0, y: 8 }}
//               transition={{ duration: 0.2, ease: "easeOut" }}
//               onClick={(e) => e.stopPropagation()}
//               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
//             >
//               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
//                 <div className="flex items-center gap-2.5">
//                   <div className="p-2 rounded-lg bg-rose-50 text-rose-500">
//                     <AlertTriangle size={16} />
//                   </div>
//                   <h2 className="text-base font-bold text-gray-900">Outstanding Customers</h2>
//                 </div>
//                 <button
//                   onClick={() => setOpenOutstanding(false)}
//                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
//                 >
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
//                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
//                   />
//                 </div>
//               </div>

//               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
//                 {outstandingCustomers.length === 0 ? (
//                   <EmptyState label="No outstanding customers" />
//                 ) : (
//                   outstandingCustomers
//                     .filter((c) =>
//                       c.name
//                         ?.toLowerCase()
//                         .includes(searchOutstanding.toLowerCase())
//                     )
//                     .map((c) => (
//                       <div
//                         key={String(c.id)}
//                         className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
//                       >
//                         <div>
//                           <p className="text-sm font-medium text-gray-900">
//                             {c.name}
//                           </p>

//                           <p className="text-xs text-gray-400">
//                             {c.beat || "Unassigned"} Beat
//                           </p>

//                           {c.credit_exceeded && (
//                             <p className="text-[10px] text-rose-500 mt-0.5 font-medium">
//                               Credit limit exceeded
//                             </p>
//                           )}
//                         </div>

//                         <span
//                           className={`text-sm font-semibold tabular-nums ${
//                             c.credit_exceeded
//                               ? "text-rose-600"
//                               : "text-gray-700"
//                           }`}
//                         >
//                           {formatCurrency(c.due)}
//                         </span>
//                       </div>
//                     ))
//                 )}
//               </div>

//               <div className="px-5 py-4 border-t border-gray-100">
//                 <button
//                   onClick={() => navigate("/reports/outstanding")}
//                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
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
//             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//             onClick={() => setOpenLowStock(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.96, opacity: 0, y: 8 }}
//               animate={{ scale: 1, opacity: 1, y: 0 }}
//               exit={{ scale: 0.96, opacity: 0, y: 8 }}
//               transition={{ duration: 0.2, ease: "easeOut" }}
//               onClick={(e) => e.stopPropagation()}
//               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
//             >
//               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
//                 <div className="flex items-center gap-2.5">
//                   <div className="p-2 rounded-lg bg-amber-50 text-amber-500">
//                     <Package size={16} />
//                   </div>
//                   <div>
//                     <h2 className="text-base font-bold text-gray-900">Low Stock Products</h2>
//                     <p className="text-xs text-gray-400">{lowStockList.length} items need attention</p>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => setOpenLowStock(false)}
//                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
//                 >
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
//                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
//                   />
//                 </div>
//               </div>

//               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
//                 {lowStockList.length === 0 ? (
//                   <EmptyState label="No low stock items" />
//                 ) : (
//                   lowStockList
//                     .filter((item) =>
//                       item.name.toLowerCase().includes(searchLowStock.toLowerCase())
//                     )
//                     .map((item) => (
//                       <div
//                         key={String(item.id)}
//                         className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
//                       >
//                         <div>
//                           <p className="text-sm font-medium text-gray-900">{item.name}</p>
//                           <p className="text-xs text-gray-400">
//                             Min: {item.min} {item.unit}
//                           </p>
//                         </div>
//                         <span
//                           className={`text-sm font-semibold tabular-nums ${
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
//                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
//                 >
//                   Go to Products <ChevronRight size={16} />
//                 </button>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//       {/* ─── PENDING ORDERS MODAL ─── */}
// <AnimatePresence>
//   {openPendingOrders && (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//       onClick={() => setOpenPendingOrders(false)}
//     >
//       <motion.div
//         initial={{ scale: 0.96, opacity: 0, y: 8 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.96, opacity: 0, y: 8 }}
//         transition={{
//           duration: 0.2,
//           ease: "easeOut"
//         }}
//         onClick={(e) => e.stopPropagation()}
//         className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-4xl max-h-[80vh] flex flex-col"
//       >

//         {/* HEADER */}
//         <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">

//           <div className="flex items-center gap-2.5">

//             <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
//               <ShoppingCart size={16} />
//             </div>

//             <div>
//               <h2 className="text-base font-bold text-gray-900">
//                 Pending Orders
//               </h2>

//               <p className="text-xs text-gray-400">
//                 {pendingOrders.length} orders awaiting processing
//               </p>
//             </div>

//           </div>

//           <button
//             onClick={() => setOpenPendingOrders(false)}
//             className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
//           >
//             <X size={18} />
//           </button>

//         </div>

//         {/* BODY */}
//         <div className="flex-1 overflow-y-auto px-5 py-4">

//           {pendingOrdersLoading ? (

//             <div className="py-16 flex flex-col items-center justify-center gap-3">

//               <div className="relative w-8 h-8">
//                 <div className="absolute inset-0 border-4 border-amber-100 rounded-full" />

//                 <div className="absolute inset-0 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
//               </div>

//               <p className="text-sm text-gray-400 font-medium">
//                 Loading pending orders…
//               </p>

//             </div>

//           ) : pendingOrders.length === 0 ? (

//             <EmptyState
//               label="No pending orders"
//               hint="All orders are currently processed"
//             />

//           ) : (

//             <div className="overflow-x-auto">

//               <table className="w-full text-sm">

//                 <thead>
//                   <tr className="border-b border-gray-100">

//                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                       Order
//                     </th>

//                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                       Customer
//                     </th>

//                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                       Date
//                     </th>

//                     <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500">
//                       Amount
//                     </th>

//                     <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">
//                       Status
//                     </th>

//                   </tr>
//                 </thead>

//                 <tbody>

//                   {pendingOrders.map((order) => (

//                     <tr
//                       key={String(order.id)}
//                       className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
//                     >

//                       <td className="px-3 py-3 font-medium text-gray-900">
//                         {order.order_no || `#${order.id}`}
//                       </td>

//                       <td className="px-3 py-3 text-gray-700">
//                         {order.customer_name || "-"}
//                       </td>

//                       <td className="px-3 py-3 text-gray-500">
//                         {order.order_date
//                           ? new Date(
//                               order.order_date
//                             ).toLocaleDateString("en-IN")
//                           : "-"
//                         }
//                       </td>

//                       <td className="px-3 py-3 text-right font-semibold text-gray-900">
//                         {formatCurrency(
//                           Number(order.amount || 0)
//                         )}
//                       </td>

//                       <td className="px-3 py-3">

//                         <span className="px-2 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-medium">
//                           {order.status}
//                         </span>

//                       </td>

//                     </tr>

//                   ))}

//                 </tbody>

//               </table>

//             </div>

//           )}

//         </div>

//         {/* FOOTER */}
//         <div className="px-5 py-4 border-t border-gray-100 flex justify-between items-center">

//           <div>
//             <span className="text-xs text-gray-400">
//               Total Pending
//             </span>

//             <p className="text-lg font-bold text-gray-900">
//               {pendingOrders.length}
//             </p>
//           </div>

//           <button
//             onClick={() => {
//               setOpenPendingOrders(false)
//               navigate("/orders")
//             }}
//             className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2"
//           >
//             View All Orders
//             <ChevronRight size={16} />
//           </button>

//         </div>

//       </motion.div>
//     </motion.div>
//   )}
// </AnimatePresence>
//       {/* ─── ACTIVE CUSTOMERS MODAL ─── */}
//       <AnimatePresence>
//         {openCustomers && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//             onClick={() => setOpenCustomers(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.96, opacity: 0, y: 8 }}
//               animate={{ scale: 1, opacity: 1, y: 0 }}
//               exit={{ scale: 0.96, opacity: 0, y: 8 }}
//               transition={{ duration: 0.2, ease: "easeOut" }}
//               onClick={(e) => e.stopPropagation()}
//               className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 w-full max-w-md max-h-[80vh] flex flex-col"
//             >
//               <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
//                 <div className="flex items-center gap-2.5">
//                   <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
//                     <Users size={16} />
//                   </div>
//                   <div>
//                     <h2 className="text-base font-bold text-gray-900">Active Customers</h2>
//                     <p className="text-xs text-gray-400">{customers.length} customers</p>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => setOpenCustomers(false)}
//                   className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
//                 >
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
//                     className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
//                   />
//                 </div>
//               </div>

//               <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">
//                 {customers.length === 0 ? (
//                   <EmptyState
//                     label="No customer data loaded"
//                     hint="Check /dashboard/active-customers endpoint"
//                   />
//                 ) : (
//                   customers
//                     .filter((c) =>
//                       c.name?.toLowerCase().includes(searchCustomers.toLowerCase())
//                     )
//                     .map((c) => (
//                       <div
//                         key={String(c.id)}
//                         className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50 transition-colors"
//                       >
//                         <div>
//                           <p className="text-sm font-medium text-gray-900">{c.name}</p>
//                           <p className="text-xs text-gray-400">
//                             {c.beat || "No beat"} {c.phone ? `• ${c.phone}` : ""}
//                           </p>
//                         </div>
//                         {c.outstanding !== undefined && (
//                           <span className="text-sm font-semibold text-gray-700 tabular-nums">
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
//                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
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
  Sector,
  BarChart,
  Bar,
  Line,
  Legend,
  ReferenceLine,
  ComposedChart,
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

// Derives a period-over-period % change + direction from a plain numeric
// series (first half of the range vs second half). Returns null when there
// isn't enough real data to support a claim — callers should hide the badge
// rather than show a misleading 0%.
const calcTrendStats = (
  series: number[]
): { change: number; trend: "up" | "down" } | null => {
  const clean = series.filter((v) => Number.isFinite(v))
  if (clean.length < 2) return null

  const mid = Math.floor(clean.length / 2)
  const firstHalf = clean.slice(0, mid)
  const secondHalf = clean.slice(mid)
  const avg = (arr: number[]) => arr.reduce((s, v) => s + v, 0) / (arr.length || 1)

  const prev = avg(firstHalf)
  const curr = avg(secondHalf)

  if (prev === 0 && curr === 0) return null

  const pct = prev === 0 ? 100 : ((curr - prev) / prev) * 100
  return { change: pct, trend: pct >= 0 ? "up" : "down" }
}

// ─────────────────────────────────────────────
// CHART HELPERS (upgraded chart building blocks)
// ─────────────────────────────────────────────

// Glassmorphic, consistent tooltip used across every chart.
const ChartTooltip = memo(function ChartTooltip({
  active,
  payload,
  label,
  valueFormatter = formatCurrency,
  labelFormatter,
}: any) {
  if (!active || !payload || !payload.length) return null

  return (
    <div className="rounded-xl border border-gray-100 bg-white/95 backdrop-blur-md px-3.5 py-2.5 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)] min-w-[150px]">
      {label !== undefined && (
        <p className="text-[11px] font-semibold text-gray-400 mb-1.5 tracking-wide uppercase">
          {labelFormatter ? labelFormatter(label) : label}
        </p>
      )}
      <div className="space-y-1">
        {payload.map((entry: any, i: number) => (
          <div key={i} className="flex items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: entry.color || entry.stroke || entry.fill }}
              />
              <span className="text-gray-500 truncate">{entry.name}</span>
            </div>
            <span className="font-semibold text-gray-900 tabular-nums whitespace-nowrap">
              {typeof entry.value === "number" ? valueFormatter(entry.value) : entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
})

// Expanding "active" slice for the payment distribution donut — the
// selected wedge lifts slightly and shows its share on hover.
const renderActivePieShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props
  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        cornerRadius={4}
        stroke="#fff"
        strokeWidth={2}
      />
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={outerRadius + 9}
        outerRadius={outerRadius + 11}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        opacity={0.35}
      />
    </g>
  )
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
  change?: number | null
  icon: any
  trend?: "up" | "down"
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
  const gradId = `spark-${title.replace(/\s/g, "")}`
  const sparkPoints = sparkData?.map((v, i) => ({ v, i })) ?? []
  const lastPoint = sparkPoints[sparkPoints.length - 1]

  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onClick?.()
        }
      }}
      className="relative bg-white rounded-2xl border border-gray-100 p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(79,70,229,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 transition-shadow duration-300 cursor-pointer group overflow-hidden"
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
        {typeof change === "number" && Number.isFinite(change) ? (
          <div
            className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full tabular-nums ${
              trend === "up"
                ? "bg-emerald-50 text-emerald-600"
                : "bg-rose-50 text-rose-600"
            }`}
          >
            {trend === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {Math.abs(change).toFixed(1)}%
          </div>
        ) : (
          <div className="flex items-center gap-0.5 text-[11px] font-medium text-gray-300 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
            Details
            <ChevronRight size={12} />
          </div>
        )}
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
            <AreaChart data={sparkPoints} margin={{ top: 4, right: 2, bottom: 0, left: 2 }}>
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={a.solid} stopOpacity={0.32} />
                  <stop offset="100%" stopColor={a.solid} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Tooltip
                cursor={false}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null
                  return (
                    <div className="rounded-lg bg-gray-900 text-white text-[10px] font-semibold px-2 py-1 shadow-lg tabular-nums">
                      {payload[0].value}
                    </div>
                  )
                }}
              />
              <Area
                type="monotone"
                dataKey="v"
                stroke={a.solid}
                fill={`url(#${gradId})`}
                strokeWidth={2}
                strokeLinecap="round"
                isAnimationActive={true}
                animationDuration={900}
                dot={false}
                activeDot={{ r: 3.5, stroke: "#fff", strokeWidth: 1.5, fill: a.solid }}
              />
            </AreaChart>
          </ResponsiveContainer>
          {lastPoint && (
            <div
              className="absolute top-0 h-2 w-2 rounded-full ring-2 ring-white"
              style={{
                backgroundColor: a.solid,
                right: 0,
                transform: "translateY(-2px)",
              }}
            />
          )}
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
  // Applied date range used for API requests.
  const [globalStart, setGlobalStart] = useState("2026-08-11")
  const [globalEnd, setGlobalEnd] = useState("2026-08-17")

  // Draft date range used by the date picker until Apply is clicked.
  const [pendingStart, setPendingStart] = useState("2026-08-11")
  const [pendingEnd, setPendingEnd] = useState("2026-08-17")
  const [activePieIndex, setActivePieIndex] = useState(0)
  const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null)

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
        // Send the applied date range to the backend.
        const response = await api.get("/dashboard/control-room", {
          params: {
            start_date: globalStart,
            end_date: globalEnd,
          },
        })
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

  // Real per-day series pulled straight from chartData, reused for both the
  // KPI sparklines and the KPI % badges — no more hardcoded mock arrays.
  const revenueSeries = useMemo(() => chartData.map((d) => d.revenue), [chartData])
  const collectionsSeries = useMemo(() => chartData.map((d) => d.collections), [chartData])

  // Period-over-period stats (first half of the selected range vs second
  // half). null when there isn't enough real data — the KPI card hides the
  // badge in that case instead of showing a fake 0%.
  const revenueStats = useMemo(() => calcTrendStats(revenueSeries), [revenueSeries])
  const collectionsStats = useMemo(() => calcTrendStats(collectionsSeries), [collectionsSeries])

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

  const growth = revenueStats?.change ?? 0
  const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444"]

  // ─── Live Alerts (real data) ───
  // Combines whatever the backend already computes in
  // control-room's `alerts` field with alerts derived from data already
  // on the page (low stock, over-credit customers, pending dispatch), so
  // the card is meaningful even before the backend adds its own rules.
  const liveAlerts = useMemo<AlertItem[]>(() => {
    const alerts: AlertItem[] = []

    // 1. Alerts the backend already computes.
    if (Array.isArray(dashboardData?.alerts)) {
      dashboardData.alerts.forEach((a: any, i: number) => {
        if (!a?.message) return
        alerts.push({
          id: `api-${i}`,
          level: (a.level as AlertItem["level"]) ?? "info",
          message: a.message,
          time: "Live",
        })
      })
    }

    // 2. Low stock items — most urgent (zero stock) first.
    lowStockList
      .filter((item) => item.current <= item.min)
      .slice(0, 5)
      .forEach((item) => {
        alerts.push({
          id: `stock-${item.id}`,
          level: item.current === 0 ? "critical" : "warning",
          message: `Low stock: ${item.name} (${item.current} ${item.unit} left, min ${item.min})`,
          time: "Live",
        })
      })

    // 3. Customers over their credit limit.
    outstandingCustomers
      .filter((c: any) => c.credit_exceeded)
      .slice(0, 5)
      .forEach((c: any) => {
        alerts.push({
          id: `credit-${c.id}`,
          level: "critical",
          message: `Outstanding > credit limit: ${c.name} (${formatCurrency(Number(c.due || 0))})`,
          time: "Live",
        })
      })

    // 4. Pending dispatch volume.
    const pendingCount = dashboardData?.kpis?.pendingDispatch ?? 0
    if (pendingCount > 0) {
      alerts.push({
        id: "pending-dispatch",
        level: pendingCount > 10 ? "warning" : "info",
        message: `${pendingCount} order${pendingCount === 1 ? "" : "s"} pending dispatch`,
        time: "Live",
      })
    }

    return alerts
  }, [dashboardData, lowStockList, outstandingCustomers])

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
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-500/10 transition">
                <Calendar size={14} className="text-gray-400" />
                <input
                  type="date"
                  value={pendingStart}
                  onChange={(e) => setPendingStart(e.target.value)}
                  className="text-xs bg-transparent outline-none text-gray-700"
                />
                <span className="text-gray-300">→</span>
                <input
                  type="date"
                  value={pendingEnd}
                  onChange={(e) => setPendingEnd(e.target.value)}
                  className="text-xs bg-transparent outline-none text-gray-700"
                />
                <button
                  type="button"
                  disabled={!pendingStart || !pendingEnd || pendingEnd < pendingStart}
                  onClick={() => {
                    if (!pendingStart || !pendingEnd) return
                    if (pendingEnd < pendingStart) return

                    setGlobalStart(pendingStart)
                    setGlobalEnd(pendingEnd)
                  }}
                  className="ml-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:cursor-not-allowed disabled:hover:bg-gray-200 text-white text-xs px-3 py-1 rounded-lg transition-colors font-medium"
                >
                  Apply
                </button>
              </div>
              {pendingStart && pendingEnd && pendingEnd < pendingStart && (
                <p className="text-[10px] text-rose-500 font-medium pr-1">
                  End date must be on or after the start date
                </p>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
        {/* ─── KPI ROW ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <KPICard
            title="Revenue"
            value={formatCompact(dashboardData?.kpis.revenueToday ?? 0)}
            change={revenueStats?.change}
            trend={revenueStats?.trend}
            icon={DollarSign}
            accent="indigo"
            sparkData={revenueSeries.length > 1 ? revenueSeries : undefined}
            onClick={() => setOpenRevenue(true)}
          />
          <KPICard
            title="Collections"
            value={formatCompact(dashboardData?.kpis.collectionsToday ?? 0)}
            change={collectionsStats?.change}
            trend={collectionsStats?.trend}
            icon={CreditCard}
            accent="emerald"
            sparkData={collectionsSeries.length > 1 ? collectionsSeries : undefined}
            onClick={() => setOpenCollections(true)}
          />
          <KPICard
            title="Outstanding"
            value={formatCompact(dashboardData?.kpis.totalOutstanding ?? 0)}
            icon={AlertTriangle}
            accent="rose"
            onClick={() => setOpenOutstanding(true)}
          />
          <KPICard
            title="Pending Orders"
            value={String(dashboardData?.kpis.pendingDispatch ?? 0)}
            icon={ShoppingCart}
            accent="amber"
            onClick={() => setOpenPendingOrders(true)}
          />
          <KPICard
            title="Low Stock SKUs"
            value={String(dashboardData?.kpis.lowStockCount ?? lowStockList.length)}
            icon={Package}
            accent="amber"
            onClick={() => setOpenLowStock(true)}
          />
          <KPICard
            title="Active Customers"
            value={String(customers.length)}
            icon={Users}
            accent="indigo"
            onClick={() => setOpenCustomers(true)}
          />
        </div>

        {/* ─── MAIN GRID ─── */}
        <div className="grid grid-cols-12 gap-5">
          {/* Revenue Trend — upgraded: composed area+line, richer gradients,
              glass tooltip, average reference line, and a live growth badge. */}
          <div className="col-span-12 xl:col-span-8">
            <SectionCard
              title="Revenue & Collections Trend"
              subtitle="Selected date range"
              action={
                <div
                  className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                    growth >= 0 ? "text-emerald-600 bg-emerald-50" : "text-rose-600 bg-rose-50"
                  }`}
                >
                  {growth >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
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
                    <ComposedChart data={chartData} margin={{ top: 4, right: 4, left: -8, bottom: 0 }}>
                      <defs>
                        <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.32} />
                          <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="collGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.22} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                        <filter id="lineShadow" x="-20%" y="-20%" width="140%" height="140%">
                          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#4f46e5" floodOpacity="0.18" />
                        </filter>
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
                        width={44}
                      />
                      <Tooltip
                        content={
                          <ChartTooltip
                            valueFormatter={formatCurrency}
                            labelFormatter={(d: string) =>
                              new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", {
                                weekday: "short",
                                day: "numeric",
                                month: "short",
                              })
                            }
                          />
                        }
                        cursor={{ stroke: "#c7d2fe", strokeWidth: 1, strokeDasharray: "4 4" }}
                      />
                      <Legend verticalAlign="top" height={30} iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                      {chartData.length > 1 && (
                        <ReferenceLine
                          y={chartData.reduce((s, d) => s + d.revenue, 0) / chartData.length}
                          stroke="#c7d2fe"
                          strokeDasharray="4 4"
                          label={{
                            value: "avg",
                            position: "insideTopLeft",
                            fill: "#a5b4fc",
                            fontSize: 10,
                          }}
                        />
                      )}
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#4f46e5"
                        fill="url(#revGrad)"
                        strokeWidth={2.5}
                        name="Revenue"
                        filter="url(#lineShadow)"
                        activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
                        animationDuration={800}
                      />
                      <Area
                        type="monotone"
                        dataKey="collections"
                        stroke="#10b981"
                        fill="url(#collGrad)"
                        strokeWidth={2.5}
                        name="Collections"
                        activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
                        animationDuration={800}
                        animationBegin={120}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              )}
            </SectionCard>
          </div>

          {/* Payment Distribution — upgraded: expanding active-slice donut,
              spring-in animation, glass tooltip, live center readout. */}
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
                          activeIndex={activePieIndex}
                          activeShape={renderActivePieShape}
                          onMouseEnter={(_, i) => setActivePieIndex(i)}
                          animationDuration={700}
                          animationBegin={0}
                        >
                          {paymentData.map((_, i) => (
                            <Cell
                              key={i}
                              fill={COLORS[i % COLORS.length]}
                              stroke="#fff"
                              strokeWidth={2}
                              opacity={i === activePieIndex ? 1 : 0.75}
                              style={{ transition: "opacity 0.25s ease" }}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          content={<ChartTooltip valueFormatter={formatCurrency} />}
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

          {/* Pareto — upgraded: gradient bars with hover highlight, glass
              tooltip, and a marked 80% crossover point on the cumulative line. */}
          <div className="col-span-12 xl:col-span-8">
            <SectionCard title="Product Contribution (Pareto)" subtitle="From product-contribution">
              {productData.length === 0 ? (
                <div className="h-[320px]">
                  <EmptyState label="No product data available" />
                </div>
              ) : (
                <div className="h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={productData}
                      margin={{ bottom: 40 }}
                      onMouseMove={(state: any) => {
                        if (state?.isTooltipActive) {
                          setActiveBarIndex(state.activeTooltipIndex)
                        } else {
                          setActiveBarIndex(null)
                        }
                      }}
                      onMouseLeave={() => setActiveBarIndex(null)}
                    >
                      <defs>
                        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
                          <stop offset="100%" stopColor="#4338ca" stopOpacity={0.85} />
                        </linearGradient>
                        <linearGradient id="barGradDim" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#a5b4fc" stopOpacity={0.7} />
                          <stop offset="100%" stopColor="#818cf8" stopOpacity={0.5} />
                        </linearGradient>
                      </defs>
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
                        content={
                          <ChartTooltip
                            valueFormatter={(v: number) => formatCurrency(v)}
                          />
                        }
                        cursor={{ fill: "#4f46e5", fillOpacity: 0.04 }}
                      />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <ReferenceLine
                        yAxisId="right"
                        y={80}
                        stroke="#10b981"
                        strokeDasharray="4 4"
                        label={{ value: "80%", position: "insideTopRight", fill: "#10b981", fontSize: 11 }}
                      />
                      <Bar
                        yAxisId="left"
                        dataKey="sales"
                        radius={[6, 6, 0, 0]}
                        name="Sales"
                        maxBarSize={44}
                        animationDuration={700}
                      >
                        {productData.map((_, i) => (
                          <Cell
                            key={i}
                            fill={
                              activeBarIndex === null || activeBarIndex === i
                                ? "url(#barGrad)"
                                : "url(#barGradDim)"
                            }
                            style={{ transition: "fill 0.2s ease" }}
                          />
                        ))}
                      </Bar>
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="cumulative"
                        stroke="#ef4444"
                        strokeWidth={2.5}
                        name="Cumulative %"
                        dot={(props: any) => {
                          const { cx, cy, payload, index } = props
                          const isCrossover =
                            payload.cumulative >= 80 &&
                            (productData[index - 1]?.cumulative ?? 0) < 80
                          return (
                            <circle
                              key={`dot-${index}`}
                              cx={cx}
                              cy={cy}
                              r={isCrossover ? 5 : 3}
                              fill={isCrossover ? "#10b981" : "#fff"}
                              stroke="#ef4444"
                              strokeWidth={2}
                            />
                          )
                        }}
                        activeDot={{ r: 6, strokeWidth: 2, stroke: "#fff" }}
                        animationDuration={900}
                        animationBegin={200}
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

          {/* Live Alerts — real data (backend alerts + derived from stock,
              credit-exceeded customers, and pending dispatch) */}
          <div className="col-span-12">
            <SectionCard
              title="Live Alerts"
              subtitle={`${liveAlerts.length} active`}
              action={
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400">
                  <Sparkles size={11} />
                  Updated {timeAgo()}
                </div>
              }
            >
              {liveAlerts.length === 0 ? (
                <div className="h-[120px]">
                  <EmptyState label="No active alerts" hint="You're all caught up" />
                </div>
              ) : (
                <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
                  {liveAlerts.map((alert) => (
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
              )}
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