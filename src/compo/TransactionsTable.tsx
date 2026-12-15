
import { useState } from "react";
import type { Transaction } from "../types/finance";
import { Pencil, Trash2, Save, X } from "lucide-react";
import "./tranwsactiontaqble.css"

interface TransactionsTableProps {
  transactions: Transaction[];
  onDelete: (id: number) => void;
  onUpdate: (transaction: Transaction) => void;
}

const TransactionsTable = ({
  transactions,
  onDelete,
  onUpdate,
}: TransactionsTableProps) => {

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Transaction | null>(null);

  // Start editing
  const handleEdit = (transaction: Transaction) => {
    setEditingId(transaction.id);
    setEditData({ ...transaction });
  };

  // Save changes
  const handleSave = () => {
    if (!editData) return;

    if (
      !editData.title.trim() ||
      !Number.isFinite(editData.amount) ||
      editData.amount <= 0
    ) {
      alert("Please enter a valid title and amount.");
      return;
    }

    onUpdate(editData);

    setEditingId(null);
    setEditData(null);
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingId(null);
    setEditData(null);
  };

  // Delete transaction
  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (confirmed) {
      onDelete(id);
    }
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="transactions-card">

      <div className="transactions-header">
        <div>
          <h2>Recent Transactions</h2>
          <p>Your latest income and expenses</p>
        </div>

        <span className="transaction-count">
          {transactions.length} Transactions
        </span>
      </div>

      <div className="table-wrapper">

        <table className="transactions-table">

          <thead>
            <tr>
              <th>Transaction</th>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {transactions.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-message">
                  No transactions available. Add your first transaction!
                </td>
              </tr>
            ) : (

              transactions.map((transaction) => {

                const isEditing = editingId === transaction.id;

                return (
                  <tr key={transaction.id}>

                    {/* Title */}
                    <td>
                      {isEditing && editData ? (
                        <input
                          className="edit-input"
                          value={editData.title}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              title: e.target.value,
                            })
                          }
                        />
                      ) : (
                        transaction.title
                      )}
                    </td>

                    {/* Category */}
                    <td>
                      {isEditing && editData ? (
                        <input
                          className="edit-input"
                          value={editData.category}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              category: e.target.value,
                            })
                          }
                        />
                      ) : (
                        transaction.category
                      )}
                    </td>

                    {/* Date */}
                    <td>
                      {isEditing && editData ? (
                        <input
                          type="date"
                          className="edit-input"
                          value={editData.date}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              date: e.target.value,
                            })
                          }
                        />
                      ) : (
                        transaction.date
                      )}
                    </td>

                    {/* Amount */}
                    <td>
                      {isEditing && editData ? (
                        <input
                          type="number"
                          min="0.01"
                          step="0.01"
                          className="edit-input"
                          value={editData.amount}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              amount: Number(e.target.value),
                            })
                          }
                        />
                      ) : (
                        <strong
                          className={
                            transaction.type === "income"
                              ? "income-amount"
                              : "expense-amount"
                          }
                        >
                          {formatCurrency(transaction.amount)}
                        </strong>
                      )}
                    </td>

                    {/* Type */}
                    <td>
                      {isEditing && editData ? (
                        <select
                          className="edit-input"
                          value={editData.type}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              type: e.target.value as
                                "income" | "expense",
                            })
                          }
                        >
                          <option value="income">Income</option>
                          <option value="expense">Expense</option>
                        </select>
                      ) : (
                        <span
                          className={`type-badge ${
                            transaction.type === "income"
                              ? "income-badge"
                              : "expense-badge"
                          }`}
                        >
                          {transaction.type}
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td>
                      <div className="action-buttons">

                        {isEditing ? (
                          <>
                            <button
                              className="save-btn"
                              onClick={handleSave}
                              title="Save changes"
                            >
                              <Save size={17} />
                            </button>

                            <button
                              className="cancel-btn"
                              onClick={handleCancel}
                              title="Cancel editing"
                            >
                              <X size={17} />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              className="edit-btn"
                              onClick={() => handleEdit(transaction)}
                              title="Edit transaction"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => handleDelete(transaction.id)}
                              title="Delete transaction"
                            >
                              <Trash2 size={17} />
                            </button>
                          </>
                        )}

                      </div>
                    </td>

                  </tr>
                );
              })
            )}

          </tbody>

        </table>

      </div>
    </div>
  );
};

export default TransactionsTable;
