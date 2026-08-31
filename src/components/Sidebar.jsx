function Sidebar({
  currentPage,
  setCurrentPage,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-menu">

        {/* Dashboard */}
        <button
          className={
            currentPage === "dashboard"
              ? "menu-item active"
              : "menu-item"
          }
          onClick={() =>
            setCurrentPage("dashboard")
          }
        >
          🏠 Dashboard
        </button>


        {/* Add Expense */}
        <button
          className={
            currentPage === "add-expense"
              ? "menu-item active"
              : "menu-item"
          }
          onClick={() =>
            setCurrentPage("add-expense")
          }
        >
          💰 Add Expense
        </button>


        {/* Transactions */}
        <button
          className={
            currentPage === "transactions"
              ? "menu-item active"
              : "menu-item"
          }
          onClick={() =>
            setCurrentPage("transactions")
          }
        >
          💳 Transactions
        </button>


        {/* Reports */}
        <button
          className={
            currentPage === "reports"
              ? "menu-item active"
              : "menu-item"
          }
          onClick={() =>
            setCurrentPage("reports")
          }
        >
          📈 Reports
        </button>


        {/* Budget */}
        <button
          className={
            currentPage === "budget"
              ? "menu-item active"
              : "menu-item"
          }
          onClick={() =>
            setCurrentPage("budget")
          }
        >
          🎯 Budget
        </button>


        {/* Settings */}
        <button
          className={
            currentPage === "settings"
              ? "menu-item active"
              : "menu-item"
          }
          onClick={() =>
            setCurrentPage("settings")
          }
        >
          ⚙️ Settings
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;