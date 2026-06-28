import axios from "axios";
import { API_URL } from "../utils/constants";
import { mapUserToApiPayload } from "../utils/helpers";


const client = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

export async function fetchUsers() {
  const response = await client.get("/");
  return response.data;
}

export async function createUser(user) {
  const payload = mapUserToApiPayload(user);
  const response = await client.post("/", payload);
  return { ...response.data, id: Date.now() };
}

export async function updateUser(id, user) {
  const payload = mapUserToApiPayload(user);
  const response = await client.put(`/${id}`, payload);
  return { ...response.data, id };
}

export async function deleteUser(id) {
  await client.delete(`/${id}`);
  return id;
}
