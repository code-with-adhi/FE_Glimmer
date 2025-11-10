import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("glimmerToken");
    navigate("/"); // Redirect to login
  };

  return (
    <div>
      <nav className="navbar">
        <Link to="/feed" className="nav-logo">
          Glimmer
        </Link>
        <div className="nav-links">
          <Link to="/feed" className="nav-link">
            Feed
          </Link>
          <Link to="/profile" className="nav-link">
            My Profile
          </Link>
          <Link to="/setup" className="nav-link">
            Top Picks
          </Link>
        </div>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </nav>

      {/* The <Outlet> renders the current page, wrapped in this main tag */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
