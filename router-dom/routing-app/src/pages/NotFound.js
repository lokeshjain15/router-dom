import React from "react";

function NotFound() {
  return (
    <div style={cardStyle}>
      <h1>404 ❌</h1>
      <p>Page Not Found</p>
    </div>
  );
}

const cardStyle = {
  background: "white",
  color: "black",
  padding: "40px",
  borderRadius: "15px",
  width: "320px",
  margin: "100px auto",
  textAlign: "center",
  boxShadow: "0 0 15px rgba(0,0,0,0.2)"
};

export default NotFound;