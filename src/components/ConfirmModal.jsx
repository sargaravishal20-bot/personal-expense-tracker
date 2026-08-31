function ConfirmModal({
  title,
  message,
  onConfirm,
  onCancel,
}) {
  return (
    <div className="modal-overlay">
      <div className="confirm-modal">

        <div className="confirm-icon">
          ⚠️
        </div>

        <h2>{title}</h2>

        <p>{message}</p>

        <div className="confirm-actions">

          <button
            className="confirm-cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="confirm-delete-btn"
            onClick={onConfirm}
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}

export default ConfirmModal;