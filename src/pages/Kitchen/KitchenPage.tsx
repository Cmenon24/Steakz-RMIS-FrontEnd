import {
  useEffect,
  useState
} from "react";

import DashboardLayout
  from "../../components/layout/DashboardLayout";

import {
  getOrders
} from "../../services/orders.service";

export default function KitchenPage() {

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
        Kitchen Display System
      </h1>

      <p>
        Live kitchen tickets
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(350px,1fr))",
          gap: "20px",
          marginTop: "20px"
        }}
      >

        {orders.map((order, index) => (

          <div
            key={order.id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              border: "1px solid #ddd"
            }}
          >

            <h2>
              ORD-{1001 + index}
            </h2>

            <p>
              Table {order.table?.tableNumber}
            </p>

            <p>
              Branch:
              {" "}
              {order.branch?.name}
            </p>

            <p>
              Status:
              {" "}
              {order.status}
            </p>

            <hr />

            <h4>
              Meal Items
            </h4>

            {order.meals?.map(
              (
                meal: any,
                mealIndex: number
              ) => (

                <div
                  key={mealIndex}
                  style={{
                    marginBottom: "10px"
                  }}
                >

                  <strong>
                    {meal.steak?.name}
                  </strong>

                  <br />

                  Side:
                  {" "}
                  {meal.side1?.name}

                </div>

              )
            )}

          </div>

        ))}

      </div>

    </DashboardLayout>
  );
}