// import { useEffect, useState } from "react"
// import { api } from "../../lib/api"

// export default function ViewOrderModal({ orderId, onClose }: any) {
//   const [order, setOrder] = useState<any>(null)

//   useEffect(() => {
//     api.get(`/orders/${orderId}`).then((r) => setOrder(r.data))
//   }, [orderId])

//   if (!order) return null

//   return (
//     <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
//       <div className="bg-white p-6 w-[600px] rounded">
//         <h2 className="text-xl font-bold mb-3">Order #{order.id}</h2>

//         <p><b>Customer:</b> {order.customer_name}</p>

//         <table className="w-full mt-3">
//           <thead>
//             <tr>
//               <th>Product</th><th>Qty</th><th>Total</th>
//             </tr>
//           </thead>
//           <tbody>
//             {order.items.map((i: any) => (
//               <tr key={i.id}>
//                 <td>{i.product_name}</td>
//                 <td>{i.quantity}</td>
//                 <td>₹{i.total}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         <div className="text-right mt-3 font-bold">
//           Total: ₹{order.total_amount}
//         </div>

//         <button onClick={onClose} className="mt-4">Close</button>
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
}

export default function ViewOrderModal({ orderId, onClose }: Props) {
  const [order, setOrder] = useState<any>(null)

  useEffect(() => {
    api.get(`/orders/${orderId}`).then(r => setOrder(r.data))
  }, [orderId])

  if (!order) return null

  return (
    <div className="modal">
      <h2>Order #{order.id}</h2>

      <p><b>Customer:</b> {order.customer_name}</p>
      <p><b>Date:</b> {new Date(order.order_date).toLocaleString()}</p>

      <table>
        <thead>
          <tr>
            <th>Product</th><th>Qty</th><th>Price</th><th>Total</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((i: any, idx: number) => (
            <tr key={idx}>
              <td>{i.product_name}</td>
              <td>{i.quantity}</td>
              <td>₹{i.price}</td>
              <td>₹{i.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p><b>Subtotal:</b> ₹{order.subtotal}</p>
      <p><b>CGST:</b> ₹{order.cgst}</p>
      <p><b>SGST:</b> ₹{order.sgst}</p>
      <h3>Total: ₹{order.total_amount}</h3>

      <button onClick={onClose}>Close</button>
    </div>
  )
}
