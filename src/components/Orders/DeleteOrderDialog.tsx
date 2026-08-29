// import { api } from "../../lib/api"

// export default function DeleteOrderDialog({ order, onClose, onDeleted }: any) {
//   const remove = async () => {
//     await api.delete(`/orders/${order.id}`)
//     onDeleted()
//     onClose()
//   }

//   return (
//     <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
//       <div className="bg-white p-6 rounded">
//         <h2 className="text-lg font-bold">
//           Delete Order #{order.id}?
//         </h2>

//         <div className="flex gap-4 mt-4 justify-end">
//           <button onClick={onClose}>Cancel</button>
//           <button onClick={remove} className="bg-red-600 text-white px-4 py-2 rounded">
//             Delete
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }





"use client"

import { api } from "../../lib/api"

interface Props {
  orderId: number
  onClose: () => void
  onDeleted: () => void
}

export default function DeleteOrderDialog({ orderId, onClose, onDeleted }: Props) {
  const remove = async () => {
    await api.delete(`/orders/${orderId}`)
    onDeleted()
    onClose()
  }

  return (
    <div className="modal">
      <h3>Cancel Order?</h3>
      <p>This action cannot be undone.</p>

      <button onClick={remove} className="bg-red-600 text-white">
        Cancel Order
      </button>
      <button onClick={onClose}>Back</button>
    </div>
  )
}
