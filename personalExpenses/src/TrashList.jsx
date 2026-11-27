import React from "react";

function TrashList({ items, onRestore, onEmpty }) {
  // Hide the trash box when it is empty
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="card trash-card">
      <div className="list-top">
        <h2 className="card-title">🗑️ Recently Deleted</h2>
        <button className="btn-empty" onClick={onEmpty}>
          Empty Trash
        </button>
      </div>

      {items.map((expense) => (
        <div className="trash-item" key={expense.id}>
          <div>
            <h3>{expense.title}</h3>
            <p>
              ₹{expense.amount.toLocaleString("en-IN")} • {expense.date}
            </p>
          </div>
          <button className="btn-restore" onClick={() => onRestore(expense.id)}>
            ↩ Restore
          </button>
        </div>
      ))}
    </section>
  );
}

export default TrashList;