
import React from 'react';
import { Link } from 'react-router-dom';

function AlumniNavbar() {
  const navbarStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 40px',
    backgroundColor: '#1e1e2f',
    color: 'white',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    // position: 'sticky',
    
    top: 0,
    zIndex: 1000,
  };

  const brandStyle = {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: '#00d4ff',
    textDecoration: 'none',
  };

  const navLinksStyle = {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
  };

  const linkStyle = {
    fontSize: '1rem',
    color: 'white',
    textDecoration: 'none',
    padding: '8px 14px',
    borderRadius: '6px',
    transition: '0.3s',
  };

  const buttonStyle = {
    padding: '8px 16px',
    marginLeft: '10px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '0.95rem',
    transition: '0.3s',
  };

  return (
    <nav style={navbarStyle}>

      <Link to="/" style={brandStyle}>AlumniConnect</Link>
      <div style={navLinksStyle}>
        <Link to="/home" style={{ ...linkStyle, hover: {} }}>Home</Link>
        <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
        <Link to="/register">
          <button
            style={{
              ...buttonStyle,
              backgroundColor: 'transparent',
              color: '#00d4ff',
              border: '2px solid #00d4ff',
            }}
            onMouseOver={e => {
              e.target.style.backgroundColor = '#00d4ff';
              e.target.style.color = '#1e1e2f';
            }}
            onMouseOut={e => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#00d4ff';
            }}
          >
            Register
          </button>
        </Link>
        <Link to="/login">
          <button
            style={{
              ...buttonStyle,
              backgroundColor: '#00d4ff',
              color: '#1e1e2f',
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#00b8e6'}
            onMouseOut={e => e.target.style.backgroundColor = '#00d4ff'}
          >
            Login
          </button>
        </Link>
      </div>
    </nav>
  );
}

export default AlumniNavbar;








