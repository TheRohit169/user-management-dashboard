import { describe, it, expect } from "vitest";
import { splitName, assignDepartment, mapApiUserToUser, formatFullName } from "../helpers";
import { DEPARTMENTS } from "../constants";

describe("splitName", () => {
  it("splits a standard two-word name into first and last", () => {
  expect(splitName("Leanne Graham")).toEqual({ firstName: "Leanne", lastName: "Graham" });
  });

  it("treats everything after the first space as the last name", () => {
  expect(splitName("Mary Jane Watson")).toEqual({
  firstName: "Mary",
  lastName: "Jane Watson",
  });
  });

  it("returns an empty last name when given a single word", () => {
  expect(splitName("Madonna")).toEqual({ firstName: "Madonna", lastName: "" });
  });

  it("trims surrounding whitespace before splitting", () => {
  expect(splitName("  Leanne Graham  ")).toEqual({
  firstName: "Leanne",
  lastName: "Graham",
  });
  });

  it("handles an empty string without throwing", () => {
  expect(splitName("")).toEqual({ firstName: "", lastName: "" });
  });
});

describe("assignDepartment", () => {
  it("deterministically returns the same department for the same id", () => {
  expect(assignDepartment(3)).toBe(assignDepartment(3));
  });

  it("returns a value from the known DEPARTMENTS list", () => {
  expect(DEPARTMENTS).toContain(assignDepartment(7));
  });

  it("wraps around using modulo for ids larger than the list length", () => {
  expect(assignDepartment(0)).toBe(assignDepartment(DEPARTMENTS.length));
  });
});

describe("mapApiUserToUser", () => {
  it("maps a raw JSONPlaceholder user into the app's flat user shape", () => {
  const apiUser = { id: 1, name: "Leanne Graham", email: "leanne@example.com" };
  const result = mapApiUserToUser(apiUser);

  expect(result.id).toBe(1);
  expect(result.firstName).toBe("Leanne");
  expect(result.lastName).toBe("Graham");
  expect(result.email).toBe("leanne@example.com");
  expect(DEPARTMENTS).toContain(result.department);
  });
});

describe("formatFullName", () => {
  it("joins first and last name with a single space", () => {
  expect(formatFullName({ firstName: "Leanne", lastName: "Graham" })).toBe("Leanne Graham");
  });

  it("does not leave a trailing space when last name is empty", () => {
  expect(formatFullName({ firstName: "Madonna", lastName: "" })).toBe("Madonna");
  });
});
