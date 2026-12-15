


import {
  calculateIncome,
  calculateExpenses,
  calculateBalance,
} from "../utils/calculations";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
} from "lucide-react";

import "./Dashboard.css";
import Sidebar from "../compo/Sidebar";
import Header from "../compo/Header";
import SummCard from "../compo/SummaryCard";
import ExpenseChart from "../compo/ExpensesChart";
import useTransactions from "../hooks/useTransaction";
import TransactionForm from "../compo/transactionForm";
import TransactionsTable from "../compo/TransactionsTable";

const Dashboard = () => {

  // Get transaction data from custom hook
  const {transactions,addTransaction,deleteTransaction,updateTransaction} = useTransactions();

  // Calculate financial values
  const totalIncome = calculateIncome(transactions);
  const totalExpenses = calculateExpenses(transactions);
  const totalBalance = calculateBalance(transactions);

  // Format currency into Indian Rupees
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="dashboard-content">

        {/* Dashboard Section */}
        <section id="dashboard" className="dashboard-top">

          {/* Header */}
          <Header />

          {/* Page Heading */}
          <div className="dashboard-heading">
            <h1>Dashboard</h1>

            <p>
              Welcome back! Here's your financial overview.
            </p>
          </div>

          {/* Summary Cards */}
          <div className="summary-grid">

            <SummCard
              title="Total Balance"
              value={formatCurrency(totalBalance)}
              icon={Wallet}
              color="#5145e5"
              description="Your current balance"
            />

            <SummCard
              title="Total Income"
              value={formatCurrency(totalIncome)}
              icon={TrendingUp}
              color="#16a34a"
              description="Your total income"
            />

            <SummCard
              title="Total Expenses"
              value={formatCurrency(totalExpenses)}
              icon={TrendingDown}
              color="#ef4444"
              description="Your total expenses"
            />

            <SummCard
              title="Total Transactions"
              value={transactions.length.toString()}
              icon={ArrowLeftRight}
              color="#f59e0b"
              description="All recorded transactions"
            />

          </div>
        </section>

        {/* Analytics Section */}
        <section
          id="analytics"
          className="dashboard-section"
        >
          <ExpenseChart transactions={transactions} />
        </section>

        {/* Transactions Section */}
        <section
          id="transactions"
          className="dashboard-section"
        >
            <TransactionForm onAdd={addTransaction}/>
          <TransactionsTable
            transactions={transactions}
            onDelete={deleteTransaction}
            onUpdate={updateTransaction}
          />
        </section>

        {/* Budgets Section */}
        <section
          id="budgets"
          className="dashboard-section"
        >
          <div className="section-heading">
            <h2>Budgets</h2>
            <p>Manage your monthly spending limits.</p>
          </div>

          <div className="empty-budget">
            <Wallet size={32} />

            <h3>Budget Management</h3>

            <p>
              Your budget overview will appear here.
              We'll build the budget management feature next.
            </p>
          </div>
        </section>

        {/* Settings Section */}
        <section
          id="settings"
          className="dashboard-section"
        >
          <h2>Settings</h2>
          <p>Manage your account preferences.</p>
        </section>

        {/* Help Section */}
        <section
          id="help"
          className="dashboard-section"
        >
          <h2>Help & Support</h2>
          <p>Get help with your FinancialFlow dashboard.</p>
        </section>

      </main>
    </div>
  );
};

export default Dashboard;
