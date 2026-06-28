import { formatFullName } from "../utils/helpers";

export default function ConfirmDelete({
  user,
  onConfirm,
  onCancel,
  isDeleting,
}) {
  return (
    <div className="confirm-delete">
      <h2>Delete User</h2>

      <p>
        Are you sure you want to delete{" "}
        <strong>{formatFullName(user)}</strong>? This action cannot be undone.
      </p>

      <div className="confirm-delete__actions">
        <button type="button" className="btn btn--text" onClick={onCancel}>
          Cancel
        </button>

        <button
          type="button"
          className="btn btn--danger"
          onClick={onConfirm}
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting…" : "Delete"}
        </button>
      </div>
    </div>
  );
}