import { useEffect, useState } from "react";

export default function CreatePurchaseOrderForm() {
  const [vendors, setVendors] = useState([]);
  const [vendorId, setVendorId] = useState("");
  const [products, setProducts] = useState([]);

  // 1️⃣ Load vendors
  useEffect(() => {
    fetch("http://127.0.0.1:8000/vendors/")
      .then(res => res.json())
      .then(data => setVendors(data));
  }, []);

  // 2️⃣ Load products when vendor changes ✅
  useEffect(() => {
    if (!vendorId) {
      setProducts([]);
      return;
    }

    fetch(`http://127.0.0.1:8000/products/by-vendor/${vendorId}`)
      .then(res => res.json())
      .then(data => {
        console.log("Vendor Products:", data);
        setProducts(data);
      })
      .catch(err => {
        console.error(err);
        setProducts([]);
      });
  }, [vendorId]);

  return (
    <div>
      {/* ================= VENDOR ================= */}
      <label>Vendor Name</label>
      <select
        value={vendorId}
        onChange={(e) => setVendorId(e.target.value)}
      >
        <option value="">Select Vendor</option>
        {vendors.map(v => (
          <option key={v.id} value={v.id}>
            {v.name}
          </option>
        ))}
      </select>

      {/* ================= PRODUCTS ================= */}
      <h3>Purchase Details</h3>

      {products.length === 0 ? (
        <p style={{ color: "gray" }}>
          Select a vendor to load products
        </p>
      ) : (
        <table border="1" width="100%">
          <thead>
            <tr>
              <th>Product</th>
              <th>Code</th>
              <th>Purchase Price</th>
              <th>GST%</th>
              <th>Qty</th>
              <th>UOM</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.product}</td>
                <td>{p.code}</td>
                <td>{p.purchase_price}</td>
                <td>{p.gst}%</td>

                <td>
                  <input
                    type="number"
                    min="0"
                    defaultValue={0}
                    style={{ width: "70px" }}
                  />
                </td>

                <td>
                  <select>
                    <option value="PCS">PCS</option>
                    <option value="BOX">BOX</option>
                  </select>
                </td>

                <td>₹0.00</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
