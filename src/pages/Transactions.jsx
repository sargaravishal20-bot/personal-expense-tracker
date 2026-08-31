import { useState } from "react";

function Transactions({
transactions,
deleteTransaction,
startEditTransaction,
setCurrentPage,
}) {
const [searchTerm, setSearchTerm] = useState("");
const [typeFilter, setTypeFilter] = useState("all");
const [categoryFilter, setCategoryFilter] = useState("all");
const [dateFilter, setDateFilter] = useState("all");
const [sortBy, setSortBy] = useState("newest");

// -----------------------------
// Category Icon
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
// Date Filter
// -----------------------------

const matchesDateFilter = (transactionDate) => {
if (dateFilter === "all") {
return true;
}


if (!transactionDate) {
  return false;
}

const transactionDateObj = new Date(
  transactionDate + "T00:00:00"
);

if (isNaN(transactionDateObj.getTime())) {
  return false;
}

const today = new Date();

today.setHours(0, 0, 0, 0);

if (dateFilter === "today") {
  return (
    transactionDateObj.getTime() ===
    today.getTime()
  );
}

if (dateFilter === "week") {
  const startOfWeek = new Date(today);

  const day = startOfWeek.getDay();

  const difference =
    day === 0 ? 6 : day - 1;

  startOfWeek.setDate(
    startOfWeek.getDate() - difference
  );

  return transactionDateObj >= startOfWeek;
}

if (dateFilter === "month") {
  return (
    transactionDateObj.getMonth() ===
      today.getMonth() &&
    transactionDateObj.getFullYear() ===
      today.getFullYear()
  );
}

return true;


};

// -----------------------------
// Filter + Sort Transactions
// -----------------------------

const filteredTransactions = transactions
.filter((transaction) => {
const search = searchTerm.toLowerCase();


  const title =
    transaction.title?.toLowerCase() || "";

  const category =
    transaction.category?.toLowerCase() || "";

  const matchesSearch =
    title.includes(search) ||
    category.includes(search);

  const matchesType =
    typeFilter === "all" ||
    transaction.type === typeFilter;

  const matchesCategory =
    categoryFilter === "all" ||
    transaction.category === categoryFilter;

  const matchesDate = matchesDateFilter(
    transaction.date
  );

  return (
    matchesSearch &&
    matchesType &&
    matchesCategory &&
    matchesDate
  );
})
.sort((a, b) => {
  if (sortBy === "newest") {
    return (
      new Date(b.date) -
      new Date(a.date)
    );
  }

  if (sortBy === "oldest") {
    return (
      new Date(a.date) -
      new Date(b.date)
    );
  }

  if (sortBy === "highest") {
    return (
      Number(b.amount) -
      Number(a.amount)
    );
  }

  if (sortBy === "lowest") {
    return (
      Number(a.amount) -
      Number(b.amount)
    );
  }

  return 0;
});


// -----------------------------
// CSV Export
// -----------------------------

const exportCSV = () => {
if (filteredTransactions.length === 0) {
alert("There are no transactions to export.");
return;
}


const headers = [
  "Title",
  "Amount",
  "Type",
  "Category",
  "Date",
  "Notes",
];

const rows = filteredTransactions.map(
  (transaction) => [
    transaction.title || "",
    Number(transaction.amount || 0),
    transaction.type || "",
    formatCategory(transaction.category),
    transaction.date || "",
    transaction.notes || "",
  ]
);

const escapeCSVValue = (value) => {
  const stringValue = String(value);

  return `"${stringValue.replace(
    /"/g,
    '""'
  )}"`;
};

const csvContent = [
  headers.map(escapeCSVValue).join(","),
  ...rows.map((row) =>
    row.map(escapeCSVValue).join(",")
  ),
].join("\n");

const blob = new Blob(
  [csvContent],
  {
    type: "text/csv;charset=utf-8;",
  }
);

const url = URL.createObjectURL(blob);

const link = document.createElement("a");

link.href = url;
link.download = `expense-tracker-${new Date()
  .toISOString()
  .split("T")[0]}.csv`;

document.body.appendChild(link);

link.click();

document.body.removeChild(link);

URL.revokeObjectURL(url);


};

return ( <div className="transactions-page">


  {/* Header */}

  <div className="transactions-page-header">

    <div>
      <h1>Transactions</h1>

      <p>
        View and manage all your transactions
      </p>
    </div>

    <div className="transactions-header-actions">

      <button
        className="export-csv-btn"
        onClick={exportCSV}
      >
        📥 Export CSV
      </button>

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


  {/* Search & Filters */}

  <div className="transactions-toolbar">

    <input
      type="text"
      placeholder="Search transactions..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
      className="transaction-search"
    />


    <div className="transaction-filters">

      {/* Type */}

      <select
        value={typeFilter}
        onChange={(e) =>
          setTypeFilter(e.target.value)
        }
        className="transaction-filter"
      >
        <option value="all">
          All Types
        </option>

        <option value="expense">
          Expenses
        </option>

        <option value="income">
          Income
        </option>
      </select>


      {/* Category */}

      <select
        value={categoryFilter}
        onChange={(e) =>
          setCategoryFilter(e.target.value)
        }
        className="transaction-filter"
      >
        <option value="all">
          All Categories
        </option>

        <option value="food">Food</option>
        <option value="shopping">Shopping</option>
        <option value="transport">Transport</option>
        <option value="bills">Bills</option>
        <option value="entertainment">
          Entertainment
        </option>
        <option value="health">Health</option>
        <option value="education">
          Education
        </option>
        <option value="salary">Salary</option>
        <option value="freelance">
          Freelance
        </option>
        <option value="business">
          Business
        </option>
        <option value="gift">Gift</option>
        <option value="other">Other</option>
      </select>


      {/* Date */}

      <select
        value={dateFilter}
        onChange={(e) =>
          setDateFilter(e.target.value)
        }
        className="transaction-filter"
      >
        <option value="all">
          All Dates
        </option>

        <option value="today">
          Today
        </option>

        <option value="week">
          This Week
        </option>

        <option value="month">
          This Month
        </option>
      </select>


      {/* Sort */}

      <select
        value={sortBy}
        onChange={(e) =>
          setSortBy(e.target.value)
        }
        className="transaction-filter"
      >
        <option value="newest">
          Newest First
        </option>

        <option value="oldest">
          Oldest First
        </option>

        <option value="highest">
          Highest Amount
        </option>

        <option value="lowest">
          Lowest Amount
        </option>
      </select>

    </div>

  </div>


  {/* Result Count */}

  <div className="transaction-result-count">

    Showing{" "}
    <strong>
      {filteredTransactions.length}
    </strong>{" "}
    of{" "}
    <strong>
      {transactions.length}
    </strong>{" "}
    transactions

  </div>


  {/* Transactions */}

  <div className="all-transactions-card">

    {filteredTransactions.length === 0 ? (

      <div className="empty-transactions">

        <div className="empty-icon">
          💸
        </div>

        <h3>
          {transactions.length === 0
            ? "No transactions yet"
            : "No matching transactions"}
        </h3>

        <p>
          {transactions.length === 0
            ? "Add your first transaction to get started."
            : "Try changing your search or filters."}
        </p>

        {transactions.length === 0 && (
          <button
            className="empty-add-btn"
            onClick={() =>
              setCurrentPage("add-expense")
            }
          >
            + Add Transaction
          </button>
        )}

      </div>

    ) : (

      filteredTransactions.map(
        (transaction) => (

          <div
            className="transaction"
            key={transaction.id}
          >

            <div
              className={`transaction-icon ${
                transaction.type === "income"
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
                )}{" "}
                • {transaction.date}
              </p>

            </div>


            <div className="transaction-actions">

              <span
                className={`transaction-amount ${
                  transaction.type === "income"
                    ? "income"
                    : "expense"
                }`}
              >

                {transaction.type === "income"
                  ? "+"
                  : "-"}{" "}
                ₹
                {Number(
                  transaction.amount
                ).toLocaleString("en-IN")}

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

        )
      )

    )}

  </div>

</div>


);
}

export default Transactions;
