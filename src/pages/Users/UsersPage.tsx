import {
  useEffect,
  useState
} from "react";

import DashboardLayout
  from "../../components/layout/DashboardLayout";

import {
  getUsers,
  createUser,
  updateUserStatus
} from "../../services/users.service";

import {
  useAuth
} from "../../context/AuthContext";

export default function UsersPage() {

  const [users, setUsers] =
    useState<any[]>([]);

  const { user } =
    useAuth();

  async function loadUsers() {

    try {

      const data =
        await getUsers();

      setUsers(data);

    } catch (error) {

      console.error(error);
    }
  }

  useEffect(() => {

    loadUsers();

  }, []);

  async function handleCreateUser() {

    try {

      const firstName =
        prompt("First Name");

      if (!firstName) return;

      const lastName =
        prompt("Last Name");

      if (!lastName) return;

      const email =
        prompt("Email");

      if (!email) return;

      const password =
        prompt("Password");

      if (!password) return;

      const role =
        prompt(
          "Role (SERVER, COOK, BRANCH_MANAGER)"
        );

      if (!role) return;

      await createUser({
        firstName,
        lastName,
        email,
        password,
        role,
        branchId:
          user?.branchId
      });

      await loadUsers();

      alert("User created");

    } catch (error) {

      console.error(error);

      alert("Failed to create user");
    }
  }

  async function handleToggleStatus(
    userId: string,
    currentStatus: boolean
  ) {

    try {

      await updateUserStatus(
        userId,
        !currentStatus
      );

      await loadUsers();

    } catch (error) {

      console.error(error);
    }
  }

  return (

    <DashboardLayout>

      <h1>
        User Management
      </h1>

      <p>
        Staff accounts and access roles
      </p>

      {user?.role === "ADMIN" && (

        <button
          onClick={handleCreateUser}
          style={{
            marginBottom: "20px",
            padding: "12px 20px"
          }}
        >
          + Create User
        </button>

      )}

      <table
        style={{
          width: "100%",
          background: "white",
          marginTop: "20px"
        }}
      >

        <thead>

          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Branch</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {users.map((userItem) => (

            <tr key={userItem.id}>

              <td>
                {userItem.firstName}
                {" "}
                {userItem.lastName}
              </td>

              <td>
                {userItem.email}
              </td>

              <td>
                {userItem.role}
              </td>

              <td>
                {userItem.branch?.name}
              </td>

              <td>
                {userItem.isActive
                  ? "Active"
                  : "Inactive"}
              </td>

              <td>

                {user?.role === "ADMIN" && (

                  <button
                    onClick={() =>
                      handleToggleStatus(
                        userItem.id,
                        userItem.isActive
                      )
                    }
                  >
                    {userItem.isActive
                      ? "Deactivate"
                      : "Activate"}
                  </button>

                )}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </DashboardLayout>
  );
}