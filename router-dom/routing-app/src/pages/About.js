import React from "react";

function About() {
  return (
    <div style={cardStyle}>
      <h1> About Page</h1>
      <p>This app demonstrates client-side routing using React Router.</p>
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

export default About;