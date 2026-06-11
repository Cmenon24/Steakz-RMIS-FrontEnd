import api from "./api";

export async function getOrders() {
  const response =
    await api.get("/orders");

  return response.data;
}

export async function createOrder(
  branchId: string,
  tableId: string,
  serverId: string
) {

  const response =
    await api.post(
      "/orders",
      {
        branchId,
        tableId,
        serverId
      }
    );

  return response.data;
}

export async function updateOrderStatus(
  id: string,
  status: string
) {

  const response =
    await api.patch(
      `/orders/${id}/status`,
      { status }
    );

  return response.data;
}