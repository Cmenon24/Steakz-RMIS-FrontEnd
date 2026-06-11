import {
    createContext,
    useContext,
    useEffect,
    useState
  } from "react";
  
  import type {
    ReactNode
  } from "react";
  
  import { login as loginService }
    from "../services/auth.service";
  
  import type {
    User
  } from "../types/auth.types";
  
  interface AuthContextType {
    user: User | null;
    token: string | null;
  
    login: (
      email: string,
      password: string
    ) => Promise<void>;
  
    logout: () => void;
  
    isAuthenticated: boolean;
  }
  
  const AuthContext =
    createContext<AuthContextType | null>(
      null
    );
  
  export function AuthProvider({
    children
  }: {
    children: ReactNode;
  }) {
  
    const [user, setUser] =
      useState<User | null>(null);
  
    const [token, setToken] =
      useState<string | null>(null);
  
    useEffect(() => {
  
      const storedToken =
        localStorage.getItem("token");
  
      const storedUser =
        localStorage.getItem("user");
  
      if (
        storedToken &&
        storedUser
      ) {
        setToken(storedToken);
  
        setUser(
          JSON.parse(storedUser)
        );
      }
  
    }, []);
  
    async function login(
      email: string,
      password: string
    ) {
  
      const data =
        await loginService({
          email,
          password
        });
  
      localStorage.setItem(
        "token",
        data.token
      );
  
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );
  
      setToken(
        data.token
      );
  
      setUser(
        data.user
      );
    }
  
    function logout() {
  
      localStorage.removeItem(
        "token"
      );
  
      localStorage.removeItem(
        "user"
      );
  
      setToken(null);
  
      setUser(null);
    }
  
    return (
      <AuthContext.Provider
        value={{
          user,
          token,
          login,
          logout,
          isAuthenticated:
            !!token
        }}
      >
        {children}
      </AuthContext.Provider>
    );
  }
  
  export function useAuth() {
  
    const context =
      useContext(AuthContext);
  
    if (!context) {
      throw new Error(
        "useAuth must be used inside AuthProvider"
      );
    }
  
    return context;
  }