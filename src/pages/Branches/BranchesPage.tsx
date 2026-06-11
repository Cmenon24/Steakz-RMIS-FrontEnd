import {
  useEffect,
  useState
} from "react";

import DashboardLayout
  from "../../components/layout/DashboardLayout";

import {
  getBranches
} from "../../services/branch.service";

import {
  useAuth
} from "../../context/AuthContext";

export default function BranchesPage() {

  const [branches, setBranches] =
    useState<any[]>([]);

  const { user } =
    useAuth();

  useEffect(() => {

    async function load() {

      try {

        const data =
          await getBranches();

        let branchData =
          data.branches || data;

        if (
          user?.role ===
          "BRANCH_MANAGER"
        ) {

          branchData =
            branchData.filter(
              (branch: any) =>
                branch.id ===
                user.branchId
            );
        }

        setBranches(
          branchData
        );

      } catch (error) {

        console.error(error);
      }
    }

    load();

  }, [user]);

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
            "repeat(auto-fit,minmax(300px,1fr))",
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

            <h2>
              {branch.name}
            </h2>

            <p>
              {branch.location}
            </p>

            <hr />

            <p>
              Users:
              {" "}
              {branch.users?.length ?? 0}
            </p>

            <p>
              Tables:
              {" "}
              {branch.tables?.length ?? 0}
            </p>

          </div>

        ))}

      </div>

    </DashboardLayout>
  );
}