import React from "react";
import ExpensesItem from "./ExpensesItem";

function ExpensesList({ items, onDeleteExpense }) {
  if (items.length === 0) {
    return (
      <div className="empty">
        <p>📭 No expenses found.</p>
        <p>Add one using the form.</p>
      </div>
    );
  }

  return (
    <div className="list">
      {items.map((expense) => (
        <ExpensesItem
          key={expense.id}
          title={expense.title}
          amount={expense.amount}
          date={expense.date}
          category={expense.category}
          onDelete={() => onDeleteExpense(expense.id)}
        />
      ))}
    </div>
  );
}

export default ExpensesList;