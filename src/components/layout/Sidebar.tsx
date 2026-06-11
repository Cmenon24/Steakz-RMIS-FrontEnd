import { Link }
  from "react-router-dom";

export default function Sidebar() {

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

          <MenuLink
            to="/kitchen"
            label="Kitchen"
          />

          <MenuLink
            to="/inventory"
            label="Inventory"
          />

          <MenuLink
            to="/reports"
            label="Reports"
          />

          <MenuLink
            to="/users"
            label="Users"
          />

          <MenuLink
            to="/branches"
            label="Branches"
          />

          <MenuLink
            to="/menu"
            label="Menu"
          />

        </nav>

      </div>

      <div
        style={{
          padding: "20px"
        }}
      >
        <button
          style={{
            width: "100%",
            padding: "14px",
            background: "#B91C1C",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          + New Order
        </button>
      </div>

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