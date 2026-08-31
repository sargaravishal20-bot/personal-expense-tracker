import { useEffect, useState } from "react";

function AddExpense({
  setCurrentPage,
  addTransaction,
  updateTransaction,
  editingTransaction,
  cancelEdit,
}) {
  const isEditing = Boolean(editingTransaction);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [type, setType] = useState("expense");

  const [errors, setErrors] = useState({});

  // Load existing transaction when editing
  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title);
      setAmount(editingTransaction.amount);
      setCategory(editingTransaction.category);
      setDate(editingTransaction.date);
      setNotes(editingTransaction.notes || "");
      setType(editingTransaction.type);
    } else {
      setTitle("");
      setAmount("");
      setCategory("");
      setDate("");
      setNotes("");
      setType("expense");
    }

    setErrors({});
  }, [editingTransaction]);

  const validateForm = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Please enter a title.";
    }

    if (!amount || Number(amount) <= 0) {
      newErrors.amount = "Amount must be greater than ₹0.";
    }

    if (!category) {
      newErrors.category = "Please select a category.";
    }

    if (!date) {
      newErrors.date = "Please select a date.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const transaction = {
      id: editingTransaction
        ? editingTransaction.id
        : Date.now(),

      title: title.trim(),
      amount: Number(amount),
      category,
      date,
      notes: notes.trim(),
      type,
    };

    if (isEditing) {
      updateTransaction(transaction);
    } else {
      addTransaction(transaction);
    }
  };

  return (
    <div className="add-expense-page">

      <div className="page-header">
        <div>
          <h1>
            {isEditing
              ? "Edit Transaction"
              : "Add Transaction"}
          </h1>

          <p>
            {isEditing
              ? "Update your transaction details"
              : "Record a new income or expense"}
          </p>
        </div>
      </div>


      <div className="expense-form-card">

        {/* Transaction Type */}

        <div className="transaction-type">
          <button
            type="button"
            className={
              type === "expense"
                ? "type-btn active expense-type"
                : "type-btn"
            }
            onClick={() => setType("expense")}
          >
            📉 Expense
          </button>

          <button
            type="button"
            className={
              type === "income"
                ? "type-btn active income-type"
                : "type-btn"
            }
            onClick={() => setType("income")}
          >
            📈 Income
          </button>
        </div>


        <form onSubmit={handleSubmit}>

          {/* Title */}

          <div className="form-group">
            <label>
              {type === "income"
                ? "Income Title"
                : "Expense Title"}{" "}
              *
            </label>

            <input
              type="text"
              placeholder={
                type === "income"
                  ? "e.g. Salary"
                  : "e.g. Grocery shopping"
              }
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);

                if (errors.title) {
                  setErrors({
                    ...errors,
                    title: "",
                  });
                }
              }}
            />

            {errors.title && (
              <span className="error-message">
                {errors.title}
              </span>
            )}
          </div>


          {/* Amount + Category */}

          <div className="form-row">

            <div className="form-group">

              <label>Amount *</label>

              <input
                type="number"
                placeholder="₹0"
                min="1"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);

                  if (errors.amount) {
                    setErrors({
                      ...errors,
                      amount: "",
                    });
                  }
                }}
              />

              {errors.amount && (
                <span className="error-message">
                  {errors.amount}
                </span>
              )}

            </div>


            <div className="form-group">

              <label>Category *</label>

              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);

                  if (errors.category) {
                    setErrors({
                      ...errors,
                      category: "",
                    });
                  }
                }}
              >

                <option value="">
                  Select category
                </option>

                {type === "expense" ? (
                  <>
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
                    <option value="other">Other</option>
                  </>
                ) : (
                  <>
                    <option value="salary">Salary</option>
                    <option value="freelance">Freelance</option>
                    <option value="business">Business</option>
                    <option value="gift">Gift</option>
                    <option value="other">Other</option>
                  </>
                )}

              </select>

              {errors.category && (
                <span className="error-message">
                  {errors.category}
                </span>
              )}

            </div>

          </div>


          {/* Date */}

          <div className="form-group">

            <label>Date *</label>

            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);

                if (errors.date) {
                  setErrors({
                    ...errors,
                    date: "",
                  });
                }
              }}
            />

            {errors.date && (
              <span className="error-message">
                {errors.date}
              </span>
            )}

          </div>


          {/* Notes */}

          <div className="form-group">

            <label>Notes</label>

            <textarea
              placeholder="Add a note (optional)"
              rows="4"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>

          </div>


          {/* Buttons */}

          <div className="form-actions">

            <button
              type="button"
              className="cancel-btn"
              onClick={
                isEditing
                  ? cancelEdit
                  : () => setCurrentPage("dashboard")
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-expense-btn"
            >
              {isEditing
                ? "Update Transaction"
                : "Save Transaction"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddExpense;