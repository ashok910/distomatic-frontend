// import { useEffect, useState } from "react"
// import { api } from "../../lib/api"

// export default function CreateOrderForm({ onClose, onCreated }: any) {
//   const [customers, setCustomers] = useState<any[]>([])
//   const [products, setProducts] = useState<any[]>([])
//   const [customerId, setCustomerId] = useState("")
//   const [items, setItems] = useState([{ product_id: "", quantity: "" }])

//   useEffect(() => {
//     api.get("/customers/").then((r) => setCustomers(r.data))
//     api.get("/products/").then((r) => setProducts(r.data))
//   }, [])

//   const submit = async () => {
//     await api.post("/orders/", {
//       customer_id: Number(customerId),
//       items: items.map((i) => ({
//         product_id: Number(i.product_id),
//         quantity: Number(i.quantity),
//       })),
//     })
//     onCreated()
//     onClose()
//   }

//   return (
//     <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
//       <div className="bg-white p-6 w-[500px] rounded">
//         <h2 className="text-xl font-bold mb-4">Create Order</h2>

//         <select
//           value={customerId}
//           onChange={(e) => setCustomerId(e.target.value)}
//           className="border p-2 w-full mb-3"
//         >
//           <option value="">Select Customer</option>
//           {customers.map((c) => (
//             <option key={c.id} value={c.id}>{c.name}</option>
//           ))}
//         </select>

//         {items.map((i, idx) => (
//           <div key={idx} className="flex gap-2 mb-2">
//             <select
//               value={i.product_id}
//               onChange={(e) => {
//                 const x = [...items]
//                 x[idx].product_id = e.target.value
//                 setItems(x)
//               }}
//               className="border p-2 flex-1"
//             >
//               <option value="">Product</option>
//               {products.map((p) => (
//                 <option key={p.id} value={p.id}>{p.product}</option>
//               ))}
//             </select>

//             <input
//               placeholder="Qty"
//               value={i.quantity}
//               onChange={(e) => {
//                 const x = [...items]
//                 x[idx].quantity = e.target.value
//                 setItems(x)
//               }}
//               className="border p-2 w-24"
//             />
//           </div>
//         ))}

//         <div className="flex justify-end gap-3 mt-4">
//           <button onClick={onClose}>Cancel</button>
//           <button onClick={submit} className="bg-indigo-600 text-white px-4 py-2 rounded">
//             Create
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }







"use client"

import { useEffect, useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { api } from "../../lib/api"
interface Props {
  onClose: () => void
  onCreated: () => void
}

interface Product {
  id: number
  product: string
  selling_price: number
  gst: number
}

interface Customer {
  id: number
  name: string
}

export default function CreateOrderForm({ onClose, onCreated }: Props) {
  const [products, setProducts] = useState<Product[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [customerId, setCustomerId] = useState("")
  const [items, setItems] = useState([{ product_id: "", quantity: "" }])

  useEffect(() => {
    api.get("/products/").then(r => setProducts(r.data))
    api.get("/customers/").then(r => setCustomers(r.data))
  }, [])

  const addItem = () => setItems([...items, { product_id: "", quantity: "" }])
  const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i))

  const submit = async () => {
    await api.post("/orders/", {
      customer_id: Number(customerId),
      items: items.map(i => ({
        product_id: Number(i.product_id),
        quantity: Number(i.quantity),
      })),
    })
    onCreated()
    onClose()
  }

  return (
    <div className="modal">
      <h2>Create Order</h2>

      <label>Customer</label>
      <select value={customerId} onChange={e => setCustomerId(e.target.value)}>
        <option value="">Select</option>
        {customers.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <label>Products</label>
      {items.map((item, idx) => (
        <div key={idx} className="flex gap-2">
          <select
            value={item.product_id}
            onChange={e => {
              const copy = [...items]
              copy[idx].product_id = e.target.value
              setItems(copy)
            }}
          >
            <option value="">Select product</option>
            {products.map(p => (
              <option key={p.id} value={p.id}>
                {p.product} – ₹{p.selling_price}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Qty"
            value={item.quantity}
            onChange={e => {
              const copy = [...items]
              copy[idx].quantity = e.target.value
              setItems(copy)
            }}
          />

          {items.length > 1 && (
            <Trash2 onClick={() => removeItem(idx)} />
          )}
        </div>
      ))}

      <button onClick={addItem}><Plus /> Add Product</button>

      <div className="flex gap-3">
        <button onClick={onClose}>Cancel</button>
        <button onClick={submit}>Create Order</button>
      </div>
    </div>
  )
}





// above is stable 



// "use client"

// import { useEffect, useState } from "react"
// import { Plus, Trash2 } from "lucide-react"
// import { api } from "../../lib/api"
// interface Props {
//   onClose: () => void
//   onCreated: () => void
// }

// interface Product {
//   id: number
//   product: string
//   selling_price: number
//   gst: number
// }

// interface Customer {
//   id: number
//   name: string
//   status: string
// }

// export default function CreateOrderForm({ onClose, onCreated }: Props) {
//   const [products, setProducts] = useState<Product[]>([])
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [customerId, setCustomerId] = useState("")
//   const [items, setItems] = useState([{ product_id: "", quantity: "" }])

//   useEffect(() => {
//     api.get("/products/").then(r => setProducts(r.data))
//     api.get("/customers/").then(r => setCustomers(r.data))
//   }, [])

//   const addItem = () => setItems([...items, { product_id: "", quantity: "" }])
//   const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i))

//   const submit = async () => {
//     await api.post("/orders/", {
//       customer_id: Number(customerId),
//       items: items.map(i => ({
//         product_id: Number(i.product_id),
//         quantity: Number(i.quantity),
//       })),
//     })
//     onCreated()
//     onClose()
//   }

//   return (
//     <div className="modal">
//       <h2>Create Order</h2>

//       <label>Customer</label>
//       <select value={customerId} onChange={e => setCustomerId(e.target.value)}>
//         <option value="">Select</option>
//         {customers.map(c => (
//           // <option key={c.id} value={c.id}>{c.name}</option>
//           <option key={c.id} value={c.id} disabled={c.status !== "APPROVED"}>c.name} ({c.status}) </option>
//         ))}
//       </select>

//       <label>Products</label>
//       {items.map((item, idx) => (
//         <div key={idx} className="flex gap-2">
//           <select
//             value={item.product_id}
//             onChange={e => {
//               const copy = [...items]
//               copy[idx].product_id = e.target.value
//               setItems(copy)
//             }}
//           >
//             <option value="">Select product</option>
//             {products.map(p => (
//               <option key={p.id} value={p.id}>
//                 {p.product} – ₹{p.selling_price}
//               </option>
//             ))}
//           </select>

//           <input
//             type="number"
//             placeholder="Qty"
//             value={item.quantity}
//             onChange={e => {
//               const copy = [...items]
//               copy[idx].quantity = e.target.value
//               setItems(copy)
//             }}
//           />

//           {items.length > 1 && (
//             <Trash2 onClick={() => removeItem(idx)} />
//           )}
//         </div>
//       ))}

//       <button onClick={addItem}><Plus /> Add Product</button>

//       <div className="flex gap-3">
//         <button onClick={onClose}>Cancel</button>
//         <button onClick={submit}>Create Order</button>
//       </div>
//     </div>
//   )
// }



