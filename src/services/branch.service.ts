import api from "./api";

export async function getBranches() {
  const response =
    await api.get("/branches");

  return response.data;
}