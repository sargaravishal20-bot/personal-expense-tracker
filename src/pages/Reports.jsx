import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

function Reports({ transactions = [] }) {
  // Total Income
  const totalIncome = transactions
    .filter(
      (transaction) =>
        transaction.type === "income"
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount || 0),
      0
    );

  // Total Expenses
  const totalExpenses = transactions
    .filter(
      (transaction) =>
        transaction.type === "expense"
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount || 0),
      0
    );

  // Balance
  const balance = totalIncome - totalExpenses;

  // Category Data
  const categoryTotals = {};

  transactions
    .filter(
      (transaction) =>
        transaction.type === "expense"
    )
    .forEach((transaction) => {
      const category =
        transaction.category || "other";

      if (!categoryTotals[category]) {
        categoryTotals[category] = 0;
      }

      categoryTotals[category] += Number(
        transaction.amount || 0
      );
    });

  const categoryData = Object.entries(
    categoryTotals
  )
    .map(([category, amount]) => ({
      category,
      name:
        category.charAt(0).toUpperCase() +
        category.slice(1),
      amount,
    }))
    .sort(
      (a, b) => b.amount - a.amount
    );

  // Monthly Data
  const monthlyTotals = {};

  transactions.forEach((transaction) => {
    if (!transaction.date) return;

    const date = new Date(
      transaction.date + "T00:00:00"
    );

    if (isNaN(date.getTime())) return;

    const month = date.toLocaleString(
      "en-IN",
      {
        month: "short",
        year: "numeric",
      }
    );

    if (!monthlyTotals[month]) {
      monthlyTotals[month] = {
        month,
        income: 0,
        expense: 0,
        sortDate: date.getTime(),
      };
    }

    if (transaction.type === "income") {
      monthlyTotals[month].income += Number(
        transaction.amount || 0
      );
    }

    if (transaction.type === "expense") {
      monthlyTotals[month].expense += Number(
        transaction.amount || 0
      );
    }
  });

  const monthlyData = Object.values(
    monthlyTotals
  ).sort(
    (a, b) => a.sortDate - b.sortDate
  );

  // Helpers
  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString(
      "en-IN"
    );

  const categoryIcons = {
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

  const chartColors = [
    "#6d28d9",
    "#8b5cf6",
    "#a78bfa",
    "#c4b5fd",
    "#7c3aed",
    "#5b21b6",
    "#9333ea",
    "#4c1d95",
  ];

  const highestCategory =
    categoryData.length > 0
      ? categoryData[0]
      : null;

  return (
    <div className="reports-page">

      {/* Header */}

      <div className="reports-header">
        <div>
          <h1>Reports</h1>

          <p>
            Understand your financial activity
          </p>
        </div>
      </div>


      {/* Summary Cards */}

      <div className="reports-summary-grid">

        <div className="reports-summary-card">
          <span className="reports-summary-icon">
            💰
          </span>

          <div>
            <p>Total Income</p>

            <h2>
              ₹{formatAmount(totalIncome)}
            </h2>
          </div>
        </div>


        <div className="reports-summary-card">
          <span className="reports-summary-icon">
            💸
          </span>

          <div>
            <p>Total Expenses</p>

            <h2>
              ₹{formatAmount(totalExpenses)}
            </h2>
          </div>
        </div>


        <div className="reports-summary-card">
          <span className="reports-summary-icon">
            💳
          </span>

          <div>
            <p>Net Balance</p>

            <h2>
              ₹{formatAmount(balance)}
            </h2>
          </div>
        </div>


        <div className="reports-summary-card">
          <span className="reports-summary-icon">
            🏆
          </span>

          <div>
            <p>Top Spending</p>

            <h2>
              {highestCategory
                ? highestCategory.name
                : "None"}
            </h2>
          </div>
        </div>

      </div>


      {/* Monthly Income vs Expenses */}

      <div className="reports-section">

        <div className="section-header">
          <div>
            <h2>
              Monthly Income vs Expenses
            </h2>

            <p>
              Compare your financial activity
              month by month
            </p>
          </div>
        </div>


        <div className="reports-chart-card">

          {monthlyData.length === 0 ? (

            <div className="empty-transactions">

              <div className="empty-icon">
                📊
              </div>

              <h3>
                No report data yet
              </h3>

              <p>
                Add transactions to generate
                your report.
              </p>

            </div>

          ) : (

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <BarChart
                data={monthlyData}
                margin={{
                  top: 20,
                  right: 20,
                  left: 10,
                  bottom: 5,
                }}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="month"
                />

                <YAxis />

                <Tooltip
                  formatter={(value) =>
                    `₹${Number(
                      value
                    ).toLocaleString(
                      "en-IN"
                    )}`
                  }
                />

                <Bar
                  dataKey="income"
                  name="Income"
                  fill="#16a34a"
                  radius={[
                    6,
                    6,
                    0,
                    0,
                  ]}
                />

                <Bar
                  dataKey="expense"
                  name="Expenses"
                  fill="#dc2626"
                  radius={[
                    6,
                    6,
                    0,
                    0,
                  ]}
                />

              </BarChart>

            </ResponsiveContainer>

          )}

        </div>

      </div>


      {/* Expense Breakdown + Categories */}

      <div className="reports-category-grid">

        {/* Expense Breakdown */}

        <div className="reports-section">

          <div className="section-header">

            <div>
              <h2>
                Expense Breakdown
              </h2>

              <p>
                Where your money is going
              </p>
            </div>

          </div>


          <div className="reports-chart-card">

            {categoryData.length === 0 ? (

              <div className="empty-transactions">

                <div className="empty-icon">
                  🍕
                </div>

                <h3>
                  No expenses yet
                </h3>

                <p>
                  Add an expense to see your
                  spending breakdown.
                </p>

              </div>

            ) : (

              <ResponsiveContainer
                width="100%"
                height={330}
              >

                <PieChart>

                  <Pie
                    data={categoryData}
                    dataKey="amount"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={105}
                    innerRadius={60}
                    paddingAngle={3}
                  >

                    {categoryData.map(
                      (entry, index) => (
                        <Cell
                          key={entry.category}
                          fill={
                            chartColors[
                              index %
                                chartColors.length
                            ]
                          }
                        />
                      )
                    )}

                  </Pie>

                  <Tooltip
                    formatter={(value) =>
                      `₹${Number(
                        value
                      ).toLocaleString(
                        "en-IN"
                      )}`
                    }
                  />

                  <Legend />

                </PieChart>

              </ResponsiveContainer>

            )}

          </div>

        </div>


        {/* Spending Categories */}

        <div className="reports-section">

          <div className="section-header">

            <div>
              <h2>
                Spending Categories
              </h2>

              <p>
                Highest spending categories
              </p>
            </div>

          </div>


          <div className="reports-category-list">

            {categoryData.length === 0 ? (

              <div className="empty-transactions">

                <p>
                  No category data available.
                </p>

              </div>

            ) : (

              categoryData.map((item) => {

                const percentage =
                  totalExpenses > 0
                    ? (item.amount /
                        totalExpenses) *
                      100
                    : 0;

                return (
                  <div
                    className="report-category-row"
                    key={item.category}
                  >

                    <div className="report-category-left">

                      <span className="report-category-icon">
                        {categoryIcons[
                          item.category
                        ] || "💰"}
                      </span>

                      <div>

                        <h3>
                          {item.name}
                        </h3>

                        <p>
                          {percentage.toFixed(
                            1
                          )}
                          % of expenses
                        </p>

                      </div>

                    </div>


                    <strong>
                      ₹
                      {formatAmount(
                        item.amount
                      )}
                    </strong>

                  </div>
                );
              })

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Reports;

