import React, { useState } from "react";

const AddTransaction = ({ transactions, setTransactions }) => {
  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount)
    };

    setTransactions([...transactions, newTransaction]);

    // reset form
    setForm({
      date: "",
      amount: "",
      category: "",
      type: "expense"
    });
  };

  return (
    <div style={{
      marginTop: "30px",
      background: "white",
      padding: "20px",
      borderRadius: "12px"
    }}>
      <h2>Add Transaction</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        
        <input name="date" type="date" value={form.date} onChange={handleChange} required />
        
        <input name="amount" type="number" placeholder="Amount"
          value={form.amount} onChange={handleChange} required />
        
        <input name="category" placeholder="Category"
          value={form.category} onChange={handleChange} required />

        <select name="type" value={form.type} onChange={handleChange}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddTransaction;