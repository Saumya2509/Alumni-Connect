import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import bgImage from "../assets/slider.jpg";

function AdmissionForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    passingYear: "",
    caste: "",
    gender: "",
    marks12th: "",
    gujectMarks: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/addmissiondetails", { state: formData }); // Pass data to next page
    const existingAdmissions = JSON.parse(localStorage.getItem("admissions")) || [];

  
  const updatedAdmissions = [...existingAdmissions, formData];

 
  localStorage.setItem("admissions", JSON.stringify(updatedAdmissions));
  };

  const containerStyle = {
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  };

  const formStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    padding: "30px",
    borderRadius: "15px",
    maxWidth: "500px",
    width: "100%",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.3)",
  };

  const inputStyle = {
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    padding: "10px",
    width: "100%",
  };

  const labelStyle = {
    fontWeight: "bold",
    marginBottom: "5px",
  };

  const buttonStyle = {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "10px",
    width: "100%",
    fontWeight: "bold",
  };
  

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h3 className="text-center mb-4">Admission Form</h3>

        {/* All input fields same as before */}
        {/* ... (no change needed in the input fields, just the submit part) */}

        <div>
          <label style={labelStyle}>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>

        <div>
          <label style={labelStyle}>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>

        <div>
          <label style={labelStyle}>Passing Year</label>
          <select
            name="passingYear"
            value={formData.passingYear}
            onChange={handleChange}
            style={inputStyle}
            required
          >
            <option value="">Select Year</option>
            {[...Array(26).keys()].map((i) => (
              <option key={i + 2000} value={i + 2000}>
                {i + 2000}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={labelStyle}>Caste</label>
          <select
            name="caste"
            value={formData.caste}
            onChange={handleChange}
            style={inputStyle}
            required
          >
            <option value="">Select Caste</option>
            <option>SC</option>
            <option>ST</option>
            <option>OBC</option>
            <option>EWS</option>
            <option>General</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            style={inputStyle}
            required
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>12th Marks (%)</label>
          <input
            type="number"
            name="marks12th"
            value={formData.marks12th}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>

        <div>
          <label style={labelStyle}>GUJECT Marks</label>
          <input
            type="number"
            name="gujectMarks"
            value={formData.gujectMarks}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>

        <button type="submit" style={buttonStyle}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default AdmissionForm;
