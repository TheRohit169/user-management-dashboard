import { useState, useEffect, useRef } from "react";
import { FiFilter } from "react-icons/fi";
import { DEPARTMENTS } from "../utils/constants";

const EMPTY_FILTERS = {
  firstName: "",
  lastName: "",
  email: "",
  department: "",
};

export default function FilterPopup({ activeFilters, onApply, onClear }) {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState(activeFilters || EMPTY_FILTERS);
  const popupRef = useRef(null);

  const activeFilterCount = Object.values(activeFilters || {}).filter(Boolean)
    .length;

  useEffect(() => {
    setDraft(activeFilters || EMPTY_FILTERS);
  }, [activeFilters]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  function handleFieldChange(field, value) {
    setDraft((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function handleApply() {
    onApply(draft);
    setIsOpen(false);
  }

  function handleClear() {
    setDraft(EMPTY_FILTERS);
    onClear();
    setIsOpen(false);
  }

  return (
    <div className="filter-popup" ref={popupRef}>
      <button
        type="button"
        className="btn btn--secondary"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <FiFilter size={16} />
        Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
      </button>

      {isOpen && (
        <div
          className="filter-popup__panel"
          role="dialog"
          aria-label="Filter users"
        >
          <div className="filter-popup__field">
            <label htmlFor="filter-firstName">First Name</label>
            <input
              id="filter-firstName"
              type="text"
              value={draft.firstName}
              onChange={(event) =>
                handleFieldChange("firstName", event.target.value)
              }
            />
          </div>

          <div className="filter-popup__field">
            <label htmlFor="filter-lastName">Last Name</label>
            <input
              id="filter-lastName"
              type="text"
              value={draft.lastName}
              onChange={(event) =>
                handleFieldChange("lastName", event.target.value)
              }
            />
          </div>

          <div className="filter-popup__field">
            <label htmlFor="filter-email">Email</label>
            <input
              id="filter-email"
              type="text"
              value={draft.email}
              onChange={(event) =>
                handleFieldChange("email", event.target.value)
              }
            />
          </div>

          <div className="filter-popup__field">
            <label htmlFor="filter-department">Department</label>
            <select
              id="filter-department"
              value={draft.department}
              onChange={(event) =>
                handleFieldChange("department", event.target.value)
              }
            >
              <option value="">All departments</option>
              {DEPARTMENTS.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-popup__actions">
            <button type="button" className="btn btn--text" onClick={handleClear}>
              Clear
            </button>

            <button
              type="button"
              className="btn btn--primary"
              onClick={handleApply}
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}