import { describe, it, expect } from "vitest";
import { validateUserForm, isFormValid } from "../validators";

const validForm = {
  firstName: "Ada",
  lastName: "Lovelace",
  email: "ada@example.com",
  department: "Engineering",
};

describe("validateUserForm", () => {
  it("returns no errors for a fully valid form", () => {
  expect(validateUserForm(validForm)).toEqual({});
  });

  it("flags a missing first name", () => {
  const errors = validateUserForm({ ...validForm, firstName: "" });
  expect(errors.firstName).toBeDefined();
  });

  it("flags a first name that is only whitespace", () => {
  const errors = validateUserForm({ ...validForm, firstName: " " });
  expect(errors.firstName).toBeDefined();
  });

  it("flags a missing last name", () => {
  const errors = validateUserForm({ ...validForm, lastName: "" });
  expect(errors.lastName).toBeDefined();
  });

  it("flags a missing email", () => {
  const errors = validateUserForm({ ...validForm, email: "" });
  expect(errors.email).toBeDefined();
  });

  it("flags an email missing the @ symbol", () => {
  const errors = validateUserForm({ ...validForm, email: "ada.example.com" });
  expect(errors.email).toBeDefined();
  });

  it("flags an email missing a domain extension", () => {
  const errors = validateUserForm({ ...validForm, email: "ada@example" });
  expect(errors.email).toBeDefined();
  });

  it("accepts a valid email with a subdomain", () => {
  const errors = validateUserForm({ ...validForm, email: "ada@mail.example.com" });
  expect(errors.email).toBeUndefined();
  });

  it("flags a missing department", () => {
  const errors = validateUserForm({ ...validForm, department: "" });
  expect(errors.department).toBeDefined();
  });
});

describe("isFormValid", () => {
  it("returns true when there are no error keys", () => {
  expect(isFormValid({})).toBe(true);
  });

  it("returns false when at least one error key is present", () => {
  expect(isFormValid({ email: "Invalid" })).toBe(false);
  });
});
