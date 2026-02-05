// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "./components/Register";
import "./components/Register.css";
import Login from "./components/Login";
import "./components/Login.css";
import Bar from "./components/Bar";
import Dashboard from "./components/Dashboard";
import "./components/Dashboard.css";
import Home from "./components/Home";
import Alumni from "./components/Alumni";
import Forgetpassword from "./components/Forgetpassword";
import "./components/Forgetpassword.css";
import Apply from "./components/Apply";
import AddmissionDetails from "./components/AddmissionDetails";



// Page Wrappers
export function App() {
  const isLoggedIn = localStorage.getItem("loggedIn") === "true";
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
          
        <Route path="/bar" element={<Bar />} />
      <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/forgetpassword" element={<Forgetpassword />} />
          <Route path="/apply" element={<Apply />} />
           <Route path="/addmissiondetails" element={<AddmissionDetails />} />
          <Route
          path="/register"
          element={isLoggedIn ? <Register /> : <Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
    
  );
}




