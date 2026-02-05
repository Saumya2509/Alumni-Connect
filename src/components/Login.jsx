import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Bar from "./Bar.jsx";
import logo from "../assets/scet.webp";
import { Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showMessageModal, setShowMessageModal] = useState(false);

  const showCustomMessage = (msg) => {
    setMessage(msg);
    setShowMessageModal(true);
  };

  const hideCustomMessage = () => {
    setMessage("");
    setShowMessageModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    hideCustomMessage();

    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      if (response.data.success) {
        localStorage.setItem("loggedIn", "true");
        showCustomMessage("Login successful!");
        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      } else {
        showCustomMessage("Invalid credentials. Please check your email and password.");
      }
    } catch (error) {
      if (error.response?.data?.message) {
        showCustomMessage(`Login failed: ${error.response.data.message}`);
      } else {
        showCustomMessage("Login failed. Server may be down.");
      }
    }
  };

  const myStyle = {
    backgroundImage: `url(${logo})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    boxSizing: "border-box",
    backdropFilter: "blur(6px)",
  };

  const cardStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: "20px",
    padding: "30px",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  };

  const linkStyle = {
    fontSize: "0.9rem",
    color: "#007bff",
    textDecoration: "none",
  };

  const formBottomStyle = {
    marginTop: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    alignItems: "flex-start",
  };

  return (
    <div className="bar">
      <Bar />
      <div style={myStyle}>
        <div style={cardStyle}>
          <h2 className="text-center mb-4" style={{ color: "#333", fontWeight: "bold" }}>
            Login
          </h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label style={{ color: "black" }}>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label style={{ color: "black" }}>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicCheckbox">
              <Form.Check style={{ color: "black" }} type="checkbox" label="Remember me" />
            </Form.Group>

            <Button variant="primary" type="submit" style={{ borderRadius: "10px", width: "100%" }}>
              Login
            </Button>

            <div style={formBottomStyle}>
              <Link to="/register" style={linkStyle}>
                New here? Register
              </Link>
              <Link to="/forgetpassword" style={{ ...linkStyle, fontSize: "0.8rem" }}>
                Forgot Password?
              </Link>
            </div>
          </Form>
        </div>
      </div>

      {showMessageModal && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            zIndex: 1000,
            textAlign: "center",
            color: "#333",
          }}
        >
          <p>{message}</p>
          <Button variant="secondary" onClick={hideCustomMessage}>
            Close
          </Button>
        </div>
      )}
    </div>
  );
}

export default Login;