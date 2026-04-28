import React from "react";

function Contact() {
  return (
    <div style={cardStyle}>
      <h1> Contact Page</h1>
      <p>Email: example@gmail.com</p>
      <p>Phone: +91 12345 65498</p>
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

export default Contact;