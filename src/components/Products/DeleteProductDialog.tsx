import { api } from "../../lib/api"

export default function DeleteProductDialog({ product, onClose, onDeleted }: any) {
  const handleDelete = async () => {
    await api.delete(`/products/${product.id}`)
    onDeleted()
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-6 rounded space-y-4">
        <h3 className="text-lg font-bold">
          Delete {product.product}?
        </h3>

        <div className="flex justify-end gap-3">
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
