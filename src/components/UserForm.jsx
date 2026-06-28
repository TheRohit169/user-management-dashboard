import { useState, useEffect } from "react";
import { EMPTY_FORM, DEPARTMENTS } from "../utils/constants";
import { validateUserForm, isFormValid } from "../utils/validators";

export default function UserForm({
  initialUser,
  onSubmit,
  onCancel,
  isSubmitting,
}) {
  const [formData, setFormData] = useState(initialUser || EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const isEditMode = Boolean(initialUser);

  useEffect(() => {
    setFormData(initialUser || EMPTY_FORM);
    setErrors({});
    setTouched({});
  }, [initialUser]);

  function handleChange(field, value) {
    const updatedFormData = {
      ...formData,
      [field]: value,
    };

    setFormData(updatedFormData);

    if (touched[field]) {
      setErrors(validateUserForm(updatedFormData));
    }
  }

  function handleBlur(field) {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));

    setErrors(validateUserForm(formData));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateUserForm(formData);

    setErrors(validationErrors);
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      department: true,
    });

    if (isFormValid(validationErrors)) {
      onSubmit(formData);
    }
  }

  return (
    <form className="user-form" onSubmit={handleSubmit} noValidate>
      <h2>{isEditMode ? "Edit User" : "Add User"}</h2>

      <div className="user-form__field">
        <label htmlFor="firstName">First Name</label>
        <input
          id="firstName"
          type="text"
          value={formData.firstName}
          onChange={(event) => handleChange("firstName", event.target.value)}
          onBlur={() => handleBlur("firstName")}
          aria-invalid={Boolean(touched.firstName && errors.firstName)}
        />
        {touched.firstName && errors.firstName && (
          <span className="form-error">{errors.firstName}</span>
        )}
      </div>

      <div className="user-form__field">
        <label htmlFor="lastName">Last Name</label>
        <input
          id="lastName"
          type="text"
          value={formData.lastName}
          onChange={(event) => handleChange("lastName", event.target.value)}
          onBlur={() => handleBlur("lastName")}
          aria-invalid={Boolean(touched.lastName && errors.lastName)}
        />
        {touched.lastName && errors.lastName && (
          <span className="form-error">{errors.lastName}</span>
        )}
      </div>

      <div className="user-form__field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(event) => handleChange("email", event.target.value)}
          onBlur={() => handleBlur("email")}
          aria-invalid={Boolean(touched.email && errors.email)}
        />
        {touched.email && errors.email && (
          <span className="form-error">{errors.email}</span>
        )}
      </div>

      <div className="user-form__field">
        <label htmlFor="department">Department</label>
        <select
          id="department"
          value={formData.department}
          onChange={(event) => handleChange("department", event.target.value)}
          onBlur={() => handleBlur("department")}
          aria-invalid={Boolean(touched.department && errors.department)}
        >
          {DEPARTMENTS.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>
        {touched.department && errors.department && (
          <span className="form-error">{errors.department}</span>
        )}
      </div>

      <div className="user-form__actions">
        <button type="button" className="btn btn--text" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : isEditMode ? "Save Changes" : "Add User"}
        </button>
      </div>
    </form>
  );
}