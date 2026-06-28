// Shared constant values used across the application.
// Centralizing these here avoids magic strings/numbers scattered through components.

export const API_URL = "https://jsonplaceholder.typicode.com/users";

// JSONPlaceholder has no "department" field, so we assign one deterministically
// from a fixed list based on the user's id. This keeps the value stable across
// re-fetches instead of being randomized on every render.
export const DEPARTMENTS = [
  "Engineering",
  "Sales",
  "Marketing",
  "Human Resources",
  "Finance",
  "IT",
  "Customer Support",
  "Operations",
  "Legal",
  "Product",
];

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

export const DEFAULT_PAGE_SIZE = 10;

export const SORT_FIELDS = [
  { value: "firstName", label: "First Name" },
  { value: "lastName", label: "Last Name" },
  { value: "email", label: "Email" },
  { value: "department", label: "Department" },
];

export const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  department: DEPARTMENTS[0],
};
