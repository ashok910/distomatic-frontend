"use client"

import { Trash2 } from "lucide-react"
import { api } from "../../lib/api"

interface Props {
  pir: any
  onClose: () => void
  onDeleted: () => void
}

export default function DeletePIRDialog({
  pir,
  onClose,
  onDeleted
}: Props) {

  // =====================================================
  // DELETE PIR (SOFT DELETE)
  // =====================================================

  const handleDelete = async () => {

    try {

      await api.delete(`/pir/${pir.id}`)

      onDeleted()

      onClose()

    } catch (error) {

      console.error(error)

      alert("Failed to delete PIR")
    }
  }

  // =====================================================
  // UI
  // =====================================================

  return (

    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="bg-red-600 px-6 py-5 text-white flex items-center gap-4">

          <div className="bg-white/20 p-3 rounded-full">

            <Trash2 size={26} />

          </div>

          <div>

            <h2 className="text-xl font-bold">
              Delete PIR
            </h2>

            <p className="text-sm text-red-100">
              Procurement Information Record
            </p>

          </div>

        </div>

        {/* ================================================= */}
        {/* BODY */}
        {/* ================================================= */}

        <div className="p-6 space-y-5">

          <div className="space-y-2">

            <p className="text-gray-700">
              Are you sure you want to delete this PIR?
            </p>

            <div className="bg-gray-100 border rounded-xl p-4 space-y-2">

              <div>

                <p className="text-xs text-gray-500">
                  PIR Code
                </p>

                <p className="font-semibold">
                  {pir.pir_code}
                </p>

              </div>

              <div>

                <p className="text-xs text-gray-500">
                  Product
                </p>

                <p className="font-semibold">
                  {pir.product?.product}
                </p>

              </div>

              <div>

                <p className="text-xs text-gray-500">
                  Vendor
                </p>

                <p className="font-semibold">
                  {pir.vendor?.name}
                </p>

              </div>

            </div>

          </div>

          {/* ================================================= */}
          {/* ERP INFO */}
          {/* ================================================= */}

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800">

            This is a soft delete.
            The PIR will be hidden from the system,
            but procurement history will remain محفوظ for ERP audit purposes.

          </div>

          {/* ================================================= */}
          {/* ACTIONS */}
          {/* ================================================= */}

          <div className="flex justify-end gap-4 pt-2">

            <button
              onClick={onClose}
              className="border border-gray-300 hover:bg-gray-50 px-5 py-2 rounded-xl font-medium"
            >
              Cancel
            </button>

            <button
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl font-medium"
            >
              Delete PIR
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}