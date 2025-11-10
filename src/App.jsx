import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Layout from "./components/Layout.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import DiscoveryFeed from "./pages/DiscoveryFeed.jsx";
import MyProfile from "./pages/MyProfile.jsx";
import TopPicksSetup from "./pages/TopPicksSetup.jsx";

// The API base URL. Change this if your port is different.
export const API_URL = "http://localhost:8081";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      {/* These routes all use the <Layout> component which has the nav bar */}
      {/* They are also wrapped in <ProtectedRoute> */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="feed" element={<DiscoveryFeed />} />
        <Route path="profile" element={<MyProfile />} />
        <Route path="setup" element={<TopPicksSetup />} />
      </Route>

      {/* A simple 404 page */}
      <Route path="*" element={<h1>404: Page Not Found</h1>} />
    </Routes>
  );
}

export default App;
