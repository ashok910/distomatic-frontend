"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Plus, Trash2 } from "lucide-react"
import { api } from "../lib/api"

/* ================= TYPES ================= */

interface Vendor {
  id: number
  name: string
}

interface Product {
  id: number
  product: string
  code: string
  purchase_price: number
  gst: number
}

interface POItem {
  product_id: number | null
  qty: number
  price: number
  gst: number
  amount: number
}

export default function EditPurchaseOrderPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [vendors, setVendors] = useState<Vendor[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [vendorId, setVendorId] = useState<number | null>(null)
  const [items, setItems] = useState<POItem[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    loadAll()
  }, [id])

  const loadAll = async () => {
    try {
      const [poRes, vendorRes] = await Promise.all([
        api.get(`/purchase-orders/${id}`),
        api.get("/vendors/"),
      ])

      const po = poRes.data

      if (po.status !== "CREATED") {
        alert("Only CREATED Purchase Orders can be edited")
        navigate("/purchase-orders")
        return
      }

      setVendorId(po.vendor_id)
      setVendors(vendorRes.data)

      const productRes = await api.get(`/products/by-vendor/${po.vendor_id}`)
      setProducts(productRes.data)

      setItems(
        po.items.map((i: any) => ({
          product_id: i.product_id,
          qty: i.quantity,
          price: i.price,
          gst: i.gst_percent,
          amount: i.total + (i.total * i.gst_percent) / 100,
        }))
      )

    } finally {
      setLoading(false)
    }
  }

  /* ================= ITEM LOGIC ================= */

  const addItem = () => {
    setItems([...items, { product_id: null, qty: 0, price: 0, gst: 0, amount: 0 }])
  }

  const updateQty = (index: number, qty: number) => {
    const copy = [...items]
    const item = copy[index]
    const base = item.price * qty
    const gstAmount = (base * item.gst) / 100
    item.qty = qty
    item.amount = base + gstAmount
    setItems(copy)
  }

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index))
  }

  const grandTotal = items.reduce((s, i) => s + i.amount, 0)

  /* ================= SAVE ================= */

  const savePO = async () => {
    if (!vendorId) return alert("Vendor missing")

    const payload = {
      vendor_id: vendorId,
      items: items
        .filter(i => i.product_id && i.qty > 0)
        .map(i => ({
          product_id: i.product_id,
          quantity: i.qty,
          purchase_price: i.price,
          gst_percent: i.gst,
        })),
    }

    setSaving(true)
    await api.put(`/purchase-orders/${id}`, payload)
    alert("Purchase Order updated successfully")
    navigate(`/purchase-orders/${id}`)
  }

  if (loading) return <div className="p-6">Loading…</div>

  return (
    <div className="p-6 space-y-6">

      <h1 className="text-2xl font-bold">Edit Purchase Order</h1>

      <div className="bg-white p-4 rounded shadow">
        <button onClick={addItem} className="text-indigo-600 flex gap-1">
          <Plus size={16}/> Add Product
        </button>

        <table className="w-full text-sm mt-4">
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Amount</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((i, idx) => (
              <tr key={idx}>
                <td>
                  {products.find(p => p.id === i.product_id)?.product || "-"}
                </td>
                <td>
                  <input
                    type="number"
                    value={i.qty}
                    onChange={e => updateQty(idx, Number(e.target.value))}
                  />
                </td>
                <td>₹{i.amount.toFixed(2)}</td>
                <td>
                  <button onClick={() => removeItem(idx)}>
                    <Trash2 size={16}/>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-right font-bold">
        Grand Total: ₹{grandTotal.toFixed(2)}
      </div>

      <button
        onClick={savePO}
        disabled={saving}
        className="bg-green-600 text-white px-6 py-2 rounded"
      >
        {saving ? "Saving..." : "SAVE CHANGES"}
      </button>

    </div>
  )
}
