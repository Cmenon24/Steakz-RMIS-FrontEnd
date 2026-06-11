import api from "./api";

export async function getDashboardMetrics() {

  const response =
    await api.get(
      "/reports/dashboard"
    );

  return response.data;
}

export async function getDailySalesReport() {

  const response =
    await api.get(
      "/reports/daily-sales"
    );

  return response.data;
}

export async function getBranchPerformance() {

  const response =
    await api.get(
      "/reports/branch-performance"
    );

  return response.data;
}

export async function getInventoryReport() {

  const response =
    await api.get(
      "/reports/inventory"
    );

  return response.data;
}