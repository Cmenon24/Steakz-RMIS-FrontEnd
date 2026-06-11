import {
  useEffect,
  useState
} from "react";

import DashboardLayout
  from "../../components/layout/DashboardLayout";

import {
  getDashboardMetrics,
  getBranchPerformance
} from "../../services/report.service";

export default function DashboardPage() {

  const [metrics, setMetrics] =
    useState<any>(null);

  const [performance, setPerformance] =
    useState<any>(null);

  useEffect(() => {

    async function load() {

      try {

        const dashboardData =
          await getDashboardMetrics();

        const performanceData =
          await getBranchPerformance();

        setMetrics(
          dashboardData
        );

        setPerformance(
          performanceData
        );

      } catch (error) {

        console.error(error);
      }
    }

    load();

  }, []);

  return (

    <DashboardLayout>

      <h1
        style={{
          fontSize: "42px",
          marginBottom: "10px",
        }}
      >
        Daily Overview
      </h1>

      <p
        style={{
          color: "#6B7280",
          marginBottom: "30px",
        }}
      >
        Real-time performance metrics.
      </p>

      {metrics && (

        <>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(4,1fr)",
              gap: "20px",
            }}
          >

            <MetricCard
              title="Total Orders"
              value={
                metrics.totalOrders?.toString()
              }
            />

            <MetricCard
              title="Completed Orders"
              value={
                metrics.completedOrders?.toString()
              }
            />

            <MetricCard
              title="Total Sales"
              value={
                `£${metrics.totalSales}`
              }
            />

            <MetricCard
              title="Low Stock Items"
              value={
                metrics.lowStockItems?.toString()
              }
            />

          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(2,1fr)",
              gap: "20px",
              marginTop: "25px"
            }}
          >

            <div
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "12px"
              }}
            >

              <h3>
                Branch Performance
              </h3>

              {performance && (

                <>
                  <p>
                    Branch:
                    {" "}
                    {performance.branch}
                  </p>

                  <p>
                    Average Order Value:
                    {" "}
                    £
                    {performance.averageOrderValue?.toFixed(2)}
                  </p>
                </>

              )}

            </div>

            <div
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "12px"
              }}
            >

              <h3>
                System Status
              </h3>

              <p>
                API Connected
              </p>

              <p>
                Database Connected
              </p>

              <p>
                Steakz RMIS Operational
              </p>

            </div>

          </div>

        </>

      )}

    </DashboardLayout>
  );
}

function MetricCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {

  return (

    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        border: "1px solid #E5E7EB",
      }}
    >

      <h4>
        {title}
      </h4>

      <h2>
        {value}
      </h2>

    </div>

  );
}