import { useState, useMemo, useEffect } from "react";
import { useUsers } from "./hooks/useUsers";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterPopup from "./components/FilterPopup";
import UserTable from "./components/UserTable";
import Pagination from "./components/Pagination";
import UserForm from "./components/UserForm";
import ConfirmDelete from "./components/ConfirmDelete";
import Modal from "./components/Modal";
import ErrorBanner from "./components/ErrorBanner";
import { DEFAULT_PAGE_SIZE } from "./utils/constants";

const EMPTY_FILTERS = {
  firstName: "",
  lastName: "",
  email: "",
  department: "",
};

export default function App() {
  const { users, isLoading, error, setError, addUser, editUser, removeUser } =
    useUsers();

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sortField, setSortField] = useState("firstName");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const [modalMode, setModalMode] = useState(null);
  const [activeUser, setActiveUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const searchedUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return users;
    }

    return users.filter(
      (user) =>
        user.firstName.toLowerCase().includes(query) ||
        user.lastName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    );
  }, [users, searchQuery]);

  const filteredUsers = useMemo(() => {
    return searchedUsers.filter((user) => {
      const firstNameMatches =
        !filters.firstName ||
        user.firstName.toLowerCase().includes(filters.firstName.toLowerCase());

      const lastNameMatches =
        !filters.lastName ||
        user.lastName.toLowerCase().includes(filters.lastName.toLowerCase());

      const emailMatches =
        !filters.email ||
        user.email.toLowerCase().includes(filters.email.toLowerCase());

      const departmentMatches =
        !filters.department || user.department === filters.department;

      return (
        firstNameMatches &&
        lastNameMatches &&
        emailMatches &&
        departmentMatches
      );
    });
  }, [searchedUsers, filters]);

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      const valueA = String(a[sortField]).toLowerCase();
      const valueB = String(b[sortField]).toLowerCase();
      const comparison = valueA.localeCompare(valueB);

      return sortOrder === "asc" ? comparison : -comparison;
    });
  }, [filteredUsers, sortField, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(sortedUsers.length / pageSize));

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedUsers.slice(startIndex, startIndex + pageSize);
  }, [sortedUsers, currentPage, pageSize]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  function handleSort(field) {
    if (field === sortField) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }

    setSortField(field);
    setSortOrder("asc");
  }

  function handleApplyFilters(newFilters) {
    setFilters(newFilters);
    setCurrentPage(1);
  }

  function handleClearFilters() {
    setFilters(EMPTY_FILTERS);
    setCurrentPage(1);
  }

  function handleSearchChange(value) {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  function handlePageSizeChange(size) {
    setPageSize(size);
    setCurrentPage(1);
  }

  function openAddModal() {
    setActiveUser(null);
    setModalMode("add");
  }

  function openEditModal(user) {
    setActiveUser(user);
    setModalMode("edit");
  }

  function openDeleteModal(user) {
    setActiveUser(user);
    setModalMode("delete");
  }

  function closeModal() {
    setModalMode(null);
    setActiveUser(null);
    setIsSubmitting(false);
  }

  async function handleFormSubmit(formData) {
    setIsSubmitting(true);

    const result =
      modalMode === "edit"
        ? await editUser(activeUser.id, formData)
        : await addUser(formData);

    setIsSubmitting(false);

    if (result.success) {
      closeModal();
    }
  }

  async function handleConfirmDelete() {
    setIsSubmitting(true);

    const result = await removeUser(activeUser.id);

    setIsSubmitting(false);

    if (result.success) {
      closeModal();
    }
  }

  return (
    <div className="app">
      <Header onAddUser={openAddModal} userCount={users.length} />

      <ErrorBanner message={error} onDismiss={() => setError(null)} />

      <div className="toolbar">
        <SearchBar value={searchQuery} onChange={handleSearchChange} />

        <FilterPopup
          activeFilters={filters}
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
        />
      </div>

      {isLoading ? (
        <div className="loading-state">
          <div className="spinner" aria-hidden="true" />
          <p>Loading users…</p>
        </div>
      ) : (
        <>
          <UserTable
            users={paginatedUsers}
            sortField={sortField}
            sortOrder={sortOrder}
            onSort={handleSort}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
          />

          <Pagination
            currentPage={currentPage}
            pageSize={pageSize}
            totalItems={sortedUsers.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={handlePageSizeChange}
          />
        </>
      )}

      {(modalMode === "add" || modalMode === "edit") && (
        <Modal onClose={closeModal}>
          <UserForm
            initialUser={modalMode === "edit" ? activeUser : null}
            onSubmit={handleFormSubmit}
            onCancel={closeModal}
            isSubmitting={isSubmitting}
          />
        </Modal>
      )}

      {modalMode === "delete" && (
        <Modal onClose={closeModal}>
          <ConfirmDelete
            user={activeUser}
            onConfirm={handleConfirmDelete}
            onCancel={closeModal}
            isDeleting={isSubmitting}
          />
        </Modal>
      )}
    </div>
  );
}