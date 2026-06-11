import {
  useEffect,
  useState
} from "react";

import DashboardLayout
  from "../../components/layout/DashboardLayout";

import {
  getUsers
} from "../../services/users.service";

export default function UsersPage() {

  const [users, setUsers] =
    useState<any[]>([]);

  useEffect(() => {

    async function loadUsers() {

      try {

        const data =
          await getUsers();

        setUsers(data);

      } catch (error) {

        console.error(error);
      }
    }

    loadUsers();

  }, []);

  return (

    <DashboardLayout>

      <h1>
        User Management
      </h1>

      <p>
        Staff accounts and access roles
      </p>

      <table
        style={{
          width: "100%",
          background: "white",
          marginTop: "20px",
          borderRadius: "10px"
        }}
      >

        <thead>

          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Branch</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr key={user.id}>

              <td>
                {user.firstName}
                {" "}
                {user.lastName}
              </td>

              <td>
                {user.email}
              </td>

              <td>
                {user.role}
              </td>

              <td>
                {user.branch?.name}
              </td>

              <td>
                {user.isActive
                  ? "Active"
                  : "Inactive"}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </DashboardLayout>
  );
}