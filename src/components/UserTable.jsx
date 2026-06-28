import UserRow from "./UserRow";
import { SORT_FIELDS } from "../utils/constants";

export default function UserTable({
  users,
  sortField,
  sortOrder,
  onSort,
  onEdit,
  onDelete,
}) {
  function renderSortIndicator(field) {
    if (sortField !== field) {
      return null;
    }

    return (
      <span className="sort-indicator">
        {sortOrder === "asc" ? "▲" : "▼"}
      </span>
    );
  }

  if (users.length === 0) {
    return (
      <div className="empty-state">
        <p>No users match the current search and filters.</p>
      </div>
    );
  }

  return (
    <div className="user-table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>

            {SORT_FIELDS.map((field) => (
              <th key={field.value}>
                <button
                  type="button"
                  className="user-table__sort-btn"
                  onClick={() => onSort(field.value)}
                >
                  {field.label}
                  {renderSortIndicator(field.value)}
                </button>
              </th>
            ))}

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}