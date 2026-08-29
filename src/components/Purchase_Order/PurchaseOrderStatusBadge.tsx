interface Props {
    status: string
  }
  
  export default function PurchaseOrderStatusBadge({ status }: Props) {
    const map: Record<string, string> = {
      CREATED: "bg-yellow-100 text-yellow-700",
      APPROVED: "bg-blue-100 text-blue-700",
      RECEIVED: "bg-green-100 text-green-700",
      CANCELLED: "bg-red-100 text-red-700",
    }
  
    return (
      <span className={`px-2 py-1 rounded text-xs font-semibold ${map[status]}`}>
        {status}
      </span>
    )
  }
  