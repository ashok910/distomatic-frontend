import { OrderStatus } from "@/types/order"

interface Props {
  status: OrderStatus
}

export default function OrderStatusBadge({ status }: Props) {
  const statusConfig: Record<OrderStatus, string> = {
    DRAFT: "bg-gray-500",
    RELEASED: "bg-blue-500",
    APPROVED: "bg-green-600",
    REJECTED: "bg-red-600",
    STOCK_RECEIVED: "bg-purple-600",
    PAID: "bg-emerald-700",
    CLOSED: "bg-black",
  }

  return (
    <span
      className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${
        statusConfig[status]
      }`}
    >
      {status}
    </span>
  )
}
