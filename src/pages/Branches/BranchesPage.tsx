import {
    useEffect,
    useState
  } from "react";
  
  import DashboardLayout
    from "../../components/layout/DashboardLayout";
  
  import {
    getBranches
  } from "../../services/branch.service";
  
  export default function BranchesPage() {
  
    const [branches, setBranches] =
      useState<any[]>([]);
  
    useEffect(() => {
  
      async function load() {
  
        try {
  
          const data =
            await getBranches();
  
          console.log(data);
  
          setBranches(
            data.branches || data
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
          Branch Management
        </h1>
  
        <p>
          Steakz UK Locations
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
  
          {branches.map((branch) => (
  
            <div
              key={branch.id}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                border: "1px solid #ddd"
              }}
            >
  
              <h3>
                {branch.name}
              </h3>
  
              <p>
                {branch.location}
              </p>
  
            </div>
  
          ))}
  
        </div>
  
      </DashboardLayout>
  
    );
  }