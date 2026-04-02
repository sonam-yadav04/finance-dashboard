import React from "react";
import "../app.css";

const Insights = ({ transactions }) => {
  const totalTransactions = transactions.length;
  const expenseCount = transactions.filter((t) => t.type === "expense").length;

  const categoryTotals = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  let highestCategory = "";
  let highestAmount = 0;
  for (let category in categoryTotals) {
    if (categoryTotals[category] > highestAmount) {
      highestAmount = categoryTotals[category];
      highestCategory = category;
    }
  }

  return (
    <div className="insights">
      <h3 className="insights__title">Insights</h3>

      <div className="insights__grid">

        <div className="insight-card insight-card--total">
          <span className="insight-card__icon">📊</span>
          <p className="insight-card__label">Total Transactions</p>
          <h4 className="insight-card__value">{totalTransactions}</h4>
        </div>

        <div className="insight-card insight-card--category">
          <span className="insight-card__icon">🏆</span>
          <p className="insight-card__label">Highest Spending Category</p>
          <h4 className="insight-card__value">{highestCategory}</h4>
          <p className="insight-card__sub">₹{highestAmount}</p>
        </div>

        <div className="insight-card insight-card--expense">
          <span className="insight-card__icon">📉</span>
          <p className="insight-card__label">Expense Count</p>
          <h4 className="insight-card__value">{expenseCount}</h4>
        </div>

      </div>
    </div>
  );
};

export default Insights;