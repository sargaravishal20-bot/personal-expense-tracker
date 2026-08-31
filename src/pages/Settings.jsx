import { useRef, useState } from "react";

function Settings({ showToast }) {
  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem("currency") || "INR";
  });

  const fileInputRef = useRef(null);

  // -----------------------------
  // Save Settings
  // -----------------------------

  const handleSave = () => {
    localStorage.setItem("currency", currency);

    if (showToast) {
      showToast("Settings saved successfully!");
    }
  };

  // -----------------------------
  // Export Backup
  // -----------------------------

  const exportBackup = () => {
    try {
      const transactions = JSON.parse(
        localStorage.getItem("transactions") || "[]"
      );

      const monthlyBudgets = JSON.parse(
        localStorage.getItem("monthlyBudgets") || "{}"
      );

      const oldBudget = Number(
        localStorage.getItem("monthlyBudget") || 10000
      );

      const backupData = {
        app: "Personal Expense Tracker",
        version: "1.0",
        exportedAt: new Date().toISOString(),

        transactions,

        monthlyBudgets,

        // Keep old budget too for compatibility
        monthlyBudget: oldBudget,

        currency:
          localStorage.getItem("currency") || "INR",
      };

      const jsonData = JSON.stringify(
        backupData,
        null,
        2
      );

      const blob = new Blob(
        [jsonData],
        {
          type: "application/json",
        }
      );

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;

      link.download = `expense-tracker-backup-${new Date()
        .toISOString()
        .split("T")[0]}.json`;

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      URL.revokeObjectURL(url);

      if (showToast) {
        showToast(
          "Backup exported successfully!"
        );
      }
    } catch (error) {
      console.error(
        "Backup export failed:",
        error
      );

      if (showToast) {
        showToast(
          "Could not export backup.",
          "error"
        );
      }
    }
  };

  // -----------------------------
  // Import Backup
  // -----------------------------

  const importBackup = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const backupData = JSON.parse(
          e.target.result
        );

        // Basic validation
        if (
          !backupData ||
          !Array.isArray(
            backupData.transactions
          )
        ) {
          throw new Error(
            "Invalid backup file"
          );
        }

        const confirmed = window.confirm(
          "Importing this backup will replace your current transactions and budget data. Continue?"
        );

        if (!confirmed) {
          event.target.value = "";
          return;
        }

        // Restore transactions
        localStorage.setItem(
          "transactions",
          JSON.stringify(
            backupData.transactions
          )
        );

        // Restore month-wise budgets
        if (
          backupData.monthlyBudgets &&
          typeof backupData.monthlyBudgets ===
            "object"
        ) {
          localStorage.setItem(
            "monthlyBudgets",
            JSON.stringify(
              backupData.monthlyBudgets
            )
          );
        } else {
          localStorage.removeItem(
            "monthlyBudgets"
          );
        }

        // Restore old budget if available
        if (
          backupData.monthlyBudget !==
          undefined
        ) {
          localStorage.setItem(
            "monthlyBudget",
            String(
              backupData.monthlyBudget
            )
          );
        }

        // Restore currency
        if (backupData.currency) {
          localStorage.setItem(
            "currency",
            backupData.currency
          );
        }

        if (showToast) {
          showToast(
            "Backup imported successfully!"
          );
        }

        setTimeout(() => {
          window.location.reload();
        }, 700);
      } catch (error) {
        console.error(
          "Import failed:",
          error
        );

        if (showToast) {
          showToast(
            "Invalid backup file.",
            "error"
          );
        }
      }
    };

    reader.readAsText(file);

    event.target.value = "";
  };

  // -----------------------------
  // Clear All Data
  // -----------------------------

  const clearAllData = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete ALL transactions and saved budgets? This action cannot be undone."
    );

    if (!confirmed) {
      return;
    }

    // Transactions
    localStorage.removeItem(
      "transactions"
    );

    // Month-wise budgets
    localStorage.removeItem(
      "monthlyBudgets"
    );

    // Old budget key
    localStorage.removeItem(
      "monthlyBudget"
    );

    if (showToast) {
      showToast(
        "All financial data has been cleared."
      );
    }

    setTimeout(() => {
      window.location.reload();
    }, 700);
  };

  return (
    <div className="settings-page">

      {/* Header */}

      <div className="settings-header">

        <h1>Settings</h1>

        <p>
          Manage your expense tracker
          preferences
        </p>

      </div>


      {/* General */}

      <div className="settings-card">

        <div className="settings-card-header">

          <h2>General</h2>

          <p>
            Configure your basic preferences
          </p>

        </div>


        <div className="settings-row">

          <div>

            <h3>Currency</h3>

            <p>
              Choose your preferred currency
            </p>

          </div>


          <select
            value={currency}
            onChange={(e) =>
              setCurrency(
                e.target.value
              )
            }
            className="settings-select"
          >

            <option value="INR">
              ₹ Indian Rupee (INR)
            </option>

            <option value="USD">
              $ US Dollar (USD)
            </option>

            <option value="EUR">
              € Euro (EUR)
            </option>

            <option value="GBP">
              £ British Pound (GBP)
            </option>

          </select>

        </div>


        <div className="settings-actions">

          <button
            className="save-settings-btn"
            onClick={handleSave}
          >
            Save Settings
          </button>

        </div>

      </div>


      {/* Backup */}

      <div className="settings-card">

        <div className="settings-card-header">

          <h2>Backup & Restore</h2>

          <p>
            Save your data or restore it later
          </p>

        </div>


        {/* Export */}

        <div className="settings-row">

          <div>

            <h3>
              Export Backup
            </h3>

            <p>
              Download transactions,
              budgets and settings
            </p>

          </div>


          <button
            className="save-settings-btn"
            onClick={exportBackup}
          >
            📦 Export Backup
          </button>

        </div>


        {/* Import */}

        <div className="settings-row">

          <div>

            <h3>
              Import Backup
            </h3>

            <p>
              Restore your saved app data
            </p>

          </div>


          <button
            className="save-settings-btn"
            onClick={() =>
              fileInputRef.current?.click()
            }
          >
            📥 Import Backup
          </button>

        </div>


        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={importBackup}
          style={{
            display: "none",
          }}
        />

      </div>


      {/* Data Management */}

      <div className="settings-card">

        <div className="settings-card-header">

          <h2>Data Management</h2>

          <p>
            Manage your stored financial data
          </p>

        </div>


        <div className="settings-row">

          <div>

            <h3>
              Clear All Data
            </h3>

            <p>
              Permanently remove all
              transactions and saved budgets
              from this browser
            </p>

          </div>


          <button
            className="danger-btn"
            onClick={clearAllData}
          >
            Clear Data
          </button>

        </div>

      </div>

    </div>
  );
}

export default Settings;