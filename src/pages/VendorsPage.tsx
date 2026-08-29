"use client"

import { useEffect, useState } from "react"
import { api } from "../lib/api"

/* ================= TYPES ================= */

interface StockItem {
  product_id: number
  product: string
  quantity: number
  status: "OK" | "LOW" | "OUT"
}

/* ================= PAGE ================= */

export default function StockPage() {
  const [stock, setStock] = useState<StockItem[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)

  /* ================= LOAD STOCK ================= */

  useEffect(() => {
    loadStock()
  }, [])

  const loadStock = async () => {
    try {
      setLoading(true)
      const res = await api.get("/stock/")
      setStock(res.data)
    } catch (err) {
      alert("Failed to load stock")
    } finally {
      setLoading(false)
    }
  }

  /* ================= DERIVED DATA ================= */

  const filteredStock = stock.filter(s =>
    s.product.toLowerCase().includes(search.toLowerCase())
  )

  const totalProducts = stock.length
  const lowStock = stock.filter(s => s.status === "LOW").length
  const healthyStock = stock.filter(s => s.status === "OK").length

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      OK: "bg-green-100 text-green-700",
      LOW: "bg-yellow-100 text-yellow-700",
      OUT: "bg-red-100 text-red-700",
    }

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${map[status]}`}>
        {status}
      </span>
    )
  }

  /* ================= UI ================= */

  if (loading) return <div className="p-6">Loading stock…</div>

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Stock Management</h1>

        <input
          placeholder="Search products..."
          className="border px-4 py-2 rounded w-64"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500 text-sm">Total Products</p>
          <p className="text-3xl font-bold">{totalProducts}</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500 text-sm">Low Stock Items</p>
          <p className="text-3xl font-bold text-yellow-600">{lowStock}</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500 text-sm">Healthy Stock</p>
          <p className="text-3xl font-bold text-green-600">{healthyStock}</p>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">Product Name</th>
              <th className="p-3 text-center">Available Quantity</th>
              <th className="p-3 text-center">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredStock.map(item => (
              <tr key={item.product_id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">{item.product}</td>
                <td className="p-3 text-center">{item.quantity}</td>
                <td className="p-3 text-center">{statusBadge(item.status)}</td>
              </tr>
            ))}

            {filteredStock.length === 0 && (
              <tr>
                <td colSpan={3} className="p-6 text-center text-gray-500">
                  No stock items found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  )
}
