import {
    useEffect,
    useState
  } from "react";
  
  import DashboardLayout
    from "../../components/layout/DashboardLayout";
  
  import {
    getOrders
  } from "../../services/orders.service";
  
  export default function OrdersPage() {
  
    const [orders, setOrders] =
      useState<any[]>([]);
  
    useEffect(() => {
  
      async function load() {
  
        try {
  
          const data =
            await getOrders();
  
          setOrders(data);
  
        } catch (error) {
  
          console.error(error);
        }
      }
  
      load();
  
    }, []);
  
    return (
  
      <DashboardLayout>
  
        <h1>
          Orders Management
        </h1>
  
        <p>
          Live restaurant orders
        </p>
  
        <table
          style={{
            width: "100%",
            background: "white",
            marginTop: "20px",
            borderCollapse: "collapse",
            borderRadius: "12px",
            overflow: "hidden"
          }}
        >
  
          <thead>
  
            <tr
              style={{
                background: "#F3F4F6"
              }}
            >
              <th>Order Number</th>
              <th>Branch</th>
              <th>Table</th>
              <th>Server</th>
              <th>Status</th>
              <th>Total</th>
            </tr>
  
          </thead>
  
          <tbody>
  
            {orders.map((order, index) => (
  
              <tr key={order.id}>
  
                <td>
                  ORD-{1001 + index}
                </td>
  
                <td>
                  {order.branch?.name}
                </td>
  
                <td>
                  Table {order.table?.tableNumber}
                </td>
  
                <td>
                  {order.server?.firstName}
                </td>
  
                <td>
                  {order.status}
                </td>
  
                <td>
                  £
                  {order.payment?.amount ??
                    "0.00"}
                </td>
  
              </tr>
  
            ))}
  
          </tbody>
  
        </table>
  
      </DashboardLayout>
    );
  }