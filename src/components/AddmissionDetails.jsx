import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Bar from "./Bar";
function AdmissionDetails() {
  const navigate = useNavigate();
  const [admissions, setAdmissions] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("admissions")) || [];
    setAdmissions(data);
  }, []);

  const outerStyle = {
    minHeight: "100vh",
    padding: "40px 20px",
    background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
  };

  const cardStyle = {
    backdropFilter: "blur(12px)",
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    borderRadius: "20px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
    maxWidth: "500px",
    margin: "20px auto",
    padding: "25px",
  };

  const listItemStyle = {
    background: "transparent",
    borderBottom: "1px solid #ddd",
    padding: "8px 0",
    fontSize: "15px",
  };

  const headingStyle = {
    textAlign: "center",
    color: "#333",
    fontWeight: "700",
    fontSize: "22px",
    marginBottom: "15px",
  };

  const labelStyle = {
    fontWeight: "bold",
    color: "#444",
  };

  const backButtonStyle = {
    marginTop: "20px",
    display: "block",
    marginLeft: "auto",
    marginRight: "auto",
    backgroundColor: "#007bff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    color: "#fff",
    fontWeight: "bold",
  };

  if (admissions.length === 0) {
    return (
      <div style={outerStyle}>
        <h3 className="text-center text-white">No admissions found.</h3>
        <button className="btn btn-light mt-3 d-block mx-auto" onClick={() => navigate("/apply")}>
          Go to Form
        </button>
      </div>
    );
  }

  return (
    <div className="bar">
      <Bar />
    <div style={outerStyle}>
      <h2 className="text-center mb-4 text-black">All Admission Submissions</h2>
      {admissions.map((formData, index) => (
        <div key={index} style={cardStyle}>
          <h4 style={headingStyle}>Student {index + 1}</h4>
          <ul className="list-group list-group-flush">
            <li style={listItemStyle}>
              <span style={labelStyle}>Full Name:</span> {formData.fullName}
            </li>
            <li style={listItemStyle}>
              <span style={labelStyle}>Email:</span> {formData.email}
            </li>
            <li style={listItemStyle}>
              <span style={labelStyle}>Passing Year:</span> {formData.passingYear}
            </li>
            <li style={listItemStyle}>
              <span style={labelStyle}>Caste:</span> {formData.caste}
            </li>
            <li style={listItemStyle}>
              <span style={labelStyle}>Gender:</span> {formData.gender}
            </li>
            <li style={listItemStyle}>
              <span style={labelStyle}>12th Marks:</span> {formData.marks12th}%
            </li>
            <li style={listItemStyle}>
              <span style={labelStyle}>GUJECT Marks:</span> {formData.gujectMarks}
            </li>
          </ul>
        </div>
      ))}
      <button style={backButtonStyle} onClick={() => navigate("/home")}>
        Back to Home
      </button>
    </div>



     </div>
  );
}

export default AdmissionDetails;







