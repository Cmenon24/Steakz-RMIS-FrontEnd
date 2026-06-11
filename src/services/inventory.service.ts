import api from "./api";

export async function getInventoryItems() {
  const response =
    await api.get(
      "/inventory-records"
    );

  return response.data;
}

export async function stockInInventory(
  id: string,
  quantityReceived: number
) {

  const response =
    await api.post(
      `/inventory-records/${id}/stock-in`,
      {
        quantityReceived,
        notes: "Stock delivery"
      }
    );

  return response.data;
}

export async function adjustInventory(
  id: string,
  quantityChange: number
) {

  const response =
    await api.post(
      `/inventory-records/${id}/adjust`,
      {
        quantityChange,
        notes: "Inventory adjustment"
      }
    );

  return response.data;
}