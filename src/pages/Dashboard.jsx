import { useState } from "react";

function Dashboard({
  setCurrentPage,
  transactions,
  deleteTransaction,
  startEditTransaction,
}) {
  const currentDate = new Date();

  const [selectedMonth, setSelectedMonth] = useState(
    `${currentDate.getFullYear()}-${String(
      currentDate.getMonth() + 1
    ).padStart(2, "0")}`
  );

  // -----------------------------
  // Total Income
  // -----------------------------

  const totalIncome = transactions
    .filter(
      (transaction) =>
        transaction.type === "income"
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

  // -----------------------------
  // Total Expenses
  // -----------------------------

  const totalExpenses = transactions
    .filter(
      (transaction) =>
        transaction.type === "expense"
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

  // -----------------------------
  // Total Balance
  // -----------------------------

  const totalBalance =
    totalIncome - totalExpenses;

  // -----------------------------
  // Selected Month Expenses
  // -----------------------------

  const monthlyExpenses = transactions
    .filter((transaction) => {

      if (transaction.type !== "expense") {
        return false;
      }

      return transaction.date?.startsWith(
        selectedMonth
      );
    })
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

  // -----------------------------
  // Selected Month Income
  // -----------------------------

  const monthlyIncome = transactions
    .filter((transaction) => {

      if (transaction.type !== "income") {
        return false;
      }

      return transaction.date?.startsWith(
        selectedMonth
      );
    })
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

  // -----------------------------
  // Monthly Budget
  // -----------------------------

  const savedBudget =
    localStorage.getItem("monthlyBudget");

  const monthlyBudget = savedBudget
    ? Number(savedBudget)
    : 10000;

  const remainingBudget =
    monthlyBudget - monthlyExpenses;

  const budgetPercentage =
    monthlyBudget > 0
      ? (monthlyExpenses / monthlyBudget) * 100
      : 0;

  const progressWidth = Math.min(
    budgetPercentage,
    100
  );

  // -----------------------------
  // Selected Month Name
  // -----------------------------

  const selectedMonthName = new Date(
    `${selectedMonth}-01T00:00:00`
  ).toLocaleString("en-IN", {
    month: "long",
    year: "numeric",
  });

  // -----------------------------
  // Format Amount
  // -----------------------------

  const formatAmount = (amount) =>
    Number(amount).toLocaleString("en-IN");

  // -----------------------------
  // Category Icons
  // -----------------------------

  const getCategoryIcon = (category) => {

    const icons = {
      food: "🍔",
      shopping: "🛍️",
      transport: "🚗",
      bills: "🧾",
      entertainment: "🎬",
      health: "💊",
      education: "📚",
      salary: "💼",
      freelance: "💻",
      business: "🏢",
      gift: "🎁",
      other: "💰",
    };

    return icons[category] || "💰";
  };

  // -----------------------------
  // Format Category
  // -----------------------------

  const formatCategory = (category) => {

    if (!category) {
      return "Other";
    }

    return (
      category.charAt(0).toUpperCase() +
      category.slice(1)
    );
  };

  // -----------------------------
  // Available Months
  // -----------------------------
// -----------------------------
// Last 12 months
// -----------------------------

const availableMonths = [];

const monthDate = new Date(
  currentDate.getFullYear(),
  currentDate.getMonth(),
  1
);

for (let i = 0; i < 12; i++) {
  const year = monthDate.getFullYear();

  const month = String(
    monthDate.getMonth() + 1
  ).padStart(2, "0");

  availableMonths.push(
    `${year}-${month}`
  );

  monthDate.setMonth(
    monthDate.getMonth() - 1
  );
}
  // -----------------------------
  // Selected Month Transactions
  // -----------------------------

  const monthlyTransactions =
    transactions.filter((transaction) =>
      transaction.date?.startsWith(
        selectedMonth
      )
    );

  return (
    <div className="dashboard">

      {/* Header */}

      <div className="dashboard-header">

        <div>

          <h1>
            Dashboard
          </h1>

          <p>
            Here's your financial overview
          </p>

        </div>

        <div className="dashboard-header-actions">

          {/* Month Selector */}

          <select
            className="dashboard-month-select"
            value={selectedMonth}
            onChange={(e) =>
              setSelectedMonth(e.target.value)
            }
          >

            {availableMonths.map((month) => (

              <option
                key={month}
                value={month}
              >
                {new Date(
                  `${month}-01T00:00:00`
                ).toLocaleString("en-IN", {
                  month: "long",
                  year: "numeric",
                })}
              </option>

            ))}

          </select>

          <button
            className="add-expense-btn"
            onClick={() =>
              setCurrentPage("add-expense")
            }
          >
            + Add Transaction
          </button>

        </div>

      </div>


      {/* Summary Cards */}

      <div className="summary-cards">

        {/* Balance */}

        <div className="summary-card balance-card">

          <div className="card-top">

            <span className="card-icon">
              💰
            </span>

            <span className="card-label">
              Total Balance
            </span>

          </div>

          <h2>
            ₹{formatAmount(totalBalance)}
          </h2>

          <p>
            Income minus expenses
          </p>

        </div>


        {/* Income */}

        <div className="summary-card income-card">

          <div className="card-top">

            <span className="card-icon">
              📈
            </span>

            <span className="card-label">
              Total Income
            </span>

          </div>

          <h2>
            ₹{formatAmount(totalIncome)}
          </h2>

          <p>
            Total money received
          </p>

        </div>


        {/* Expenses */}

        <div className="summary-card expense-card">

          <div className="card-top">

            <span className="card-icon">
              📉
            </span>

            <span className="card-label">
              Total Expenses
            </span>

          </div>

          <h2>
            ₹{formatAmount(totalExpenses)}
          </h2>

          <p>
            Total money spent
          </p>

        </div>

      </div>


      {/* Selected Month Overview */}

      <div className="dashboard-month-overview">

        <h2>
          {selectedMonthName} Overview
        </h2>

        <div className="month-overview-grid">

          <div>
            <span>
              Monthly Income
            </span>

            <strong className="month-income">
              +₹{formatAmount(monthlyIncome)}
            </strong>
          </div>

          <div>
            <span>
              Monthly Expenses
            </span>

            <strong className="month-expense">
              -₹{formatAmount(monthlyExpenses)}
            </strong>
          </div>

          <div>
            <span>
              Monthly Balance
            </span>

            <strong>
              ₹
              {formatAmount(
                monthlyIncome - monthlyExpenses
              )}
            </strong>
          </div>

        </div>

      </div>


      {/* Monthly Budget */}

      <div className="dashboard-budget-section">

        <div className="dashboard-budget-header">

          <div>

            <h2>
              Monthly Budget
            </h2>

            <p>
              ₹{formatAmount(monthlyExpenses)}
              {" "}spent of{" "}
              ₹{formatAmount(monthlyBudget)}
            </p>

          </div>

          <strong>
            {budgetPercentage.toFixed(0)}%
          </strong>

        </div>


        <div className="dashboard-budget-bar">

          <div
            className={`dashboard-budget-progress ${
              budgetPercentage >= 100
                ? "over-budget"
                : budgetPercentage >= 80
                ? "near-budget"
                : ""
            }`}
            style={{
              width: `${progressWidth}%`,
            }}
          />

        </div>


        <div className="dashboard-budget-footer">

          <span>

            {remainingBudget >= 0
              ? `₹${formatAmount(
                  remainingBudget
                )} remaining`
              : `₹${formatAmount(
                  Math.abs(remainingBudget)
                )} over budget`}

          </span>

          <button
            onClick={() =>
              setCurrentPage("budget")
            }
          >
            Manage Budget
          </button>

        </div>


        <p
          className={
            budgetPercentage >= 100
              ? "dashboard-budget-warning"
              : budgetPercentage >= 80
              ? "dashboard-budget-warning"
              : "dashboard-budget-success"
          }
        >

          {budgetPercentage >= 100
            ? "⚠️ You have exceeded your monthly budget."
            : budgetPercentage >= 80
            ? "⚠️ You're getting close to your budget limit."
            : "✅ You're within your monthly budget."}

        </p>

      </div>


      {/* Recent Transactions */}

      <div className="transactions-section">

        <div className="section-header">

          <div>

            <h2>
              Recent Transactions
            </h2>

            <p>
              Transactions for {selectedMonthName}
            </p>

          </div>

          {monthlyTransactions.length > 5 && (

            <button
              className="view-all-btn"
              onClick={() =>
                setCurrentPage("transactions")
              }
            >
              View All
            </button>

          )}

        </div>


        <div className="transactions-card">

          {monthlyTransactions.length === 0 ? (

            <div className="empty-transactions">

              <div className="empty-icon">
                💸
              </div>

              <h3>
                No transactions this month
              </h3>

              <p>
                Add your first income or expense
                for {selectedMonthName}.
              </p>

              <button
                className="empty-add-btn"
                onClick={() =>
                  setCurrentPage(
                    "add-expense"
                  )
                }
              >
                + Add Transaction
              </button>

            </div>

          ) : (

            monthlyTransactions
              .slice(0, 5)
              .map((transaction) => (

                <div
                  className="transaction"
                  key={transaction.id}
                >

                  <div
                    className={`transaction-icon ${
                      transaction.type ===
                      "income"
                        ? "income-transaction-icon"
                        : ""
                    }`}
                  >
                    {getCategoryIcon(
                      transaction.category
                    )}
                  </div>


                  <div className="transaction-info">

                    <h3>
                      {transaction.title}
                    </h3>

                    <p>
                      {formatCategory(
                        transaction.category
                      )}
                      {" "}•{" "}
                      {transaction.date}
                    </p>

                  </div>


                  <div className="transaction-actions">

                    <span
                      className={`transaction-amount ${
                        transaction.type ===
                        "income"
                          ? "income"
                          : "expense"
                      }`}
                    >

                      {transaction.type ===
                      "income"
                        ? "+"
                        : "-"}{" "}
                      ₹
                      {formatAmount(
                        transaction.amount
                      )}

                    </span>


                    <button
                      className="edit-btn"
                      onClick={() =>
                        startEditTransaction(
                          transaction
                        )
                      }
                      title="Edit transaction"
                    >
                      ✏️
                    </button>


                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteTransaction(
                          transaction.id
                        )
                      }
                      title="Delete transaction"
                    >
                      🗑️
                    </button>

                  </div>

                </div>

              ))

          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;