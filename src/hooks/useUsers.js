import { useState, useEffect, useCallback } from "react";
import * as userService from "../api/userService";
import { mapApiUserToUser } from "../utils/helpers";

/**
 * Centralizes all user data + CRUD operations and their loading/error state.
 * Components consume this hook instead of talking to userService directly,
 * keeping API/state-management concerns out of the UI layer.
 */
export function useUsers() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUsers = useCallback(async () => {
  setIsLoading(true);
  setError(null);
  try {
  const apiUsers = await userService.fetchUsers();
  setUsers(apiUsers.map(mapApiUserToUser));
  } catch (err) {
  setError("Failed to load users. Please check your connection and try again.");
  } finally {
  setIsLoading(false);
  }
  }, []);

  useEffect(() => {
  loadUsers();
  }, [loadUsers]);

  const addUser = useCallback(async (newUser) => {
  setError(null);
  try {
  const created = await userService.createUser(newUser);
  const mapped = { ...newUser, id: created.id };
  setUsers((prev) => [mapped, ...prev]);
  return { success: true };
  } catch (err) {
  setError("Failed to add user. Please try again.");
  return { success: false };
  }
  }, []);

  const editUser = useCallback(async (id, updatedUser) => {
  setError(null);
  try {
  await userService.updateUser(id, updatedUser);
  setUsers((prev) =>
    prev.map((user) => (user.id === id ? { ...updatedUser, id } : user)),
  );
  return { success: true };
  } catch (err) {
  setError("Failed to update user. Please try again.");
  return { success: false };
  }
  }, []);

  const removeUser = useCallback(async (id) => {
  setError(null);
  try {
  await userService.deleteUser(id);
  setUsers((prev) => prev.filter((user) => user.id !== id));
  return { success: true };
  } catch (err) {
  setError("Failed to delete user. Please try again.");
  return { success: false };
  }
  }, []);

  return {
  users,
  isLoading,
  error,
  setError,
  reloadUsers: loadUsers,
  addUser,
  editUser,
  removeUser,
  };
}
