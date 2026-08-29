// // // // "use client"

// // // // import { useEffect, useState } from "react"
// // // // import { useNavigate, useParams } from "react-router-dom"
// // // // import { api } from "../lib/api"
// // // // import toast from "react-hot-toast"

// // // // interface OrderItem {
// // // //   product_id: number
// // // //   product_name?: string
// // // //   quantity: number
// // // //   price: number
// // // // }

// // // // interface Order {
// // // //   id: number
// // // //   customer_id: number
// // // //   customer_name?: string
// // // //   order_date?: string
// // // //   discount_amount: number
// // // //   status: string
// // // //   items: OrderItem[]
// // // // }

// // // // export default function OrderEditPage() {
// // // //   const { id } = useParams()
// // // //   const navigate = useNavigate()

// // // //   const [order, setOrder] = useState<Order | null>(null)
// // // //   const [loading, setLoading] = useState(true)
// // // //   const [saving, setSaving] = useState(false)

// // // //   useEffect(() => {
// // // //     loadOrder()
// // // //   }, [id])

// // // //   const loadOrder = async () => {
// // // //     try {
// // // //       const res = await api.get(`/orders/${id}`)
// // // //       setOrder(res.data)
// // // //     } catch {
// // // //       toast.error("Failed to load order")
// // // //     } finally {
// // // //       setLoading(false)
// // // //     }
// // // //   }

// // // //   const handleItemChange = (
// // // //     index: number,
// // // //     field: string,
// // // //     value: any
// // // //   ) => {
// // // //     if (!order) return

// // // //     const updated = [...order.items]
// // // //     updated[index] = {
// // // //       ...updated[index],
// // // //       [field]: value,
// // // //     }

// // // //     setOrder({ ...order, items: updated })
// // // //   }

// // // //   const handleSave = async () => {
// // // //     if (!order) return

// // // //     try {
// // // //       setSaving(true)

// // // //       await api.put(`/orders/${id}`, {
// // // //         customer_id: order.customer_id,
// // // //         order_date: order.order_date,
// // // //         discount_amount: order.discount_amount,
// // // //         items: order.items.map((i) => ({
// // // //           product_id: i.product_id,
// // // //           box_qty: 0,
// // // //           pcs_qty: i.quantity,
// // // //           pcs_per_box: 1,
// // // //           price: i.price,
// // // //           discount_percent: 0,
// // // //           cgst_percent: 9,
// // // //           sgst_percent: 9,
// // // //         })),
// // // //       })

// // // //       toast.success("Order updated successfully")

// // // //       navigate(`/orders/${id}`)
// // // //     } catch (err: any) {
// // // //       toast.error(err?.response?.data?.detail || "Update failed")
// // // //     } finally {
// // // //       setSaving(false)
// // // //     }
// // // //   }

// // // //   if (loading) return <div className="p-6">Loading...</div>
// // // //   if (!order) return <div className="p-6">Order not found</div>

// // // //   if (order.status !== "DRAFT" && order.status !== "REJECTED") {
// // // //     return (
// // // //       <div className="p-6 text-red-600">
// // // //         Only DRAFT or REJECTED orders can be edited
// // // //       </div>
// // // //     )
// // // //   }

// // // //   return (
// // // //     <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

// // // //       <h1 className="text-2xl font-bold">
// // // //         Edit Sales Order #{order.id}
// // // //       </h1>

// // // //       <div className="bg-white p-6 rounded-2xl shadow space-y-4">

// // // //         <div>
// // // //           <label className="block text-sm font-medium">
// // // //             Discount Amount
// // // //           </label>
// // // //           <input
// // // //             type="number"
// // // //             value={order.discount_amount}
// // // //             onChange={(e) =>
// // // //               setOrder({
// // // //                 ...order,
// // // //                 discount_amount: Number(e.target.value),
// // // //               })
// // // //             }
// // // //             className="mt-1 w-full border rounded p-2"
// // // //           />
// // // //         </div>

// // // //         <div className="space-y-4">
// // // //           {order.items.map((item, index) => (
// // // //             <div
// // // //               key={index}
// // // //               className="grid grid-cols-3 gap-4"
// // // //             >
// // // //               <div>
// // // //                 <label className="text-sm">Product</label>
// // // //                 <input
// // // //                   value={item.product_name || ""}
// // // //                   disabled
// // // //                   className="w-full border rounded p-2 bg-gray-100"
// // // //                 />
// // // //               </div>

// // // //               <div>
// // // //                 <label className="text-sm">Quantity</label>
// // // //                 <input
// // // //                   type="number"
// // // //                   value={item.quantity}
// // // //                   onChange={(e) =>
// // // //                     handleItemChange(
// // // //                       index,
// // // //                       "quantity",
// // // //                       Number(e.target.value)
// // // //                     )
// // // //                   }
// // // //                   className="w-full border rounded p-2"
// // // //                 />
// // // //               </div>

// // // //               <div>
// // // //                 <label className="text-sm">Price</label>
// // // //                 <input
// // // //                   type="number"
// // // //                   value={item.price}
// // // //                   onChange={(e) =>
// // // //                     handleItemChange(
// // // //                       index,
// // // //                       "price",
// // // //                       Number(e.target.value)
// // // //                     )
// // // //                   }
// // // //                   className="w-full border rounded p-2"
// // // //                 />
// // // //               </div>
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //         <div className="flex gap-4 pt-4">
// // // //           <button
// // // //             onClick={handleSave}
// // // //             disabled={saving}
// // // //             className="px-6 py-2 bg-indigo-600 text-white rounded"
// // // //           >
// // // //             {saving ? "Saving..." : "Save Changes"}
// // // //           </button>

// // // //           <button
// // // //             onClick={() => navigate(`/orders/${id}`)}
// // // //             className="px-6 py-2 bg-gray-300 rounded"
// // // //           >
// // // //             Cancel
// // // //           </button>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   )
// // // // }







"use client"

import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { api } from "../lib/api"
import toast from "react-hot-toast"

/* ================= TYPES ================= */

interface Product {
  id: number
  product: string
  selling_price: number
}

interface Customer {
  id: number
  name: string
  phone?: string
  email?: string
  gst_no?: string
  address?: string
  city?: string
  pincode?: string
  credit_limit?: number
  outstanding_amount?: number
}

interface OrderItem {
  product_id: number | ""
  product_name?: string
  box_qty: number
  pcs_qty: number
  pcs_per_box: number
  quantity: number
  discount_percent: number
  price: number
}

interface Order {
  id: number
  customer_id: number
  customer_name: string
  order_date: string
  status: string
  items: OrderItem[]
  vendor_po_no?: string
  vendor_po_date?: string
  customer_po_no?: string
  discount_amount?: number
  payment_term_id?: number
}

/* ================= PAGE ================= */

export default function OrderEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [order, setOrder] = useState<Order | null>(null)
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const isEditable = order?.status === "DRAFT"

  /* ================= LOAD ================= */

  useEffect(() => {
    loadData()
  }, [id])

  const loadData = async () => {
    try {
      const orderRes = await api.get(`/orders/${id}`)
      setOrder(orderRes.data)

      const customerRes = await api.get(`/customers/${orderRes.data.customer_id}`)
      setCustomer(customerRes.data)

      const productRes = await api.get("/products/")
      setProducts(productRes.data)

    } catch {
      toast.error("Failed to load data")
    } finally {
      setLoading(false)
    }
  }

  /* ================= HELPERS ================= */

  const calcQty = (i: OrderItem) =>
    i.box_qty * i.pcs_per_box + i.pcs_qty

  const updateItem = (index: number, field: keyof OrderItem, value: any) => {
    if (!order || !isEditable) return

    const items = [...order.items]

    if (field === "product_id") {
      const selected = products.find(p => p.id === value)

      items[index] = {
        ...items[index],
        product_id: value,
        product_name: selected?.product,
        price: selected?.selling_price || 0,
      }
    } else {
      items[index] = {
        ...items[index],
        [field]: value,
      }
    }

    items[index].quantity = calcQty(items[index])
    setOrder({ ...order, items })
    
  }
  const addItem = () => {
    if (!order || !isEditable) return
  
    setOrder({
      ...order,
      items: [
        ...order.items,
        {
          product_id: "",
          box_qty: 0,
          pcs_qty: 0,
          pcs_per_box: 1,
          quantity: 0,
          discount_percent: 0,
          price: 0,
        },
      ],
    })
  }
  /* ================= TOTAL ================= */

  const totals = () => {
    if (!order) return { subtotal: 0, discount: 0, taxable: 0, cgst: 0, sgst: 0, total: 0 }

    let subtotal = 0
    let discount = 0

    order.items.forEach(i => {
      const base = i.price * i.quantity
      const disc = (base * i.discount_percent) / 100
      subtotal += base
      discount += disc
    })

    const taxable = subtotal - discount
    const cgst = taxable * 0.09
    const sgst = taxable * 0.09

    return {
      subtotal,
      discount,
      taxable,
      cgst,
      sgst,
      total: taxable + cgst + sgst
    }
  }

  const t = totals()

  /* ================= SAVE ================= */

  const handleSave = async () => {
    if (!order) return

    try {
      setSaving(true)

      // await api.put(`/orders/${id}`, {
      //   items: order.items.map(i => ({
      //     product_id: i.product_id,
      //     box_qty: i.box_qty,
      //     pcs_qty: i.pcs_qty,
      //     pcs_per_box: i.pcs_per_box,
      //     price: i.price,
      //     discount_percent: i.discount_percent,
      //     cgst_percent: 9,
      //     sgst_percent: 9,
      //   })),
      // })


      await api.put(`/orders/${id}`, {
        customer_id: order.customer_id,
        order_date: order.order_date,
      
        vendor_po_no: order.vendor_po_no || "",
        vendor_po_date: order.vendor_po_date || null,
        customer_po_no: order.customer_po_no || "",
      
        discount_amount: order.discount_amount || 0,
        status: order.status,
        payment_term_id: order.payment_term_id || null,
      
        items: order.items.map(i => ({
          product_id: i.product_id,
          box_qty: i.box_qty,
          pcs_qty: i.pcs_qty,
          pcs_per_box: i.pcs_per_box,
          price: i.price,
          discount_percent: i.discount_percent,
          cgst_percent: 9,
          sgst_percent: 9,
        })),
      })

      toast.success("Order updated")
      navigate(`/orders/${id}`)

    } catch {
      toast.error("Update failed")
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="p-6">Loading...</div>
  if (!order) return <div className="p-6">Order not found</div>

  /* ================= UI ================= */

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-6">

      {/* HEADER */}
      <div className="bg-white p-6 rounded-xl shadow flex justify-between">

        <div>
          <h2 className="text-2xl font-bold text-indigo-700">
            Edit Order #{order.id}
          </h2>
          <p className="text-sm text-gray-500">
            {new Date(order.order_date).toLocaleString()}
          </p>
        </div>

        {/* ✅ FIXED CUSTOMER PANEL */}
        {customer && (
          <div className="bg-indigo-50 p-4 rounded-xl text-sm w-80">
            <p className="font-semibold text-indigo-700 mb-2">
              Customer Details
            </p>

            <p><b>Name:</b> {customer.name}</p>
            {customer.phone && <p><b>Phone:</b> {customer.phone}</p>}
            {customer.email && <p><b>Email:</b> {customer.email}</p>}
            {customer.gst_no && <p><b>GST:</b> {customer.gst_no}</p>}

            {(customer.address || customer.city || customer.pincode) && (
              <p>
                <b>Address:</b>{" "}
                {[customer.address, customer.city, customer.pincode]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            )}

            {customer.credit_limit !== undefined && (
              <>
                <p><b>Credit Limit:</b> ₹{customer.credit_limit}</p>
                <p><b>Outstanding:</b> ₹{customer.outstanding_amount ?? 0}</p>

                {(customer.outstanding_amount ?? 0) > customer.credit_limit && (
                  <p className="text-red-600 font-semibold">
                    ⚠ Credit limit exceeded
                  </p>
                )}
              </>
            )}
          </div>
        )}

      </div>

      {/* ITEMS */}
      <div className="bg-white p-6 rounded-xl shadow space-y-4">

        {order.items.map((i, idx) => (
          <div key={idx} className="grid grid-cols-6 gap-4">

            <div className="flex flex-col">
              <label className="text-xs text-gray-500">Product</label>
              <select
                value={i.product_id}
                disabled={!isEditable}
                onChange={e => updateItem(idx, "product_id", Number(e.target.value))}
                className="border p-2 rounded"
              >
                <option value="">Select</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.product}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-xs text-gray-500">Box Qty</label>
              <input type="number" value={i.box_qty}
                disabled={!isEditable}
                onChange={e => updateItem(idx, "box_qty", Number(e.target.value))}
                className="border p-2 rounded" />
            </div>

            <div className="flex flex-col">
              <label className="text-xs text-gray-500">PCS Qty</label>
              <input type="number" value={i.pcs_qty}
                disabled={!isEditable}
                onChange={e => updateItem(idx, "pcs_qty", Number(e.target.value))}
                className="border p-2 rounded" />
            </div>

            <div className="flex flex-col">
              <label className="text-xs text-gray-500">PCS / Box</label>
              <input type="number" value={i.pcs_per_box}
                disabled={!isEditable}
                onChange={e => updateItem(idx, "pcs_per_box", Number(e.target.value))}
                className="border p-2 rounded" />
            </div>

            <div className="flex flex-col">
              <label className="text-xs text-gray-500">Discount %</label>
              <input type="number" value={i.discount_percent}
                disabled={!isEditable}
                onChange={e => updateItem(idx, "discount_percent", Number(e.target.value))}
                className="border p-2 rounded" />
            </div>

            <div className="flex flex-col">
              <label className="text-xs text-gray-500">Total Qty</label>
              <input value={i.quantity} disabled className="border p-2 bg-gray-100 rounded" />
            </div>

          </div>
        ))}
        {isEditable && (
          <button
            onClick={addItem}
            className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded"
          >
            + Add Item
          </button>
        )}
        
      </div>
      


      {/* TOTAL */}
      <div className="bg-white p-6 rounded-xl shadow text-right space-y-1">
        <p>Subtotal: ₹{t.subtotal.toFixed(2)}</p>
        <p className="text-red-600">Discount: − ₹{t.discount.toFixed(2)}</p>
        <p>Taxable Amount: ₹{t.taxable.toFixed(2)}</p>
        <p>CGST: ₹{t.cgst.toFixed(2)}</p>
        <p>SGST: ₹{t.sgst.toFixed(2)}</p>
        <p className="font-bold text-lg text-indigo-700">
          Total: ₹{t.total.toFixed(2)}
        </p>
      </div>

      {/* ACTION */}
      {isEditable && (
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-indigo-600 text-white px-6 py-2 rounded"
        >
          {saving ? "Saving..." : "Update Order"}
        </button>
      )}

    </div>
  )
}