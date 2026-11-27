import React from "react";

// Month picker: it cannot go beyond the current month
function ExpenseFilter({ selectedMonth, onChangeMonth, maxMonth }) {
  const changeHandler = (e) => {
    // Ignore empty value (when the user clears the field)
    if (e.target.value) {
      onChangeMonth(e.target.value);
    }
  };

  return (
    <input
      type="month"
      className="filter"
      value={selectedMonth}
      max={maxMonth}
      onChange={changeHandler}
    />
  );
}

export default ExpenseFilter;