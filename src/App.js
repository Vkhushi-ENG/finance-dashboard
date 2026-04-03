import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import { transactionsData } from "./data/mockData";

function App() {
  const [transactions, setTransactions] = useState(transactionsData);
  const [role, setRole] = useState("viewer");

  return (
    <div style={{ fontFamily: "Arial", background: "#f5f7fa", minHeight: "100vh" }}>
      
      {}
      <div style={{
        background: "#1e293b",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between"
      }}>
        <h2>Finance Dashboard</h2>

        <select onChange={(e) => setRole(e.target.value)}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {}
      <div style={{ padding: "30px" }}>
        <Dashboard
          transactions={transactions}
          setTransactions={setTransactions}
          role={role}
        />
      </div>
    </div>
  );
}

export default App;