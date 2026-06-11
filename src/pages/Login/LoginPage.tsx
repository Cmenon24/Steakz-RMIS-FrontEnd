import {
    useState
  } from "react";
  
  import {
    useNavigate
  } from "react-router-dom";
  
  import {
    useAuth
  } from "../../context/AuthContext";
  
  export default function LoginPage() {
  
    const navigate =
      useNavigate();
  
    const { login } =
      useAuth();
  
    const [email, setEmail] =
      useState("");
  
    const [password, setPassword] =
      useState("");
  
    const [error, setError] =
      useState("");
  
    async function handleSubmit(
      e: React.FormEvent
    ) {
  
      e.preventDefault();
  
      try {
  
        await login(
          email,
          password
        );
  
        navigate(
          "/dashboard"
        );
  
      } catch {
  
        setError(
          "Invalid credentials"
        );
      }
    }
  
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background:
            "#111827"
        }}
      >
        <div
          style={{
            width: "400px",
            background: "white",
            padding: "2rem",
            borderRadius: "12px"
          }}
        >
          <h1>
            Steakz RMIS
          </h1>
  
          <p>
            Restaurant Management System
          </p>
  
          <form
            onSubmit={
              handleSubmit
            }
          >
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
            />
  
            <br />
            <br />
  
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
            />
  
            <br />
            <br />
  
            <button
              type="submit"
            >
              Sign In
            </button>
          </form>
  
          {error && (
            <p>
              {error}
            </p>
          )}
        </div>
      </div>
    );
  }