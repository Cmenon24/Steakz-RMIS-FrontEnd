import api from "./api";

export async function createPayment(
  orderId: string,
  amount: number,
  paymentMethod: string
) {
  const response =
    await api.post(
      "/payments",
      {
        orderId,
        amount,
        paymentMethod
      }
    );

  return response.data;
}