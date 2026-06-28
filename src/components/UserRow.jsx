import { FiEdit2, FiTrash2 } from "react-icons/fi";

export default function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr className="user-row">
      <td data-label="ID">{user.id}</td>

      <td data-label="First Name">{user.firstName}</td>

      <td data-label="Last Name">{user.lastName}</td>

      <td data-label="Email">{user.email}</td>

      <td data-label="Department">
        <span className="department-badge">
          {user.department}
        </span>
      </td>

      <td data-label="Actions" className="user-row__actions">
        <button
          type="button"
          className="btn btn--text"
          onClick={() => onEdit(user)}
        >
          <FiEdit2 size={14} />
          <span>Edit</span>
        </button>

        <button
          type="button"
          className="btn btn--text btn--danger"
          onClick={() => onDelete(user)}
        >
          <FiTrash2 size={14} />
          <span>Delete</span>
        </button>
      </td>
    </tr>
  );
}