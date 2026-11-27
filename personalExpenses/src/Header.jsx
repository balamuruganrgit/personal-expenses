import React from "react";

function Header() {
  const todayText = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="header">
      <h1>💰 Expenses Tracker</h1>
      <p>Track every rupee, stay in control</p>
      <p className="header-date">📅 Today: {todayText}</p>
    </header>
  );
}

export default Header;