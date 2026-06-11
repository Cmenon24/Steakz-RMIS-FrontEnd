import api from "./api";

export async function getInventoryItems() {
  const response =
    await api.get("/inventory-items");

  return response.data;
}