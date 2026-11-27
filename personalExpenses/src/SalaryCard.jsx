import React, { useState } from "react";

function SalaryCard({ month, salary, spent, today, onSaveSalary }) {
  const [salaryInput, setSalaryInput] = useState("");

  // "2026-11" -> "November 2026"
  const [year, monthNumber] = month.split("-");
  const monthName = new Date(year, monthNumber - 1, 1).toLocaleString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const balance = salary - spent;

  // How much of the salary is used (0 to 100)
  const percentUsed =
    salary > 0 ? Math.min(100, Math.round((spent / salary) * 100)) : 0;

  // Bar colour changes as money runs low
  let barClass = "bar-green";
  if (percentUsed >= 80) {
    barClass = "bar-red";
  } else if (percentUsed >= 50) {
    barClass = "bar-orange";
  }

  // Daily tip (only for the current month)
  const isCurrentMonth = month === today.slice(0, 7);
  const todayDay = Number(today.slice(8, 10));
  const lastDayOfMonth = new Date(Number(year), Number(monthNumber), 0).getDate();
  const daysLeft = lastDayOfMonth - todayDay + 1; // including today
  const perDay = Math.floor(balance / daysLeft);

  const submitHandler = (e) => {
    e.preventDefault();
    onSaveSalary(Number(salaryInput));
    setSalaryInput("");
  };

  return (
    <div className="card salary-card">
      <p className="salary-month">📅 {monthName}</p>

      <p className="salary-label">Monthly Salary</p>
      <h2 className="salary-amount">₹{salary.toLocaleString("en-IN")}</h2>

      <form className="salary-form" onSubmit={submitHandler}>
        <input
          type="number"
          min="1"
          placeholder={salary > 0 ? "Update salary" : "Enter salary"}
          value={salaryInput}
          onChange={(e) => setSalaryInput(e.target.value)}
          required
        />
        <button type="submit">Set</button>
      </form>

      <div className="progress">
        <div
          className={`progress-fill ${barClass}`}
          style={{ width: percentUsed + "%" }}
        ></div>
      </div>
      <p className="progress-text">{percentUsed}% of salary used</p>

      <div className="salary-row">
        <span>Spent</span>
        <span>₹{spent.toLocaleString("en-IN")}</span>
      </div>
      <div className="salary-row">
        <span>Balance left</span>
        <span className={balance < 0 ? "negative" : "positive"}>
          ₹{balance.toLocaleString("en-IN")}
        </span>
      </div>

      {/* Daily spending tip */}
      {isCurrentMonth && salary > 0 && balance > 0 && (
        <p className="tip">
          💡 You can spend about ₹{perDay.toLocaleString("en-IN")} per day for
          the next {daysLeft} day(s).
        </p>
      )}
      {isCurrentMonth && salary > 0 && balance <= 0 && (
        <p className="tip">⚠️ Your salary is used up for this month!</p>
      )}
    </div>
  );
}

export default SalaryCard;