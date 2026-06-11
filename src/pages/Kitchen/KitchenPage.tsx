import {
  useEffect,
  useState
} from "react";

import DashboardLayout
  from "../../components/layout/DashboardLayout";

import {
  getOrders,
  updateOrderStatus
} from "../../services/orders.service";

import {
  useAuth
} from "../../context/AuthContext";

export default function KitchenPage() {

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

  async function handleStatusUpdate(
    orderId: string,
    status: string
  ) {

    try {

      await updateOrderStatus(
        orderId,
        status
      );

      loadOrders();

    } catch (error) {

      console.error(error);
    }
  }

  return (

    <DashboardLayout>

      <h1>
        Kitchen Display System
      </h1>

      <p>
        Live order preparation workflow
      </p>

      <table
        style={{
          width: "100%",
          background: "white",
          marginTop: "20px"
        }}
      >

        <thead>

          <tr>
            <th>Order</th>
            <th>Branch</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

        {orders
          .filter(
            (order) =>
              order.status === "NEW" ||
              order.status === "PREPARING" ||
              order.status === "READY"
          ).
          map((order, index) => (

            <tr key={order.id}>

              <td>
                ORD-{1001 + index}
              </td>

              <td>
                {order.branch?.name}
              </td>

              <td>
                {order.status}
              </td>

              <td>

                {user?.role === "COOK" &&
                  order.status === "NEW" && (

                  <button
                    onClick={() =>
                      handleStatusUpdate(
                        order.id,
                        "PREPARING"
                      )
                    }
                  >
                    Start Preparing
                  </button>

                )}

                {user?.role === "COOK" &&
                  order.status === "PREPARING" && (

                  <button
                    onClick={() =>
                      handleStatusUpdate(
                        order.id,
                        "READY"
                      )
                    }
                  >
                    Mark Ready
                  </button>

                )}

                {user?.role === "SERVER" &&
                  order.status === "READY" && (

                  <button
                    onClick={() =>
                      handleStatusUpdate(
                        order.id,
                        "COMPLETED"
                      )
                    }
                  >
                    Complete Order
                  </button>

                )}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </DashboardLayout>
  );
}