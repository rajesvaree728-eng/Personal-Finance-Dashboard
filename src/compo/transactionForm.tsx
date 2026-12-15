import { useState, type FormEvent } from "react";
import type { Transaction } from "../types/finance";
import "./trasactionFrom.css"

interface TransactionFormProps {
  onAdd: (transaction: Transaction) => void;
}

const TransactionForm = ({ onAdd }: TransactionFormProps) => {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const numericAmount = Number(amount);

    if (!title.trim() || numericAmount <= 0 || !Number.isFinite(numericAmount)) {
      alert("Please enter a valid title and amount.");
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now(),
      title: title.trim(),
      amount: numericAmount,
      category,
      type,
      date,
    };

    onAdd(newTransaction);

    // Reset form
    setTitle("");
    setAmount("");
    setCategory("Food");
    setType("expense");
    setDate(new Date().toISOString().slice(0, 10));
  };

  return (
    <div className="transaction-form-card">

      <h2>Add New Transaction</h2>
      <p>Enter your income or expense details below.</p>

      <form onSubmit={handleSubmit}>

        {/* Transaction Title */}
        <div className="form-group">
          <label>Transaction Title</label>

          <input
            type="text"
            placeholder="e.g. Monthly Salary"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Amount */}
        <div className="form-group">
          <label>Amount (₹)</label>

          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0.01"
            step="0.01"
            required
          />
        </div>

        {/* Transaction Type */}
        <div className="form-group">
          <label>Transaction Type</label>

          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value as "income" | "expense")
            }
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {/* Category */}
        <div className="form-group">
          <label>Category</label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Food">Food</option>
            <option value="Salary">Salary</option>
            <option value="Shopping">Shopping</option>
            <option value="Transport">Transport</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Bills">Bills</option>
            <option value="Health">Health</option>
            <option value="Education">Education</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Date */}
        <div className="form-group">
          <label>Date</label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="add-transaction-btn">
          + Add Transaction
        </button>

      </form>
    </div>
  );
};

export default TransactionForm;
