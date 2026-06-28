// Client-side validation rules for the Add/Edit user form.
// Kept separate from UserForm.jsx so the validation logic is unit-testable
// in isolation and reusable if other forms need it later.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateUserForm(formData) {
  const errors = {};

  if (!formData.firstName || !formData.firstName.trim()) {
  errors.firstName = "First name is required.";
  } else if (formData.firstName.trim().length > 50) {
  errors.firstName = "First name must be 50 characters or fewer.";
  }

  if (!formData.lastName || !formData.lastName.trim()) {
  errors.lastName = "Last name is required.";
  } else if (formData.lastName.trim().length > 50) {
  errors.lastName = "Last name must be 50 characters or fewer.";
  }

  if (!formData.email || !formData.email.trim()) {
  errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(formData.email.trim())) {
  errors.email = "Enter a valid email address.";
  }

  if (!formData.department || !formData.department.trim()) {
  errors.department = "Department is required.";
  }

  return errors;
}

export function isFormValid(errors) {
  return Object.keys(errors).length === 0;
}
