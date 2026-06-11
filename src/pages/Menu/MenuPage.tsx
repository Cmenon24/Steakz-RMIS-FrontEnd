import {
  useEffect,
  useState
} from "react";

import DashboardLayout
  from "../../components/layout/DashboardLayout";

import {
  getMenuItems
} from "../../services/menu.service";

export default function MenuPage() {

  const [items, setItems] =
    useState<any[]>([]);

  useEffect(() => {

    async function load() {

      try {

        const data =
          await getMenuItems();

        setItems(
          data.menuItems || data
        );

      } catch (error) {

        console.error(error);
      }
    }

    load();

  }, []);

  return (

    <DashboardLayout>

      <h1>
        Menu Management
      </h1>

      <p>
        Steakz restaurant menu catalogue
      </p>

      <table
        style={{
          width: "100%",
          background: "white",
          marginTop: "20px",
          borderCollapse: "collapse",
          borderRadius: "10px",
          overflow: "hidden"
        }}
      >

        <thead>

          <tr
            style={{
              background: "#F3F4F6"
            }}
          >

            <th>Menu Item</th>
            <th>Description</th>
            <th>Price</th>
            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {items.map((item) => (

            <tr key={item.id}>

              <td>
                {item.name}
              </td>

              <td>
                {item.description}
              </td>

              <td>
                £{item.price}
              </td>

              <td>
                {item.isActive
                  ? "Active"
                  : "Inactive"}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div
        style={{
          marginTop: "20px",
          background: "white",
          padding: "20px",
          borderRadius: "10px"
        }}
      >

        <h3>
          Menu Summary
        </h3>

        <p>
          Total Menu Items:
          {" "}
          {items.length}
        </p>

      </div>

    </DashboardLayout>

  );
}