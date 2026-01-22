import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ProtectedRoutes from "./util/ProtectedRoutes";
import PublicRoute from "./util/PublicRoute";

import Login from "./Pages/Login/Login";
import Dashboard from "./Pages/Dashboard/Dashboard";

export default function App() {
  const [isRightPanelActive, setIsRightPanelActive] = useState(false);

  return (
    <Router>
      <Routes>
        {/* PUBLIC ROUTE (Login) */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login
                isRightPanelActive={isRightPanelActive}
                setIsRightPanelActive={setIsRightPanelActive}
              />
            </PublicRoute>
          }
        />

        {/* PROTECTED ROUTES */}
        <Route element={<ProtectedRoutes />}>
          <Route path="/dashboard/*" element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}
