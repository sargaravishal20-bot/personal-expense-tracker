import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import Transactions from "./pages/Transactions";
import Budget from "./pages/Budget";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Toast from "./components/Toast";


function App() {

  const [currentPage, setCurrentPage] = useState("dashboard");
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Toast state
  const [toast, setToast] = useState(null);

  // Show toast notification
  const showToast = (message, type = "success") => {
    setToast({
      message,
      type,
    });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Load transactions from localStorage
  const [transactions, setTransactions] = useState(() => {
    try {
      const savedTransactions =
        localStorage.getItem("transactions");

      return savedTransactions
        ? JSON.parse(savedTransactions)
        : [];
    } catch (error) {
      console.error(
        "Could not load transactions:",
        error
      );

      return [];
    }
  });

  // Save transactions to localStorage
  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Add transaction
  const addTransaction = (transaction) => {
    setTransactions((prevTransactions) => [
      transaction,
      ...prevTransactions,
    ]);

    setCurrentPage("dashboard");

    showToast(
      `${
        transaction.type === "income"
          ? "Income"
          : "Expense"
      } added successfully!`
    );
  };

  // Delete transaction
const deleteTransaction = (id) => {
  const shouldDelete = window.confirm(
    "Are you sure you want to delete this transaction?"
  );

  if (!shouldDelete) {
    return;
  }

  setTransactions((prevTransactions) =>
    prevTransactions.filter(
      (transaction) => transaction.id !== id
    )
  );

  showToast(
    "Transaction deleted successfully!"
  );
};
  // Start editing
  const startEditTransaction = (transaction) => {
    setEditingTransaction(transaction);

    setCurrentPage("add-expense");
  };

  // Update transaction
  const updateTransaction = (updatedTransaction) => {
    setTransactions((prevTransactions) =>
      prevTransactions.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? updatedTransaction
          : transaction
      )
    );

    setEditingTransaction(null);

    setCurrentPage("dashboard");

    showToast(
      "Transaction updated successfully!"
    );
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingTransaction(null);

    setCurrentPage("dashboard");
  };

  return (
    <div className="app">

      <Navbar />

      <div className="main-container">

        <Sidebar
  currentPage={currentPage}
  setCurrentPage={setCurrentPage}
/>

        <main className="content">

          {/* Dashboard */}
          {currentPage === "dashboard" && (
            <Dashboard
              setCurrentPage={setCurrentPage}
              transactions={transactions}
              deleteTransaction={deleteTransaction}
              startEditTransaction={
                startEditTransaction
              }
            />
          )}

          {/* Transactions */}
          {currentPage === "transactions" && (
            <Transactions
              transactions={transactions}
              deleteTransaction={deleteTransaction}
              startEditTransaction={
                startEditTransaction
              }
              setCurrentPage={setCurrentPage}
            />
          )}
{currentPage === "budget" && (
  <Budget
    transactions={transactions}
    showToast={showToast}
  />
)}

          {/* Reports */}
          {currentPage === "reports" && (
            <Reports
              transactions={transactions}
            />
          )}

          {/* Add Expense / Income */}
          {currentPage === "add-expense" && (
            <AddExpense
              setCurrentPage={setCurrentPage}
              addTransaction={addTransaction}
              updateTransaction={updateTransaction}
              editingTransaction={
                editingTransaction
              }
              cancelEdit={cancelEdit}
            />
          )}

        {currentPage === "settings" && (
  <Settings
    showToast={showToast}
  />
)}

        </main>

      </div>

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    

    </div>
  );
}

export default App;