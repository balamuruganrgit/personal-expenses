import React, { useState, useEffect } from "react";
import Header from "./Header";
import SalaryCard from "./SalaryCard";
import ExpensesForm from "./ExpensesForm";
import ExpensesList from "./ExpensesList";
import ExpenseFilter from "./ExpenseFilter";
import CategoryChart from "./CategoryChart";
import TrashList from "./TrashList";
import MonthlyReport from "./MonthlyReport";
import { categories, getCategory } from "./categories";
import "./App.css";

// Today's date as "YYYY-MM-DD" (uses your local time)
const getToday = () => {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
};

// Read saved data from localStorage (or use the default value)
const loadData = (key, defaultValue) => {
  const savedData = localStorage.getItem(key);
  return savedData ? JSON.parse(savedData) : defaultValue;
};

function App() {
  const today = getToday();

  const [expenses, setExpenses] = useState(() => loadData("expenses", []));
  const [trash, setTrash] = useState(() => loadData("trash", []));
  // Salary for each month, example: { "2026-11": 30000 }
  const [salaries, setSalaries] = useState(() => loadData("salaries", {}));
  // Month looks like "2026-11"
  const [selectedMonth, setSelectedMonth] = useState(today.slice(0, 7));

  const [searchText, setSearchText] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [darkMode, setDarkMode] = useState(() => loadData("darkMode", false));

  // New: which page is open ("home" or "report")
  const [page, setPage] = useState("home");

  // Save everything to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("trash", JSON.stringify(trash));
  }, [trash]);

  useEffect(() => {
    localStorage.setItem("salaries", JSON.stringify(salaries));
  }, [salaries]);

  // Dark mode: add or remove the "dark" class on <body>
  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const addExpenseHandler = (expense) => {
    setExpenses((prev) => [expense, ...prev]);
    // Jump to the month of the new expense so it is visible
    setSelectedMonth(expense.date.slice(0, 7));
  };

  // Delete = move the expense to trash (so it can be restored)
  const deleteExpenseHandler = (id) => {
    const expenseToDelete = expenses.find((expense) => expense.id === id);
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
    setTrash((prev) => [expenseToDelete, ...prev]);
  };

  // Restore = move the expense back from trash
  const restoreExpenseHandler = (id) => {
    const expenseToRestore = trash.find((expense) => expense.id === id);
    setTrash((prev) => prev.filter((expense) => expense.id !== id));
    setExpenses((prev) => [expenseToRestore, ...prev]);
  };

  const emptyTrashHandler = () => {
    if (window.confirm("Delete forever? This cannot be undone.")) {
      setTrash([]);
    }
  };

  // Move all expenses of the selected month to trash
  const clearMonthHandler = () => {
    if (window.confirm("Move all expenses of this month to trash?")) {
      setTrash((prev) => [...filteredExpenses, ...prev]);
      setExpenses((prev) =>
        prev.filter((expense) => expense.date.slice(0, 7) !== selectedMonth)
      );
    }
  };

  const saveSalaryHandler = (amount) => {
    setSalaries((prev) => ({ ...prev, [selectedMonth]: amount }));
  };

  // Only the expenses of the selected month
  const filteredExpenses = expenses.filter(
    (expense) => expense.date.slice(0, 7) === selectedMonth
  );

  // Month expenses after search text and category filter
  const visibleExpenses = filteredExpenses.filter((expense) => {
    const matchesSearch = expense.title
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesCategory =
      filterCategory === "All" ||
      getCategory(expense.category).name === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const totalSpent = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const salary = salaries[selectedMonth] || 0;

  // Has the selected month ended? (last day of that month <= today)
  const [selYear, selMonthNumber] = selectedMonth.split("-");
  const lastDay = new Date(Number(selYear), Number(selMonthNumber), 0).getDate();
  const lastDayDate = `${selectedMonth}-${String(lastDay).padStart(2, "0")}`;
  const monthEnded = today >= lastDayDate;

  // Report page (all hooks are above, so this early return is safe)
  if (page === "report") {
    return (
      <MonthlyReport
        month={selectedMonth}
        expenses={filteredExpenses}
        salary={salary}
        onBack={() => setPage("home")}
      />
    );
  }

  return (
    <>
      {/* Animated background shapes */}
      <div className="bg-shapes">
        <span className="blob blob1"></span>
        <span className="blob blob2"></span>
        <span className="blob blob3"></span>
      </div>

      <div className="app">
        <button className="btn-theme" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        <Header />

        {/* Month-end banner */}
        {monthEnded && filteredExpenses.length > 0 && (
          <div className="month-banner">
            <span>📄 This month is complete. Your report is ready!</span>
            <button onClick={() => setPage("report")}>View Report</button>
          </div>
        )}

        <div className="layout">
          {/* Left side: salary + add form */}
          <aside className="sidebar">
            <SalaryCard
              month={selectedMonth}
              salary={salary}
              spent={totalSpent}
              today={today}
              onSaveSalary={saveSalaryHandler}
            />

            <section className="card">
              <h2 className="card-title">Add Expense</h2>
              <ExpensesForm onAddExpense={addExpenseHandler} today={today} />
            </section>
          </aside>

          {/* Right side: chart + list + trash */}
          <main className="main">
            <CategoryChart expenses={filteredExpenses} />

            <section className="card">
              <div className="list-top">
                <h2 className="card-title">Your Expenses</h2>
                <ExpenseFilter
                  selectedMonth={selectedMonth}
                  onChangeMonth={setSelectedMonth}
                  maxMonth={today.slice(0, 7)}
                />
              </div>

              <div className="filters-row">
                <input
                  type="text"
                  className="search-box"
                  placeholder="🔍 Search by title"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
                <select
                  className="filter"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="All">All Categories</option>
                  {categories.map((category) => (
                    <option key={category.name} value={category.name}>
                      {category.emoji} {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="list-summary">
                <span>
                  {visibleExpenses.length} expense(s) shown • Spent ₹
                  {totalSpent.toLocaleString("en-IN")}
                </span>
                {filteredExpenses.length > 0 && (
                  <div className="summary-buttons">
                    <button
                      className="btn-report"
                      onClick={() => setPage("report")}
                    >
                      📄 Report
                    </button>
                    <button className="btn-clear" onClick={clearMonthHandler}>
                      Clear Month
                    </button>
                  </div>
                )}
              </div>

              <ExpensesList
                items={visibleExpenses}
                onDeleteExpense={deleteExpenseHandler}
              />
            </section>

            <TrashList
              items={trash}
              onRestore={restoreExpenseHandler}
              onEmpty={emptyTrashHandler}
            />
          </main>
        </div>
      </div>
    </>
  );
}

export default App;