import {
  useEffect,
  useState
} from "react";

import DashboardLayout
  from "../../components/layout/DashboardLayout";

import {
  getInventoryItems,
  stockInInventory,
  adjustInventory
} from "../../services/inventory.service";

import {
  useAuth
} from "../../context/AuthContext";

export default function InventoryPage() {

  const [items, setItems] =
    useState<any[]>([]);

  const { user } =
    useAuth();

  async function loadInventory() {

    try {

      const data =
        await getInventoryItems();

      setItems(data);

    } catch (error) {

      console.error(error);
    }
  }

  useEffect(() => {

    loadInventory();

  }, []);

  async function handleStockIn(
    id: string
  ) {

    const amount =
      Number(
        prompt(
          "Quantity Received"
        )
      );

    if (!amount) {
      return;
    }

    try {

      await stockInInventory(
        id,
        amount
      );

      loadInventory();

    } catch (error) {

      console.error(error);
    }
  }

  async function handleAdjust(
    id: string
  ) {

    const amount =
      Number(
        prompt(
          "Adjustment (+/-)"
        )
      );

    if (
      amount === undefined ||
      Number.isNaN(amount)
    ) {
      return;
    }

    try {

      await adjustInventory(
        id,
        amount
      );

      loadInventory();

    } catch (error) {

      console.error(error);
    }
  }

  return (

    <DashboardLayout>

      <h1>
        Inventory Management
      </h1>

      <p>
        Inventory Records
      </p>

      <table
        style={{
          width: "100%",
          marginTop: "20px",
          background: "white"
        }}
      >

        <thead>

          <tr>
            <th>Item</th>
            <th>Branch</th>
            <th>Quantity</th>
            <th>Low Stock</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {items.map((item) => (

            <tr key={item.id}>

              <td>
                {item.inventoryItem?.name}
              </td>

              <td>
                {item.branch?.name}
              </td>

              <td>
                {item.quantityOnHand}
              </td>

              <td>
                {item.lowStockThreshold}
              </td>

              <td>

                {(user?.role ===
                  "BRANCH_MANAGER" ||
                  user?.role ===
                  "ADMIN") && (

                  <>
                    <button
                      onClick={() =>
                        handleStockIn(
                          item.id
                        )
                      }
                    >
                      Stock In
                    </button>

                    {" "}

                    <button
                      onClick={() =>
                        handleAdjust(
                          item.id
                        )
                      }
                    >
                      Adjust
                    </button>
                  </>

                )}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </DashboardLayout>
  );
}