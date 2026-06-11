import { Link }
  from "react-router-dom";

import {
  useAuth
} from "../../context/AuthContext";

export default function Sidebar() {

  const { user } =
    useAuth();

  const role =
    user?.role;

  return (
    <aside
      style={{
        width: "260px",
        background: "#1F2937",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}
    >

      <div>

        <div
          style={{
            padding: "30px 20px",
            borderBottom:
              "1px solid #374151"
          }}
        >
          <h2>
            Steakz RMIS
          </h2>

          <p
            style={{
              color: "#9CA3AF",
              fontSize: "14px"
            }}
          >
            Enterprise Management
          </p>

          {user && (
            <p
              style={{
                color: "#D1D5DB",
                fontSize: "12px",
                marginTop: "10px"
              }}
            >
              {user.firstName}
              {" "}
              {user.lastName}
              <br />
              {user.role}
            </p>
          )}

        </div>

        <nav
          style={{
            padding: "20px"
          }}
        >

          <MenuLink
            to="/dashboard"
            label="Dashboard"
          />

          <MenuLink
            to="/orders"
            label="Orders"
          />

          {(role === "ADMIN" ||
            role === "BRANCH_MANAGER" ||
            role === "COOK" ||
            role === "SERVER") && (

            <MenuLink
              to="/kitchen"
              label="Kitchen"
            />

          )}

          {(role === "ADMIN" ||
            role === "HEADQUARTERS_MANAGER" ||
            role === "BRANCH_MANAGER" ||
            role === "COOK") && (

            <MenuLink
              to="/inventory"
              label="Inventory"
            />

          )}

          {(role === "ADMIN" ||
            role === "HEADQUARTERS_MANAGER" ||
            role === "BRANCH_MANAGER") && (

            <>
              <MenuLink
                to="/reports"
                label="Reports"
              />

              <MenuLink
                to="/menu"
                label="Menu"
              />

              <MenuLink
                to="/branches"
                label="Branches"
              />

              <MenuLink
                to="/users"
                label="Users"
              />
            </>

          )}

        </nav>

      </div>

      {(role === "ADMIN" ||
        role === "BRANCH_MANAGER" ||
        role === "SERVER") && (

        <div
          style={{
            padding: "20px"
          }}
        >

          <Link
            to="/orders"
            style={{
              display: "block",
              width: "100%",
              padding: "14px",
              background: "#B91C1C",
              color: "white",
              borderRadius: "8px",
              textDecoration: "none",
              textAlign: "center"
            }}
          >
            + New Order
          </Link>

        </div>

      )}

    </aside>
  );
}

function MenuLink({
  to,
  label
}: {
  to: string;
  label: string;
}) {

  return (
    <Link
      to={to}
      style={{
        display: "block",
        color: "white",
        textDecoration: "none",
        marginBottom: "20px"
      }}
    >
      {label}
    </Link>
  );
}