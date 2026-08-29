
// working below 



// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../lib/api"

// /* ================= TYPES ================= */

// interface StockItem {
//   product_id: number
//   product: string
//   quantity: number
//   status: "OK" | "LOW" | "OUT"
// }

// /* ================= PAGE ================= */

// export default function StockPage() {
//   const [stock, setStock] = useState<StockItem[]>([])
//   const [loading, setLoading] = useState(true)

//   /* ================= LOAD STOCK ================= */

//   useEffect(() => {
//     loadStock()
//   }, [])

//   const loadStock = async () => {
//     try {
//       setLoading(true)
//       const res = await api.get("/stock/")
//       setStock(res.data)
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= COUNTS ================= */

//   const totalProducts = stock.length
//   const lowStock = stock.filter(s => s.status === "LOW").length
//   const healthyStock = stock.filter(s => s.status === "OK").length

//   /* ================= UI ================= */

//   if (loading) return <div className="p-6">Loading stock…</div>

//   return (
//     <div className="p-6 space-y-6">

//       <h1 className="text-3xl font-bold">Stock Management</h1>

//       {/* SUMMARY CARDS */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="bg-white p-4 rounded shadow">
//           <p className="text-gray-500 text-sm">Total Products</p>
//           <p className="text-2xl font-bold">{totalProducts}</p>
//         </div>

//         <div className="bg-white p-4 rounded shadow">
//           <p className="text-gray-500 text-sm">Low Stock Items</p>
//           <p className="text-2xl font-bold text-red-600">{lowStock}</p>
//         </div>

//         <div className="bg-white p-4 rounded shadow">
//           <p className="text-gray-500 text-sm">Healthy Stock Items</p>
//           <p className="text-2xl font-bold text-green-600">{healthyStock}</p>
//         </div>
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded shadow">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-3 text-left">Product Name</th>
//               <th className="p-3 text-center">Available Quantity</th>
//               <th className="p-3 text-center">Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {stock.map(item => (
//               <tr key={item.product_id} className="border-b">
//                 <td className="p-3">{item.product}</td>
//                 <td className="p-3 text-center font-semibold">
//                   {item.quantity}
//                 </td>
//                 <td className="p-3 text-center">
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-semibold
//                       ${
//                         item.status === "OK"
//                           ? "bg-green-100 text-green-700"
//                           : item.status === "LOW"
//                           ? "bg-yellow-100 text-yellow-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                   >
//                     {item.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}

//             {stock.length === 0 && (
//               <tr>
//                 <td colSpan={3} className="p-6 text-center text-gray-500">
//                   No stock data found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   )
// }





// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../lib/api"

// /* ================= TYPES ================= */

// interface StockItem {
//   product_id: number
//   product: string
//   quantity: number
//   status: "OK" | "LOW" | "OUT"
// }

// /* ================= PAGE ================= */

// export default function StockPage() {
//   const [stock, setStock] = useState<StockItem[]>([])
//   const [loading, setLoading] = useState(true)

//   const [search, setSearch] = useState("")
//   const [filter, setFilter] = useState("")
//   const [sortAsc, setSortAsc] = useState(false)

//   /* ================= LOAD ================= */

//   useEffect(() => {
//     loadStock()
//   }, [])

//   const loadStock = async () => {
//     try {
//       setLoading(true)
//       const res = await api.get("/stock/")
//       setStock(res.data)
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= FILTER ================= */

//   let filtered = stock.filter(item =>
//     item.product.toLowerCase().includes(search.toLowerCase())
//   )

//   if (filter) {
//     filtered = filtered.filter(item => item.status === filter)
//   }

//   /* ================= SORT ================= */

//   filtered.sort((a, b) =>
//     sortAsc ? a.quantity - b.quantity : b.quantity - a.quantity
//   )

//   /* ================= COUNTS ================= */

//   const totalProducts = stock.length
//   const lowStock = stock.filter(s => s.status === "LOW").length
//   const healthyStock = stock.filter(s => s.status === "OK").length

//   if (loading) return <div className="p-6">Loading stock…</div>

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen space-y-6">

//       {/* HEADER */}
//       <div>
//         <h1 className="text-3xl font-semibold">Stock Management</h1>
//         <p className="text-sm text-gray-500">
//           Monitor inventory levels and stock health
//         </p>
//       </div>

//       {/* SUMMARY */}
//       <div className="grid md:grid-cols-3 gap-4">

//         <div className="bg-white p-5 rounded-xl shadow-sm border">
//           <p className="text-gray-500 text-sm">Total Products</p>
//           <p className="text-2xl font-bold">{totalProducts}</p>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border">
//           <p className="text-gray-500 text-sm">Low Stock</p>
//           <p className="text-2xl font-bold text-yellow-600">{lowStock}</p>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border">
//           <p className="text-gray-500 text-sm">Healthy Stock</p>
//           <p className="text-2xl font-bold text-green-600">{healthyStock}</p>
//         </div>

//       </div>

//       {/* FILTER BAR */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border flex flex-wrap gap-4 items-center">

//         {/* SEARCH */}
//         <input
//           placeholder="Search product..."
//           className="border rounded-lg px-3 py-2 w-64"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         {/* STATUS FILTER */}
//         <select
//           className="border rounded-lg px-3 py-2"
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//         >
//           <option value="">All Status</option>
//           <option value="OK">OK</option>
//           <option value="LOW">LOW</option>
//           <option value="OUT">OUT</option>
//         </select>

//         {/* SORT */}
//         <button
//           onClick={() => setSortAsc(!sortAsc)}
//           className="border px-3 py-2 rounded-lg"
//         >
//           Sort Qty {sortAsc ? "↑" : "↓"}
//         </button>

//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-xl shadow border overflow-hidden">

//         <table className="w-full text-sm">

//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="p-3 text-left">Product</th>
//               <th className="p-3 text-center">Quantity</th>
//               <th className="p-3 text-center">Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filtered.map(item => (
//               <tr key={item.product_id} className="border-t hover:bg-gray-50">

//                 <td className="p-3 font-medium">{item.product}</td>

//                 <td className="p-3 text-center">
//                   <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-medium">
//                     {item.quantity}
//                   </span>
//                 </td>

//                 <td className="p-3 text-center">
//                   <span
//                     className={`px-3 py-1 rounded text-xs font-semibold
//                       ${
//                         item.status === "OK"
//                           ? "bg-green-100 text-green-700"
//                           : item.status === "LOW"
//                           ? "bg-yellow-100 text-yellow-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                   >
//                     {item.status}
//                   </span>
//                 </td>

//               </tr>
//             ))}

//             {filtered.length === 0 && (
//               <tr>
//                 <td colSpan={3} className="p-6 text-center text-gray-500">
//                   No matching stock found
//                 </td>
//               </tr>
//             )}
//           </tbody>

//         </table>

//       </div>

//     </div>
//   )
// }


// above before stock seperation 



// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../lib/api"

// /* ================= TYPES ================= */

// interface StockItem {
//   product_id: number
//   product: string
//   available_qty: number
//   reserved_qty: number
//   restricted_qty: number
// }

// /* ================= PAGE ================= */

// export default function StockPage() {
//   const [stock, setStock] = useState<StockItem[]>([])
//   const [loading, setLoading] = useState(true)

//   const [search, setSearch] = useState("")
//   const [filter, setFilter] = useState("")
//   const [sortAsc, setSortAsc] = useState(false)

//   /* ================= LOAD ================= */

//   useEffect(() => {
//     loadStock()
//   }, [])

//   const loadStock = async () => {
//     try {
//       setLoading(true)
//       const res = await api.get("/stock/")
//       setStock(res.data)
//     } finally {
//       setLoading(false)
//     }
//   }

//   /* ================= STATUS ================= */

//   const getStatus = (item: StockItem) => {
//     if (item.available_qty === 0) return "OUT"
//     if (item.available_qty < 10) return "LOW"
//     return "OK"
//   }

//   /* ================= FILTER ================= */

//   let filtered = stock.filter(item =>
//     item.product.toLowerCase().includes(search.toLowerCase())
//   )

//   if (filter) {
//     filtered = filtered.filter(item => getStatus(item) === filter)
//   }

//   /* ================= SORT ================= */

//   filtered.sort((a, b) =>
//     sortAsc
//       ? a.available_qty - b.available_qty
//       : b.available_qty - a.available_qty
//   )

//   /* ================= COUNTS ================= */

//   const totalProducts = stock.length
//   const lowStock = stock.filter(s => getStatus(s) === "LOW").length
//   const healthyStock = stock.filter(s => getStatus(s) === "OK").length

//   if (loading) return <div className="p-6">Loading stock…</div>

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen space-y-6">

//       {/* HEADER */}
//       <div>
//         {/* <h1 className="text-3xl font-semibold">Stock Management</h1> */}
//         <h1 className="text-3xl font-bold text-indigo-700">Stock Management</h1>
//         <p className="text-sm text-gray-500">
//           Monitor inventory levels and stock health
//         </p>
//       </div>

//       {/* SUMMARY */}
//       <div className="grid md:grid-cols-3 gap-4">

//         <div className="bg-white p-5 rounded-xl shadow-sm border">
//           <p className="text-gray-500 text-sm">Total Products</p>
//           <p className="text-2xl font-bold">{totalProducts}</p>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border">
//           <p className="text-gray-500 text-sm">Low Stock</p>
//           <p className="text-2xl font-bold text-yellow-600">{lowStock}</p>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border">
//           <p className="text-gray-500 text-sm">Healthy Stock</p>
//           <p className="text-2xl font-bold text-green-600">{healthyStock}</p>
//         </div>

//       </div>

//       {/* FILTER BAR */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border flex flex-wrap gap-4 items-center">

//         <input
//           placeholder="Search product..."
//           className="border rounded-lg px-3 py-2 w-64"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <select
//           className="border rounded-lg px-3 py-2"
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//         >
//           <option value="">All Status</option>
//           <option value="OK">OK</option>
//           <option value="LOW">LOW</option>
//           <option value="OUT">OUT</option>
//         </select>

//         <button
//           onClick={() => setSortAsc(!sortAsc)}
//           className="border px-3 py-2 rounded-lg"
//         >
//           Sort Qty {sortAsc ? "↑" : "↓"}
//         </button>

//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-xl shadow border overflow-hidden">

//         <table className="w-full text-sm">

//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="p-3 text-left">Product</th>
//               <th className="p-3 text-center">Available</th>
//               <th className="p-3 text-center">Reserved</th>
//               <th className="p-3 text-center">Restricted</th>
//               <th className="p-3 text-center">Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filtered.map(item => (
//               <tr key={item.product_id} className="border-t hover:bg-gray-50">

//                 <td className="p-3 font-medium">{item.product}</td>

//                 {/* AVAILABLE */}
//                 <td className="p-3 text-center">
//                   <span className="bg-green-100 text-green-700 px-3 py-1 rounded text-sm font-medium">
//                     {item.available_qty}
//                   </span>
//                 </td>

//                 {/* RESERVED */}
//                 <td className="p-3 text-center">
//                   <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded text-sm font-medium">
//                     {item.reserved_qty}
//                   </span>
//                 </td>

//                 {/* RESTRICTED */}
//                 <td className="p-3 text-center">
//                   <span className="bg-red-100 text-red-700 px-3 py-1 rounded text-sm font-medium">
//                     {item.restricted_qty}
//                   </span>
//                 </td>

//                 {/* STATUS */}
//                 <td className="p-3 text-center">
//                   <span
//                     className={`px-3 py-1 rounded text-xs font-semibold
//                       ${
//                         getStatus(item) === "OK"
//                           ? "bg-green-100 text-green-700"
//                           : getStatus(item) === "LOW"
//                           ? "bg-yellow-100 text-yellow-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                   >
//                     {getStatus(item)}
//                   </span>
//                 </td>

//               </tr>
//             ))}

//             {filtered.length === 0 && (
//               <tr>
//                 <td colSpan={5} className="p-6 text-center text-gray-500">
//                   No matching stock found
//                 </td>
//               </tr>
//             )}
//           </tbody>

//         </table>

//       </div>

//     </div>
//   )
// }






"use client"

import { useEffect, useMemo, useState } from "react"
import { api } from "../lib/api"
import { Package, RefreshCw, ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react"
import toast from "react-hot-toast"

/* ================= TYPES ================= */

interface StockItem {
  product_id: number
  product: string
  available_qty: number
  reserved_qty: number
  restricted_qty: number
}

type StockStatus = "OK" | "LOW" | "OUT"
type SortField = "product" | "available_qty" | "reserved_qty" | "restricted_qty"

/* ================= PAGE ================= */

export default function StockPage() {
  const [stock, setStock] = useState<StockItem[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<"" | StockStatus>("")
  const [lowStockThreshold, setLowStockThreshold] = useState(10)

  const [sortField, setSortField] = useState<SortField>("available_qty")
  const [sortAsc, setSortAsc] = useState(false)

  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  /* ================= LOAD ================= */

  useEffect(() => {
    loadStock()
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400)
    return () => clearTimeout(t)
  }, [search])

  const loadStock = async (isRefresh = false) => {
    try {
      isRefresh ? setRefreshing(true) : setLoading(true)
      const res = await api.get("/stock/")
      setStock(res.data || [])
      if (isRefresh) toast.success("Stock refreshed")
    } catch (err: any) {
      toast.error(err?.response?.data?.detail || "Failed to load stock")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  /* ================= STATUS ================= */

  const getStatus = (item: StockItem): StockStatus => {
    if (item.available_qty === 0) return "OUT"
    if (item.available_qty < lowStockThreshold) return "LOW"
    return "OK"
  }

  /* ================= FILTER + SORT ================= */

  const filtered = useMemo(() => {
    let result = stock.filter(item =>
      item.product.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
    if (statusFilter) {
      result = result.filter(item => getStatus(item) === statusFilter)
    }
    return result
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stock, debouncedSearch, statusFilter, lowStockThreshold])

  const sorted = useMemo(() => {
    const copy = [...filtered]
    copy.sort((a, b) => {
      let cmp = 0
      if (sortField === "product") {
        cmp = a.product.localeCompare(b.product)
      } else {
        cmp = a[sortField] - b[sortField]
      }
      return sortAsc ? cmp : -cmp
    })
    return copy
  }, [filtered, sortField, sortAsc])

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(prev => !prev)
    } else {
      setSortField(field)
      setSortAsc(field === "product")
    }
    setCurrentPage(1)
  }

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronsUpDown size={13} className="inline ml-1 opacity-40" />
    return sortAsc
      ? <ChevronUp size={13} className="inline ml-1" />
      : <ChevronDown size={13} className="inline ml-1" />
  }

  /* ================= PAGINATION ================= */

  const totalPages = Math.ceil(sorted.length / pageSize) || 1
  const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  /* ================= COUNTS ================= */

  const totalProducts = stock.length
  const outOfStock = stock.filter(s => getStatus(s) === "OUT").length
  const lowStock = stock.filter(s => getStatus(s) === "LOW").length
  const healthyStock = stock.filter(s => getStatus(s) === "OK").length

  if (loading) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen flex flex-col items-center justify-center gap-3">
        <Package size={40} strokeWidth={1} className="text-indigo-200" />
        <p className="text-gray-400">Loading stock…</p>
      </div>
    )
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-6">

      {/* HEADER */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-indigo-700">Stock Management</h1>
          <p className="text-sm text-gray-500">Monitor inventory levels and stock health</p>
        </div>
        <button
          onClick={() => loadStock(true)}
          disabled={refreshing}
          className="flex items-center gap-2 border border-indigo-200 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-50"
        >
          <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* SUMMARY */}
      <div className="grid md:grid-cols-4 gap-4">

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-gray-500 text-sm">Total Products</p>
          <p className="text-2xl font-bold">{totalProducts}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-gray-500 text-sm">Healthy Stock</p>
          <p className="text-2xl font-bold text-green-600">{healthyStock}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-gray-500 text-sm">Low Stock</p>
          <p className="text-2xl font-bold text-yellow-600">{lowStock}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-gray-500 text-sm">Out of Stock</p>
          <p className="text-2xl font-bold text-red-600">{outOfStock}</p>
        </div>

      </div>

      {/* FILTER BAR */}
      <div className="bg-white p-4 rounded-xl shadow-sm border flex flex-wrap gap-4 items-center">

        <input
          placeholder="Search product..."
          className="border rounded-lg px-3 py-2 w-64"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
        />

        <select
          className="border rounded-lg px-3 py-2"
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value as any); setCurrentPage(1) }}
        >
          <option value="">All Status</option>
          <option value="OK">OK</option>
          <option value="LOW">LOW</option>
          <option value="OUT">OUT</option>
        </select>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <label htmlFor="low-threshold">Low stock below</label>
          <input
            id="low-threshold"
            type="number"
            min={1}
            className="border rounded-lg px-2 py-2 w-20"
            value={lowStockThreshold}
            onChange={(e) => {
              setLowStockThreshold(Math.max(1, Number(e.target.value) || 1))
              setCurrentPage(1)
            }}
          />
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600 ml-auto">
          <label htmlFor="page-size">Rows</label>
          <select
            id="page-size"
            className="border rounded-lg px-2 py-2"
            value={pageSize}
            onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1) }}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow border overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-indigo-600 text-white">
            <tr>
              <th
                className="p-3 text-left cursor-pointer select-none"
                onClick={() => toggleSort("product")}
              >
                Product <SortIcon field="product" />
              </th>
              <th
                className="p-3 text-center cursor-pointer select-none"
                onClick={() => toggleSort("available_qty")}
              >
                Available <SortIcon field="available_qty" />
              </th>
              <th
                className="p-3 text-center cursor-pointer select-none"
                onClick={() => toggleSort("reserved_qty")}
              >
                Reserved <SortIcon field="reserved_qty" />
              </th>
              <th
                className="p-3 text-center cursor-pointer select-none"
                onClick={() => toggleSort("restricted_qty")}
              >
                Restricted <SortIcon field="restricted_qty" />
              </th>
              <th className="p-3 text-center">Total</th>
              <th className="p-3 text-center">Status</th>
            </tr>
          </thead>

          <tbody>
            {paginated.map(item => {
              const status = getStatus(item)
              const total = item.available_qty + item.reserved_qty + item.restricted_qty
              return (
                <tr
                  key={item.product_id}
                  className={`border-t hover:bg-gray-50 ${status === "OUT" ? "bg-red-50/40" : ""}`}
                >
                  <td className="p-3 font-medium">{item.product}</td>

                  <td className="p-3 text-center">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded text-sm font-medium">
                      {item.available_qty.toLocaleString("en-IN")}
                    </span>
                  </td>

                  <td className="p-3 text-center">
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded text-sm font-medium">
                      {item.reserved_qty.toLocaleString("en-IN")}
                    </span>
                  </td>

                  <td className="p-3 text-center">
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded text-sm font-medium">
                      {item.restricted_qty.toLocaleString("en-IN")}
                    </span>
                  </td>

                  <td className="p-3 text-center text-gray-600 font-medium">
                    {total.toLocaleString("en-IN")}
                  </td>

                  <td className="p-3 text-center">
                    <span
                      className={`px-3 py-1 rounded text-xs font-semibold
                        ${
                          status === "OK"
                            ? "bg-green-100 text-green-700"
                            : status === "LOW"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                    >
                      {status}
                    </span>
                  </td>

                </tr>
              )
            })}

            {paginated.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-500">
                  <div className="flex flex-col items-center gap-2">
                    <Package size={32} strokeWidth={1} className="text-gray-300" />
                    No matching stock found
                  </div>
                </td>
              </tr>
            )}
          </tbody>

        </table>

        {/* PAGINATION */}
        {sorted.length > 0 && (
          <div className="flex justify-between items-center px-4 py-3 border-t text-sm text-gray-500">
            <span>
              Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, sorted.length)} of {sorted.length}
            </span>
            <div className="flex gap-2">
              <button
                className="border rounded-lg px-3 py-1.5 disabled:opacity-40"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                Prev
              </button>
              <button
                className="border rounded-lg px-3 py-1.5 bg-indigo-600 text-white border-indigo-600 disabled:opacity-40"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                Next
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  )
}