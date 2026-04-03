import React, { useState } from "react";

const TransactionTable = ({ transactions, setTransactions, role }) => {
  const [search, setSearch] = useState("");

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Transactions</h2>

      <input
        placeholder="Search category..."
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          marginBottom: "15px"
        }}
      />

      <table style={{
        width: "100%",
        background: "white",
        borderCollapse: "collapse"
      }}>
        <thead style={{ background: "#1e293b", color: "white" }}>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
            {role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                No transactions found
              </td>
            </tr>
          ) : (
            filtered.map(t => (
              <tr key={t.id} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px" }}>{t.date}</td>
                <td style={{
                  padding: "10px",
                  color: t.type === "income" ? "green" : "red"
                }}>
                  ₹{t.amount}
                </td>
                <td style={{ padding: "10px" }}>{t.category}</td>
                <td style={{ padding: "10px" }}>{t.type}</td>

                {role === "admin" && (
                  <td style={{ padding: "10px" }}>
                    <button
                      onClick={() => deleteTransaction(t.id)}
                      style={{
                        background: "#ef4444",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: "5px",
                        cursor: "pointer"
                      }}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;