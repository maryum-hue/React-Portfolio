// src/components/Contact.jsx
import React from "react";
import "../styles/Client.css"; // We'll style it here

const ContactSection = () => {
  return (
    <div className="contact-card">
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:your-email@example.com" style={{textDecoration: 'none', color: 'white'}}>mabdullahmabdullah206@gmail.com</a>
      </p>
      <p>
        <strong>Phone:</strong>{" "}
        <a href="tel:+1234567890" style={{textDecoration: 'none', color: 'white'}}>+92 129206423</a>
      </p>
    </div>
  );
};

export default ContactSection;
