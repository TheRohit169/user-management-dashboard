import { FiPlus } from "react-icons/fi";

export default function Header({ onAddUser, userCount }) {
  return (
    <header className="app-header">
      <div className="app-header__titles">
        <h1>User Management Dashboard</h1>

        <p>
          {userCount} {userCount === 1 ? "user" : "users"} on record
        </p>
      </div>

      <button type="button" className="btn btn--primary" onClick={onAddUser}>
        <FiPlus size={18} />
        Add User
      </button>
    </header>
  );
}