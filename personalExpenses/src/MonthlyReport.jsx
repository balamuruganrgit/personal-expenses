import React from "react";
import { categories, getCategory } from "./categories";

function MonthlyReport({ month, expenses, salary, onBack }) {
  // "2026-11" -> "November 2026"
  const [year, monthNumber] = month.split("-");
  const monthName = new Date(year, monthNumber - 1, 1).toLocaleString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const generatedOn = new Date().toLocaleDateString("en-IN");

  // Oldest date first
  const sortedExpenses = [...expenses].sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const balance = salary - totalSpent;

  // "2026-11-23" -> "23/11/2026"
  const formatDate = (date) => date.split("-").reverse().join("/");

  // Save as PDF = open the print dialog, then choose "Save as PDF"
  const savePdfHandler = () => {
    window.print();
  };

  return (
    <div className="app">
      {/* These buttons are hidden when printing */}
      <div className="report-actions no-print">
        <button className="btn-back" onClick={onBack}>
          ← Back
        </button>
        <button className="btn-add btn-pdf" onClick={savePdfHandler}>
          📄 Save as PDF
        </button>
      </div>
      <p className="report-hint no-print">
        In the print window, choose <b>Save as PDF</b> as the destination.
      </p>

      <div className="report">
        <h1 className="report-title">Monthly Expense Report</h1>
        <p className="report-sub">
          {monthName} • Generated on {generatedOn}
        </p>

        {/* Summary boxes */}
        <div className="report-boxes">
          <div className="report-box">
            <span>Salary</span>
            <b>₹{salary.toLocaleString("en-IN")}</b>
          </div>
          <div className="report-box">
            <span>Total Spent</span>
            <b>₹{totalSpent.toLocaleString("en-IN")}</b>
          </div>
          <div className="report-box">
            <span>Balance</span>
            <b className={balance < 0 ? "report-red" : "report-green"}>
              ₹{balance.toLocaleString("en-IN")}
            </b>
          </div>
          <div className="report-box">
            <span>Expenses</span>
            <b>{expenses.length}</b>
          </div>
        </div>

        {/* Category breakdown */}
        <h2 className="report-heading">Spending by Category</h2>
        {totalSpent === 0 ? (
          <p>No spending in this month.</p>
        ) : (
          categories.map((category) => {
            const amount = expenses
              .filter(
                (expense) => getCategory(expense.category).name === category.name
              )
              .reduce((sum, expense) => sum + expense.amount, 0);

            if (amount === 0) {
              return null;
            }

            const percent = Math.round((amount / totalSpent) * 100);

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
                <div className="chart-track report-track">
                  <div
                    className="chart-fill"
                    style={{ width: percent + "%", background: category.color }}
                  ></div>
                </div>
              </div>
            );
          })
        )}

        {/* All expenses of the month */}
        <h2 className="report-heading">All Expenses</h2>
        <table className="report-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Title</th>
              <th>Category</th>
              <th className="right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {sortedExpenses.map((expense) => (
              <tr key={expense.id}>
                <td>{formatDate(expense.date)}</td>
                <td>{expense.title}</td>
                <td>{getCategory(expense.category).name}</td>
                <td className="right">
                  ₹{expense.amount.toLocaleString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3">Total</td>
              <td className="right">₹{totalSpent.toLocaleString("en-IN")}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default MonthlyReport;