import axios from "axios";
import React, { useState } from "react";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/send-otp", { email });
      if (res.data.success) {
        alert("OTP has been sent to your email.");
        // Optional: show OTP input field here
      } else {
        alert("Failed to send OTP");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Server error");
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <h2>Forgot Password?</h2>
        <p>Enter your registered email to receive a reset link.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Send Reset Link</button>
        </form>
        <a href="/login" className="back-link">Back to Login</a>
      </div>
    </div>
  );
}

export default ForgotPassword;
