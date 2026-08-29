import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";

const PurchaseInvoiceListScreen: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get("/purchase-invoice/");
      const invoices = res.data.data || [];

      const formatted = invoices.map((inv: any) => ({
        id: inv.id,
        row: [
          inv.invoice_date?.slice(0, 10) || "-",
          `PI-${inv.id}`,
          inv.vendor_name || "-",
          inv.final_amount || 0,
          inv.status || "-"
        ]
      }));

      setData(formatted);
    } catch (err) {
      console.error("Error loading purchase invoices", err);
    }
  };

  return (
    <div style={styles.wrapper}>

      {/* TOP BAR */}
      <div style={styles.topBar}>
        <button style={styles.filterBtn}>Filter</button>

        <input placeholder="Search" style={styles.search} />

        <div style={styles.actions}>
          <button
            style={styles.createBtn}
            onClick={() => navigate("/purchase-invoices/create")}
          >
            Create Purchase Invoice
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div style={styles.card}>
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                {columns.map((col, i) => (
                  <th
                    key={col}
                    style={{
                      ...styles.th,
                      ...(i === 0 ? styles.stickyCol : {}),
                      ...(col === "Actions" ? styles.rightStickyHeader : {})
                    }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr
                  key={item.id}
                  style={styles.row}
                  onClick={() => navigate(`/purchase-invoices/${item.id}`)}
                >
                  {item.row.map((cell: any, j: number) => (
                    <td
                      key={j}
                      style={{
                        ...styles.td,
                        ...(j === 0 ? styles.stickyColBody : {})
                      }}
                    >
                      {cell}
                    </td>
                  ))}

                  {/* ACTIONS */}
                  <td
                    style={styles.rightStickyBody}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div style={styles.actionWrap}>
                      <button
                        style={styles.link}
                        onClick={() => navigate(`/purchase-invoices/${item.id}`)}
                      >
                        View
                      </button>

                      <button
                        style={styles.link}
                        onClick={() =>
                          navigate(`/purchase-invoices/${item.id}/edit`)
                        }
                      >
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {/* TOTAL ROW */}
              <tr style={styles.totalRow}>
                <td style={styles.stickyColBody}>Total</td>
                {Array(columns.length - 2)
                  .fill("")
                  .map((_, i) => (
                    <td key={i}></td>
                  ))}
                <td style={styles.rightStickyBody}></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={styles.footer}>
          <div>{data.length} records</div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseInvoiceListScreen;


/* ───────── COLUMNS ───────── */
const columns = [
  "Invoice Date",
  "Invoice No",
  "Vendor Name",
  "Amount",
  "Status",
  "Actions"
];


/* ───────── STYLES ───────── */
const styles: { [key: string]: React.CSSProperties } = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    background: "#f9fafb"
  },

  topBar: {
    display: "flex",
    gap: "12px",
    marginBottom: "16px",
    padding: "12px",
    background: "#fff",
    borderRadius: "10px",
    border: "1px solid #eee"
  },

  filterBtn: {
    background: "#4F46E5",
    color: "#fff",
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px"
  },

  search: {
    flex: 1,
    padding: "10px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px"
  },

  actions: { display: "flex", gap: "10px" },

  createBtn: {
    background: "#4F46E5",
    color: "#fff",
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  card: {
    background: "#fff",
    borderRadius: "12px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    height: "100%"
  },

  tableWrapper: { flex: 1, overflow: "auto" },

  table: { minWidth: "900px", width: "100%", borderCollapse: "collapse" },

  th: {
    position: "sticky",
    top: 0,
    background: "#4F46E5",
    color: "#fff",
    padding: "12px 18px"
  },

  td: {
    padding: "12px 16px",
    borderBottom: "1px solid #eee"
  },

  row: { cursor: "pointer" },

  stickyCol: {
    position: "sticky",
    left: 0,
    zIndex: 3,
    background: "#4F46E5"
  },

  stickyColBody: {
    position: "sticky",
    left: 0,
    background: "#fff"
  },

  rightStickyHeader: {
    position: "sticky",
    right: 0,
    background: "#4F46E5"
  },

  rightStickyBody: {
    position: "sticky",
    right: 0,
    background: "#fff"
  },

  actionWrap: {
    display: "flex",
    gap: "10px",
    justifyContent: "center"
  },

  link: {
    color: "#4F46E5",
    background: "none",
    border: "none",
    cursor: "pointer"
  },

  totalRow: {
    background: "#EEF2FF",
    fontWeight: "bold"
  },

  footer: {
    padding: "12px",
    display: "flex",
    justifyContent: "space-between"
  }
};