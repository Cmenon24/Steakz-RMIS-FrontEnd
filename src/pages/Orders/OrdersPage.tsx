import {
  useEffect,
  useState
} from "react";

import DashboardLayout
  from "../../components/layout/DashboardLayout";

import {
  getOrders,
  createOrder
} from "../../services/orders.service";

import {
  createPayment
} from "../../services/payment.service";

import {
  useAuth
} from "../../context/AuthContext";

export default function OrdersPage() {

  const [orders, setOrders] =
    useState<any[]>([]);

  const { user } =
    useAuth();

  async function loadOrders() {

    try {

      const data =
        await getOrders();

      setOrders(data);

    } catch (error) {

      console.error(error);
    }
  }

  useEffect(() => {

    loadOrders();

  }, []);

  async function handleCreateOrder() {

    if (!user) return;

    try {

      await createOrder(
        user.branchId!,
        "ebc928fa-24c1-452b-97e6-35300599dfec",
        user.id
      );

      await loadOrders();

      alert(
        "Order created"
      );

    } catch (error) {

      console.error(error);

      alert(
        "Failed to create order"
      );
    }
  }

  async function handlePayment(
    order: any
  ) {

    const method =
      prompt(
        "Payment Method (CASH or CARD)"
      );

    if (!method) {
      return;
    }

    const amount =
      Number(
        prompt(
          "Payment Amount"
        )
      );

    if (!amount) {
      return;
    }

    try {

      await createPayment(
        order.id,
        amount,
        method
      );

      await loadOrders();

      alert(
        "Payment recorded"
      );

    } catch (error) {

      console.error(error);

      alert(
        "Payment failed"
      );
    }
  }

  return (

    <DashboardLayout>

      <h1>
        Orders Management
      </h1>

      <p>
        Live restaurant orders
      </p>

      {(user?.role === "SERVER" ||
        user?.role === "BRANCH_MANAGER" ||
        user?.role === "ADMIN") && (

        <button
          onClick={
            handleCreateOrder
          }
          style={{
            marginBottom:
              "20px",
            padding:
              "12px 20px"
          }}
        >
          + Create Order
        </button>

      )}

      <table
        style={{
          width: "100%",
          background:
            "white",
          borderCollapse:
            "collapse"
        }}
      >

        <thead>

          <tr>
            <th>Order</th>
            <th>Branch</th>
            <th>Table</th>
            <th>Server</th>
            <th>Status</th>
            <th>Payment</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {orders.map(
            (
              order,
              index
            ) => (

              <tr
                key={order.id}
              >

                <td>
                  ORD-
                  {1001 +
                    index}
                </td>

                <td>
                  {order.branch?.name}
                </td>

                <td>
                  Table{" "}
                  {
                    order.table
                      ?.tableNumber
                  }
                </td>

                <td>
                  {
                    order.server
                      ?.firstName
                  }
                </td>

                <td>
                  {order.status}
                </td>

                <td>

                  {order.payment
                    ? `£${order.payment.amount} (${order.payment.paymentMethod})`
                    : "Unpaid"}

                </td>

                <td>

                  {user?.role ===
                    "SERVER" &&
                    order.status ===
                      "COMPLETED" &&
                    !order.payment && (

                    <button
                      onClick={() =>
                        handlePayment(
                          order
                        )
                      }
                    >
                      Record Payment
                    </button>

                  )}

                </td>

              </tr>

            )
          )}

        </tbody>

      </table>

    </DashboardLayout>
  );
}