import type {
    ReactNode
  } from "react";
  
  import Sidebar
    from "./Sidebar";
  
  import Header
    from "./Header";
  
  export default function DashboardLayout({
    children,
  }: {
    children: ReactNode;
  }) {
    return (
      <div
        style={{
          display: "flex",
          background: "#F8FAFC",
          minHeight: "100vh",
        }}
      >
        <Sidebar />
  
        <div
          style={{
            flex: 1,
          }}
        >
          <Header />
  
          <main
            style={{
              padding: "30px",
            }}
          >
            {children}
          </main>
        </div>
      </div>
    );
  }