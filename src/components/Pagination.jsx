import { PAGE_SIZE_OPTIONS } from "../utils/constants";

export default function Pagination({
  currentPage,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  function goTo(page) {
    const nextPage = Math.min(Math.max(1, page), totalPages);
    onPageChange(nextPage);
  }

  return (
    <div className="pagination">
      <div className="pagination__summary">
        Showing {startItem}–{endItem} of {totalItems}
      </div>

      <div className="pagination__controls">
        <label className="pagination__page-size">
          Rows per page:
          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>

        <div className="pagination__nav">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => goTo(currentPage - 1)}
            disabled={currentPage <= 1}
          >
            Previous
          </button>

          <span className="pagination__page-indicator">
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => goTo(currentPage + 1)}
            disabled={currentPage >= totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}