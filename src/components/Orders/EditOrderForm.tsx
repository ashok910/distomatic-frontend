// import { useState } from "react"
// import { api } from "../../lib/api"

// export default function EditOrderForm({ order, onClose, onUpdated }: any) {
//   const [items, setItems] = useState(order.items)

//   const submit = async () => {
//     await api.put(`/orders/${order.id}`, {
//       customer_id: order.customer_id,
//       items: items.map((i: any) => ({
//         product_id: i.product_id,
//         quantity: i.quantity,
//       })),
//     })
//     onUpdated()
//     onClose()
//   }

//   return (
//     <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
//       <div className="bg-white p-6 w-[500px] rounded">
//         <h2 className="text-xl font-bold mb-3">Edit Order #{order.id}</h2>

//         {items.map((i: any, idx: number) => (
//           <input
//             key={idx}
//             value={i.quantity}
//             onChange={(e) => {
//               const x = [...items]
//               x[idx].quantity = Number(e.target.value)
//               setItems(x)
//             }}
//             className="border p-2 w-full mb-2"
//           />
//         ))}

//         <div className="flex justify-end gap-3">
//           <button onClick={onClose}>Cancel</button>
//           <button onClick={submit} className="bg-indigo-600 text-white px-4 py-2 rounded">
//             Update
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }





"use client"

import { useEffect, useState } from "react"
import { api } from "../../lib/api"

interface Props {
  orderId: number
  onClose: () => void
  onUpdated: () => void
}

export default function EditOrderForm({ orderId, onClose, onUpdated }: Props) {
  const [order, setOrder] = useState<any>(null)

  useEffect(() => {
    api.get(`/orders/${orderId}`).then(r => setOrder(r.data))
  }, [orderId])

  const save = async () => {
    await api.put(`/orders/${orderId}`, {
      items: order.items.map((i: any) => ({
        product_id: i.product_id,
        quantity: i.quantity,
      })),
    })
    onUpdated()
    onClose()
  }

  if (!order) return null

  return (
    <div className="modal">
      <h2>Edit Order #{order.id}</h2>

      <label>Customer</label>
      <input value={order.customer_name} disabled />

      {order.items.map((i: any, idx: number) => (
        <div key={idx}>
          <label>Product</label>
          <input value={i.product_name} disabled />

          <label>Quantity</label>
          <input
            type="number"
            value={i.quantity}
            onChange={e => {
              const copy = { ...order }
              copy.items[idx].quantity = Number(e.target.value)
              setOrder(copy)
            }}
          />
        </div>
      ))}

      <button onClick={save}>Update Order</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  )
}
