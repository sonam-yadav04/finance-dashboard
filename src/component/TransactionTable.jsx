import React, { useState } from "react";
import "../app.css";
import transactionsData from "../MockData";

const TransactionTable = ({ role }) => {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  const filteredTransactions = transactionsData.filter((t) => {
    const matchesSearch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesType = filterType === "all" ? true : t.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="transactions">
      {/* Section Header */}
      <div className="transactions__header">
        <h2 className="transactions__title">Transactions</h2>
      </div>

      {/* Controls */}
      <div className="transactions__controls">
        <input
          className="transactions__search"
          type="text"
          placeholder="Search by category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="transactions__filter"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {role === "admin" && (
          <button className="transactions__add-btn">+ Add Transaction</button>
        )}
      </div>

      {/* Table */}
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
                <td className={`amount--${t.type}`}>₹{t.amount}</td>
                <td>{t.category}</td>
                <td>
                  <span className={`transaction-badge transaction-badge--${t.type}`}>
                    {t.type}
                  </span>
                </td>

                {role === "admin" && (
                  <td>
                    <div className="transactions__action-cell">
                      <button className="btn-edit">Edit</button>
                      <button className="btn-delete">Delete</button>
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
  );
};

export default TransactionTable;