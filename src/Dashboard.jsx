import React from "react";
import "./app.css";
import transactions from "./MockData";
import Insights from "./component/Insights";
import Charts from "./component/Charts";
import { useNavigate } from "react-router-dom";

const Dashboard = ({ role, setRole }) => {
  const navigate = useNavigate();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expenses;

  return (
    <div>
     
      <div className="dashboard__topbar">
        <select
          className="dashboard__role-select"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

     
      <h1 className="dashboard__heading">
        Welcome to <span>Finance</span> Dashboard
      </h1>

   
      <div className="dashboard__stats">
        <div className="stat-card stat-card--balance">
          <p className="stat-card__label">Total Balance</p>
          <p className="stat-card__value">${balance.toFixed(2)}</p>
          <span className="stat-card__icon">⚖️</span>
        </div>

        <div className="stat-card stat-card--income">
          <p className="stat-card__label">Income</p>
          <p className="stat-card__value">${income.toFixed(2)}</p>
          <span className="stat-card__icon">📈</span>
        </div>

        <div className="stat-card stat-card--expense">
          <p className="stat-card__label">Expenses</p>
          <p className="stat-card__value">${expenses.toFixed(2)}</p>
          <span className="stat-card__icon">📉</span>
        </div>
      </div>

  
      <div className="dashboard__nav-row">
        <button
          className="dashboard__nav-btn"
          onClick={() => navigate("/transactions")}
        >
          View Transactions →
        </button>
      </div>

  
      <Charts transactions={transactions} />
      <Insights transactions={transactions} />
    </div>
  );
};

export default Dashboard;