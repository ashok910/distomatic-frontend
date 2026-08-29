


// WIHTIUT VENDOR IN THE TABLE THE BELOW IS CODE IS AFTER ADDING 

// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../lib/api"
// import { Plus, Pencil, Trash2 } from "lucide-react"
// import { useNavigate } from "react-router-dom"

// import AddProductForm from "../components/Products/AddProductForm"
// import EditProductForm from "../components/Products/EditProductForm"
// import DeleteProductDialog from "../components/Products/DeleteProductDialog"



// /* ---------------- TYPES ---------------- */

// interface Vendor {
//   id: number
//   name: string
// }

// interface Product {
//   id: number
//   brand: string
//   category_name: string
//   sub_item_name: string
//   code: string
//   product: string
//   purchase_price: number
//   selling_price: number
//   mrp: number
//   gst: number
//   status: boolean
//   vendor?: Vendor
// }

// /* ---------------- PAGE ---------------- */

// export default function ProductsPage() {
//   const navigate = useNavigate()

//   const [products, setProducts] = useState<Product[]>([])
//   const [vendors, setVendors] = useState<Vendor[]>([])
//   const [loading, setLoading] = useState(true)

//   const [search, setSearch] = useState("")
//   const [category, setCategory] = useState("")
//   const [selectedVendor, setSelectedVendor] = useState("")

//   const [showAdd, setShowAdd] = useState(false)
//   const [editProduct, setEditProduct] = useState<Product | null>(null)
//   const [deleteProduct, setDeleteProduct] = useState<Product | null>(null)

//   /* ---------------- API CALLS ---------------- */

//   const fetchProducts = async () => {
//     setLoading(true)
//     try {
//       const res = await api.get("/products/")
//       setProducts(Array.isArray(res.data) ? res.data : [])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const fetchVendors = async () => {
//     try {
//       const res = await api.get("/vendors/")
//       setVendors(Array.isArray(res.data) ? res.data : [])
//     } catch (err) {
//       console.error("Failed to fetch vendors")
//     }
//   }

//   useEffect(() => {
//     fetchProducts()
//     fetchVendors()
//   }, [])

//   /* ---------------- FILTER HANDLERS ---------------- */

//   const handleSearch = async (q: string) => {
//     setSearch(q)
//     setSelectedVendor("")
//     setCategory("")

//     if (!q) return fetchProducts()

//     const res = await api.get(`/products/search/${q}`)
//     setProducts(Array.isArray(res.data) ? res.data : [])
//   }

//   const handleCategoryFilter = async (cat: string) => {
//     setCategory(cat)
//     setSelectedVendor("")
//     setSearch("")

//     if (!cat) return fetchProducts()

//     const res = await api.get(`/products/category/${cat}`)
//     setProducts(Array.isArray(res.data) ? res.data : [])
//   }

//   const handleVendorFilter = async (vendorId: string) => {
//     setSelectedVendor(vendorId)
//     setSearch("")
//     setCategory("")

//     if (!vendorId) return fetchProducts()

//     const res = await api.get(`/products/by-vendor/${vendorId}`)
//     setProducts(Array.isArray(res.data) ? res.data : [])
//   }

//   if (loading) return <div className="p-6">Loading products...</div>

//   /* ---------------- UI ---------------- */

//   return (
//     <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

//       {/* HEADER */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-3xl font-bold text-indigo-700">Products</h1>
//         <button
//           onClick={() => setShowAdd(true)}
//           className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center gap-2"
//         >
//           <Plus size={16} /> Add Product
//         </button>
//       </div>

//       {/* SEARCH + FILTERS */}
//       <div className="bg-white rounded shadow p-4 flex gap-4 flex-wrap">
//         <input
//           value={search}
//           onChange={(e) => handleSearch(e.target.value)}
//           placeholder="Search product / brand / code"
//           className="border px-3 py-2 rounded w-64"
//         />

//         <input
//           value={category}
//           onChange={(e) => handleCategoryFilter(e.target.value)}
//           placeholder="Filter by category"
//           className="border px-3 py-2 rounded w-64"
//         />

//         {/* ✅ VENDOR FILTER */}
//         <select
//           value={selectedVendor}
//           onChange={(e) => handleVendorFilter(e.target.value)}
//           className="border px-3 py-2 rounded w-64"
//         >
//           <option value="">All Vendors</option>
//           {vendors.map((v) => (
//             <option key={v.id} value={v.id}>
//               {v.name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded shadow overflow-x-auto">
//         <table className="w-full">
//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="px-4 py-3">Product</th>
//               <th className="px-4 py-3">Vendor</th>
//               <th className="px-4 py-3">Brand</th>
//               <th className="px-4 py-3">Category</th>
//               <th className="px-4 py-3 text-right">Purchase</th>
//               <th className="px-4 py-3 text-right">Selling</th>
//               <th className="px-4 py-3 text-right">MRP</th>
//               <th className="px-4 py-3 text-right">GST</th>
//               <th className="px-4 py-3 text-center">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {products.map((p) => (
//               <tr key={p.id} className="border-b hover:bg-indigo-50">
//                 <td
//                   onClick={() => navigate(`/products/${p.id}`)}
//                   className="px-4 py-3 font-medium text-indigo-600 cursor-pointer hover:underline"
//                 >
//                   {p.product}
//                 </td>

//                 <td className="px-4 py-3">
//                   {p.vendor?.name || "-"}
//                 </td>

//                 <td className="px-4 py-3">{p.brand}</td>
//                 <td className="px-4 py-3">{p.category_name}</td>
//                 <td className="px-4 py-3 text-right">₹{p.purchase_price}</td>
//                 <td className="px-4 py-3 text-right">₹{p.selling_price}</td>
//                 <td className="px-4 py-3 text-right">₹{p.mrp}</td>
//                 <td className="px-4 py-3 text-right">{p.gst}%</td>

//                 <td className="px-4 py-3 flex justify-center gap-3">
//                   <button onClick={() => setEditProduct(p)}>
//                     <Pencil size={16} />
//                   </button>
//                   <button onClick={() => setDeleteProduct(p)}>
//                     <Trash2 size={16} />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* MODALS */}
//       {showAdd && (
//         <AddProductForm
//           onClose={() => setShowAdd(false)}
//           onCreated={fetchProducts}
//         />
//       )}

//       {editProduct && (
//         <EditProductForm
//           product={editProduct}
//           onClose={() => setEditProduct(null)}
//           onUpdated={fetchProducts}
//         />
//       )}

//       {deleteProduct && (
//         <DeleteProductDialog
//           product={deleteProduct}
//           onClose={() => setDeleteProduct(null)}
//           onDeleted={fetchProducts}
//         />
//       )}
//     </div>
//   )
// }





// version 2

// "use client"

// import { useEffect, useState } from "react"
// import { api } from "../lib/api"
// import { Plus, Pencil, Trash2, Search, ChevronLeft, ChevronRight } from "lucide-react"
// import { useNavigate } from "react-router-dom"

// import AddProductForm from "../components/Products/AddProductForm"
// import EditProductForm from "../components/Products/EditProductForm"
// import DeleteProductDialog from "../components/Products/DeleteProductDialog"

// /* ---------------- TYPES ---------------- */

// interface Vendor {
//   id: number
//   name: string
// }

// interface Product {
//   id: number
//   brand: string
//   category_name: string
//   sub_item_name: string
//   code: string
//   product: string
//   purchase_price: number
//   selling_price: number
//   mrp: number
//   gst: number
//   status: boolean
//   vendor?: Vendor
// }

// /* ---------------- HELPERS ---------------- */

// const fmt = (n: number) =>
//   "₹" + n.toLocaleString("en-IN")

// /* ---------------- PAGE ---------------- */

// export default function ProductsPage() {
//   const navigate = useNavigate()

//   const [products, setProducts] = useState<Product[]>([])
//   const [vendors, setVendors] = useState<Vendor[]>([])
//   const [loading, setLoading] = useState(true)

//   const [search, setSearch] = useState("")
//   const [category, setCategory] = useState("")

//   const [showAdd, setShowAdd] = useState(false)
//   const [editProduct, setEditProduct] = useState<Product | null>(null)
//   const [deleteProduct, setDeleteProduct] = useState<Product | null>(null)

//   /* ---------------- API CALLS ---------------- */

//   const fetchProducts = async () => {
//     setLoading(true)
//     try {
//       const res = await api.get("/products/")
//       setProducts(Array.isArray(res.data) ? res.data : [])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const fetchVendors = async () => {
//     try {
//       const res = await api.get("/vendors/")
//       setVendors(Array.isArray(res.data) ? res.data : [])
//     } catch (err) {
//       console.error("Failed to fetch vendors")
//     }
//   }

//   useEffect(() => {
//     fetchProducts()
//     fetchVendors()
//   }, [])

//   /* ---------------- FILTER HANDLERS ---------------- */

//   const handleSearch = async (q: string) => {
//     setSearch(q)
//     setCategory("")
//     if (!q) return fetchProducts()
//     const res = await api.get(`/products/search/${q}`)
//     setProducts(Array.isArray(res.data) ? res.data : [])
//   }

//   const handleCategoryFilter = async (cat: string) => {
//     setCategory(cat)
//     setSearch("")
//     if (!cat) return fetchProducts()
//     const res = await api.get(`/products/category/${cat}`)
//     setProducts(Array.isArray(res.data) ? res.data : [])
//   }

//   /* ---------------- STATS ---------------- */

//   const activeCount = products.filter((p) => p.status).length
//   const avgMargin =
//     products.length > 0
//       ? Math.round(
//           products.reduce((acc, p) => {
//             const margin =
//               p.selling_price > 0
//                 ? ((p.selling_price - p.purchase_price) / p.selling_price) * 100
//                 : 0
//             return acc + margin
//           }, 0) / products.length
//         )
//       : 0

//   /* ---------------- LOADING ---------------- */

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm text-gray-500 font-medium">Loading products…</p>
//         </div>
//       </div>
//     )
//   }

//   /* ---------------- UI ---------------- */

//   return (
//     <div
//       className="min-h-screen bg-gray-50 p-6 space-y-5"
//       style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
//     >

//       {/* ── HEADER ── */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
//             Products
//           </h1>
//           <p className="text-sm text-gray-500 mt-0.5">Manage your product catalog</p>
//         </div>
//         <button
//           onClick={() => setShowAdd(true)}
//           className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
//         >
//           <Plus size={15} />
//           Add Product
//         </button>
//       </div>

//       {/* ── STAT CARDS ── */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//         {[
//           {
//             label: "Total Products",
//             value: products.length,
//             sub: `across ${new Set(products.map((p) => p.category_name)).size} categories`,
//           },
//           {
//             label: "Active Listings",
//             value: activeCount,
//             sub: `${products.length ? Math.round((activeCount / products.length) * 100) : 0}% active rate`,
//           },
//           {
//             label: "Avg. Margin",
//             value: `${avgMargin}%`,
//             sub: "purchase vs selling",
//           },
//           {
//             label: "Vendors",
//             value: vendors.length,
//             sub: "linked suppliers",
//           },
//         ].map((s) => (
//           <div
//             key={s.label}
//             className="bg-white border border-gray-100 rounded-xl px-4 py-3.5"
//           >
//             <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">
//               {s.label}
//             </p>
//             <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
//             <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
//           </div>
//         ))}
//       </div>

//       {/* ── TOOLBAR ── */}
//       <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">

//         {/* Search */}
//         <div className="relative flex-1 min-w-[180px]">
//           <Search
//             size={15}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
//           />
//           <input
//             value={search}
//             onChange={(e) => handleSearch(e.target.value)}
//             placeholder="Search product, brand, code…"
//             className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
//           />
//         </div>

//         {/* Category */}
//         <input
//           value={category}
//           onChange={(e) => handleCategoryFilter(e.target.value)}
//           placeholder="Filter by category"
//           className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition min-w-[160px]"
//         />
//       </div>

//       {/* ── TABLE ── */}
//       <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse">

//             <thead>
//               <tr className="bg-indigo-600">
//                 {[
//                   { label: "Product", align: "left" },
//                   { label: "Brand", align: "left" },
//                   { label: "Category", align: "left" },
//                   { label: "Purchase", align: "right" },
//                   { label: "Selling", align: "right" },
//                   { label: "MRP", align: "right" },
//                   { label: "GST", align: "right" },
//                   { label: "Actions", align: "center" },
//                 ].map((col) => (
//                   <th
//                     key={col.label}
//                     className={`px-4 py-3.5 text-[12px] font-bold text-white whitespace-nowrap tracking-wide text-${col.align}`}
//                   >
//                     {col.label}
//                   </th>
//                 ))}
//               </tr>
//             </thead>

//             <tbody>
//               {products.length === 0 ? (
//                 <tr>
//                   <td colSpan={8} className="text-center py-16 text-gray-400 text-sm">
//                     No products found
//                   </td>
//                 </tr>
//               ) : (
//                 products.map((p, idx) => (
//                   <tr
//                     key={p.id}
//                     className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
//                       idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
//                     }`}
//                   >
//                     {/* Product name + code */}
//                     <td className="px-4 py-3">
//                       <p
//                         onClick={() => navigate(`/products/${p.id}`)}
//                         className="font-medium text-indigo-600 hover:underline cursor-pointer leading-snug"
//                       >
//                         {p.product}
//                       </p>
//                       <p className="text-[11px] text-gray-400 font-mono mt-0.5">{p.code}</p>
//                     </td>

//                     {/* Brand */}
//                     <td className="px-4 py-3 text-gray-600">{p.brand}</td>

//                     {/* Category */}
//                     <td className="px-4 py-3 text-gray-600">{p.category_name}</td>

//                     {/* Prices */}
//                     <td className="px-4 py-3 text-right font-mono text-gray-700">{fmt(p.purchase_price)}</td>
//                     <td className="px-4 py-3 text-right font-mono text-gray-700">{fmt(p.selling_price)}</td>
//                     <td className="px-4 py-3 text-right font-mono text-gray-700">{fmt(p.mrp)}</td>
//                     <td className="px-4 py-3 text-right font-mono text-gray-700">{p.gst}%</td>

//                     {/* Actions */}
//                     <td className="px-4 py-3">
//                       <div className="flex items-center justify-center gap-1.5">
//                         <button
//                           onClick={() => setEditProduct(p)}
//                           className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
//                           aria-label={`Edit ${p.product}`}
//                         >
//                           <Pencil size={13} />
//                         </button>
//                         <button
//                           onClick={() => setDeleteProduct(p)}
//                           className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
//                           aria-label={`Delete ${p.product}`}
//                         >
//                           <Trash2 size={13} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Footer / Pagination */}
//         <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
//           <p className="text-xs text-gray-400">
//             Showing {products.length} product{products.length !== 1 ? "s" : ""}
//           </p>
//           <div className="flex items-center gap-1">
//             <button
//               className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors"
//               aria-label="Previous page"
//             >
//               <ChevronLeft size={14} />
//             </button>
//             <button
//               className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors"
//               aria-label="Next page"
//             >
//               <ChevronRight size={14} />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ── MODALS ── */}
//       {showAdd && (
//         <AddProductForm onClose={() => setShowAdd(false)} onCreated={fetchProducts} />
//       )}
//       {editProduct && (
//         <EditProductForm
//           product={editProduct}
//           onClose={() => setEditProduct(null)}
//           onUpdated={fetchProducts}
//         />
//       )}
//       {deleteProduct && (
//         <DeleteProductDialog
//           product={deleteProduct}
//           onClose={() => setDeleteProduct(null)}
//           onDeleted={fetchProducts}
//         />
//       )}
//     </div>
//   )
// }




// version 3


"use client"

import { useEffect, useState, useMemo } from "react"
import { api } from "../lib/api"
import { Plus, Pencil, Trash2, Search, ChevronLeft, ChevronRight } from "lucide-react"
import { useNavigate } from "react-router-dom"

import AddProductForm from "../components/Products/AddProductForm"
import EditProductForm from "../components/Products/EditProductForm"
import DeleteProductDialog from "../components/Products/DeleteProductDialog"

/* ---------------- TYPES ---------------- */

interface Vendor {
  id: number
  name: string
}

interface Product {
  id: number
  brand: string
  category_name: string
  sub_item_name: string
  code: string
  product: string
  purchase_price: number
  selling_price: number
  mrp: number
  gst: number
  status: boolean
  vendor?: Vendor
}

/* ---------------- HELPERS ---------------- */

const fmt = (n: number) => "₹" + n.toLocaleString("en-IN")

const PAGE_SIZE = 10

/* ---------------- PAGE ---------------- */

export default function ProductsPage() {
  const navigate = useNavigate()

  const [products, setProducts] = useState<Product[]>([])
  const [vendors, setVendors] = useState<Vendor[]>([])
  const [loading, setLoading] = useState(true)

  // Filters
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all")

  // Pagination
  const [page, setPage] = useState(1)

  // Modals
  const [showAdd, setShowAdd] = useState(false)
  const [editProduct, setEditProduct] = useState<Product | null>(null)
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null)

  /* ---------------- API CALLS ---------------- */

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await api.get("/products/")
      setProducts(Array.isArray(res.data) ? res.data : [])
    } finally {
      setLoading(false)
    }
  }

  const fetchVendors = async () => {
    try {
      const res = await api.get("/vendors/")
      setVendors(Array.isArray(res.data) ? res.data : [])
    } catch (err) {
      console.error("Failed to fetch vendors")
    }
  }

  useEffect(() => {
    fetchProducts()
    fetchVendors()
  }, [])

  /* ---------------- DERIVED: unique categories ---------------- */

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category_name))).filter(Boolean).sort(),
    [products]
  )

  /* ---------------- FILTERING (client-side, real-time) ---------------- */

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter((p) => {
      // search across product name, brand, code
      const matchSearch =
        !q ||
        p.product.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q)

      // category dropdown
      const matchCategory =
        !categoryFilter || p.category_name === categoryFilter

      // status
      const matchStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && p.status) ||
        (statusFilter === "inactive" && !p.status)

      return matchSearch && matchCategory && matchStatus
    })
  }, [products, search, categoryFilter, statusFilter])

  /* ---------------- PAGINATION ---------------- */

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1)
  }, [search, categoryFilter, statusFilter])

  const paginated = useMemo(
    () => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filtered, page]
  )

  /* ---------------- STATS (based on ALL products, not filtered) ---------------- */

  const activeCount = products.filter((p) => p.status).length
  const avgMargin =
    products.length > 0
      ? Math.round(
          products.reduce((acc, p) => {
            const margin =
              p.selling_price > 0
                ? ((p.selling_price - p.purchase_price) / p.selling_price) * 100
                : 0
            return acc + margin
          }, 0) / products.length
        )
      : 0

  /* ---------------- LOADING ---------------- */

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 font-medium">Loading products…</p>
        </div>
      </div>
    )
  }

  /* ---------------- UI ---------------- */

  return (
    <div
      className="min-h-screen bg-gray-50 p-6 space-y-5"
      style={{ fontFamily: "'Sora', 'Inter', sans-serif" }}
    >

      {/* ── HEADER ── */}
      {/* <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
            Products
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage your product catalog</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={15} />
          Add Product
        </button>
      </div> */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900 tracking-tight">
            Products
          </h1>

          <p className="text-sm text-gray-500 mt-0.5">
            Manage your product catalog
          </p>
        </div>

        <div className="flex items-center gap-2">

          {/* Upload Products */}
          <button
            onClick={() => navigate("/products/upload")}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
          >
            Upload Products
          </button>

          {/* Add Product */}
          <button
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
          >
            <Plus size={15} />
            Add Product
          </button>

        </div>
      </div>

      {/* ── STAT CARDS ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            label: "Total Products",
            value: products.length,
            sub: `across ${new Set(products.map((p) => p.category_name)).size} categories`,
          },
          {
            label: "Active Listings",
            value: activeCount,
            sub: `${products.length ? Math.round((activeCount / products.length) * 100) : 0}% active rate`,
          },
          {
            label: "Avg. Margin",
            value: `${avgMargin}%`,
            sub: "purchase vs selling",
          },
          {
            label: "Vendors",
            value: vendors.length,
            sub: "linked suppliers",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-white border border-gray-100 rounded-xl px-4 py-3.5"
          >
            <p className="text-[11px] uppercase tracking-widest text-gray-400 font-medium mb-1.5">
              {s.label}
            </p>
            <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
            <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* ── TOOLBAR ── */}
      <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex flex-wrap gap-3 items-center">

        {/* Search */}
        <div className="relative flex-1 min-w-[180px]">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product, brand, code…"
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        {/* Category dropdown */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="py-2 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition min-w-[160px]"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Status filter */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          {(["all", "active", "inactive"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
                statusFilter === s
                  ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Clear filters */}
        {(search || categoryFilter || statusFilter !== "all") && (
          <button
            onClick={() => {
              setSearch("")
              setCategoryFilter("")
              setStatusFilter("all")
            }}
            className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors px-2 py-1"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* ── TABLE ── */}
      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">

            <thead>
              <tr className="bg-indigo-600">
                {[
                  { label: "Product", align: "left" },
                  { label: "Brand", align: "left" },
                  { label: "Category", align: "left" },
                  { label: "Purchase", align: "right" },
                  { label: "Selling", align: "right" },
                  { label: "MRP", align: "right" },
                  { label: "GST", align: "right" },
                  { label: "Status", align: "center" },
                  { label: "Actions", align: "center" },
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
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-16 text-gray-400 text-sm">
                    No products found
                  </td>
                </tr>
              ) : (
                paginated.map((p, idx) => (
                  <tr
                    key={p.id}
                    className={`border-b border-gray-50 hover:bg-indigo-50/40 transition-colors ${
                      idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                    }`}
                  >
                    {/* Product name + code */}
                    <td className="px-4 py-3">
                      <p
                        onClick={() => navigate(`/products/${p.id}`)}
                        className="font-medium text-indigo-600 hover:underline cursor-pointer leading-snug"
                      >
                        {p.product}
                      </p>
                      <p className="text-[11px] text-gray-400 font-mono mt-0.5">{p.code}</p>
                    </td>

                    {/* Brand */}
                    <td className="px-4 py-3 text-gray-600">{p.brand}</td>

                    {/* Category */}
                    <td className="px-4 py-3 text-gray-600">{p.category_name}</td>

                    {/* Prices */}
                    <td className="px-4 py-3 text-right font-mono text-gray-700">{fmt(p.purchase_price)}</td>
                    <td className="px-4 py-3 text-right font-mono text-gray-700">{fmt(p.selling_price)}</td>
                    <td className="px-4 py-3 text-right font-mono text-gray-700">{fmt(p.mrp)}</td>
                    <td className="px-4 py-3 text-right font-mono text-gray-700">{p.gst}%</td>

                    {/* Status badge */}
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          p.status
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                            : "bg-gray-100 text-gray-400 border border-gray-200"
                        }`}
                      >
                        {p.status ? "Active" : "Inactive"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setEditProduct(p)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                          aria-label={`Edit ${p.product}`}
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => setDeleteProduct(p)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
                          aria-label={`Delete ${p.product}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ── FOOTER / PAGINATION ── */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            Showing{" "}
            <span className="font-medium text-gray-600">
              {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–
              {Math.min(page * PAGE_SIZE, filtered.length)}
            </span>{" "}
            of{" "}
            <span className="font-medium text-gray-600">{filtered.length}</span>{" "}
            product{filtered.length !== 1 ? "s" : ""}
            {filtered.length !== products.length && (
              <span className="text-gray-400"> (filtered from {products.length})</span>
            )}
          </p>

          <div className="flex items-center gap-1">
            {/* Previous */}
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft size={14} />
            </button>

            {/* Page numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => {
                // always show first, last, and pages near current
                return (
                  p === 1 ||
                  p === totalPages ||
                  Math.abs(p - page) <= 1
                )
              })
              .reduce<(number | "…")[]>((acc, p, i, arr) => {
                if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push("…")
                acc.push(p)
                return acc
              }, [])
              .map((p, i) =>
                p === "…" ? (
                  <span key={`ellipsis-${i}`} className="w-7 h-7 flex items-center justify-center text-xs text-gray-400">
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p as number)}
                    className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                      page === p
                        ? "bg-indigo-600 text-white border border-indigo-600"
                        : "border border-gray-200 text-gray-500 hover:bg-gray-50"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}

            {/* Next */}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* ── MODALS ── */}
      {showAdd && (
        <AddProductForm onClose={() => setShowAdd(false)} onCreated={fetchProducts} />
      )}
      {editProduct && (
        <EditProductForm
          product={editProduct}
          onClose={() => setEditProduct(null)}
          onUpdated={fetchProducts}
        />
      )}
      {deleteProduct && (
        <DeleteProductDialog
          product={deleteProduct}
          onClose={() => setDeleteProduct(null)}
          onDeleted={fetchProducts}
        />
      )}
    </div>
  )
}