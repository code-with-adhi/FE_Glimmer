import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';

function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('glimmerToken');
    navigate('/'); // Redirect to login
  };

  // Simple inline styles for the nav
  const navStyle = {
    backgroundColor: '#f0f0f0',
    padding: '10px',
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
    marginBottom: '20px'
  };

  const linkStyle = {
    textDecoration: 'none',
    color: 'blue',
    fontWeight: 'bold'
  };

  const buttonStyle = {
    marginLeft: 'auto', // Pushes logout button to the right
    cursor: 'pointer'
  };

  return (
    <div>
      <nav style={navStyle}>
        <Link to="/feed" style={linkStyle}>Feed</Link>
        <Link to="/profile" style={linkStyle}>My Profile</Link>
        <Link to="/setup" style={linkStyle}>Top Picks</Link>
        
        <button onClick={handleLogout} style={buttonStyle}>
          Logout
        </button>
      </nav>

      {/* The <Outlet> is where React Router will render the current page */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;