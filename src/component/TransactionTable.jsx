import React, { useContext } from "react";
import { FinanceContext } from "../context/financeContext";

const TransactionTable = () => {
  const { state, dispatch } = useContext(FinanceContext);
  const { transactions, filters, role } = state;

  const filteredTransactions = transactions.filter((t) => {
    const matchSearch = t.category.toLowerCase().includes(filters.search.toLowerCase());
    const matchType = filters.type === "all" ? true : t.type === filters.type;
    return matchSearch && matchType;
  });

  return (
    <div className="transactions">
      <div className="dashboard__topbar">
        <select
          className="dashboard__role-select"
          value={role}
          onChange={(e) => dispatch({
            type:"SET_ROLE",
            payload:e.target.value
          })}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      <div className="transactions__inner">

        <h2 className="transactions__heading">Transactions</h2>

        <div className="transactions__filters">
          <input
            type="text"
            className="transactions__search"
            placeholder="Search by category..."
            value={filters.search}
            onChange={(e) => dispatch({
              type: "SET_FILTER",
              payload: { search: e.target.value }
            })}
          />

          <select
            className="transactions__type-select"
            value={filters.type}
            onChange={(e) => dispatch({
              type: "SET_FILTER",
              payload: { type: e.target.value }
            })}
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {role === "admin" && (
            <button
              className="btn btn--primary"
              onClick={() => dispatch({ type: "ADD_TRANSACTION" })}
            >
              + Add Transaction
            </button>
          )}
        </div>

        <div className="transactions__table-wrapper">
          <table className="transactions__table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Type</th>
                {role === "admin" && <th>Action</th>}
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.map((t) => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td className={t.type === "income" ? "text-income" : "text-expense"}>
                    ₹{t.amount}
                  </td>
                  <td>{t.category}</td>
                  <td>
                    <span className={`badge ${t.type === "income" ? "badge--income" : "badge--expense"}`}>
                      {t.type}
                    </span>
                  </td>

                  {role === "admin" && (
                    <td>
                      <div className="transactions__action-cell">
                        <button className="btn btn--outline-primary btn--sm">Edit</button>
                        <button
                          className="btn btn--outline-danger btn--sm"
                          onClick={() => dispatch({ type: "DELETE_TRANSACTION", payload: t.id })}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          {filteredTransactions.length === 0 && (
            <p className="transactions__empty">No transactions found</p>
          )}
        </div>

      </div>
    </div>
  );
};

export default TransactionTable;