import React from 'react';
import { FaBuilding, FaUsers, FaBriefcase, FaBookOpen } from 'react-icons/fa';

const data = [
  { icon: <FaBuilding size={40} />, value: "30+", label: "Years of Excellence" },
  { icon: <FaBriefcase size={40} />, value: "100+", label: "Top Recruiters" },
  { icon: <FaUsers size={40} />, value: "5000+", label: "Alumni Worldwide" },
  { icon: <FaBookOpen size={40} />, value: "20+", label: "Courses Offered" },
];

const sectionStyle = {
  background: "linear-gradient(135deg, #1e3c72, #2a5298)",
  color: "white",
  padding: "60px 20px",
  minHeight: "60vh",
  textAlign: "center",
};

const cardStyle = {
  background: "rgba(255, 255, 255, 0.08)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(255, 255, 255, 0.15)",
  borderRadius: "20px",
  color: "white",
  padding: "30px 20px",
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
};

const hoverStyle = {
  transform: "translateY(-6px)",
  boxShadow: "0 12px 36px rgba(255, 255, 255, 0.1)",
};

function Achievements() {
  return (
    <div style={sectionStyle}>
      <h2 style={{ marginBottom: "40px", fontWeight: "bold" }}>Our Achievements</h2>
      <div className="row justify-content-center">
        {data.map((item, index) => (
          <div className="col-md-3 col-sm-6 mb-4" key={index}>
            <div
              className="achievement-card"
              style={cardStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, hoverStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
            >
              <div style={{ marginBottom: "15px", color: "#00d4ff" }}>{item.icon}</div>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Achievements;
