"use client"

import { Eye, Pencil, Trash2 } from "lucide-react"

interface Order {
  id: number
  customer_name: string
  order_date: string
  total_amount: number
}

interface Props {
  orders: Order[]
  onView: (id: number) => void
  onEdit: (id: number) => void
  onDelete: (id: number) => void
}

const formatDate = (value: string) => {
  if (!value) return "-"
  const d = new Date(value)
  return isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-IN")
}

export default function OrdersTable({
  orders,
  onView,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-indigo-600 text-white">
          <tr>
            <th className="text-left px-6 py-4">Order ID</th>
            <th className="text-left px-6 py-4">Customer</th>
            <th className="text-left px-6 py-4">Date</th>
            <th className="text-right px-6 py-4">Amount</th>
            <th className="text-center px-6 py-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b hover:bg-gray-50">
              <td className="px-6 py-4 font-medium">#{o.id}</td>
              <td className="px-6 py-4">{o.customer_name}</td>
              <td className="px-6 py-4">{formatDate(o.order_date)}</td>
              <td className="px-6 py-4 text-right font-semibold">
                ₹{o.total_amount}
              </td>
              <td className="px-6 py-4">
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => onView(o.id)}
                    className="text-indigo-600 hover:underline"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onEdit(o.id)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(o.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {orders.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center py-6 text-gray-500">
                No orders found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
