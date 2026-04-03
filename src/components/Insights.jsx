import React from "react";

const Insights = ({ transactions }) => {
  let income = 0, expense = 0;
  let categories = {};

  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else {
      expense += t.amount;
      categories[t.category] = (categories[t.category] || 0) + t.amount;
    }
  });

  const savings = income - expense;

  let maxCat = "N/A", max = 0;
  for (let key in categories) {
    if (categories[key] > max) {
      max = categories[key];
      maxCat = key;
    }
  }

  return (
    <div style={{
      marginTop: "30px",
      background: "white",
      padding: "20px",
      borderRadius: "12px"
    }}>
      <h2>Insights</h2>
      <p>💰 Savings: ₹{savings}</p>
      <p>💸 Highest Spending: {maxCat}</p>
    </div>
  );
};

export default Insights;