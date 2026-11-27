import React from "react";
import { getCategory } from "./categories";

function ExpensesItem({ title, amount, date, category, onDelete }) {
  // Split "2026-11-23" so the day never shifts because of timezone
  const [year, monthNumber, dayNumber] = date.split("-");
  const dateObj = new Date(year, monthNumber - 1, dayNumber);
  const day = dateObj.toLocaleString("en-IN", { day: "2-digit" });
  const month = dateObj.toLocaleString("en-IN", { month: "short" });

  const categoryInfo = getCategory(category);

  return (
    <div className="item" style={{ borderLeftColor: categoryInfo.color }}>
      <div className="item-date">
        <span className="item-month">{month}</span>
        <span className="item-day">{day}</span>
        <span className="item-year">{year}</span>
      </div>

      <div className="item-info">
        <h3>{title}</h3>
        <span
          className="item-category"
          style={{ background: categoryInfo.color }}
        >
          {categoryInfo.emoji} {categoryInfo.name}
        </span>
      </div>

      <div className="item-price">₹{amount.toLocaleString("en-IN")}</div>

      <button className="btn-delete" onClick={onDelete} title="Delete">
        ✕
      </button>
    </div>
  );
}

export default ExpensesItem;