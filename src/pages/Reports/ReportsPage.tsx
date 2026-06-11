import {
  useEffect,
  useState
} from "react";

import DashboardLayout
  from "../../components/layout/DashboardLayout";

import {
  getDailySalesReport,
  getBranchPerformance,
  getInventoryReport
} from "../../services/report.service";

export default function ReportsPage() {

  const [sales, setSales] =
    useState<any>(null);

  const [performance, setPerformance] =
    useState<any>(null);

  const [inventory, setInventory] =
    useState<any>(null);

  useEffect(() => {

    async function load() {

      try {

        const salesData =
          await getDailySalesReport();

        const performanceData =
          await getBranchPerformance();

        const inventoryData =
          await getInventoryReport();

        setSales(salesData);
        setPerformance(performanceData);
        setInventory(inventoryData);

      } catch (error) {

        console.error(error);
      }
    }

    load();

  }, []);

  return (

    <DashboardLayout>

      <h1>
        Operational Reports
      </h1>

      <p>
        Live business reporting
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "20px"
        }}
      >

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>Total Sales</h3>

          <h2>
            £
            {sales?.totalSales || 0}
          </h2>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>Total Payments</h3>

          <h2>
            {sales?.totalPayments || 0}
          </h2>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>Total Orders</h3>

          <h2>
            {performance?.totalOrders || 0}
          </h2>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>Completed Orders</h3>

          <h2>
            {performance?.completedOrders || 0}
          </h2>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>Average Order Value</h3>

          <h2>
            £
            {performance?.averageOrderValue?.toFixed(2) || "0.00"}
          </h2>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>Inventory Records</h3>

          <h2>
            {inventory?.totalInventoryRecords || 0}
          </h2>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>Low Stock Items</h3>

          <h2>
            {inventory?.lowStockItems || 0}
          </h2>
        </div>

      </div>

    </DashboardLayout>
  );
}