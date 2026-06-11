import { useNavigate }
  from "react-router-dom";

import { useAuth }
  from "../../context/AuthContext";

export default function Header() {

  const {
    user,
    logout
  } = useAuth();

  const navigate =
    useNavigate();

  function handleLogout() {

    logout();

    navigate("/login");
  }

  return (

    <header
      style={{
        background: "white",
        borderBottom: "1px solid #E5E7EB",
        padding: "20px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >

      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >

        <input
          placeholder="Search orders, inventory..."
          style={{
            width: "350px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #D1D5DB",
          }}
        />

        <strong
          style={{
            color: "#B91C1C",
          }}
        >
          London
        </strong>

      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px"
        }}
      >

        <div>

          <strong>
            {user?.firstName}
            {" "}
            {user?.lastName}
          </strong>

          <div
            style={{
              fontSize: "12px",
              color: "#6B7280",
            }}
          >
            {user?.role}
          </div>

        </div>

        <button
          onClick={handleLogout}
          style={{
            background: "#B91C1C",
            color: "white",
            border: "none",
            padding: "10px 16px",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>

      </div>

    </header>

  );
}