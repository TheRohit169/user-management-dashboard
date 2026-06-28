import { DEPARTMENTS } from "./constants";

// JSONPlaceholder returns only a full name, so split it into
// firstName and lastName for use in the UI.
export function splitName(fullName = "") {
  const trimmed = fullName.trim();
  const firstSpaceIndex = trimmed.indexOf(" ");

  if (firstSpaceIndex === -1) {
    return {
      firstName: trimmed,
      lastName: "",
    };
  }

  return {
    firstName: trimmed.slice(0, firstSpaceIndex),
    lastName: trimmed.slice(firstSpaceIndex + 1),
  };
}

// Since the API doesn't provide departments, assign one locally
// based on the user's id so it stays consistent across reloads.
export function assignDepartment(id) {
  return DEPARTMENTS[id % DEPARTMENTS.length];
}

export function mapApiUserToUser(apiUser) {
  const { firstName, lastName } = splitName(apiUser.name);

  return {
    id: apiUser.id,
    firstName,
    lastName,
    email: apiUser.email,
    department: assignDepartment(apiUser.id),
  };
}

export function mapUserToApiPayload(user) {
  return {
    name: `${user.firstName} ${user.lastName}`.trim(),
    email: user.email,
    department: user.department,
  };
}

export function formatFullName(user) {
  return `${user.firstName} ${user.lastName}`.trim();
}