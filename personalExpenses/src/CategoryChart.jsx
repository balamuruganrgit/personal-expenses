import React from "react";
import { categories, getCategory } from "./categories";

function CategoryChart({ expenses }) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  // Nothing to show when there is no spending
  if (total === 0) {
    return null;
  }

  return (
    <section className="card">
      <h2 className="card-title">Spending by Category</h2>

      {categories.map((category) => {
        // Add up the amount of this category
        const amount = expenses
          .filter((expense) => getCategory(expense.category).name === category.name)
          .reduce((sum, expense) => sum + expense.amount, 0);

        if (amount === 0) {
          return null;
        }

        const percent = Math.round((amount / total) * 100);

        return (
          <div className="chart-row" key={category.name}>
            <div className="chart-label">
              <span>
                {category.emoji} {category.name}
              </span>
              <span>
                ₹{amount.toLocaleString("en-IN")} ({percent}%)
              </span>
            </div>
            <div className="chart-track">
              <div
                className="chart-fill"
                style={{ width: percent + "%", background: category.color }}
              ></div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default CategoryChart;   