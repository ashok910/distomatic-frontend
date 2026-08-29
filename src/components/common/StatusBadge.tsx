import React from "react";

type StatusType =
  | "DRAFT"
  | "RELEASED"
  | "APPROVED"
  | "STOCK RECEIVED"
  | "PAID"
  | "CLOSED"
  | string; // fallback for future statuses

interface StatusBadgeProps {
  status: StatusType;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const normalizedStatus = status?.toUpperCase();

  const getStatusColor = (): string => {
    switch (normalizedStatus) {
      case "DRAFT":
        return "bg-gray-100 text-gray-700";

      case "RELEASED":
        return "bg-blue-100 text-blue-700";

      case "APPROVED":
        return "bg-indigo-100 text-indigo-700";

      case "STOCK RECEIVED":
        return "bg-purple-100 text-purple-700";

      case "PAID":
        return "bg-green-100 text-green-700";

      case "CLOSED":
        return "bg-emerald-100 text-emerald-700";
        

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <span
      className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor()}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
