import React from "react";

function Dashboard() {
  return (
    <div style={container}>
      <div style={card}>
        <h1> Dashboard</h1>
        <p>Welcome! You are logged in page </p>
      </div>
    </div>
  );
}

const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "90vh"
};

const card = {
  background: "white",
  padding: "40px",
  borderRadius: "15px",
  width: "320px",
  textAlign: "center",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
};

export default Dashboard;