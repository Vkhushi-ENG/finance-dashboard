import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const ChartSection = ({ transactions }) => {
  const data = [
    {
      name: "Income",
      value: transactions.filter(t => t.type === "income")
        .reduce((a, b) => a + b.amount, 0)
    },
    {
      name: "Expense",
      value: transactions.filter(t => t.type === "expense")
        .reduce((a, b) => a + b.amount, 0)
    }
  ];

  return (
    <div style={{
      marginTop: "30px",
      background: "white",
      padding: "20px",
      borderRadius: "12px"
    }}>
      <h2>Chart</h2>

      <PieChart width={400} height={300}>
        <Pie data={data} dataKey="value" outerRadius={100}>
          {data.map((_, i) => <Cell key={i} />)}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default ChartSection;