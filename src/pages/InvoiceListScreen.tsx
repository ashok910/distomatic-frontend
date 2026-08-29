// // // version 1 


// // import React, { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { api } from "../lib/api";

// // const InvoiceListScreen: React.FC = () => {
// //   const navigate = useNavigate();
// //   const [data, setData] = useState<any[]>([]);

// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try
// //         const [invRes, custRes] = await Promise.all([
// //           api.get("/invoice/"),
// //           api.get("/customers/")
// //         ]);

// //         const invoices = invRes.data.data || [];
// //         const customers = custRes.data?.data || custRes.data || [];

// //         const formatted = invoices.map((inv: any) => {
// //           const customer =
// //             customers.find((c: any) => c.id === inv.customer_id) || {};

// //           return {
// //             id: inv.id,
// //             row: [
// //               inv.invoice_date?.slice(0, 10) || "-",
// //               `INV-${inv.id}`,
// //               "-",
// //               customer.beat_name || "-",
// //               customer.name || `Customer-${inv.customer_id || "N/A"}`,
// //               customer.short_name || "-",
// //               customer.id || "-",
// //               inv.final_amount || 0,
// //               "0","0","0",
// //               inv.final_amount || 0,
// //               "0","-",
// //               inv.status || "-",
// //               "Yes",
// //               inv.invoice_date?.slice(0, 10) || "-",
// //               "Done","Done","-","0","-"
// //             ]
// //           };
// //         });

// //         setData(formatted);
// //       } catch (err) {
// //         console.error("Error loading invoices", err);
// //       }
// //     };

// //     fetchData();
// //   }, []);

// //   return (
// //     <div style={styles.wrapper}>
      
// //       {/* TOP BAR */}
// //       <div style={styles.topBar}>
// //         <button style={styles.filterBtn}>Filter</button>
// //         <input placeholder="Search" style={styles.search} />

// //         <div style={styles.actions}>
// //           <button
// //             style={styles.createBtn}
// //             onClick={() => navigate("/invoices/new")}
// //           >
// //             Create Invoice
// //           </button>
// //         </div>
// //       </div>

// //       {/* TABLE */}
// //       <div style={styles.card}>
// //         <div style={styles.tableWrapper}>
// //           <table style={styles.table}>
// //             <thead>
// //               <tr>
// //                 {columns.map((col, i) => (
// //                   <th
// //                     key={col}
// //                     style={{
// //                       ...styles.th,
// //                       ...(i === 0 ? styles.stickyCol : {}),
// //                       ...(col === "Actions" ? styles.rightStickyHeader : {})
// //                     }}
// //                   >
// //                     {col}
// //                   </th>
// //                 ))}
// //               </tr>
// //             </thead>

// //             <tbody>
// //               {data.map((item, i) => (
// //                 <tr
// //                   key={item.id}
// //                   style={styles.row}
// //                   onClick={() => navigate(`/invoices/${item.id}`)}
// //                 >
// //                   {item.row.map((cell: any, j: number) => (
// //                     <td
// //                       key={j}
// //                       style={{
// //                         ...styles.td,
// //                         ...(j === 0 ? styles.stickyColBody : {})
// //                       }}
// //                     >
// //                       {cell}
// //                     </td>
// //                   ))}

// //                   {/* 🔥 ACTION COLUMN */}
// //                   <td
// //                     style={styles.rightStickyBody}
// //                     onClick={(e) => e.stopPropagation()} // prevent row click
// //                   >
// //                     <div style={styles.actionWrap}>
                      
// //                       <button
// //                         style={styles.link}
// //                         onClick={() => navigate(`/invoices/${item.id}`)}
// //                       >
// //                         View
// //                       </button>

// //                       <button style={styles.link}>
// //                         Edit
// //                       </button>

                      

                      

// //                     </div>
// //                   </td>

// //                 </tr>
// //               ))}

// //               {/* TOTAL */}
// //               <tr style={styles.totalRow}>
// //                 <td style={styles.stickyColBody}>Total</td>
// //                 {Array(columns.length - 2).fill("").map((_, i) => (
// //                   <td key={i}></td>
// //                 ))}
// //                 <td style={styles.rightStickyBody}></td>
// //               </tr>
// //             </tbody>
// //           </table>
// //         </div>

// //         <div style={styles.footer}>
// //           <div>{data.length} records</div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default InvoiceListScreen;

// // const columns = [
// //   "Invoice Date","Invoice No","Comp Invoice No","Beat Name","Outlet Name",
// //   "Outlet Code","Outlet Unique Code","Invoice Amount","Return Amount",
// //   "Paid Amount","Total Paid","Balance","Over-due","P2P","Invoice Status",
// //   "Bill Delivered","Payment Date","Payment Status","Receipt Status",
// //   "EInvoice ACK No","Whatsapp Count","Whatsapp Date",
// //   "Actions" // 🔥 NEW COLUMN
// // ];

// // const styles: { [key: string]: React.CSSProperties } = {
// //   wrapper: { display: "flex", flexDirection: "column", height: "100%", background: "#f9fafb" },

// //   topBar: {
// //     display: "flex", gap: "12px", marginBottom: "16px", padding: "12px",
// //     background: "#fff", borderRadius: "10px", border: "1px solid #eee"
// //   },

// //   filterBtn: { background: "#4F46E5", color: "#fff", padding: "8px 14px", border: "none", borderRadius: "8px" },

// //   search: { flex: 1, padding: "10px", border: "1px solid #e5e7eb", borderRadius: "8px" },

// //   actions: { display: "flex", gap: "10px" },

// //   createBtn: { background: "#4F46E5", color: "#fff", padding: "8px 14px", border: "none", borderRadius: "8px", cursor: "pointer" },

// //   card: { background: "#fff", borderRadius: "12px", overflow: "hidden", display: "flex", flexDirection: "column", height: "100%" },

// //   tableWrapper: { flex: 1, overflow: "auto", position: "relative" },

// //   table: { minWidth: "2400px", width: "100%", borderCollapse: "collapse" },

// //   th: {
// //     position: "sticky",
// //     top: 0,
// //     background: "#4F46E5",
// //     color: "#fff",
// //     padding: "12px 18px",
// //     whiteSpace: "nowrap",
// //     zIndex: 2
// //   },

// //   td: { padding: "12px 16px", borderBottom: "1px solid #eee", whiteSpace: "nowrap" },

// //   row: { cursor: "pointer" },

// //   stickyCol: { position: "sticky", left: 0, zIndex: 3, background: "#4F46E5" },

// //   stickyColBody: { position: "sticky", left: 0, background: "#fff", zIndex: 1 },

// //   rightStickyHeader: {
// //     position: "sticky",
// //     right: 0,
// //     zIndex: 4,
// //     width: "160px",         
// //     minWidth: "160px",      
// //     background: "#4F46E5",
// //     color: "#fff"
// //   },

// //   rightStickyBody: {
// //     position: "sticky",
// //     right: 0,
// //     width: "160px",          
// //     minWidth: "160px",       
// //     background: "#fff",
// //     zIndex: 2,
// //     borderLeft: "1px solid #eee",
// //     boxShadow: "-4px 0 6px rgba(0,0,0,0.1)"
// //   },

// //   actionWrap: {
// //     display: "flex",
// //     gap: "14px",
// //     alignItems: "center",
// //     justifyContent: "center"
// //   },

// //   link: {
// //     color: "#4F46E5",
// //     background: "none",
// //     border: "none",
// //     cursor: "pointer"
// //   },

// //   eye: {
// //     fontSize: "16px",
// //     background: "none",
// //     border: "none",
// //     cursor: "pointer",
// //     color: "#4F46E5"
// //   },

// //   delete: {
// //     color: "#DC2626",
// //     background: "none",
// //     border: "none",
// //     cursor: "pointer"
// //   },

// //   totalRow: { background: "#EEF2FF", fontWeight: "bold" },

// //   footer: { display: "flex", justifyContent: "space-between", padding: "12px" }
// // };


// // verison 2 
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { api } from "../lib/api";

// const InvoiceListScreen: React.FC = () => {
//   const navigate = useNavigate();
//   const [data, setData] = useState<any[]>([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [invRes, custRes] = await Promise.all([
//           api.get("/invoice/"),
//           api.get("/customers/")
//         ]);

//         const invoices = invRes.data.data || [];
//         const customers = custRes.data?.data || custRes.data || [];

//         const formatted = invoices.map((inv: any) => {
//           const customer =
//             customers.find((c: any) => c.id === inv.customer_id) || {};

//           return {
//             id: inv.id,
//             row: [
//               inv.invoice_date?.slice(0, 10) || "-",
//               `INV-${inv.id}`,
//               "-",
//               customer.beat_name || "-",
//               customer.name || `Customer-${inv.customer_id || "N/A"}`,
//               customer.short_name || "-",
//               customer.id || "-",
//               inv.final_amount || 0,
//               "0",
//               "0",
//               "0",
//               inv.final_amount || 0,
//               "0",
//               "-",
//               inv.status || "-",
//               "Yes",
//               inv.invoice_date?.slice(0, 10) || "-",
//               "Done",
//               "Done",
//               "-",
//               "0",
//               "-"
//             ]
//           };
//         });

//         setData(formatted);
//       } catch (err) {
//         console.error("Error loading invoices", err);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//     <div style={styles.wrapper}>
      
//       {/* TOP BAR */}
//       <div style={styles.topBar}>
//         <button style={styles.filterBtn}>Filter</button>
//         <input placeholder="Search" style={styles.search} />

//         <div style={styles.actions}>
//           <button
//             style={styles.createBtn}
//             onClick={() => navigate("/invoices/new")}
//           >
//             Create Invoice
//           </button>
//         </div>
//       </div>

//       {/* TABLE */}
//       <div style={styles.card}>
//         <div style={styles.tableWrapper}>
//           <table style={styles.table}>
//             <thead>
//               <tr>
//                 {columns.map((col, i) => (
//                   <th
//                     key={col}
//                     style={{
//                       ...styles.th,
//                       ...(i === 0 ? styles.stickyCol : {}),
//                       ...(col === "Actions" ? styles.rightStickyHeader : {})
//                     }}
//                   >
//                     {col}
//                   </th>
//                 ))}
//               </tr>
//             </thead>

//             <tbody>
//               {data.map((item) => (
//                 <tr
//                   key={item.id}
//                   style={styles.row}
//                   onClick={() => navigate(`/invoices/${item.id}`)} // VIEW
//                 >
//                   {item.row.map((cell: any, j: number) => (
//                     <td
//                       key={j}
//                       style={{
//                         ...styles.td,
//                         ...(j === 0 ? styles.stickyColBody : {})
//                       }}
//                     >
//                       {cell}
//                     </td>
//                   ))}

//                   {/* ACTION COLUMN */}
//                   <td
//                     style={styles.rightStickyBody}
//                     onClick={(e) => e.stopPropagation()} // prevent row click
//                   >
//                     <div style={styles.actionWrap}>
                      
//                       {/* VIEW */}
//                       <button
//                         style={styles.link}
//                         onClick={() => navigate(`/invoices/${item.id}`)}
//                       >
//                         View
//                       </button>

//                       {/* EDIT */}
//                       <button
//                         style={styles.link}
//                         onClick={() => navigate(`/invoices/${item.id}/edit`)}
//                       >
//                         Edit
//                       </button>

//                     </div>
//                   </td>

//                 </tr>
//               ))}

//               {/* TOTAL */}
//               <tr style={styles.totalRow}>
//                 <td style={styles.stickyColBody}>Total</td>
//                 {Array(columns.length - 2).fill("").map((_, i) => (
//                   <td key={i}></td>
//                 ))}
//                 <td style={styles.rightStickyBody}></td>
//               </tr>
//             </tbody>
//           </table>
//         </div>

//         <div style={styles.footer}>
//           <div>{data.length} records</div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default InvoiceListScreen;

// const columns = [
//   "Invoice Date","Invoice No","Comp Invoice No","Beat Name","Outlet Name",
//   "Outlet Code","Outlet Unique Code","Invoice Amount","Return Amount",
//   "Paid Amount","Total Paid","Balance","Over-due","P2P","Invoice Status",
//   "Bill Delivered","Payment Date","Payment Status","Receipt Status",
//   "EInvoice ACK No","Whatsapp Count","Whatsapp Date",
//   "Actions"
// ];

// const styles: { [key: string]: React.CSSProperties } = {
//   wrapper: {
//     display: "flex",
//     flexDirection: "column",
//     height: "100%",
//     background: "#f9fafb"
//   },

//   topBar: {
//     display: "flex",
//     gap: "12px",
//     marginBottom: "16px",
//     padding: "12px",
//     background: "#fff",
//     borderRadius: "10px",
//     border: "1px solid #eee"
//   },

//   filterBtn: {
//     background: "#4F46E5",
//     color: "#fff",
//     padding: "8px 14px",
//     border: "none",
//     borderRadius: "8px"
//   },

//   search: {
//     flex: 1,
//     padding: "10px",
//     border: "1px solid #e5e7eb",
//     borderRadius: "8px"
//   },

//   actions: { display: "flex", gap: "10px" },

//   createBtn: {
//     background: "#4F46E5",
//     color: "#fff",
//     padding: "8px 14px",
//     border: "none",
//     borderRadius: "8px",
//     cursor: "pointer"
//   },

//   card: {
//     background: "#fff",
//     borderRadius: "12px",
//     overflow: "hidden",
//     display: "flex",
//     flexDirection: "column",
//     height: "100%"
//   },

//   tableWrapper: {
//     flex: 1,
//     overflow: "auto",
//     position: "relative"
//   },

//   table: {
//     minWidth: "2400px",
//     width: "100%",
//     borderCollapse: "collapse"
//   },

//   th: {
//     position: "sticky",
//     top: 0,
//     background: "#4F46E5",
//     color: "#fff",
//     padding: "12px 18px",
//     whiteSpace: "nowrap",
//     zIndex: 2
//   },

//   td: {
//     padding: "12px 16px",
//     borderBottom: "1px solid #eee",
//     whiteSpace: "nowrap"
//   },

//   row: {
//     cursor: "pointer",
//     transition: "0.2s"
//   },

//   stickyCol: {
//     position: "sticky",
//     left: 0,
//     zIndex: 3,
//     background: "#4F46E5"
//   },

//   stickyColBody: {
//     position: "sticky",
//     left: 0,
//     background: "#fff",
//     zIndex: 1
//   },

//   rightStickyHeader: {
//     position: "sticky",
//     right: 0,
//     zIndex: 4,
//     width: "160px",
//     minWidth: "160px",
//     background: "#4F46E5",
//     color: "#fff"
//   },

//   rightStickyBody: {
//     position: "sticky",
//     right: 0,
//     width: "160px",
//     minWidth: "160px",
//     background: "#fff",
//     zIndex: 2,
//     borderLeft: "1px solid #eee",
//     boxShadow: "-4px 0 6px rgba(0,0,0,0.1)"
//   },

//   actionWrap: {
//     display: "flex",
//     gap: "14px",
//     alignItems: "center",
//     justifyContent: "center"
//   },

//   link: {
//     color: "#4F46E5",
//     background: "none",
//     border: "none",
//     cursor: "pointer"
//   },

//   totalRow: {
//     background: "#EEF2FF",
//     fontWeight: "bold"
//   },

//   footer: {
//     display: "flex",
//     justifyContent: "space-between",
//     padding: "12px"
//   }
// };














import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";

const InvoiceListScreen: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [invRes, custRes] = await Promise.all([
          api.get("/invoice/"),
          api.get("/customers/")
        ]);

        // const invoices = invRes.data.data || [];
        const invoices = invRes.data.items || [];
        const customers = custRes.data?.data || custRes.data || [];

        const formatted = invoices.map((inv: any) => {
          const customer =
            customers.find((c: any) => c.id === inv.customer_id) || {};

          return {
            id: inv.id,
            row: [
              inv.invoice_date?.slice(0, 10) || "-",
              `INV-${inv.id}`,
              "-",
              customer.beat_name || "-",
              customer.name || `Customer-${inv.customer_id || "N/A"}`,
              customer.short_name || "-",
              customer.id || "-",
              inv.final_amount || 0,
              "0","0","0",
              inv.final_amount || 0,
              "0","-",
              inv.status || "-",
              "Yes",
              inv.invoice_date?.slice(0, 10) || "-",
              "Done","Done","-","0","-"
            ]
          };
        });

        setData(formatted);
      } catch (err) {
        console.error("Error loading invoices", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={styles.wrapper}>
      
      {/* TOP BAR */}
      <div style={styles.topBar}>
        <button style={styles.filterBtn}>Filter</button>
        <input placeholder="Search" style={styles.search} />

        <div style={styles.actions}>
          <button
            style={styles.createBtn}
            onClick={() => navigate("/invoices/new")}
          >
            Create Invoice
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
              {data.map((item, i) => (
                <tr
                  key={item.id}
                  style={styles.row}
                  onClick={() => navigate(`/invoices/${item.id}`)}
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

                  {/* ACTION COLUMN */}
                  <td
                    style={styles.rightStickyBody}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div style={styles.actionWrap}>
                      
                      {/* VIEW */}
                      <button
                        style={styles.link}
                        onClick={() => navigate(`/invoices/${item.id}`)}
                      >
                        View
                      </button>

                      {/* EDIT */}
                      <button
                        style={styles.link}
                        onClick={() => navigate(`/invoices/${item.id}/edit`)}
                      >
                        Edit
                      </button>

                    </div>
                  </td>
                </tr>
              ))}

              {/* TOTAL */}
              <tr style={styles.totalRow}>
                <td style={styles.stickyColBody}>Total</td>
                {Array(columns.length - 2).fill("").map((_, i) => (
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

export default InvoiceListScreen;

const columns = [
  "Invoice Date","Invoice No","Comp Invoice No","Beat Name","Outlet Name",
  "Outlet Code","Outlet Unique Code","Invoice Amount","Return Amount",
  "Paid Amount","Total Paid","Balance","Over-due","P2P","Invoice Status",
  "Bill Delivered","Payment Date","Payment Status","Receipt Status",
  "EInvoice ACK No","Whatsapp Count","Whatsapp Date",
  "Actions"
];

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: { display: "flex", flexDirection: "column", height: "100%", background: "#f9fafb" },

  topBar: {
    display: "flex", gap: "12px", marginBottom: "16px", padding: "12px",
    background: "#fff", borderRadius: "10px", border: "1px solid #eee"
  },

  filterBtn: { background: "#4F46E5", color: "#fff", padding: "8px 14px", border: "none", borderRadius: "8px" },

  search: { flex: 1, padding: "10px", border: "1px solid #e5e7eb", borderRadius: "8px" },

  actions: { display: "flex", gap: "10px" },

  createBtn: { background: "#4F46E5", color: "#fff", padding: "8px 14px", border: "none", borderRadius: "8px", cursor: "pointer" },

  card: { background: "#fff", borderRadius: "12px", overflow: "hidden", display: "flex", flexDirection: "column", height: "100%" },

  tableWrapper: { flex: 1, overflow: "auto", position: "relative" },

  table: { minWidth: "2400px", width: "100%", borderCollapse: "collapse" },

  th: {
    position: "sticky",
    top: 0,
    background: "#4F46E5",
    color: "#fff",
    padding: "12px 18px",
    whiteSpace: "nowrap",
    zIndex: 2
  },

  td: { padding: "12px 16px", borderBottom: "1px solid #eee", whiteSpace: "nowrap" },

  row: { cursor: "pointer" },

  stickyCol: { position: "sticky", left: 0, zIndex: 3, background: "#4F46E5" },

  stickyColBody: { position: "sticky", left: 0, background: "#fff", zIndex: 1 },

  rightStickyHeader: {
    position: "sticky",
    right: 0,
    zIndex: 4,
    width: "160px",
    minWidth: "160px",
    background: "#4F46E5",
    color: "#fff"
  },

  rightStickyBody: {
    position: "sticky",
    right: 0,
    width: "160px",
    minWidth: "160px",
    background: "#fff",
    zIndex: 2,
    borderLeft: "1px solid #eee",
    boxShadow: "-4px 0 6px rgba(0,0,0,0.1)"
  },

  actionWrap: {
    display: "flex",
    gap: "14px",
    alignItems: "center",
    justifyContent: "center"
  },

  link: {
    color: "#4F46E5",
    background: "none",
    border: "none",
    cursor: "pointer"
  },

  totalRow: { background: "#EEF2FF", fontWeight: "bold" },

  footer: { display: "flex", justifyContent: "space-between", padding: "12px" }
};