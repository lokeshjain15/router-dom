import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "center",
      gap: "30px",
      padding: "15px",
      background: "#0f172a",
      color: "white",
      fontWeight: "bold"
    }}>
      <Link to="/" style={link}>Home</Link>
      <Link to="/about" style={link}>About</Link>
      <Link to="/contact" style={link}>Contact</Link>
      <Link to="/login" style={link}>Login</Link>
      <Link to="/dashboard" style={link}>Dashboard</Link>
    </nav>
  );
}

const link = {
  color: "white",
  textDecoration: "none"
};

export default Navbar;