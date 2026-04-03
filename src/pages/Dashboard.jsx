import React from "react";
import SummaryCard from "../components/SummaryCard";
import TransactionTable from "../components/TransactionTable";
import ChartSection from "../components/ChartSection";
import Insights from "../components/Insights";
import AddTransaction from "../components/AddTransaction";
const Dashboard = ({ transactions, setTransactions, role }) => {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div>
      {/* Cards */}
      <div style={{ display: "flex", gap: "20px" }}>
        <SummaryCard title="Balance" value={balance} />
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expenses" value={expense} />
      </div>

      {/* Chart */}
      <ChartSection transactions={transactions} />

      {/* Table */}
      <TransactionTable
        transactions={transactions}
        setTransactions={setTransactions}
        role={role}
      />

      {/* Insights */}
      <Insights transactions={transactions} />
    </div>
  );
};

export default Dashboard;