import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import LoginPage
  from "../pages/Login/LoginPage";

import DashboardPage
  from "../pages/Dashboard/DashboardPage";

import OrdersPage
  from "../pages/Orders/OrdersPage";

import KitchenPage
  from "../pages/Kitchen/KitchenPage";

import InventoryPage
  from "../pages/Inventory/InventoryPage";

import ReportsPage
  from "../pages/Reports/ReportsPage";

import UsersPage
  from "../pages/Users/UsersPage";

import BranchesPage
  from "../pages/Branches/BranchesPage";

import MenuPage
  from "../pages/Menu/MenuPage";

import ProtectedRoute
  from "./ProtectedRoute";

export default function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <Navigate
              to="/login"
            />
          }
        />

        <Route
          path="/login"
          element={
            <LoginPage />
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrdersPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/kitchen"
          element={
            <ProtectedRoute>
              <KitchenPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/inventory"
          element={
            <ProtectedRoute>
              <InventoryPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <ReportsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <UsersPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/branches"
          element={
            <ProtectedRoute>
              <BranchesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/menu"
          element={
            <ProtectedRoute>
              <MenuPage />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  );
}