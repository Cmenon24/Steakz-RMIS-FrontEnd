import {
  useEffect,
  useState
} from "react";

import DashboardLayout
  from "../../components/layout/DashboardLayout";

import {
  getInventoryItems
} from "../../services/inventory.service";

export default function InventoryPage() {

  const [items, setItems] =
    useState<any[]>([]);

  useEffect(() => {

    async function load() {

      try {

        const data =
          await getInventoryItems();

        setItems(
          data.inventoryItems || data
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
        Inventory Management
      </h1>

      <p>
        Live inventory catalogue
      </p>

      <table
        style={{
          width: "100%",
          marginTop: "20px",
          background: "white",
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

            <th>Inventory Item</th>
            <th>Unit</th>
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
                {item.unitOfMeasure}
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
          Inventory Summary
        </h3>

        <p>
          Total Inventory Items:
          {" "}
          {items.length}
        </p>

      </div>

    </DashboardLayout>

  );
}