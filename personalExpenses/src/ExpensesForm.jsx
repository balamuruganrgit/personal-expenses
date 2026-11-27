import React, { useState } from "react";
import { categories } from "./categories";

function ExpensesForm({ onAddExpense, today }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(today); // default = today

  const submitHandler = (e) => {
    e.preventDefault();

    const expenseData = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
      category: category,
      date: date,
    };

    onAddExpense(expenseData);

    // Clear the form
    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate(today);
  };

  return (
    <form className="form" onSubmit={submitHandler}>
      <label>Title</label>
      <input
        type="text"
        placeholder="e.g. Groceries"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <label>Amount (₹)</label>
      <input
        type="number"
        placeholder="e.g. 500"
        min="1"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <label>Category</label>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((item) => (
          <option key={item.name} value={item.name}>
            {item.emoji} {item.name}
          </option>
        ))}
      </select>

      <label>Date (today or earlier)</label>
      {/* max={today} blocks all future dates */}
      <input
        type="date"
        max={today}
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <button className="btn-add" type="submit">
        + Add Expense
      </button>
    </form>
  );
}

export default ExpensesForm;