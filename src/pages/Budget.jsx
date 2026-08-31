import { useEffect, useMemo, useState } from "react";

function Budget({ transactions = [], showToast }) {
  const today = new Date();

  const currentMonth = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}`;

  const [selectedMonth, setSelectedMonth] =
    useState(currentMonth);

  // -----------------------------
  // Load month-wise budgets
  // -----------------------------

  const [budgets, setBudgets] = useState(() => {
    try {
      const savedBudgets =
        localStorage.getItem("monthlyBudgets");

      return savedBudgets
        ? JSON.parse(savedBudgets)
        : {};
    } catch (error) {
      console.error(
        "Could not load budgets:",
        error
      );

      return {};
    }
  });

  // -----------------------------
  // Selected month's budget
  // -----------------------------

  const selectedBudget =
    Number(budgets[selectedMonth]) || 10000;

  const [budgetInput, setBudgetInput] =
    useState(selectedBudget);

  // -----------------------------
  // Save budgets
  // -----------------------------

  useEffect(() => {
    localStorage.setItem(
      "monthlyBudgets",
      JSON.stringify(budgets)
    );
  }, [budgets]);

  // -----------------------------
  // Update budget input
  // when month changes
  // -----------------------------

  useEffect(() => {
    const monthBudget =
      Number(budgets[selectedMonth]) || 10000;

    setBudgetInput(monthBudget);
  }, [selectedMonth, budgets]);

  // -----------------------------
  // Last 12 months
  // -----------------------------

  const availableMonths = useMemo(() => {
    const months = [];
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );

    for (let i = 0; i < 12; i++) {
      const year = date.getFullYear();

      const month = String(
        date.getMonth() + 1
      ).padStart(2, "0");

      months.push(`${year}-${month}`);

      date.setMonth(
        date.getMonth() - 1
      );
    }

    return months;
  }, [currentMonth]);

  // -----------------------------
  // Selected month expenses
  // -----------------------------

  const monthlyExpenses = transactions
    .filter((transaction) => {
      if (transaction.type !== "expense") {
        return false;
      }

      if (!transaction.date) {
        return false;
      }

      return transaction.date.startsWith(
        selectedMonth
      );
    })
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount || 0),
      0
    );

  // -----------------------------
  // Selected month income
  // -----------------------------

  const monthlyIncome = transactions
    .filter((transaction) => {
      if (transaction.type !== "income") {
        return false;
      }

      if (!transaction.date) {
        return false;
      }

      return transaction.date.startsWith(
        selectedMonth
      );
    })
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount || 0),
      0
    );

  // -----------------------------
  // Budget calculations
  // -----------------------------

  const remaining =
    selectedBudget - monthlyExpenses;

  const percentage =
    selectedBudget > 0
      ? (monthlyExpenses / selectedBudget) * 100
      : 0;

  const progressWidth = Math.min(
    percentage,
    100
  );

  // -----------------------------
  // Selected month name
  // -----------------------------

  const selectedMonthName = new Date(
    `${selectedMonth}-01T00:00:00`
  ).toLocaleString("en-IN", {
    month: "long",
    year: "numeric",
  });

  // -----------------------------
  // Save budget
  // -----------------------------

  const handleBudgetSubmit = (e) => {
    e.preventDefault();

    const newBudget = Number(
      budgetInput
    );

    if (!newBudget || newBudget <= 0) {
      if (showToast) {
        showToast(
          "Please enter a valid budget amount.",
          "error"
        );
      }

      return;
    }

    setBudgets((prevBudgets) => ({
      ...prevBudgets,
      [selectedMonth]: newBudget,
    }));

    if (showToast) {
      showToast(
        `${selectedMonthName} budget saved successfully!`
      );
    }
  };

  // -----------------------------
  // Format amount
  // -----------------------------

  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString(
      "en-IN"
    );

  return (
    <div className="budget-page">

      {/* Header */}

      <div className="budget-header">

        <div>
          <h1>
            Monthly Budget
          </h1>

          <p>
            Manage your spending limit
            for each month
          </p>
        </div>


        {/* Month Selector */}

        <select
          className="budget-month-select"
          value={selectedMonth}
          onChange={(e) =>
            setSelectedMonth(
              e.target.value
            )
          }
        >

          {availableMonths.map(
            (month) => (
              <option
                key={month}
                value={month}
              >
                {new Date(
                  `${month}-01T00:00:00`
                ).toLocaleString(
                  "en-IN",
                  {
                    month: "long",
                    year: "numeric",
                  }
                )}
              </option>
            )
          )}

        </select>

      </div>


      {/* Budget Setup */}

      <div className="budget-card">

        <h2>
          Set Budget for{" "}
          {selectedMonthName}
        </h2>

        <form
          className="budget-form"
          onSubmit={
            handleBudgetSubmit
          }
        >

          <input
            type="number"
            min="1"
            value={budgetInput}
            onChange={(e) =>
              setBudgetInput(
                e.target.value
              )
            }
            placeholder="Enter budget amount"
          />

          <button type="submit">
            Save Budget
          </button>

        </form>

      </div>


      {/* Budget Overview */}

      <div className="budget-overview">

        {/* Budget */}

        <div className="budget-stat-card">

          <span className="budget-stat-icon">
            🎯
          </span>

          <div>

            <p>
              {selectedMonthName}
              {" "}Budget
            </p>

            <h2>
              ₹
              {formatAmount(
                selectedBudget
              )}
            </h2>

          </div>

        </div>


        {/* Spent */}

        <div className="budget-stat-card">

          <span className="budget-stat-icon">
            💸
          </span>

          <div>

            <p>
              Spent This Month
            </p>

            <h2>
              ₹
              {formatAmount(
                monthlyExpenses
              )}
            </h2>

          </div>

        </div>


        {/* Remaining */}

        <div className="budget-stat-card">

          <span className="budget-stat-icon">
            💰
          </span>

          <div>

            <p>
              Remaining
            </p>

            <h2
              className={
                remaining < 0
                  ? "budget-danger"
                  : "budget-success"
              }
            >
              ₹
              {formatAmount(
                Math.abs(remaining)
              )}
            </h2>

            {remaining < 0 && (
              <small>
                Over budget
              </small>
            )}

          </div>

        </div>

      </div>


      {/* Monthly Summary */}

      <div className="budget-card budget-month-summary">

        <div>

          <p>
            Income for{" "}
            {selectedMonthName}
          </p>

          <h2 className="budget-success">
            +₹
            {formatAmount(
              monthlyIncome
            )}
          </h2>

        </div>


        <div>

          <p>
            Expenses for{" "}
            {selectedMonthName}
          </p>

          <h2 className="budget-danger">
            -₹
            {formatAmount(
              monthlyExpenses
            )}
          </h2>

        </div>


        <div>

          <p>
            Monthly Balance
          </p>

          <h2>
            ₹
            {formatAmount(
              monthlyIncome -
                monthlyExpenses
            )}
          </h2>

        </div>

      </div>


      {/* Progress */}

      <div className="budget-progress-card">

        <div className="budget-progress-header">

          <div>

            <h2>
              {selectedMonthName}
              {" "}Progress
            </h2>

            <p>
              {percentage.toFixed(1)}%
              {" "}used
            </p>

          </div>

          <strong>
            {percentage.toFixed(0)}%
          </strong>

        </div>


        <div className="budget-progress">

          <div
            className={`budget-progress-bar ${
              percentage >= 100
                ? "over-budget"
                : percentage >= 80
                ? "near-budget"
                : ""
            }`}
            style={{
              width: `${progressWidth}%`,
            }}
          />

        </div>


        <p className="budget-message">

          {percentage >= 100
            ? "⚠️ You have exceeded your monthly budget."
            : percentage >= 80
            ? "⚠️ You're getting close to your monthly budget."
            : "✅ You're within your monthly budget."}

        </p>

      </div>

    </div>
  );
}

export default Budget;