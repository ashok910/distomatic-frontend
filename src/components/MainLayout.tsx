// // // v1

// // "use client"

// // import { Outlet, useNavigate, useLocation } from "react-router-dom"
// // import { useState } from "react"
// // import {
// //   LayoutDashboard,
// //   Package,
// //   Users,
// //   ShoppingCart,
// //   ReceiptText,
// //   Warehouse,
// //   FileText,
// //   LogOut,
// //   RotateCcw,
// //   CreditCard,
// //   BarChart3,
// //   Shield,
// //   Menu,
// //   Brain,
// //   Map,
// //   Receipt,
// //   MapPin,
// //   BookOpen,
// //   History,
// //   ChevronDown,
// //   FileSpreadsheet,
// //   TrendingUp,
// //   Wallet,
// //   Store,
  
// // } from "lucide-react"

// // /* ── nav structure ── */
// // const NAV = [
// //   {
// //     group: null,
// //     items: [
// //       { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
// //     ],
// //   },
// //   {
// //     group: "Sales",
// //     items: [
// //       { icon: ShoppingCart, label: "Sales Order",     path: "/orders" },
// //       { icon: FileText,     label: "Sales Invoice",   path: "/invoices" },
// //       { icon: CreditCard,   label: "Sales Payment",   path: "/orders/payments" },
// //       { icon: History,      label: "Payment History", path: "/sales-payments" },
// //       { icon: RotateCcw,    label: "Sales Returns",   path: "/sales-returns" },
// //     ],
// //   },
// //   {
// //     group: "Purchase",
// //     items: [
  
// //       {
// //         icon: FileText,
// //         label: "Purchase Orders",
// //         path: "/purchase-orders"
// //       },
  
// //       {
// //         icon: FileText,
// //         label: "Purchase Invoice",
// //         path: "/purchase-invoices"
// //       },
  
// //       {
// //         icon: RotateCcw,
// //         label: "Purchase Returns",
// //         path: "/purchase-returns"
// //       },
  
// //       {
// //         icon: CreditCard,
// //         label: "Create Vendor Payment",
// //         path: "/vendor-payments"
// //       },
  
// //       {
// //         icon: Wallet,
// //         label: "Vendor Payment History",
// //         path: "/vendor-payments-list"
// //       },
      
  
// //     ],
// //   },
// //   {
// //     group: "Master",
// //     items: [
// //       { icon: Package,   label: "Products",    path: "/products" },
// //       { icon: Package,   label: "Material",    path: "/materials" },
// //       { icon: FileText,  label: "PIR",         path: "/pir" },
// //       { icon: Users,     label: "Customers",   path: "/customers" },
// //       { icon: Users,     label: "Vendors",     path: "/vendors" },
// //       { icon: Warehouse, label: "Stock",       path: "/stock" },
// //       { icon: MapPin,    label: "Beat Master", path: "/beats" },
// //       { icon: BookOpen,  label: "Ledger",      path: "/ledger" },
// //       { icon: Package, label: "UOM Master", path: "/uom-master" },
      
// //     ],
// //   },
// //   // {
// //   //   group: "Reports",
// //   //   items: [
// //   //     { icon: BarChart3,   label: "Sales Report",       path: "/sales-report" },
// //   //     { icon: TrendingUp,  label: "Outstanding Report",  path: "/outstanding-report" },
// //   //   ],
// //   // },
// //   {
// //   group: "Reports",
// //   items: [

// //     {
// //       icon: BarChart3,
// //       label: "Sales Summary",
// //       path: "/reports/sales-summary"
// //     },

// //     {
// //       icon: TrendingUp,
// //       label: "Outstanding Report",
// //       path: "/outstanding-report"
// //     },
// //     {
// //       icon: Package,
// //       label: "Top Products",
// //       path: "/reports/top-products"
// //     },
// //     {
// //       icon: Map,
// //       label: "Beat Wise Sales",
// //       path: "/reports/beat-wise-sales"
// //     },
// //     {
// //       icon: Package,
// //       label: "Stock Summary",
// //       path: "/reports/stock-summary"
// //     },
// //     {
// //       icon: BarChart3,
// //       label: "Day Report",
// //       path: "/reports/day-report"
// //     },
// //     {
// //       icon: BarChart3,
// //       label: "Day Wise Report",
// //       path: "/reports/daywise-report",
// //     },
// //     {
// //       icon: RotateCcw,
// //       label: "Return Report",
// //       path: "/reports/return-report",
// //     },
// //     {
// //       icon: Store,
// //       label: "Outlet Performance",
// //       path: "/reports/outlet-performance",
// //     },
// //     {
// //       icon: TrendingUp,
// //       label: "Sales Forecast",
// //       path: "/reports/sales-forecast",
// //     },
// //     {
// //       icon: FileText,
// //       label: "Invoice Register",
// //       path: "/reports/invoice-register",
// //     },
// //     {
// //       icon: Receipt,
// //       label: "GSTR1 Report",
// //       path: "/reports/gstr1-report",
// //     },
// //     {
// //       icon: TrendingUp,
// //       label: "Profit & Loss",
// //       path: "/reports/profit-loss-report",
// //     },
// //     {
// //       icon: FileSpreadsheet,
// //       label: "GSTR1 HSN Report",
// //       path: "/reports/gstr1-hsn-report",
// //     },
// //     {
// //       icon: ReceiptText,
// //       label: "Outstanding Billwise",
// //       path: "/reports/outstanding-billwise-report",
// //     },
// //     {
// //       icon: Brain,
// //       label: "Customer Purchase Pattern",
// //       path: "/reports/customer-purchase-pattern-report",
// //     },
// //     {
// //       icon: Package,
// //       label: "Supply Gap Report",
// //       path: "/reports/supply-gap",
// //     },
// //     {
// //       icon: ReceiptText,
// //       label: "Invoice Collection Summary",
// //       path: "/reports/invoice-collection-summary",
// //     },
// //     {
// //       icon: FileText,
// //       label: "Account Statement",
// //       path: "/reports/account-statement",
// //     },
// //     {
// //       icon: FileText,
// //       label: "Account Summary",
// //       path: "/reports/account-summary",
// //     },
// //     {
// //       icon: FileText,
// //       label: "Margin Difference Report",
// //       path: "/reports/margin-difference",
// //     }

// //   ],
// // },
// //   {
// //     group: "Admin",
// //     items: [
// //       { icon: Shield, label: "User Management", path: "/users" },
// //     ],
// //   },
// // ]

// // /* ══════════════════════════════════════════════════════ */

// // export default function MainLayout() {
// //   const navigate  = useNavigate()
// //   const location  = useLocation()

// //   const [collapsed, setCollapsed]   = useState(false)
// //   const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
// //     Sales: true, Purchase: false, Master: false, Reports: false, Admin: false,
// //   })

// //   const isActive = (path: string) => location.pathname.startsWith(path)

// //   const toggleGroup = (group: string) =>
// //     setOpenGroups(prev => ({ ...prev, [group]: !prev[group] }))

// //   const handleLogout = () => {
// //     localStorage.removeItem("token")
// //     localStorage.removeItem("user")
// //     navigate("/login")
// //   }

// //   let user = { username: "User" }
// //   try {
// //     const s = localStorage.getItem("user")
// //     if (s) user = JSON.parse(s)
// //   } catch { localStorage.removeItem("user") }

// //   const currentDate = new Date().toLocaleDateString("en-US", {
// //     weekday: "long", year: "numeric", month: "long", day: "numeric",
// //   })

// //   /* active label for breadcrumb */
// //   const activeLabel = NAV.flatMap(s => s.items).find(i => isActive(i.path))?.label ?? ""

// //   return (
// //     <div className="h-screen flex flex-col" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>

// //       {/* ══ TOP BAR ══ */}
// //       <header className="h-[60px] flex-shrink-0 bg-white border-b border-gray-200 flex items-center justify-between px-5 z-20">

// //         {/* Left */}
// //         <div className="flex items-center gap-3">
// //           <button
// //             onClick={() => setCollapsed(v => !v)}
// //             className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
// //           >
// //             <Menu size={18} />
// //           </button>

// //           <div className="flex items-center gap-2">
// //             {/* <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center"> */}
// //               {/* <span className="text-white text-xs font-bold">D</span> */}
// //             {/* </div> */}
// //             <span className="font-bold text-gray-800 text-sm tracking-tight">DMS</span>
// //           </div>

// //           {/* {activeLabel && (
// //             <>
// //               <span className="text-gray-300 text-sm">/</span>
// //               <span className="text-sm text-gray-500">{activeLabel}</span>
// //             </>
// //           )} */}
// //         </div>

// //         {/* Right */}
// //         <div className="flex items-center gap-4">
// //           <div className="text-right hidden sm:block">
// //             <p className="text-xs font-semibold text-gray-700 leading-tight">{user.username}</p>
// //             <p className="text-[11px] text-gray-400 leading-tight">{currentDate}</p>
// //           </div>

// //           <button
// //             onClick={handleLogout}
// //             className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-red-600 border border-gray-200 hover:border-red-200 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all"
// //           >
// //             <LogOut size={13} />
// //             Logout
// //           </button>
// //         </div>
// //       </header>

// //       <div className="flex flex-1 overflow-hidden bg-gray-50">

// //         {/* ══ SIDEBAR ══ */}
// //         <aside
// //           className={`
// //             bg-white border-r border-gray-200 flex flex-col flex-shrink-0
// //             transition-[width] duration-200 ease-in-out overflow-hidden
// //             ${collapsed ? "w-[60px]" : "w-[220px]"}
// //           `}
// //         >
// //           {/* Scrollable nav */}
// //           <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-2 space-y-0.5"
// //             style={{ scrollbarWidth: "none" }}>

// //             {NAV.map(section => (
// //               <div key={section.group ?? "__dash"}>

// //                 {/* Group header */}
// //                 {section.group && !collapsed && (
// //                   <button
// //                     onClick={() => toggleGroup(section.group!)}
// //                     className="w-full flex items-center justify-between px-2 pt-4 pb-1.5 group"
// //                   >
// //                     <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest group-hover:text-indigo-500 transition-colors">
// //                       {section.group}
// //                     </span>
// //                     <ChevronDown
// //                       size={11}
// //                       className={`text-gray-300 transition-transform duration-200 ${
// //                         openGroups[section.group] ? "rotate-0" : "-rotate-90"
// //                       }`}
// //                     />
// //                   </button>
// //                 )}

// //                 {/* Divider when collapsed */}
// //                 {section.group && collapsed && (
// //                   <div className="my-2 mx-3 border-t border-gray-100" />
// //                 )}

// //                 {/* Items */}
// //                 {(!section.group || collapsed || openGroups[section.group!]) && (
// //                   <div className="space-y-0.5">
// //                     {section.items.map(item => {
// //                       const active = isActive(item.path)
// //                       return (
// //                         <button
// //                           key={item.path}
// //                           onClick={() => navigate(item.path)}
// //                           title={collapsed ? item.label : undefined}
// //                           className={`
// //                             w-full flex items-center gap-2.5 rounded-lg text-[13px] transition-all duration-150
// //                             ${collapsed ? "justify-center px-0 py-2.5" : "px-3 py-2"}
// //                             ${active
// //                               ? "bg-indigo-600 text-white font-semibold shadow-sm"
// //                               : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium"
// //                             }
// //                           `}
// //                         >
// //                           <item.icon
// //                             size={15}
// //                             className={`flex-shrink-0 ${active ? "text-white" : "text-gray-400"}`}
// //                           />
// //                           {!collapsed && (
// //                             <span className="truncate leading-tight">{item.label}</span>
// //                           )}
// //                         </button>
// //                       )
// //                     })}
// //                   </div>
// //                 )}
// //               </div>
// //             ))}
// //           </nav>

// //           {/* Sidebar footer */}
// //           {!collapsed && (
// //             <div className="px-4 py-3 border-t border-gray-100">
// //               <p className="text-[10px] text-gray-300 font-medium text-center tracking-wide">
// //                 DMS · v1.0
// //               </p>
// //             </div>
// //           )}
// //         </aside>

// //         {/* ══ MAIN CONTENT ══ */}
// //         <main className="flex-1 overflow-y-auto">
// //           <Outlet />
// //         </main>

// //       </div>
// //     </div>
// //   )
// // }






// // // v2
// // "use client"

// // import { useState } from "react"
// // import { Outlet, useNavigate, useLocation } from "react-router-dom"
// // import {
// //   LayoutDashboard,
// //   Package,
// //   Users,
// //   ShoppingCart,
// //   FileText,
// //   CreditCard,
// //   History,
// //   TrendingDown,
// //   RotateCcw,
// //   Wallet,
// //   MapPin,
// //   BookOpen,
// //   BarChart3,
// //   Gift,
// //   TrendingUp,
// //   Map,
// //   Store,
// //   Receipt,
// //   FileSpreadsheet,
// //   ReceiptText,
// //   Brain,
// //   Shield,
// //   Menu,
// //   ChevronDown,
// //   LogOut,
// //   Radio
// // } from "lucide-react"

// // /* ── nav structure ── */
// // const NAV = [
// //   {
// //     group: null,
// //     items: [
// //       { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
// //     ],
// //   },
// //   {
// //     group: "Sales Engine",
// //     items: [
// //       { icon: ShoppingCart, label: "Sales Order",     path: "/orders" },
// //       { icon: FileText,     label: "Sales Invoice",   path: "/invoices" },
// //       { icon: CreditCard,   label: "Sales Payment",   path: "/orders/payments" },
// //       { icon: History,      label: "Payment History", path: "/sales-payments" },
// //       { icon: RotateCcw,    label: "Sales Returns",   path: "/sales-returns" },
// //     ],
// //   },
// //   {
// //     group: "Procurement",
// //     items: [
// //       { icon: FileText,   label: "Purchase Orders",      path: "/purchase-orders" },
// //       { icon: FileText,   label: "Purchase Invoice",     path: "/purchase-invoices" },
// //       { icon: RotateCcw,  label: "Purchase Returns",     path: "/purchase-returns" },
// //       { icon: CreditCard, label: "Create Vendor Payment",path: "/vendor-payments" },
// //       { icon: Wallet,     label: "Vendor Payment History", path: "/vendor-payments-list" },
// //     ],
// //   },
// //   {
// //     group: "Core Master",
// //     items: [
// //       { icon: Package, label: "Products",    path: "/products" },
// //       // { icon: Package, label: "Material",    path: "/materials" },
// //       { icon: FileText, label: "PIR",         path: "/pir" },
// //       { icon: Users,    label: "Customers",   path: "/customers" },
// //       { icon: Users,    label: "Vendors",     path: "/vendors" },
// //       { icon: Package,  label: "Stock",       path: "/stock" },
// //       { icon: MapPin,   label: "Beat Master", path: "/beats" },
// //       { icon: BookOpen, label: "Ledger",      path: "/ledger" },
// //       { icon: Package,  label: "UOM Master",  path: "/uom-master" },
// //       // { icon: Gift,     label: "Scheme List",path: "/schemes"},
// //       { icon: Gift,     label: "Scheme Master",path: "/schemes_master"},
// //       { icon: BookOpen, label: "Claim Master",path: "/claim_master"},
// //       { icon: Receipt,  label: "Credit Notes", path: "/finance/credit-notes" },
// //       {
// //         icon: BookOpen,
// //         label: "Customer Ledger",
// //         path: "/finance/customer-ledger",
// //       },

// //     ],
// //   },
// //   {
// //     group: "Analytics & Intelligence",
// //     items: [
// //       { icon: BarChart3,       label: "Sales Summary",              path: "/reports/sales-summary" },
// //       { icon: TrendingUp,      label: "Outstanding Report",         path: "/outstanding-report" },
// //       { icon: Package,         label: "Top Products",               path: "/reports/top-products" },
// //       { icon: Map,             label: "Beat Wise Sales",            path: "/reports/beat-wise-sales" },
// //       { icon: Package,         label: "Stock Summary",              path: "/reports/stock-summary" },
// //       { icon: BarChart3,       label: "Day Report",                 path: "/reports/day-report" },
// //       { icon: BarChart3,       label: "Day Wise Report",            path: "/reports/daywise-report" },
// //       { icon: RotateCcw,       label: "Return Report",              path: "/reports/return-report" },
// //       { icon: Store,           label: "Outlet Performance",         path: "/reports/outlet-performance" },
// //       { icon: TrendingUp,      label: "Sales Forecast",             path: "/reports/sales-forecast" },
// //       { icon: FileText,        label: "Invoice Register",           path: "/reports/invoice-register" },
// //       { icon: Receipt,         label: "GSTR1 Report",               path: "/reports/gstr1-report" },
// //       { icon: Receipt,         label: "GSTR2 Report",               path: "/reports/gstr2-report" },
      
// //       { icon: TrendingUp,      label: "Profit & Loss",              path: "/reports/profit-loss-report" },
// //       { icon: FileSpreadsheet, label: "GSTR1 HSN Report",           path: "/reports/gstr1-hsn-report" },
// //       { icon: ReceiptText,     label: "Outstanding Billwise",       path: "/reports/outstanding-billwise-report" },
// //       { icon: Brain,           label: "Customer Purchase Pattern",  path: "/reports/customer-purchase-pattern-report" },
// //       { icon: Package,         label: "Supply Gap Report",          path: "/reports/supply-gap" },
// //       { icon: ReceiptText,     label: "Invoice Collection Summary", path: "/reports/invoice-collection-summary" },
// //       { icon: FileText,        label: "Account Statement",          path: "/reports/account-statement" },
// //       { icon: FileText,        label: "Account Summary",            path: "/reports/account-summary" },
// //       { icon: FileText,        label: "Margin Difference Report",   path: "/reports/margin-difference" },
// //       // { icon: FileText,         label: "Sales Detail",              path: "/reports/sales-detail"},
// //       { icon: FileSpreadsheet, label: "Purchase Invoice Detail",    path: "/reports/purchase-invoice-detail" },
// //       { icon: FileSpreadsheet, label: "Vendor Performance Report",    path: "/reports/vendor-performance-report" },
// //       { icon: Brain,           label: "Vendor Dependency Risk Report",  path: "/reports/vendor-dependency-risk-report" },
// //       { icon: Brain,           label: "Cross Sell Intelligence",        path: "/reports/cross-sell-intelligence" },
// //       { icon: TrendingDown,    label: "Revenue Leakage",                path: "/reports/revenue-leakage"},
// //       { icon: TrendingUp,      label: "Vendor Price Variance",          path: "/reports/vendor-price-variance"}
// //       // { icon: TrendingDown,    label: "Standard vs Actual Rate",        path: "/reports/standard-rate-vs-actual-rate" }
// //     ],
// //   },
// //   {
// //     group: "Control Panel",
// //     items: [
// //       { icon: Shield, label: "User Management", path: "/users" },
// //     ],
// //   },
// // ]

// // export default function MainLayout() {
// //   const navigate  = useNavigate()
// //   const location  = useLocation()

// //   const [collapsed, setCollapsed]   = useState(false)
// //   const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
// //     "Sales Engine": true, Procurement: false, "Core Master": false, "Analytics & Intelligence": false, "Control Panel": false,
// //   })

// //   const isActive = (path: string) => location.pathname.startsWith(path)

// //   const toggleGroup = (group: string) =>
// //     setOpenGroups(prev => ({ ...prev, [group]: !prev[group] }))

// //   const handleLogout = () => {
// //     localStorage.removeItem("token")
// //     localStorage.removeItem("user")
// //     navigate("/login")
// //   }

// //   let user = { username: "SYS_ADMIN" }
// //   try {
// //     const s = localStorage.getItem("user")
// //     if (s) user = JSON.parse(s)
// //   } catch { 
// //     localStorage.removeItem("user") 
// //   }

// //   const currentDate = new Date().toLocaleDateString("en-US", {
// //     year: "numeric", month: "short", day: "numeric",
// //   }).toUpperCase()

// //   return (
// //     <div className="h-screen flex flex-col bg-[#fafafa] text-slate-900 selection:bg-indigo-100 antialiased" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      
// //       {/* ══ FUTURISTIC TOP BAR (GLASSMORPHIC) ══ */}
// //       <header className="h-[65px] flex-shrink-0 bg-white/70 backdrop-blur-md border-b border-indigo-50 flex items-center justify-between px-6 z-20 sticky top-0">
        
// //         {/* Left Side */}
// //         <div className="flex items-center gap-4">
// //           <button
// //             onClick={() => setCollapsed(v => !v)}
// //             className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50/50 border border-transparent hover:border-indigo-100 transition-all duration-200"
// //           >
// //             <Menu size={18} className="transition-transform duration-200" />
// //           </button>

// //           <div className="flex items-center gap-2.5">
// //             <div className="relative flex h-3 w-3 items-center justify-center">
// //               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
// //               <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
// //             </div>
// //             <div className="flex flex-col">
// //               <span className="font-black text-slate-900 text-base tracking-wider leading-none">DMS</span>
// //               <span className="text-[9px] font-mono font-bold text-indigo-600/60 tracking-widest mt-0.5">NEXUS_OS</span>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Right Side */}
// //         <div className="flex items-center gap-6">
// //           <div className="text-right hidden sm:block font-mono">
// //             <p className="text-xs font-bold text-slate-800 tracking-tight flex items-center justify-end gap-1.5">
// //               <span className="text-[10px] text-indigo-600 bg-indigo-50 px-1 rounded font-sans uppercase">USR</span>
// //               {user.username}
// //             </p>
// //             <p className="text-[10px] text-slate-400 font-medium tracking-wider mt-0.5">{currentDate}</p>
// //           </div>

// //           <button
// //             onClick={handleLogout}
// //             className="group flex items-center gap-2 text-xs font-bold tracking-wide text-slate-600 hover:text-red-600 border border-slate-200/60 hover:border-red-200 bg-white hover:bg-red-50/40 px-4 py-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow-none"
// //           >
// //             <LogOut size={13} className="text-slate-400 group-hover:text-red-500 transition-colors" />
// //             DISCONNECT
// //           </button>
// //         </div>
// //       </header>

// //       <div className="flex flex-1 overflow-hidden">

// //         {/* ══ FUTURISTIC SIDEBAR ══ */}
// //         <aside
// //           className={`
// //             bg-white/80 backdrop-blur-md border-r border-indigo-50 flex flex-col flex-shrink-0
// //             transition-[width] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] overflow-hidden z-10
// //             ${collapsed ? "w-[68px]" : "w-[240px]"}
// //           `}
// //         >
// //           {/* Scrollable Navigation */}
// //           <nav 
// //             className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1.5 fallback-scrollbar"
// //             style={{ 
// //               scrollbarWidth: "none",
// //               msOverflowStyle: "none",
// //             }}
// //           >
// //             <style>{`
// //               .fallback-scrollbar::-webkit-scrollbar {
// //                 display: none;
// //               }
// //             `}</style>

// //             {NAV.map(section => (
// //               <div key={section.group ?? "__dash"} className="space-y-0.5">

// //                 {/* System Group Label */}
// //                 {section.group && !collapsed && (
// //                   <button
// //                     onClick={() => toggleGroup(section.group!)}
// //                     className="w-full flex items-center justify-between px-2.5 pt-5 pb-1 group/label focus:outline-none"
// //                   >
// //                     <span className="text-[9px] font-black text-slate-400 font-mono uppercase tracking-[0.15em] group-hover/label:text-indigo-600 transition-colors">
// //                       {section.group}
// //                     </span>
// //                     <ChevronDown
// //                       size={12}
// //                       className={`text-slate-300 group-hover/label:text-indigo-400 transition-transform duration-300 cubic-bezier(0.2,0.8,0.2,1) ${
// //                         openGroups[section.group] ? "rotate-0" : "-rotate-90"
// //                       }`}
// //                     />
// //                   </button>
// //                 )}

// //                 {/* Minimalist Break Line When Minimised */}
// //                 {section.group && collapsed && (
// //                   <div className="my-3 mx-4 border-t border-indigo-50/70" />
// //                 )}

// //                 {/* Sub-items block */}
// //                 {(!section.group || collapsed || openGroups[section.group!]) && (
// //                   <div className="space-y-0.5 transition-all duration-200">
// //                     {section.items.map(item => {
// //                       const active = isActive(item.path)
// //                       return (
// //                         <button
// //                           key={item.path}
// //                           onClick={() => navigate(item.path)}
// //                           title={collapsed ? item.label : undefined}
// //                           className={`
// //                             w-full flex items-center rounded-xl text-[13px] tracking-tight relative transition-all duration-200 group
// //                             ${collapsed ? "justify-center px-0 py-3" : "px-3.5 py-2.5"}
// //                             ${active
// //                               ? "bg-indigo-600 text-white font-semibold shadow-[0_0_14px_rgba(79,70,229,0.25)]"
// //                               : "text-slate-600 hover:bg-indigo-50/50 hover:text-indigo-600 font-medium"
// //                             }
// //                           `}
// //                         >
// //                           {/* Active Neon Anchor Accent */}
// //                           {active && !collapsed && (
// //                             <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-white rounded-r-full" />
// //                           )}

// //                           <item.icon
// //                             size={16}
// //                             className={`flex-shrink-0 transition-transform duration-200 group-hover:scale-105 ${
// //                               active ? "text-white" : "text-slate-400 group-hover:text-indigo-500"
// //                             } ${collapsed ? "" : "mr-3"}`}
// //                           />
                          
// //                           {!collapsed && (
// //                             <span className="truncate leading-none relative z-10">{item.label}</span>
// //                           )}
// //                         </button>
// //                       )
// //                     })}
// //                   </div>
// //                 )}
// //               </div>
// //             ))}
// //           </nav>

// //           {/* System Environment Counter */}
// //           {!collapsed && (
// //             <div className="p-4 mx-3 mb-3 bg-indigo-50/30 border border-indigo-50/50 rounded-xl flex items-center justify-between">
// //               <div className="flex items-center gap-1.5">
// //                 <Radio size={11} className="text-indigo-600 animate-pulse" />
// //                 <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">Core Status</span>
// //               </div>
// //               <span className="text-[10px] font-mono font-bold text-indigo-600 bg-white px-1.5 py-0.5 rounded shadow-2xs">ONLINE</span>
// //             </div>
// //           )}
// //         </aside>

// //         {/* ══ WORKSPACE LAYER ══ */}
// //         <main className="flex-1 overflow-y-auto relative z-0">
// //           {/* subtle modern workspace framework decoration */}
// //           <div className="p-6 min-h-full bg-gradient-to-br from-[#fafafa] via-white to-[#fbfbfd]">
// //             <Outlet />
// //           </div>
// //         </main>

// //       </div>
// //     </div>
// //   )
// // }












// // v3 
// "use client"

// import { useState } from "react"
// import { Outlet, useNavigate, useLocation } from "react-router-dom"
// import {
//   LayoutDashboard,
//   Package,
//   Users,
//   ShoppingCart,
//   FileText,
//   CreditCard,
//   History,
//   TrendingDown,
//   RotateCcw,
//   Wallet,
//   MapPin,
//   BookOpen,
//   BarChart3,
//   Gift,
//   TrendingUp,
//   Map,
//   Store,
//   Receipt,
//   FileSpreadsheet,
//   ReceiptText,
//   Brain,
//   Shield,
//   Menu,
//   ChevronDown,
//   LogOut,
//   Radio,
//   type LucideIcon
// } from "lucide-react"

// import { hasPermission } from "../auth/permissions"

// /* ── nav types ── */
// type NavItem = {
//   icon: LucideIcon
//   label: string
//   path: string
//   permission?: string
// }

// type NavSection = {
//   group: string | null
//   items: NavItem[]
// }

// /* ── nav structure ──
//  *
//  * IMPORTANT: only menu items whose backend permission has actually been
//  * verified get a `permission` key below. Everything else is intentionally
//  * left without one (and therefore stays visible to everyone) until its
//  * backend route's required permission is confirmed — see doc index 13.
//  *
//  * Verified so far:
//  *   Sales Invoice     -> VIEW_INVOICE
//  *   Sales Payment     -> VIEW_PAYMENT
//  *   Payment History   -> VIEW_PAYMENT
//  *   Customers         -> VIEW_CUSTOMER
//  */
// const NAV: NavSection[] = [
//   {
//     group: null,
//     items: [
//       { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
//     ],
//   },
//   {
//     group: "Sales Engine",
//     items: [
//       { icon: ShoppingCart, label: "Sales Order",     path: "/orders" },
//       { icon: FileText,     label: "Sales Invoice",   path: "/invoices", permission: "VIEW_INVOICE" },
//       { icon: CreditCard,   label: "Sales Payment",   path: "/orders/payments", permission: "VIEW_PAYMENT" },
//       { icon: History,      label: "Payment History", path: "/sales-payments", permission: "VIEW_PAYMENT" },
//       { icon: RotateCcw,    label: "Sales Returns",   path: "/sales-returns" },
//     ],
//   },
//   {
//     group: "Procurement",
//     items: [
//       { icon: FileText,   label: "Purchase Orders",      path: "/purchase-orders" },
//       { icon: FileText,   label: "Purchase Invoice",     path: "/purchase-invoices" },
//       { icon: RotateCcw,  label: "Purchase Returns",     path: "/purchase-returns" },
//       { icon: CreditCard, label: "Create Vendor Payment",path: "/vendor-payments" },
//       { icon: Wallet,     label: "Vendor Payment History", path: "/vendor-payments-list" },
//     ],
//   },
//   {
//     group: "Core Master",
//     items: [
//       { icon: Package, label: "Products",    path: "/products" },
//       // { icon: Package, label: "Material",    path: "/materials" },
//       { icon: FileText, label: "PIR",         path: "/pir" },
//       { icon: Users,    label: "Customers",   path: "/customers", permission: "VIEW_CUSTOMER" },
//       { icon: Users,    label: "Vendors",     path: "/vendors" },
//       { icon: Package,  label: "Stock",       path: "/stock" },
//       { icon: MapPin,   label: "Beat Master", path: "/beats" },
//       { icon: BookOpen, label: "Ledger",      path: "/ledger" },
//       { icon: Package,  label: "UOM Master",  path: "/uom-master" },
//       // { icon: Gift,     label: "Scheme List",path: "/schemes"},
//       { icon: Gift,     label: "Scheme Master",path: "/schemes_master"},
//       { icon: BookOpen, label: "Claim Master",path: "/claim_master"},
//       { icon: Receipt,  label: "Credit Notes", path: "/finance/credit-notes" },
//       {
//         icon: BookOpen,
//         label: "Customer Ledger",
//         path: "/finance/customer-ledger",
//       },

//     ],
//   },
//   {
//     group: "Analytics & Intelligence",
//     items: [
//       { icon: BarChart3,       label: "Sales Summary",              path: "/reports/sales-summary" },
//       { icon: TrendingUp,      label: "Outstanding Report",         path: "/outstanding-report" },
//       { icon: Package,         label: "Top Products",               path: "/reports/top-products" },
//       { icon: Map,             label: "Beat Wise Sales",            path: "/reports/beat-wise-sales" },
//       { icon: Package,         label: "Stock Summary",              path: "/reports/stock-summary" },
//       { icon: BarChart3,       label: "Day Report",                 path: "/reports/day-report" },
//       { icon: BarChart3,       label: "Day Wise Report",            path: "/reports/daywise-report" },
//       { icon: RotateCcw,       label: "Return Report",              path: "/reports/return-report" },
//       { icon: Store,           label: "Outlet Performance",         path: "/reports/outlet-performance" },
//       { icon: TrendingUp,      label: "Sales Forecast",             path: "/reports/sales-forecast" },
//       { icon: FileText,        label: "Invoice Register",           path: "/reports/invoice-register" },
//       { icon: Receipt,         label: "GSTR1 Report",               path: "/reports/gstr1-report" },
//       { icon: Receipt,         label: "GSTR2 Report",               path: "/reports/gstr2-report" },
      
//       { icon: TrendingUp,      label: "Profit & Loss",              path: "/reports/profit-loss-report" },
//       { icon: FileSpreadsheet, label: "GSTR1 HSN Report",           path: "/reports/gstr1-hsn-report" },
//       { icon: ReceiptText,     label: "Outstanding Billwise",       path: "/reports/outstanding-billwise-report" },
//       { icon: Brain,           label: "Customer Purchase Pattern",  path: "/reports/customer-purchase-pattern-report" },
//       { icon: Package,         label: "Supply Gap Report",          path: "/reports/supply-gap" },
//       { icon: ReceiptText,     label: "Invoice Collection Summary", path: "/reports/invoice-collection-summary" },
//       { icon: FileText,        label: "Account Statement",          path: "/reports/account-statement" },
//       { icon: FileText,        label: "Account Summary",            path: "/reports/account-summary" },
//       { icon: FileText,        label: "Margin Difference Report",   path: "/reports/margin-difference" },
//       // { icon: FileText,         label: "Sales Detail",              path: "/reports/sales-detail"},
//       { icon: FileSpreadsheet, label: "Purchase Invoice Detail",    path: "/reports/purchase-invoice-detail" },
//       { icon: FileSpreadsheet, label: "Vendor Performance Report",    path: "/reports/vendor-performance-report" },
//       { icon: Brain,           label: "Vendor Dependency Risk Report",  path: "/reports/vendor-dependency-risk-report" },
//       { icon: Brain,           label: "Cross Sell Intelligence",        path: "/reports/cross-sell-intelligence" },
//       { icon: TrendingDown,    label: "Revenue Leakage",                path: "/reports/revenue-leakage"},
//       { icon: TrendingUp,      label: "Vendor Price Variance",          path: "/reports/vendor-price-variance"}
//       // { icon: TrendingDown,    label: "Standard vs Actual Rate",        path: "/reports/standard-rate-vs-actual-rate" }
//     ],
//   },
//   {
//     group: "Control Panel",
//     items: [
//       { icon: Shield, label: "User Management", path: "/users" },
//     ],
//   },
// ]

// export default function MainLayout() {
//   const navigate  = useNavigate()
//   const location  = useLocation()

//   const [collapsed, setCollapsed]   = useState(false)
//   const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
//     "Sales Engine": true, Procurement: false, "Core Master": false, "Analytics & Intelligence": false, "Control Panel": false,
//   })

//   const isActive = (path: string) => location.pathname.startsWith(path)

//   const toggleGroup = (group: string) =>
//     setOpenGroups(prev => ({ ...prev, [group]: !prev[group] }))

//   const handleLogout = () => {
//     localStorage.removeItem("token")
//     localStorage.removeItem("user")
//     localStorage.removeItem("role")
//     localStorage.removeItem("permissions")
//     navigate("/login")
//   }

//   let user = { username: "SYS_ADMIN" }
//   try {
//     const s = localStorage.getItem("user")
//     if (s) user = JSON.parse(s)
//   } catch { 
//     localStorage.removeItem("user") 
//   }

//   const currentDate = new Date().toLocaleDateString("en-US", {
//     year: "numeric", month: "short", day: "numeric",
//   }).toUpperCase()

//   return (
//     <div className="h-screen flex flex-col bg-[#fafafa] text-slate-900 selection:bg-indigo-100 antialiased" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      
//       {/* ══ FUTURISTIC TOP BAR (GLASSMORPHIC) ══ */}
//       <header className="h-[65px] flex-shrink-0 bg-white/70 backdrop-blur-md border-b border-indigo-50 flex items-center justify-between px-6 z-20 sticky top-0">
        
//         {/* Left Side */}
//         <div className="flex items-center gap-4">
//           <button
//             onClick={() => setCollapsed(v => !v)}
//             className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50/50 border border-transparent hover:border-indigo-100 transition-all duration-200"
//           >
//             <Menu size={18} className="transition-transform duration-200" />
//           </button>

//           <div className="flex items-center gap-2.5">
//             <div className="relative flex h-3 w-3 items-center justify-center">
//               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
//               <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
//             </div>
//             <div className="flex flex-col">
//               <span className="font-black text-slate-900 text-base tracking-wider leading-none">DMS</span>
//               <span className="text-[9px] font-mono font-bold text-indigo-600/60 tracking-widest mt-0.5">NEXUS_OS</span>
//             </div>
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className="flex items-center gap-6">
//           <div className="text-right hidden sm:block font-mono">
//             <p className="text-xs font-bold text-slate-800 tracking-tight flex items-center justify-end gap-1.5">
//               <span className="text-[10px] text-indigo-600 bg-indigo-50 px-1 rounded font-sans uppercase">USR</span>
//               {user.name || user.username || "user"}
//             </p>
//             <p className="text-[10px] text-slate-400 font-medium tracking-wider mt-0.5">{currentDate}</p>
//           </div>

//           <button
//             onClick={handleLogout}
//             className="group flex items-center gap-2 text-xs font-bold tracking-wide text-slate-600 hover:text-red-600 border border-slate-200/60 hover:border-red-200 bg-white hover:bg-red-50/40 px-4 py-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow-none"
//           >
//             <LogOut size={13} className="text-slate-400 group-hover:text-red-500 transition-colors" />
//             DISCONNECT
//           </button>
//         </div>
//       </header>

//       <div className="flex flex-1 overflow-hidden">

//         {/* ══ FUTURISTIC SIDEBAR ══ */}
//         <aside
//           className={`
//             bg-white/80 backdrop-blur-md border-r border-indigo-50 flex flex-col flex-shrink-0
//             transition-[width] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] overflow-hidden z-10
//             ${collapsed ? "w-[68px]" : "w-[240px]"}
//           `}
//         >
//           {/* Scrollable Navigation */}
//           <nav 
//             className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1.5 fallback-scrollbar"
//             style={{ 
//               scrollbarWidth: "none",
//               msOverflowStyle: "none",
//             }}
//           >
//             <style>{`
//               .fallback-scrollbar::-webkit-scrollbar {
//                 display: none;
//               }
//             `}</style>

//             {NAV.map(section => (
//               <div key={section.group ?? "__dash"} className="space-y-0.5">

//                 {/* System Group Label */}
//                 {section.group && !collapsed && (
//                   <button
//                     onClick={() => toggleGroup(section.group!)}
//                     className="w-full flex items-center justify-between px-2.5 pt-5 pb-1 group/label focus:outline-none"
//                   >
//                     <span className="text-[9px] font-black text-slate-400 font-mono uppercase tracking-[0.15em] group-hover/label:text-indigo-600 transition-colors">
//                       {section.group}
//                     </span>
//                     <ChevronDown
//                       size={12}
//                       className={`text-slate-300 group-hover/label:text-indigo-400 transition-transform duration-300 cubic-bezier(0.2,0.8,0.2,1) ${
//                         openGroups[section.group] ? "rotate-0" : "-rotate-90"
//                       }`}
//                     />
//                   </button>
//                 )}

//                 {/* Minimalist Break Line When Minimised */}
//                 {section.group && collapsed && (
//                   <div className="my-3 mx-4 border-t border-indigo-50/70" />
//                 )}

//                 {/* Sub-items block */}
//                 {(!section.group || collapsed || openGroups[section.group!]) && (
//                   <div className="space-y-0.5 transition-all duration-200">
//                     {section.items
//                       .filter(item => {
//                         if (!item.permission) {
//                           return true
//                         }

//                         return hasPermission(item.permission)
//                       })
//                       .map(item => {
//                       const active = isActive(item.path)
//                       return (
//                         <button
//                           key={item.path}
//                           onClick={() => navigate(item.path)}
//                           title={collapsed ? item.label : undefined}
//                           className={`
//                             w-full flex items-center rounded-xl text-[13px] tracking-tight relative transition-all duration-200 group
//                             ${collapsed ? "justify-center px-0 py-3" : "px-3.5 py-2.5"}
//                             ${active
//                               ? "bg-indigo-600 text-white font-semibold shadow-[0_0_14px_rgba(79,70,229,0.25)]"
//                               : "text-slate-600 hover:bg-indigo-50/50 hover:text-indigo-600 font-medium"
//                             }
//                           `}
//                         >
//                           {/* Active Neon Anchor Accent */}
//                           {active && !collapsed && (
//                             <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-white rounded-r-full" />
//                           )}

//                           <item.icon
//                             size={16}
//                             className={`flex-shrink-0 transition-transform duration-200 group-hover:scale-105 ${
//                               active ? "text-white" : "text-slate-400 group-hover:text-indigo-500"
//                             } ${collapsed ? "" : "mr-3"}`}
//                           />
                          
//                           {!collapsed && (
//                             <span className="truncate leading-none relative z-10">{item.label}</span>
//                           )}
//                         </button>
//                       )
//                     })}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </nav>

//           {/* System Environment Counter */}
//           {!collapsed && (
//             <div className="p-4 mx-3 mb-3 bg-indigo-50/30 border border-indigo-50/50 rounded-xl flex items-center justify-between">
//               <div className="flex items-center gap-1.5">
//                 <Radio size={11} className="text-indigo-600 animate-pulse" />
//                 <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">Core Status</span>
//               </div>
//               <span className="text-[10px] font-mono font-bold text-indigo-600 bg-white px-1.5 py-0.5 rounded shadow-2xs">ONLINE</span>
//             </div>
//           )}
//         </aside>

//         {/* ══ WORKSPACE LAYER ══ */}
//         <main className="flex-1 overflow-y-auto relative z-0">
//           {/* subtle modern workspace framework decoration */}
//           <div className="p-6 min-h-full bg-gradient-to-br from-[#fafafa] via-white to-[#fbfbfd]">
//             <Outlet />
//           </div>
//         </main>

//       </div>
//     </div>
//   )
// }










// v4 after fiance lvel change 

"use client"

import { useState } from "react"
import { Outlet, useNavigate, useLocation } from "react-router-dom"

import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  FileText,
  CreditCard,
  History,
  TrendingDown,
  RotateCcw,
  Wallet,
  MapPin,
  BookOpen,
  BarChart3,
  Gift,
  TrendingUp,
  Map,
  Store,
  Receipt,
  FileSpreadsheet,
  ReceiptText,
  Brain,
  Shield,
  Menu,
  ChevronDown,
  LogOut,
  Radio,
  GitCompare,
  ClipboardCheck,
  FileEdit,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react"

import { hasPermission } from "../auth/permissions"
import BrandSwitcher from "./BrandSwitcher"


// =====================================================
// NAV TYPES
// =====================================================

type NavItem = {
  icon: LucideIcon
  label: string
  path: string
  permission?: string
}

type NavSection = {
  group: string | null
  items: NavItem[]
}


// =====================================================
// NAVIGATION
// =====================================================
//
// IMPORTANT:
// A menu item is visible only when the logged-in user
// has the permission assigned to that item.
//
// OWNER is handled by the backend permission system.
// Frontend visibility is based on localStorage.user.permissions.
//
// =====================================================

const NAV: NavSection[] = [

  // ===================================================
  // DASHBOARD
  // ===================================================

  {
    group: null,

    items: [
      {
        icon: LayoutDashboard,
        label: "Dashboard",
        path: "/dashboard",
      },
    ],
  },


  // ===================================================
  // SALES ENGINE
  // ===================================================

  {
    group: "Sales Engine",

    items: [

      {
        icon: ShoppingCart,
        label: "Sales Order",
        path: "/orders",
        permission: "VIEW_ORDER",
      },

      {
        icon: FileText,
        label: "Sales Invoice",
        path: "/invoices",
        permission: "VIEW_INVOICE",
      },

      {
        icon: CreditCard,
        label: "Sales Payment",
        path: "/orders/payments",
        permission: "VIEW_PAYMENT",
      },

      {
        icon: History,
        label: "Payment History",
        path: "/sales-payments",
        permission: "VIEW_PAYMENT",
      },

      {
        icon: RotateCcw,
        label: "Sales Returns",
        path: "/sales-returns",
      },

    ],
  },


  // ===================================================
  // PROCUREMENT
  // ===================================================

  {
    group: "Procurement",

    items: [

      {
        icon: FileText,
        label: "Purchase Orders",
        path: "/purchase-orders",
        permission: "VIEW_PURCHASE_ORDER",
      },

      {
        icon: FileText,
        label: "Purchase Invoice",
        path: "/purchase-invoices",
      },

      {
        icon: RotateCcw,
        label: "Purchase Returns",
        path: "/purchase-returns",
      },

      {
        icon: CreditCard,
        label: "Create Vendor Payment",
        path: "/vendor-payments",
      },

      {
        icon: Wallet,
        label: "Vendor Payment History",
        path: "/vendor-payments-list",
      },

    ],
  },


  // ===================================================
  // CORE MASTER
  // ===================================================

  {
    group: "Core Master",

    items: [

      {
        icon: Package,
        label: "Products",
        path: "/products",
      },

      // {
      //   icon: Package,
      //   label: "Products",
      //   path: "/products",
      //   permission: "VIEW_PRODUCT",
      // },

      // {
      //   icon: Package,
      //   label: "Material",
      //   path: "/materials",
      // },

      {
        icon: FileText,
        label: "PIR",
        path: "/pir",
      },

      {
        icon: Users,
        label: "Customers",
        path: "/customers",
        permission: "VIEW_CUSTOMER",
      },

      {
        icon: Users,
        label: "Vendors",
        path: "/vendors",
        permission: "VIEW_VENDOR",

      },

      {
        icon: Package,
        label: "Stock",
        path: "/stock",
      },

      {
        icon: MapPin,
        label: "Beat Master",
        path: "/beats",
      },

      {
        icon: BookOpen,
        label: "Ledger",
        path: "/ledger",
      },

      {
        icon: Package,
        label: "UOM Master",
        path: "/uom-master",
      },

      // {
      //   icon: Gift,
      //   label: "Scheme List",
      //   path: "/schemes",
      // },

      {
        icon: Gift,
        label: "Scheme Master",
        path: "/schemes_master",
      },

      {
        icon: BookOpen,
        label: "Claim Master",
        path: "/claim_master",
      },

      {
        icon: Receipt,
        label: "Credit Notes",
        path: "/finance/credit-notes",
      },

      {
        icon: BookOpen,
        label: "Customer Ledger",
        path: "/finance/customer-ledger",
      },

    ],
  },


  // ===================================================
  // ANALYTICS & INTELLIGENCE
  // ===================================================

  {
    group: "Analytics & Intelligence",

    items: [

      {
        icon: BarChart3,
        label: "Sales Summary",
        path: "/reports/sales-summary",
      },

      {
        icon: TrendingUp,
        label: "Outstanding Report",
        path: "/outstanding-report",
      },

      {
        icon: Package,
        label: "Top Products",
        path: "/reports/top-products",
      },

      {
        icon: Map,
        label: "Beat Wise Sales",
        path: "/reports/beat-wise-sales",
      },

      {
        icon: Package,
        label: "Stock Summary",
        path: "/reports/stock-summary",
      },

      {
        icon: BarChart3,
        label: "Day Report",
        path: "/reports/day-report",
      },

      {
        icon: BarChart3,
        label: "Day Wise Report",
        path: "/reports/daywise-report",
      },

      {
        icon: RotateCcw,
        label: "Return Report",
        path: "/reports/return-report",
      },

      {
        icon: Store,
        label: "Outlet Performance",
        path: "/reports/outlet-performance",
      },

      {
        icon: TrendingUp,
        label: "Sales Forecast",
        path: "/reports/sales-forecast",
      },

      {
        icon: FileText,
        label: "Invoice Register",
        path: "/reports/invoice-register",
      },

      {
        icon: Receipt,
        label: "GSTR1 Report",
        path: "/reports/gstr1-report",
      },

      {
        icon: Receipt,
        label: "GSTR2 Report",
        path: "/reports/gstr2-report",
      },

      {
        icon: TrendingUp,
        label: "Profit & Loss",
        path: "/reports/profit-loss-report",
      },

      {
        icon: FileSpreadsheet,
        label: "GSTR1 HSN Report",
        path: "/reports/gstr1-hsn-report",
      },

      {
        icon: ReceiptText,
        label: "Outstanding Billwise",
        path: "/reports/outstanding-billwise-report",
      },

      {
        icon: Brain,
        label: "Customer Purchase Pattern",
        path: "/reports/customer-purchase-pattern-report",
      },

      {
        icon: Package,
        label: "Supply Gap Report",
        path: "/reports/supply-gap",
      },

      {
        icon: ReceiptText,
        label: "Invoice Collection Summary",
        path: "/reports/invoice-collection-summary",
      },

      {
        icon: FileText,
        label: "Account Statement",
        path: "/reports/account-statement",
      },

      {
        icon: FileText,
        label: "Account Summary",
        path: "/reports/account-summary",
      },

      {
        icon: FileText,
        label: "Margin Difference Report",
        path: "/reports/margin-difference",
      },

      {
        icon: FileSpreadsheet,
        label: "Purchase Invoice Detail",
        path: "/reports/purchase-invoice-detail",
      },

      {
        icon: FileSpreadsheet,
        label: "Vendor Performance Report",
        path: "/reports/vendor-performance-report",
      },

      {
        icon: Brain,
        label: "Vendor Dependency Risk Report",
        path: "/reports/vendor-dependency-risk-report",
      },

      {
        icon: Brain,
        label: "Cross Sell Intelligence",
        path: "/reports/cross-sell-intelligence",
      },

      {
        icon: TrendingDown,
        label: "Revenue Leakage",
        path: "/reports/revenue-leakage",
      },

      {
        icon: TrendingUp,
        label: "Vendor Price Variance",
        path: "/reports/vendor-price-variance",
      },

      {
        icon: BarChart3,
        label: "Sales & Purchases Report",
        path: "/reports/sales-purchases",
      },

    ],
  },


  // ===================================================
  // GST COMPLIANCE
  // ===================================================

  {
    group: "GST Compliance",

    items: [

      {
        icon: FileEdit,
        label: "GST Rate Changes",
        path: "/gst-compliance/rate-changes",
      },

      {
        icon: GitCompare,
        label: "GSTR-2B Reconciliation",
        path: "/gst-compliance/reconciliation",
      },

      {
        icon: Receipt,
        label: "GSTR-3B",
        path: "/gst-compliance/gstr3b",
      },

      {
        icon: ClipboardCheck,
        label: "GST Filing",
        path: "/gst-compliance/filing",
      },

      {
        icon: SlidersHorizontal,
        label: "GST Settings",
        path: "/gst-compliance/settings",
      },

    ],
  },

  // ===================================================
  // CONTROL PANEL
  // ===================================================

  {
    group: "Control Panel",

    items: [

      {
        icon: Shield,
        label: "User Management",
        path: "/users",
      },

    ],
  },

]


// =====================================================
// MAIN LAYOUT
// =====================================================

export default function MainLayout() {

  const navigate = useNavigate()
  const location = useLocation()

  const [collapsed, setCollapsed] = useState(false)

  const [openGroups, setOpenGroups] =
    useState<Record<string, boolean>>({
      "Sales Engine": true,
      Procurement: false,
      "Core Master": false,
      "Analytics & Intelligence": false,
      "GST Compliance": false,
      "Control Panel": false,
    })


  // ===================================================
  // ACTIVE ROUTE
  // ===================================================

  const isActive = (path: string) =>
    location.pathname.startsWith(path)


  // ===================================================
  // GROUP TOGGLE
  // ===================================================

  const toggleGroup = (group: string) => {

    setOpenGroups(prev => ({
      ...prev,
      [group]: !prev[group],
    }))

  }


  // ===================================================
  // LOGOUT
  // ===================================================

  const handleLogout = () => {

    localStorage.removeItem("token")
    localStorage.removeItem("user")
    localStorage.removeItem("role")
    localStorage.removeItem("permissions")
    // BUG FIX: without this, BrandGate saw a stale currentBrandId
    // from the PREVIOUS session and skipped the picker entirely on
    // the next login -- someone logging in as a different user (or
    // just logging back in) would silently inherit whatever brand
    // the last session happened to leave selected.
    localStorage.removeItem("currentBrandId")
    localStorage.removeItem("currentBrandName")

    navigate("/login")

  }


  // ===================================================
  // CURRENT USER
  // ===================================================

  let user: {
    username?: string
    name?: string
  } = {
    username: "SYS_ADMIN",
  }

  try {

    const storedUser =
      localStorage.getItem("user")

    if (storedUser) {

      user = JSON.parse(storedUser)

    }

  } catch {

    localStorage.removeItem("user")

  }


  // ===================================================
  // CURRENT DATE
  // ===================================================

  const currentDate =
    new Date().toLocaleDateString(
      "en-US",
      {
        year: "numeric",
        month: "short",
        day: "numeric",
      }
    ).toUpperCase()


  // ===================================================
  // RENDER
  // ===================================================

  return (

    <div
      className="h-screen flex flex-col bg-[#fafafa] text-slate-900 selection:bg-indigo-100 antialiased"
      style={{
        fontFamily:
          "'Inter', system-ui, sans-serif",
      }}
    >

      {/* =================================================
          TOP BAR
      ================================================= */}

      <header className="h-[65px] flex-shrink-0 bg-white/70 backdrop-blur-md border-b border-indigo-50 flex items-center justify-between px-6 z-20 sticky top-0">

        {/* LEFT */}

        <div className="flex items-center gap-4">

          <button
            onClick={() =>
              setCollapsed(value => !value)
            }
            className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50/50 border border-transparent hover:border-indigo-100 transition-all duration-200"
          >
            <Menu
              size={18}
              className="transition-transform duration-200"
            />
          </button>


          <div className="flex items-center gap-2.5">

            <div className="relative flex h-3 w-3 items-center justify-center">

              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />

              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600" />

            </div>


            <div className="flex flex-col">

              <span className="font-black text-slate-900 text-base tracking-wider leading-none">
                DMS
              </span>

              <span className="text-[9px] font-mono font-bold text-indigo-600/60 tracking-widest mt-0.5">
                NEXUS_OS
              </span>

            </div>

          </div>

        </div>


        {/* RIGHT */}

        <div className="flex items-center gap-6">

          <div className="text-right hidden sm:block font-mono">

            <p className="text-xs font-bold text-slate-800 tracking-tight flex items-center justify-end gap-1.5">

              <span className="text-[10px] text-indigo-600 bg-indigo-50 px-1 rounded font-sans uppercase">
                USR
              </span>

              {user.name ||
                user.username ||
                "user"}

            </p>

            <p className="text-[10px] text-slate-400 font-medium tracking-wider mt-0.5">
              {currentDate}
            </p>

          </div>


          <BrandSwitcher />

          <button
            onClick={handleLogout}
            className="group flex items-center gap-2 text-xs font-bold tracking-wide text-slate-600 hover:text-red-600 border border-slate-200/60 hover:border-red-200 bg-white hover:bg-red-50/40 px-4 py-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow-none"
          >

            <LogOut
              size={13}
              className="text-slate-400 group-hover:text-red-500 transition-colors"
            />

            DISCONNECT

          </button>

        </div>

      </header>


      {/* =================================================
          BODY
      ================================================= */}

      <div className="flex flex-1 overflow-hidden">


        {/* =================================================
            SIDEBAR
        ================================================= */}

        <aside
          className={`
            bg-white/80 backdrop-blur-md border-r border-indigo-50 flex flex-col flex-shrink-0
            transition-[width] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] overflow-hidden z-10
            ${collapsed ? "w-[68px]" : "w-[240px]"}
          `}
        >

          {/* NAVIGATION */}

          <nav
            className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1.5 fallback-scrollbar"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >

            <style>{`
              .fallback-scrollbar::-webkit-scrollbar {
                display: none;
              }
            `}</style>


            {NAV.map(section => (

              <div
                key={section.group ?? "__dash"}
                className="space-y-0.5"
              >

                {/* GROUP LABEL */}

                {section.group &&
                  !collapsed && (

                    <button
                      onClick={() =>
                        toggleGroup(section.group!)
                      }
                      className="w-full flex items-center justify-between px-2.5 pt-5 pb-1 group/label focus:outline-none"
                    >

                      <span className="text-[9px] font-black text-slate-400 font-mono uppercase tracking-[0.15em] group-hover/label:text-indigo-600 transition-colors">
                        {section.group}
                      </span>

                      <ChevronDown
                        size={12}
                        className={`
                          text-slate-300
                          group-hover/label:text-indigo-400
                          transition-transform
                          duration-300
                          cubic-bezier(0.2,0.8,0.2,1)
                          ${
                            openGroups[
                              section.group
                            ]
                              ? "rotate-0"
                              : "-rotate-90"
                          }
                        `}
                      />

                    </button>

                  )}


                {/* COLLAPSED BREAK LINE */}

                {section.group &&
                  collapsed && (

                    <div className="my-3 mx-4 border-t border-indigo-50/70" />

                  )}


                {/* SUB ITEMS */}

                {(
                  !section.group ||
                  collapsed ||
                  openGroups[section.group!]
                ) && (

                  <div className="space-y-0.5 transition-all duration-200">

                    {section.items

                      .filter(item => {

                        if (!item.permission) {

                          return true

                        }

                        return hasPermission(
                          item.permission
                        )

                      })

                      .map(item => {

                        const active =
                          isActive(item.path)

                        return (

                          <button
                            key={item.path}
                            onClick={() =>
                              navigate(item.path)
                            }
                            title={
                              collapsed
                                ? item.label
                                : undefined
                            }
                            className={`
                              w-full flex items-center rounded-xl
                              text-[13px] tracking-tight
                              relative transition-all duration-200 group
                              ${
                                collapsed
                                  ? "justify-center px-0 py-3"
                                  : "px-3.5 py-2.5"
                              }
                              ${
                                active
                                  ? "bg-indigo-600 text-white font-semibold shadow-[0_0_14px_rgba(79,70,229,0.25)]"
                                  : "text-slate-600 hover:bg-indigo-50/50 hover:text-indigo-600 font-medium"
                              }
                            `}
                          >

                            {/* ACTIVE ACCENT */}

                            {active &&
                              !collapsed && (

                                <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-white rounded-r-full" />

                              )}


                            <item.icon
                              size={16}
                              className={`
                                flex-shrink-0
                                transition-transform duration-200
                                group-hover:scale-105
                                ${
                                  active
                                    ? "text-white"
                                    : "text-slate-400 group-hover:text-indigo-500"
                                }
                                ${
                                  collapsed
                                    ? ""
                                    : "mr-3"
                                }
                              `}
                            />


                            {!collapsed && (

                              <span className="truncate leading-none relative z-10">
                                {item.label}
                              </span>

                            )}

                          </button>

                        )

                      })}

                  </div>

                )}

              </div>

            ))}

          </nav>


          {/* SYSTEM STATUS */}

          {!collapsed && (

            <div className="p-4 mx-3 mb-3 bg-indigo-50/30 border border-indigo-50/50 rounded-xl flex items-center justify-between">

              <div className="flex items-center gap-1.5">

                <Radio
                  size={11}
                  className="text-indigo-600 animate-pulse"
                />

                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                  Core Status
                </span>

              </div>

              <span className="text-[10px] font-mono font-bold text-indigo-600 bg-white px-1.5 py-0.5 rounded shadow-2xs">
                ONLINE
              </span>

            </div>

          )}

        </aside>


        {/* =================================================
            WORKSPACE
        ================================================= */}

        <main className="flex-1 overflow-y-auto relative z-0">

          <div className="p-6 min-h-full bg-gradient-to-br from-[#fafafa] via-white to-[#fbfbfd]">

            <Outlet />

          </div>

        </main>

      </div>

    </div>

  )
}