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

function Analytics({ transactions }) {

  // -----------------------------
  // Calculate totals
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

  const balance =
    totalIncome - totalExpenses;


  // -----------------------------
  // Category Icons
  // -----------------------------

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


  // -----------------------------
  // Category Names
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
  // Category Expense Data
  // -----------------------------

  const categoryData = {};

  transactions
    .filter(
      (transaction) =>
        transaction.type === "expense"
    )
    .forEach((transaction) => {

      const category =
        transaction.category || "other";

      if (!categoryData[category]) {
        categoryData[category] = {
          category,
          name: formatCategory(category),
          amount: 0,
        };
      }

      categoryData[category].amount +=
        Number(transaction.amount);
    });


  const categoryChartData =
    Object.values(categoryData);


  // -----------------------------
  // Monthly Data
  // -----------------------------

  const monthlyData = {};

  transactions.forEach((transaction) => {

    const date = new Date(
      transaction.date + "T00:00:00"
    );

    const month = date.toLocaleString(
      "en-IN",
      {
        month: "short",
        year: "numeric",
      }
    );

    if (!monthlyData[month]) {
      monthlyData[month] = {
        month,
        income: 0,
        expense: 0,
      };
    }

    if (transaction.type === "income") {
      monthlyData[month].income +=
        Number(transaction.amount);
    }

    if (transaction.type === "expense") {
      monthlyData[month].expense +=
        Number(transaction.amount);
    }
  });


  const chartData = Object.values(
    monthlyData
  ).sort(
    (a, b) =>
      new Date(`1 ${a.month}`) -
      new Date(`1 ${b.month}`)
  );


  // -----------------------------
  // Pie Chart Colors
  // -----------------------------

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


  return (
    <div className="analytics-page">

      {/* Header */}

      <div className="analytics-header">

        <div>

          <h1>
            Analytics
          </h1>

          <p>
            Track your income and spending
            over time
          </p>

        </div>

      </div>


      {/* Summary Cards */}

      <div className="analytics-summary-grid">

        {/* Income */}

        <div className="analytics-stat-card">

          <div className="analytics-stat-icon income-icon">
            💰
          </div>

          <div>

            <p>
              Total Income
            </p>

            <h2>
              ₹
              {totalIncome.toLocaleString(
                "en-IN"
              )}
            </h2>

          </div>

        </div>


        {/* Expenses */}

        <div className="analytics-stat-card">

          <div className="analytics-stat-icon expense-icon">
            💸
          </div>

          <div>

            <p>
              Total Expenses
            </p>

            <h2>
              ₹
              {totalExpenses.toLocaleString(
                "en-IN"
              )}
            </h2>

          </div>

        </div>


        {/* Balance */}

        <div className="analytics-stat-card">

          <div className="analytics-stat-icon balance-icon">
            💳
          </div>

          <div>

            <p>
              Balance
            </p>

            <h2>
              ₹
              {balance.toLocaleString(
                "en-IN"
              )}
            </h2>

          </div>

        </div>

      </div>


      {/* Monthly Overview */}

      <div className="analytics-chart-section">

        <div className="section-header">

          <div>

            <h2>
              Monthly Overview
            </h2>

            <p>
              Income vs expenses
            </p>

          </div>

        </div>


        <div className="analytics-chart-card">

          {chartData.length === 0 ? (

            <div className="empty-transactions">

              <div className="empty-icon">
                📊
              </div>

              <h3>
                No data available
              </h3>

              <p>
                Add transactions to see
                your monthly overview.
              </p>

            </div>

          ) : (

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <BarChart
                data={chartData}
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


      {/* Spending By Category */}

      <div className="analytics-category-section">

        <div className="section-header">

          <div>

            <h2>
              Spending by Category
            </h2>

            <p>
              See where your money is going
            </p>

          </div>

        </div>


        <div className="analytics-category-grid">

          {/* Pie Chart */}

          <div className="analytics-pie-card">

            {categoryChartData.length === 0 ? (

              <div className="empty-transactions">

                <div className="empty-icon">
                  💰
                </div>

                <h3>
                  No expenses yet
                </h3>

                <p>
                  Add an expense to see
                  category breakdown.
                </p>

              </div>

            ) : (

              <ResponsiveContainer
                width="100%"
                height={330}
              >

                <PieChart>

                  <Pie
                    data={categoryChartData}
                    dataKey="amount"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={105}
                    innerRadius={60}
                    paddingAngle={3}
                  >

                    {categoryChartData.map(
                      (entry, index) => (
                        <Cell
                          key={`cell-${index}`}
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


          {/* Category List */}

          <div className="analytics-category-list">

            {categoryChartData
              .sort(
                (a, b) =>
                  b.amount - a.amount
              )
              .map((item) => {

                const percentage =
                  totalExpenses > 0
                    ? (item.amount /
                        totalExpenses) *
                      100
                    : 0;

                return (
                  <div
                    className="category-row"
                    key={item.category}
                  >

                    <div className="category-row-left">

                      <span className="category-row-icon">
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
                          % of total expenses
                        </p>

                      </div>

                    </div>


                    <strong>
                      ₹
                      {item.amount.toLocaleString(
                        "en-IN"
                      )}
                    </strong>

                  </div>
                );
              })}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;