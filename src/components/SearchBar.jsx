export default function SearchBar({ value, onChange }) {
  return (
  <div className="search-bar">
  <span className="search-bar__icon" aria-hidden="true">
    🔍
  </span>
  <input
    type="search"
    className="search-bar__input"
    placeholder="Search by first name, last name, or email…"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    aria-label="Search users"
  />
  </div>
  );
}
